// Advanced panel exposing all API fields via JSON viewer.
import React, { useState } from 'react';
import { JsonViewer } from './JsonViewer.jsx';

export function AdvancedPanel({ title = 'Advanced data', data }) {
  const [open, setOpen] = useState(false);

  return (
    <section className="card mt-4">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between text-left"
      >
        <div>
          <div className="card-title mb-1 text-xs">{title}</div>
          <div className="text-sm font-medium">
            Full JSON payload from the Weather API
          </div>
        </div>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          {open ? 'Hide' : 'Show'}
        </span>
      </button>

      {open ? (
        <div className="mt-4">
          <JsonViewer value={data} />
        </div>
      ) : null}
    </section>
  );
}

