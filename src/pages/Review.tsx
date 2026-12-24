import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { byId } from '../content'
import { dueCards } from '../lib/mastery'
import { getProgress } from '../lib/store'
import FlashSession from '../ui/FlashSession'
import { SemesterToggle, useVisibleSubjects } from '../ui/SubjectGrid'

export default function Review() {
  const [params] = useSearchParams()
  const only = params.get('s')
  const visible = useVisibleSubjects()
  const list = only && byId[only] ? [byId[only]] : visible
  const [round, setRound] = useState(0)
  const cards = dueCards(list, getProgress(), 20)
  return (
    <div className="page narrow">
      <div className="spread" style={{ marginBottom: 22 }}>
        <h1 style={{ margin: 0 }}>{only && byId[only] ? `Réviser : ${byId[only].short}` : 'Réviser'}</h1>
        {!only && <SemesterToggle />}
      </div>
      <FlashSession key={`${round}-${list.map((s) => s.id).join()}`} cards={cards} onDone={() => setRound((r) => r + 1)} />
    </div>
  )
}
