import sys
import time
from core.status.engine import StatusComputationEngine, IncidentManagementEngine, NotificationEngine

def run_status_simulation():
    # 1. Initialize Engines
    engine = StatusComputationEngine()
    inc_manager = IncidentManagementEngine()
    notify = NotificationEngine()
    
    print("--- Status Page as Code Simulation ---")
    
    # 2. Simulate Multi-Service Status Computation
    services = [
        {"name": "API Gateway", "components": ["operational", "operational"]},
        {"name": "Auth Engine", "components": ["operational", "degraded"]},
        {"name": "Data Lake", "components": ["major_outage"]},
    ]
    
    print(f"\n[ENGINE] Computing Global Reliability Posture...")
    all_statuses = []
    for s in services:
        status = engine.aggregate_status(s['components'])
        all_statuses.append(status)
        print(f"  Service: {s['name']} | Computed Status: {status.upper()}")
    
    global_status = engine.aggregate_status(all_statuses)
    print(f"  >>> GLOBAL SYSTEM STATUS: {global_status.upper()}")
    
    # 3. Simulate Incident Lifecycle
    print(f"\n[INCIDENT] Detected Major Outage in Data Lake. Creating Record...")
    inc = inc_manager.create_incident("Data Lake Connectivity Loss", "investigating", "major_outage")
    print(f"  Incident ID: {inc['id']} | Status: {inc['status'].upper()}")
    
    time.sleep(1)
    
    print(f"\n[NOTIFY] Alerting subscribers about global degradation...")
    notify.trigger_notifications("GLOBAL_OUTAGE", "Global Platform", global_status)
    
    # 4. Simulate Resolution
    print(f"\n[INCIDENT] Incident Resolved. Updating status page...")
    updated_inc = inc_manager.update_incident(inc, "Resolved connectivity issue in primary VPC.", "resolved")
    print(f"  Incident {updated_inc['id']} Status: {updated_inc['status'].upper()}")

if __name__ == "__main__":
    run_status_simulation()
