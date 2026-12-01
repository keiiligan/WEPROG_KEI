import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import MemberCard from './components/MemberCard'
import AddMemberForm from './components/AddMemberForm'
import './App.css'

const initialMembers = [
  {
      id: 1,
      name: 'Tony Stark',
      role: 'Frontend Developer',
      isOnline: true },
  {
      id: 2,
      name: 'Peter Parker',
      role: 'Backend Developer',
      isOnline: false },
  {
      id: 3,
      name: 'Steve Rogers',
      role: 'UI/UX Designer',
      isOnline: false },
  {
      id: 3,
      name: 'Thor Odinson',
      role: 'Research',
      isOnline: true }
]

function getInitialDark() {
  const saved = localStorage.getItem('theme')
  if (saved) return saved === 'dark'
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

function App() {
  const [members, setMembers] = useState(initialMembers)
  const [isDark, setIsDark] = useState(getInitialDark)

  // Tell the CSS which theme to use (see :root[data-theme] in App.css)
  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light'
    localStorage.setItem('theme', isDark ? 'dark' : 'light')
  }, [isDark])

  const onlineCount = members.filter((m) => m.isOnline).length

  function handleAddMember(name, role) {
    setMembers((prev) => [...prev, { id: Date.now(), name, role, isOnline: false }])
  }

  function handleToggleStatus(id) {
    setMembers((prev) =>
      prev.map((m) => (m.id === id ? { ...m, isOnline: !m.isOnline } : m))
    )
  }

  function handleRemove(id) {
    setMembers((prev) => prev.filter((m) => m.id !== id))
  }

  return (
    <>
      <Navbar
        brandName="Stark Industry"
        onlineCount={onlineCount}
        totalCount={members.length}
        isDark={isDark}
        onToggleDark={() => setIsDark((d) => !d)}
      />

      <main className="main">
        <AddMemberForm onAdd={handleAddMember} />

        {members.length === 0 ? (
          <p className="empty-text">No members yet. Add one above.</p>
        ) : (
          <div className="member-grid">
            {members.map((member) => (
              <MemberCard
                key={member.id}
                member={member}
                onToggleStatus={handleToggleStatus}
                onRemove={handleRemove}
              />
            ))}
          </div>
        )}
      </main>
    </>
  )
}

export default App