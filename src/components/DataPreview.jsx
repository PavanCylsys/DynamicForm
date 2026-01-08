
function DataPreview({ formData, submittedData }) {
  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 shadow-sm">
        <h2 className="text-sm font-semibold text-slate-100 mb-2">
          Live Form Data
        </h2>
        <pre className="h-64 overflow-auto rounded-lg bg-slate-950/80 p-3 text-[11px] text-slate-200 border border-slate-900">
          {JSON.stringify(formData, null, 2)}
        </pre>
      </div>

      {submittedData && (
        <div className="rounded-xl border border-emerald-700/70 bg-emerald-950/40 p-4 shadow-sm">
          <div className="mb-1 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-emerald-100">
              Submitted Data
            </h2>
            <span className="text-[11px] font-medium uppercase tracking-wide text-emerald-300">
              Success
            </span>
          </div>
          <pre className="max-h-72 overflow-auto rounded-lg bg-emerald-950/60 p-3 text-[11px] text-emerald-50 border border-emerald-800/80">
            {JSON.stringify(submittedData, null, 2)}
          </pre>
        </div>
      )}
    </div>
  )
}

export default DataPreview
