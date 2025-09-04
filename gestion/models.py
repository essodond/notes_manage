from django.utils import timezone
from django.db import models
from utilisateurs.models import Utilisateur
from core.models import Ecole
from django.utils import timezone




class AnneeScolaire(models.Model):
    annee = models.CharField(max_length=9, default=f"{timezone.now().year}-{timezone.now().year + 1}", null=True)  # ex: "2024-2025"
    def __str__(self):
        return self.annee

# models.py
class Niveau(models.Model):
    nom = models.CharField(max_length=50, unique=True)
    ecole = models.ForeignKey(Ecole, on_delete=models.CASCADE, related_name='niveaux')

    def __str__(self):
        return self.nom

class Classe(models.Model):
    NIVEAUX = [
        ('6eme', '6ème'),
        ('5eme', '5ème'),
        ('4eme', '4ème'),
        ('3eme', '3ème'),
        ('2nde', '2nde'),
        ('1ere', '1ère'),
        ('Tle', 'Terminale'),
    ]

    nom = models.CharField(max_length=100)
    ecole = models.ForeignKey(Ecole, on_delete=models.CASCADE, related_name='classes')
    prof_principal = models.ForeignKey(Utilisateur, on_delete=models.SET_NULL, null=True, blank=True, related_name='classes')
    niveau = models.CharField(max_length=10, choices=NIVEAUX)  # ✅ choix fixe
    annee_scolaire = models.ForeignKey(
        AnneeScolaire, 
        on_delete=models.CASCADE, 
        null=True,  # temporaire
        blank=True
    )
    def __str__(self):
        return f"{self.nom} - {self.niveau} ({self.annee_scolaire})"



class Eleve(models.Model):
    nom = models.CharField(max_length=100)
    prenom = models.CharField(max_length=100)
    matricule = models.CharField(max_length=20, unique=True)
    date_naissance = models.DateField()
    sexe = models.CharField(max_length=10, choices=[('M', 'Masculin'), ('F', 'Féminin')], default='M')
    
    date_inscription = models.DateField(default=timezone.now)
    photo = models.ImageField(upload_to='photos/', null=True, blank=True)
    adresse = models.CharField(max_length=200, null=True, blank=True)
    telephone = models.CharField(max_length=20,null=True, blank=True)
    
    parent = models.CharField(max_length=100,null=True, blank=True)
    parent_tel = models.CharField(max_length=20,null=True, blank=True)
    parent_email = models.EmailField(null=True, blank=True)

    classe = models.ForeignKey(Classe, on_delete=models.CASCADE, related_name='eleves')
    ecole = models.ForeignKey(Ecole, on_delete=models.CASCADE)

    def save(self, *args, **kwargs):
        if not self.matricule:
            last_eleve = Eleve.objects.order_by('-id').first()
            if last_eleve and last_eleve.matricule.isdigit():
                last_number = int(last_eleve.matricule)
            else:
                last_number = 0
            self.matricule = str(last_number + 1).zfill(6)  # ex: 000001
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.nom} {self.prenom} - {self.classe}"

class Matiere(models.Model):
    nom = models.CharField(max_length=100)
    coefficient = models.PositiveIntegerField(default=1)
    niveaux = models.ManyToManyField(Niveau, related_name="matieres", blank=True)
    ecole = models.ForeignKey(Ecole, on_delete=models.CASCADE)

    def __str__(self):
        return f"{self.nom} ({self.niveau})"

class Devoir(models.Model):
    matiere = models.ForeignKey(Matiere, on_delete=models.CASCADE, related_name='devoirs')
    date = models.DateField()
    description = models.TextField()
    ecole = models.ForeignKey(Ecole, on_delete=models.CASCADE)

    def __str__(self):
        return f"{self.matiere} - {self.date}"

class Note(models.Model):
    eleve = models.ForeignKey(Eleve, on_delete=models.CASCADE)
    matiere = models.ForeignKey(Matiere, on_delete=models.CASCADE)
    devoir = models.ForeignKey(Devoir, on_delete=models.CASCADE, related_name='notes', null=True, blank=True)
    note = models.DecimalField(max_digits=5, decimal_places=2)
    trimestre = models.CharField(max_length=20)
    ecole = models.ForeignKey(Ecole, on_delete=models.CASCADE)

    class Meta:
        unique_together = ('eleve', 'matiere', 'trimestre')

    def __str__(self):
        return f"{self.eleve} - {self.matiere}: {self.note}"

class Bulletin(models.Model):
    eleve = models.ForeignKey(Eleve, on_delete=models.CASCADE)
    trimestre = models.CharField(max_length=20)
    moyenne = models.DecimalField(max_digits=5, decimal_places=2)
    rang = models.PositiveIntegerField()
    remarque = models.TextField(blank=True, null=True)
    ecole = models.ForeignKey(Ecole, on_delete=models.CASCADE)

    def __str__(self):
        return f"Bulletin de {self.eleve} - {self.trimestre}"
