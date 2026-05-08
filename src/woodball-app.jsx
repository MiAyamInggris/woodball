import { useState, useMemo } from 'react'
import {
  Home,
  ClipboardList,
  Trophy,
  BookOpen,
  ArrowLeft,
  Plus,
  Trash2,
  ChevronDown,
  ChevronUp,
  MapPin,
  Calendar,
  Users,
  Flag,
  Star,
  Globe,
  Award,
  Target,
  Layers,
} from 'lucide-react'

const uid = () => Math.random().toString(36).substr(2, 9)

// ── Shared Components ──────────────────────────────────────────────────────────

function SectionHeader({ icon: Icon, title, subtitle }) {
  return (
    <div className="flex items-start gap-3 mb-4">
      <div className="p-2 bg-amber-100 rounded-xl">
        <Icon className="w-5 h-5 text-amber-700" />
      </div>
      <div>
        <h2 className="text-lg font-bold text-amber-900">{title}</h2>
        {subtitle && <p className="text-sm text-amber-600">{subtitle}</p>}
      </div>
    </div>
  )
}

function Card({ children, className = '' }) {
  return (
    <div className={`bg-white rounded-2xl shadow-sm border border-amber-100 p-4 ${className}`}>
      {children}
    </div>
  )
}

function Badge({ children, color = 'amber' }) {
  const colors = {
    amber: 'bg-amber-100 text-amber-800',
    green: 'bg-green-100 text-green-800',
    blue: 'bg-blue-100 text-blue-800',
    red: 'bg-red-100 text-red-800',
    purple: 'bg-purple-100 text-purple-800',
  }
  return (
    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${colors[color]}`}>
      {children}
    </span>
  )
}

// ── Page 1: Beranda ────────────────────────────────────────────────────────────

function Beranda({ setTab }) {
  return (
    <div className="space-y-4 pb-4">
      {/* Hero */}
      <div className="bg-gradient-to-br from-amber-500 to-amber-700 rounded-2xl p-6 text-white shadow-md">
        <div className="flex items-center gap-2 mb-1">
          <Flag className="w-6 h-6" />
          <span className="text-sm font-semibold uppercase tracking-wider opacity-80">
            Woodball Indonesia
          </span>
        </div>
        <h1 className="text-2xl font-bold mt-2 mb-1">Kelola Pertandingan Woodball</h1>
        <p className="text-sm opacity-90">
          Pencatat skor, manajemen turnamen, dan panduan lengkap olahraga woodball Indonesia
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: '17 Provinsi', sub: 'IWbA Indonesia' },
          { label: '12+', sub: 'Fairway/Ronde' },
          { label: 'Top 5', sub: 'Dunia 2025' },
        ].map((s) => (
          <Card key={s.label} className="text-center py-3">
            <div className="text-lg font-bold text-amber-700">{s.label}</div>
            <div className="text-xs text-gray-500 mt-0.5">{s.sub}</div>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <Card>
        <h3 className="font-semibold text-amber-900 mb-3">Akses Cepat</h3>
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: 'Catat Skor', icon: ClipboardList, tab: 1, color: 'bg-amber-50 text-amber-700 border-amber-200' },
            { label: 'Turnamen', icon: Trophy, tab: 2, color: 'bg-green-50 text-green-700 border-green-200' },
            { label: 'Panduan', icon: BookOpen, tab: 3, color: 'bg-blue-50 text-blue-700 border-blue-200' },
          ].map((a) => (
            <button
              key={a.tab}
              onClick={() => setTab(a.tab)}
              className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border font-medium text-sm ${a.color} active:scale-95 transition-transform`}
            >
              <a.icon className="w-5 h-5" />
              {a.label}
            </button>
          ))}
        </div>
      </Card>

      {/* Tentang Woodball */}
      <Card>
        <SectionHeader icon={Globe} title="Tentang Woodball" subtitle="Olahraga mallet outdoor yang unik" />
        <p className="text-sm text-gray-600 leading-relaxed mb-3">
          Woodball adalah olahraga outdoor yang dimainkan menggunakan mallet kayu untuk memukul bola kayu melewati gate berbentuk U. Berasal dari Taiwan dan masuk ke Indonesia sejak 2002.
        </p>
        <div className="flex flex-wrap gap-2">
          {['Masuk Indonesia 2002', 'IWbA Berdiri 2006', 'SEA Games 2025'].map((b) => (
            <Badge key={b}>{b}</Badge>
          ))}
        </div>
      </Card>
    </div>
  )
}

// ── Page 2: Pencatat Skor ──────────────────────────────────────────────────────

const MIN_PLAYERS = { Singles: 1, Doubles: 2, 'Tim/Team': 4 }
const MAX_PLAYERS = { Singles: 4, Doubles: 10, 'Tim/Team': 6 }

function ScoreSetup({ onStart }) {
  const [format, setFormat] = useState('Stroke Play')
  const [category, setCategory] = useState('Singles')
  const [fairways, setFairways] = useState(12)
  const [players, setPlayers] = useState([''])

  const minP = MIN_PLAYERS[category]
  const maxP = MAX_PLAYERS[category]

  const addPlayer = () => {
    if (players.length < maxP) setPlayers([...players, ''])
  }
  const removePlayer = (i) => {
    if (players.length > minP) setPlayers(players.filter((_, idx) => idx !== i))
  }
  const updatePlayer = (i, val) => setPlayers(players.map((p, idx) => (idx === i ? val : p)))

  const handleCategoryChange = (cat) => {
    setCategory(cat)
    const mn = MIN_PLAYERS[cat]
    const mx = MAX_PLAYERS[cat]
    setPlayers((prev) => {
      let p = [...prev]
      while (p.length < mn) p.push('')
      while (p.length > mx) p.pop()
      return p
    })
  }

  const canStart = players.every((p) => p.trim() !== '') && players.length >= minP

  return (
    <div className="space-y-4 pb-4">
      <SectionHeader icon={ClipboardList} title="Pencatat Skor" subtitle="Konfigurasi pertandingan baru" />

      <Card>
        <label className="block text-sm font-semibold text-amber-800 mb-2">Format Pertandingan</label>
        <div className="grid grid-cols-2 gap-2">
          {['Stroke Play', 'Fairway Play'].map((f) => (
            <button
              key={f}
              onClick={() => setFormat(f)}
              className={`py-2.5 rounded-xl text-sm font-semibold border-2 transition-colors ${
                format === f
                  ? 'bg-amber-500 border-amber-500 text-white'
                  : 'bg-white border-amber-200 text-amber-700'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-2">
          {format === 'Stroke Play'
            ? 'Pukulan paling sedikit menang'
            : 'Fairway terbanyak dimenangkan yang menang'}
        </p>
      </Card>

      <Card>
        <label className="block text-sm font-semibold text-amber-800 mb-2">Kategori</label>
        <div className="grid grid-cols-3 gap-2">
          {['Singles', 'Doubles', 'Tim/Team'].map((c) => (
            <button
              key={c}
              onClick={() => handleCategoryChange(c)}
              className={`py-2 rounded-xl text-sm font-semibold border-2 transition-colors ${
                category === c
                  ? 'bg-amber-500 border-amber-500 text-white'
                  : 'bg-white border-amber-200 text-amber-700'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </Card>

      <Card>
        <label className="block text-sm font-semibold text-amber-800 mb-2">Jumlah Fairway</label>
        <div className="grid grid-cols-3 gap-2">
          {[12, 24, 36].map((n) => (
            <button
              key={n}
              onClick={() => setFairways(n)}
              className={`py-2 rounded-xl text-sm font-semibold border-2 transition-colors ${
                fairways === n
                  ? 'bg-amber-500 border-amber-500 text-white'
                  : 'bg-white border-amber-200 text-amber-700'
              }`}
            >
              {n} Fairway
            </button>
          ))}
        </div>
      </Card>

      <Card>
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-semibold text-amber-800">
            Pemain ({players.length}/{maxP})
          </label>
          {players.length < maxP && (
            <button
              onClick={addPlayer}
              className="flex items-center gap-1 text-xs text-amber-700 font-semibold bg-amber-50 px-2 py-1 rounded-lg"
            >
              <Plus className="w-3 h-3" /> Tambah
            </button>
          )}
        </div>
        <div className="space-y-2">
          {players.map((p, i) => (
            <div key={i} className="flex gap-2">
              <input
                type="text"
                value={p}
                onChange={(e) => updatePlayer(i, e.target.value)}
                placeholder={`Nama Pemain ${i + 1}`}
                className="flex-1 border border-amber-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-300"
              />
              {players.length > minP && (
                <button
                  onClick={() => removePlayer(i)}
                  className="p-2 text-red-400 hover:text-red-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      </Card>

      <button
        onClick={() => onStart({ format, category, fairways, players: players.map((p) => p.trim()) })}
        disabled={!canStart}
        className="w-full py-3 bg-amber-500 text-white font-bold rounded-2xl shadow disabled:opacity-40 active:scale-95 transition-transform"
      >
        Mulai Pertandingan
      </button>
    </div>
  )
}

function ScoreCard({ config, onFinish, onBack }) {
  const { format, fairways, players } = config
  const [scores, setScores] = useState(() =>
    Array.from({ length: fairways }, () => Array(players.length).fill(''))
  )

  const updateScore = (row, col, val) => {
    setScores((prev) => {
      const next = prev.map((r) => [...r])
      next[row][col] = val
      return next
    })
  }

  const totals = useMemo(() => {
    if (format === 'Stroke Play') {
      return players.map((_, ci) =>
        scores.reduce((sum, row) => sum + (parseInt(row[ci]) || 0), 0)
      )
    } else {
      return players.map((_, ci) =>
        scores.reduce((wins, row) => {
          const vals = row.map((v) => parseInt(v) || Infinity)
          const min = Math.min(...vals)
          return wins + (vals[ci] === min && min !== Infinity ? 1 : 0)
        }, 0)
      )
    }
  }, [scores, format, players])

  const ranking = useMemo(() => {
    return players
      .map((name, i) => ({ name, total: totals[i], idx: i }))
      .sort((a, b) =>
        format === 'Stroke Play' ? a.total - b.total : b.total - a.total
      )
  }, [totals, players, format])

  return (
    <div className="space-y-4 pb-4">
      <div className="flex items-center gap-2">
        <button onClick={onBack} className="p-2 text-amber-700">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <SectionHeader
          icon={ClipboardList}
          title="Scorecard"
          subtitle={`${format} · ${fairways} Fairway`}
        />
      </div>

      {/* Live Ranking Bar */}
      <Card className="py-2">
        <p className="text-xs font-semibold text-amber-600 mb-2">Ranking Sementara</p>
        <div className="flex flex-wrap gap-2">
          {ranking.map((r, rank) => (
            <div key={r.idx} className="flex items-center gap-1 bg-amber-50 rounded-lg px-2 py-1">
              <span className="text-xs font-bold text-amber-500">#{rank + 1}</span>
              <span className="text-xs text-amber-900 font-medium">{r.name}</span>
              <span className="text-xs text-gray-500">({r.total})</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Score Table */}
      <div className="overflow-x-auto rounded-2xl border border-amber-100 bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-amber-50">
              <th className="px-3 py-2 text-left text-amber-700 font-semibold">Hole</th>
              {players.map((p) => (
                <th key={p} className="px-2 py-2 text-center text-amber-700 font-semibold min-w-[64px]">
                  {p.length > 6 ? p.slice(0, 6) + '…' : p}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {scores.map((row, ri) => {
              const parsedRow = row.map((v) => parseInt(v) || null)
              const validVals = parsedRow.filter((v) => v !== null)
              const minVal = validVals.length ? Math.min(...validVals) : null

              return (
                <tr key={ri} className="border-t border-amber-50">
                  <td className="px-3 py-1.5 text-amber-600 font-medium">{ri + 1}</td>
                  {row.map((val, ci) => {
                    const isWinner =
                      format === 'Fairway Play' &&
                      parsedRow[ci] !== null &&
                      parsedRow[ci] === minVal
                    return (
                      <td key={ci} className="px-2 py-1">
                        <input
                          type="number"
                          min="1"
                          value={val}
                          onChange={(e) => updateScore(ri, ci, e.target.value)}
                          className={`w-14 text-center border rounded-lg py-1 text-sm focus:outline-none focus:ring-2 focus:ring-amber-300 ${
                            isWinner
                              ? 'bg-green-100 border-green-300 text-green-800 font-bold'
                              : 'border-amber-200'
                          }`}
                        />
                      </td>
                    )
                  })}
                </tr>
              )
            })}
            <tr className="border-t-2 border-amber-200 bg-amber-50">
              <td className="px-3 py-2 font-bold text-amber-800">Total</td>
              {totals.map((t, ci) => (
                <td key={ci} className="px-2 py-2 text-center font-bold text-amber-800">
                  {t}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <button
        onClick={() => onFinish(ranking)}
        className="w-full py-3 bg-green-500 text-white font-bold rounded-2xl shadow active:scale-95 transition-transform"
      >
        Lihat Hasil
      </button>
    </div>
  )
}

function ScoreResult({ ranking, format, onReset }) {
  const medals = ['🥇', '🥈', '🥉']
  const winner = ranking[0]

  return (
    <div className="space-y-4 pb-4">
      <SectionHeader icon={Trophy} title="Hasil Pertandingan" subtitle="Klasemen akhir" />

      {/* Winner Podium */}
      <div className="bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl p-6 text-center text-white shadow-md">
        <div className="text-3xl mb-2">🏆</div>
        <div className="text-xl font-bold">{winner.name}</div>
        <div className="text-sm opacity-90 mt-1">
          {format === 'Stroke Play'
            ? `${winner.total} Pukulan`
            : `${winner.total} Fairway Menang`}
        </div>
        <Badge color="amber" className="mt-2">Juara</Badge>
      </div>

      {/* Full Ranking */}
      <Card>
        <h3 className="font-semibold text-amber-800 mb-3">Klasemen Lengkap</h3>
        <div className="space-y-2">
          {ranking.map((r, i) => (
            <div
              key={r.idx}
              className="flex items-center justify-between bg-amber-50 rounded-xl px-3 py-2"
            >
              <div className="flex items-center gap-2">
                <span className="text-lg">{medals[i] || `#${i + 1}`}</span>
                <span className="font-medium text-amber-900">{r.name}</span>
              </div>
              <span className="text-sm font-semibold text-amber-600">
                {format === 'Stroke Play' ? `${r.total} stk` : `${r.total} fw`}
              </span>
            </div>
          ))}
        </div>
      </Card>

      <button
        onClick={onReset}
        className="w-full py-3 bg-amber-500 text-white font-bold rounded-2xl shadow active:scale-95 transition-transform"
      >
        Mulai Pertandingan Baru
      </button>
    </div>
  )
}

function PencatatSkor() {
  const [phase, setPhase] = useState('setup')
  const [config, setConfig] = useState(null)
  const [finalRanking, setFinalRanking] = useState(null)

  if (phase === 'setup') {
    return (
      <ScoreSetup
        onStart={(cfg) => {
          setConfig(cfg)
          setPhase('scorecard')
        }}
      />
    )
  }
  if (phase === 'scorecard') {
    return (
      <ScoreCard
        config={config}
        onFinish={(ranking) => {
          setFinalRanking(ranking)
          setPhase('result')
        }}
        onBack={() => setPhase('setup')}
      />
    )
  }
  return (
    <ScoreResult
      ranking={finalRanking}
      format={config.format}
      onReset={() => {
        setPhase('setup')
        setConfig(null)
        setFinalRanking(null)
      }}
    />
  )
}

// ── Page 3: Turnamen ───────────────────────────────────────────────────────────

function TournamentList({ tournaments, onNew, onSelect }) {
  return (
    <div className="space-y-4 pb-4">
      <div className="flex items-start justify-between">
        <SectionHeader icon={Trophy} title="Turnamen" subtitle="Kelola kompetisi woodball" />
        <button
          onClick={onNew}
          className="flex items-center gap-1 text-sm font-semibold text-white bg-amber-500 px-3 py-2 rounded-xl"
        >
          <Plus className="w-4 h-4" /> Buat Baru
        </button>
      </div>

      {tournaments.length === 0 ? (
        <Card className="text-center py-8 text-gray-400">
          <Trophy className="w-10 h-10 mx-auto mb-2 opacity-30" />
          <p className="text-sm">Belum ada turnamen.</p>
          <p className="text-xs mt-1">Tekan "Buat Baru" untuk mulai.</p>
        </Card>
      ) : (
        tournaments.map((t) => (
          <button
            key={t.id}
            onClick={() => onSelect(t.id)}
            className="w-full text-left"
          >
            <Card className="hover:border-amber-300 transition-colors">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-bold text-amber-900">{t.name}</h3>
                <Badge color={t.format === 'Stroke Play' ? 'amber' : 'green'}>{t.format}</Badge>
              </div>
              <div className="flex flex-wrap gap-2 text-xs text-gray-500">
                {t.date && (
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {t.date}
                  </span>
                )}
                {t.location && (
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {t.location}
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <Users className="w-3 h-3" /> {t.participants.length} peserta
                </span>
                <span className="flex items-center gap-1">
                  <Flag className="w-3 h-3" /> {t.rounds.length} ronde
                </span>
              </div>
            </Card>
          </button>
        ))
      )}
    </div>
  )
}

function CreateTournament({ onCreate, onBack }) {
  const [name, setName] = useState('')
  const [format, setFormat] = useState('Stroke Play')
  const [date, setDate] = useState('')
  const [location, setLocation] = useState('')

  const handleSubmit = () => {
    if (!name.trim()) return
    onCreate({ id: uid(), name: name.trim(), format, date, location, participants: [], rounds: [] })
  }

  return (
    <div className="space-y-4 pb-4">
      <div className="flex items-center gap-2">
        <button onClick={onBack} className="p-2 text-amber-700">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <SectionHeader icon={Trophy} title="Buat Turnamen" subtitle="Isi detail turnamen baru" />
      </div>

      <Card className="space-y-3">
        <div>
          <label className="block text-sm font-semibold text-amber-800 mb-1">Nama Turnamen *</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Cth: Kejurda Woodball 2025"
            className="w-full border border-amber-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-300"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-amber-800 mb-1">Format</label>
          <div className="grid grid-cols-2 gap-2">
            {['Stroke Play', 'Fairway Play'].map((f) => (
              <button
                key={f}
                onClick={() => setFormat(f)}
                className={`py-2 rounded-xl text-sm font-semibold border-2 ${
                  format === f
                    ? 'bg-amber-500 border-amber-500 text-white'
                    : 'bg-white border-amber-200 text-amber-700'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-sm font-semibold text-amber-800 mb-1">Tanggal</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full border border-amber-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-300"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-amber-800 mb-1">Lokasi</label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Cth: GOR Senayan, Jakarta"
            className="w-full border border-amber-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-300"
          />
        </div>
      </Card>

      <button
        onClick={handleSubmit}
        disabled={!name.trim()}
        className="w-full py-3 bg-amber-500 text-white font-bold rounded-2xl shadow disabled:opacity-40"
      >
        Buat Turnamen
      </button>
    </div>
  )
}

function TournamentDetail({ tournament, onUpdate, onBack }) {
  const [newParticipant, setNewParticipant] = useState('')

  const leaderboard = useMemo(() => {
    if (tournament.rounds.length === 0) return []
    return tournament.participants
      .map((name) => {
        const total = tournament.rounds.reduce((sum, round) => {
          return sum + (parseInt(round.scores[name]) || 0)
        }, 0)
        return { name, total }
      })
      .sort((a, b) =>
        tournament.format === 'Stroke Play' ? a.total - b.total : b.total - a.total
      )
  }, [tournament])

  const addParticipant = () => {
    const trimmed = newParticipant.trim()
    if (!trimmed || tournament.participants.includes(trimmed)) return
    const updatedRounds = tournament.rounds.map((r) => ({
      ...r,
      scores: { ...r.scores, [trimmed]: '' },
    }))
    onUpdate({
      ...tournament,
      participants: [...tournament.participants, trimmed],
      rounds: updatedRounds,
    })
    setNewParticipant('')
  }

  const removeParticipant = (name) => {
    const updatedRounds = tournament.rounds.map((r) => {
      const { [name]: _, ...rest } = r.scores
      return { ...r, scores: rest }
    })
    onUpdate({
      ...tournament,
      participants: tournament.participants.filter((p) => p !== name),
      rounds: updatedRounds,
    })
  }

  const addRound = () => {
    if (tournament.participants.length < 2) return
    const scores = {}
    tournament.participants.forEach((p) => (scores[p] = ''))
    onUpdate({
      ...tournament,
      rounds: [...tournament.rounds, { id: uid(), scores }],
    })
  }

  const updateRoundScore = (roundId, participant, value) => {
    onUpdate({
      ...tournament,
      rounds: tournament.rounds.map((r) =>
        r.id === roundId ? { ...r, scores: { ...r.scores, [participant]: value } } : r
      ),
    })
  }

  const medals = ['🥇', '🥈', '🥉']

  return (
    <div className="space-y-4 pb-4">
      <div className="flex items-center gap-2">
        <button onClick={onBack} className="p-2 text-amber-700">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-lg font-bold text-amber-900">{tournament.name}</h2>
          <div className="flex flex-wrap gap-1 mt-1">
            <Badge>{tournament.format}</Badge>
            {tournament.date && <Badge color="blue">{tournament.date}</Badge>}
            {tournament.location && <Badge color="green">{tournament.location}</Badge>}
          </div>
        </div>
      </div>

      {/* Leaderboard */}
      {leaderboard.length > 0 && (
        <Card>
          <h3 className="font-semibold text-amber-800 mb-3 flex items-center gap-1">
            <Trophy className="w-4 h-4" /> Leaderboard
          </h3>
          <div className="space-y-2">
            {leaderboard.map((r, i) => (
              <div
                key={r.name}
                className="flex items-center justify-between bg-amber-50 rounded-xl px-3 py-2"
              >
                <div className="flex items-center gap-2">
                  <span>{medals[i] || `#${i + 1}`}</span>
                  <span className="text-sm font-medium text-amber-900">{r.name}</span>
                </div>
                <span className="text-sm font-bold text-amber-600">
                  {r.total} {tournament.format === 'Stroke Play' ? 'stk' : 'fw'}
                </span>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Participants */}
      <Card>
        <h3 className="font-semibold text-amber-800 mb-3 flex items-center gap-1">
          <Users className="w-4 h-4" /> Peserta ({tournament.participants.length})
        </h3>
        <div className="space-y-1 mb-3">
          {tournament.participants.map((p) => (
            <div key={p} className="flex items-center justify-between bg-amber-50 rounded-lg px-3 py-1.5">
              <span className="text-sm text-amber-900">{p}</span>
              <button onClick={() => removeParticipant(p)} className="text-red-400 hover:text-red-600">
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={newParticipant}
            onChange={(e) => setNewParticipant(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addParticipant()}
            placeholder="Nama peserta baru"
            className="flex-1 border border-amber-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-300"
          />
          <button
            onClick={addParticipant}
            className="bg-amber-500 text-white px-3 py-2 rounded-xl"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </Card>

      {/* Rounds */}
      <Card>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-amber-800 flex items-center gap-1">
            <Flag className="w-4 h-4" /> Ronde ({tournament.rounds.length})
          </h3>
          <button
            onClick={addRound}
            disabled={tournament.participants.length < 2}
            className="flex items-center gap-1 text-xs font-semibold text-white bg-green-500 px-2.5 py-1.5 rounded-lg disabled:opacity-40"
          >
            <Plus className="w-3 h-3" /> Tambah Ronde
          </button>
        </div>
        {tournament.participants.length < 2 && (
          <p className="text-xs text-gray-400 mb-2">Tambahkan minimal 2 peserta untuk membuat ronde.</p>
        )}
        <div className="space-y-3">
          {tournament.rounds.map((round, ri) => (
            <div key={round.id} className="border border-amber-100 rounded-xl p-3">
              <p className="text-xs font-bold text-amber-600 mb-2">Ronde {ri + 1}</p>
              <div className="space-y-1.5">
                {tournament.participants.map((p) => (
                  <div key={p} className="flex items-center justify-between gap-2">
                    <span className="text-sm text-amber-900 flex-1">{p}</span>
                    <input
                      type="number"
                      min="0"
                      value={round.scores[p] ?? ''}
                      onChange={(e) => updateRoundScore(round.id, p, e.target.value)}
                      placeholder="0"
                      className="w-16 text-center border border-amber-200 rounded-lg py-1 text-sm focus:outline-none focus:ring-2 focus:ring-amber-300"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

function Turnamen() {
  const [view, setView] = useState('list')
  const [tournaments, setTournaments] = useState([])
  const [selectedId, setSelectedId] = useState(null)

  const selectedTournament = tournaments.find((t) => t.id === selectedId)

  const createTournament = (t) => {
    setTournaments([...tournaments, t])
    setSelectedId(t.id)
    setView('detail')
  }

  const updateTournament = (updated) => {
    setTournaments(tournaments.map((t) => (t.id === updated.id ? updated : t)))
  }

  if (view === 'create') {
    return (
      <CreateTournament
        onCreate={createTournament}
        onBack={() => setView('list')}
      />
    )
  }

  if (view === 'detail' && selectedTournament) {
    return (
      <TournamentDetail
        tournament={selectedTournament}
        onUpdate={updateTournament}
        onBack={() => setView('list')}
      />
    )
  }

  return (
    <TournamentList
      tournaments={tournaments}
      onNew={() => setView('create')}
      onSelect={(id) => {
        setSelectedId(id)
        setView('detail')
      }}
    />
  )
}

// ── Page 4: Panduan ────────────────────────────────────────────────────────────

function AccordionItem({ title, children }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border border-amber-100 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3 bg-amber-50 text-left"
      >
        <span className="text-sm font-semibold text-amber-900">{title}</span>
        {open ? (
          <ChevronUp className="w-4 h-4 text-amber-600 flex-shrink-0" />
        ) : (
          <ChevronDown className="w-4 h-4 text-amber-600 flex-shrink-0" />
        )}
      </button>
      {open && (
        <div className="px-4 py-3 text-sm text-gray-600 leading-relaxed border-t border-amber-100">
          {children}
        </div>
      )}
    </div>
  )
}

const PROVINCES = [
  'Aceh', 'Sumatera Utara', 'Sumatera Barat', 'Riau', 'Jambi',
  'Sumatera Selatan', 'Banten', 'DKI Jakarta', 'Jawa Barat', 'Jawa Tengah',
  'DI Yogyakarta', 'Jawa Timur', 'Bali', 'Kalimantan Selatan',
  'Sulawesi Selatan', 'Nusa Tenggara Barat', 'Papua',
]

const COMPETITION_LEVELS = [
  {
    flag: '🌏',
    label: 'Internasional',
    gradient: 'from-blue-500 to-blue-700',
    events: ['SEA Games (debut Thailand 2025)', 'Asian Cup Woodball', 'World Championship (IWbF)', 'International Open Series'],
  },
  {
    flag: '🇮🇩',
    label: 'Nasional',
    gradient: 'from-red-500 to-red-700',
    events: ['PON (4 tahunan)', 'Kejurnas', 'Indonesia Open'],
  },
  {
    flag: '🏅',
    label: 'Provinsi',
    gradient: 'from-amber-500 to-amber-700',
    events: ['Kejurprov', 'PORPROV', 'Piala Gubernur/Bupati'],
  },
  {
    flag: '🏙️',
    label: 'Kabupaten/Kota',
    gradient: 'from-green-500 to-green-700',
    events: ['Kejurkab/Kejurkot', 'Liga/Cup Daerah'],
  },
]

function TentangWoodball() {
  return (
    <div className="space-y-4">
      <Card>
        <SectionHeader icon={Globe} title="Apa itu Woodball?" subtitle="Olahraga mallet outdoor dari Taiwan" />
        <p className="text-sm text-gray-600 leading-relaxed">
          Woodball adalah olahraga outdoor yang dimainkan dengan memukul bola kayu menggunakan mallet kayu melewati gate berbentuk U. Olahraga ini berasal dari Taiwan dan telah berkembang ke seluruh dunia melalui International Woodball Federation (IWbF).
        </p>
      </Card>

      <div className="grid grid-cols-2 gap-2">
        {[
          { label: 'Asal', value: 'Taiwan', icon: Globe },
          { label: 'Masuk Indonesia', value: '2002', icon: Calendar },
          { label: 'IWbA Berdiri', value: '2006', icon: Award },
          { label: 'SEA Games', value: 'Thailand 2025', icon: Star },
        ].map((s) => (
          <Card key={s.label} className="text-center">
            <s.icon className="w-5 h-5 text-amber-600 mx-auto mb-1" />
            <div className="text-xs text-gray-500">{s.label}</div>
            <div className="text-sm font-bold text-amber-800 mt-0.5">{s.value}</div>
          </Card>
        ))}
      </div>

      <Card>
        <h3 className="font-semibold text-amber-800 mb-3 flex items-center gap-1">
          <Trophy className="w-4 h-4" /> Prestasi Indonesia
        </h3>
        <ul className="space-y-2 text-sm text-gray-600">
          {[
            '🥇 8 Emas di Hong Kong International Open 2025',
            '🌏 Top 5 Dunia versi IWbF 2025',
            '🏆 Tuan rumah 13th Asian Cup di Bogor (213 atlet, 9 negara)',
            '⭐ Debut perdana di SEA Games Thailand 2025',
          ].map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}

function Peraturan() {
  return (
    <div className="space-y-3">
      <SectionHeader icon={BookOpen} title="Peraturan Woodball" subtitle="Panduan resmi bermain woodball" />
      <AccordionItem title="1. Lapangan & Peralatan">
        <ul className="space-y-1.5 list-disc list-inside">
          <li>Minimal 12 fairway dengan total jarak ≥500 meter</li>
          <li>Mallet terbuat dari kayu alami</li>
          <li>Bola kayu diameter ±9,5 cm</li>
          <li>Gate kayu berbentuk huruf U dipasang di ujung setiap fairway</li>
        </ul>
      </AccordionItem>
      <AccordionItem title="2. Cara Bermain">
        <ul className="space-y-1.5 list-disc list-inside">
          <li>Bola diletakkan di area start (tee) setiap fairway</li>
          <li>Pukul bola menuju gate menggunakan mallet</li>
          <li>Berdiri tegak, pukul dengan dua tangan</li>
          <li>Tidak boleh memukul bola sambil berjalan</li>
          <li>Bola masuk gate = melewati dan berhenti di belakang gate</li>
        </ul>
      </AccordionItem>
      <AccordionItem title="3. Format Stroke Play">
        <ul className="space-y-1.5 list-disc list-inside">
          <li>Total pukulan paling sedikit menang</li>
          <li>Jika seri: bandingkan hasil 12 fairway terakhir</li>
          <li>Format Tim: jumlah 4 skor terbaik dari anggota tim</li>
        </ul>
      </AccordionItem>
      <AccordionItem title="4. Format Fairway Play">
        <ul className="space-y-1.5 list-disc list-inside">
          <li>Pemenang fairway = pemain dengan pukulan paling sedikit di fairway tersebut</li>
          <li>Jika sama: fairway dinyatakan draw (seri)</li>
          <li>Pemenang pertandingan = fairway terbanyak dimenangkan</li>
          <li>Jika imbang: sudden death di fairway tambahan</li>
        </ul>
      </AccordionItem>
      <AccordionItem title="5. Kategori Kompetisi">
        <ul className="space-y-1.5 list-disc list-inside">
          <li>Singles: putra, putri, atau campuran (individual)</li>
          <li>Doubles: sejenis (2 putra/2 putri) atau campuran</li>
          <li>Tim: 4–6 orang per tim</li>
        </ul>
      </AccordionItem>
    </div>
  )
}

function StrukturIndonesia() {
  return (
    <div className="space-y-4">
      <Card>
        <SectionHeader icon={Layers} title="PB IWbA Indonesia" subtitle="Pengurus Besar Ikatan Woodball Indonesia" />
        <div className="text-sm text-gray-600 space-y-1.5">
          <p><strong>Nama resmi:</strong> Ikatan Woodball Indonesia (IWbA)</p>
          <p><strong>Afiliasi:</strong> International Woodball Federation (IWbF)</p>
          <p><strong>Anggota:</strong> 17 Pengurus Provinsi</p>
          <p><strong>Ketua Umum:</strong> Aang Sunadji</p>
        </div>
      </Card>

      <Card>
        <h3 className="font-semibold text-amber-800 mb-3">17 Provinsi Anggota IWbA</h3>
        <div className="flex flex-wrap gap-1.5">
          {PROVINCES.map((p) => (
            <span
              key={p}
              className="text-xs bg-amber-50 border border-amber-200 text-amber-800 rounded-full px-2.5 py-1"
            >
              {p}
            </span>
          ))}
        </div>
      </Card>

      <Card>
        <h3 className="font-semibold text-amber-800 mb-3 flex items-center gap-1">
          <Users className="w-4 h-4" /> Persebaran Atlet
        </h3>
        <div className="space-y-2 text-sm text-gray-600">
          <div className="bg-amber-50 rounded-xl p-3">
            <p className="font-semibold text-amber-800">PON 2024</p>
            <p>114 atlet dari 16 provinsi</p>
          </div>
          <div className="bg-amber-50 rounded-xl p-3">
            <p className="font-semibold text-amber-800">Kejurprov Jawa Timur</p>
            <p>431 atlet dari 23 kabupaten/kota</p>
          </div>
          <div className="bg-amber-50 rounded-xl p-3">
            <p className="font-semibold text-amber-800">Rapimnas IWbA</p>
            <p>17 pengurus provinsi terwakili</p>
          </div>
        </div>
      </Card>
    </div>
  )
}

function TingkatKompetisi() {
  return (
    <div className="space-y-4">
      <SectionHeader icon={Target} title="Tingkat Kompetisi" subtitle="Jenjang kompetisi woodball" />
      {COMPETITION_LEVELS.map((level) => (
        <Card key={level.label}>
          <div className={`bg-gradient-to-r ${level.gradient} rounded-xl px-4 py-2.5 text-white font-bold mb-3 flex items-center gap-2`}>
            <span className="text-lg">{level.flag}</span>
            <span>{level.label}</span>
          </div>
          <ul className="space-y-1.5">
            {level.events.map((e) => (
              <li key={e} className="flex items-start gap-2 text-sm text-gray-600">
                <span className="text-amber-400 mt-0.5">•</span>
                {e}
              </li>
            ))}
          </ul>
        </Card>
      ))}
    </div>
  )
}

function Panduan() {
  const [sub, setSub] = useState(0)
  const tabs = ['Tentang', 'Peraturan', 'Struktur', 'Kompetisi']

  const content = [<TentangWoodball />, <Peraturan />, <StrukturIndonesia />, <TingkatKompetisi />]

  return (
    <div className="space-y-4 pb-4">
      {/* Scrollable pill tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {tabs.map((t, i) => (
          <button
            key={t}
            onClick={() => setSub(i)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
              sub === i
                ? 'bg-amber-500 text-white'
                : 'bg-amber-100 text-amber-700'
            }`}
          >
            {t}
          </button>
        ))}
      </div>
      {content[sub]}
    </div>
  )
}

// ── Root App ───────────────────────────────────────────────────────────────────

const NAV_TABS = [
  { label: 'Beranda', icon: Home },
  { label: 'Skor', icon: ClipboardList },
  { label: 'Turnamen', icon: Trophy },
  { label: 'Panduan', icon: BookOpen },
]

export default function App() {
  const [tab, setTab] = useState(0)

  const pages = [
    <Beranda setTab={setTab} />,
    <PencatatSkor />,
    <Turnamen />,
    <Panduan />,
  ]

  return (
    <div className="min-h-screen bg-amber-50 flex flex-col">
      {/* Sticky Header */}
      <header className="sticky top-0 z-10 bg-amber-700 text-white px-4 py-3 shadow-md">
        <div className="max-w-md mx-auto flex items-center gap-2">
          <Flag className="w-5 h-5" />
          <span className="font-bold text-lg tracking-tight">Woodball Indonesia</span>
        </div>
      </header>

      {/* Page Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-md mx-auto px-4 pt-4">
          {pages[tab]}
        </div>
      </main>

      {/* Sticky Bottom Nav */}
      <nav className="sticky bottom-0 z-10 bg-white border-t border-amber-200 shadow-lg">
        <div className="max-w-md mx-auto flex">
          {NAV_TABS.map((t, i) => (
            <button
              key={t.label}
              onClick={() => setTab(i)}
              className={`flex-1 flex flex-col items-center py-2 gap-0.5 transition-colors ${
                tab === i ? 'text-amber-600' : 'text-gray-400'
              }`}
            >
              <t.icon className={`w-5 h-5 ${tab === i ? 'stroke-amber-600' : ''}`} />
              <span className="text-xs font-medium">{t.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  )
}
