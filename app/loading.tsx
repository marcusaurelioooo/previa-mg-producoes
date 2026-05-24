export default function Loading() {
  return (
    <div className="min-h-[100dvh] flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 rounded-full border-2 border-border border-t-accent animate-spin" />
        <div className="text-sm text-muted">Carregando…</div>
      </div>
    </div>
  );
}
