from fastapi import APIRouter, UploadFile, File

router = APIRouter()

@router.post("/compare")
async def compare(files: list[UploadFile] = File(...)):
    contents = []
    file_names = []

    for file in files:
        content = await file.read()
        text = content.decode("utf-8")

        contents.append(text)
        file_names.append(file.filename)

    from services.comparison_service import compare_files
    result = compare_files(contents, file_names)

    return {"results": result}