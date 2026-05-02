from typing import List, Dict
from datetime import datetime

class StatusGenerator:
    """Generates the public-facing status representation."""
    
    def generate_public_view(self, services: List[Dict[str, Any]], active_incidents: List[Dict[str, Any]]) -> Dict[str, Any]:
        return {
            "summary": {
                "global_status": self._compute_global_status(services),
                "last_updated": datetime.utcnow().isoformat()
            },
            "services": services,
            "incidents": active_incidents
        }

    def _compute_global_status(self, services: List[Dict[str, Any]]) -> str:
        statuses = [s.get("status", "operational") for s in services]
        # Same logic as aggregate_status
        if "major_outage" in statuses: return "major_outage"
        if "partial_outage" in statuses: return "partial_outage"
        if "degraded" in statuses: return "degraded"
        return "operational"
