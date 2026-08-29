import os
from parser import parse_contract_document
from nlp_engine import extract_clauses_and_obligations, extract_parties_and_type, generate_contract_summary
from risk_engine import calculate_contract_risk
from integrity_engine import create_contract_hash_chain
from ml_engine import ObligationFailurePredictor
from digital_twin import DigitalTwinEngine

try:
    pdf_path = "ContractIQ_Detailed_IT_Services_Agreement.pdf"
    print("1. Parsing PDF...")
    parsed_doc = parse_contract_document(pdf_path)
    print("Parsed pages:", len(parsed_doc["pages"]))

    print("2. Extracting parties...")
    parties, contract_type = extract_parties_and_type(parsed_doc["raw_text"], pdf_path)
    print("Parties:", parties)

    print("3. Extracting terms...")
    clauses, obligations = extract_clauses_and_obligations(parsed_doc, "cnt_test")
    print("Clauses count:", len(clauses))

    print("4. Calculating risk...")
    risk_result = calculate_contract_risk(clauses, "cnt_test")
    print("Risk score:", risk_result["total_score"])

    print("5. Predicting ML risk...")
    ml_predictor = ObligationFailurePredictor()
    ml_predictions = ml_predictor.predict_portfolio_risk(obligations, risk_result["total_score"])
    print("ML predictions count:", len(ml_predictions))

    print("6. Creating integrity chain...")
    integrity_record = create_contract_hash_chain("cnt_test", parsed_doc["raw_text"], version=1)
    print("Integrity hash:", integrity_record["contract_hash"])

    print("ALL STEPS PASSED SUCCESSFULLY!")

except Exception as e:
    import traceback
    print("ERROR CAUGHT:")
    traceback.print_exc()
