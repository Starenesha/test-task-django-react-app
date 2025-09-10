# qa/tasks.py
from celery import shared_task
from random import randint
from django.utils import timezone

from .models import Question, Choice


@shared_task
def create_random_question():
    question = Question.objects.create(
        question_text=f"Random Question {timezone.now()}"
    )

    for i in range(randint(2, 5)):
        Choice.objects.create(
            question=question, choice_text=f"Choice {i + 1} for {question.id}"
        )
    return f"Created Question {question.id} with choices"
