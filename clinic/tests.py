from django.contrib.auth.models import User
from rest_framework.test import APITestCase
from .models import Patient

class AccessTests(APITestCase):
    def setUp(self):
        self.a, self.b = [Patient.objects.create(user=User.objects.create_user(m), name=m, age=30, gender="Male") for m in ("9000000001","9000000002")]
        self.visit = {"visit_date":"2026-12-15","symptoms":"x","disease":"y","follow_up_date":None,"medicines":[{"name":"m","dosage":"1","timing":"night","days":3}]}
    def test_patient_is_read_only_and_private(self):
        self.client.force_authenticate(self.a.user)
        self.assertEqual(self.client.get(f"/api/patients/{self.a.pk}/").status_code, 200)
        self.assertEqual(self.client.get(f"/api/patients/{self.b.pk}/").status_code, 403)
        self.assertEqual(self.client.put(f"/api/patients/{self.a.pk}/", {}).status_code, 403)
        self.assertEqual(self.client.post(f"/api/patients/{self.a.pk}/visits/", self.visit, format="json").status_code, 403)
    def test_doctor_can_add_visit(self):
        self.client.force_authenticate(User.objects.create_user("dr", is_staff=True))
        self.assertEqual(self.client.post(f"/api/patients/{self.a.pk}/visits/", self.visit, format="json").status_code, 200)
        self.assertEqual(self.a.visits.get().medicines.count(), 1)
