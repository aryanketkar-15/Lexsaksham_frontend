import React, { useMemo, useState } from 'react'

export default function App() {
	const [keyword, setKeyword] = useState('')
	const [agreementType, setAgreementType] = useState('')
	const [loading, setLoading] = useState(false)
	const [results, setResults] = useState([])
	const [error, setError] = useState('')

	const apiBase = useMemo(() => {
		return import.meta.env.VITE_API_BASE || 'http://127.0.0.1:5000'
	}, [])

	async function onSearch() {
		setLoading(true)
		setError('')
		try {
			const params = new URLSearchParams()
			if (keyword) params.append('keyword', keyword)
			if (agreementType) params.append('agreement_type', agreementType)
			const res = await fetch(`${apiBase}/api/search?${params.toString()}`)
			if (!res.ok) throw new Error(`Request failed: ${res.status}`)
			const data = await res.json()
			setResults(data)
		} catch (e) {
			setError(e.message || 'Something went wrong')
			setResults([])
		} finally {
			setLoading(false)
		}
	}

	return (
		<div style={{ fontFamily: 'system-ui, Arial, sans-serif', margin: '2rem auto', maxWidth: 900 }}>
			<h1>Clause Search</h1>
			<div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
				<input
					type="text"
					placeholder="Keyword (e.g., termination)"
					value={keyword}
					onChange={(e) => setKeyword(e.target.value)}
					style={{ flex: 2, padding: '0.5rem' }}
				/>
				<input
					type="text"
					placeholder="Agreement type (optional)"
					value={agreementType}
					onChange={(e) => setAgreementType(e.target.value)}
					style={{ flex: 1, padding: '0.5rem' }}
				/>
				<button onClick={onSearch} disabled={loading} style={{ padding: '0.5rem 1rem' }}>
					{loading ? 'Searchingâ€¦' : 'Search'}
				</button>
			</div>

			{error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}

			<ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.75rem' }}>
				{results.map((r) => (
					<li key={r.clause_id} style={{ border: '1px solid #e5e7eb', borderRadius: 8, padding: '0.75rem' }}>
						<div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
							<strong>{r.clause_type || 'Unknown type'}</strong>
							<small>Confidence: {r.confidence ?? 'â€”'}</small>
						</div>
						<div style={{ whiteSpace: 'pre-wrap' }}>{r.clause_text}</div>
					</li>
				))}
			</ul>
		</div>
	)
}




