from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework import status
from .serializers import HealthCardSerializer

class HealthCardCreateView(APIView):
    parser_classes = [MultiPartParser, FormParser]  # handle files and regular form fields

    def post(self, request, *args, **kwargs):
        serializer = HealthCardSerializer(data=request.data)
        if serializer.is_valid():
            obj = serializer.save()
            return Response({
                "message": "Form submitted successfully",
                "id": obj.id
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
