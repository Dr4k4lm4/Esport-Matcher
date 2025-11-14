from pydantic import BaseModel
from typing import List

class TeamProfile(BaseModel):
    id: int
    name: str
    game: str
    members: List[int]  # liste des user ids
