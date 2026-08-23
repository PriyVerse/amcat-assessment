import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Logo from '../components/Logo.jsx'

export default function LoginPage() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    navigate('/start')
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex h-14 items-center justify-between bg-white px-6 shadow-sm">
        <Logo size={42} />
        <label className="sr-only" htmlFor="lang">
          Language
        </label>
        <select
          id="lang"
          defaultValue="en-US"
          className="rounded-md border border-hairline bg-white px-3 py-1.5 text-sm text-ink"
        >
          <option value="en-US">English (US)</option>
        </select>
      </header>
      <main className="login-backdrop login-skyline relative flex flex-1 items-center justify-center px-4">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-[380px] rounded-xl bg-white px-8 py-8 shadow-[0_8px_30px_rgba(0,0,0,0.18)]"
        >
          <h1 className="mb-6 text-center text-2xl font-bold text-[#444]">Login</h1>
          <input
            type="text"
            name="username"
            placeholder="Username"
            autoComplete="username"
            className="mb-4 w-full rounded-md border border-[#d0d0d0] px-3 py-2.5 text-sm outline-none placeholder:text-[#aaa] focus:border-login-btn"
          />
          <div className="relative mb-6">
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              placeholder="Password"
              autoComplete="current-password"
              className="w-full rounded-md border border-[#d0d0d0] px-3 py-2.5 pr-10 text-sm outline-none placeholder:text-[#aaa] focus:border-login-btn"
            />
            <button
              type="button"
              className="absolute top-1/2 right-2 -translate-y-1/2 text-[#888]"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? '◉' : '⊘'}
            </button>
          </div>
          <button
            type="submit"
            className="w-full rounded-md bg-login-btn py-2.5 text-sm font-bold tracking-wider text-white uppercase hover:bg-login-btn-hover"
          >
            LOGIN
          </button>
          <p className="mt-4 text-center text-xs text-muted">
            <Link to="/preview" className="underline">
              Screen preview
            </Link>
          </p>
        </form>
      </main>
    </div>
  )
}
