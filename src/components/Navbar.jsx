import { Link } from 'react-router'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const { logout, user} = useAuth()
  return (
    <nav>
      <Link to='/'>Homepage</Link> 
       <Link to='/stations'>Stations</Link>
      {user 
      ? 
      (<>
      <Link to='/dashboard'>Dashboard</Link>
       {user.role === 'admin' && (
          <Link to='/stations/create'>Create Station</Link>
          )}
          <Link to='/fuel-calculator'>fuel-calculator</Link>
      <button onClick={logout}>Sign Out</button>
      </>) : 
      (<>
        <Link to='/sign-up'>Sign Up</Link>
        <Link to='/sign-in'>Sign In</Link>
      </>)}
    </nav>
  )
}

export default Navbar