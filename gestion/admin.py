from django.contrib import admin

# Register your models here.

from .models import Eleve, Matiere, Note, Bulletin, Classe

admin.site.register(Eleve)
admin.site.register(Matiere)
admin.site.register(Note)
admin.site.register(Bulletin)
admin.site.register(Classe)