# AGENTS.md

## Project Overview

This project is called Vibe Housing.

It is NOT a professional CAD system.

It is an educational and practical housing design platform focused on simplicity, rapid iteration, cost awareness, and physics awareness.

The primary audience is ordinary people.

The design philosophy favors:

* Simplicity
* Transparency
* Accessibility
* Learnability

over engineering completeness.

---

# Technology

Frontend:

* React
* Vite
* React Three Fiber
* Three.js
* Drei

(these have been installed with npm create vite@latest and npm install three @react-three/fiber @react-three/drei)

Backend:

* Supabase

Language and software development principles:

* No TypeScript, just React and JavaScript.
* Simple readable code preferred over abstraction.
* Create small re-usable components
* Explain reasoning and code structure in simple in-line comments
* Even explain simple loops, maps etc in simple terms in comments

---

# Architectural Rules

## Rule 1

Keep geometry simple.

Prefer:

* Boxes
* Planes
* Cylinders

Avoid importing heavy CAD models.

---

## Rule 2

Store scenes as JSON.

Do not store mesh data in Supabase.

Store:

* Component type
* Position
* Rotation
* Scale
* Parameters

Example:

{
"type": "wall",
"position": [0,1,0],
"rotation": [0,0,0],
"width": 2.4,
"height": 2.4
}

---

## Rule 3

Physics must be lightweight.

Physics is educational.

Not certification-grade.

Always prefer:

simple approximations

over

complex engineering simulations.

---

## Rule 4

Every feature should answer:

"What does the user learn?"

---

# Folder Structure

src/

components/

* Floor.tsx
* Wall.tsx
* Roof.tsx
* Window.tsx
* Door.tsx

scene/

* SceneManager.ts

physics/

* calculateCost.ts
* calculateHeatLoss.ts
* calculateSnowLoad.ts

supabase/

* client.ts
* saveDesign.ts
* loadDesign.ts

ui/

* CostPanel.tsx
* PhysicsPanel.tsx
* Toolbar.tsx

pages/

* Home.tsx

---

# MVP Requirements

A successful MVP must:

1. Render a 3D scene.
2. Add walls.
3. Add floors.
4. Add roofs.
5. Calculate cost.
6. Calculate heat loss.
7. Save projects.
8. Load projects.

Nothing else is required.

---

# UX Rules

Users should never need CAD experience.

The interface should feel closer to:

* LEGO
* Minecraft
* The Sims

than traditional CAD software.

---

# Future Direction

Potential future systems:

* AI-generated layouts
* Digital twins
* Sensor integration
* Simplified CFD
* Building code assistance
* Construction instructions
* Cost optimization

Always prioritize simplicity and educational value.
