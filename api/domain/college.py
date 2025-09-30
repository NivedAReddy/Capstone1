from pydantic import BaseModel, Field, HttpUrl
from typing import Optional

class Location(BaseModel):
    lat: Optional[float] = None
    lon: Optional[float] = None

class MinorityServing(BaseModel):
    historically_black: Optional[int] = None
    predominantly_black: Optional[int] = None
    annh: Optional[int] = None
    tribal: Optional[int] = None
    aanipi: Optional[int] = None
    hispanic: Optional[int] = None
    nant: Optional[int] = None

class RaceEthnicity(BaseModel):
    white: Optional[float] = None
    black: Optional[float] = None
    hispanic: Optional[float] = None
    asian: Optional[float] = None
    aian: Optional[float] = None 
    nhpi: Optional[float] = None
    two_or_more: Optional[float] = None
    non_resident_alien: Optional[float] = None
    unknown: Optional[float] = None

class Demographics(BaseModel):
    race_ethnicity: Optional[RaceEthnicity] = None

class Student(BaseModel):
    size: Optional[int] = None
    demographics: Optional[Demographics] = None

class Tuition(BaseModel):
    in_state: Optional[int] = None
    out_of_state: Optional[int] = None

class RoomBoard(BaseModel):
    oncampus: Optional[int] = None

class OtherExpense(BaseModel):
    oncampus: Optional[int] = None

class Cost(BaseModel):
    tuition: Optional[Tuition] = None
    booksupply: Optional[int] = None
    roomboard: Optional[RoomBoard] = None
    otherexpense: Optional[OtherExpense] = None

class ACTPercentile(BaseModel):
    cumulative: Optional[float] = None

class SATPercentile(BaseModel):
    critical_reading: Optional[float] = None
    math: Optional[float] = None
    writing: Optional[float] = None

class ACTScores(BaseModel):
    percentile_25: Optional[ACTPercentile] = Field(None, alias="25th_percentile")
    percentile_75: Optional[ACTPercentile] = Field(None, alias="75th_percentile")

class SATScores(BaseModel):
    percentile_25: Optional[SATPercentile] = Field(None, alias="25th_percentile")
    percentile_75: Optional[SATPercentile] = Field(None, alias="75th_percentile")

class AdmissionRate(BaseModel):
    overall: Optional[float] = None

class Admissions(BaseModel):
    act_scores: Optional[ACTScores] = None
    sat_scores: Optional[SATScores] = None
    admission_rate: Optional[AdmissionRate] = None

class School(BaseModel):
    city: Optional[str] = None
    state: Optional[str] = None
    name: Optional[str] = None
    school_url: Optional[str] = None
    region_id: Optional[int] = None
    minority_serving: Optional[MinorityServing] = None
    men_only: Optional[int] = None
    women_only: Optional[int] = None
    online_only: Optional[int] = None

class Latest(BaseModel):
    school: Optional[School] = None
    student: Optional[Student] = None
    cost: Optional[Cost] = None
    admissions: Optional[Admissions] = None

class College(BaseModel):
    latest: Optional[Latest] = None
    location: Optional[Location] = None

class APIResponse(BaseModel):
    metadata: dict
    results: list[College]
