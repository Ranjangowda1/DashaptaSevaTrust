from django.db import models

class HealthCard(models.Model):
    GENDER_CHOICES = [
        ('Male', 'Male'),
        ('Female', 'Female'),
        ('Other', 'Other'),
    ]

    MARITAL_STATUS_CHOICES = [
        ('Single', 'Single'),
        ('Married', 'Married'),
        ('Divorced', 'Divorced'),
        ('Widowed', 'Widowed'),
    ]

    BLOOD_GROUP_CHOICES = [
        ('A+', 'A+'), ('A-', 'A-'),
        ('B+', 'B+'), ('B-', 'B-'),
        ('O+', 'O+'), ('O-', 'O-'),
        ('AB+', 'AB+'), ('AB-', 'AB-'),
    ]

    ID_TYPE_CHOICES = [
        ('Aadhar', 'Aadhar'),
        ('PAN', 'PAN'),
        ('Voter ID', 'Voter ID'),
        ('Driving License', 'Driving License'),
        ('Other', 'Other'),
    ]

    # Personal
    full_name = models.CharField(max_length=200)
    gender = models.CharField(max_length=10, choices=GENDER_CHOICES)
    dob = models.DateField(null=True, blank=True)
    age = models.PositiveIntegerField(null=True, blank=True)
    blood_group = models.CharField(max_length=5, choices=BLOOD_GROUP_CHOICES)
    marital_status = models.CharField(max_length=20, choices=MARITAL_STATUS_CHOICES)

    # Contact
    mobile = models.CharField(max_length=10)
    alt_mobile = models.CharField(max_length=10, blank=True)
    email = models.EmailField()
    city = models.CharField(max_length=100, blank=True)
    state = models.CharField(max_length=100, blank=True)
    pincode = models.CharField(max_length=6, blank=True)
    address = models.TextField()

    # Identification
    id_type = models.CharField(max_length=30, choices=ID_TYPE_CHOICES)
    id_number = models.CharField(max_length=100)
    id_proof = models.FileField(upload_to='id_proofs/')

    passport_photo = models.ImageField(upload_to='passport_photos/')

    # Emergency
    emergency_name = models.CharField(max_length=200)
    emergency_relation = models.CharField(max_length=100)
    emergency_mobile = models.CharField(max_length=10)

    # Medical
    has_medical_condition = models.BooleanField(default=False)
    medical_condition = models.TextField(blank=True)
    on_medication = models.BooleanField(default=False)
    medication = models.TextField(blank=True)

    # Declaration / Payment / Files
    declaration_date = models.DateField(null=True, blank=True)
    signature = models.ImageField(upload_to='signatures/')
    payment_screenshot = models.ImageField(upload_to='payment_screenshots/')
    utr_id = models.CharField(max_length=200)

    agree = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.full_name} ({self.mobile})"
