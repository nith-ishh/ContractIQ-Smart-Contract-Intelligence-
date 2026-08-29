import re
import uuid
from typing import List, Dict, Any

def compute_risk_score(clauses: List[Dict[str, Any]], contract_id: str = "cnt_default") -> Dict[str, Any]:
    """
    Evaluates contract clauses against the deterministic risk rubric.
    Returns breakdown with exact page numbers and evidence quotes.
    """
    factors = []
    raw_points = 0.0

    has_high_penalty = False
    has_no_grace = False
    has_auto_renewal = False
    has_uncapped_liability = False
    has_onesided_termination = False
    has_short_notice = False

    for c in clauses:
        txt = c["clause_text"]
        txt_lower = txt.lower()
        page = c["page_number"]
        c_num = c.get("clause_number", "")

        # 1. High penalty clause (+25)
        if not has_high_penalty and (re.search(r"(\d+)%\s+penalty", txt_lower) or "liquidated damages" in txt_lower or "2%" in txt_lower or "penalty" in txt_lower):
            has_high_penalty = True
            points = 25.0
            raw_points += points
            c["risk_points"] = points
            c["risk_reason"] = "High penalty / Liquidated damages clause"
            factors.append({
                "label": "High Penalty / Liquidated Damages",
                "points": points,
                "evidence": txt,
                "page_number": page,
                "clause_number": c_num
            })

        # 2. No grace period (+15)
        if not has_no_grace and ("no grace period" in txt_lower or "immediate default" in txt_lower or "without grace" in txt_lower):
            has_no_grace = True
            points = 15.0
            raw_points += points
            c["risk_points"] = max(c.get("risk_points", 0), points)
            c["risk_reason"] = "Immediate enforcement with no grace period"
            factors.append({
                "label": "No Grace Period Enforcement",
                "points": points,
                "evidence": txt,
                "page_number": page,
                "clause_number": c_num
            })

        # 3. Auto-renewal (+15)
        if not has_auto_renewal and ("auto-renew" in txt_lower or "automatically renew" in txt_lower or "automatic extension" in txt_lower or "renewal" in txt_lower):
            has_auto_renewal = True
            points = 15.0
            raw_points += points
            c["risk_points"] = max(c.get("risk_points", 0), points)
            c["risk_reason"] = "Automatic renewal commitment"
            factors.append({
                "label": "Auto-Renewal Commitment",
                "points": points,
                "evidence": txt,
                "page_number": page,
                "clause_number": c_num
            })

        # 4. Uncapped liability (+25)
        if not has_uncapped_liability and ("uncapped liability" in txt_lower or "no limitation of liability" in txt_lower or "uncapped" in txt_lower):
            has_uncapped_liability = True
            points = 25.0
            raw_points += points
            c["risk_points"] = max(c.get("risk_points", 0), points)
            c["risk_reason"] = "Uncapped liability exposure"
            factors.append({
                "label": "Uncapped Liability Clause",
                "points": points,
                "evidence": txt,
                "page_number": page,
                "clause_number": c_num
            })

        # 5. One-sided termination (+20)
        if not has_onesided_termination and ("sole discretion" in txt_lower or "unilateral right to terminate" in txt_lower or "suspension" in txt_lower):
            has_onesided_termination = True
            points = 20.0
            raw_points += points
            c["risk_points"] = max(c.get("risk_points", 0), points)
            c["risk_reason"] = "Unilateral / One-sided termination right"
            factors.append({
                "label": "One-Sided Termination Right",
                "points": points,
                "evidence": txt,
                "page_number": page,
                "clause_number": c_num
            })

        # 6. Short notice period (<15d) (+10)
        notice_match = re.search(r"(\d+)\s+days?\s+notice", txt_lower)
        if not has_short_notice and notice_match:
            try:
                days = int(notice_match.group(1))
                if days < 15:
                    has_short_notice = True
                    points = 10.0
                    raw_points += points
                    c["risk_points"] = max(c.get("risk_points", 0), points)
                    c["risk_reason"] = f"Short notice period ({days} days < 15 days)"
                    factors.append({
                        "label": f"Short Notice Period ({days} Days)",
                        "points": points,
                        "evidence": txt,
                        "page_number": page,
                        "clause_number": c_num
                    })
            except ValueError:
                pass

    total_score = min(100.0, round(raw_points, 1))

    if total_score >= 70:
        level = "Critical"
    elif total_score >= 45:
        level = "High"
    elif total_score >= 20:
        level = "Medium"
    else:
        level = "Low"

    return {
        "id": f"risk_{uuid.uuid4().hex[:8]}",
        "contract_id": contract_id,
        "total_score": total_score,
        "risk_level": level,
        "breakdown": factors
    }

calculate_contract_risk = compute_risk_score
