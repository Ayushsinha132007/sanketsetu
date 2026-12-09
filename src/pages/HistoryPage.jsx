import React from 'react';
import { History, Trash2, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function HistoryPage() {
  const { history, clearHistory } = useApp();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <History className="w-5 h-5 text-blue-600" />
            Translation History (LocalStorage)
          </h2>
          <p className="text-sm text-slate-500 mt-0.5">
            Stores your demo translation activity locally in the browser.
          </p>
        </div>

        <button
          type="button"
          onClick={clearHistory}
          disabled={history.length === 0}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-50 text-red-700 border border-red-200 text-xs font-semibold hover:bg-red-100 disabled:opacity-40 transition self-start sm:self-auto"
        >
          <Trash2 className="w-4 h-4" />
          Clear History
        </button>
      </div>

      {/* History List */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {history.length === 0 ? (
          <div className="p-12 text-center space-y-2">
            <Clock className="w-10 h-10 text-slate-300 mx-auto" />
            <p className="text-sm font-semibold text-slate-700">No translation history found</p>
            <p className="text-xs text-slate-400">
              Translate a sentence or recognise a gesture to see entries recorded here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th className="py-3.5 px-5">Original Input</th>
                  <th className="py-3.5 px-4">Direction</th>
                  <th className="py-3.5 px-4">Output</th>
                  <th className="py-3.5 px-4">Date & Time</th>
                  <th className="py-3.5 px-5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {history.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70 transition">
                    <td className="py-3.5 px-5 font-medium text-slate-900 max-w-xs">
                      {item.input}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 font-semibold">
                        {item.direction}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-700 max-w-xs">{item.output}</td>
                    <td className="py-3.5 px-4 text-slate-500 whitespace-nowrap">
                      {item.timestamp}
                    </td>
                    <td className="py-3.5 px-5 whitespace-nowrap">
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 font-medium border border-emerald-200/60">
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
