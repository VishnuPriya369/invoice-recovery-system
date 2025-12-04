# from fastapi import FastAPI
# import uvicorn

# app = FastAPI()

# @app.on_event("startup")
# async def startup_event():
#     print("✅ Application is starting up...")
#     print("✅ Routes registered:")
#     for route in app.routes:
#         print(f"  - {route.path}")

# @app.get('/')
# def home():
#     return {'message': 'Test app working!'}

# @app.get('/health')
# def health():
#     return {'status': 'healthy'}

# # For direct running
# if __name__ == "__main__":
#     uvicorn.run(app, host="0.0.0.0", port=8000)
from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def home():
    return {"message": "Backend is running successfully!"}
