# Shop Floor Resource Allocation Prototype

A lightweight static HTML/CSS prototype for a manufacturing shop floor resource allocation system. It is designed for supervisors who need to assign operators, machines, and materials to production work orders in real time while responding to disruptions such as downtime, absence, shortage, bottlenecks, and delayed orders.

## How to Open

Open `index.html` directly in a browser. No package install, build step, local server, or plugin framework is required.

## Files

- `index.html` - Single-page prototype with all requested screens.
- `styles.css` - Responsive layout, tables, cards, allocation board, alerts, and dashboard styling.
- `app.js` - Minimal vanilla JavaScript for navigation, mobile menu, drag/drop demo, recommendation action, and simulated live updates.

## Included Screens

- Supervisor Dashboard
- Work Order Management
- Resource Allocation Board
- Operator Management
- Machine Management
- Material Management
- Real-Time Monitoring
- KPI Dashboard
- Alerts Center
- Administration Portal

## Roles Represented

| Role | Primary Capabilities |
| --- | --- |
| Manufacturing Supervisor | Create allocations, reassign resources, resolve conflicts, monitor performance |
| Production Planner | Create work orders, prioritize jobs, forecast capacity, review demand |
| Operator | View assignments, accept work, update status, report issues |
| Maintenance Engineer | Mark machines unavailable, schedule maintenance, update health status |
| Material Coordinator | Manage inventory, reserve materials, track shortages |
| Plant Manager | Monitor KPIs, utilization, productivity, OEE, and trends |
| System Administrator | Manage users, roles, master data, SSO, and integration settings |

## Allocation Rules

- Operator must have required skills and certifications.
- Operator shift and availability must match the work order window.
- Machine must have available capacity and valid health status.
- Maintenance windows must be respected.
- Material quantity must be sufficient after existing reservations.
- Double booking is prevented.
- Reassignment and override actions require audit logging.
- AI recommendations must show explainable reasons and confidence.

## Statuses

Work orders: Planned, Released, In Progress, Completed, On Hold, Cancelled.

Machines: Available, Running, Idle, Breakdown, Maintenance.

Alerts: Machine breakdown, operator absence, material shortage, work order delay, resource conflict.

## KPI Coverage

- Resource Utilization %
- Machine Utilization %
- Operator Utilization %
- Production Throughput
- Average Idle Time
- Schedule Adherence
- Downtime Duration
- Allocation Efficiency
- OEE Indicator

## Data Model Outline

Core tables for a full implementation:

- Plants, ProductionLines, Shifts, Calendars
- Users, Roles, Permissions, UserRoles
- WorkOrders, Operations, Routings, WorkOrderStatusHistory
- Operators, Skills, Certifications, OperatorSkills, OperatorAvailability
- Machines, MachineStatusHistory, MaintenanceSchedules, MachineCapacity
- Materials, InventoryLocations, InventoryBalances, MaterialReservations
- Allocations, AllocationResources, AllocationHistory
- Alerts, Notifications, NotificationDeliveries
- KPISnapshots, AuditLogs, IntegrationEvents

Important implementation fields:

- `tenant_id`, `plant_id`, `line_id` for multi-plant support
- `status`, `priority`, `required_quantity`, `reserved_quantity`, `available_quantity`
- `created_at`, `updated_at`, `created_by`, `updated_by`
- `row_version` or `etag` for optimistic concurrency
- `correlation_id` for API and ERP traceability

## API Outline

Recommended future API groups:

- `GET /api/work-orders`, `POST /api/work-orders`, `PATCH /api/work-orders/{id}`
- `GET /api/operators?shift=&skill=&available=`
- `GET /api/machines?status=&type=&line=`
- `GET /api/materials?shortage=&plant=`
- `POST /api/allocations`, `PATCH /api/allocations/{id}/reassign`, `DELETE /api/allocations/{id}`
- `POST /api/recommendations/allocation`
- `GET /api/dashboards/supervisor`, `GET /api/dashboards/plant-manager`
- `GET /api/alerts`, `POST /api/alerts/{id}/acknowledge`
- `POST /api/integrations/erp/work-orders`, `POST /api/integrations/erp/inventory-sync`

Real-time events can later use WebSocket, Server-Sent Events, or SignalR-style channels:

- `allocation.created`
- `allocation.reassigned`
- `machine.statusChanged`
- `operator.availabilityChanged`
- `material.shortageDetected`
- `workOrder.delayPredicted`
- `dashboard.kpiUpdated`

## AI Recommendation Logic

The prototype shows a simplified explainable recommendation panel. A production implementation should use a two-stage approach:

1. Eligibility rules remove invalid resources.
2. Weighted scoring ranks valid combinations.

Suggested scoring factors:

| Factor | Example Weight |
| --- | ---: |
| Skill and certification match | 25 |
| Operator availability and shift fit | 15 |
| Machine capacity and status | 20 |
| Material readiness | 20 |
| Work order priority and due date risk | 10 |
| Workload balance and idle time reduction | 10 |

Prediction models can be added later for bottlenecks, downtime, and delay forecasting once historical data is available.

## Security and Reliability Notes

- Role-based access control and SSO.
- Audit log for allocations, overrides, cancellations, status changes, and master data updates.
- Encryption in transit and at rest.
- 99.9% availability target for production deployment.
- Automated backups and disaster recovery.
- Dashboard response target under 2 seconds.
- Allocation update target under 1 second.
- Support for 10,000+ concurrent allocations in backend architecture.

## Test Cases

| Area | Test |
| --- | --- |
| Allocation | Prevent assigning an unavailable operator |
| Allocation | Prevent double booking a machine |
| Allocation | Block material reservation when quantity is insufficient |
| Allocation | Flag maintenance conflict before assignment |
| Reassignment | Reassign work order after machine breakdown |
| Real time | Show updated allocation without page refresh in production architecture |
| Security | Verify operator cannot edit machine maintenance status |
| Audit | Record actor, timestamp, before/after values, and reason for override |
| AI | Recommendation includes reasons, confidence, and failed constraints |
| Performance | Dashboard responds under 2 seconds with production data volume |
| ERP | Work order import handles duplicate external IDs idempotently |

## Deployment Architecture Target

This static prototype is intentionally simple. A production system can evolve into:

- Browser UI
- API gateway
- Identity provider with SSO
- Work order service
- Resource allocation service
- Machine and maintenance service
- Material and inventory service
- Notification service
- Recommendation service
- Analytics/KPI service
- ERP/MES integration service
- Relational database
- Cache
- Event bus
- Observability stack
- Backup and disaster recovery services
