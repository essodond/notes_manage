from django.db import models

# Create your models here.


class Ecole(models.Model):
    nom = models.CharField(max_length=100)
    adresse = models.TextField(blank=True)
    email = models.EmailField(blank=True, null=True)
    telephone = models.CharField(max_length=20, blank=True, null=True)
    date_inscription = models.DateField(auto_now_add=True)

    def __str__(self):
        return self.nom
