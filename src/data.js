export const devices = [
  { id: 'RSU-0001', status: 'Online', location: 'I-95 Northbound, Exit 14', firmware: '2.4.1', latency: '22 ms', uptime: '15d 4h', lastSeen: '9:41:02 AM' },
  { id: 'RSU-0002', status: 'Online', location: 'I-95 Southbound, Exit 14', firmware: '2.4.1', latency: '28 ms', uptime: '12d 6h', lastSeen: '9:41:05 AM' },
  { id: 'RSU-0003', status: 'Online', location: 'US-1 Northbound, Mile 5', firmware: '2.4.0', latency: '26 ms', uptime: '8d 11h', lastSeen: '9:41:03 AM' },
  { id: 'RSU-0004', status: 'Warning', location: 'I-95 Northbound, Exit 27', firmware: '2.3.9', latency: '78 ms', uptime: '6d 2h', lastSeen: '9:41:07 AM' },
  { id: 'RSU-0005', status: 'Offline', location: 'I-95 Southbound, Exit 19', firmware: '2.3.9', latency: '—', uptime: '1d 4h', lastSeen: '9:35:12 AM' }
];

export const alerts = [
  { severity: 'critical', title: 'High latency detected', device: 'RSU-0078', location: 'I-95 Northbound, Exit 27', age: '2 min ago' },
  { severity: 'critical', title: 'Device unreachable', device: 'RSU-0132', location: 'I-95 Southbound, Exit 19', age: '5 min ago' },
  { severity: 'warning', title: 'Packet loss high', device: 'RSU-0045', location: 'US-1 Northbound, Mile 12', age: '8 min ago' },
  { severity: 'warning', title: 'Power voltage warning', device: 'RSU-0091', location: 'I-95 Northbound, Exit 31', age: '12 min ago' },
  { severity: 'warning', title: 'High latency detected', device: 'RSU-0023', location: 'US-1 Southbound, Mile 8', age: '18 min ago' },
  { severity: 'online', title: 'Configuration changed', device: 'RSU-0107', location: 'I-95 Northbound, Exit 14', age: '25 min ago' }
];
