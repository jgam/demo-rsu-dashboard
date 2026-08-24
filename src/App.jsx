import { useMemo, useState } from 'react';
import { alerts, devices } from './data';

const navItems = ['Overview', 'Network', 'Alerts', 'Settings'];
const markers = [
  ['teal', '25%', '20%'], ['teal', '51%', '22%'], ['amber', '65%', '27%'], ['red', '83%', '22%'], ['teal', '38%', '38%'], ['teal', '58%', '49%'], ['amber', '18%', '57%'], ['red', '41%', '70%'], ['teal', '63%', '79%'], ['amber', '77%', '67%'], ['teal', '89%', '80%']
];

function Icon({ name }) { return <span className="icon" aria-hidden="true">{name}</span>; }

function Status({ value }) { return <span className={`status ${value.toLowerCase()}`}><i />{value}</span>; }

function App() {
  const [activeNav, setActiveNav] = useState('Overview');
  const [search, setSearch] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedAlert, setSelectedAlert] = useState(null);
  const [exported, setExported] = useState(false);
  const visibleDevices = useMemo(() => devices.filter((device) => (statusFilter === 'All' || device.status === statusFilter) && `${device.id} ${device.location}`.toLowerCase().includes(search.toLowerCase())), [search, statusFilter]);
  const selectAlert = (alert) => setSelectedAlert(alert);
  return <div className="app-shell">
    <aside className="sidebar"><div className="brand"><span className="antenna">⌁</span><span>RSU<br />Operations</span></div><nav aria-label="Primary navigation">{navItems.map((item) => <button key={item} className={activeNav === item ? 'nav-item active' : 'nav-item'} onClick={() => setActiveNav(item)}><Icon name={item === 'Overview' ? '▦' : item === 'Network' ? '⌘' : item === 'Alerts' ? '♧' : '⚙'} />{item}</button>)}</nav><button className="collapse" aria-label="Collapse sidebar">«</button></aside>
    <main><header><div><h1>{activeNav === 'Overview' ? 'Network overview' : activeNav}</h1></div><div className="header-actions"><span>▣ May 23, 2025 09:41 AM</span><button className="export" onClick={() => setExported(true)}>⇩ {exported ? 'Exported' : 'Export'}</button></div></header>
      <section className="metrics" aria-label="Network metrics"><Metric icon="♧" label="Active RSUs" value="42" tone="teal" /><Metric icon="◉" label="Online" value="39" tone="teal" /><Metric icon="!" label="Open alerts" value="3" tone="red" /><Metric icon="◷" label="Avg latency" value="31" suffix="ms" tone="teal" /></section>
      <section className="operations-grid"><div className="map-panel" aria-label="Roadside unit map"><div className="map-controls"><button>+</button><button>−</button></div><div className="road road-one" /><div className="road road-two" /><div className="road road-three" />{markers.map(([color, left, top], index) => <button aria-label={`RSU map marker ${index + 1}`} className={`marker ${color}`} key={`${left}-${top}`} style={{ left, top }} onClick={() => setSelectedAlert({ title: 'RSU marker selected', device: `RSU-${String(index + 1).padStart(4, '0')}`, location: 'Network map', age: 'now' })}>⌁</button>)}</div>
        <aside className="alerts-panel"><div className="panel-title"><h2>Live alerts</h2><button onClick={() => setActiveNav('Alerts')}>View all</button></div>{alerts.map((alert) => <button className="alert-row" key={alert.device} onClick={() => selectAlert(alert)}><span className={`dot ${alert.severity}`} /><span className="alert-copy"><b>{alert.title}</b><small>{alert.location}</small></span><span><b>{alert.device}</b><small>{alert.age}</small></span></button>)}<button className="all-alerts" onClick={() => setActiveNav('Alerts')}>View all alerts</button></aside></section>
      <section className="device-panel"><div className="device-toolbar"><h2>RSU devices</h2><div><label className="search">⌕<input aria-label="Search RSUs" placeholder="Search RSUs..." value={search} onChange={(event) => setSearch(event.target.value)} /></label><button className="filter-button" onClick={() => setFilterOpen(!filterOpen)}>▽ Filter</button>{filterOpen && <div className="filter-menu" role="menu">{['All', 'Online', 'Warning', 'Offline'].map((status) => <button key={status} onClick={() => { setStatusFilter(status); setFilterOpen(false); }}>{status}</button>)}</div>}</div></div><div className="table-wrap"><table><thead><tr><th>RSU name ↑</th><th>Status</th><th>Location</th><th>Firmware</th><th>Latency</th><th>Uptime</th><th>Last seen</th><th aria-label="Actions" /></tr></thead><tbody>{visibleDevices.map((device) => <tr key={device.id}><td>{device.id}</td><td><Status value={device.status} /></td><td>{device.location}</td><td>{device.firmware}</td><td>{device.latency}</td><td><span className="bars" aria-hidden="true">▁▂▃▄▅▆▇</span> {device.uptime}</td><td>{device.lastSeen}</td><td><button aria-label={`Actions for ${device.id}`}>⋮</button></td></tr>)}</tbody></table>{visibleDevices.length === 0 && <p className="empty">No RSUs match the selected filter.</p>}</div><footer>Showing {visibleDevices.length} of 42 devices <span>Rows per page: <button>10⌄</button> |‹ |‹ <b>1</b> 2 3 4 5 › ›|</span></footer></section>
    </main>{selectedAlert && <div className="toast" role="status"><button aria-label="Dismiss alert" onClick={() => setSelectedAlert(null)}>×</button><b>{selectedAlert.title}</b><p>{selectedAlert.device} · {selectedAlert.location}</p></div>}</div>;
}

function Metric({ icon, label, value, suffix, tone }) { return <article className="metric"><span className={`metric-icon ${tone}`}>{icon}</span><span><small>{label}</small><strong>{value}</strong>{suffix && <em>{suffix}</em>}</span></article>; }

export default App;
