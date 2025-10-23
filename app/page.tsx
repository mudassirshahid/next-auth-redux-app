'use client'

import { useAppDispatch, useAppSelector } from './redux/hooks'
import { fetchUser, login, logout } from './redux/features/auth/authSlice'



export default function HomePage() {
  const dispatch = useAppDispatch()
  const { isAuthenticated, user, loading, error } = useAppSelector((state) => state.auth)

  const handleMockLogin = () => {
    const mockUser = {
      id: 1,
      name: 'Mudassir',
      email: 'mudassir@gmail.com',
    }
    const token = 'mock-token-123'

    dispatch(login({ user: mockUser, token }))
  }

  return (
    <main className="flex flex-col items-center justify-center p-10 gap-4 text-center">
      <h1 className="text-2xl font-bold">Redux Auth (Async and Manual)</h1>

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {isAuthenticated ? (
        <>
          <p>Welcome, {user?.name}</p>
          <button
            className="bg-red-500 text-white px-4 py-2 rounded"
            onClick={() => dispatch(logout())}
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <p>You are not logged in.</p>

          <div className="flex flex-col gap-2">
            <button
              className="bg-blue-500 text-white px-4 py-2 rounded"
              onClick={() => dispatch(fetchUser())}
            >
              Login via API
            </button>
            <button
              className="bg-gray-500 text-white px-4 py-2 rounded"
              onClick={handleMockLogin}
            >
              Login (Mock)
            </button>
          </div>
        </>
      )}
    </main>
  )
}
