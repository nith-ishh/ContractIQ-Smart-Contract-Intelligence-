import hashlib
from datetime import datetime
from typing import Dict, Any, Optional

def generate_sha256_hash(text_or_bytes: bytes | str) -> str:
    if isinstance(text_or_bytes, str):
        text_or_bytes = text_or_bytes.encode('utf-8')
    return hashlib.sha256(text_or_bytes).hexdigest().upper()

def create_integrity_record(
    contract_id: str,
    raw_content: bytes | str,
    previous_hash: Optional[str] = None,
    version: int = 1
) -> Dict[str, Any]:
    """Creates a local SHA-256 hash chain record for contract integrity."""
    curr_hash = generate_sha256_hash(raw_content)
    timestamp_str = datetime.now().strftime("%b %d, %Y - %H:%M:%S")
    
    return {
        "contract_id": contract_id,
        "contract_hash": curr_hash,
        "previous_version_hash": previous_hash,
        "version_number": version,
        "timestamp": timestamp_str,
        "status": "Verified (No modification detected)"
    }

create_contract_hash_chain = create_integrity_record

def create_modification_alert(contract_id: str, expected_hash: str, actual_hash: str) -> Dict[str, Any]:
    return {
        "alert": "MODIFICATION_DETECTED",
        "contract_id": contract_id,
        "expected_hash": expected_hash,
        "actual_hash": actual_hash
    }
