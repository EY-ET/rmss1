# Resort Control Tower UI Prototype and Flow

## Purpose

This document defines what the MVP prototype should look like on screen and how the demo should flow.

The goal is not to show "AI doing magic."

The goal is to show a resort General Manager making one high-leverage decision for tomorrow, seeing the tradeoffs clearly, approving a plan, and pushing department-ready execution in under 60 seconds.

## Product Frame

**Resort Control Tower**

Choose tomorrow's operating mode in 60 seconds.

This is a resort operations decision console, not a chatbot and not a generic analytics dashboard.

## Core UX Principle

The UI should make the GM feel:

- informed, not overloaded
- in control, not buried in menus
- able to compare tradeoffs quickly
- confident that one approval will change downstream operations

## Product Interaction Model

The prototype should be explicitly hybrid.

It must work in two ways at the same time:

1. as a traditional resort operations tool with dashboards, filters, schedules, alerts, and department views
2. as an agent-assisted control layer that prepares plans, simulations, and rollout recommendations

This matters because the product should not feel like it only works when AI is making decisions.

The GM must always be able to:

- inspect raw operational state
- review standard metrics and timelines
- manually compare options
- override recommendations
- approve or reject prepared actions

The AI and workflow-agent layer should feel like acceleration on top of trusted operational software, not a replacement for basic management tooling.

## Information Architecture

The prototype should have 5 main screens:

1. Tomorrow Overview
2. Operating Modes Comparison
3. Mode Detail and Tradeoff Simulation
4. Approval and Rollout
5. Department Action Briefs

If time is tight, these can also be implemented as one guided single-page flow with anchored sections.

## Organizational Coverage Requirement

The CEO / GM dashboard must reflect the actual Kuriftu operating structure described in [KURIFTU_ROLES_RESEARCH.md](C:\Users\anani\project\alx-hackathon-delivery\planning\KURIFTU_ROLES_RESEARCH.md).

The dashboard is incomplete if it only covers standard hotel departments.

It must encompass these major branches:

- General Manager
- Executive Assistant Manager
- Front Office
- Housekeeping
- Food and Beverage
- Resort Amenities
- Support Operations

Within those, the prototype should visibly account for these leadership nodes:

- Front Office Manager
- Executive Housekeeper
- F&B Director
- Executive Chef
- Banquet and Events Manager
- Spa Operations Manager
- Water Park Director
- Cultural Village Manager
- Chief Engineer / Maintenance
- HR Manager
- Financial Controller
- Security Manager

The prototype does not need a separate full screen for every role, but the CEO / GM view must show that all of these branches are visible, monitored, or affected by tomorrow's operating plan.

## Role-to-Dashboard Mapping

### Executive layer

- GM sees cross-resort pressure, chosen operating posture, major tradeoffs, and rollout approval
- EAM sees cross-department readiness and execution health

### Front Office branch

- arrivals and departures
- guest relations pressure
- reception queue risk
- valet / bell activity

### Housekeeping branch

- room readiness
- zone staffing
- laundry and linen load
- public area readiness

### Food and Beverage branch

- breakfast / lunch / dinner demand
- kitchen prep pressure
- restaurant and bar staffing
- banquet and events load

### Resort Amenities branch

- spa bookings and therapist load
- water park attendance and lifeguard coverage
- cultural village schedule and guide staffing

### Support Operations branch

- maintenance backlog and critical issues
- security incidents and event coverage
- HR staffing gaps or absenteeism
- finance-sensitive operating cost variance

## Dashboard Rule

Every tomorrow-state view should answer this question:

`How is each major branch of the resort affected by tomorrow's conditions and the selected operating mode?`

If the screen cannot answer that, it is too narrow.

## Global Layout

### Shell

- Left sidebar navigation
- Main decision canvas in center
- Right rail for alerts, assumptions, and agent preparation status
- Top bar with resort name, selected date, current operating posture, and GM identity

### Suggested Sidebar

- Tomorrow
- Operations Board
- Modes
- Simulation
- Approval
- Department Briefs
- Department Views
- Role Tree
- Audit Trail

### Top Bar

- Resort: `Kuriftu Lakeside Resort`
- Date: `Tomorrow, Saturday`
- Forecast status: `Synced 2 min ago`
- GM mode badge: `Decision Pending`
- View toggle: `Operational View | AI Assist View`
- Primary CTA when relevant: `Approve Tomorrow's Plan`

## Visual Direction

The UI should feel like:

- premium hospitality operations software
- serious, calm, high-trust
- a command center for tomorrow, not a BI dashboard from 2018

### Design Notes

- Use a warm neutral base, sand, stone, deep green, muted teal, dark graphite
- Avoid neon cyberpunk "AI control room" visuals
- Use large numeric cards and concise labels
- Use colored confidence and risk indicators sparingly
- Make the chosen operating mode visually dominant
- Keep familiar operational widgets visible so the product still reads as real management software

## Hybrid UX Strategy

The best version of this product is not:

- old dashboard only
- AI autopilot only

It is:

- a professional operations console
- plus a second layer that prepares smarter decisions and faster execution

### What the traditional layer provides

- occupancy and arrivals
- staffing rosters
- maintenance backlog
- operational timelines
- event load
- department workload views
- manual scheduling and review surfaces

### What the AI-assisted layer provides

- proposed operating modes
- tradeoff explanation
- prepared department briefs
- cross-department conflict detection
- one-click plan approval
- operational recommendations grounded in the current state

### Design rule

Every AI-generated recommendation should sit next to traditional operational evidence.

Example:

- if breakfast pressure is high, show the forecast chart and queue timeline next to the recommendation
- if maintenance is deferred, show the actual backlog list and affected windows
- if staffing is moved, show the roster impact and utilization change

That keeps the product from feeling oversimplified or hand-wavy.

## Screen 0: Operations Board

## Goal

Give the GM a familiar operational workspace before introducing decision automation.

## Layout

This screen should feel like software a real operator would already trust.

### Main sections

- Live arrivals and departures table
- Department status tiles
- Maintenance queue
- Event schedule panel
- Staffing roster summary
- Alerts and escalations
- Amenity operations strip
- Support operations strip

### Example tiles

- `Front Desk: 2 unresolved arrival conflicts`
- `Housekeeping: 18 rooms pending turnover`
- `Maintenance: 2 critical jobs open`
- `F&B: breakfast prep at risk`
- `Pool Ops: supply refill due by 4 PM`
- `Spa: therapist load at 92%`
- `Water Park: lifeguard coverage tight from 2 PM to 6 PM`
- `Cultural Village: guide overlap with wedding guests`
- `Security: event perimeter staffing required`
- `HR: 3 callouts affecting housekeeping and F&B`
- `Finance: projected labor variance +4.8%`

### Table examples

#### Arrivals table

- guest segment
- ETA window
- villa / room type
- readiness risk

#### Maintenance queue

- job
- severity
- area
- planned window
- guest-visible impact

#### Amenity operations strip

- spa occupancy
- water park traffic forecast
- cultural village activity schedule
- wellness / leisure staffing pressure

#### Support operations strip

- security status
- HR absences
- finance variance
- engineering readiness

### Right rail

- `AI Assist available`
- `3 operating modes prepared from current state`
- `2 cross-department conflicts detected`
- `11 branch leaders impacted by tomorrow's plan`

## Why this screen matters

This is the trust anchor.

It proves the product is a serious operational tool even before the AI layer appears.

## Screen 1: Tomorrow Overview

## Goal

Give the GM a fast operational read on tomorrow's resort state.

## Layout

### Hero band

- Headline: `Tomorrow at a glance`
- Subheadline: `Saturday is trending high-pressure from 3:00 PM to 8:30 PM. Guest experience risk is rising at pool, breakfast, and check-in.`

### Primary KPI row

- Occupancy forecast: `86%`
- Arrivals / departures: `124 / 97`
- Event load: `2 weddings, 1 corporate retreat`
- Staffing pressure: `High`
- Maintenance load: `7 open jobs, 2 critical`
- Guest experience risk: `Elevated`
- Amenity load: `High`
- Security / support demand: `Elevated`

### Operational pressure map

A timeline heatmap by hour:

- Front office
- Housekeeping
- F&B
- Spa
- Water park / leisure
- Cultural village
- Maintenance
- Security

Example:

- `07:00-10:00 Breakfast pressure high`
- `14:00-16:00 Check-in surge`
- `17:00-19:00 Pool and dining overlap`
- `15:00-18:00 Spa therapist capacity tight`
- `16:00-20:00 Wedding and cultural program overlap`

### Risk cards

- `Breakfast queue risk`
- `Pool towel inventory strain`
- `Housekeeping late room release risk`
- `Critical HVAC check may collide with event prep`
- `Spa overbooking risk during sunset window`
- `Water park supervision coverage thinning after 4 PM`
- `Cultural village crowding near event arrival`
- `Security staffing conflict across evening functions`

### Right rail

- `Prepared by system`
- `Roster checked`
- `Event schedule synced`
- `Maintenance backlog assessed`
- `Weather adjustment applied`
- `Manual review available`

## Why this screen matters

This proves the system understands tomorrow as an operational problem, not just a pile of data.

## Screen 2: Operating Modes Comparison

## Goal

Show 3 constrained choices, not an open-ended recommendation blob.

## Recommended Modes for MVP

1. Protect Guest Experience
2. Balanced Throughput
3. Recover Maintenance Debt

These are better than vague labels like `Balanced` or `Lean`.

## Layout

Three large comparison cards across the screen.

Each card includes:

- Mode name
- One-sentence posture
- Expected guest impact
- Expected labor impact
- Expected maintenance impact
- Confidence score
- Main tradeoff
- Branch impact summary

### Example card 1

**Protect Guest Experience**

- Prioritize check-in speed, breakfast flow, and pool response times
- Guest experience: `Highest`
- Labor cost: `+8%`
- Maintenance completion: `-22%`
- Best for: `High-occupancy leisure day`
- Tradeoff: `Non-critical maintenance delayed`
- Branch impact: `Front Office, F&B, Spa, Water Park prioritized`

### Example card 2

**Balanced Throughput**

- Protect key guest touchpoints while keeping maintenance moving
- Guest experience: `Strong`
- Labor cost: `+3%`
- Maintenance completion: `-8%`
- Best for: `Mixed demand day`
- Tradeoff: `Moderate queue risk at breakfast`
- Branch impact: `Stable allocation across all branches`

### Example card 3

**Recover Maintenance Debt**

- Use tomorrow to clear backlog while keeping guest-visible service stable
- Guest experience: `Moderate`
- Labor cost: `Flat`
- Maintenance completion: `+35%`
- Best for: `Operational reset`
- Tradeoff: `Longer wait times in leisure areas`
- Branch impact: `Engineering prioritized, amenities accept service drag`

### Comparison strip below cards

A compact chart comparing:

- Guest satisfaction risk
- Labor variance
- Maintenance completion
- Service delay exposure

### Traditional evidence panel below

Under the cards, include an expandable section:

`What these modes are responding to`

- breakfast forecast by hour
- room-readiness forecast
- staff utilization by department
- maintenance conflict list
- event overlap timeline

### Right rail

`How these were prepared`

- `Housekeeping Planner`
- `Maintenance Scheduler`
- `F&B Load Balancer`
- `Front Office Flow Monitor`
- `Spa Capacity Planner`
- `Water Park Coverage Planner`
- `Cultural Village Program Coordinator`
- `Security Coverage Monitor`
- `Labor and Cost Monitor`

These are workflow agents, not theatrical bots.

Also include:

- `Open manual planner`
- `Export comparison`

## Why this screen matters

This is the core differentiator.

The product is not giving a single black-box answer. It is giving an executive choice set.

## Screen 3: Mode Detail and Tradeoff Simulation

## Goal

Let the GM inspect one mode, understand why it wins, and adjust one or two levers.

## Layout

Selected mode appears at the top:

`Selected mode: Protect Guest Experience`

### Left column

#### Explanation panel

- `Why this mode is recommended`
- `Expected pressure points it resolves`
- `What gets deprioritized`

Example:

- Moves 3 staff into breakfast and pool support
- Delays 4 low-priority maintenance jobs
- Reorders housekeeping by arrival value and room type
- Increases likely on-time room readiness from `71%` to `89%`
- Adds one evening security assignment near event zone
- Preserves spa premium-booking capacity during sunset peak

#### Lever controls

Simple controls only. Do not overbuild.

- Breakfast staffing: `-2 ... +2`
- Pool support coverage: `Low / Medium / High`
- Maintenance deferral threshold: `Critical only / Critical + medium / All scheduled`
- Front desk flex staffing: `Off / 1 extra / 2 extra`
- Spa therapist overflow support: `Off / Shared / Dedicated`
- Event security posture: `Standard / Elevated`

### Center column

#### Before / after simulation

Charts or cards showing:

- Room readiness by check-in time
- Breakfast queue estimate
- Pool response time
- Maintenance completion count
- Staff utilization
- Spa wait time
- Water park supervision coverage
- Event security readiness
- Labor variance

#### Manual operations snapshot

Below the simulation, add a compact operational grid showing:

- updated roster allocation
- deferred maintenance jobs
- impacted guest-facing windows
- inventory adjustments
- amenity staffing changes
- support-team allocation changes

### Right column

#### Assumptions and confidence

- Weather factor
- Event attendance estimate
- Staff attendance confidence
- Inventory constraints

#### Prepared execution status

- `Housekeeping draft ready`
- `Maintenance conflicts resolved`
- `F&B supply check complete`
- `Front office shift note generated`
- `Spa coverage plan generated`
- `Water park staffing plan generated`
- `Cultural program staffing note generated`
- `Security coverage note generated`
- `Finance variance estimate generated`

#### Manual override options

- `Edit staffing manually`
- `Keep maintenance unchanged`
- `Exclude pool operations from rollout`

## Interaction

When the GM changes a lever:

- metrics animate slightly
- one or two tradeoff notes update
- the selected mode score changes

This shows simulation without pretending to be a physics engine.

If the GM changes a manual override:

- AI recommendation status updates to `Adjusted by GM`
- department output refreshes
- audit trail captures the override

## Screen 4: Approval and Rollout

## Goal

Turn the chosen plan into a real management action.

## Layout

### Approval header

`Approve tomorrow's plan`

Subtext:

`This will publish department-ready briefs for Saturday operations. GM approval is required before rollout.`

### Approval summary card

- Approved mode: `Protect Guest Experience`
- Expected outcome: `Lower queue times, faster room readiness, reduced guest-visible disruption`
- Accepted tradeoff: `4 non-critical maintenance tasks deferred`
- Rollout scope: `Front Office, Housekeeping, F&B, Spa, Water Park, Cultural Village, Maintenance, Security, HR-sensitive staffing adjustments`
- Manual overrides applied: `Front desk +1, pool support high`

### Human-on-the-loop panel

Use this wording:

`Prepared automatically. Final approval stays with the GM.`

Do not use `swarm execution`.

### Approval CTA

Primary button:

`Approve Tomorrow's Plan`

Secondary:

`Return to Simulation`

Optional tertiary:

`Export as manual operations brief`

## Approval microinteraction

After click:

- a short progress state appears
- statuses update from `Prepared` to `Published`
- department cards appear as dispatched

Example:

- `Housekeeping brief published`
- `Front desk staffing note published`
- `Breakfast prep plan published`
- `Maintenance reprioritization published`

## Why this screen matters

This is the moment where the product stops being analysis and becomes an operating system.

## Screen 5: Department Action Briefs

## Goal

Prove the decision changed downstream execution.

## Layout

A grid of 8 to 10 branch cards is ideal for the full prototype. If time is tight, show 5 primary cards and a second row of compact branch summaries so all roles remain visible.

Each card should have two tabs:

- `Recommended Plan`
- `Manual Detail`

This keeps the hybrid model visible.

### Card 1: Housekeeping

- Objective: `Prioritize early-arrival room readiness`
- Changes from baseline:
  - start villa cluster A 30 minutes earlier
  - move 2 attendants from low-priority block to family villas
  - delay deep-clean tasks to afternoon
- Success metric: `89% rooms ready by 3 PM`
- Manual detail:
  - team assignment by zone
  - room clusters reordered
  - deep-clean queue moved to afternoon

### Card 2: Front Office

- Objective: `Absorb arrival surge from 2 PM to 5 PM`
- Changes from baseline:
  - add one floating guest relations staffer
  - pre-assign high-value arrivals
  - activate express check-in desk
- Success metric: `Average check-in wait under 6 minutes`
- Manual detail:
  - desk coverage by hour
  - VIP pre-assignment list
  - overflow check-in station enabled

### Card 3: F&B

- Objective: `Protect breakfast and sunset dining flow`
- Changes from baseline:
  - add one breakfast runner
  - move prep earlier by 45 minutes
  - pre-stage pool snack inventory
- Success metric: `Queue under 8 minutes at breakfast peak`
- Manual detail:
  - breakfast staffing grid
  - prep timing changes
  - pool inventory transfer note

### Card 4: Maintenance

- Objective: `Preserve guest-visible uptime`
- Changes from baseline:
  - complete 2 critical jobs
  - defer 4 low-priority tasks
  - avoid event-zone noise during 4 PM to 8 PM
- Success metric: `Zero guest-visible failures in active zones`
- Manual detail:
  - deferred job list
  - critical path list
  - blocked time windows near events

### Card 5: Leisure / Pool Ops

- Objective: `Support peak occupancy around pool and activity areas`
- Changes from baseline:
  - extend towel station coverage
  - pre-position supplies
  - add one rapid response attendant
- Success metric: `Pool response time under 4 minutes`
- Manual detail:
  - towel station coverage plan
  - refill timing
  - response-role assignment

### Card 6: Spa Operations

- Objective: `Protect premium treatment flow during sunset peak`
- Changes from baseline:
  - preserve therapist capacity for high-value bookings
  - shift one shared staff member from off-peak support
  - block non-urgent room service interruptions near treatment zones
- Success metric: `Average spa delay under 5 minutes`
- Manual detail:
  - therapist assignment by slot
  - overflow protocol
  - guest priority handling

### Card 7: Water Park Operations

- Objective: `Maintain safe coverage under afternoon surge`
- Changes from baseline:
  - increase lifeguard coverage from 2 PM to 6 PM
  - pre-stage towels and supplies
  - reduce non-essential maintenance near guest zones
- Success metric: `Coverage maintained at all active stations`
- Manual detail:
  - station-by-station staffing
  - break schedule
  - safety escalation path

### Card 8: Cultural Village

- Objective: `Prevent event overlap from degrading guest flow`
- Changes from baseline:
  - stagger guide-led programming
  - re-time artisan demonstrations around wedding traffic
  - add one guest-flow support role near entrance
- Success metric: `No congestion at key crossover zones`
- Manual detail:
  - guide roster
  - program timing changes
  - event coordination note

### Card 9: Security

- Objective: `Cover event zones and guest movement peaks`
- Changes from baseline:
  - elevate evening event perimeter staffing
  - align patrol timing with arrivals and cultural programming
  - support VIP and wedding flow near reception
- Success metric: `Zero uncovered high-traffic windows`
- Manual detail:
  - post assignments
  - patrol timing
  - escalation coverage

### Card 10: Support Summary

- Objective: `Keep support teams aligned to the approved mode`
- Includes:
  - HR staffing gaps and callout response
  - finance labor variance estimate
  - engineering critical path
- Success metric: `No unowned staffing or cost exceptions`

### Footer strip

`Audit trail created`

- approved by
- approved at
- key tradeoff accepted

## Prototype Behavior

The prototype should feel alive, but bounded.

### Good motion

- KPI numbers animate on mode switch
- mode cards lift and highlight when selected
- progress statuses move from `Analyzing` to `Prepared`
- department cards update after approval
- tab switches between `Recommended Plan` and `Manual Detail`

### Bad motion

- flashy network lines
- animated AI brain graphics
- sci-fi radar effects
- fake robot telemetry

## End-to-End Demo Flow

## Flow Summary

1. Open Tomorrow Overview
2. Open Operations Board to establish trust
3. Show operational pressure
4. Compare 3 operating modes
5. Open one mode and adjust one lever
6. Apply one manual override
7. Approve the plan
8. Show department briefs
9. End on audit trail and business value

## Detailed Demo Script

### Step 1: Set the scene

Open on `Operations Board`.

Say:

`This is the GM's daily resort operations console. It already works as a normal management tool, with arrivals, staffing, maintenance, and department status in one place.`

### Step 2: Establish the problem

Move to `Tomorrow Overview`.

Point to the heatmap and risk cards.

Say:

`Today, most resorts manage this with spreadsheets, radio calls, and instinct. The problem is not lack of data. The problem is lack of one operating decision.`

### Step 3: Introduce the choices

Move to `Operating Modes Comparison`.

Say:

`Instead of asking an AI chatbot what to do, the Control Tower generates three executable operating modes for tomorrow. Each one has a clear tradeoff.`

### Step 4: Show intelligence, not magic

Open `Protect Guest Experience`.

Adjust one lever, for example breakfast staffing.

Say:

`The GM can inspect the tradeoffs, adjust one lever, and immediately see the effect on room readiness, queue risk, and maintenance completion.`

### Step 5: Show hybrid control

Apply one manual override.

Say:

`This is not autopilot. The GM can keep the recommended mode, or manually override parts of the rollout while keeping the rest of the plan intact.`

### Step 6: Show human-on-the-loop approval

Move to approval screen.

Say:

`The system prepares the execution plan automatically, but the GM stays in control. Nothing rolls out without approval.`

### Step 7: Show downstream effect

Approve.

Open department briefs.

Say:

`One decision now turns into department-ready operating briefs for housekeeping, front office, F&B, maintenance, and leisure operations.`

### Step 8: Land the value

End on audit trail.

Say:

`This is both a trusted operations console and an AI-assisted control tower. It helps the resort choose tomorrow's operating mode in 60 seconds without taking control away from the manager.`

## One-Page Prototype Option

If you only build one page, use this section order:

1. Hero summary
2. Operations board strip
3. KPI row
4. Pressure heatmap
5. Mode comparison cards
6. Selected mode simulation
7. Approval panel
8. Department action briefs
9. Compact role-tree impact strip

## Screen 6: Role Tree Impact View

## Goal

Make the org-tree coverage explicit for the CEO / GM.

## Layout

Show a simple hierarchical panel:

- GM
  - Front Office
  - Housekeeping
  - Food and Beverage
  - Resort Amenities
  - Support Operations

Each branch should display:

- current pressure level
- selected mode impact
- whether a brief is ready

Example:

- `Front Office | High pressure | Brief ready`
- `Housekeeping | High pressure | Brief ready`
- `Food & Beverage | High pressure | Brief ready`
- `Resort Amenities | Elevated | 3 sub-briefs ready`
- `Support Operations | Elevated | 4 support notes ready`

Expanding `Resort Amenities` should reveal:

- Spa
- Water Park
- Cultural Village

Expanding `Support Operations` should reveal:

- Maintenance
- HR
- Finance
- Security

## Why this screen matters

This gives the CEO / GM a true branch-level control view and shows that the product understands the whole resort, not just the hotel core.

This is probably enough for a strong hackathon prototype.

## Copy Recommendations

## Good copy

- `Tomorrow at a glance`
- `Operations board`
- `Choose tomorrow's operating mode`
- `Role impact tree`
- `Why this mode is recommended`
- `Approve tomorrow's plan`
- `Prepared automatically, final approval stays with the GM`
- `Department briefs ready`
- `Manual override available`
- `Operational View | AI Assist View`

## Avoid copy like this

- `Ask AI`
- `Chat with Control Tower`
- `Swarm execution`
- `Activate autonomous agents`
- `Physical AI mode`
- `Copilot for everything`

## MVP Scope Recommendation

For the hackathon prototype, implement:

- Operations Board summary strip
- Tomorrow Overview
- 3 mode cards
- 1 selected mode detail state
- 1 manual override interaction
- 1 simulated lever interaction
- 1 approval action
- 5 major branch cards plus compact summaries for Spa, Water Park, Cultural Village, Security, and Support
- 1 compact role-tree impact strip

That is enough to tell the full story cleanly.

## Final Product Story

**Resort Control Tower** helps a resort General Manager choose tomorrow's operating mode in 60 seconds.

It combines a traditional resort operations console with an AI-assisted decision layer. It turns tomorrow's occupancy, events, staffing, maintenance, and service demand into a small set of executable choices, simulates the tradeoffs, allows manual overrides, and publishes department-ready action briefs after approval.

That is a real product.