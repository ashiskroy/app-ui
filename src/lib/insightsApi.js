import { API_BASE_URL } from '../config.js';

async function parseErrorMessage(response) {
  try {
    const body = await response.json();
    if (body && body.message) {
      return body.message;
    }
  } catch {
    // response body was not JSON, fall through to the status-based message
  }
  return `Request failed with status ${response.status}`;
}

async function postJson(path, body) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    throw new Error(await parseErrorMessage(response));
  }
  return response.json();
}

export function toNarratePayload(startDate, endDate, grouped) {
  return {
    start_date: startDate,
    end_date: endDate,
    groups: grouped.map((group) => ({
      state: group.state,
      total: group.total,
      alarm_types: group.alarmTypes.map((entry) => ({
        alarm_type: entry.alarmType,
        count: entry.count,
      })),
    })),
  };
}

export async function fetchFilterOptions() {
  const response = await fetch(`${API_BASE_URL}/api/v1/alarms/filters`);
  if (!response.ok) {
    throw new Error(await parseErrorMessage(response));
  }
  const data = await response.json();
  return { states: data.states ?? [], alarmTypes: data.alarm_types ?? [] };
}

export async function postNarrate(payload) {
  const data = await postJson('/api/v1/insights/narrate', payload);
  return { insight: data.insight };
}

export async function postCustomInsight(payload) {
  const data = await postJson('/api/v1/insights/custom', payload);
  return { answer: data.answer, recordCount: data.record_count };
}
