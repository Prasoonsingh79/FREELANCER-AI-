from django.db.models import Sum
from apps.expenses.models import Expense
import datetime
import os
import json
import google.generativeai as genai
def get_monthly_spending(user):
    today = datetime.date.today()
    expenses = Expense.objects.filter(
        user=user, 
        date__year=today.year, 
        date__month=today.month
    )
    total = expenses.aggregate(Sum('amount'))['amount__sum'] or 0
    return total

def get_category_breakdown(user):
    today = datetime.date.today()
    expenses = Expense.objects.filter(
        user=user, 
        date__year=today.year, 
        date__month=today.month
    )
    breakdown = expenses.values('category').annotate(total=Sum('amount')).order_by('-total')
    return list(breakdown)

def mock_market_trends(categories):
    trends = []
    default_cats = categories if categories else {"Food": 0, "Travel": 0, "Bills": 0, "Entertainment": 0, "Other": 0}
    for cat, val in default_cats.items():
        val = float(val) if val else 0.0
        trends.append({
            "category": cat,
            "user_avg": val,
            "market_avg": round(val * 1.2 if val > 0 else 150, 2),
            "inflation_rate": "+2.1%"
        })
    return trends

def generate_market_trends(user):
    breakdown = get_category_breakdown(user)
    categories_data = {item['category']: str(item['total']) for item in breakdown}
    
    if not categories_data:
        categories_data = {"Food": "0", "Travel": "0", "Bills": "0", "Entertainment": "0", "Other": "0"}

    try:
        api_key = os.getenv("GEMINI_API_KEY")
        if not api_key:
            return mock_market_trends(categories_data)
            
        genai.configure(api_key=api_key)
        
        prompt = f"""
        You are a highly analytical financial market AI. Based on the user's spending profile, generate a JSON array of market trend comparative data. 
        User category breakdown: {categories_data}

        For EACH category present, generate a realistic global/regional market average for a modern adult's monthly spending limit based on current economic trends, and an estimated inflation rate for that sector.
        
        Return strictly a JSON array, with no code blocks or markdown, containing objects with these exact keys:
        - "category" (string name)
        - "user_avg" (number, exact value from user data)
        - "market_avg" (number, realistic AI-estimated average)
        - "inflation_rate" (string, e.g., "+3.2%" or "-1.0%")
        """
        
        model = genai.GenerativeModel('gemini-2.5-flash')
        response = model.generate_content(prompt)
        text_response = response.text.strip()
        
        if text_response.startswith("```json"):
            text_response = text_response[7:-3].strip()
        elif text_response.startswith("```"):
            text_response = text_response[3:-3].strip()
            
        trends = json.loads(text_response)
        
        if not isinstance(trends, list) or len(trends) == 0:
            raise ValueError("Invalid format from Gemini")
            
        return trends
        
    except Exception as e:
        print("Gemini Market Trends Error:", e)
        return mock_market_trends(categories_data)

def generate_insights(user):
    total = get_monthly_spending(user)
    breakdown = get_category_breakdown(user)
    
    if total == 0:
        return [{"type": "info", "message": "Welcome! Add some expenses so the AI can analyze your spending habits."}]
        
    try:
        api_key = os.getenv("GEMINI_API_KEY")
        if not api_key:
            return [{"type": "warning", "message": "Gemini API key is not configured. Please set GEMINI_API_KEY in your .env file."}]
            
        genai.configure(api_key=api_key)
        
        # Prepare data for Gemini
        categories_data = {item['category']: str(item['total']) for item in breakdown}
        
        prompt = f"""
        You are a highly intelligent financial advisor AI built for a modern, sleek expense tracking app called NexusFinance AI. 
        Analyze the following monthly spending data for a user and provide exactly 3 creative, short, and highly actionable financial insights or suggestions.
        
        Total spent this month: ${total}
        Breakdown by category: {categories_data}
        
        Rules:
        1. Keep each message concise (1-2 sentences max).
        2. Assign a "type" to each insight: "info", "warning" (if spending too much), or "success" (if doing well).
        3. Do not include markdown formatting like ```json in your response. Just return the raw JSON array.
        
        Example array format:
        [
          {{"type": "warning", "message": "You spent a lot on Food this month. Consider meal prepping to save cash!"}},
          {{"type": "success", "message": "Great job keeping your Entertainment costs low!"}}
        ]
        """
        
        model = genai.GenerativeModel('gemini-2.5-flash')
        response = model.generate_content(prompt)
        text_response = response.text.strip()
        
        # Clean up possible markdown code blocks returned by Gemini
        if text_response.startswith("```json"):
            text_response = text_response[7:-3].strip()
        elif text_response.startswith("```"):
            text_response = text_response[3:-3].strip()
            
        insights = json.loads(text_response)
        
        # Fallback if Gemini didn't return a list properly
        if not isinstance(insights, list) or len(insights) == 0:
            raise ValueError("Invalid format from Gemini")
            
        return insights
        
    except Exception as e:
        print("Gemini API Error:", e)
        # Fallback to mock data if API fails
        return [
            {"type": "warning", "message": "AI Engine link severed. Unable to reach Gemini cognitive services."},
            {"type": "info", "message": "Check your internet connection or verify your GEMINI_API_KEY in the backend .env file."}
        ]
