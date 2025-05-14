export default function LoadingOverlay({ fade }: { fade: boolean }) {
  return (
    <div
      className={`absolute inset-0 bg-gray-900 flex items-center justify-center z-50 transition-opacity duration-1000 ${
        fade ? "opacity-0" : "opacity-100"
      }`}
    >
      <h1 className="text-3xl text-white animate-pulse">Loading Game...</h1>
    </div>
  );
}
