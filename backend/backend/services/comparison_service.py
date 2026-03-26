from collections import Counter
import math


def _tokenize(text):
    return text.split()


def _fallback_similarity(code_list):
    vectors = []
    for text in code_list:
        tokens = _tokenize(text)
        vectors.append(Counter(tokens))

    size = len(vectors)
    matrix = [[0.0 for _ in range(size)] for _ in range(size)]

    for i in range(size):
        for j in range(size):
            if i == j:
                matrix[i][j] = 1.0
                continue

            a = vectors[i]
            b = vectors[j]
            common = set(a.keys()) | set(b.keys())
            dot = sum(a[k] * b[k] for k in common)
            norm_a = math.sqrt(sum(v * v for v in a.values()))
            norm_b = math.sqrt(sum(v * v for v in b.values()))

            if norm_a == 0 or norm_b == 0:
                matrix[i][j] = 0.0
            else:
                matrix[i][j] = dot / (norm_a * norm_b)

    return matrix


def _build_similarity_matrix(code_list):
    try:
        from sklearn.feature_extraction.text import TfidfVectorizer
        from sklearn.metrics.pairwise import cosine_similarity

        vectorizer = TfidfVectorizer()
        vectors = vectorizer.fit_transform(code_list)
        return cosine_similarity(vectors).tolist()
    except Exception:
        return _fallback_similarity(code_list)

def compare_files(code_list, file_names):
    similarity_matrix = _build_similarity_matrix(code_list)

    results = []

    for i in range(len(file_names)):
        for j in range(i + 1, len(file_names)):
            similarity = round(similarity_matrix[i][j] * 100, 2)

            results.append({
                "file1": file_names[i],
                "file2": file_names[j],
                "similarity": f"{similarity}%"
            })

    return results