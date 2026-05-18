from rest_framework import serializers


class JobCreateSerializer(serializers.Serializer):
    title = serializers.CharField(min_length=2, max_length=150)
    company = serializers.CharField(min_length=2, max_length=150)
    description = serializers.CharField(min_length=10)


class JobResponseSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    title = serializers.CharField()
    company = serializers.CharField()
    description = serializers.CharField()
    required_skills = serializers.ListField(child=serializers.CharField())
