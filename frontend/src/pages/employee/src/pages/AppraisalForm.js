import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './PageStyles.css';
import { getAppraisalForm, submitAppraisalForm } from '../utils/appraisalUtils';

const AppraisalForm = () => {
  const [formData, setFormData] = useState({
    taskManagement: '',
    qualityOfWork: '',
    punctuality: '',
    communication: '',
    problemSolving: '',
    initiative: '',
    teamwork: '',
    adaptability: '',
    resourceUtilization: '',
    goalAlignment: ''
  });
  const [formId, setFormId] = useState(null);
  const [formMonth, setFormMonth] = useState('February');
  const [formYear, setFormYear] = useState('2025');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Get form ID from URL or use default
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id') || '1';
    setFormId(parseInt(id));
    
    // Load existing form data if available
    const existingForm = getAppraisalForm(id);
    if (existingForm) {
      if (existingForm.formData) {
        setFormData(existingForm.formData);
      }
      if (existingForm.month) setFormMonth(existingForm.month);
      if (existingForm.year) setFormYear(existingForm.year);
    }
  }, []);

  // Add keyboard shortcut for back button (Escape key)
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        // Check if there's unsaved data
        const hasUnsavedData = Object.values(formData).some(value => value !== '');
        
        if (hasUnsavedData) {
          const confirmLeave = window.confirm('You have unsaved changes. Are you sure you want to go back?');
          if (!confirmLeave) {
            return;
          }
        }
        
        navigate('/appraisal');
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [formData, navigate]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Validate that all fields are filled
      const requiredFields = ['taskManagement', 'qualityOfWork', 'punctuality', 'communication', 'problemSolving', 'initiative'];
      const missingFields = requiredFields.filter(field => !formData[field]);
      
      if (missingFields.length > 0) {
        alert('Please fill in all required fields before submitting.');
        setIsSubmitting(false);
        return;
      }
      
      const result = submitAppraisalForm(formId, formData);
      if (result.success) {
        alert('Appraisal submitted successfully!');
        navigate('/appraisal');
      } else {
        alert('Failed to submit appraisal. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting appraisal:', error);
      alert('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    // Check if there's unsaved data
    const hasUnsavedData = Object.values(formData).some(value => value !== '');
    
    if (hasUnsavedData) {
      const confirmLeave = window.confirm('You have unsaved changes. Are you sure you want to go back?');
      if (!confirmLeave) {
        return;
      }
    }
    
    navigate('/appraisal');
  };

  const handleBack = () => {
    handleCancel();
  };

  const evaluationOptions = [
    'Does Not Meet Expectations',
    'Sometimes Meets Expectations / Needs Development',
    'Meets All Expectations',
    'Often Exceeds Expectations',
    'Consistently Exceeds Expectations'
  ];

  const evaluationFields = [
    { key: 'taskManagement', label: 'Task Management' },
    { key: 'qualityOfWork', label: 'Quality of Work' },
    { key: 'punctuality', label: 'Punctuality' },
    { key: 'communication', label: 'Communication' },
    { key: 'problemSolving', label: 'Problem Solving' },
    { key: 'initiative', label: 'Initiative/Proactiveness' },
    { key: 'teamwork', label: 'Teamwork' },
    { key: 'adaptability', label: 'Adaptability' },
    { key: 'resourceUtilization', label: 'Resource Utilization' },
    { key: 'goalAlignment', label: 'Goal Alignment' }
  ];

  return (
    <div className="page-container">
      <div className="form-header">
        <button className="back-button" onClick={handleBack}>
          ← Back
        </button>
      </div>
      <div className="appraisal-form-container">
        <h1>Appraisal Form {formMonth}- {formYear}</h1>
        <p className="form-instruction">provide your self-evaluation.</p>
        
        <form onSubmit={handleSubmit} className="appraisal-form">
          {evaluationFields.map((field) => (
            <div key={field.key} className="form-field">
              <label className="field-label">{field.label}</label>
              <select
                className="form-select"
                value={formData[field.key]}
                onChange={(e) => handleInputChange(field.key, e.target.value)}
                required
              >
                <option value="">-Select option-</option>
                {evaluationOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          ))}
          
          <div className="form-actions">
            <button
              type="button"
              className="cancel-btn"
              onClick={handleCancel}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Submitting...' : 'Submit Self Review'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AppraisalForm;
