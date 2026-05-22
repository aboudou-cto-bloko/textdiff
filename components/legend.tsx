export function Legend() {
  return (
    <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
      <span className="flex items-center gap-1.5">
        <span className="inline-block w-3 h-3 rounded-sm bg-rose-100 dark:bg-rose-900/40 border border-rose-300" />
        Supprimé (texte 1)
      </span>
      <span className="flex items-center gap-1.5">
        <span className="inline-block w-3 h-3 rounded-sm bg-emerald-100 dark:bg-emerald-900/40 border border-emerald-300" />
        Ajouté (texte 2)
      </span>
      <span className="flex items-center gap-1.5">
        <span className="inline-block w-4 border-b-2 border-dotted border-orange-500" />
        Erreur grammaticale / orthographe
      </span>
    </div>
  );
}
