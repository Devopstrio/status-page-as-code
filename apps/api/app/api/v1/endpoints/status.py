from fastapi import APIRouter, Body
router = APIRouter()
@router.get('/')
def list_status():
    return {'summary': {'global': 'operational'}, 'services': [{'id': 'api', 'name': 'Global API', 'status': 'operational'}]}
@router.post('/config')
def update_config(data: dict = Body(...)):
    return {'status': 'CONFIG_UPDATED'}
