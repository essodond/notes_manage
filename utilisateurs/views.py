from django.contrib.auth.views import LoginView
from django.shortcuts import redirect

class CustomLoginView(LoginView):
    template_name = 'utilisateurs/login.html'

    def get_success_url(self):
        user = self.request.user
        if user.role == 'admin':
            return '/dashboard/admin/'
        elif user.role == 'enseignant':
            return '/dashboard/enseignant/'
        return '/logout/'
