import { useState } from "react"
import { Canvas } from "@react-three/fiber"
import { OrbitControls, Grid } from "@react-three/drei"
import "./App.css"

const COSTS = {
  floor: 120, // euros per square meter
  wall: 95,
  roof: 140,
}

const DEFAULT_SIZES = {
  floor: [4, 0.2, 4],
  wall: [4, 2.4, 0.2],
  roof: [4.4, 0.2, 4.4],
}

// This function creates one new building part.
function createPart(type, count) {
  return {
    id: crypto.randomUUID(),
    type,
    position: [0, type === "floor" ? 0 : type === "wall" ? 1.3 : 2.6, count * 0.5],
    size: DEFAULT_SIZES[type],
  }
}

// This calculates the visible surface area we care about.
// For now, floor and roof use width × depth.
// Wall uses width × height.
function getArea(part) {
  const [width, height, depth] = part.size

  if (part.type === "wall") {
    return width * height
  }

  return width * depth
}

// This adds together all costs.
function calculateReport(parts) {
  let totalCost = 0
  let floorArea = 0
  let wallArea = 0
  let roofArea = 0

  // .forEach means: “go through every part one by one”.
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

// This draws one box-shaped house part.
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

// This is the 3D world.
function HouseScene({ parts }) {
  return (
    <Canvas camera={{ position: [6, 5, 6], fov: 45 }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 8, 5]} intensity={1} />

      {/* Grid gives us a floor reference, like graph paper in 3D. */}
      <Grid args={[20, 20]} />

      {/* .map means: “turn every part in the list into a 3D object”. */}
      {parts.map((part) => (
        <BuildingPart key={part.id} part={part} />
      ))}

      {/* OrbitControls lets the user rotate and zoom with the mouse. */}
      <OrbitControls />
    </Canvas>
  )
}

// This is the button area.
function Toolbar({ onAddPart }) {
  return (
    <div className="toolbar">
      <button onClick={() => onAddPart("floor")}>Add Floor</button>
      <button onClick={() => onAddPart("wall")}>Add Wall</button>
      <button onClick={() => onAddPart("roof")}>Add Roof</button>
    </div>
  )
}

// This shows calculated numbers.
function CostPanel({ parts }) {
  const report = calculateReport(parts)

  return (
    <div className="panel">
      <h2>Vibe Housing</h2>
      <p>Simple cabin design prototype.</p>

      <h3>Parts</h3>
      <p>{parts.length} parts added</p>

      <h3>Areas</h3>
      <p>Floor: {report.floorArea.toFixed(1)} m²</p>
      <p>Walls: {report.wallArea.toFixed(1)} m²</p>
      <p>Roof: {report.roofArea.toFixed(1)} m²</p>

      <h3>Estimated Cost</h3>
      <p className="big">€{report.totalCost.toFixed(0)}</p>

      <p className="note">
        This is not a real construction estimate yet. It is a learning tool.
      </p>
    </div>
  )
}

export default function App() {
  const [parts, setParts] = useState([])

  function addPart(type) {
    // parts.length is used only to place new parts slightly apart.
    const newPart = createPart(type, parts.length)

    // setParts replaces the old list with a new list.
    // ...parts means: “copy all existing parts into the new list”.
    // newPart is then added at the end.
    setParts([...parts, newPart])
  }

  return (
    <div className="app">
      <div className="left">
        <Toolbar onAddPart={addPart} />
        <HouseScene parts={parts} />
      </div>

      <CostPanel parts={parts} />
    </div>
  )
}