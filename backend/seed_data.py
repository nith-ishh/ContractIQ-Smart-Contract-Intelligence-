import uuid
from datetime import datetime
from integrity_engine import generate_sha256_hash
from compliance_engine import process_compliance_records
from risk_engine import compute_risk_score

def get_seed_contracts() -> tuple[list, list]:
    today_str = "2026-08-27"
    
    # --------------------------------------------------------------------------
    # CONTRACT A: Raw Material Supplier Agreement (Apex Steel Corp)
    # --------------------------------------------------------------------------
    c_a_id = "ctr_apex_supplier_001"
    raw_text_a = """
AGREEMENT FOR RAW MATERIAL SUPPLY
Contract Reference: A-STEEL-2026-01

PARTIES:
1. Apex Steel Supplies Ltd. ("Supplier")
2. Heavy Industry Works Ltd. ("Manufacturer")

--- Page 1 ---
ARTICLE 1: DELIVERY OBLIGATIONS & SCHEDULE
The Supplier shall deliver 500 Metric Tons of Grade-A Structural Steel to Manufacturer's facility no later than June 1, 2026. Time is strictly of the essence for this delivery schedule.

ARTICLE 2: PAYMENT TERMS & INVOICING
Payment for supplied materials shall be remitted within 5 days of invoice receipt. Buyer agrees to pay ₹50,00,000 upon verified delivery. No grace period shall apply for overdue payments. Immediate default enforcement applies.

--- Page 2 ---
ARTICLE 3: PENALTY FOR DELAY & LIQUIDATED DAMAGES
In the event of any delivery delay beyond June 1, 2026, Supplier shall be liable for a liquidated damages penalty of ₹2,00,000 per week of delay.

ARTICLE 4: UNCAPPED LIABILITY & INDEMNIFICATION
Supplier assumes uncapped liability for all consequential, indirect, and operational losses suffered by Manufacturer arising from delayed or defective steel deliveries.

ARTICLE 5: TERMINATION & SHORT NOTICE
Manufacturer reserves the unilateral right to terminate this agreement upon 7 days written notice in its sole discretion.
"""
    hash_a = generate_sha256_hash(raw_text_a)
    
    clauses_a = [
        {
            "id": "cl_a_1",
            "contract_id": c_a_id,
            "clause_number": "§1.1",
            "page_number": 1,
            "clause_text": "The Supplier shall deliver 500 Metric Tons of Grade-A Structural Steel to Manufacturer's facility no later than June 1, 2026. Time is strictly of the essence.",
            "category": "delivery",
            "confidence": 0.96,
            "risk_points": 0.0,
            "risk_reason": None
        },
        {
            "id": "cl_a_2",
            "contract_id": c_a_id,
            "clause_number": "§2.1",
            "page_number": 1,
            "clause_text": "Payment for supplied materials shall be remitted within 5 days of invoice receipt. No grace period shall apply for overdue payments. Immediate default enforcement applies.",
            "category": "payment",
            "confidence": 0.94,
            "risk_points": 15.0,
            "risk_reason": "Immediate enforcement with no grace period"
        },
        {
            "id": "cl_a_3",
            "contract_id": c_a_id,
            "clause_number": "§3.1",
            "page_number": 2,
            "clause_text": "In the event of any delivery delay beyond June 1, 2026, Supplier shall be liable for a liquidated damages penalty of ₹2,00,000 per week of delay.",
            "category": "penalty",
            "confidence": 0.98,
            "risk_points": 25.0,
            "risk_reason": "High penalty / Liquidated damages clause"
        },
        {
            "id": "cl_a_4",
            "contract_id": c_a_id,
            "clause_number": "§4.1",
            "page_number": 2,
            "clause_text": "Supplier assumes uncapped liability for all consequential, indirect, and operational losses suffered by Manufacturer arising from delayed or defective steel deliveries.",
            "category": "liability",
            "confidence": 0.97,
            "risk_points": 25.0,
            "risk_reason": "Uncapped liability exposure"
        },
        {
            "id": "cl_a_5",
            "contract_id": c_a_id,
            "clause_number": "§5.1",
            "page_number": 2,
            "clause_text": "Manufacturer reserves the unilateral right to terminate this agreement upon 7 days written notice in its sole discretion.",
            "category": "termination",
            "confidence": 0.95,
            "risk_points": 20.0,
            "risk_reason": "Unilateral termination right with short notice (<15 days)"
        }
    ]
    
    risk_a = compute_risk_score(clauses_a, c_a_id)

    obligations_a = [
        {
            "id": "obl_a_1",
            "contract_id": c_a_id,
            "clause_id": "cl_a_1",
            "obligation_type": "delivery",
            "responsible_party": "Apex Steel Supplies Ltd.",
            "amount": None,
            "due_date": "2026-06-01",
            "recurrence_rule": "One-time milestone",
            "status": "pending",
            "page_number": 1,
            "source_text": "Deliver 500 Metric Tons of Grade-A Structural Steel no later than June 1, 2026."
        },
        {
            "id": "obl_a_2",
            "contract_id": c_a_id,
            "clause_id": "cl_a_2",
            "obligation_type": "payment",
            "responsible_party": "Heavy Industry Works Ltd.",
            "amount": 5000000.0,
            "due_date": "2026-06-06",
            "recurrence_rule": "Within 5 days of invoice",
            "status": "pending",
            "page_number": 1,
            "source_text": "Payment for supplied materials shall be remitted within 5 days of invoice receipt."
        }
    ]

    # Invoices for Contract A (including 90+ day overdue, 70-80d, etc.)
    invoices_a = [
        {"id": "inv_a_001", "contract_id": c_a_id, "obligation_id": "obl_a_2", "invoice_id": "INV-A-101", "invoice_date": "2026-08-15", "due_date": "2026-08-20", "payment_date": None, "amount": 50000.0},
        {"id": "inv_a_002", "contract_id": c_a_id, "obligation_id": "obl_a_2", "invoice_id": "INV-A-102", "invoice_date": "2026-07-25", "due_date": "2026-08-01", "payment_date": None, "amount": 120000.0},
        {"id": "inv_a_003", "contract_id": c_a_id, "obligation_id": "obl_a_2", "invoice_id": "INV-A-103", "invoice_date": "2026-07-01", "due_date": "2026-07-12", "payment_date": None, "amount": 80000.0},
        {"id": "inv_a_004", "contract_id": c_a_id, "obligation_id": "obl_a_2", "invoice_id": "INV-A-104", "invoice_date": "2026-06-01", "due_date": "2026-06-10", "payment_date": None, "amount": 200000.0},
        {"id": "inv_a_005", "contract_id": c_a_id, "obligation_id": "obl_a_2", "invoice_id": "INV-A-105", "invoice_date": "2026-04-10", "due_date": "2026-04-25", "payment_date": None, "amount": 300000.0}
    ]
    comp_a = process_compliance_records(invoices_a, today_str)["records"]

    contract_a = {
        "id": c_a_id,
        "name": "Contract A — Apex Steel (Raw Material Supplier)",
        "parties": ["Apex Steel Supplies Ltd.", "Heavy Industry Works Ltd."],
        "contract_type": "Supply Agreement",
        "upload_date": "2026-08-01",
        "raw_text": raw_text_a,
        "file_url": "/sample/contract_a.pdf",
        "integrity": {
            "contract_id": c_a_id,
            "contract_hash": hash_a,
            "previous_version_hash": None,
            "version_number": 1,
            "timestamp": "Aug 01, 2026 - 10:00:00",
            "status": "Verified (No modification detected)"
        },
        "risk_score": risk_a,
        "clauses": clauses_a,
        "obligations": obligations_a,
        "compliance_records": comp_a
    }

    # --------------------------------------------------------------------------
    # CONTRACT B: Manufacturer Agreement (Heavy Industry Works -> Metro Dynamics)
    # --------------------------------------------------------------------------
    c_b_id = "ctr_heavy_manufacturer_002"
    raw_text_b = """
EQUIPMENT MANUFACTURING & ASSEMBY CONTRACT
Contract Reference: B-MANUF-2026-04

PARTIES:
1. Heavy Industry Works Ltd. ("Manufacturer")
2. Metro Dynamics Corp ("Customer")

--- Page 1 ---
ARTICLE 1: MACHINE DELIVERY SCHEDULE
The Manufacturer shall deliver 10 Heavy Industrial Presses to Customer on or before June 10, 2026. Delivery depends directly on raw steel receipt from primary suppliers.

ARTICLE 2: LATE DELIVERY PENALTY
If delivery of machines is delayed beyond June 10, 2026 due to manufacturing or raw material delays, Manufacturer agrees to pay a late delivery penalty of ₹5,00,000 to Customer.

--- Page 2 ---
ARTICLE 3: PAYMENT OBLIGATIONS & MILESTONES
Customer agrees to pay total contract sum of ₹2,50,00,000 in 3 milestone installments upon inspection.

ARTICLE 4: AUTOMATIC RENEWAL
This maintenance SLA shall automatically renew for additional 1-year terms unless canceled 30 days prior.
"""
    hash_b = generate_sha256_hash(raw_text_b)
    
    clauses_b = [
        {
            "id": "cl_b_1",
            "contract_id": c_b_id,
            "clause_number": "§1.1",
            "page_number": 1,
            "clause_text": "The Manufacturer shall deliver 10 Heavy Industrial Presses to Customer on or before June 10, 2026. Delivery depends directly on raw steel receipt.",
            "category": "delivery",
            "confidence": 0.95,
            "risk_points": 0.0,
            "risk_reason": None
        },
        {
            "id": "cl_b_2",
            "contract_id": c_b_id,
            "clause_number": "§2.1",
            "page_number": 1,
            "clause_text": "If delivery of machines is delayed beyond June 10, 2026 due to raw material delays, Manufacturer agrees to pay a late delivery penalty of ₹5,00,000 to Customer.",
            "category": "penalty",
            "confidence": 0.98,
            "risk_points": 25.0,
            "risk_reason": "High penalty / Liquidated damages clause"
        },
        {
            "id": "cl_b_3",
            "contract_id": c_b_id,
            "clause_number": "§4.1",
            "page_number": 2,
            "clause_text": "This maintenance SLA shall automatically renew for additional 1-year terms unless canceled 30 days prior.",
            "category": "renewal",
            "confidence": 0.93,
            "risk_points": 15.0,
            "risk_reason": "Auto-renewal commitment"
        }
    ]
    
    risk_b = compute_risk_score(clauses_b, c_b_id)

    obligations_b = [
        {
            "id": "obl_b_1",
            "contract_id": c_b_id,
            "clause_id": "cl_b_1",
            "obligation_type": "delivery",
            "responsible_party": "Heavy Industry Works Ltd.",
            "amount": None,
            "due_date": "2026-06-10",
            "recurrence_rule": "Milestone delivery",
            "status": "pending",
            "page_number": 1,
            "source_text": "Deliver 10 Heavy Industrial Presses to Customer on or before June 10, 2026."
        }
    ]

    invoices_b = [
        {"id": "inv_b_001", "contract_id": c_b_id, "obligation_id": "obl_b_1", "invoice_id": "INV-B-201", "invoice_date": "2026-08-10", "due_date": "2026-08-25", "payment_date": "2026-08-22", "amount": 850000.0}
    ]
    comp_b = process_compliance_records(invoices_b, today_str)["records"]

    contract_b = {
        "id": c_b_id,
        "name": "Contract B — Heavy Industry (Equipment Manufacturer)",
        "parties": ["Heavy Industry Works Ltd.", "Metro Dynamics Corp"],
        "contract_type": "Manufacturing & Supply",
        "upload_date": "2026-08-05",
        "raw_text": raw_text_b,
        "file_url": "/sample/contract_b.pdf",
        "integrity": {
            "contract_id": c_b_id,
            "contract_hash": hash_b,
            "previous_version_hash": None,
            "version_number": 1,
            "timestamp": "Aug 05, 2026 - 11:30:00",
            "status": "Verified (No modification detected)"
        },
        "risk_score": risk_b,
        "clauses": clauses_b,
        "obligations": obligations_b,
        "compliance_records": comp_b
    }

    # --------------------------------------------------------------------------
    # CONTRACT C: Customer Service Agreement (Metro Dynamics -> End User)
    # --------------------------------------------------------------------------
    c_c_id = "ctr_metro_customer_003"
    raw_text_c = """
CUSTOMER SERVICE LEVEL AGREEMENT (SLA)
Contract Reference: C-METRO-2026-09

PARTIES:
1. Metro Dynamics Corp ("Customer Service Provider")
2. Global Infrastructure Enterprises ("End Client")

--- Page 1 ---
ARTICLE 1: OPERATIONAL SLA & DEPLOYMENT
Provider guarantees operational machinery deployment at client site by June 15, 2026.

ARTICLE 2: TERMINATION UPON DELAY THRESHOLD
If machinery deployment delay exceeds 10 days beyond the scheduled date, End Client holds explicit right to immediately terminate the contract and reclaim all advances paid.
"""
    hash_c = generate_sha256_hash(raw_text_c)
    
    clauses_c = [
        {
            "id": "cl_c_1",
            "contract_id": c_c_id,
            "clause_number": "§1.1",
            "page_number": 1,
            "clause_text": "Provider guarantees operational machinery deployment at client site by June 15, 2026.",
            "category": "SLA",
            "confidence": 0.96,
            "risk_points": 0.0,
            "risk_reason": None
        },
        {
            "id": "cl_c_2",
            "contract_id": c_c_id,
            "clause_number": "§2.1",
            "page_number": 1,
            "clause_text": "If machinery deployment delay exceeds 10 days beyond scheduled date, End Client holds explicit right to immediately terminate contract.",
            "category": "termination",
            "confidence": 0.97,
            "risk_points": 20.0,
            "risk_reason": "Unilateral termination upon SLA breach threshold"
        }
    ]
    
    risk_c = compute_risk_score(clauses_c, c_c_id)

    obligations_c = [
        {
            "id": "obl_c_1",
            "contract_id": c_c_id,
            "clause_id": "cl_c_1",
            "obligation_type": "service",
            "responsible_party": "Metro Dynamics Corp",
            "amount": None,
            "due_date": "2026-06-15",
            "recurrence_rule": "Continuous SLA",
            "status": "pending",
            "page_number": 1,
            "source_text": "Operational machinery deployment at client site by June 15, 2026."
        }
    ]

    invoices_c = [
        {"id": "inv_c_001", "contract_id": c_c_id, "obligation_id": "obl_c_1", "invoice_id": "INV-C-301", "invoice_date": "2026-08-01", "due_date": "2026-08-15", "payment_date": "2026-08-14", "amount": 1500000.0}
    ]
    comp_c = process_compliance_records(invoices_c, today_str)["records"]

    contract_c = {
        "id": c_c_id,
        "name": "Contract C — Metro Dynamics (Customer SLA)",
        "parties": ["Metro Dynamics Corp", "Global Infrastructure Enterprises"],
        "contract_type": "Master Service Agreement",
        "upload_date": "2026-08-10",
        "raw_text": raw_text_c,
        "file_url": "/sample/contract_c.pdf",
        "integrity": {
            "contract_id": c_c_id,
            "contract_hash": hash_c,
            "previous_version_hash": None,
            "version_number": 1,
            "timestamp": "Aug 10, 2026 - 09:15:00",
            "status": "Verified (No modification detected)"
        },
        "risk_score": risk_c,
        "clauses": clauses_c,
        "obligations": obligations_c,
        "compliance_records": comp_c
    }

    contracts = [contract_a, contract_b, contract_c]

    # Pre-seeded Digital Twin Edges (A -> B -> C)
    edges = [
        {
            "id": "edge_a_b",
            "source_contract_id": c_a_id,
            "target_contract_id": c_b_id,
            "relationship_type": "Steel Delivery Dependency",
            "dependency_description": "Contract B manufacturing schedule relies directly on Grade-A Steel delivered under Contract A.",
            "inferred_or_confirmed": "confirmed"
        },
        {
            "id": "edge_b_c",
            "source_contract_id": c_b_id,
            "target_contract_id": c_c_id,
            "relationship_type": "Equipment SLA Dependency",
            "dependency_description": "Contract C customer SLA deployment relies on presses delivered under Contract B.",
            "inferred_or_confirmed": "confirmed"
        }
    ]

    return contracts, edges
