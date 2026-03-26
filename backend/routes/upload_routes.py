from fastapi import APIRouter, UploadFile, File
from typing import List

router = APIRouter()

@router.post("/upload-files")
async def upload_files(files: List[UploadFile] = File(...)):
    file_names = []

    for file in files:
        file_names.append(file.filename)

    return {
        "message": "Files uploaded successfully",
        "files": file_names
    }