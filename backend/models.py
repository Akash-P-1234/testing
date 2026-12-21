from typing import Literal
from pydantic import BaseModel, Field

class TaskCreate(BaseModel):
    title: str = Field(min_length=2, max_length=120)
    description: str = Field(default="", max_length=500)

class TaskUpdate(BaseModel):
    status: Literal["todo", "in_progress", "done"]
