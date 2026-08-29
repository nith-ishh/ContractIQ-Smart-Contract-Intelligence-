from datetime import datetime
from typing import List, Dict, Any

BUCKET_RANGES = [
    (0, 10, "0–10 days"),
    (11, 20, "10–20 days"),
    (21, 30, "20–30 days"),
    (31, 40, "30–40 days"),
    (41, 50, "40–50 days"),
    (51, 60, "50–60 days"),
    (61, 70, "60–70 days"),
    (71, 80, "70–80 days"),
    (81, 90, "80–90 days"),
    (91, 9999, "90+ days")
]

def assign_ageing_bucket(days_overdue: int) -> str:
    if days_overdue <= 0:
        return "Not Overdue"
    for low, high, label in BUCKET_RANGES:
        if low <= days_overdue <= high:
            return label
    return "90+ days"

def process_compliance_records(records: List[Dict[str, Any]], reference_date: str = "2026-08-27") -> Dict[str, Any]:
    """
    Computes days overdue, aging bucket assignments, compliance adherence %,
    and summarizes total exposure across aging buckets.
    """
    ref_dt = datetime.strptime(reference_date, "%Y-%m-%d")
    processed_records = []
    
    total_invoices = len(records)
    breached_count = 0
    total_overdue_amount = 0.0
    bucket_counts = {b[2]: 0 for b in BUCKET_RANGES}
    bucket_amounts = {b[2]: 0.0 for b in BUCKET_RANGES}
    
    for r in records:
        due_dt = datetime.strptime(r["due_date"], "%Y-%m-%d")
        pay_dt = datetime.strptime(r["payment_date"], "%Y-%m-%d") if r.get("payment_date") else None
        
        if pay_dt:
            days_over = (pay_dt - due_dt).days
            status = "fulfilled" if days_over <= 0 else "breached"
        else:
            days_over = (ref_dt - due_dt).days
            status = "pending" if days_over <= 0 else "breached"
            
        days_overdue = max(0, days_over)
        bucket = assign_ageing_bucket(days_overdue) if (status == "breached" or not pay_dt) else "Not Overdue"
        
        if days_overdue > 0 and not pay_dt:
            breached_count += 1
            total_overdue_amount += r["amount"]
            if bucket in bucket_counts:
                bucket_counts[bucket] += 1
                bucket_amounts[bucket] += r["amount"]
                
        rec_copy = dict(r)
        rec_copy["days_overdue"] = days_overdue
        rec_copy["ageing_bucket"] = bucket
        rec_copy["status"] = status
        processed_records.append(rec_copy)
        
    adherence_pct = round(((total_invoices - breached_count) / total_invoices * 100), 1) if total_invoices > 0 else 100.0

    return {
        "records": processed_records,
        "summary": {
            "total_invoices": total_invoices,
            "breached_count": breached_count,
            "adherence_percentage": adherence_pct,
            "total_overdue_exposure": total_overdue_amount,
            "count_in_90plus_bucket": bucket_counts.get("90+ days", 0),
            "amount_in_90plus_bucket": bucket_amounts.get("90+ days", 0.0),
            "bucket_breakdown": [
                {
                    "bucket": b[2],
                    "count": bucket_counts[b[2]],
                    "total_amount": bucket_amounts[b[2]]
                }
                for b in BUCKET_RANGES
            ]
        }
    }
