import numpy as np
from sentence_transformers import SentenceTransformer, util
import torch

class SchemeMatcher:
    def __init__(self):
        self.model = SentenceTransformer('all-MiniLM-L6-v2')
        self.similarity_threshold = 0.3
    
    def preprocess_text(self, text: str) -> str:
        return text.lower().strip()
    
    def find_relevant_schemes(self, user_query: str, schemes: list, top_k: int = 5) -> list:
        processed_query = self.preprocess_text(user_query)
        
        scheme_texts = []
        for scheme in schemes:
            scheme_text = f"{scheme['name']} {scheme['description']} {scheme['category']} {scheme['benefits']} {scheme['eligibility']}"
            scheme_texts.append(self.preprocess_text(scheme_text))
        
        query_embedding = self.model.encode(processed_query, convert_to_tensor=True)
        scheme_embeddings = self.model.encode(scheme_texts, convert_to_tensor=True)
        
        cos_scores = util.cos_sim(query_embedding, scheme_embeddings)[0]
        
        relevant_schemes = []
        for idx, score in enumerate(cos_scores):
            if score > self.similarity_threshold:
                scheme_copy = schemes[idx].copy()
                scheme_copy['similarity_score'] = float(score)
                relevant_schemes.append(scheme_copy)
        
        relevant_schemes.sort(key=lambda x: x['similarity_score'], reverse=True)
        return relevant_schemes[:top_k]
    
    def extract_categories(self, user_query: str) -> list:
        categories = ['agriculture', 'healthcare', 'education', 'housing', 'employment', 'entrepreneurship']
        found_categories = []
        user_query_lower = user_query.lower()
        for category in categories:
            if category in user_query_lower:
                found_categories.append(category)
        return found_categories
