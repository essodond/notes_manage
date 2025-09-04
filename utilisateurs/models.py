from django.db import models

# Create your models here.
from django.contrib.auth.models import AbstractUser

from core.models import Ecole

class Utilisateur(AbstractUser):
    ECOLE_ROLES = [
        ('admin', 'Administrateur'),
        ('enseignant', 'Enseignant'),
    ]
    
    ecole = models.ForeignKey(Ecole, on_delete=models.CASCADE, null=True, blank=True)
    role = models.CharField(max_length=20, choices=ECOLE_ROLES, default='enseignant')

    def __str__(self):
        return f"{self.username} ({self.role})"
