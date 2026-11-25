export function groupAlarms(alarms) {
  const byState = new Map();

  for (const alarm of alarms) {
    const state = alarm.state ?? 'Unknown';
    if (!byState.has(state)) {
      byState.set(state, { state, total: 0, byAlarmType: new Map() });
    }
    const stateGroup = byState.get(state);
    stateGroup.total += 1;

    const alarmType = alarm.alarm_type ?? 'Unknown';
    stateGroup.byAlarmType.set(alarmType, (stateGroup.byAlarmType.get(alarmType) ?? 0) + 1);
  }

  return [...byState.values()]
    .map((group) => ({
      state: group.state,
      total: group.total,
      alarmTypes: [...group.byAlarmType.entries()]
        .map(([alarmType, count]) => ({ alarmType, count }))
        .sort((a, b) => b.count - a.count),
    }))
    .sort((a, b) => b.total - a.total);
}

export function totalAlarms(grouped) {
  return grouped.reduce((sum, group) => sum + group.total, 0);
}
