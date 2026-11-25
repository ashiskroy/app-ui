import { useMemo, useState } from 'react';
import { API_BASE_URL } from '../config.js';
import { groupAlarms, totalAlarms } from '../lib/alarmGrouping.js';
import { validateDateRange } from '../lib/dateValidation.js';
import AlarmGroupTable from '../components/AlarmGroupTable.jsx';

export default function AlarmsCount() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [validationError, setValidationError] = useState('');
  const [requestError, setRequestError] = useState('');
  const [loading, setLoading] = useState(false);
  const [alarms, setAlarms] = useState(null);
  const [expandedStates, setExpandedStates] = useState(() => new Set());

  const grouped = useMemo(() => (alarms ? groupAlarms(alarms) : null), [alarms]);
  const total = useMemo(() => (grouped ? totalAlarms(grouped) : 0), [grouped]);

  function toggleState(state) {
    setExpandedStates((prev) => {
      const next = new Set(prev);
      if (next.has(state)) {
        next.delete(state);
      } else {
        next.add(state);
      }
      return next;
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setValidationError('');
    setRequestError('');

    const result = validateDateRange(startDate, endDate);
    if (!result.valid) {
      setValidationError(result.error);
      return;
    }

    setLoading(true);
    setAlarms(null);
    setExpandedStates(new Set());

    try {
      const url = `${API_BASE_URL}/api/v1/alarms?start_date=${startDate}&end_date=${endDate}`;
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }
      const data = await response.json();
      setAlarms(data);
    } catch (error) {
      setRequestError(error.message || 'Unable to fetch alarms.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="page">
      <h2 className="page-title">Alarms Count</h2>
      <p className="page-subtitle">
        Select a date range to see how many alarms started, grouped by state.
      </p>

      <form className="alarm-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="start-date">Start Date</label>
          <input
            id="start-date"
            type="text"
            placeholder="YYYY-MM-DD"
            value={startDate}
            onChange={(event) => setStartDate(event.target.value)}
          />
        </div>
        <div className="form-field">
          <label htmlFor="end-date">End Date</label>
          <input
            id="end-date"
            type="text"
            placeholder="YYYY-MM-DD"
            value={endDate}
            onChange={(event) => setEndDate(event.target.value)}
          />
        </div>
        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Loading...' : 'Submit'}
        </button>
      </form>

      {validationError && <div className="alert alert-error">{validationError}</div>}
      {requestError && <div className="alert alert-error">{requestError}</div>}

      {grouped && (
        <div className="results-panel">
          <div className="results-summary">
            Total alarms: <strong>{total}</strong>
          </div>
          <AlarmGroupTable grouped={grouped} expandedStates={expandedStates} onToggleState={toggleState} />
        </div>
      )}
    </section>
  );
}
