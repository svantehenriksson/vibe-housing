import { useState } from "react"
import { Canvas } from "@react-three/fiber"
import { OrbitControls, Grid } from "@react-three/drei"
import "./App.css"

const COSTS = {
  floor: 120,
  wall: 95,
  roof: 140,
}

const DEFAULT_SIZES = {
  floor: [4, 0.2, 4],
  wall: [4, 2.4, 0.2],
  roof: [4.4, 0.2, 4.4],
}

function createPart(type, count) {
  return {
    id: crypto.randomUUID(),
    type,
    name: `${type} ${count + 1}`,
    position: [0, type === "floor" ? 0 : type === "wall" ? 1.3 : 2.6, count * 0.5],
    size: DEFAULT_SIZES[type],
  }
}

function getArea(part) {
  const [width, height, depth] = part.size

  if (part.type === "wall") {
    return width * height
  }

  return width * depth
}

function calculateReport(parts) {
  let totalCost = 0
  let floorArea = 0
  let wallArea = 0
  let roofArea = 0

  parts.forEach((part) => {
    const area = getArea(part)
    const cost = area * COSTS[part.type]

    totalCost += cost

    if (part.type === "floor") floorArea += area
    if (part.type === "wall") wallArea += area
    if (part.type === "roof") roofArea += area
  })

  return {
    totalCost,
    floorArea,
    wallArea,
    roofArea,
  }
}

function BuildingPart({ part }) {
  const color =
    part.type === "floor" ? "#b08968" :
    part.type === "wall" ? "#d9c7a3" :
    "#8d99ae"

  return (
    <mesh position={part.position}>
      <boxGeometry args={part.size} />
      <meshStandardMaterial color={color} />
    </mesh>
  )
}

function HouseScene({ parts }) {
  return (
    <Canvas camera={{ position: [6, 5, 6], fov: 45 }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 8, 5]} intensity={1} />
      <Grid args={[20, 20]} />

      {parts.map((part) => (
        <BuildingPart key={part.id} part={part} />
      ))}

      <OrbitControls />
    </Canvas>
  )
}

function Toolbar({ onAddPart }) {
  return (
    <div className="toolbar">
      <button onClick={() => onAddPart("floor")}>Add Floor</button>
      <button onClick={() => onAddPart("wall")}>Add Wall</button>
      <button onClick={() => onAddPart("roof")}>Add Roof</button>
    </div>
  )
}

function PartsList({ parts, onRemovePart }) {
  return (
    <div className="parts-list">
      <h3>Added Components</h3>

      {parts.length === 0 && (
        <p className="note">No parts added yet.</p>
      )}

      {/* 
        .map means:
        “Go through every part in the parts list,
        and create one visible row for each part.”
      */}
      {parts.map((part) => {
        const area = getArea(part)

        return (
          <div className="part-row" key={part.id}>
            <div>
              <strong>{part.name}</strong>
              <div className="part-details">
                Type: {part.type} · Area: {area.toFixed(1)} m²
              </div>
            </div>

            <button
              className="remove-button"
              onClick={() => onRemovePart(part.id)}
            >
              Remove
            </button>
          </div>
        )
      })}
    </div>
  )
}

function CostPanel({ parts, onRemovePart }) {
  const report = calculateReport(parts)

  return (
    <div className="panel">
      <h2>Vibe Housing</h2>
      <p>Simple cabin design prototype.</p>

      <h3>Summary</h3>
      <p>{parts.length} parts added</p>

      <h3>Areas</h3>
      <p>Floor: {report.floorArea.toFixed(1)} m²</p>
      <p>Walls: {report.wallArea.toFixed(1)} m²</p>
      <p>Roof: {report.roofArea.toFixed(1)} m²</p>

      <h3>Estimated Cost</h3>
      <p className="big">€{report.totalCost.toFixed(0)}</p>

      <PartsList parts={parts} onRemovePart={onRemovePart} />

      <p className="note">
        This is not a real construction estimate yet. It is a learning tool.
      </p>
    </div>
  )
}

export default function App() {
  const [parts, setParts] = useState([])

  function addPart(type) {
    const newPart = createPart(type, parts.length)
    setParts([...parts, newPart])
  }

  function removePart(idToRemove) {
    /*
      .filter means:
      “Make a new list that keeps only the parts we want.”

      Here we keep every part EXCEPT the one whose id matches idToRemove.
    */
    const remainingParts = parts.filter((part) => part.id !== idToRemove)

    setParts(remainingParts)
  }

  return (
    <div className="app">
      <div className="left">
        <Toolbar onAddPart={addPart} />
        <HouseScene parts={parts} />
      </div>

      <CostPanel parts={parts} onRemovePart={removePart} />
    </div>
  )
}