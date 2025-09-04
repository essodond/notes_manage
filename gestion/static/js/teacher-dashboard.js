document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (!currentUser || currentUser.role !== 'teacher') {
        // Redirect to login page if not logged in as teacher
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
    
    // Add Grade Modal
    const addGradeBtn = document.querySelector('.btn.btn-primary');
    const addGradeModal = document.getElementById('add-grade-modal');
    const closeGradeModal = document.getElementById('close-grade-modal');
    const cancelGradeBtn = document.getElementById('cancel-grade-btn');
    const saveGradeBtn = document.getElementById('save-grade-btn');
    
    addGradeBtn.addEventListener('click', function() {
        addGradeModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    });
    
    function closeGradeModalFunc() {
        addGradeModal.style.display = 'none';
        document.body.style.overflow = '';
    }
    
    closeGradeModal.addEventListener('click', closeGradeModalFunc);
    cancelGradeBtn.addEventListener('click', closeGradeModalFunc);
    
    saveGradeBtn.addEventListener('click', function() {
        // Validate form
        const form = document.getElementById('add-grade-form');
        const inputs = form.querySelectorAll('select[required]');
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
        
        // Simulate grade addition
        saveGradeBtn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Enregistrement...';
        saveGradeBtn.disabled = true;
        
        setTimeout(() => {
            // Success notification
            const notification = document.createElement('div');
            notification.className = 'alert alert-success slide-in-right';
            notification.innerHTML = '<i class="fas fa-check-circle"></i> Notes ajoutées avec succès!';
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
            closeGradeModalFunc();
            
            // Reset button
            saveGradeBtn.innerHTML = 'Enregistrer';
            saveGradeBtn.disabled = false;
        }, 1500);
    });
    
    // Generate Report Modal
    const generateReportBtn = document.getElementById('generate-report-btn');
    const generateReportModal = document.getElementById('generate-report-modal');
    const closeReportModal = document.getElementById('close-report-modal');
    const cancelReportBtn = document.getElementById('cancel-report-btn');
    const executeReportBtn = document.getElementById('execute-report-btn');
    
    generateReportBtn.addEventListener('click', function() {
        generateReportModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    });
    
    function closeReportModalFunc() {
        generateReportModal.style.display = 'none';
        document.body.style.overflow = '';
    }
    
    closeReportModal.addEventListener('click', closeReportModalFunc);
    cancelReportBtn.addEventListener('click', closeReportModalFunc);
    
    executeReportBtn.addEventListener('click', function() {
        // Validate form
        const form = document.getElementById('generate-report-form');
        const inputs = form.querySelectorAll('select[required]');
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
        
        // Simulate report generation
        executeReportBtn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Génération...';
        executeReportBtn.disabled = true;
        
        setTimeout(() => {
            // Success notification
            const notification = document.createElement('div');
            notification.className = 'alert alert-success slide-in-right';
            notification.innerHTML = '<i class="fas fa-check-circle"></i> Bulletins générés avec succès!';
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
            closeReportModalFunc();
            
            // Reset button
            executeReportBtn.innerHTML = 'Générer';
            executeReportBtn.disabled = false;
        }, 2000);
    });
    
    // Navigation items functionality
    const navMyClasses = document.getElementById('nav-my-classes');
    const navAddGrades = document.getElementById('nav-add-grades');
    const navStudentList = document.getElementById('nav-student-list');
    const navViewGrades = document.getElementById('nav-view-grades');
    const navReports = document.getElementById('nav-reports');
    const navProfile = document.getElementById('nav-profile');
    const navSettings = document.getElementById('nav-settings');
    
    // Add click event listeners for navigation items
    [navMyClasses, navAddGrades, navStudentList, navViewGrades, navReports, navProfile, navSettings].forEach(navItem => {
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
            
            // Handle special actions
            if (this.id === 'nav-add-grades') {
                addGradeBtn.click();
            } else if (this.id === 'nav-reports') {
                generateReportBtn.click();
            }
        });
    });
    
    // Add click event listeners for class action buttons
    const prepareButtons = document.querySelectorAll('.btn-sm.btn-outline');
    prepareButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const classInfo = this.closest('tr').querySelector('td:first-child').textContent;
            const subjectInfo = this.closest('tr').querySelector('td:nth-child(2)').textContent;
            
            // Show notification
            const notification = document.createElement('div');
            notification.className = 'alert alert-info slide-in-right';
            notification.innerHTML = `<i class="fas fa-info-circle"></i> Préparation du cours: ${subjectInfo} pour ${classInfo}`;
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
    
    // Notifications functionality
    const notificationsBtn = document.getElementById('notifications-btn');
    
    notificationsBtn.addEventListener('click', function() {
        const notification = document.createElement('div');
        notification.className = 'alert alert-info slide-in-right';
        notification.innerHTML = '<i class="fas fa-info-circle"></i> Notifications: 2 nouveaux messages';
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
    
    // Grade class selection change handler
    const gradeClassSelect = document.getElementById('grade-class');
    gradeClassSelect.addEventListener('change', function() {
        if (this.value) {
            // Simulate loading student list
            const studentsList = document.getElementById('grade-students-list');
            studentsList.innerHTML = '<tr><td colspan="4" class="text-center"><i class="fas fa-circle-notch fa-spin"></i> Chargement des élèves...</td></tr>';
            
            setTimeout(() => {
                // Add student rows
                studentsList.innerHTML = '';
                const classStudents = getStudentsByClass(this.value);
                
                classStudents.forEach(student => {
                    const row = document.createElement('tr');
                    row.innerHTML = `
                        <td>${student.id}</td>
                        <td>${student.name}</td>
                        <td>
                            <input type="number" min="0" max="20" step="0.5" class="form-control">
                        </td>
                        <td>
                            <input type="text" class="form-control">
                        </td>
                    `;
                    studentsList.appendChild(row);
                });
            }, 800);
        }
    });
    
    // Helper function to get students by class
    function getStudentsByClass(classCode) {
        // This would normally be an API call
        const studentsByClass = {
            'secA': [
                { id: 'STD2025-101', name: 'Abena Owusu' },
                { id: 'STD2025-102', name: 'Emmanuel Asante' },
                { id: 'STD2025-103', name: 'Grace Mensa' },
                { id: 'STD2025-104', name: 'Samuel Darko' }
            ],
            'prem-s': [
                { id: 'STD2024-201', name: 'Kwame Agyei' },
                { id: 'STD2024-202', name: 'Akosua Boateng' },
                { id: 'STD2024-203', name: 'Daniel Ofori' },
                { id: 'STD2024-204', name: 'Francisca Appiah' }
            ],
            'term-s': [
                { id: 'STD2023-301', name: 'Kofi Mensah' },
                { id: 'STD2023-302', name: 'Ama Serwah' },
                { id: 'STD2023-303', name: 'Kwesi Amankwah' },
                { id: 'STD2023-304', name: 'Adwoa Yeboah' }
            ],
            'term-es': [
                { id: 'STD2023-401', name: 'Isaac Frimpong' },
                { id: 'STD2023-402', name: 'Beatrice Ansah' },
                { id: 'STD2023-403', name: 'Philip Konadu' },
                { id: 'STD2023-404', name: 'Sophia Mensah' }
            ]
        };
        
        return studentsByClass[classCode] || [];
    }
});