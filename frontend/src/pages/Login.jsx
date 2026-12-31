import './Login.css'

function Login() {
  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">LostLink</div>

        <h1>Welcome Back</h1>
        <p className="login-subtitle">
          Sign in to continue to your account
        </p>

        <form>
          <label>Email Address</label>
          <input type="email" placeholder="Enter your email" />

          <label>Password</label>
          <input type="password" placeholder="Enter your password" />

          <button type="submit">Sign In</button>
        </form>

        <p className="register-text">
          Don't have an account? <a href="/register">Create Account</a>
        </p>
      </div>
    </div>
  )
}

export default Login