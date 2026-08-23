import { Link } from 'react-router-dom'
import { screens } from '../data/mockAssessment.js'
import Logo from '../components/Logo.jsx'

export default function PreviewPage() {
  return (
    <div className="min-h-screen bg-page px-8 py-8">
      <div className="mb-6 flex items-center gap-3">
        <Logo size={48} />
        <div>
          <h1 className="text-xl font-bold">Visual foundation preview</h1>
          <p className="text-sm text-muted">Stage 1 screens — compare against /reference</p>
        </div>
      </div>
      <ul className="grid max-w-3xl gap-2">
        {Object.values(screens).map((screen) => (
          <li key={screen.path}>
            <Link
              to={screen.path}
              className="block rounded-md border border-hairline bg-white px-4 py-3 text-sm hover:bg-selected"
            >
              {screen.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
