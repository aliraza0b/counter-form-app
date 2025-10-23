import React from 'react';

function FormDisplay({ formData, setFormData, errors, setErrors, submittedHistory, setSubmittedHistory, isSubmitting, setIsSubmitting, successMessage, setSuccessMessage }) {
  // Validation
  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim() || formData.name.length < 2) newErrors.name = 'Name required (min 2 chars).';
    if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Valid email required.';
    if (!formData.age || formData.age < 18 || formData.age > 100) newErrors.age = 'Age must be 18-100.';
    if (formData.message.length > 200) newErrors.message = 'Message max 200 chars.';
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      const submission = { ...formData, timestamp: new Date().toLocaleString() };
      setSubmittedHistory(prev => [submission, ...prev.slice(0, 2)]);
      setSuccessMessage('Submitted successfully!');
      setFormData({ name: '', email: '', age: '', message: '' });
      setErrors({});
      setIsSubmitting(false);
      setTimeout(() => setSuccessMessage(''), 3000);
    }, 1000);
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset the form? This will clear all fields.')) {
      setFormData({ name: '', email: '', age: '', message: '' });
      setErrors({});
      setSuccessMessage('');
      setIsSubmitting(false); // Ensure no stuck loading state
    }
  };

  const exportData = () => {
    const dataStr = JSON.stringify(submittedHistory, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'form-submissions.json';
    a.click();
  };

  const isFormValid = !errors.name && !errors.email && !errors.age && !errors.message && formData.name && formData.email && formData.age;

  return (
    <div className="form-card">
      <h2>📝 Advanced Form</h2>
      {successMessage && <p className="success-message">{successMessage}</p>}
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="name">Name:</label>
          <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />
          {errors.name && <span className="error-message">{errors.name}</span>}
        </div>
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
          {errors.email && <span className="error-message">{errors.email}</span>}
        </div>
        <div className="form-group">
          <label htmlFor="age">Age:</label>
          <input type="number" id="age" name="age" value={formData.age} onChange={handleChange} min="18" max="100" required />
          {errors.age && <span className="error-message">{errors.age}</span>}
        </div>
        <div className="form-group">
          <label htmlFor="message">Message (Max 200 chars):</label>
          <textarea id="message" name="message" value={formData.message} onChange={handleChange} maxLength="200" />
          <div className="progress-bar">
            <div className="progress" style={{ width: `${(formData.message.length / 200) * 100}%` }}></div>
          </div>
          {errors.message && <span className="error-message">{errors.message}</span>}
        </div>
        <div className="button-group">
          <button type="submit" className="submit-button" disabled={!isFormValid || isSubmitting} title="Submit the form">
            {isSubmitting ? 'Submitting...' : 'Submit (Ctrl+Enter)'}
          </button>
          <button type="button" className="reset-button" onClick={handleReset} title="Reset all form fields">Reset</button>
          {submittedHistory.length > 0 && <button type="button" className="export-button" onClick={exportData} title="Download submissions as JSON">Export</button>}
        </div>
      </form>
      {submittedHistory.length > 0 && (
        <div className="submitted-data">
          <h3>Recent Submissions:</h3>
          {submittedHistory.map((sub, idx) => (
            <div key={idx} className="submission-item">
              <p><strong>Name:</strong> {sub.name} | <strong>Email:</strong> {sub.email} | <strong>Age:</strong> {sub.age}</p>
              <p><strong>Message:</strong> {sub.message}</p>
              <small>{sub.timestamp}</small>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FormDisplay;