
document.addEventListener('DOMContentLoaded', function() {
    // ========== STUDENT DATABASE & PERFORMANCE STORAGE ==========
    
    const STUDENTS_KEY = 'school_performance_system_students';
    const PERFORMANCE_KEY = 'school_performance_system_performance';
    const CONFERENCES_KEY = 'school_performance_system_conferences';
    
    function initializeStorage() {
        if (!localStorage.getItem(STUDENTS_KEY)) {
            const sampleStudents = [
                { id: 1, name: "Jane Doe", grade: 4, parentName: "Nancy Doe", email: "parent1@email.com", phone: "123-456-7890" },
                { id: 2, name: "John Smith", grade: 5, parentName: "Mary Smith", email: "parent2@email.com", phone: "234-567-8901" },
                { id: 3, name: "Emma Johnson", grade: 4, parentName: "Robert Johnson", email: "parent3@email.com", phone: "345-678-9012" },
                { id: 4, name: "Michael Brown", grade: 6, parentName: "Lisa Brown", email: "parent4@email.com", phone: "456-789-0123" }
            ];
            localStorage.setItem(STUDENTS_KEY, JSON.stringify(sampleStudents));
        }
        
        if (!localStorage.getItem(PERFORMANCE_KEY)) {
            const samplePerformance = [
                { studentId: 1, subject: "Mathematics", marks: 85, grade: "A", teacher: "Mr. Johnson", date: "2024-01-15", comments: "Excellent progress in algebra" },
                { studentId: 1, subject: "Science", marks: 78, grade: "B+", teacher: "Ms. Williams", date: "2024-01-18", comments: "Good understanding of concepts" },
                { studentId: 2, subject: "English", marks: 92, grade: "A", teacher: "Mrs. Davis", date: "2024-01-20", comments: "Outstanding writing skills" },
                { studentId: 3, subject: "Mathematics", marks: 88, grade: "A", teacher: "Mr. Johnson", date: "2024-01-16", comments: "Shows great potential" },
                { studentId: 4, subject: "History", marks: 95, grade: "A+", teacher: "Mr. Thompson", date: "2024-01-19", comments: "Exceptional historical analysis" }
            ];
            localStorage.setItem(PERFORMANCE_KEY, JSON.stringify(samplePerformance));
        }
        
        if (!localStorage.getItem(CONFERENCES_KEY)) {
            localStorage.setItem(CONFERENCES_KEY, JSON.stringify([]));
        }
    }
    
    initializeStorage();
    
    // ========== TEACHER INTERFACE FOR ENTERING MARKS ==========
    
    
    function createTeacherInterface() {
       
        const teacherBtn = document.createElement('button');
        teacherBtn.id = 'teacher-panel-btn';
        teacherBtn.textContent = 'Teacher Panel (Enter Marks)';
        teacherBtn.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #ff9800;
            color: white;
            border: none;
            padding: 10px 15px;
            border-radius: 5px;
            cursor: pointer;
            z-index: 1000;
            font-weight: bold;
        `;
        document.body.appendChild(teacherBtn);
       
        const modal = document.createElement('div');
        modal.id = 'teacher-modal';
        modal.style.cssText = `
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.8);
            z-index: 1001;
            overflow-y: auto;
        `;
        
        modal.innerHTML = `
            <div class="modal-content" style="
                background: #1e3a8a;
                margin: 50px auto;
                padding: 20px;
                border-radius: 10px;
                width: 90%;
                max-width: 800px;
                max-height: 80vh;
                overflow-y: auto;
            ">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <h2>Teacher Panel - Enter Student Performance</h2>
                    <button id="close-modal" style="
                        background: #dc2626;
                        color: white;
                        border: none;
                        padding: 8px 15px;
                        border-radius: 5px;
                        cursor: pointer;
                    ">Close</button>
                </div>
                
                <div id="teacher-form-container" style="margin-top: 20px;">
                    <!-- Form will be generated here -->
                </div>
                
                <div id="performance-list" style="margin-top: 30px;">
                    <h3>Recently Added Performance Records</h3>
                    <div id="recent-records"></div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Event listeners for modal
        teacherBtn.addEventListener('click', () => {
            modal.style.display = 'block';
            loadTeacherForm();
            loadRecentRecords();
        });
        
        document.getElementById('close-modal').addEventListener('click', () => {
            modal.style.display = 'none';
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    }
    
    function loadTeacherForm() {
        const students = JSON.parse(localStorage.getItem(STUDENTS_KEY) || '[]');
        const container = document.getElementById('teacher-form-container');
        
        const formHTML = `
            <form id="performance-form">
                <fieldset>
                    <legend>Student Selection</legend>
                    <label for="student-select">Select Student:</label>
                    <select id="student-select" required style="
                        width: 100%;
                        padding: 10px;
                        margin: 10px 0;
                        background: #ffffff1a;
                        color: white;
                        border: 1px solid gray;
                        border-radius: 5px;
                    ">
                        <option value="">-- Select a Student --</option>
                        ${students.map(s => `<option value="${s.id}">${s.name} - Grade ${s.grade}</option>`).join('')}
                    </select>
                </fieldset>
                
                <fieldset>
                    <legend>Performance Details</legend>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px;">
                        <div>
                            <label for="subject">Subject:</label>
                            <input type="text" id="subject" required style="width: 100%;">
                        </div>
                        <div>
                            <label for="marks">Marks (0-100):</label>
                            <input type="number" id="marks" min="0" max="100" required style="width: 100%;">
                        </div>
                        <div>
                            <label for="grade">Grade:</label>
                            <select id="grade" required style="width: 100%;">
                                <option value="A+">A+ (97-100)</option>
                                <option value="A">A (93-96)</option>
                                <option value="A-">A- (90-92)</option>
                                <option value="B+">B+ (87-89)</option>
                                <option value="B">B (83-86)</option>
                                <option value="B-">B- (80-82)</option>
                                <option value="C+">C+ (77-79)</option>
                                <option value="C">C (73-76)</option>
                                <option value="C-">C- (70-72)</option>
                                <option value="D">D (60-69)</option>
                                <option value="F">F (Below 60)</option>
                            </select>
                        </div>
                        <div>
                            <label for="teacher-name">Teacher Name:</label>
                            <input type="text" id="teacher-name" required style="width: 100%;">
                        </div>
                    </div>
                    
                    <div style="margin-top: 15px;">
                        <label for="comments">Comments:</label>
                        <textarea id="comments" rows="3" style="width: 100%;"></textarea>
                    </div>
                </fieldset>
                
                <button type="submit" style="
                    background: #10b981;
                    color: white;
                    border: none;
                    padding: 12px 24px;
                    border-radius: 5px;
                    cursor: pointer;
                    font-size: 1.1rem;
                    margin-top: 20px;
                    width: 100%;
                ">Save Performance Record</button>
            </form>
        `;
        
        container.innerHTML = formHTML;
        
        // form submission handler
        document.getElementById('performance-form').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const performance = {
                studentId: parseInt(document.getElementById('student-select').value),
                subject: document.getElementById('subject').value,
                marks: parseInt(document.getElementById('marks').value),
                grade: document.getElementById('grade').value,
                teacher: document.getElementById('teacher-name').value,
                date: new Date().toISOString().split('T')[0],
                comments: document.getElementById('comments').value
            };
            
            // Save to localStorage
            const performances = JSON.parse(localStorage.getItem(PERFORMANCE_KEY) || '[]');
            performances.push(performance);
            localStorage.setItem(PERFORMANCE_KEY, JSON.stringify(performances));
            
            // Reset form
            this.reset();
            
            // Show success message
            alert('Performance record saved successfully!');
            
            // Update recent records
            loadRecentRecords();
            
            // Send notification to parent (simulated)
            sendParentNotification(performance.studentId, performance);
        });
    }
    
    function loadRecentRecords() {
        const performances = JSON.parse(localStorage.getItem(PERFORMANCE_KEY) || '[]');
        const students = JSON.parse(localStorage.getItem(STUDENTS_KEY) || '[]');
        
        const recent = performances.slice(-5).reverse();
        const container = document.getElementById('recent-records');
        
        if (recent.length === 0) {
            container.innerHTML = '<p>No records yet.</p>';
            return;
        }
        
        container.innerHTML = recent.map(p => {
            const student = students.find(s => s.id === p.studentId);
            return `
                <div style="
                    background: #ffffff1a;
                    padding: 15px;
                    margin: 10px 0;
                    border-radius: 5px;
                    border-left: 4px solid #10b981;
                ">
                    <strong>${student ? student.name : 'Unknown Student'}</strong>
                    <div>${p.subject} - ${p.marks}% (${p.grade})</div>
                    <small>Teacher: ${p.teacher} | Date: ${p.date}</small>
                </div>
            `;
        }).join('');
    }
    
    // ========== PARENT ACCESS TO PERFORMANCE ==========
    function enhanceParentForm() {
        const form = document.querySelector('form');
        const originalSubmitBtn = form.querySelector('.submit-btn');
        
        // container for parent lookup
        const lookupSection = document.createElement('div');
        lookupSection.innerHTML = `
            <fieldset>
                <legend>Check Student Performance</legend>
                <p style="margin-bottom: 15px;">Enter student details to view performance records:</p>
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 15px;">
                    <div>
                        <label for="lookup-name">Student Name:</label>
                        <input type="text" id="lookup-name" placeholder="Enter student name" style="width: 100%;">
                    </div>
                    <div>
                        <label for="lookup-grade">Grade:</label>
                        <input type="number" id="lookup-grade" placeholder="Enter grade" style="width: 100%;">
                    </div>
                </div>
                
                <button type="button" id="check-performance" style="
                    background: #8b5cf6;
                    color: white;
                    border: none;
                    padding: 10px 20px;
                    border-radius: 5px;
                    cursor: pointer;
                    margin-right: 10px;
                ">Check Performance</button>
                
                <button type="button" id="view-report" style="
                    background: #3b82f6;
                    color: white;
                    border: none;
                    padding: 10px 20px;
                    border-radius: 5px;
                    cursor: pointer;
                ">Generate Report</button>
                
                <div id="performance-results" style="margin-top: 20px; display: none;">
                    <h3>Student Performance</h3>
                    <div id="performance-data"></div>
                    <div id="performance-summary" style="
                        background: #ffffff1a;
                        padding: 15px;
                        border-radius: 5px;
                        margin-top: 15px;
                    "></div>
                </div>
            </fieldset>
        `;
        
        
        form.insertBefore(lookupSection, originalSubmitBtn);
        
        //  event listeners for the new buttons
        document.getElementById('check-performance').addEventListener('click', checkStudentPerformance);
        document.getElementById('view-report').addEventListener('click', generatePerformanceReport);
    }
    
    function checkStudentPerformance() {
        const studentName = document.getElementById('lookup-name').value.trim();
        const grade = document.getElementById('lookup-grade').value;
        
        if (!studentName || !grade) {
            alert('Please enter both student name and grade to check performance.');
            return;
        }
        
        const students = JSON.parse(localStorage.getItem(STUDENTS_KEY) || '[]');
        const performances = JSON.parse(localStorage.getItem(PERFORMANCE_KEY) || '[]');
        
        // Find student
        const student = students.find(s => 
            s.name.toLowerCase() === studentName.toLowerCase() && 
            s.grade.toString() === grade
        );
        
        if (!student) {
            alert('Student not found. Please check the name and grade.');
            return;
        }
        
        // Get student's performance
        const studentPerformance = performances.filter(p => p.studentId === student.id);
        
        if (studentPerformance.length === 0) {
            document.getElementById('performance-data').innerHTML = 
                '<p>No performance records found for this student.</p>';
        } else {
            const performanceHTML = studentPerformance.map(p => `
                <div style="
                    border-bottom: 1px solid rgba(255,255,255,0.2);
                    padding: 10px 0;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                ">
                    <div>
                        <strong>${p.subject}</strong>
                        <div>${p.marks}% - ${p.grade}</div>
                        <small>Teacher: ${p.teacher} | Date: ${p.date}</small>
                    </div>
                    <div style="color: ${getGradeColor(p.grade)}; font-weight: bold;">
                        ${p.grade}
                    </div>
                </div>
            `).join('');
            
            document.getElementById('performance-data').innerHTML = performanceHTML;
            
            // Calculate summary
            const averageMarks = studentPerformance.reduce((sum, p) => sum + p.marks, 0) / studentPerformance.length;
            const highest = Math.max(...studentPerformance.map(p => p.marks));
            const lowest = Math.min(...studentPerformance.map(p => p.marks));
            
            document.getElementById('performance-summary').innerHTML = `
                <h4>Performance Summary</h4>
                <p>Average Marks: <strong>${averageMarks.toFixed(1)}%</strong></p>
                <p>Highest Score: <strong>${highest}%</strong></p>
                <p>Lowest Score: <strong>${lowest}%</strong></p>
                <p>Total Subjects: <strong>${studentPerformance.length}</strong></p>
            `;
        }
        
        document.getElementById('performance-results').style.display = 'block';
        
        // Pre-fill the conference form with student info
        document.getElementById('student-name').value = student.name;
        document.getElementById('grade').value = student.grade;
        document.getElementById('parent-name').value = student.parentName;
    }
    
    function generatePerformanceReport() {
        const studentName = document.getElementById('lookup-name').value.trim();
        const grade = document.getElementById('lookup-grade').value;
        
        if (!studentName || !grade) {
            alert('Please enter both student name and grade to generate report.');
            return;
        }
        
        const students = JSON.parse(localStorage.getItem(STUDENTS_KEY) || '[]');
        const performances = JSON.parse(localStorage.getItem(PERFORMANCE_KEY) || '[]');
        
        const student = students.find(s => 
            s.name.toLowerCase() === studentName.toLowerCase() && 
            s.grade.toString() === grade
        );
        
        if (!student) {
            alert('Student not found.');
            return;
        }
        
        const studentPerformance = performances.filter(p => p.studentId === student.id);
        
        if (studentPerformance.length === 0) {
            alert('No performance data available for report.');
            return;
        }
        
        // report HTML
        const reportHTML = `
            <h2>Student Performance Report</h2>
            <p><strong>Student:</strong> ${student.name}</p>
            <p><strong>Grade:</strong> ${student.grade}</p>
            <p><strong>Parent:</strong> ${student.parentName}</p>
            <p><strong>Report Date:</strong> ${new Date().toLocaleDateString()}</p>
            <hr>
            <h3>Performance Details</h3>
            <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
                <tr style="background: rgba(255,255,255,0.1);">
                    <th style="padding: 10px; text-align: left;">Subject</th>
                    <th style="padding: 10px; text-align: left;">Marks</th>
                    <th style="padding: 10px; text-align: left;">Grade</th>
                    <th style="padding: 10px; text-align: left;">Teacher</th>
                    <th style="padding: 10px; text-align: left;">Date</th>
                </tr>
                ${studentPerformance.map(p => `
                    <tr style="border-bottom: 1px solid rgba(255,255,255,0.2);">
                        <td style="padding: 10px;">${p.subject}</td>
                        <td style="padding: 10px;">${p.marks}%</td>
                        <td style="padding: 10px; color: ${getGradeColor(p.grade)};">${p.grade}</td>
                        <td style="padding: 10px;">${p.teacher}</td>
                        <td style="padding: 10px;">${p.date}</td>
                    </tr>
                `).join('')}
            </table>
        `;
        
         report in new window
        const reportWindow = window.open('', '_blank');
        reportWindow.document.write(`
            <html>
                <head>
                    <title>Performance Report - ${student.name}</title>
                    <style>
                        body { font-family: Arial, sans-serif; padding: 20px; }
                        table { width: 100%; border-collapse: collapse; }
                        th, td { padding: 10px; text-align: left; border-bottom: 1px solid #ddd; }
                        th { background-color: #f4f4f4; }
                        .grade-A { color: green; }
                        .grade-B { color: blue; }
                        .grade-C { color: orange; }
                        .grade-D, .grade-F { color: red; }
                    </style>
                </head>
                <body>
                    ${reportHTML}
                    <div style="margin-top: 30px; padding: 20px; background: #f4f4f4; border-radius: 5px;">
                        <p><strong>Note:</strong> This report is generated automatically. For detailed discussion, please schedule a parent-teacher conference.</p>
                    </div>
                </body>
            </html>
        `);
        reportWindow.document.close();
    }
    
    // ========== NOTIFICATION SYSTEM ==========
    function sendParentNotification(studentId, performance) {
        const students = JSON.parse(localStorage.getItem(STUDENTS_KEY) || '[]');
        const student = students.find(s => s.id === studentId);
        
        if (!student) return;
        

        
        console.log('Parent Notification Sent:');
        console.log('To:', student.parentName);
        console.log('Student:', student.name);
        console.log('Subject:', performance.subject);
        console.log('Marks:', performance.marks, '(', performance.grade, ')');
        console.log('Contact Info:', student.email || student.phone);
        
        // Store conference request automatically
        const conferences = JSON.parse(localStorage.getItem(CONFERENCES_KEY) || '[]');
        const conference = {
            studentId: student.id,
            studentName: student.name,
            parentName: student.parentName,
            contactMethod: student.email ? 'email' : 'phone',
            contactInfo: student.email || student.phone,
            date: new Date().toISOString(),
            notes: `Automatic notification for ${performance.subject} performance (${performance.marks}% - ${performance.grade})`,
            status: 'pending'
        };
        
        conferences.push(conference);
        localStorage.setItem(CONFERENCES_KEY, JSON.stringify(conferences));
    }
    
    // ========== HELPER FUNCTIONS ==========
    function getGradeColor(grade) {
        if (grade.includes('A')) return '#10b981'; // Green
        if (grade.includes('B')) return '#3b82f6'; // Blue
        if (grade.includes('C')) return '#f59e0b'; // Orange
        return '#dc2626'; // Red for D and F
    }
    
    // ========== INITIALIZE THE SYSTEM ==========
    createTeacherInterface();
    enhanceParentForm();
    
    
    document.querySelector('form').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const students = JSON.parse(localStorage.getItem(STUDENTS_KEY) || '[]');
        const studentName = document.getElementById('student-name').value.trim();
        const grade = document.getElementById('grade').value;
        
        
        let student = students.find(s => 
            s.name.toLowerCase() === studentName.toLowerCase() && 
            s.grade.toString() === grade
        );
        
        if (!student) {
            
            const newStudentId = Math.max(...students.map(s => s.id), 0) + 1;
            student = {
                id: newStudentId,
                name: studentName,
                grade: parseInt(grade),
                parentName: document.getElementById('parent-name').value,
                email: '',
                phone: ''
            };
            students.push(student);
            localStorage.setItem(STUDENTS_KEY, JSON.stringify(students));
        }
        
        
        const conferences = JSON.parse(localStorage.getItem(CONFERENCES_KEY) || '[]');
        const contactMethod = document.querySelector('input[name="contact-method"]:checked').value;
        const contactInfo = contactMethod === 'email' ? 
            (student.email || prompt('Please provide email address:')) : 
            (student.phone || prompt('Please provide phone number:'));
        
        const conference = {
            studentId: student.id,
            studentName: student.name,
            parentName: document.getElementById('parent-name').value,
            contactMethod: contactMethod,
            contactInfo: contactInfo,
            date: new Date().toISOString(),
            notes: document.getElementById('notes').value,
            status: 'pending'
        };
        
        conferences.push(conference);
        localStorage.setItem(CONFERENCES_KEY, JSON.stringify(conferences));
        
        
        alert(`Thank you! Your conference request has been submitted.\nWe will contact you via ${contactMethod} within 24 hours.`);
        
        
        this.reset();
        
        
        document.getElementById('lookup-name').value = '';
        document.getElementById('lookup-grade').value = '';
        document.getElementById('performance-results').style.display = 'none';
    });
});