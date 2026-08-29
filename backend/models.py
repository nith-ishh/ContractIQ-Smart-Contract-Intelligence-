from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from datetime import datetime

class ClauseSchema(BaseModel):
    id: str
    contract_id: str
    clause_number: str
    page_number: int
    clause_text: str
    category: str  # payment / service / delivery / termination / penalty / renewal / SLA / liability / indemnity
    risk_points: float = 0.0
    risk_reason: Optional[str] = None
    confidence: float = 0.92

class ObligationSchema(BaseModel):
    id: str
    contract_id: str
    clause_id: Optional[str] = None
    obligation_type: str  # payment / service / delivery / notice
    responsible_party: str
    amount: Optional[float] = None
    due_date: Optional[str] = None
    recurrence_rule: Optional[str] = None
    status: str = "pending"  # pending / fulfilled / breached / at-risk
    page_number: int = 1
    source_text: str = ""

class RiskFactorSchema(BaseModel):
    label: str
    points: float
    evidence: str
    page_number: int
    clause_number: Optional[str] = None

class RiskScoreSchema(BaseModel):
    id: str
    contract_id: str
    total_score: float  # 0 to 100
    risk_level: str  # Low, Medium, High, Critical
    breakdown: List[RiskFactorSchema] = []

class ComplianceRecordSchema(BaseModel):
    id: str
    contract_id: str
    obligation_id: Optional[str] = None
    invoice_id: str
    invoice_date: str
    due_date: str
    payment_date: Optional[str] = None  # None = unpaid
    amount: float
    days_overdue: int = 0
    ageing_bucket: str = "0–10 days"  # 0–10, 10–20, 20–30 ... 90+ days
    status: str = "pending"  # paid, pending, breached

class ContractIntegritySchema(BaseModel):
    contract_id: str
    contract_hash: str
    previous_version_hash: Optional[str] = None
    version_number: int = 1
    timestamp: str
    status: str = "Verified"

class ObligationGraphEdgeSchema(BaseModel):
    id: str
    source_contract_id: str
    target_contract_id: str
    relationship_type: str  # e.g., delivery dependency, payment dependency
    dependency_description: str
    inferred_or_confirmed: str = "confirmed"

class WhatIfRequestSchema(BaseModel):
    contract_id: str
    delay_days: int = 0
    penalty_multiplier: float = 1.0
    hypothetical_event: str = "Supplier Delay"

class WhatIfResponseSchema(BaseModel):
    origin_contract_id: str
    origin_contract_name: str
    delay_days: int
    traversal_path: List[str]
    total_cascading_exposure: float
    impacted_contracts: List[Dict[str, Any]]

class ContractSchema(BaseModel):
    id: str
    name: str
    parties: List[str]
    contract_type: str
    upload_date: str
    raw_text: str
    file_url: Optional[str] = None
    integrity: ContractIntegritySchema
    risk_score: RiskScoreSchema
    clauses: List[ClauseSchema] = []
    obligations: List[ObligationSchema] = []
    compliance_records: List[ComplianceRecordSchema] = []

class SwotItemSchema(BaseModel):
    quadrant: str  # STRENGTHS, WEAKNESSES, OPPORTUNITIES, THREATS
    contract_id: str
    contract_name: str
    title: str
    reason: str
    metrics: Dict[str, Any]

class SwotResponseSchema(BaseModel):
    generated_at: str
    clusters_count: int
    quadrants: Dict[str, List[SwotItemSchema]]

class ChatRequestSchema(BaseModel):
    query: str
    contract_id: Optional[str] = None

class ChatResponseSchema(BaseModel):
    answer: str
    sources: List[Dict[str, Any]]
