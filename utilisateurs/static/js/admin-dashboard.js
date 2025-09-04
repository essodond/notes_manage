document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (!currentUser || currentUser.role !== 'admin') {
        // Redirect to login page if not logged in as admin
        window.location.href = 'index.html';
        return;
    }
    
    // Sidebar toggle
    const sidebar = document.getElementById('sidebar');
    const toggleSidebar = document.getElementById('toggle-sidebar');
    
    toggleSidebar.addEventListener('click', function() {
        sidebar.classList.toggle('expanded');
    });
    
    // Logout functionality
    const logoutBtn = document.getElementById('logout-btn');
    logoutBtn.addEventListener('click', function() {
        sessionStorage.removeItem('currentUser');
        window.location.href = 'index.html';
    });
    
    // Add Student Modal
    const addStudentBtn = document.getElementById('add-student-btn');
    const addStudentModal = document.getElementById('add-student-modal');
    const closeStudentModal = document.getElementById('close-student-modal');
    const cancelStudentBtn = document.getElementById('cancel-student-btn');
    const saveStudentBtn = document.getElementById('save-student-btn');
    
    addStudentBtn.addEventListener('click', function() {
        addStudentModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    });
    
    function closeStudentModalFunc() {
        addStudentModal.style.display = 'none';
        document.body.style.overflow = '';
    }
    
    closeStudentModal.addEventListener('click', closeStudentModalFunc);
    cancelStudentBtn.addEventListener('click', closeStudentModalFunc);
    
    saveStudentBtn.addEventListener('click', function() {
        // Validate form
        const form = document.getElementById('add-student-form');
        const inputs = form.querySelectorAll('input[required], select[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value) {
                input.classList.add('error');
                isValid = false;
                
                // Add shake animation
                input.style.animation = 'none';
                setTimeout(() => {
                    input.style.animation = 'shake 0.5s';
                }, 10);
            } else {
                input.classList.remove('error');
            }
        });
        
        if (!isValid) {
            return;
        }
        
        // Simulate student addition
        saveStudentBtn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Enregistrement...';
        saveStudentBtn.disabled = true;
        
        setTimeout(() => {
            // Success notification
            const notification = document.createElement('div');
            notification.className = 'alert alert-success slide-in-right';
            notification.innerHTML = '<i class="fas fa-check-circle"></i> Élève ajouté avec succès!';
            notification.style.position = 'fixed';
            notification.style.top = '20px';
            notification.style.right = '20px';
            notification.style.zIndex = '9999';
            
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.remove();
            }, 3000);
            
            // Reset form and close modal
            form.reset();
            closeStudentModalFunc();
            
            // Reset button
            saveStudentBtn.innerHTML = 'Enregistrer';
            saveStudentBtn.disabled = false;
        }, 1500);
    });
    
    // Add Teacher Modal
    const addTeacherBtn = document.getElementById('add-teacher-btn');
    const addTeacherModal = document.getElementById('add-teacher-modal');
    const closeTeacherModal = document.getElementById('close-teacher-modal');
    const cancelTeacherBtn = document.getElementById('cancel-teacher-btn');
    const saveTeacherBtn = document.getElementById('save-teacher-btn');
    
    addTeacherBtn.addEventListener('click', function() {
        addTeacherModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    });
    
    function closeTeacherModalFunc() {
        addTeacherModal.style.display = 'none';
        document.body.style.overflow = '';
    }
    
    closeTeacherModal.addEventListener('click', closeTeacherModalFunc);
    cancelTeacherBtn.addEventListener('click', closeTeacherModalFunc);
    
    saveTeacherBtn.addEventListener('click', function() {
        // Validate form
        const form = document.getElementById('add-teacher-form');
        const inputs = form.querySelectorAll('input[required], select[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value) {
                input.classList.add('error');
                isValid = false;
                
                // Add shake animation
                input.style.animation = 'none';
                setTimeout(() => {
                    input.style.animation = 'shake 0.5s';
                }, 10);
            } else {
                input.classList.remove('error');
            }
        });
        
        if (!isValid) {
            return;
        }
        
        // Simulate teacher addition
        saveTeacherBtn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Enregistrement...';
        saveTeacherBtn.disabled = true;
        
        setTimeout(() => {
            // Success notification
            const notification = document.createElement('div');
            notification.className = 'alert alert-success slide-in-right';
            notification.innerHTML = '<i class="fas fa-check-circle"></i> Enseignant ajouté avec succès!';
            notification.style.position = 'fixed';
            notification.style.top = '20px';
            notification.style.right = '20px';
            notification.style.zIndex = '9999';
            
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.remove();
            }, 3000);
            
            // Reset form and close modal
            form.reset();
            closeTeacherModalFunc();
            
            // Reset button
            saveTeacherBtn.innerHTML = 'Enregistrer';
            saveTeacherBtn.disabled = false;
        }, 1500);
    });
    
    // Handle student edit and view buttons
    const editStudentBtns = document.querySelectorAll('.edit-student');
    const viewStudentBtns = document.querySelectorAll('.view-student');
    
    editStudentBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const studentId = this.getAttribute('data-id');
            // Simulating showing the edit modal for this student
            const notification = document.createElement('div');
            notification.className = 'alert alert-info slide-in-right';
            notification.innerHTML = `<i class="fas fa-info-circle"></i> Édition de l'élève ID: ${studentId}`;
            notification.style.position = 'fixed';
            notification.style.top = '20px';
            notification.style.right = '20px';
            notification.style.zIndex = '9999';
            
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.remove();
            }, 3000);
        });
    });
    
    viewStudentBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const studentId = this.getAttribute('data-id');
            // Simulating showing the view modal for this student
            const notification = document.createElement('div');
            notification.className = 'alert alert-info slide-in-right';
            notification.innerHTML = `<i class="fas fa-info-circle"></i> Affichage des informations de l'élève ID: ${studentId}`;
            notification.style.position = 'fixed';
            notification.style.top = '20px';
            notification.style.right = '20px';
            notification.style.zIndex = '9999';
            
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.remove();
            }, 3000);
        });
    });
    
    // Navigation items functionality
    const navClasses = document.getElementById('nav-classes');
    const navSubjects = document.getElementById('nav-subjects');
    const navStudents = document.getElementById('nav-students');
    const navTeachers = document.getElementById('nav-teachers');
    const navGrades = document.getElementById('nav-grades');
    const navReports = document.getElementById('nav-reports');
    const navSettings = document.getElementById('nav-settings');
    
    // Add click event listeners for navigation items
    [navClasses, navSubjects, navStudents, navTeachers, navGrades, navReports, navSettings].forEach(navItem => {
        navItem.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all items
            document.querySelectorAll('.nav-item').forEach(item => {
                item.classList.remove('active');
            });
            
            // Add active class to clicked item
            this.classList.add('active');
            
            // Update topbar title
            const topbarTitle = document.querySelector('.topbar-title');
            topbarTitle.textContent = this.querySelector('span').textContent;
            
            // Show notification
            const notification = document.createElement('div');
            notification.className = 'alert alert-info slide-in-right';
            notification.innerHTML = `<i class="fas fa-info-circle"></i> Navigation vers: ${this.querySelector('span').textContent}`;
            notification.style.position = 'fixed';
            notification.style.top = '20px';
            notification.style.right = '20px';
            notification.style.zIndex = '9999';
            
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.remove();
            }, 2000);
        });
    });
    
    // Notifications functionality
    const notificationsBtn = document.getElementById('notifications-btn');
    
    notificationsBtn.addEventListener('click', function() {
        const notification = document.createElement('div');
        notification.className = 'alert alert-info slide-in-right';
        notification.innerHTML = '<i class="fas fa-info-circle"></i> Notifications: 3 nouveaux messages';
        notification.style.position = 'fixed';
        notification.style.top = '20px';
        notification.style.right = '20px';
        notification.style.zIndex = '9999';
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    });
    
    // Add animations to stat cards
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('fade-in');
        }, index * 100);
    });
    
    // Responsive adjustments
    function handleResponsive() {
        if (window.innerWidth <= 992) {
            sidebar.classList.remove('expanded');
        }
    }
    
    window.addEventListener('resize', handleResponsive);
    handleResponsive(); // Call once on load
});