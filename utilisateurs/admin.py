from django.contrib import admin

# Register your models here.
from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import Utilisateur

class UtilisateurAdmin(UserAdmin):
    fieldsets = UserAdmin.fieldsets + (
        ("Infos École", {'fields': ('ecole', 'role')}),
    )

admin.site.register(Utilisateur, UtilisateurAdmin)
