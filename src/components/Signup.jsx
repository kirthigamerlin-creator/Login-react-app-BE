import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from "axios";

const Signup = ({ setShowLogin }) => {
    const navigate = useNavigate();
    const API_URL = import.meta.env.VITE_API_URL;

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        rePassword: '',
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showRePassword, setShowRePassword] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSignup = async (e) => {
        e.preventDefault();

        if (formData.password !== formData.rePassword) {
            setError('Passwords do not match!');
            return;
        }
        setError('');

        if (!formData.email.trim() || !formData.password.trim() || !formData?.name.trim()) {
            setError('Please enter required details.');
            return;
        }

        try {
            const signupDetails = await axios.post(`${API_URL}/api/signup`, {
                email: formData.email,
                password: formData.password,
                name: formData?.name
            });

            if (signupDetails?.data?.success) {
                setShowLogin(true);
            } else {
                setError("User already exists");
            }
        } catch {
           setError("User already exists");
        };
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
                        Sign up and let the magic begin.
                    </p>

                    <form onSubmit={handleSignup}>
                        <div className="field">
                            <label htmlFor="name">Name</label>

                            <input
                                name="name"
                                type="text"
                                placeholder="Name"
                                value={formData?.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="field">
                            <label htmlFor="email">Email Address</label>

                            <input
                                name="email"
                                type="email"
                                placeholder="Email"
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

                        <div className="field">
                            <label htmlFor="password">Reenter Password</label>

                            <div className="password">
                                <input
                                    name="rePassword"
                                    type={showRePassword ? 'text' : 'password'}
                                    placeholder="Reenter Password"
                                    value={formData?.rePassword}
                                    onChange={handleChange}
                                    required
                                />

                                <button
                                    type="button"
                                    className="show"
                                    onClick={() => setShowRePassword(!showRePassword)}
                                >
                                    {showPassword ? 'Hide' : 'Show'}
                                </button>
                            </div>
                        </div>

                        <button type="submit" className="submit">
                            Signup →
                        </button>

                        <div className="error" role="alert">
                            {error}
                        </div>
                    </form>

                    <p className="footer">
                        Already have an account?{' '}
                        <a
                            href="#"
                            onClick={() => setShowLogin(true)}
                        >
                            Login
                        </a>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Signup;