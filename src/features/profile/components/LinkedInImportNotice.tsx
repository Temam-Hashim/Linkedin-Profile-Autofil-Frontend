export function LinkedInImportNotice() {
  return (
    <div
      className="rounded-2xl border border-jp-blue/25 bg-white/90 px-4 py-3 text-sm text-zinc-700 shadow-sm ring-1 ring-zinc-100/90 dark:border-jp-orange/20 dark:bg-zinc-900/60 dark:text-zinc-200 dark:ring-zinc-800/80"
      role="status"
    >
      <p className="font-semibold text-jp-blue dark:text-jp-orange">LinkedIn + draft assistant</p>
      <p className="mt-1 leading-relaxed">
        OAuth provides your <strong>name</strong>, <strong>email</strong>, and <strong>photo</strong>. We then run an
        enrichment step that drafts <strong>headline</strong>, <strong>summary</strong>, <strong>experience</strong>,{" "}
        <strong>education</strong>, and <strong>skills</strong> (AI when configured). Everything below is editable—
        click <strong>Save profile</strong> when you are happy.
      </p>
    </div>
  );
}
