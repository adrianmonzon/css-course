"use client";
import { useState, useId, useEffect } from "react";

/**
 * LiveCssEditor — preview area + CSS textarea editor.
 * The CSS from the textarea is injected into the page via a <style> tag scoped with an ID.
 *
 * Props:
 *  - previewContent: React node — the HTML preview
 *  - defaultCss: string — initial CSS content for the textarea
 *  - label: string — label for the editor
 *  - previewMinHeight: number — min height of the preview area (default: 300)
 */
export default function LiveCssEditor({
  previewContent,
  defaultCss = "",
  label = "CSS",
  previewMinHeight = 300,
}) {
  const scopeId = useId().replace(/:/g, "_");
  const [css, setCss] = useState(defaultCss);

  const resetCss = () => setCss(defaultCss);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-4">
      {/* Preview */}
      <div
        className="rounded-xl border border-border bg-white/5 p-5 overflow-auto"
        style={{ minHeight: previewMinHeight }}
        id={`preview-${scopeId}`}
      >
        {/* Inject scoped styles */}
        <style>{css}</style>
        {previewContent}
      </div>

      {/* Editor */}
      <div className="rounded-xl border border-border bg-[#020617] p-4 flex flex-col">
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs uppercase tracking-wider text-gray-400">
            {label}
          </label>
          <button
            onClick={resetCss}
            className="text-xs px-2 py-1 rounded bg-gray-700 text-gray-300 hover:bg-gray-600 transition-colors"
          >
            Reset
          </button>
        </div>
        <textarea
          value={css}
          onChange={(e) => setCss(e.target.value)}
          className="flex-1 min-h-[250px] bg-[#020617] rounded-lg border border-gray-800 p-3 text-sm font-mono text-gray-200 resize-y focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          spellCheck={false}
        />
      </div>
    </div>
  );
}
