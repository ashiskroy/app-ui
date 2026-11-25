import { useEffect, useState } from 'react';
import { validateDateRange } from '../lib/dateValidation.js';
import { fetchFilterOptions, postCustomInsight } from '../lib/insightsApi.js';
import AiInsightPanel from '../components/AiInsightPanel.jsx';

export default function CustomAiInsights() {
  const [states, setStates] = useState([]);
  const [alarmTypes, setAlarmTypes] = useState([]);
  const [filtersError, setFiltersError] = useState('');

  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [state, setState] = useState('');
  const [alarmType, setAlarmType] = useState('');
  const [question, setQuestion] = useState('');

  const [validationError, setValidationError] = useState('');
  const [loading, setLoading] = useState(false);
  const [requestError, setRequestError] = useState('');
  const [answer, setAnswer] = useState('');
  const [recordCount, setRecordCount] = useState(null);

  useEffect(() => {
    fetchFilterOptions()
      .then((options) => {
        setStates(options.states);
        setAlarmTypes(options.alarmTypes);
      })
      .catch((error) => {
        setFiltersError(error.message || 'Unable to load state/alarm type filters.');
      });
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setValidationError('');
    setRequestError('');

    const result = validateDateRange(startDate, endDate);
    if (!result.valid) {
      setValidationError(result.error);
      return;
    }
    if (!question.trim()) {
      setValidationError('Please enter a question.');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        start_date: startDate,
        end_date: endDate,
        state: state || null,
        alarm_type: alarmType || null,
        question: question.trim(),
      };
      const insightResult = await postCustomInsight(payload);
      setAnswer(insightResult.answer);
      setRecordCount(insightResult.recordCount);
    } catch (error) {
      setRequestError(error.message || 'Unable to get an AI answer.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="page">
      <h2 className="page-title">Custom AI Insights</h2>
      <p className="page-subtitle">
        Scope a date range and optional filters, then ask your own question about the matching alarms.
      </p>

      {filtersError && <div className="alert alert-error">{filtersError}</div>}

      <form className="alarm-form custom-insight-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="custom-start-date">Start Date</label>
          <input
            id="custom-start-date"
            type="text"
            placeholder="YYYY-MM-DD"
            value={startDate}
            onChange={(event) => setStartDate(event.target.value)}
          />
        </div>
        <div className="form-field">
          <label htmlFor="custom-end-date">End Date</label>
          <input
            id="custom-end-date"
            type="text"
            placeholder="YYYY-MM-DD"
            value={endDate}
            onChange={(event) => setEndDate(event.target.value)}
          />
        </div>
        <div className="form-field">
          <label htmlFor="custom-state">State</label>
          <select
            id="custom-state"
            className="filter-select"
            value={state}
            onChange={(event) => setState(event.target.value)}
          >
            <option value="">Any</option>
            {states.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="custom-alarm-type">Alarm Type</label>
          <select
            id="custom-alarm-type"
            className="filter-select"
            value={alarmType}
            onChange={(event) => setAlarmType(event.target.value)}
          >
            <option value="">Any</option>
            {alarmTypes.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </div>
        <div className="form-field" style={{ flex: '1 1 100%' }}>
          <label htmlFor="custom-question">Question</label>
          <textarea
            id="custom-question"
            className="question-textarea"
            placeholder="e.g. Which transmitter had the most alarms in this period?"
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
          />
        </div>
        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Asking...' : answer ? 'Ask again' : 'Submit'}
        </button>
      </form>

      {validationError && <div className="alert alert-error">{validationError}</div>}
      {requestError && <div className="alert alert-error">{requestError}</div>}

      {(answer || loading) && (
        <AiInsightPanel
          label="Answer"
          loading={loading}
          error=""
          content={answer}
          footer={recordCount !== null ? `Based on ${recordCount} matching alarm record(s).` : ''}
        />
      )}
    </section>
  );
}
