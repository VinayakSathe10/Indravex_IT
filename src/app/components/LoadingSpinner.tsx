export function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="w-16 h-16 border-4 border-[#e6f2ff] border-t-[#0066cc] rounded-full animate-spin" />
    </div>
  );
}
