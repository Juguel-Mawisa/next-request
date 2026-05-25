export default function LoadingHome() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-white">
      
      <div className="h-16 w-16 animate-spin rounded-full border-4 border-gray-300 border-t-black"></div>

      <h1 className="text-xl font-semibold text-gray-700">
        Chargement...
      </h1>

      <p className="text-sm text-gray-500">
        Veuillez patienter un instant
      </p>
      
    </div>
  );
}
