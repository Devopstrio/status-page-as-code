import os
import yaml
import uuid
from typing import List, Dict, Any, Optional
from datetime import datetime

class StatusComputationEngine:
    """Computes the real-time status of services and components."""
    
    def __init__(self):
        self.status_hierarchy = {
            "major_outage": 4,
            "partial_outage": 3,
            "degraded": 2,
            "operational": 1
        }

    def aggregate_status(self, component_statuses: List[str]) -> str:
        if not component_statuses:
            return "operational"
        
        # Aggregate by taking the maximum (worst) status
        max_severity = max([self.status_hierarchy.get(s, 1) for s in component_statuses])
        
        # Reverse lookup
        for status, severity in self.status_hierarchy.items():
            if severity == max_severity:
                return status
        return "operational"

class IncidentManagementEngine:
    """Manages the lifecycle of service incidents."""
    
    def create_incident(self, title: str, status: str, impact: str) -> Dict[str, Any]:
        incident_id = f"INC-{uuid.uuid4().hex[:6].upper()}"
        incident = {
            "id": incident_id,
            "title": title,
            "status": status, # investigating, identified, monitoring, resolved
            "impact": impact, # operational, degraded, partial_outage, major_outage
            "updates": [
                {
                    "id": str(uuid.uuid4()),
                    "message": f"Initial report of {title}.",
                    "status": status,
                    "timestamp": datetime.utcnow().isoformat()
                }
            ],
            "created_at": datetime.utcnow().isoformat(),
            "updated_at": datetime.utcnow().isoformat()
        }
        return incident

    def update_incident(self, incident: Dict[str, Any], message: str, new_status: str) -> Dict[str, Any]:
        incident["updates"].append({
            "id": str(uuid.uuid4()),
            "message": message,
            "status": new_status,
            "timestamp": datetime.utcnow().isoformat()
        })
        incident["status"] = new_status
        incident["updated_at"] = datetime.utcnow().isoformat()
        return incident

class NotificationEngine:
    """Handles subscriber notifications for status changes."""
    
    def trigger_notifications(self, change_type: str, service_name: str, new_status: str):
        # Simulation: Email/Webhook delivery
        print(f"[NOTIFY] Alerting subscribers: {service_name} changed to {new_status}")
        return {
            "notification_id": str(uuid.uuid4()),
            "timestamp": datetime.utcnow().isoformat(),
            "status": "SENT"
        }

if __name__ == "__main__":
    # Test Simulation
    engine = StatusComputationEngine()
    inc_manager = IncidentManagementEngine()
    notify = NotificationEngine()
    
    print("--- Status Page as Code Simulation ---")
    
    # 1. Compute Aggregate Status
    components = ["operational", "degraded", "operational"]
    overall = engine.aggregate_status(components)
    print(f"Computed Overall Status: {overall}")
    
    # 2. Create Incident
    inc = inc_manager.create_incident("API Latency", "investigating", "degraded")
    print(f"Created Incident: {inc['id']} - {inc['title']}")
    
    # 3. Update Incident
    updated_inc = inc_manager.update_incident(inc, "Root cause found in Redis cache.", "identified")
    print(f"Incident Update: {updated_inc['status']} - {updated_inc['updates'][-1]['message']}")
    
    # 4. Notify
    notify.trigger_notifications("STATUS_CHANGE", "Global API", overall)
