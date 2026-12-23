export function TypingDots() {
  return (
    <div role="status" aria-label="The advisor is typing" className="flex gap-1.5 py-2">
      <div className="size-2 rounded-full bg-mut animate-typing" />
      <div className="size-2 rounded-full bg-mut animate-typing d1" />
      <div className="size-2 rounded-full bg-mut animate-typing d2" />
    </div>
  );
}
