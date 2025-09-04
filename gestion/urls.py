from django.contrib.auth import views
from django.urls import path
from .views import ajouter_classe, ajouter_eleve, ajouter_matiere, dashboard_admin, dashboard_enseignant, liste_eleves, liste_matiere, modifier_eleve,supprimer_eleve,liste_classe

urlpatterns = [
    path('admin/', dashboard_admin, name='dashboard_admin'),
    path('enseignant/', dashboard_enseignant, name='dashboard_enseignant'),
    path('dashboard/admin/', dashboard_admin, name='dashboard_admin'),
    path('admin/eleve', liste_eleves, name='eleve'),
    path('admin/eleve/ajouter', ajouter_eleve, name='ajouter_eleve'),
    path('admin/eleve/modifier/<int:eleve_id>/',modifier_eleve, name='modifier_eleve'),
    path('dashboard/admin/eleve/supprimer/<int:eleve_id>/',supprimer_eleve, name='supprimer_eleve'),
    path('admin/classes/ajouter/',ajouter_classe, name='ajouter_classe'),
    path('admin/classes/', liste_classe, name='liste_classe'),
    path('admin/matieres/', liste_matiere, name='liste_matiere'),
    path('admin/matieres/ajouter/', ajouter_matiere, name='ajouter_matiere'),

    

]
