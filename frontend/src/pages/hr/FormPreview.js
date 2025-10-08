import React, { useState, useEffect, useCallback } from 'react';
import { FiX, FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import './FormPreview.css';

const FormPreview = ({ form, onClose, isModal = true }) => {
  const questions = Array.isArray(form?.questions) ? form.questions : [];
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [responses, setResponses] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [previewMode, setPreviewMode] = useState('overview'); // 'overview', 'step-by-step', 'results'

  const safeClose = useCallback(() => {
    if (typeof onClose === 'function') {
      onClose();
    } else {
      setPreviewMode('overview');
      setShowResults(false);
      setCurrentQuestion(0);
    }
  }, [onClose]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') safeClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [safeClose]);

  const startStepByStep = () => {
    setCurrentQuestion(0);
    setShowResults(false);
    setPreviewMode('step-by-step');
  };

  const handleResponseChange = (questionId, value) => {
    setResponses(prev => ({ ...prev, [questionId]: value }));
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) setCurrentQuestion(currentQuestion + 1);
    else setPreviewMode('results');
  };

  const handlePrevious = () => { if (currentQuestion > 0) setCurrentQuestion(currentQuestion - 1); };

  const handleSubmit = () => { setPreviewMode('results'); };

  const renderQuestion = (question) => {
    if (!question) return <div className="empty-state">No question to display.</div>;
    const currentResponse = responses[question.id] || '';
    switch (question.type) {
      case 'rating': {
        const opts = Array.isArray(question.options) ? question.options : [];
        const normalized = opts.map((opt, idx) => typeof opt === 'string' ? { label: opt, points: (opts.length === 5 ? idx + 1 : 1) } : opt);
        if (normalized.length === 0) return <div className="empty-state">No options configured.</div>;
        return (
          <div className="rating-options">
            {normalized.map((option, index) => (
              <label key={index} className="rating-option">
                <input type="radio" name={`question-${question.id}`} value={option.points} checked={currentResponse === String(option.points)} onChange={(e) => handleResponseChange(question.id, e.target.value)} />
                <span className="rating-label">{option.label} ({option.points})</span>
              </label>
            ))}
          </div>
        );
      }
      default:
        return <div className="empty-state">Unknown question type</div>;
    }
  };

  const QuestionsPreviewPanel = () => (
    <div className="questions-preview-panel">
      <h4>Questions Preview</h4>
      <div className="questions-list">
        {questions.length === 0 ? (
          <div className="empty-state">No questions added yet.</div>
        ) : (
          questions.map((q, i) => (
            <button
              key={q?.id ?? i}
              className={`question-chip ${i === currentQuestion ? 'active' : ''}`}
              onClick={() => setCurrentQuestion(i)}
              title={q?.question || 'Untitled question'}
            >
              Q{i + 1}
            </button>
          ))
        )}
      </div>
    </div>
  );

  const renderOverview = () => (
    <div className="preview-overview">
      <div className="overview-header">
        <h3>Form Overview</h3>
        <p>Preview how your form will appear to users</p>
      </div>
      
      <div className="form-info-card">
        <h4>{form?.title || 'Untitled Form'}</h4>
        <p className="form-description">{form?.description || 'No description provided.'}</p>
        <div className="form-meta">
          <span className="meta-item"><strong>{questions.length}</strong> Questions</span>
          <span className="meta-item"><strong>{form?.category || '—'}</strong> Category</span>
          <span className="meta-item"><strong>{form?.status || '—'}</strong> Status</span>
        </div>
      </div>

      <div className="questions-preview">
        <h4>Questions Preview</h4>
        <div className="questions-list">
          {questions.length === 0 ? (
            <div className="empty-state">No questions added yet.</div>
          ) : (
            questions.map((question, index) => (
              <div key={question?.id ?? index} className="question-preview-item">
                <div className="question-number">Q{index + 1}</div>
                <div className="question-content">
                  <h5>{question?.question || 'Untitled question'}</h5>
                  <div className="question-meta">
                    {question?.required && <span className="required-badge">Required</span>}
                  </div>
                  {Array.isArray(question?.options) && question.options.length > 0 && (
                    <div className="question-options-preview">
                      {question.options.slice(0, 3).map((option, optIndex) => {
                        const optObj = typeof option === 'string' ? { label: option } : option;
                        return <span key={optIndex} className="option-preview">{optObj.label}</span>;
                      })}
                      {question.options.length > 3 && (
                        <span className="more-options">+{question.options.length - 3} more</span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="overview-actions">
        <button className="btn-secondary" onClick={startStepByStep} disabled={questions.length === 0}>Start Step-by-Step Preview</button>
        <button className="btn-primary" onClick={safeClose}>Close Preview</button>
      </div>
    </div>
  );

  const renderResults = () => (
    <div className="preview-results">
      <h3>Form Preview Complete</h3>
      <p>This is how your form will look to users. Here's a summary of the responses:</p>
      <div className="results-summary">
        {questions.map((question, index) => (
          <div key={question?.id ?? index} className="result-item">
            <h4>Q{index + 1}: {question?.question || 'Untitled question'}</h4>
            <p><strong>Response:</strong> {responses[question?.id] || 'No response'}</p>
          </div>
        ))}
      </div>
      <div className="results-actions">
        <button className="btn-secondary" onClick={startStepByStep} disabled={questions.length === 0}>Preview Again</button>
        <button className="btn-primary" onClick={safeClose}>Close Preview</button>
      </div>
    </div>
  );

  if (!form) {
    return (
      <div className="form-preview-container" onClick={isModal ? safeClose : undefined}>
        <div className="preview-error" onClick={(e) => e.stopPropagation()}>
          <h3>No form to preview</h3>
          <button className="btn-primary" onClick={safeClose}>Close</button>
        </div>
      </div>
    );
  }

  if (previewMode === 'results' || showResults) {
    return (
      <div className="form-preview-container" onClick={isModal ? safeClose : undefined}>
        {isModal && (
          <div className="preview-header" onClick={(e) => e.stopPropagation()}>
            <h2>Form Preview - {form?.title || 'Untitled Form'}</h2>
            <button className="close-btn" onClick={safeClose}><FiX /></button>
          </div>
        )}
        <div className="preview-content" onClick={(e) => e.stopPropagation()}>
          {renderResults()}
        </div>
      </div>
    );
  }

  if (previewMode === 'overview') {
    return (
      <div className="form-preview-container" onClick={isModal ? safeClose : undefined}>
        {isModal && (
          <div className="preview-header" onClick={(e) => e.stopPropagation()}>
            <h2>Form Preview - {form?.title || 'Untitled Form'}</h2>
            <button className="close-btn" onClick={safeClose}><FiX /></button>
          </div>
        )}
        <div className="preview-content" onClick={(e) => e.stopPropagation()}>
          {renderOverview()}
        </div>
      </div>
    );
  }

  const currentQ = questions[currentQuestion];

  return (
    <div className="form-preview-container" onClick={isModal ? safeClose : undefined}>
      {isModal && (
        <div className="preview-header" onClick={(e) => e.stopPropagation()}>
          <h2>Form Preview - {form?.title || 'Untitled Form'}</h2>
          <button className="close-btn" onClick={safeClose}><FiX /></button>
        </div>
      )}
      
      <div className="preview-content" onClick={(e) => e.stopPropagation()}>
        <div className="two-column">
          <div className="main-column">
            <div className="preview-progress">
              <div className="progress-bar"><div className="progress-fill" style={{ width: `${questions.length ? (((currentQuestion + 1) / questions.length) * 100) : 0}%` }}></div></div>
              <span className="progress-text">{questions.length ? `Question ${currentQuestion + 1} of ${questions.length}` : 'No questions'}</span>
            </div>

            <div className="preview-question">
              <div className="question-header">
                <h3>{currentQ?.question || 'Untitled question'}</h3>
                {currentQ?.required && (<span className="required-indicator">* Required</span>)}
              </div>
              <div className="question-content">{renderQuestion(currentQ)}</div>
            </div>

            <div className="preview-navigation">
              <button className="btn-secondary" onClick={handlePrevious} disabled={currentQuestion === 0}><FiArrowLeft /> Previous</button>
              <div className="question-indicators">
                {questions.map((_, index) => (
                  <button key={index} className={`indicator ${index === currentQuestion ? 'active' : ''} ${responses[questions[index]?.id] ? 'answered' : ''}`} onClick={() => setCurrentQuestion(index)}>{index + 1}</button>
                ))}
              </div>
              {questions.length === 0 ? null : currentQuestion === questions.length - 1 ? (
                <button className="btn-primary" onClick={handleSubmit}>Submit Form</button>
              ) : (
                <button className="btn-primary" onClick={handleNext}>Next <FiArrowRight /></button>
              )}
            </div>
          </div>
          <div className="side-column">
            <QuestionsPreviewPanel />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormPreview;

