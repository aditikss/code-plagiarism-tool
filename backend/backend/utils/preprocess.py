import re

def preprocess_code(code: str) -> str:
    # remove single-line comments
    code = re.sub(r"#.*", "", code)

    # remove multi-line comments
    code = re.sub(r"'''[\s\S]*?'''", "", code)
    code = re.sub(r'"""[\s\S]*?"""', "", code)

    # remove extra spaces
    code = re.sub(r"\s+", " ", code)

    return code.strip()