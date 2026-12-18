from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password
from django.db import transaction
from rest_framework import serializers
from .models import Patient, Visit, Medicine

class MedicineSerializer(serializers.ModelSerializer):
    class Meta:
        model = Medicine
        fields = ["name","dosage","timing","days"]

class VisitSerializer(serializers.ModelSerializer):
    medicines = MedicineSerializer(many=True)
    class Meta:
        model = Visit
        fields = ["id","visit_date","visited_at","symptoms","disease","follow_up_date","medicines"]
        read_only_fields = ["visit_date","visited_at"]  # set automatically by the server

    @transaction.atomic
    def create(self, data):
        medicines = data.pop("medicines")
        visit = Visit.objects.create(**data)
        for m in medicines:
            Medicine.objects.create(visit=visit, **m)
        return visit

    @transaction.atomic
    def update(self, visit, data):
        medicines = data.pop("medicines")
        visit = super().update(visit, data)
        visit.medicines.all().delete()
        for m in medicines:
            Medicine.objects.create(visit=visit, **m)
        return visit

class PatientSerializer(serializers.ModelSerializer):
    mobile = serializers.RegexField(r"^\d{10}$", write_only=True, required=False)
    password = serializers.CharField(write_only=True, required=False, validators=[validate_password])
    class Meta:
        model = Patient
        fields = ["id","name","age","gender","address","mobile","password"]

    def validate(self, data):
        if not self.instance:
            if not data.get("mobile") or not data.get("password"):
                raise serializers.ValidationError("Mobile and password are required.")
            if User.objects.filter(username=data["mobile"]).exists():
                raise serializers.ValidationError("This mobile number is already registered.")
        return data

    @transaction.atomic
    def create(self, data):
        user = User.objects.create_user(data.pop("mobile"), password=data.pop("password"))
        return Patient.objects.create(user=user, **data)

    def update(self, patient, data):
        data.pop("mobile", None)
        data.pop("password", None)
        return super().update(patient, data)

    def to_representation(self, patient):
        return {**super().to_representation(patient), "mobile": patient.user.username}