import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAngleDown, faX, faLink } from '@fortawesome/free-solid-svg-icons'

function JobItem({job, isExpanded, editData, onToggleExpand, onDelete, onSave, onEditChange}) {
    return (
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
              {job.salary && 
                <div className="text-sm text-gray-500">
                  ${job.salary}/{job.salary_type === 'hourly' ? 'hr' : job.salary_type === 'yearly' ? 'yr' : 'total'}
                </div>
              }
              {job.location && <div className="text-sm text-gray-500">{job.location}</div>}
              {job.url && (
                <a
                  href={job.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FontAwesomeIcon icon={faLink} />
                </a>
              )}
              <button onClick={() => onToggleExpand()}>
                <FontAwesomeIcon 
                  icon={faAngleDown} 
                  className={`transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                />
              </button>
              <button onClick={() => (onDelete())}>
                <FontAwesomeIcon icon={faX} style={{color: "rgb(255, 0, 0)",}} />
              </button>
            </div>
          </div>
          {isExpanded && (
            <div className="mt-4 border-t pt-4 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Salary</label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      placeholder="Amount"
                      value={editData.salary ?? ''}
                      onChange={e => onEditChange('salary', e.target.value ? parseFloat(e.target.value) : null)}
                      className="flex-1 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <select
                      value={editData.salary_type}
                      onChange={e => onEditChange('salary_type', e.target.value)}
                      className="border border-gray-300 rounded px-2 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="yearly">Yearly</option>
                      <option value="hourly">Hourly</option>
                      <option value="total">Total</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Location</label>
                  <input
                    type="text"
                    placeholder="Location"
                    value={editData.location}
                    onChange={e => onEditChange('location', e.target.value)}
                    className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-gray-600 mb-1">URL</label>
                  <input
                    type="text"
                    placeholder="URL"
                    value={editData.url}
                    onChange={e => onEditChange('url', e.target.value)}
                    className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Status</label>
                  <select
                    value={editData.status}
                    onChange={e => onEditChange('status', e.target.value)}
                    className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="applied">Applied</option>
                    <option value="interviewing">Interviewing</option>
                    <option value="offer">Offer</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Notes</label>
                <textarea
                  rows = {3}
                  placeholder="Notes"
                  value={editData.notes}
                  onChange={e => onEditChange('notes', e.target.value)}
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button onClick={() => onSave()}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                Save
              </button>
            </div>
          )}
          </li>
    )
}
export default JobItem