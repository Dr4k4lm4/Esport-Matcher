from fastapi import APIRouter
from app.models.team import TeamProfile

router = APIRouter(prefix="/teams", tags=["teams"])

fake_teams = [
    TeamProfile(id=1, name="Team Alpha", game="Valorant", members=[1]),
    TeamProfile(id=2, name="Team Beta", game="League of Legends", members=[2])
]

@router.get("/", response_model=list[TeamProfile])
async def get_teams():
    return fake_teams

@router.post("/", response_model=TeamProfile)
async def create_team(team: TeamProfile):
    fake_teams.append(team)
    return team
