// Port of renderMarkdown from client/src/utils/helpers.ts.
// Escapes HTML first, because the text comes from an LLM reading an arbitrary web page.
const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")

export function renderMarkdown(text: string): string {
  return escapeHtml(text)
    .replace(/^### (.+)$/gm, '<strong class="block text-app-text text-sm font-semibold mt-4 mb-1">$1</strong>')
    .replace(/^## (.+)$/gm, '<strong class="block text-app-text text-base font-bold mt-5 mb-1">$1</strong>')
    .replace(/^# (.+)$/gm, '<strong class="block text-app-text text-lg font-bold mt-5 mb-2">$1</strong>')
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/`(.+?)`/g, '<code class="bg-black/10 px-1 py-0.5 rounded text-xs font-mono">$1</code>')
    .replace(/\n{2,}/g, '</p><p class="mt-2">')
    .replace(/\n/g, "<br/>")
}
