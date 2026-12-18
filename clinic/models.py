from django.contrib.auth.models import User
from django.db import models
from django.utils import timezone

class Patient(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    name = models.CharField(max_length=100)
    age = models.PositiveIntegerField()
    gender = models.CharField(max_length=10, choices=[(g, g) for g in ("Female","Male","Other")])
    address = models.CharField(max_length=200, blank=True)

class Visit(models.Model):
    patient = models.ForeignKey(Patient, on_delete=models.CASCADE, related_name="visits")
    visit_date = models.DateField(default=timezone.localdate)
    visited_at = models.DateTimeField(default=timezone.now, editable=False)
    symptoms = models.TextField()
    disease = models.CharField(max_length=150)
    follow_up_date = models.DateField(null=True, blank=True)
    class Meta:
        ordering = ["-visited_at", "-id"]

class Medicine(models.Model):
    visit = models.ForeignKey(Visit, on_delete=models.CASCADE, related_name="medicines")
    name = models.CharField("Medicine", max_length=100)
    dosage = models.CharField(max_length=50)
    timing = models.CharField(max_length=50)
    days = models.PositiveIntegerField()
