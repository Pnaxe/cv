from rest_framework import serializers


class ResumeUploadResponseSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    file_name = serializers.CharField()
    cv_url = serializers.CharField(required=False)
    candidate_name = serializers.CharField()
    email = serializers.CharField(allow_blank=True, allow_null=True, required=False)
    skills = serializers.ListField(child=serializers.CharField())
    education = serializers.ListField(child=serializers.CharField())
    experience = serializers.ListField(child=serializers.CharField())
    ats_score = serializers.FloatField()
    suggestions = serializers.ListField(child=serializers.CharField())


class MatchScoreResponseSerializer(serializers.Serializer):
    resume_id = serializers.IntegerField()
    job_id = serializers.IntegerField()
    candidate_name = serializers.CharField()
    job_title = serializers.CharField()
    score = serializers.FloatField()
    matched_skills = serializers.ListField(child=serializers.CharField())
    missing_keywords = serializers.ListField(child=serializers.CharField())
    suggestions = serializers.ListField(child=serializers.CharField())
