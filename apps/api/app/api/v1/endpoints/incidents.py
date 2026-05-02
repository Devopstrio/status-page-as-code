from fastapi import APIRouter, Body
router = APIRouter()
@router.get('/')
def list_incidents():
    return {'incidents': [{'id': 'INC-1', 'title': 'High Latency', 'status': 'investigating'}]}
@router.post('/create')
def create_incident(data: dict = Body(...)):
    return {'status': 'CREATED', 'id': 'INC-NEW'}
