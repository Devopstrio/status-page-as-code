from fastapi import APIRouter, Body
router = APIRouter()
@router.post('/')
def subscribe(data: dict = Body(...)):
    return {'status': 'SUBSCRIBED', 'email': data.get('email')}
