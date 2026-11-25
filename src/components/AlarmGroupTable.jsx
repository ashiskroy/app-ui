import { Fragment } from 'react';

export default function AlarmGroupTable({ grouped, expandedStates, onToggleState }) {
  if (grouped.length === 0) {
    return <div className="alert alert-info">No alarms found for the selected date range.</div>;
  }

  return (
    <table className="results-table">
      <thead>
        <tr>
          <th style={{ width: '2.5rem' }}></th>
          <th>State</th>
          <th># of Alarms</th>
        </tr>
      </thead>
      <tbody>
        {grouped.map((group) => {
          const isExpanded = expandedStates.has(group.state);
          return (
            <Fragment key={group.state}>
              <tr className="results-row-state" onClick={() => onToggleState(group.state)}>
                <td className="expand-toggle">{isExpanded ? '▼' : '▶'}</td>
                <td>{group.state}</td>
                <td>{group.total}</td>
              </tr>
              {isExpanded && (
                <tr className="results-row-detail">
                  <td></td>
                  <td colSpan={2}>
                    <table className="results-subtable">
                      <thead>
                        <tr>
                          <th>Alarm Type</th>
                          <th># of Alarms</th>
                        </tr>
                      </thead>
                      <tbody>
                        {group.alarmTypes.map((entry) => (
                          <tr key={entry.alarmType}>
                            <td>{entry.alarmType}</td>
                            <td>{entry.count}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </td>
                </tr>
              )}
            </Fragment>
          );
        })}
      </tbody>
    </table>
  );
}
