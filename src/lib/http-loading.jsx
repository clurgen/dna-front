import axios from "axios";
import { useLoadingStore } from "../store/loading";

export const api = axios.create({ baseURL: import.meta.env.VITE_API_URL });

api.interceptors.request.use(
  (cfg) => {
    useLoadingStore.getState().inc();
    return cfg;
  },
  (e) => {
    useLoadingStore.getState().dec();
    return Promise.reject(e);
  },
);

api.interceptors.response.use(
  (res) => {
    useLoadingStore.getState().dec();
    return res;
  },
  (e) => {
    useLoadingStore.getState().dec();
    return Promise.reject(e);
  },
);
