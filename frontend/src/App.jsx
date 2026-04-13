import { useState, useEffect } from 'react'

function App() {
  const [jobs, setJobs] = useState([])
  const [company, setCompany] = useState('')
  const [role, setRole] = useState('')

  useEffect(() => {
    fetch('http://127.0.0.1:8000/jobs')
      .then(response => response.json())
      .then(data => setJobs(data))
  }, [])

  const handleSubmit = (e) => {
  e.preventDefault()
  fetch('http://127.0.0.1:8000/jobs', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ company, role })
  })
    .then(response => response.json())
    .then(newJob => {
      setJobs([...jobs, newJob])
      setCompany('')
      setRole('')
    })
}

const handleDelete = (jobId) => {
fetch(`http://127.0.0.1:8000/jobs/${jobId}`, {
  method: 'DELETE'
})
.then(() => {
  setJobs(jobs.filter(job => job.id !== jobId))
})
}

  return (
    <div>
      <h1>Job Tracker</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
        <input
          type="text"
          placeholder="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />
        <button type="submit">Add Job</button>
      </form>

      <ul>
        {jobs.map(job => (
          <li key={job.id}>
            {job.company} — {job.role} ({job.status})
            <button onClick={() => handleDelete(job.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App