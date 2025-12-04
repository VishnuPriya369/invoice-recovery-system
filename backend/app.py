from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Add CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mock data
MOCK_CASES = [
    {
        "id": 1,
        "case_number": "CASE-001",
        "client_name": "ABC Corporation",
        "invoice_number": "INV-2023-001",
        "amount": 1500.00,
        "due_date": "2024-01-15",
        "status": "pending",
        "priority": "medium",
        "created_at": "2023-12-01T10:00:00",
        "assigned_to": "John Doe",
        "notes": "Initial follow-up required"
    },
    {
        "id": 2,
        "case_number": "CASE-002",
        "client_name": "XYZ Ltd",
        "invoice_number": "INV-2023-002",
        "amount": 2500.50,
        "due_date": "2024-01-20",
        "status": "in-progress",
        "priority": "high",
        "created_at": "2023-12-02T14:30:00",
        "assigned_to": "Jane Smith",
        "notes": "Client promised payment"
    },
    {
        "id": 3,
        "case_number": "CASE-003",
        "client_name": "Tech Solutions Inc",
        "invoice_number": "INV-2023-003",
        "amount": 5000.00,
        "due_date": "2023-12-30",
        "status": "overdue",
        "priority": "high",
        "created_at": "2023-11-15T09:15:00",
        "assigned_to": "Mike Johnson",
        "notes": "Legal action being considered"
    }
]

MOCK_CLIENTS = [
    {
        "id": 1,
        "name": "ABC Corporation",
        "email": "contact@abccorp.com",
        "phone": "+1-555-0101",
        "address": "123 Business St, New York"
    },
    {
        "id": 2,
        "name": "XYZ Ltd",
        "email": "info@xyzltd.com",
        "phone": "+1-555-0102",
        "address": "456 Commerce Ave, Chicago"
    }
]

MOCK_INVOICES = [
    {
        "id": 1,
        "invoice_number": "INV-2023-001",
        "customer_name": "ABC Corporation",
        "amount": 1500.00,
        "due_date": "2024-01-15",
        "status": "unpaid"
    },
    {
        "id": 2,
        "invoice_number": "INV-2023-002",
        "customer_name": "XYZ Ltd",
        "amount": 2500.50,
        "due_date": "2024-01-20",
        "status": "unpaid"
    }
]

# Root endpoint
@app.get("/")
def root():
    return {"message": "Invoice Recovery API is running!"}

# Health check
@app.get("/health")
def health():
    return {"status": "healthy"}

# Get all cases
@app.get("/cases/")
def get_cases():
    return MOCK_CASES

# Get single case by ID
@app.get("/cases/{case_id}")
def get_case(case_id: int):
    for case in MOCK_CASES:
        if case["id"] == case_id:
            return case
    raise HTTPException(status_code=404, detail="Case not found")

# Create new case
@app.post("/cases/")
def create_case(case_data: dict):
    new_id = max([c["id"] for c in MOCK_CASES]) + 1
    new_case = {
        "id": new_id,
        **case_data,
        "created_at": "2023-12-04T10:00:00"
    }
    MOCK_CASES.append(new_case)
    return new_case

# Update case
@app.put("/cases/{case_id}")
def update_case(case_id: int, case_data: dict):
    for i, case in enumerate(MOCK_CASES):
        if case["id"] == case_id:
            MOCK_CASES[i] = {**case, **case_data, "id": case_id}
            return MOCK_CASES[i]
    raise HTTPException(status_code=404, detail="Case not found")

# Delete case
@app.delete("/cases/{case_id}")
def delete_case(case_id: int):
    global MOCK_CASES
    for i, case in enumerate(MOCK_CASES):
        if case["id"] == case_id:
            deleted_case = MOCK_CASES.pop(i)
            return {"message": "Case deleted", "case": deleted_case}
    raise HTTPException(status_code=404, detail="Case not found")

# Get all clients
@app.get("/clients/")
def get_clients():
    return MOCK_CLIENTS

# Create new client
@app.post("/clients/")
def create_client(client_data: dict):
    new_id = max([c["id"] for c in MOCK_CLIENTS]) + 1 if MOCK_CLIENTS else 1
    new_client = {
        "id": new_id,
        **client_data
    }
    MOCK_CLIENTS.append(new_client)
    return new_client

# Get all invoices
@app.get("/invoices/")
def get_invoices():
    return MOCK_INVOICES

# Create new invoice
@app.post("/invoices/")
def create_invoice(invoice_data: dict):
    new_id = max([i["id"] for i in MOCK_INVOICES]) + 1 if MOCK_INVOICES else 1
    new_invoice = {
        "id": new_id,
        **invoice_data
    }
    MOCK_INVOICES.append(new_invoice)
    return new_invoice

# Search cases
@app.get("/cases/search/")
def search_cases(q: str = ""):
    if not q:
        return MOCK_CASES
    
    results = []
    search_lower = q.lower()
    for case in MOCK_CASES:
        if (search_lower in case["case_number"].lower() or
            search_lower in case["client_name"].lower() or
            search_lower in case["invoice_number"].lower() or
            search_lower in case["status"].lower()):
            results.append(case)
    return results

# Analytics
@app.get("/analytics/stats/")
def get_stats():
    return {
        "total_cases": len(MOCK_CASES),
        "pending_cases": len([c for c in MOCK_CASES if c["status"] == "pending"]),
        "resolved_cases": len([c for c in MOCK_CASES if c["status"] == "resolved"]),
        "overdue_cases": len([c for c in MOCK_CASES if c["status"] == "overdue"]),
        "total_amount": sum([c["amount"] for c in MOCK_CASES]),
        "recovery_rate": "65%"
    }