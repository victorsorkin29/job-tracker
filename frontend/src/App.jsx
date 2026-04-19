import { useState, useEffect } from 'react'
import NewJobForm from './NewJobForm'
import JobItem from './JobItem'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'

function App() {
  // --- State ---
  const [jobs, setJobs] = useState([])
  const [statusFilter, setStatusFilter] = useState('all')
  const [expandedIds, setExpandedIds] = useState(new Set())
  const [editFormData, setEditFormData] = useState({})
  const [searchTerm, setSearchTerm] = useState('')


  // --- Data loading and API calls ---
  useEffect(() => {
    fetch('http://127.0.0.1:8000/jobs')
      .then(response => response.json())
      .then(data => setJobs(data))
  }, [])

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
      toggleExpanded(jobId)
    })
}

const handleCreate = ({ company, role }) => {
  fetch('http://127.0.0.1:8000/jobs', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ company, role })
  })
    .then(response => response.json())
    .then(newJob => setJobs([...jobs, newJob]))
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

const handleEditChange = (jobId, field, value) => {
  setEditFormData(prev => ({
    ...prev,
    [jobId]: { ...prev[jobId], [field]: value }
  }))
}

const filteredJobs = jobs
  .filter(job => statusFilter === 'all' || job.status === statusFilter)
  .filter(job => searchTerm === '' || job.company.toLowerCase().includes(searchTerm.toLowerCase()) 
  || job.role.toLowerCase().includes(searchTerm.toLowerCase()))


  // --- Render ---
  return (
  <div className="min-h-screen bg-gray-100 py-8">
    <div className="max-w-2xl mx-auto px-4">
      <h1 className="text-4xl font-bold text-gray-900 mb-6">Job Tracker</h1>
        <NewJobForm onSubmit={handleCreate} />
        <div className="relative">
          <FontAwesomeIcon icon={faMagnifyingGlass} className="absolute left-3 top-3 text-gray-400" />
          <input
              type="text"
              placeholder="Search" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 border border-gray-300 bg-white rounded px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex gap-2 mb-4">
          {['all', 'applied', 'interviewing', 'offer', 'rejected'].map(status => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-1 rounded ${statusFilter === status ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>

      <ul className="space-y-3">
        {filteredJobs.map(job => (
            <JobItem
              key={job.id}
              job={job}
              isExpanded={expandedIds.has(job.id)}
              editData={editFormData[job.id]}
              onToggleExpand={() => toggleExpanded(job.id)}
              onDelete={() => handleDelete(job.id)}
              onSave={() => handleSave(job.id)}
              onEditChange={(field, value) => handleEditChange(job.id, field, value)}
            />
        ))}
      </ul>
    </div>
  </div>
)
}

export default App