from rest_framework.routers import DefaultRouter
from django.urls import path
from .views import QuestionViewSet, ChoiceVoteView

router = DefaultRouter()
router.register(r"questions", QuestionViewSet, basename="question")

urlpatterns = router.urls + [
    path("choices/<int:pk>/vote/", ChoiceVoteView.as_view(), name="choice-vote"),
]
