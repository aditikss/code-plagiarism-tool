from fastapi import FastAPI
from routes.compare_routes import router as compare_router
from routes.upload_routes import router as upload_router

app = FastAPI()

# include routes
app.include_router(compare_router)
app.include_router(upload_router)

@app.get("/")
def home():
    return {"message": "Code Plagiarism API running"}