from django.shortcuts import render,redirect,get_object_or_404
from django.template import context
from gestion.forms import EleveForm
from django.contrib.auth.decorators import login_required
from .models import Classe, Eleve, Devoir, Note, Matiere
from utilisateurs.models import Utilisateur
from django.db.models import Avg
from django.contrib import messages


@login_required
def dashboard_admin(request):
    classes = Classe.objects.all
    return render(request, 'gestion/dashboard_admin.html',classes)


@login_required
def dashboard_enseignant(request):
    user = request.user

    classes = Classe.objects.filter(matieres__enseignant=user).distinct()
    class_ids = classes.values_list('id', flat=True)

    total_eleves = Eleve.objects.filter(classe_id__in=class_ids).count()

    devoirs_a_noter = Devoir.objects.filter(
        matiere__enseignant=user
    ).exclude(notes__isnull=False).distinct().count()


    moyennes_par_classe = []
    for classe in classes:
        notes = Note.objects.filter(eleve__classe=classe)
        moyenne = notes.aggregate(Avg('valeur'))['valeur__avg']
        moyennes_par_classe.append({
            'classe': classe.nom,
            'moyenne': round(moyenne, 2) if moyenne else 'N/A'
        })

    context = {
        'enseignant': user,
        'classes': classes,
        'total_eleves': total_eleves,
        'devoirs_a_noter': devoirs_a_noter,
        'moyennes_par_classe': moyennes_par_classe,
    }
    return render(request, 'gestion/dashboard_enseignant.html', context)

@login_required
def dashboard_admin(request):
    user = request.user
    ecole = user.ecole  # L'école de l'admin connecté

    total_eleves = Eleve.objects.filter(ecole=ecole).count()
    total_enseignants = Utilisateur.objects.filter(role='enseignant', ecole=ecole).count()
    total_classes = Classe.objects.filter(ecole=ecole).count()
    total_matieres = Matiere.objects.filter(ecole=ecole).count()

    classes = Classe.objects.filter(ecole=ecole)
    stats_classes = []
    for classe in classes:
        nb_eleves = Eleve.objects.filter(classe=classe).count()
        stats_classes.append({
            'classe': classe,
            'nb_eleves': nb_eleves
        })

    context = {
        'total_eleves': total_eleves,
        'total_enseignants': total_enseignants,
        'total_classes': total_classes,
        'total_matieres': total_matieres,
        'stats_classes': stats_classes,
        'admin': user
    }

    return render(request, 'gestion/admin/dashboard_admin.html', context)

def liste_eleves(request):
    user = request.user
    
    # ⚠️ Vérifie que l'utilisateur a bien une école associée
    if hasattr(user, 'ecole'):
        eleves = Eleve.objects.filter(ecole=user.ecole).order_by('nom')
    else:
        eleves = Eleve.objects.none()  # Aucun élève si pas d'école

    context = {
        'eleves': eleves
    }
    return render(request, 'gestion/admin/eleves/liste.html', context)






def ajouter_eleve(request):
    if request.method == 'POST':
        form = EleveForm(request.POST, request.FILES)
        if form.is_valid():
            eleve = form.save(commit=False)
            eleve.ecole = request.user.ecole  # ou définis l'école comme tu le fais dans ton projet
            eleve.save()
            return redirect('eleve')  # ou une autre vue de ton choix
    else:
        form = EleveForm()

    return render(request, 'gestion/admin/eleves/ajout.html', {'form': form})




def modifier_eleve(request, eleve_id):
    eleve = get_object_or_404(Eleve, id=eleve_id)

    if request.method == 'POST':
        form = EleveForm(request.POST, request.FILES, instance=eleve)
        if form.is_valid():
            form.save()
            return redirect('eleve')  # ou dashboard si tu préfères
    else:
        form = EleveForm(instance=eleve)

    return render(request, 'gestion/admin/eleves/modifier.html', {'form': form, 'eleve': eleve})




def supprimer_eleve(request, eleve_id):
    eleve = get_object_or_404(Eleve, id=eleve_id)
    nom_complet = f"{eleve.prenom} {eleve.nom}"
    eleve.delete()
    messages.success(request, f"L'élève {nom_complet} a été supprimé avec succès.")
    return redirect('eleve')  # Redirige vers la liste des élèves


from django.shortcuts import render, redirect
from .forms import ClasseForm
from .models import Classe
from django.contrib.auth.decorators import login_required
from django.db.models import Count

@login_required

def liste_classe(request):
    classes = (
        Classe.objects.filter(ecole=request.user.ecole)
        .select_related('prof_principal')  # pour optimiser les requêtes
        .annotate(effectif=Count('eleves'))  # calcul de l’effectif
    )

    return render(request, 'gestion/admin/classes/liste.html', {'classes': classes})

    
from django.db import IntegrityError

from django.db import IntegrityError
from django.contrib import messages
from django.shortcuts import redirect, render
from django.contrib.auth.decorators import login_required
from .forms import MatiereForm

@login_required
def ajouter_classe(request):
    # Vérifier que l'utilisateur a une école associée
    if not hasattr(request.user, 'ecole'):
        messages.error(request, "Vous devez être associé à une école pour ajouter des classes.")
        return redirect("liste_classe")

    if request.method == "POST":
        form = ClasseForm(request.POST)
        if form.is_valid():
            try:
                # Créer une instance de classe sans l'enregistrer
                classe = form.save(commit=False)
                # Associer l'école
                classe.ecole = request.user.ecole
                # Sauvegarder la classe
                classe.save()
                # Sauvegarder les relations ManyToMany
                form.save_m2m()

                messages.success(request, "La classe a été créée avec succès.")
                return redirect("liste_classe")

            except IntegrityError as e:
                messages.error(request, f"Erreur lors de la création de la classe: {str(e)}")
            except Exception as e:
                messages.error(request, f"Une erreur inattendue s'est produite: {str(e)}")
        else:
            # Si le formulaire est invalide, afficher les erreurs
            for field, errors in form.errors.items():
                for error in errors:
                    messages.error(request, f"Erreur dans le champ {field}: {error}")
    else:
        form = ClasseForm()
    
    context = {
        "form": form,
        "title": "Ajouter une nouvelle classe"
    }
    return render(request, "gestion/admin/classes/ajout.html", context)


#gestion des matiere
@login_required
def liste_matiere(request):
    # Check if user has an associated school
    if not hasattr(request.user, 'ecole'):
        messages.error(request, "Vous devez être associé à une école pour voir les matières.")
        return redirect('dashboard_admin')
        
    try:
        # Get subjects with their levels, ordered by name
        matieres = (
            Matiere.objects.filter(ecole=request.user.ecole)
            .prefetch_related('niveaux')  # Optimize by prefetching levels
            .order_by('nom')
        )
        
        if not matieres.exists():
            messages.info(request, "Aucune matière n'a été créée pour votre école.")
            
    except Exception as e:
        messages.error(request, f"Une erreur s'est produite: {str(e)}")
        matieres = Matiere.objects.none()

    context = {
        'matieres': matieres,
        'title': 'Liste des matières'
    }
    return render(request, 'gestion/admin/matieres/liste.html', context)


from django.shortcuts import render, redirect
from .models import Niveau
from .forms import MatiereForm
from django.shortcuts import render, redirect, get_object_or_404
from .forms import MatiereForm
from .models import Niveau, Matiere

def ajouter_matiere(request, pk=None):
    user_ecole = request.user.ecole
    if pk:
        matiere = get_object_or_404(Matiere, pk=pk, ecole=user_ecole)
        form = MatiereForm(request.POST or None, instance=matiere)
    else:
        matiere = None
        form = MatiereForm(request.POST or None)

    # Filtrer les niveaux par l'école
    form.fields['niveaux'].queryset = Niveau.objects.filter(ecole=user_ecole)

    if request.method == 'POST' and form.is_valid():
        matiere = form.save(commit=False)
        matiere.ecole = user_ecole
        matiere.save()
        form.save_m2m()  # pour ManyToManyField
        return redirect('liste_matiere')

    return render(request, 'gestion/admin/matieres/ajout.html', {'form': form, 'matiere': matiere})

def modifier_matiere(request, pk):
    matiere = get_object_or_404(Matiere, pk=pk, ecole=request.user.ecole)
    form = MatiereForm(request.POST or None, instance=matiere)
    if request.method == 'POST' and form.is_valid():
        form.save()
        return redirect('liste_matiere')
    return render(request, 'gestion/admin/matieres/ajout.html', {'form': form, 'matiere': matiere})

