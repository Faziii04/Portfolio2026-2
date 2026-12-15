import { useState } from 'react'

function YSortPreview() {
  const [actorY, setActorY] = useState(112)
  const treePivotY = 96
  const inFront = actorY >= treePivotY

  return (
    <div className="preview-panel">
      <div className="preview-header">
        <span>URP 2D · DEMO DE PROFUNDIDAD EN EJE Y</span>
        <span className="preview-badge">{inFront ? 'actor > árbol' : 'árbol > actor'}</span>
      </div>

      <div className="ysort-stage" aria-label="Demostración interactiva de ordenamiento de sprites en el eje Y">
        <div className="ysort-tree" style={{ zIndex: inFront ? 1 : 3 }}>
          <div className="ysort-tree-crown">Pino · Y={treePivotY}</div>
          <div className="ysort-trunk" />
        </div>

        <div
          className="ysort-actor"
          style={{ top: `${actorY - 26}px`, zIndex: 2 }}
        >
          <div className="ysort-sprite">Leñador + Perro · Y={actorY}</div>
        </div>
      </div>

      <div className="preview-controls">
        <label htmlFor="ysort-range" style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
          Mover pivote Y: <strong>{actorY}px</strong>
        </label>
        <input
          id="ysort-range"
          className="ysort-slider"
          type="range"
          min="40"
          max="142"
          value={actorY}
          onChange={(e) => setActorY(Number(e.target.value))}
        />
      </div>
    </div>
  )
}

const INITIAL_SSE_EVENTS = [
  { id: 1, event: 'connected', payload: '{"stream":"orders/live","transport":"text/event-stream"}' },
  { id: 2, event: 'order.location', payload: '{"orderId":"BC-104","lat":-19.04,"lng":-65.26}' },
  { id: 3, event: 'media.uploaded', payload: '{"bucket":"supabase-s3","key":"proof/bc-104.jpg"}' },
]

const SAMPLE_SSE_CYCLE = [
  { event: 'order.location', payload: '{"orderId":"BC-104","lat":-19.035,"lng":-65.258}' },
  { event: 'order.status', payload: '{"orderId":"BC-104","state":"en_camino"}' },
  { event: 'media.uploaded', payload: '{"bucket":"supabase-s3","key":"POD/bc-104-firma.png"}' },
]

function SseStreamPreview() {
  const [events, setEvents] = useState(INITIAL_SSE_EVENTS)
  const [cursor, setCursor] = useState(0)

  const pushEvent = () => {
    const next = SAMPLE_SSE_CYCLE[cursor % SAMPLE_SSE_CYCLE.length]
    setEvents((prev) => [
      ...prev.slice(-3),
      { id: Date.now(), event: next.event, payload: next.payload },
    ])
    setCursor((prev) => prev + 1)
  }

  return (
    <div className="preview-panel">
      <div className="preview-header">
        <span>ASP.NET CORE · DEMO DE STREAM SSE</span>
        <span className="preview-badge">text/event-stream</span>
      </div>

      <div className="stream-log" aria-live="polite">
        {events.map((item) => (
          <div key={item.id} className="stream-line">
            <span className="stream-event">event: {item.event}</span>
            <span>{item.payload}</span>
          </div>
        ))}
      </div>

      <div className="preview-controls">
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
          GET /api/orders/stream
        </span>
        <button type="button" className="mini-btn" onClick={pushEvent}>
          Emitir evento SSE
        </button>
      </div>
    </div>
  )
}

const SENSOR_SNAPSHOTS = [
  { temp: '21.4 °C', humidity: '54%', mq2: '118 ppm', soil: '42%', cam: 'Sin movimiento' },
  { temp: '22.1 °C', humidity: '51%', mq2: '124 ppm', soil: '41%', cam: 'Ráfaga #08' },
  { temp: '21.8 °C', humidity: '53%', mq2: '115 ppm', soil: '43%', cam: 'Latido OK' },
]

function IotTelemetryPreview() {
  const [mode, setMode] = useState('sensors')
  const [tick, setTick] = useState(0)
  const snap = SENSOR_SNAPSHOTS[tick % SENSOR_SNAPSHOTS.length]

  return (
    <div className="preview-panel">
      <div className="preview-header">
        <span>VISTA DE TOPOLOGÍA DE HARDWARE</span>
        <span className="preview-badge">{mode === 'sensors' ? 'Serial → RPi 4' : 'WS / SSE → Express'}</span>
      </div>

      {mode === 'sensors' ? (
        <div className="iot-grid">
          <div className="iot-node">
            <div>
              <div className="iot-node-name">DHT11 · Clima</div>
              <div className="iot-node-meta">Arduino / ESP8266 → Serial</div>
            </div>
            <div className="iot-node-val">{snap.temp} · {snap.humidity}</div>
          </div>
          <div className="iot-node">
            <div>
              <div className="iot-node-name">MQ-2 · Gas / Humo</div>
              <div className="iot-node-meta">ADC Analógico → Logger Python</div>
            </div>
            <div className="iot-node-val">{snap.mq2}</div>
          </div>
          <div className="iot-node">
            <div>
              <div className="iot-node-name">FC-28 · Humedad de Suelo</div>
              <div className="iot-node-meta">Hub Raspberry Pi 4</div>
            </div>
            <div className="iot-node-val">{snap.soil}</div>
          </div>
        </div>
      ) : (
        <div className="iot-grid">
          <div className="iot-node">
            <div>
              <div className="iot-node-name">Nodo ESP32-CAM A</div>
              <div className="iot-node-meta">WebSocket → Backend Express</div>
            </div>
            <div className="iot-node-val">{snap.cam}</div>
          </div>
          <div className="iot-node">
            <div>
              <div className="iot-node-name">Nodo ESP32-CAM B</div>
              <div className="iot-node-meta">Difusión de eventos SSE</div>
            </div>
            <div className="iot-node-val">En línea</div>
          </div>
          <div className="iot-node">
            <div>
              <div className="iot-node-name">Hub de Telemetría Express</div>
              <div className="iot-node-meta">Enrutador de eventos multicámara</div>
            </div>
            <div className="iot-node-val">200 OK</div>
          </div>
        </div>
      )}

      <div className="preview-controls">
        <div style={{ display: 'flex', gap: '6px' }}>
          <button
            type="button"
            className={`mini-btn ${mode === 'sensors' ? 'active' : ''}`}
            onClick={() => setMode('sensors')}
          >
            Hub de Sensores
          </button>
          <button
            type="button"
            className={`mini-btn ${mode === 'cameras' ? 'active' : ''}`}
            onClick={() => setMode('cameras')}
          >
            ESP32-CAM
          </button>
        </div>
        <button type="button" className="mini-btn" onClick={() => setTick((t) => t + 1)}>
          Simular paquete
        </button>
      </div>
    </div>
  )
}

export function ProjectPreview({ type }) {
  if (type === 'ysort') return <YSortPreview />
  if (type === 'sse') return <SseStreamPreview />
  return <IotTelemetryPreview />
}
