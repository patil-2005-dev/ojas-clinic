from django.db.models import Q
from django.shortcuts import get_object_or_404
from rest_framework.decorators import api_view, permission_classes
from rest_framework.exceptions import PermissionDenied
from rest_framework.permissions import IsAdminUser
from rest_framework.response import Response
from .models import Patient, Visit
from .serializers import PatientSerializer, VisitSerializer

# The doctor is a "staff" user; IsAdminUser allows only staff
def save(serializer, **extra):
    serializer.is_valid(raise_exception=True)
    serializer.save(**extra)
    return Response(serializer.data)

@api_view(["POST"])
def logout(request):
    request.auth.delete()
    return Response(status=204)

@api_view(["GET"])
def me(request):
    p = Patient.objects.filter(user=request.user).first()
    return Response({"is_doctor": request.user.is_staff, "patient_id": p and p.id})

@api_view(["GET","POST"])
@permission_classes([IsAdminUser])
def patients(request):
    if request.method == "POST":
        return save(PatientSerializer(data=request.data))
    q = request.query_params.get("q", "")
    found = Patient.objects.filter(Q(name__icontains=q) | Q(user__username__icontains=q)).order_by("name")
    return Response(PatientSerializer(found, many=True).data)

@api_view(["GET","PUT"])
def patient(request, pk):
    p = get_object_or_404(Patient, pk=pk)
    if not request.user.is_staff and (request.method != "GET" or p.user != request.user):
        raise PermissionDenied()
    if request.method == "PUT":
        return save(PatientSerializer(p, data=request.data))
    return Response({**PatientSerializer(p).data, "visits": VisitSerializer(p.visits.all(), many=True).data})

@api_view(["POST","PUT"])
@permission_classes([IsAdminUser])
def visit(request, pk, visit_id=None):
    p = get_object_or_404(Patient, pk=pk)
    if request.method == "POST" and not visit_id:
        return save(VisitSerializer(data=request.data), patient=p)
    v = get_object_or_404(Visit, pk=visit_id, patient=p)
    return save(VisitSerializer(v, data=request.data))
