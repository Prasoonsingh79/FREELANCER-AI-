from rest_framework import viewsets
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework.parsers import MultiPartParser, FormParser
from .models import Expense
from .serializers import ExpenseSerializer
import google.generativeai as genai
import os
import json
from PIL import Image

class ScanReceiptView(APIView):
    permission_classes = [IsAuthenticated]
    parser_classes = (MultiPartParser, FormParser)

    def post(self, request, *args, **kwargs):
        file_obj = request.FILES.get('receipt')
        if not file_obj:
            return Response({"error": "No receipt image provided."}, status=400)
            
        try:
            api_key = os.getenv("GEMINI_API_KEY")
            if not api_key:
                return Response({"error": "GEMINI_API_KEY is missing."}, status=500)
                
            genai.configure(api_key=api_key)
            model = genai.GenerativeModel('gemini-2.5-flash')
            
            image = Image.open(file_obj)
            
            prompt = """
            Analyze this receipt/bill image and extract the following details into a strict JSON object:
            - "amount": the total amount as a float (e.g. 15.99)
            - "date": the date of the receipt in "YYYY-MM-DD" format. If not found, return an empty string.
            - "category": guess the strict category out of ["Food", "Travel", "Bills", "Entertainment", "Other"].
            - "description": a short 3-5 word description of the purchase or merchant name.
            
            Do not include markdown formatting. Just output the JSON object directly.
            """
            
            response = model.generate_content([prompt, image])
            text_response = response.text.strip()
            
            if text_response.startswith("```json"):
                text_response = text_response[7:-3].strip()
            elif text_response.startswith("```"):
                text_response = text_response[3:-3].strip()
                
            data = json.loads(text_response)
            return Response(data)
            
        except Exception as e:
            print("Gemini Vision Error:", e)
            return Response({"error": "Failed to parse receipt image through AI."}, status=500)

class ExpenseViewSet(viewsets.ModelViewSet):
    serializer_class = ExpenseSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Expense.objects.filter(user=self.request.user).order_by('-date')
