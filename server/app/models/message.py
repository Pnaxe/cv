from django.db import models


class Message(models.Model):
    sender = models.ForeignKey('User', on_delete=models.CASCADE, related_name='sent_messages')
    recipient_email = models.EmailField()
    recipient_name = models.CharField(max_length=150)
    subject = models.CharField(max_length=200)
    body = models.TextField()
    related_resume = models.ForeignKey('Resume', on_delete=models.CASCADE, null=True, blank=True)
    related_job = models.ForeignKey('Job', on_delete=models.CASCADE, null=True, blank=True)
    sent_at = models.DateTimeField(auto_now_add=True)
    is_read = models.BooleanField(default=False)

    def __str__(self) -> str:
        return f"Message to {self.recipient_name}: {self.subject}"