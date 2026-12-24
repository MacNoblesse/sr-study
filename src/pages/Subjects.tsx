import SubjectGrid, { SemesterToggle } from '../ui/SubjectGrid'

export default function Subjects() {
  return (
    <div className="page">
      <div className="spread" style={{ marginBottom: 24 }}>
        <h1 style={{ margin: 0 }}>Matières</h1>
        <SemesterToggle />
      </div>
      <SubjectGrid />
    </div>
  )
}
