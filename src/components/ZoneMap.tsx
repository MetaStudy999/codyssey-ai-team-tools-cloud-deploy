import { useState } from 'react'
import { serverParts, zones } from '../datacenter/catalog'
import { Icon } from './Icon'

const partPositions = [
  [138, 57], [72, 85], [151, 23], [228, 86], [229, 24], [59, 25],
]

function ServerDiagram() {
  return (
    <div className="server-diagram">
      <svg viewBox="0 0 300 126" role="img" aria-labelledby="server-diagram-title">
        <title id="server-diagram-title">CPU, GPU, RAM, SSD, PSU, NIC를 분리한 서버 도식</title>
        <path d="M30 104h225l18-18M30 104V61l20-18m205 61V61l18-18" fill="none" stroke="#4c6091" strokeWidth="2" />
        {serverParts.map((part, index) => {
          const [x, y] = partPositions[index]
          return (
            <g key={part.id} transform={`translate(${x} ${y})`}>
              <rect x="-25" y="-10" width="50" height="20" rx="3" fill="#222d54" stroke="#9baefe" />
              <text textAnchor="middle" dy=".35em" fill="#e1e7ff" fontSize="10">{part.id.toUpperCase()}</text>
            </g>
          )
        })}
      </svg>
      <dl className="part-list">
        {serverParts.map((part) => <div key={part.id}><dt>{part.name}</dt><dd>{part.description}</dd></div>)}
      </dl>
    </div>
  )
}

export default function ZoneMap() {
  const [selected, setSelected] = useState<(typeof zones)[number]['id']>('Z01')
  const zone = zones.find((item) => item.id === selected) ?? zones[0]

  return (
    <div className="zone-map">
      <h3><Icon name="map" size={19} /> 2D 구역도</h3>
      <div className="zone-layout">
        <div className="zone-grid" role="group" aria-label="데이터센터 2D 지도">
          {zones.map((item) => (
            <button type="button" key={item.id} aria-pressed={item.id === selected}
              onClick={() => setSelected(item.id)}>
              <span>{item.id}</span>{item.name}
            </button>
          ))}
          <span className="zone-corridor">중앙 통로</span>
          <span className="zone-entrance">↑ 입구</span>
        </div>
        <div className="zone-copy">
          <h4>{zone.name} <small lang="en">{zone.english}</small></h4>
          <p>{zone.description}</p>
          <p><strong>{zone.device}</strong> · {zone.deviceDescription}</p>
          <details>
            <summary>{zone.question}</summary>
            <p>{zone.answer}</p>
          </details>
        </div>
      </div>
      {selected === 'Z01' && <details className="server-fallback"><summary>대표 서버 분해 도식</summary><ServerDiagram /></details>}
    </div>
  )
}
