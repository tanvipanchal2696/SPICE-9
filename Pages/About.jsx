import { useState } from "react";

function About() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value
    });

    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Please enter your name.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email.";
    }

    if (form.message.trim().length < 10) {
      newErrors.message = "Message must contain at least 10 characters.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);

      setForm({
        name: "",
        email: "",
        message: ""
      });
    }
  };

  return (
    <section className="container section page-section">

      <span className="eyebrow">ABOUT OUR PROJECT</span>

      <h1 className="page-title">
        Cooking Made Easy
      </h1>

      <p className="page-intro about-intro">
        Recipe Finder helps users discover recipes,
        explore food categories and learn how to prepare
        delicious meals.
      </p>

      <div className="about-grid">

        <div className="about-card">
          <span>🔎</span>
          <h3>Discover</h3>
          <p>
            Search recipes and explore different categories.
          </p>
        </div>

        <div className="about-card">
          <span>📖</span>
          <h3>Learn</h3>
          <p>
            Read ingredients and cooking instructions.
          </p>
        </div>

        <div className="about-card">
          <span>❤️</span>
          <h3>Save</h3>
          <p>
            Save your favourite recipes for later.
          </p>
        </div>

      </div>

      <div className="feedback-layout">

        <div>
          <span className="eyebrow">YOUR OPINION MATTERS</span>

          <h2>Share Your Feedback</h2>

          <p>
            Tell us about your experience with Recipe Finder.
          </p>

          <p className="muted">
            This form demonstrates controlled inputs
            and client-side validation. It does not send
            feedback to a server.
          </p>
        </div>

        <form
          className="feedback-form"
          onSubmit={handleSubmit}
          noValidate
        >

          <label>
            Full Name

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your name"
            />
          </label>

          {errors.name && (
            <small className="field-error">
              {errors.name}
            </small>
          )}

          <label>
            Email Address

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />
          </label>

          {errors.email && (
            <small className="field-error">
              {errors.email}
            </small>
          )}

          <label>
            Your Feedback

            <textarea
              name="message"
              rows="4"
              value={form.message}
              onChange={handleChange}
              placeholder="Write your feedback..."
            />
          </label>

          {errors.message && (
            <small className="field-error">
              {errors.message}
            </small>
          )}

          <button
            type="submit"
            className="button button-primary"
          >
            Submit Feedback
          </button>

          {submitted && (
            <p className="success-message">
              Thank you! Your feedback has been validated.
            </p>
          )}

        </form>

      </div>

    </section>
  );
}

export default About;
