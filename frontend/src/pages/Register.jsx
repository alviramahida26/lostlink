import './Register.css'

function Register() {
  return (
    <div className="register-page">
      <div className="register-card">
        <div className="register-logo">LostLink</div>

        <h1>Create Account</h1>
        <p className="register-subtitle">
          Join LostLink and help reunite lost belongings
        </p>

        <form>
          <label>Full Name</label>
          <input type="text" placeholder="Enter your full name" />

          <label>Email Address</label>
          <input type="email" placeholder="Enter your email" />

          <label>Password</label>
          <input type="password" placeholder="Create a password" />

          <label>Confirm Password</label>
          <input type="password" placeholder="Confirm your password" />

          <button type="submit">Create Account</button>
        </form>

        <p className="login-text">
          Already have an account? <a href="/">Sign In</a>
        </p>
      </div>
    </div>
  )
}

export default Register