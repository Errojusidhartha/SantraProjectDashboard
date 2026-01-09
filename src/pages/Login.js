import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // Store token
    localStorage.setItem("token", "dummy-token");

    // Redirect to dashboard
    navigate("/dashboard");
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="brand">
          <div className="logo"></div>
          <span>DASHBOARD</span>
        </div>

        <h1>
          HELLO,<br />Welcome Back
        </h1>

        <p className="subtitle">
          Hey, welcome back to your special place
        </p>

        <form onSubmit={handleLogin}>
          <input type="email" placeholder="Email Address" required />
          <input type="password" placeholder="Password" required />

          <div className="options">
            <label>
              <input type="checkbox" /> Remember me
            </label>
            <span className="forgot">Forgot Password?</span>
          </div>

          <button type="submit">Sign In</button>
        </form>

        <p className="signup">
          Don’t have an account? <span>Sign Up</span>
        </p>
      </div>
    </div>
  );
}

export default Login;
