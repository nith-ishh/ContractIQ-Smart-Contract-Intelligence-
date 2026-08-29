import numpy as np
from sklearn.ensemble import RandomForestClassifier
from typing import List, Dict, Any

class ObligationFailurePredictor:
    """
    ML Failure Prediction Engine (Per Obligation).
    Trains a scikit-learn model on feature vectors:
    [days_to_deadline, past_delays, overdue_amount, penalty_rate, contract_risk_score, breach_history_count, obligation_type_code]
    Outputs: Probability of Obligation Failure (0.0 to 1.0) & Risk Level.
    """
    def __init__(self):
        self.model = RandomForestClassifier(n_estimators=50, random_state=42)
        self._train_baseline_model()

    def _train_baseline_model(self):
        X_train = np.array([
            [30, 0, 0, 0, 15, 0, 1],       # Low risk payment
            [5, 2, 50000, 2, 45, 1, 1],     # Medium risk payment
            [2, 7, 200000, 5, 80, 3, 1],    # Critical risk payment
            [40, 0, 0, 0, 10, 0, 0],       # Low risk service
            [3, 5, 0, 3, 65, 2, 2],        # High risk delivery
            [1, 10, 300000, 10, 85, 4, 1],  # Critical failure payment
            [60, 0, 0, 0, 20, 0, 0],       # Low risk service
            [10, 3, 100000, 4, 55, 1, 2],    # High risk delivery
            [0, 14, 500000, 12, 95, 5, 1],   # Failure imminent
        ])
        y_train = np.array([0, 0, 1, 0, 1, 1, 0, 1, 1])
        self.model.fit(X_train, y_train)

    def predict_obligation_failure(self, obligation: Dict[str, Any], contract_risk_score: float, overdue_amount: float = 0.0, days_to_deadline: int = 15) -> Dict[str, Any]:
        obl_type_map = {"service": 0, "payment": 1, "delivery": 2, "notice": 3}
        type_code = obl_type_map.get(obligation.get("obligation_type", "payment").lower(), 1)
        
        breach_hist = 1 if obligation.get("status") == "breached" else 0
        past_delays = 7 if breach_hist > 0 else 0
        penalty_rate = 5.0 if contract_risk_score > 50 else 1.0

        feats = np.array([[
            float(days_to_deadline),
            float(past_delays),
            float(overdue_amount),
            float(penalty_rate),
            float(contract_risk_score),
            float(breach_hist),
            float(type_code)
        ]])

        probs = self.model.predict_proba(feats)[0]
        failure_prob = round(float(probs[1] if len(probs) > 1 else probs[0]), 2)
        failure_pct = round(failure_prob * 100, 1)

        if failure_pct >= 70:
            tier = "Critical Failure Risk"
            recommendation = "Immediate executive escalation & milestone review required."
        elif failure_pct >= 40:
            tier = "Elevated Risk"
            recommendation = "Issue formal notice to counterparty & verify fulfillment logs."
        else:
            tier = "Low Failure Risk"
            recommendation = "Monitored under standard compliance cycle."

        return {
            "obligation_id": obligation.get("id"),
            "failure_probability": failure_prob,
            "failure_percentage": failure_pct,
            "risk_tier": tier,
            "recommended_action": recommendation,
            "input_features": {
                "days_to_deadline": days_to_deadline,
                "past_delays": past_delays,
                "overdue_amount": overdue_amount,
                "penalty_rate": penalty_rate,
                "contract_risk_score": contract_risk_score
            }
        }

    def predict_portfolio_risk(self, obligations: List[Dict[str, Any]], contract_risk_score: float) -> List[Dict[str, Any]]:
        """Batch predicts failure risk for list of obligations."""
        results = []
        for obl in obligations:
            res = self.predict_obligation_failure(obl, contract_risk_score)
            results.append(res)
        return results

ml_predictor = ObligationFailurePredictor()
