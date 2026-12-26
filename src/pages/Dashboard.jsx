import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    navigate('/');
  };

  useEffect(() => {
    if (!location?.state?.user?.email) {
      navigate('/');
    }
  }, []);

  return (
    <div id="nexa-fancy">
      <div className="bubble b1"></div>
      <div className="bubble b2"></div>
      <div className="bubble b3"></div>

      <div className="shell">
        <div className="dash">
          <div className="dash-icon">✦</div>

          <h3>You're in! 🎉</h3>

          <p>Welcome to our colorful Nexa dashboard.</p>

          <div className="dash-panel">
            <strong>Hi {location?.state?.user?.name}</strong>

            <p>Your email id is {location?.state?.user?.email}</p>

            <p>Everything looks bright today!</p>
          </div>

          <button
            type="button"
            className="submit"
            onClick={handleLogout}
          >
            Logout →
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;