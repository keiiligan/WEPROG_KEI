import { useState } from 'react'

function AddMemberForm({ onAdd }) {
  const [name, setName] = useState('')
  const [role, setRole] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!name.trim() || !role.trim()) return
    onAdd(name.trim(), role.trim())
    setName('')
    setRole('')
  }

  return (
    <form className="card add-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />
      <button
        type="submit"
        className="btn btn-primary"
        disabled={!name.trim() || !role.trim()}
      >
        Add Member
      </button>
    </form>
  )
}

export default AddMemberForm