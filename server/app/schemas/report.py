from rest_framework import serializers


class ReportsResponseSerializer(serializers.Serializer):
    total_resumes = serializers.IntegerField()
    total_jobs = serializers.IntegerField()
    average_ats_score = serializers.FloatField()
    top_skills = serializers.ListField(child=serializers.CharField())


class CandidateRecommendationSerializer(serializers.Serializer):
    resume_id = serializers.IntegerField()
    candidate_name = serializers.CharField()
    email = serializers.CharField(allow_blank=True, allow_null=True, required=False)
    ats_score = serializers.FloatField()
    match_score = serializers.FloatField()
    recommendation_score = serializers.FloatField()
    matched_skills = serializers.ListField(child=serializers.CharField())
    missing_keywords = serializers.ListField(child=serializers.CharField())


class JobRecommendationSerializer(serializers.Serializer):
    job_id = serializers.IntegerField()
    job_title = serializers.CharField()
    company = serializers.CharField()
    best_candidate = CandidateRecommendationSerializer(allow_null=True)
    candidates = CandidateRecommendationSerializer(many=True)
