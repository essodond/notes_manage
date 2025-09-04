from django import forms
from .models import Eleve

class EleveForm(forms.ModelForm):
    class Meta:
        model = Eleve
        fields = ['nom', 'prenom', 'date_naissance', 'parent','parent_email', 'parent_tel' ,'sexe', 'classe', 'telephone', 'adresse', 'photo']
        widgets = {
            'date_naissance': forms.DateInput(attrs={'type': 'date'}),
        }

from django import forms
from .models import Classe, Utilisateur, AnneeScolaire

class ClasseForm(forms.ModelForm):
    class Meta:
        model = Classe
        fields = ['nom', 'niveau', 'annee_scolaire', 'prof_principal']  # ajout du niveau et année scolaire
        widgets = {
            'nom': forms.TextInput(attrs={
                'class': 'form-control',
                'placeholder': 'Ex : Terminale A, 5ème B...'
            }),
            'niveau': forms.Select(attrs={
                'class': 'form-control',
            }),
            'annee_scolaire': forms.Select(attrs={
                'class': 'form-control',
            }),
            'prof_principal': forms.Select(attrs={
                'class': 'form-control',
            }),
        }

    def __init__(self, *args, **kwargs):
        ecole = kwargs.pop('ecole', None)  # pour filtrer les profs de l'école
        super().__init__(*args, **kwargs)
        
        # Filtrer uniquement les enseignants
        qs = Utilisateur.objects.filter(role='enseignant')  # adapte selon ton modèle
        if ecole:
            qs = qs.filter(ecole=ecole)
        self.fields['prof_principal'].queryset = qs
        
        # Optionnel : trier les années scolaires par ordre décroissant
        self.fields['annee_scolaire'].queryset = AnneeScolaire.objects.order_by('-annee')


#forms pour ajouter une matiere
from django import forms
from .models import Matiere, Niveau

class MatiereForm(forms.ModelForm):
    """Form for creating and editing subjects (Matiere)"""
    class Meta:
        model = Matiere
        fields = ['nom', 'coefficient', 'niveaux']
        widgets = {
            'nom': forms.TextInput(attrs={
                'class': 'form-control',
                'placeholder': 'Ex : Mathématiques, Français...',
                'required': True
            }),
            'coefficient': forms.NumberInput(attrs={
                'class': 'form-control',
                'placeholder': 'Ex : 2, 3, 4...',
                'min': 1,
                'max': 10,
                'required': True
            }),
            'niveaux': forms.SelectMultiple(attrs={
                'class': 'form-control select2',
                'required': True
            }),
        }

    def clean_coefficient(self):
        """Validate that coefficient is between 1 and 10"""
        coefficient = self.cleaned_data.get('coefficient')
        if coefficient < 1 or coefficient > 10:
            raise forms.ValidationError("Le coefficient doit être compris entre 1 et 10")
        return coefficient
