import os
import fitz  # PyMuPDF
import requests

pdf_path = os.path.abspath("ContractIQ_Compliance_Aging_Contract.pdf")

doc = fitz.open()
page = doc.new_page()

text = """MASTER ENTERPRISE IT SERVICES AGREEMENT & INVOICE SCHEDULE
Contract Reference: AGREEMENT-COMPLIANCE-2026-101

PARTIES:
1. Apex Enterprise Solutions Pvt. Ltd. ("Service Provider")
2. Horizon Financial Infrastructure Ltd. ("Customer")

ARTICLE 1: SERVICES & PAYMENT OBLIGATIONS
Service Provider agrees to provide enterprise IT hardware, maintenance, and cloud infrastructure support.
Customer agrees to pay monthly service fees within 15 days of invoice generation.

ARTICLE 2: UNPAID INVOICE AGING SCHEDULE & COMPLIANCE RECORDS
INV-2026-101 | 01-May-2026 | 15-May-2026 | Unpaid | Rs. 1,50,000 | Rs. 1,50,000
INV-2026-102 | 01-Jun-2026 | 15-Jun-2026 | Unpaid | Rs. 2,50,000 | Rs. 2,50,000
INV-2026-103 | 01-Jul-2026 | 15-Jul-2026 | Unpaid | Rs. 3,20,000 | Rs. 3,20,000
INV-2026-104 | 01-Aug-2026 | 15-Aug-2026 | Unpaid | Rs. 1,80,000 | Rs. 1,80,000
INV-2026-105 | 01-Sep-2026 | 15-Sep-2026 | Unpaid | Rs. 4,20,000 | Rs. 4,20,000
INV-2026-106 | 01-Oct-2026 | 15-Oct-2026 | Unpaid | Rs. 2,10,000 | Rs. 2,10,000
INV-2026-107 | 01-Nov-2026 | 15-Nov-2026 | Unpaid | Rs. 5,00,000 | Rs. 5,00,000
INV-2026-108 | 01-Dec-2026 | 10-Dec-2026 | Unpaid | Rs. 3,50,000 | Rs. 3,50,000
INV-2026-109 | 01-Dec-2026 | 20-Dec-2026 | Unpaid | Rs. 2,90,000 | Rs. 2,90,000
INV-2026-110 | 15-Dec-2026 | 28-Dec-2026 | Unpaid | Rs. 1,20,000 | Rs. 1,20,000

ARTICLE 3: REMEDIES & DEFAULT
Unpaid invoices past 30 days accrue late interest fees. Service Provider may suspend non-critical SLAs for overdue accounts exceeding 60 days.
"""

page.insert_text((40, 40), text, fontsize=10)
doc.save(pdf_path)
doc.close()

print(f"Generated PDF: {pdf_path}")

url = "http://127.0.0.1:8000/api/contracts/upload"
with open(pdf_path, "rb") as f:
    files = {"file": (os.path.basename(pdf_path), f, "application/pdf")}
    res = requests.post(url, files=files)
    print("Upload Status Code:", res.status_code)
    if res.status_code == 200:
        data = res.json()
        print("Contract ID:", data["id"])
        print("Extracted Compliance Records:", len(data.get("compliance_records", [])))

comp_res = requests.get("http://127.0.0.1:8000/api/compliance")
print("Compliance API Status Code:", comp_res.status_code)
summary = comp_res.json().get("summary", {})
print("Total Invoices:", summary.get("total_invoices"))
print("Total Overdue Exposure:", summary.get("total_overdue_exposure"))
print("90+ Days Bucket Count:", summary.get("count_in_90plus_bucket"))

print("\n--- Aging Bucket Breakdown ---")
for b in summary.get("bucket_breakdown", []):
    print(f"Bucket '{b['bucket']}': Count={b['count']}, Amount=Rs. {b['total_amount']:,.2f}")
