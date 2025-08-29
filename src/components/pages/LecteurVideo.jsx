import videojs from "video.js";
import "video.js/dist/video-js.css";
import { useRef, useEffect, useState } from "react";
import "@videojs/themes/dist/fantasy/index.css";
import "../../css/netflix-player.css";
import loaderGif from "../../assets/chibi/chibiLoader.gif";
import "../../css/preroll.css";

const API_URL = import.meta.env.VITE_API_URL;
const VIDEOS_URL = import.meta.env.VITE_VIDEOS_URL;

const LecteurVideo = ({ src, chemin, preRoll }) => {
  const wrapperRef = useRef(null);
  const playerRef = useRef(null);
  const [manifestUrl, setManifestUrl] = useState(null);
  const [buffering, setBuffering] = useState(false);

  // --- états pré-roll (React) ---
  const [adLeft, setAdLeft] = useState(null);
  const [adSkippable, setAdSkippable] = useState(false);
  const [adPlaying, setAdPlaying] = useState(false);

  // --- états pré-roll (refs pour éviter les closures figées) ---
  const adDoneRef = useRef(false);
  const adLastTRef = useRef(0);
  const contentSourceRef = useRef(null);
  const adPlayingRef = useRef(false); // ⇦ AJOUT
  const adSkippableRef = useRef(false); // ⇦ AJOUT
  const prevMutedRef = useRef(false); // ⇦ AJOUT
  const adTickRef = useRef(null); // ⇦ AJOUT

  // Chemin Windows -> relatif
  const cheminModifie = chemin.replace(
    /^C:\\Users\\cleme\\OneDrive\\Documents\\Media\\Transcoded\\?/,
    "",
  );
  const finalManifest = `${VIDEOS_URL}${cheminModifie}/index.m3u8`;

  // Attendre que le backend serve la master
  useEffect(() => {
    let tid;
    const poll = async () => {
      try {
        const r = await fetch(src);
        if (r.status === 202) tid = setTimeout(poll, 2000);
        else if (r.status === 200 || r.status === 302)
          setManifestUrl(finalManifest);
        else console.error("Statut inattendu:", r.status);
      } catch (e) {
        console.error("Erreur réseau:", e);
      }
    };
    poll();
    return () => tid && clearTimeout(tid);
  }, [src, finalManifest]);

  useEffect(() => {
    if (!manifestUrl || !wrapperRef.current) return;

    const el = document.createElement("video");
    el.className = "video-js vjs-theme-fantasy vjs-netflix";
    el.setAttribute("playsinline", "");
    el.setAttribute("crossorigin", "anonymous");
    wrapperRef.current.innerHTML = "";
    wrapperRef.current.appendChild(el);

    const player = videojs(el, {
      controls: true,
      autoplay: false,
      preload: "metadata",
      responsive: true,
      fluid: true,
      playbackRates: [0.5, 1, 1.25, 1.5, 2],
      controlBar: {
        audioTrackButton: true,
        subsCapsButton: true,
        playbackRateMenuButton: true,
        remainingTimeDisplay: true,
        volumePanel: { inline: false },
        fullscreenToggle: true,
      },
      html5: {
        vhs: { overrideNative: true },
        nativeAudioTracks: false,
        nativeVideoTracks: false,
        nativeTextTracks: false,
      },
      sources: [{ src: manifestUrl, type: "application/x-mpegURL" }],
    });

    // -------- PRE-ROLL --------
    const hasPreRoll = preRoll && preRoll.src && !adDoneRef.current;

    const startPreRollOnce = async () => {
      if (!hasPreRoll || adPlayingRef.current || adDoneRef.current) return;
      try {
        adLastTRef.current = 0;
        contentSourceRef.current = player.currentSource();
        setAdLeft(Math.ceil(preRoll.skipAfter ?? 10));
        adSkippableRef.current = false;
        setAdSkippable(false); // ⇦ MODIF
        adPlayingRef.current = true;
        setAdPlaying(true); // ⇦ MODIF

        prevMutedRef.current = player.muted(); // ⇦ AJOUT
        player.muted(true); // ⇦ AJOUT (autoplay)
        player.addClass("is-ad"); // ⇦ AJOUT (CSS masquage contrôles)

        player.src([{ src: preRoll.src, type: preRoll.type || "video/mp4" }]);
        player.one("canplay", () => {
          player.play().catch(() => {});
        });

        // compteur de secours (si timeupdate lag)                          ⇦ AJOUT
        clearInterval(adTickRef.current);
        adTickRef.current = setInterval(() => {
          if (!adPlayingRef.current) return;
          const t = player.currentTime?.() || 0;
          adLastTRef.current = Math.max(adLastTRef.current, t);
          const remain = Math.max(0, (Number(preRoll?.skipAfter) || 10) - t);
          setAdLeft(Math.ceil(remain));
          if (remain <= 0 && !adSkippableRef.current) {
            adSkippableRef.current = true;
            setAdSkippable(true);
          }
        }, 250);
      } catch (e) {
        finishAd(true);
      }
    };

    player.one("play", () => startPreRollOnce());

    // Compte à rebours + anti-seek (via refs, pas les states)
    const onTime = () => {
      // ⇦ MODIF
      if (!adPlayingRef.current) return;
      const t = player.currentTime() || 0;
      adLastTRef.current = Math.max(adLastTRef.current, t);
      const remain = Math.max(0, (Number(preRoll?.skipAfter) || 10) - t);
      setAdLeft(Math.ceil(remain));
      if (remain <= 0 && !adSkippableRef.current) {
        adSkippableRef.current = true;
        setAdSkippable(true);
      }
    };
    player.on("timeupdate", onTime);

    const onSeeking = () => {
      // ⇦ MODIF
      if (adPlayingRef.current) player.currentTime(adLastTRef.current);
    };
    player.on("seeking", onSeeking);

    const onEnded = () => {
      if (adPlayingRef.current) finishAd(false);
    }; // ⇦ MODIF
    const onError = () => {
      if (adPlayingRef.current) finishAd(true);
    }; // ⇦ MODIF
    player.on("ended", onEnded);
    player.on("error", onError);

    function finishAd() {
      // ⇦ MODIF
      clearInterval(adTickRef.current);
      adDoneRef.current = true;

      adPlayingRef.current = false;
      setAdPlaying(false);
      adSkippableRef.current = false;
      setAdSkippable(false);
      setAdLeft(null);

      player.muted(prevMutedRef.current);
      player.removeClass("is-ad");

      const srcObj = contentSourceRef.current || {
        src: manifestUrl,
        type: "application/x-mpegURL",
      };
      player.src([srcObj]);
      player.one("canplay", () => player.play().catch(() => {}));
    }

    // bouton Skip exposé au JSX
    const onSkip = () => {
      if (adSkippableRef.current && adPlayingRef.current) finishAd(false);
    }; // ⇦ MODIF
    playerRef.current = Object.assign(player, { __skipAd: onSkip });

    // -------- fin PRE-ROLL --------

    // Buffering overlay
    const show = () => setBuffering(true);
    const hide = () => setBuffering(false);
    player.on("loadstart", show);
    player.on("waiting", show);
    player.on("seeking", show);
    player.on("stalled", show);
    player.on("playing", hide);
    player.on("canplay", hide);
    player.on("canplaythrough", hide);

    // Qualité / pistes (pour le contenu)
    let selectEl;
    const buildQualitySelector = () => {
      const tech = player.tech({ IWillNotUseThisInPlugins: true });
      const vhs = tech?.vhs || tech?.hls;
      const reps = vhs?.representations?.();
      if (!reps || reps.length <= 1) return;

      if (!selectEl) {
        selectEl = document.createElement("select");
        selectEl.className = "vjs-quality-selector vjs-control";
        selectEl.style.marginLeft = "8px";
        selectEl.title = "Qualité";
        player.controlBar.el().appendChild(selectEl);
        selectEl.onchange = (e) => {
          const v = e.target.value;
          reps.forEach((r) =>
            r.enabled(v === "auto" ? true : r.height === Number(v)),
          );
        };
      }
      selectEl.innerHTML = "";
      const auto = document.createElement("option");
      auto.value = "auto";
      auto.textContent = "Auto";
      selectEl.appendChild(auto);
      const hs = [...new Set(reps.map((r) => r.height).filter(Boolean))].sort(
        (a, b) => a - b,
      );
      hs.forEach((h) => {
        const o = document.createElement("option");
        o.value = String(h);
        o.textContent = `${h}p`;
        selectEl.appendChild(o);
      });
    };

    const attachVttTracksFromMaster = async () => {
      try {
        const res = await fetch(manifestUrl, { credentials: "omit" });
        const text = await res.text();
        const re =
          /#EXT-X-MEDIA:TYPE=SUBTITLES[^\n]*LANGUAGE="([^"]+)"[^\n]*NAME="([^"]+)"[^\n]*URI="([^"]+)"/g;
        const tracks = [];
        let m;
        while ((m = re.exec(text))) {
          const [, lang, label, uri] = m;
          const src = new URL(uri, manifestUrl).toString();
          tracks.push({ lang, label, src });
        }
        tracks.forEach((t) =>
          player.addRemoteTextTrack(
            { kind: "subtitles", src: t.src, srclang: t.lang, label: t.label },
            false,
          ),
        );
        const tt = player.textTracks?.();
        if (tt && tt.length) {
          for (let i = 0; i < tt.length; i++) tt[i].mode = "disabled";
          for (let i = 0; i < tt.length; i++) {
            const t = tt[i];
            if (
              t.kind === "subtitles" &&
              (t.language === "fr" || /fr/i.test(t.label))
            ) {
              t.mode = "showing";
              break;
            }
          }
        }
      } catch (e) {
        console.error("attachVttTracksFromMaster:", e);
      }
    };

    player.on("loadedmetadata", attachVttTracksFromMaster);
    player.on("loadedmetadata", () => {
      const at = player.audioTracks?.();
      if (at && at.length) {
        for (let i = 0; i < at.length; i++) {
          if (at[i].language === "fr" || /fr/i.test(at[i].label)) {
            for (let j = 0; j < at.length; j++) at[j].enabled = j === i;
            break;
          }
        }
      }
    });

    if (!player.controlBar.getChild("AudioTrackButton")) {
      player.controlBar.addChild("AudioTrackButton");
    }
    player.on("loadedmetadata", buildQualitySelector);
    player
      .tech({ IWillNotUseThisInPlugins: true })
      ?.vhs?.on?.("renditionadd", buildQualitySelector);
    player.qualityLevels?.().on("addqualitylevel", buildQualitySelector);

    player.on("error", () => console.error("Video.js error:", player.error()));

    // cleanup
    return () => {
      clearInterval(adTickRef.current); // ⇦ AJOUT
      player.dispose();
      playerRef.current = null;
    };
  }, [manifestUrl, preRoll]);

  return (
    <div className="player-shell">
      <div className="netflix-player-wrapper relative" data-vjs-player>
        <div ref={wrapperRef} />
        {buffering && (
          <div className="pointer-events-none absolute inset-0 z-50 grid place-items-center bg-black/30">
            <img src={loaderGif} alt="Buffering…" className="w-24 h-24" />
          </div>
        )}

        {/* Overlay PRE-ROLL */}
        {adPlaying && (
          <div className="ad-overlay">
            {!adSkippable ? (
              <div className="ad-chip">
                Annonce • Ignorer dans {adLeft ?? ""} s
              </div>
            ) : (
              <button
                type="button"
                className="ad-skip"
                onClick={(e) => {
                  e.stopPropagation();
                  playerRef.current?.__skipAd?.();
                }}
              >
                Ignorer l’annonce
              </button>
            )}
            {preRoll?.clickThrough && (
              <a
                className="ad-cta"
                href={preRoll.clickThrough}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
              >
                En savoir +
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default LecteurVideo;
