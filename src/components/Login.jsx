import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from "axios";

const Login = ({setShowLogin}) => {
  const navigate = useNavigate();
  const API_URL = import.meta.env.VITE_API_URL;

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.email.trim() || !formData.password.trim()) {
      setError('Please enter your email and password.');
      return;
    }

      try {
        const loginDetails = await axios.post(`${API_URL}/api/login`, {
          email: formData.email,
          password: formData.password
        });

        if (loginDetails?.data?.success) {
          navigate('/dashboard', {state: {user: loginDetails?.data?.user}});
        } else {
          setError("Invalid login credentials");
        }
    } catch {
      setError("Invalid login credentials");
    }
  };

  return (
    <div id="nexa-fancy">
      <div className="bubble b1"></div>
      <div className="bubble b2"></div>
      <div className="bubble b3"></div>

      <div className="shell">
        <div className="art">
          <div className="brand">
            ✦ nexa<span>.</span>
          </div>

          <div className="art-circle"></div>

          <div className="art-content">
            <h2>
              Your world.
              <br />
              Your space.
              <br />
              Your possibilities.
            </h2>
          </div>
        </div>

        <div className="form-side">
          <div className="eyebrow">WELCOME BACK</div>

          <h3>Hello Again! 👋</h3>

          <p className="subtitle">
            Sign in and let the magic begin.
          </p>

          <form onSubmit={handleLogin}>
            <div className="field">
              <label htmlFor="email">Email Address</label>

              <input
                name="email"
                type="email"
                placeholder="Email"
                autoComplete="email"
                value={formData?.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="password">Password</label>

              <div className="password">
                <input
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Password"
                  autoComplete="current-password"
                  minLength={6}
                  value={formData?.password}
                  onChange={handleChange}
                  required
                />

                <button
                  type="button"
                  className="show"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <button type="submit" className="submit">
              Let's Go! →
            </button>

            <div className="error" role="alert">
              {error}
            </div>
          </form>

          <p className="footer">
            Don't have an account?{' '}
            <a
              href="#"
              onClick={() => setShowLogin(false)}
            >
              Sign up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;