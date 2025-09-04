import re
from rest_framework import serializers
from .models import HealthCard

class HealthCardSerializer(serializers.ModelSerializer):
    # map camelCase (frontend) -> snake_case (model) via source
    fullName = serializers.CharField(source='full_name')
    gender = serializers.ChoiceField(source='gender', choices=HealthCard.GENDER_CHOICES)
    dob = serializers.DateField(source='dob', required=False, allow_null=True)
    age = serializers.IntegerField(source='age', required=False, allow_null=True)
    bloodGroup = serializers.ChoiceField(source='blood_group', choices=HealthCard.BLOOD_GROUP_CHOICES)
    maritalStatus = serializers.ChoiceField(source='marital_status', choices=HealthCard.MARITAL_STATUS_CHOICES)

    mobile = serializers.CharField(source='mobile')
    altMobile = serializers.CharField(source='alt_mobile', required=False, allow_blank=True)
    email = serializers.EmailField(source='email')
    city = serializers.CharField(source='city', required=False, allow_blank=True)
    state = serializers.CharField(source='state', required=False, allow_blank=True)
    pincode = serializers.CharField(source='pincode', required=False, allow_blank=True)

    address = serializers.CharField(source='address')

    idType = serializers.ChoiceField(source='id_type', choices=HealthCard.ID_TYPE_CHOICES)
    idNumber = serializers.CharField(source='id_number')
    idProof = serializers.FileField(source='id_proof')

    passportPhoto = serializers.ImageField(source='passport_photo')

    emergencyName = serializers.CharField(source='emergency_name')
    emergencyRelation = serializers.CharField(source='emergency_relation')
    emergencyMobile = serializers.CharField(source='emergency_mobile')

    hasMedicalCondition = serializers.BooleanField(source='has_medical_condition', required=False)
    medicalCondition = serializers.CharField(source='medical_condition', required=False, allow_blank=True)
    onMedication = serializers.BooleanField(source='on_medication', required=False)
    medication = serializers.CharField(source='medication', required=False, allow_blank=True)

    declarationDate = serializers.DateField(source='declaration_date', required=False, allow_null=True)
    signature = serializers.ImageField(source='signature')
    paymentScreenshot = serializers.ImageField(source='payment_screenshot')
    utrId = serializers.CharField(source='utr_id')

    agree = serializers.BooleanField(source='agree', default=False)

    # read-only fields
    id = serializers.IntegerField(source='id', read_only=True)
    createdAt = serializers.DateTimeField(source='created_at', read_only=True)

    class Meta:
        model = HealthCard
        # include the camelCase names here (these are the serializer field names)
        fields = [
            'id', 'createdAt',
            'fullName','gender','dob','age','bloodGroup','maritalStatus',
            'mobile','altMobile','email','city','state','pincode','address',
            'idType','idNumber','idProof','passportPhoto',
            'emergencyName','emergencyRelation','emergencyMobile',
            'hasMedicalCondition','medicalCondition','onMedication','medication',
            'declarationDate','signature','paymentScreenshot','utrId',
            'agree'
        ]

    # Field-level validators (names use serializer field names)
    def validate_mobile(self, value):
        digits = re.sub(r'\D', '', value)
        if len(digits) != 10:
            raise serializers.ValidationError("Mobile number must be exactly 10 digits.")
        return digits

    def validate_altMobile(self, value):
        if value is None or value == "":
            return value
        digits = re.sub(r'\D', '', value)
        if len(digits) != 10:
            raise serializers.ValidationError("Alternate number must be exactly 10 digits.")
        return digits

    def validate_emergencyMobile(self, value):
        digits = re.sub(r'\D', '', value)
        if len(digits) != 10:
            raise serializers.ValidationError("Emergency number must be exactly 10 digits.")
        return digits

    def validate_pincode(self, value):
        if value is None or value == "":
            return value
        digits = re.sub(r'\D', '', value)
        if len(digits) != 6:
            raise serializers.ValidationError("Pincode must be exactly 6 digits.")
        return digits

    def validate(self, attrs):
        # attrs here are model-field keys (because we used source=)
        # conditional checks:
        if attrs.get('has_medical_condition') and not attrs.get('medical_condition'):
            raise serializers.ValidationError({'medicalCondition': 'Please specify your medical condition.'})
        if attrs.get('on_medication') and not attrs.get('medication'):
            raise serializers.ValidationError({'medication': 'Please specify your medication.'})

        # ensure agree is True
        if not attrs.get('agree'):
            raise serializers.ValidationError({'agree': 'You must agree to terms.'})

        return attrs
