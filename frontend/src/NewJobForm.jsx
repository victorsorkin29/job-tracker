import { useState } from 'react'

function NewJobForm({ onSubmit }) {
  const [company, setCompany] = useState('')
  const [role, setRole] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit({ company, role })
    setCompany('')
    setRole('')
  }

  return (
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
  )
}

export default NewJobForm