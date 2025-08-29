export default function Layout({ children }) {
  return (
    <>
      {" "}
      <div className="w-full mx-auto max-w-7xl px-3 sm:px-4 md:px-6 lg:px-8 my-6">
        {children}
      </div>
    </>
  );
}
