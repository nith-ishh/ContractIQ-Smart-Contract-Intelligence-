import fitz  # PyMuPDF
import requests
import os

pdf_path = os.path.abspath("ContractIQ_Detailed_IT_Services_Agreement.pdf")

# Generate PyMuPDF sample contract PDF
doc = fitz.open()
page1 = doc.new_page()
p1_text = """MASTER SOFTWARE & IT SERVICES AGREEMENT
This Master Software and IT Services Agreement is entered into as of 1 September 2026 between Northstar Retail Technologies Pvt. Ltd. ("Customer") and CloudBridge Systems Pvt. Ltd. ("Service Provider").

1. Scope of Services
1.1 The Service Provider shall provide cloud application hosting and data backup services.
1.2 The Service Provider shall maintain service availability of at least 99.5% in each calendar month.
1.4 Critical incidents shall receive an initial response within 1 hour.

2. Contract Term and Renewal
2.1 The initial term begins on 1 September 2026 and ends on 31 August 2027.
2.2 The Agreement shall automatically renew for successive 12-month periods.
2.3 Either party may prevent renewal by providing written notice at least 90 calendar days prior.

3. Fees and Payment Obligations
3.1 The Customer shall pay an annual service fee of ₹72,00,000, invoiced monthly in equal installments of ₹6,00,000.
3.2 Each invoice shall be paid within 15 calendar days of receipt.
3.3 Amounts not paid when due shall accrue a late fee of 2% of the outstanding amount for every 7-day period of delay.
3.4 If an invoice remains unpaid for more than 30 days, the Service Provider may suspend non-critical services after giving 5 business days notice.
"""
page1.insert_text((50, 50), p1_text, fontsize=11)
doc.save(pdf_path)
doc.close()

print(f"Generated PDF: {pdf_path}")

url = "http://127.0.0.1:8000/api/contracts/upload"
with open(pdf_path, "rb") as f:
    files = {"file": (os.path.basename(pdf_path), f, "application/pdf")}
    response = requests.post(url, files=files)
    print("Status Code:", response.status_code)
    if response.status_code != 200:
        print("Response Error:", response.text)
    else:
        data = response.json()
        print("Successfully uploaded contract:", data["name"])
        print("Parties:", data["parties"])
        print("Extracted Required Terms count:", len(data["clauses"]))
