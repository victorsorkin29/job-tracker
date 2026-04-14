import { useState, useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAngleDown, faX, faCircleCheck } from '@fortawesome/free-solid-svg-icons'

function App() {
  // --- State ---
  const [jobs, setJobs] = useState([])
  const [company, setCompany] = useState('')
  const [role, setRole] = useState('')
  const [expandedIds, setExpandedIds] = useState(new Set())
  const [editFormData, setEditFormData] = useState({})


  // --- Data loading and API calls ---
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

const handleSave = (jobId) => {
  fetch(`http://127.0.0.1:8000/jobs/${jobId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(editFormData[jobId])
  })
    .then(response => response.json())
    .then(updatedJob => {
      setJobs(jobs.map(j => j.id === jobId ? updatedJob : j))
    })
}

// Toggles expansion for a job: updates the expanded-IDs set AND
// seeds editFormData with a copy of the job when expanding (so the
// edit form has its own draft), or clears it when collapsing.
const toggleExpanded = (jobId) => {
  setExpandedIds(prev => {
  const next = new Set(prev)
  if (next.has(jobId)) {
    next.delete(jobId)
  } else {
    next.add(jobId)
  }
  return next
  })

  setEditFormData(prev => {
    const next = {...prev}
    if (expandedIds.has(jobId)) {
      delete next[jobId]
    } else {
      const job = jobs.find(j => j.id === jobId)
      next[jobId] = { ...job }
    }
    return next
  })
}

  // --- Render ---
  return (
  <div className="min-h-screen bg-gray-100 py-8">
    <div className="max-w-2xl mx-auto px-4">
      <h1 className="text-4xl font-bold text-gray-900 mb-6">Job Tracker</h1>
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-lg shadow mb-6 flex gap-2"
        >
        <input
          type="text"
          placeholder="Company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="flex-1 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="text"
          placeholder="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="flex-1 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add Job
        </button>
      </form>

      <ul className="space-y-3">
        {jobs.map(job => (
          <li
            key={job.id}
            className="bg-white p-4 rounded-lg shadow"
          >
          <div className = "flex justify-between items-center">
            <div>
              <div className="font-semibold text-gray-900">{job.company}</div>
              <div className="text-gray-600">{job.role}</div>
              <div className="text-sm text-gray-500 mt-1">{job.status}</div>
            </div>
            <div className="flex gap-3">
              <button onClick={() => toggleExpanded(job.id)}>
                <FontAwesomeIcon icon={faAngleDown} />
              </button>
              <button onClick={() => handleDelete(job.id)}>
                <FontAwesomeIcon icon={faX} style={{color: "rgb(255, 0, 0)",}} />
              </button>
            </div>
          </div>
          {expandedIds.has(job.id) && (
            <div className="mt-4 border-t pt-4">
              <input 
                type="text" 
                value={editFormData[job.id].salary}
                onChange={e => setEditFormData(prev => 
                ({ ...prev, [job.id]: { ...prev[job.id], salary: e.target.value } }))}
                placeholder="Salary"
                className="flex-1 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button onClick={() => handleSave(job.id)}>
                <FontAwesomeIcon icon={faCircleCheck} style={{color: "rgb(30, 48, 80)",}} />
              </button>
            </div>
          )}
          </li>
        ))}
      </ul>
    </div>
  </div>
)
}


export default App