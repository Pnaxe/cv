from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response

from app.models import Message, Resume, Job, User


@api_view(["POST"])
def send_message(request):
    data = request.data
    sender_id = data.get('sender_id')
    recipient_email = data.get('recipient_email')
    recipient_name = data.get('recipient_name')
    subject = data.get('subject')
    body = data.get('body')
    resume_id = data.get('resume_id')
    job_id = data.get('job_id')

    if not all([sender_id, recipient_email, recipient_name, subject, body]):
        return Response({"detail": "Missing required fields"}, status=status.HTTP_400_BAD_REQUEST)

    try:
        sender = User.objects.get(id=sender_id)
    except User.DoesNotExist:
        return Response({"detail": "Sender not found"}, status=status.HTTP_404_NOT_FOUND)

    resume = None
    if resume_id:
        try:
            resume = Resume.objects.get(id=resume_id)
        except Resume.DoesNotExist:
            return Response({"detail": "Resume not found"}, status=status.HTTP_404_NOT_FOUND)

    job = None
    if job_id:
        try:
            job = Job.objects.get(id=job_id)
        except Job.DoesNotExist:
            return Response({"detail": "Job not found"}, status=status.HTTP_404_NOT_FOUND)

    message = Message.objects.create(
        sender=sender,
        recipient_email=recipient_email,
        recipient_name=recipient_name,
        subject=subject,
        body=body,
        related_resume=resume,
        related_job=job
    )

    return Response({
        "id": message.id,
        "subject": message.subject,
        "recipient_name": message.recipient_name,
        "sent_at": message.sent_at
    }, status=status.HTTP_201_CREATED)


@api_view(["GET"])
def list_messages(request):
    user_id = request.query_params.get('user_id')
    if not user_id:
        return Response({"detail": "user_id parameter required"}, status=status.HTTP_400_BAD_REQUEST)

    messages = Message.objects.filter(sender_id=user_id).order_by('-sent_at')
    data = []
    for msg in messages:
        data.append({
            'id': msg.id,
            'recipient_name': msg.recipient_name,
            'recipient_email': msg.recipient_email,
            'subject': msg.subject,
            'body': msg.body[:100] + '...' if len(msg.body) > 100 else msg.body,
            'sent_at': msg.sent_at,
            'related_resume_id': msg.related_resume.id if msg.related_resume else None,
            'related_job_id': msg.related_job.id if msg.related_job else None,
        })
    return Response(data)