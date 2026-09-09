/**
 * Default Seed Contracts & Portfolio Data for Instant Initial Rendering
 * Ensures every tab (Compliance, Digital Twin, SWOT, RAG Chat) renders 100% complete intelligence.
 */

export const DEFAULT_SEED_CONTRACTS = [
  {
    id: "cnt_apex_steel_001",
    name: "Apex Steel Raw Material Supply Agreement.pdf",
    filename: "Apex_Steel_Raw_Material_Supply_Agreement.pdf",
    contract_type: "Raw Material Supply Agreement",
    parties: ["Apex Steel Supplies Ltd.", "Heavy Industry Works Ltd."],
    upload_date: "2026-08-27",
    raw_text: `AGREEMENT FOR RAW MATERIAL SUPPLY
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
Manufacturer reserves the unilateral right to terminate this agreement upon 7 days written notice in its sole discretion.`,
    clauses: [
      {
        id: "c_apex_1",
        contract_id: "cnt_apex_steel_001",
        clause_number: "§1.1",
        page_number: 1,
        clause_text: "The Supplier shall deliver 500 Metric Tons of Grade-A Structural Steel no later than June 1, 2026.",
        category: "delivery",
        confidence: 0.96,
        risk_points: 0.0,
        risk_reason: null,
        single_words: { category: "Delivery", obligation: "Material Delivery", amount: "500 Metric Tons", timeframe: "June 1, 2026", party: "Apex Steel Supplies Ltd.", rule: "Time of Essence" },
        fact_summary: { category: "Delivery", obligation: "Material Delivery", amount: "500 Metric Tons", timeframe: "June 1, 2026", party: "Apex Steel Supplies Ltd.", rule: "Time of Essence" }
      },
      {
        id: "c_apex_2",
        contract_id: "cnt_apex_steel_001",
        clause_number: "§2.1",
        page_number: 1,
        clause_text: "Payment for supplied materials shall be remitted within 5 days of invoice receipt. Buyer agrees to pay ₹50,00,000. No grace period shall apply.",
        category: "payment",
        confidence: 0.94,
        risk_points: 15.0,
        risk_reason: "Immediate enforcement with no grace period",
        single_words: { category: "Payment", obligation: "Material Payment", amount: "₹50,00,000", timeframe: "Within 5 Days", party: "Heavy Industry Works Ltd.", rule: "No Grace Period" },
        fact_summary: { category: "Payment", obligation: "Material Payment", amount: "₹50,00,000", timeframe: "Within 5 Days", party: "Heavy Industry Works Ltd.", rule: "No Grace Period" }
      },
      {
        id: "c_apex_3",
        contract_id: "cnt_apex_steel_001",
        clause_number: "§3.1",
        page_number: 2,
        clause_text: "In the event of any delivery delay, Supplier shall be liable for a liquidated damages penalty of ₹2,00,000 per week of delay.",
        category: "penalty",
        confidence: 0.98,
        risk_points: 25.0,
        risk_reason: "High penalty / Liquidated damages clause",
        single_words: { category: "Penalty", obligation: "Delay Penalty", amount: "₹2,00,000 / week", timeframe: "Weekly", party: "Apex Steel Supplies Ltd.", rule: "Liquidated Damages" },
        fact_summary: { category: "Penalty", obligation: "Delay Penalty", amount: "₹2,00,000 / week", timeframe: "Weekly", party: "Apex Steel Supplies Ltd.", rule: "Liquidated Damages" }
      },
      {
        id: "c_apex_4",
        contract_id: "cnt_apex_steel_001",
        clause_number: "§4.1",
        page_number: 2,
        clause_text: "Supplier assumes uncapped liability for all consequential, indirect, and operational losses suffered by Manufacturer.",
        category: "liability",
        confidence: 0.97,
        risk_points: 25.0,
        risk_reason: "Uncapped liability exposure",
        single_words: { category: "Liability", obligation: "Indemnification", amount: "Uncapped Liability", timeframe: "Perpetual", party: "Apex Steel Supplies Ltd.", rule: "Full Indemnity" },
        fact_summary: { category: "Liability", obligation: "Indemnification", amount: "Uncapped Liability", timeframe: "Perpetual", party: "Apex Steel Supplies Ltd.", rule: "Full Indemnity" }
      }
    ],
    obligations: [
      {
        id: "obl_apex_1",
        contract_id: "cnt_apex_steel_001",
        clause_id: "c_apex_2",
        obligation_type: "payment",
        title: "Material Payment Term",
        responsible_party: "Heavy Industry Works Ltd.",
        key_fact: "Buyer agrees to pay ₹50,00,000 upon verified delivery. No grace period shall apply.",
        amount: 5000000,
        amount_display: "₹50,00,000",
        timeframe: "Within 5 Days",
        penalty_rule: "No Grace Period",
        due_date: "2026-09-15",
        status: "overdue",
        page_number: 1,
        source_text: "Payment for supplied materials shall be remitted within 5 days of invoice receipt.",
        single_words: { category: "Payment", obligation: "Material Payment", amount: "₹50,00,000", timeframe: "Within 5 Days", party: "Heavy Industry Works Ltd.", rule: "No Grace Period" },
        fact_summary: { category: "Payment", obligation: "Material Payment", amount: "₹50,00,000", timeframe: "Within 5 Days", party: "Heavy Industry Works Ltd.", rule: "No Grace Period" },
        ml_failure_prediction: { failure_probability: 0.78, failure_percentage: 78, risk_tier: "CRITICAL", recommended_action: "Escalate invoice payment authorization immediately" }
      },
      {
        id: "obl_apex_2",
        contract_id: "cnt_apex_steel_001",
        clause_id: "c_apex_3",
        obligation_type: "penalty",
        title: "Weekly Delay Penalty",
        responsible_party: "Apex Steel Supplies Ltd.",
        key_fact: "Liquidated damages penalty of ₹2,00,000 per week of delay.",
        amount: 200000,
        amount_display: "₹2,00,000 / week",
        timeframe: "Weekly",
        penalty_rule: "Liquidated Damages",
        due_date: "2026-09-30",
        status: "pending",
        page_number: 2,
        source_text: "Supplier shall be liable for a liquidated damages penalty of ₹2,00,000 per week.",
        single_words: { category: "Penalty", obligation: "Delay Penalty", amount: "₹2,00,000 / week", timeframe: "Weekly", party: "Apex Steel Supplies Ltd.", rule: "Liquidated Damages" },
        fact_summary: { category: "Penalty", obligation: "Delay Penalty", amount: "₹2,00,000 / week", timeframe: "Weekly", party: "Apex Steel Supplies Ltd.", rule: "Liquidated Damages" },
        ml_failure_prediction: { failure_probability: 0.65, failure_percentage: 65, risk_tier: "HIGH", recommended_action: "Monitor material shipping dispatch schedule" }
      }
    ],
    compliance_records: [
      {
        id: "inv_apex_1",
        contract_id: "cnt_apex_steel_001",
        invoice_id: "INV-APEX-2026-01",
        invoice_date: "2026-06-01",
        due_date: "2026-06-06",
        payment_date: "2026-06-05",
        amount: 2500000,
        overdue_amount: 0,
        days_overdue: 0,
        ageing_bucket: "On Time",
        status: "PAID"
      },
      {
        id: "inv_apex_2",
        contract_id: "cnt_apex_steel_001",
        invoice_id: "INV-APEX-2026-02",
        invoice_date: "2026-07-01",
        due_date: "2026-07-06",
        payment_date: null,
        amount: 2500000,
        overdue_amount: 2500000,
        days_overdue: 65,
        ageing_bucket: "60–70 days",
        status: "PENDING"
      }
    ],
    risk_score: {
      id: "risk_apex",
      contract_id: "cnt_apex_steel_001",
      total_score: 85.0,
      risk_level: "Critical",
      breakdown: [
        { label: "High Penalty / Liquidated Damages", points: 25.0, evidence: "Liquidated damages penalty of ₹2,00,000 per week of delay.", page_number: 2, clause_number: "§3.1" },
        { label: "Uncapped Liability Clause", points: 25.0, evidence: "Supplier assumes uncapped liability for all consequential losses.", page_number: 2, clause_number: "§4.1" },
        { label: "One-Sided Short Notice Termination", points: 20.0, evidence: "Unilateral right to terminate upon 7 days written notice.", page_number: 2, clause_number: "§5.1" },
        { label: "No Grace Period Enforcement", points: 15.0, evidence: "No grace period shall apply for overdue payments.", page_number: 1, clause_number: "§2.1" }
      ]
    },
    integrity: {
      contract_id: "cnt_apex_steel_001",
      sha256_hash: "a4f891b2c3d4e5f67890123456789abcdef0123456789abcdef0123456789abc",
      hash_chain: [
        { block: 0, label: "GENESIS_BLOCK", hash: "0000000000000000000000000000000000000000000000000000000000000000" },
        { block: 1, label: "DOC_INGESTION_v1", hash: "a4f891b2c3d4e5f67890123456789abcdef0123456789abcdef0123456789abc" }
      ],
      verified: true,
      block_height: 1,
      tampered: false,
      timestamp: "2026-08-27T19:33:00Z"
    },
    summary: "PyMuPDF + spaCy Required Term Extractor: Raw Material Supply | Liquidated Damages Penalty | Uncapped Liability"
  },
  {
    id: "cnt_cloudscale_002",
    name: "CloudScale Systems IT SLA & Cloud Infrastructure Agreement.pdf",
    filename: "CloudScale_Systems_IT_SLA_Agreement.pdf",
    contract_type: "IT SLA & Cloud Infrastructure Agreement",
    parties: ["CloudScale Systems Inc.", "Enterprise Fintech Solutions Ltd."],
    upload_date: "2026-08-27",
    raw_text: `MASTER IT SERVICES & SLA AGREEMENT
Contract Reference: CS-SLA-2026-09
PARTIES:
1. CloudScale Systems Inc. ("Provider")
2. Enterprise Fintech Solutions Ltd. ("Customer")

--- Page 1 ---
ARTICLE 1: CLOUD INFRASTRUCTURE & SLA TARGETS
Provider guarantees a monthly infrastructure SLA availability uptime of 99.9%. Critical incident responses shall occur within 15 minutes.

ARTICLE 2: PAYMENT & INVOICING WINDOW
Customer agrees to pay a monthly recurring fee of ₹12,50,000. Invoices are payable within 30 calendar days of invoice receipt.

--- Page 2 ---
ARTICLE 3: AUTO-RENEWAL & NOTICE PERIOD
This agreement automatically renews for successive 12-month terms unless written non-renewal notice is delivered 60 days prior.

ARTICLE 4: LIMITATION OF LIABILITY
Provider liability under this SLA is capped at ₹1,50,00,000 or total fees paid in the previous 12 months.`,
    clauses: [
      {
        id: "c_cs_1",
        contract_id: "cnt_cloudscale_002",
        clause_number: "§1.1",
        page_number: 1,
        clause_text: "Provider guarantees a monthly infrastructure SLA availability uptime of 99.9%. Critical incidents responded within 15 minutes.",
        category: "service",
        confidence: 0.98,
        risk_points: 0.0,
        risk_reason: null,
        single_words: { category: "Service", obligation: "Uptime SLA", amount: "99.9% Uptime", timeframe: "Monthly", party: "CloudScale Systems Inc.", rule: "15-Min Response SLA" },
        fact_summary: { category: "Service", obligation: "Uptime SLA", amount: "99.9% Uptime", timeframe: "Monthly", party: "CloudScale Systems Inc.", rule: "15-Min Response SLA" }
      },
      {
        id: "c_cs_2",
        contract_id: "cnt_cloudscale_002",
        clause_number: "§2.1",
        page_number: 1,
        clause_text: "Customer agrees to pay a monthly recurring fee of ₹12,50,000. Invoices payable within 30 calendar days.",
        category: "payment",
        confidence: 0.96,
        risk_points: 0.0,
        risk_reason: null,
        single_words: { category: "Payment", obligation: "Monthly SLA Fee", amount: "₹12,50,000", timeframe: "Monthly", party: "Enterprise Fintech Solutions Ltd.", rule: "Net 30 Days" },
        fact_summary: { category: "Payment", obligation: "Monthly SLA Fee", amount: "₹12,50,000", timeframe: "Monthly", party: "Enterprise Fintech Solutions Ltd.", rule: "Net 30 Days" }
      },
      {
        id: "c_cs_3",
        contract_id: "cnt_cloudscale_002",
        clause_number: "§3.1",
        page_number: 2,
        clause_text: "This agreement automatically renews for successive 12-month terms unless written notice is delivered 60 days prior.",
        category: "renewal",
        confidence: 0.95,
        risk_points: 15.0,
        risk_reason: "Automatic renewal commitment",
        single_words: { category: "Renewal", obligation: "Auto-Renewal", amount: "12 Months", timeframe: "60 Days Notice", party: "Both Parties", rule: "Auto-Renewal" },
        fact_summary: { category: "Renewal", obligation: "Auto-Renewal", amount: "12 Months", timeframe: "60 Days Notice", party: "Both Parties", rule: "Auto-Renewal" }
      }
    ],
    obligations: [
      {
        id: "obl_cs_1",
        contract_id: "cnt_cloudscale_002",
        clause_id: "c_cs_1",
        obligation_type: "service",
        title: "Infrastructure Uptime SLA",
        responsible_party: "CloudScale Systems Inc.",
        key_fact: "Guarantees 99.9% monthly uptime and 15-minute response to critical incidents.",
        amount: null,
        amount_display: "99.9% Uptime",
        timeframe: "Monthly",
        penalty_rule: "Service Credits",
        due_date: "2026-09-30",
        status: "pending",
        page_number: 1,
        source_text: "Provider guarantees a monthly infrastructure SLA availability uptime of 99.9%.",
        single_words: { category: "Service", obligation: "Uptime SLA", amount: "99.9% Uptime", timeframe: "Monthly", party: "CloudScale Systems Inc.", rule: "15-Min Response SLA" },
        fact_summary: { category: "Service", obligation: "Uptime SLA", amount: "99.9% Uptime", timeframe: "Monthly", party: "CloudScale Systems Inc.", rule: "15-Min Response SLA" },
        ml_failure_prediction: { failure_probability: 0.12, failure_percentage: 12, risk_tier: "LOW", recommended_action: "Standard automated SLA monitoring" }
      }
    ],
    compliance_records: [
      {
        id: "inv_cs_1",
        contract_id: "cnt_cloudscale_002",
        invoice_id: "INV-CS-2026-08",
        invoice_date: "2026-08-01",
        due_date: "2026-08-31",
        payment_date: "2026-08-25",
        amount: 1250000,
        overdue_amount: 0,
        days_overdue: 0,
        ageing_bucket: "On Time",
        status: "PAID"
      }
    ],
    risk_score: {
      id: "risk_cs",
      contract_id: "cnt_cloudscale_002",
      total_score: 15.0,
      risk_level: "Low",
      breakdown: [
        { label: "Auto-Renewal Commitment", points: 15.0, evidence: "Automatically renews for 12-month terms unless notice delivered 60 days prior.", page_number: 2, clause_number: "§3.1" }
      ]
    },
    integrity: {
      contract_id: "cnt_cloudscale_002",
      sha256_hash: "b5g902c3d4e5f67890123456789abcdef0123456789abcdef0123456789abd",
      hash_chain: [
        { block: 0, label: "GENESIS_BLOCK", hash: "0000000000000000000000000000000000000000000000000000000000000000" },
        { block: 1, label: "DOC_INGESTION_v1", hash: "b5g902c3d4e5f67890123456789abcdef0123456789abcdef0123456789abd" }
      ],
      verified: true,
      block_height: 1,
      tampered: false,
      timestamp: "2026-08-27T19:33:00Z"
    },
    summary: "PyMuPDF + spaCy Required Term Extractor: IT SLA Infrastructure | 99.9% Uptime | Auto-Renewal"
  }
];
