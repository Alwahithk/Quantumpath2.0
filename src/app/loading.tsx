export default function Loading() {
  return (
    <div role="status" aria-label="Loading" className="flex min-h-[50vh] items-center justify-center">
      <span className="size-9 animate-spin rounded-full border-[3px] border-royal/20 border-t-royal" />
    </div>
  );
}
