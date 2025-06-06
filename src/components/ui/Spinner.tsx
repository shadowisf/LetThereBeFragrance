export default function Spinner() {
  return (
    <div className="fixed h-full inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-t-transparent border-white" />
    </div>
  );
}
