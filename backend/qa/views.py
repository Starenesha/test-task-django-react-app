from rest_framework import viewsets, status
from rest_framework.views import APIView
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from qa.models import Question, Choice
from qa.serializers import QuestionSerializer, ChoiceSerializer


class QuestionViewSet(viewsets.ModelViewSet):
    queryset = Question.objects.all().order_by("-pub_date")
    serializer_class = QuestionSerializer


class ChoiceVoteView(APIView):
    def post(self, request, pk):
        choice = get_object_or_404(Choice, pk=pk)
        choice.votes += 1
        choice.save()
        return Response(
            {"message": "Vote counted!", "choice": ChoiceSerializer(choice).data},
            status=status.HTTP_200_OK,
        )
