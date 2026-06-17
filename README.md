# Vibe Housing

Vibe Housing is an attempt to make housing design as simple as assembling IKEA furniture or LEGO bricks. In fact, it should be so easy that IKEA or LEGO with lacking instructions feels painful compared to how easy it is to design houses with this tool.

The long-term vision is a system where users can:

* Design houses from simple blocks.
* Generate house designs using AI.
* See costs update instantly.
* See simplified thermal and structural physics update instantly.
* Learn construction principles through interaction rather than studying building codes.
* Eventually connect real sensors and create a digital twin of a house.
* Potentially connect to physical educational model kits.

The goal is not professional CAD.

The goal is:

> CAD for people who do not want to learn CAD.

---

# Philosophy

Modern housing is expensive partly because of complexity.

The project explores whether housing can be simplified by:

* Standardized modules
* Standardized service routes
* Concentrated plumbing
* Concentrated ventilation
* Accessible maintenance spaces
* Real-time feedback on cost and performance

Instead of designing arbitrary structures, users assemble validated components.

Examples:

* Tiny houses
* Cabins
* Saunas
* Workshops
* Small family homes

---

# Core Design Principles

## Service Spine

Wet spaces should be concentrated.

Example:

* Kitchen
* Bathroom
* Utility room
* Toilet

all share a common plumbing wall.

Benefits:

* Short pipe runs
* Simpler sewage routing
* Easier maintenance
* Lower costs

---

## Accessible Infrastructure

Avoid hiding infrastructure whenever possible.

Examples:

* Service cavities
* Technical walls
* Accessible pipe routes
* Accessible wiring routes

Inspired more by ships and aircraft than traditional housing.

---

## Instant Feedback

Every design decision should immediately update:

* Cost
* Heat loss
* Material usage
* Structural indicators
* Future energy consumption

---

## Learning Through Building

The software should teach:

* Construction
* Physics
* Energy efficiency
* Moisture management
* Ventilation

without requiring formal engineering training.

---

# MVP (One-Day Prototype)

Goal:

A user can drag and drop house components in 3D and immediately see estimated cost and performance.

Features:

## 3D House Builder

Components:

* Floor
* Wall
* Roof
* Window
* Door

Users can:

* Add components
* Move components
* Rotate components
* Delete components

---

## Cost Calculator

Each component has:

* Area
* Quantity
* Unit cost

Example:

Wall:

* area = width × height
* cost = area × €/m²

Display:

* Total project cost
* Material breakdown

---

## Thermal Calculator

Very simple heat loss model:

Q = U × A × ΔT

Display:

* Total heat loss
* Relative efficiency score
* Estimated annual heating demand

---

## Snow Load Calculator

Very simplified model.

Display:

* Roof area
* Assumed snow load
* Estimated safety factor

Not engineering grade.

Educational only.

---

## Save Designs

Users can:

* Login
* Save projects
* Load projects

Using Supabase.

---

# Technology Stack

Frontend:

* Vite
* React
* React Three Fiber
* Three.js
* Drei

Backend:

* Supabase Auth
* Supabase Database
* Supabase Storage

---

# Future Versions

## V2

* Better thermal modeling
* Foundation recommendations
* Material optimization
* Building cost optimization

---

## V3

* Building code assistance
* Permit document generation
* Detailed structural calculations

---

## V4

* House digital twins
* Real sensors
* Live monitoring

Sensors:

* Temperature
* Humidity
* Pressure
* CO₂
* Water leaks
* Pipe temperature

---

## V5

Digital Twin Platform

Combine:

* House geometry
* Sensors
* Weather forecasts
* Occupancy

to estimate:

* Energy consumption
* Ventilation quality
* Mold risk
* Freeze risk
* Water leak risk

---

# Long-Term Vision

A house becomes:

* Easy to design
* Easy to understand
* Easy to maintain

The user should understand their house the same way they understand a smartphone app.

Eventually the platform may support:

* AI-generated houses
* Material ordering
* Contractor matching
* Educational model kits
* Digital twins
* Simplified CFD-inspired airflow simulations

---

# Motto

"Make housing design feel easier than assembling IKEA furniture."
