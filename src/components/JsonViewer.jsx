// Simple JSON viewer to expose full API responses.
import React from 'react';

export function JsonViewer({ value }) {
  if (!value) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-xs text-slate-500 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-400">
        No data available yet. Perform a search to see raw API output.
      </div>
    );
  }

  return (
    <pre className="max-h-80 overflow-auto rounded-xl bg-slate-900 px-4 py-3 text-xs text-slate-100 shadow-inner dark:bg-black">
      {JSON.stringify(value, null, 2)}
    </pre>
  );
}

