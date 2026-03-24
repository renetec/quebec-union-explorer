import React, { useState, useEffect } from 'react'

const WORKSPACES = [
  { id: 'tuac-500', label: 'TUAC Local 500' },
  { id: 'tuac-501', label: 'TUAC Local 501' },
  { id: 'cpe-csn', label: 'CPE-CSN' },
  { id: 'sepb', label: 'SEPB' },
  { id: 'teamsters-1999', label: 'Teamsters Local 1999' },
  { id: 'metallos', label: 'Métallos' },
  { id: 'fiq', label: 'FIQ Québec' },
  { id: 'apts', label: 'APTS Québec' },
  { id: 'scfp-69319515', label: 'SCFP Québec' },
  { id: 'fsq-csq', label: 'FSQ-CSQ Québec' },
]

const AVATAR_COLORS = [
  'bg-blue-500',
  'bg-indigo-500',
  'bg-violet-500',
  'bg-emerald-500',
  'bg-amber-500',
  'bg-rose-500',
]

const BORDER_ACCENT_COLORS = [
  'border-blue-500',
  'border-indigo-500',
  'border-violet-500',
  'border-emerald-500',
  'border-amber-500',
  'border-rose-500',
]

// ─── Icons ────────────────────────────────────────────────────────────────────

function IconBuilding() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75}
        d="M3 21V7a1 1 0 011-1h5V4a1 1 0 011-1h4a1 1 0 011 1v2h5a1 1 0 011 1v14M9 21V11h6v10" />
    </svg>
  )
}

function IconSearch() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75}
        d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
    </svg>
  )
}

function IconChat() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75}
        d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
    </svg>
  )
}

function IconColumns() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75}
        d="M9 3H5a2 2 0 00-2 2v14a2 2 0 002 2h4M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M9 3v18M15 3v18" />
    </svg>
  )
}

function IconDoc() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  )
}

// ─── Loading Skeleton ─────────────────────────────────────────────────────────

function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm animate-pulse">
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 bg-slate-200 rounded-lg flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-slate-200 rounded w-3/4" />
          <div className="h-3 bg-slate-100 rounded w-full" />
          <div className="h-3 bg-slate-100 rounded w-1/3" />
        </div>
      </div>
    </div>
  )
}

function SkeletonResult() {
  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden animate-pulse">
      <div className="px-5 py-3 bg-slate-100 h-10" />
      <div className="px-5 py-4 space-y-2">
        <div className="h-3 bg-slate-100 rounded w-full" />
        <div className="h-3 bg-slate-100 rounded w-5/6" />
        <div className="h-3 bg-slate-100 rounded w-4/6" />
      </div>
    </div>
  )
}

// ─── Error Message ────────────────────────────────────────────────────────────

function ErrorMessage({ message }) {
  return (
    <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-2xl text-red-700 text-sm">
      <span className="font-semibold">Erreur / Error: </span>{message}
    </div>
  )
}

// ─── Workspaces Tab ───────────────────────────────────────────────────────────

function WorkspacesTab() {
  const [workspaces, setWorkspaces] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('/api/workspaces')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((data) => {
        setWorkspaces(Array.isArray(data) ? data : data.workspaces || [])
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  return (
    <div>
      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
        </div>
      )}
      {error && <ErrorMessage message={error} />}

      {!loading && !error && workspaces.length === 0 && (
        <p className="text-slate-500 text-sm">Aucune convention disponible.</p>
      )}

      {!loading && !error && workspaces.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {workspaces.map((ws, idx) => {
            const id = ws.id || ws.name || ws
            const name = ws.name || ws.id || ws
            const description = ws.description || ''
            const avatarColor = AVATAR_COLORS[idx % AVATAR_COLORS.length]
            return (
              <div
                key={id}
                className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-150 hover:-translate-y-0.5 cursor-default"
              >
                <div className="flex items-start gap-3">
                  <div className={`mt-0.5 flex-shrink-0 w-9 h-9 ${avatarColor} text-white rounded-lg flex items-center justify-center font-bold text-sm`}>
                    {String(name).slice(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-slate-800 leading-tight tracking-tight">{name}</p>
                    {description && (
                      <p className="text-sm text-slate-500 mt-1 leading-snug">{description}</p>
                    )}
                    <span className="inline-block mt-2 text-xs font-mono bg-blue-50 text-blue-600 px-2 py-0.5 rounded-md">
                      {id}
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

// ─── Search Tab ───────────────────────────────────────────────────────────────

function SearchTab() {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(new Set(WORKSPACES.map((w) => w.id)))
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [results, setResults] = useState(null)

  const allChecked = selected.size === WORKSPACES.length

  function toggleAll() {
    if (allChecked) {
      setSelected(new Set())
    } else {
      setSelected(new Set(WORKSPACES.map((w) => w.id)))
    }
  }

  function toggleOne(id) {
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!query.trim()) return
    setLoading(true)
    setError(null)
    setResults(null)
    try {
      const body = {
        query: query.trim(),
        workspaces: allChecked ? null : Array.from(selected),
      }
      const res = await fetch('/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = await res.json()
      setResults(Array.isArray(data) ? data : data.results || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-sm space-y-5 mb-6">
        {/* Keyword input */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Mot-clé / Keyword
          </label>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ex: vacances, salaire, congé..."
            className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-50 transition-all duration-150"
          />
        </div>

        {/* Workspace toggle chips */}
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <label className="block text-sm font-medium text-slate-700">
              Conventions
            </label>
            <button
              type="button"
              onClick={toggleAll}
              className="text-xs text-blue-600 hover:text-blue-800 font-medium transition-colors duration-150"
            >
              {allChecked ? 'Tout désélectionner' : 'Tout sélectionner'}
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {WORKSPACES.map((ws) => (
              <button
                key={ws.id}
                type="button"
                onClick={() => toggleOne(ws.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-150 ${
                  selected.has(ws.id)
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {ws.label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={loading || !query.trim() || selected.size === 0}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-semibold py-2.5 px-6 rounded-xl transition-all duration-150 text-sm shadow-sm hover:scale-[1.02] disabled:scale-100 disabled:shadow-none"
        >
          {loading ? 'Recherche en cours...' : 'Rechercher / Search'}
        </button>
      </form>

      {loading && (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => <SkeletonResult key={i} />)}
        </div>
      )}
      {error && <ErrorMessage message={error} />}

      {results && results.length === 0 && (
        <p className="mt-2 text-slate-500 text-sm text-center py-8">Aucun résultat trouvé.</p>
      )}

      {results && results.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-slate-700">{results.length} résultat(s)</span>
            <span className="inline-flex items-center justify-center w-5 h-5 bg-blue-100 text-blue-700 rounded-full text-xs font-bold">
              {results.length}
            </span>
          </div>
          {results.map((r, i) => {
            const workspace = r.workspace_name || r.workspace || r.source || `Résultat ${i + 1}`
            const response = r.response || r.text || r.answer || r.content || JSON.stringify(r)
            const borderColor = BORDER_ACCENT_COLORS[i % BORDER_ACCENT_COLORS.length]
            return (
              <div
                key={i}
                className={`bg-white rounded-2xl shadow-sm overflow-hidden border-l-4 ${borderColor} transition-opacity duration-300`}
                style={{ opacity: 1 }}
              >
                <div className="flex items-center justify-between px-5 py-3 border-b border-slate-100">
                  <span className="text-sm font-semibold text-slate-700">{`Résultat ${i + 1}`}</span>
                  <span className="text-xs bg-blue-50 text-blue-700 font-medium px-2.5 py-1 rounded-full">
                    {workspace}
                  </span>
                </div>
                <div className="px-5 py-4 text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">
                  {response}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

// ─── Ask Tab ──────────────────────────────────────────────────────────────────

function AskTab() {
  const [question, setQuestion] = useState('')
  const [workspace, setWorkspace] = useState(WORKSPACES[0].id)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [result, setResult] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    if (!question.trim()) return
    setLoading(true)
    setError(null)
    setResult(null)
    try {
      const res = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: question.trim(), workspace }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = await res.json()
      setResult(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const workspaceLabel = WORKSPACES.find((w) => w.id === workspace)?.label || workspace

  return (
    <div>
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-sm space-y-5 mb-6">
        {/* Workspace card-picker */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2.5">
            Convention / Workspace
          </label>
          <div className="flex flex-wrap gap-2">
            {WORKSPACES.map((ws, idx) => {
              const isSelected = workspace === ws.id
              const avatarColor = AVATAR_COLORS[idx % AVATAR_COLORS.length]
              return (
                <button
                  key={ws.id}
                  type="button"
                  onClick={() => setWorkspace(ws.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-150 border-2 ${
                    isSelected
                      ? 'border-blue-500 bg-blue-50 text-blue-800 shadow-sm'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <span className={`w-5 h-5 rounded-md ${avatarColor} text-white text-xs font-bold flex items-center justify-center flex-shrink-0`}>
                    {String(ws.label).slice(0, 1).toUpperCase()}
                  </span>
                  {ws.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Question textarea with char count */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-sm font-medium text-slate-700">
              Votre question / Your question
            </label>
            <span className="text-xs text-slate-400">{question.length} car.</span>
          </div>
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            rows={4}
            placeholder="ex: Combien de jours de vacances après 5 ans de service?"
            className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-y bg-slate-50 transition-all duration-150"
          />
        </div>

        <button
          type="submit"
          disabled={loading || !question.trim()}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-semibold py-2.5 px-6 rounded-xl transition-all duration-150 text-sm shadow-sm hover:scale-[1.02] disabled:scale-100"
        >
          {loading ? 'Traitement en cours...' : 'Poser la question / Ask'}
        </button>
      </form>

      {loading && (
        <div className="animate-pulse bg-white rounded-2xl p-6 shadow-sm space-y-3">
          <div className="h-4 bg-slate-200 rounded w-1/4" />
          <div className="h-3 bg-slate-100 rounded w-full" />
          <div className="h-3 bg-slate-100 rounded w-5/6" />
          <div className="h-3 bg-slate-100 rounded w-4/6" />
        </div>
      )}
      {error && <ErrorMessage message={error} />}

      {result && (
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-slate-200">
          {/* Response bubble header */}
          <div className="px-6 py-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-slate-100 flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
              </svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800">Réponse / Answer</p>
              <p className="text-xs text-slate-500">Source: {workspaceLabel}</p>
            </div>
          </div>
          {/* Quote decoration + content */}
          <div className="px-6 py-5 relative">
            <svg className="absolute top-4 left-5 w-8 h-8 text-blue-100" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
            </svg>
            <div className="pl-8 text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
              {result.answer || result.response || result.text || result.content || JSON.stringify(result)}
            </div>
          </div>
          <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 flex items-center gap-1.5">
            <IconDoc />
            <span className="text-xs text-slate-500">
              Source: <span className="font-medium text-slate-700">{workspaceLabel}</span>
            </span>
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Compare Tab ──────────────────────────────────────────────────────────────

function CompareTab() {
  const [topic, setTopic] = useState('')
  const [workspaceA, setWorkspaceA] = useState(WORKSPACES[0].id)
  const [workspaceB, setWorkspaceB] = useState(WORKSPACES[1].id)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [result, setResult] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    if (!topic.trim()) return
    setLoading(true)
    setError(null)
    setResult(null)
    try {
      const res = await fetch('/api/compare', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: topic.trim(),
          workspace_a: workspaceA,
          workspace_b: workspaceB,
        }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = await res.json()
      setResult(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const labelA = WORKSPACES.find((w) => w.id === workspaceA)?.label || workspaceA
  const labelB = WORKSPACES.find((w) => w.id === workspaceB)?.label || workspaceB

  const textA = result?.workspace_a?.response || ''
  const textB = result?.workspace_b?.response || ''

  return (
    <div>
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-sm space-y-5 mb-6">
        {/* Topic input */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Sujet à comparer / Topic to compare
          </label>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="ex: durée des vacances, salaire minimum, heures supplémentaires..."
            className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-50 transition-all duration-150"
          />
        </div>

        {/* Side-by-side dropdown pills */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-blue-700 mb-1.5 uppercase tracking-wide">
              Convention A
            </label>
            <select
              value={workspaceA}
              onChange={(e) => setWorkspaceA(e.target.value)}
              className="w-full border-2 border-blue-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-blue-50 text-blue-800 font-medium transition-all duration-150"
            >
              {WORKSPACES.map((ws) => (
                <option key={ws.id} value={ws.id}>{ws.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-indigo-700 mb-1.5 uppercase tracking-wide">
              Convention B
            </label>
            <select
              value={workspaceB}
              onChange={(e) => setWorkspaceB(e.target.value)}
              className="w-full border-2 border-indigo-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-indigo-50 text-indigo-800 font-medium transition-all duration-150"
            >
              {WORKSPACES.map((ws) => (
                <option key={ws.id} value={ws.id}>{ws.label}</option>
              ))}
            </select>
          </div>
        </div>

        {workspaceA === workspaceB && (
          <p className="text-xs text-amber-600 text-center bg-amber-50 py-2 rounded-lg">
            Sélectionnez deux conventions différentes / Please select two different workspaces.
          </p>
        )}

        <button
          type="submit"
          disabled={loading || !topic.trim() || workspaceA === workspaceB}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-semibold py-2.5 px-6 rounded-xl transition-all duration-150 text-sm shadow-sm hover:scale-[1.02] disabled:scale-100"
        >
          {loading ? 'Comparaison en cours...' : 'Comparer / Compare'}
        </button>
      </form>

      {loading && (
        <div className="grid grid-cols-2 gap-4">
          <SkeletonResult />
          <SkeletonResult />
        </div>
      )}
      {error && <ErrorMessage message={error} />}

      {result && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Column A */}
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="bg-blue-600 px-5 py-3.5 flex items-center gap-2">
              <span className="w-6 h-6 bg-white/20 rounded-md flex items-center justify-center text-white text-xs font-bold">A</span>
              <span className="text-sm font-semibold text-white">{labelA}</span>
            </div>
            <div className="px-5 py-4 text-sm text-slate-600 leading-relaxed whitespace-pre-wrap min-h-[120px] max-h-96 overflow-y-auto">
              {textA || <span className="text-slate-400 italic">Aucune donnée disponible.</span>}
            </div>
          </div>
          {/* Column B */}
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="bg-indigo-600 px-5 py-3.5 flex items-center gap-2">
              <span className="w-6 h-6 bg-white/20 rounded-md flex items-center justify-center text-white text-xs font-bold">B</span>
              <span className="text-sm font-semibold text-white">{labelB}</span>
            </div>
            <div className="px-5 py-4 text-sm text-slate-600 leading-relaxed whitespace-pre-wrap min-h-[120px] max-h-96 overflow-y-auto">
              {textB || <span className="text-slate-400 italic">Aucune donnée disponible.</span>}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────

const TABS = [
  { id: 'workspaces', label: 'Conventions', sublabel: 'Workspaces', icon: IconBuilding },
  { id: 'search', label: 'Recherche', sublabel: 'Search', icon: IconSearch },
  { id: 'ask', label: 'Demander', sublabel: 'Ask', icon: IconChat },
  { id: 'compare', label: 'Comparer', sublabel: 'Compare', icon: IconColumns },
]

const TAB_TITLES = {
  workspaces: { fr: 'Conventions collectives', en: 'Available union agreement workspaces' },
  search: { fr: 'Recherche dans les conventions', en: 'Search across union agreements' },
  ask: { fr: 'Poser une question', en: 'Ask a question about a specific agreement' },
  compare: { fr: 'Comparer deux conventions', en: 'Compare a topic across two agreements' },
}

function Sidebar({ activeTab, setActiveTab }) {
  return (
    <aside
      className="fixed top-0 left-0 h-screen flex flex-col"
      style={{ width: 260, background: '#0F172A' }}
    >
      {/* Logo area */}
      <div className="px-6 py-6 border-b border-slate-700/50">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-sm tracking-tight">CC</span>
          </div>
          <div>
            <p className="text-white font-bold text-sm leading-tight tracking-tight">Conventions</p>
            <p className="text-slate-400 text-xs leading-tight">Collectives</p>
          </div>
        </div>
      </div>

      {/* Nav items */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {TABS.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-150 ${
                isActive
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/30'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              <Icon />
              <div>
                <p className="text-sm font-medium leading-tight">{tab.label}</p>
                <p className={`text-xs leading-tight ${isActive ? 'text-blue-200' : 'text-slate-500'}`}>
                  {tab.sublabel}
                </p>
              </div>
            </button>
          )
        })}
      </nav>

      {/* Footer badge */}
      <div className="px-5 py-5 border-t border-slate-700/50">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-emerald-400 rounded-full flex-shrink-0"></span>
          <span className="text-slate-400 text-xs">10 syndicats actifs</span>
        </div>
        <p className="text-slate-600 text-xs mt-1.5">v1.0.0 · Quebec Union Explorer</p>
      </div>
    </aside>
  )
}

// ─── TopBar ────────────────────────────────────────────────────────────────────

function TopBar({ activeTab }) {
  const title = TAB_TITLES[activeTab]
  return (
    <header
      className="fixed top-0 right-0 z-10 bg-white border-b border-slate-200"
      style={{ left: 260 }}
    >
      <div className="px-8 h-16 flex items-center justify-between">
        <div>
          <h1 className="text-base font-bold text-slate-800 tracking-tight leading-tight">
            {title.fr}
          </h1>
          <p className="text-xs text-slate-500 leading-tight">{title.en}</p>
        </div>
        {/* Status pill */}
        <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 px-3 py-1.5 rounded-full">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse flex-shrink-0"></span>
          <span className="text-xs font-medium">Connecté</span>
        </div>
      </div>
    </header>
  )
}

// ─── App Shell ────────────────────────────────────────────────────────────────

export default function App() {
  const [activeTab, setActiveTab] = useState('workspaces')

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <TopBar activeTab={activeTab} />

      {/* Main content — offset for sidebar + topbar */}
      <main
        className="pt-16"
        style={{ marginLeft: 260, minHeight: '100vh' }}
      >
        <div className="p-8 max-w-5xl">
          {activeTab === 'workspaces' && <WorkspacesTab />}
          {activeTab === 'search' && <SearchTab />}
          {activeTab === 'ask' && <AskTab />}
          {activeTab === 'compare' && <CompareTab />}
        </div>
      </main>
    </div>
  )
}
