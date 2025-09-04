<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Interactive Web Page</title>
    <style>
        /* General Styles */
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        
        body {
            background-color: #f5f5f5;
            color: #333;
            transition: background-color 0.3s, color 0.3s;
            line-height: 1.6;
        }
        
        body.dark-mode {
            background-color: #222;
            color: #f5f5f5;
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 20px;
        }
        
        header {
            text-align: center;
            padding: 20px 0;
            margin-bottom: 30px;
            border-bottom: 2px solid #4CAF50;
        }
        
        h1, h2, h3 {
            margin-bottom: 15px;
            color: #4CAF50;
        }
        
        section {
            background: white;
            padding: 25px;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
            margin-bottom: 30px;
        }
        
        body.dark-mode section {
            background: #333;
            box-shadow: 0 2px 10px rgba(255, 255, 255, 0.1);
        }
        
        /* Theme Toggle */
        .theme-toggle {
            position: fixed;
            top: 20px;
            right: 20px;
            background: #4CAF50;
            color: white;
            border: none;
            padding: 10px 15px;
            border-radius: 50px;
            cursor: pointer;
            font-weight: bold;
            box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
            z-index: 1000;
        }
        
        /* Counter Game */
        .counter-game {
            text-align: center;
            padding: 20px;
        }
        
        .counter-value {
            font-size: 3rem;
            margin: 20px 0;
            color: #4CAF50;
        }
        
        .counter-btn {
            background: #4CAF50;
            color: white;
            border: none;
            padding: 10px 20px;
            margin: 0 5px;
            border-radius: 5px;
            cursor: pointer;
            font-size: 1.2rem;
        }
        
        .counter-btn:hover {
            background: #3e8e41;
        }
        
        /* FAQ Section */
        .faq-item {
            margin-bottom: 10px;
            border: 1px solid #ddd;
            border-radius: 5px;
            overflow: hidden;
        }
        
        body.dark-mode .faq-item {
            border-color: #555;
        }
        
        .faq-question {
            background: #f9f9f9;
            padding: 15px;
            cursor: pointer;
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-weight: bold;
        }
        
        body.dark-mode .faq-question {
            background: #444;
        }
        
        .faq-question:hover {
            background: #f1f1f1;
        }
        
        body.dark-mode .faq-question:hover {
            background: #555;
        }
        
        .faq-answer {
            padding: 0 15px;
            max-height: 0;
            overflow: hidden;
            transition: max-height 0.3s ease, padding 0.3s ease;
        }
        
        .faq-answer.open {
            padding: 15px;
            max-height: 500px;
        }
        
        /* Form Styles */
        .form-group {
            margin-bottom: 20px;
        }
        
        label {
            display: block;
            margin-bottom: 5px;
            font-weight: bold;
        }
        
        input {
            width: 100%;
            padding: 10px;
            border: 1px solid #ddd;
            border-radius: 5px;
            font-size: 1rem;
        }
        
        body.dark-mode input {
            background: #444;
            color: white;
            border-color: #555;
        }
        
        .error {
            color: #ff3860;
            font-size: 0.9rem;
            margin-top: 5px;
            display: none;
        }
        
        .success {
            color: #4CAF50;
            font-size: 0.9rem;
            margin-top: 5px;
            display: none;
        }
        
        button[type="submit"] {
            background: #4CAF50;
            color: white;
            border: none;
            padding: 12px 20px;
            border-radius: 5px;
            cursor: pointer;
            font-size: 1.1rem;
            width: 100%;
        }
        
        button[type="submit"]:hover {
            background: #3e8e41;
        }
        
        /* Tabbed Interface */
        .tabs {
            display: flex;
            margin-bottom: 20px;
        }
        
        .tab {
            padding: 10px 20px;
            cursor: pointer;
            background: #f1f1f1;
            border: 1px solid #ddd;
            border-bottom: none;
            border-radius: 5px 5px 0 0;
            margin-right: 5px;
        }
        
        body.dark-mode .tab {
            background: #444;
            border-color: #555;
        }
        
        .tab.active {
            background: #4CAF50;
            color: white;
        }
        
        .tab-content {
            border: 1px solid #ddd;
            border-top: none;
            padding: 20px;
            border-radius: 0 0 5px 5px;
        }
        
        body.dark-mode .tab-content {
            border-color: #555;
        }
        
        .tab-pane {
            display: none;
        }
        
        .tab-pane.active {
            display: block;
        }
    </style>
</head>
<body>
    <div class="container">
        <header>
            <h1>Interactive Web Page with JavaScript</h1>
            <p>Explore the various interactive features below!</p>
        </header>
        
        <!-- Theme Toggle Button -->
        <button class="theme-toggle" id="themeToggle">Dark Mode</button>
        
        <!-- Counter Game Section -->
        <section id="counterGame">
            <h2>Counter Game</h2>
            <div class="counter-game">
                <div class="counter-value" id="counterValue">0</div>
                <button class="counter-btn" id="decrementBtn">-</button>
                <button class="counter-btn" id="incrementBtn">+</button>
                <button class="counter-btn" id="resetBtn">Reset</button>
            </div>
        </section>
        
        <!-- FAQ Section -->
        <section id="faqSection">
            <h2>Frequently Asked Questions</h2>
            <div class="faq-container">
                <div class="faq-item">
                    <div class="faq-question">
                        <span>What is JavaScript used for?</span>
                        <span class="faq-toggle">+</span>
                    </div>
                    <div class="faq-answer">
                        <p>JavaScript is a versatile programming language primarily used for adding interactivity to web pages. It can manipulate HTML and CSS, handle events, create animations, and communicate with servers.</p>
                    </div>
                </div>
                
                <div class="faq-item">
                    <div class="faq-question">
                        <span>What are JavaScript events?</span>
                        <span class="faq-toggle">+</span>
                    </div>
                    <div class="faq-answer">
                        <p>JavaScript events are actions that occur on web pages, such as clicks, mouse movements, keyboard input, and form submissions. You can use event listeners to execute code in response to these events.</p>
                    </div>
                </div>
                
                <div class="faq-item">
                    <div class="faq-question">
                        <span>What is DOM manipulation?</span>
                        <span class="faq-toggle">+</span>
                    </div>
                    <div class="faq-answer">
                        <p>DOM manipulation refers to using JavaScript to interact with and modify the Document Object Model (DOM) of a web page. This includes changing HTML elements, attributes, styles, and adding or removing elements.</p>
                    </div>
                </div>
            </div>
        </section>
        
        <!-- Tabbed Interface -->
        <section id="tabbedInterface">
            <h2>Tabbed Content</h2>
            <div class="tabs">
                <div class="tab active" data-tab="tab1">Tab 1</div>
                <div class="tab" data-tab="tab2">Tab 2</div>
                <div class="tab" data-tab="tab3">Tab 3</div>
            </div>
            <div class="tab-content">
                <div class="tab-pane active" id="tab1">
                    <h3>Content for Tab 1</h3>
                    <p>This is the content for the first tab. JavaScript allows us to switch between tabs without reloading the page.</p>
                </div>
                <div class="tab-pane" id="tab2">
                    <h3>Content for Tab 2</h3>
                    <p>This is the content for the second tab. Each tab can contain different information while saving space.</p>
                </div>
                <div class="tab-pane" id="tab3">
                    <h3>Content for Tab 3</h3>
                    <p>This is the content for the third tab. Tabbed interfaces are common in modern web design.</p>
                </div>
            </div>
        </section>
        
        <!-- Form Validation Section -->
        <section id="formValidation">
            <h2>Form Validation</h2>
            <form id="userForm">
                <div class="form-group">
                    <label for="name">Name</label>
                    <input type="text" id="name" placeholder="Enter your name">
                    <div class="error" id="nameError">Please enter a valid name (letters and spaces only)</div>
                </div>
                
                <div class="form-group">
                    <label for="email">Email</label>
                    <input type="email" id="email" placeholder="Enter your email">
                    <div class="error" id="emailError">Please enter a valid email address</div>
                </div>
                
                <div class="form-group">
                    <label for="password">Password</label>
                    <input type="password" id="password" placeholder="Enter your password">
                    <div class="error" id="passwordError">Password must be at least 8 characters with uppercase, lowercase, and number</div>
                </div>
                
                <div class="form-group">
                    <label for="confirmPassword">Confirm Password</label>
                    <input type="password" id="confirmPassword" placeholder="Confirm your password">
                    <div class="error" id="confirmPasswordError">Passwords do not match</div>
                </div>
                
                <button type="submit">Submit</button>
                
                <div class="success" id="formSuccess">Form submitted successfully!</div>
            </form>
        </section>
    </div>

    <script>
        // ===== PART 1: JavaScript Event Handling =====
        
        // Theme toggle functionality
        const themeToggle = document.getElementById('themeToggle');
        themeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
            if (document.body.classList.contains('dark-mode')) {
                themeToggle.textContent = 'Light Mode';
            } else {
                themeToggle.textContent = 'Dark Mode';
            }
        });
        
        // ===== PART 2: Building Interactive Elements =====
        
        // Counter game functionality
        const counterValue = document.getElementById('counterValue');
        const incrementBtn = document.getElementById('incrementBtn');
        const decrementBtn = document.getElementById('decrementBtn');
        const resetBtn = document.getElementById('resetBtn');
        
        let count = 0;
        
        incrementBtn.addEventListener('click', function() {
            count++;
            counterValue.textContent = count;
        });
        
        decrementBtn.addEventListener('click', function() {
            count--;
            counterValue.textContent = count;
        });
        
        resetBtn.addEventListener('click', function() {
            count = 0;
            counterValue.textContent = count;
        });
        
        // FAQ accordion functionality
        const faqQuestions = document.querySelectorAll('.faq-question');
        
        faqQuestions.forEach(question => {
            question.addEventListener('click', function() {
                const answer = this.nextElementSibling;
                const toggle = this.querySelector('.faq-toggle');
                
                // Toggle the answer
                answer.classList.toggle('open');
                
                // Change the toggle sign
                if (answer.classList.contains('open')) {
                    toggle.textContent = '-';
                } else {
                    toggle.textContent = '+';
                }
            });
        });
        
        // Tabbed interface functionality
        const tabs = document.querySelectorAll('.tab');
        const tabPanes = document.querySelectorAll('.tab-pane');
        
        tabs.forEach(tab => {
            tab.addEventListener('click', function() {
                const tabId = this.getAttribute('data-tab');
                
                // Remove active class from all tabs and panes
                tabs.forEach(t => t.classList.remove('active'));
                tabPanes.forEach(p => p.classList.remove('active'));
                
                // Add active class to current tab and pane
                this.classList.add('active');
                document.getElementById(tabId).classList.add('active');
            });
        });
        
        // ===== PART 3: Form Validation =====
        
        const userForm = document.getElementById('userForm');
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');
        const confirmPasswordInput = document.getElementById('confirmPassword');
        const nameError = document.getElementById('nameError');
        const emailError = document.getElementById('emailError');
        const passwordError = document.getElementById('passwordError');
        const confirmPasswordError = document.getElementById('confirmPasswordError');
        const formSuccess = document.getElementById('formSuccess');
        
        // Real-time validation
        nameInput.addEventListener('input', function() {
            validateName();
        });
        
        emailInput.addEventListener('input', function() {
            validateEmail();
        });
        
        passwordInput.addEventListener('input', function() {
            validatePassword();
            validateConfirmPassword(); // Also validate confirmation when password changes
        });
        
        confirmPasswordInput.addEventListener('input', function() {
            validateConfirmPassword();
        });
        
        // Form submission validation
        userForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const isNameValid = validateName();
            const isEmailValid = validateEmail();
            const isPasswordValid = validatePassword();
            const isConfirmPasswordValid = validateConfirmPassword();
            
            if (isNameValid && isEmailValid && isPasswordValid && isConfirmPasswordValid) {
                // Form is valid - show success message
                formSuccess.style.display = 'block';
                
                // Hide success message after 3 seconds
                setTimeout(() => {
                    formSuccess.style.display = 'none';
                }, 3000);
                
                // Reset form
                userForm.reset();
            }
        });
        
        // Validation functions
        function validateName() {
            const nameRegex = /^[a-zA-Z\s]+$/;
            if (!nameInput.value.trim()) {
                showError(nameError, 'Name is required');
                return false;
            } else if (!nameRegex.test(nameInput.value)) {
                showError(nameError, 'Please enter a valid name (letters and spaces only)');
                return false;
            } else {
                hideError(nameError);
                return true;
            }
        }
        
        function validateEmail() {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailInput.value.trim()) {
                showError(emailError, 'Email is required');
                return false;
            } else if (!emailRegex.test(emailInput.value)) {
                showError(emailError, 'Please enter a valid email address');
                return false;
            } else {
                hideError(emailError);
                return true;
            }
        }
        
        function validatePassword() {
            const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
            if (!passwordInput.value) {
                showError(passwordError, 'Password is required');
                return false;
            } else if (!passwordRegex.test(passwordInput.value)) {
                showError(passwordError, 'Password must be at least 8 characters with uppercase, lowercase, and number');
                return false;
            } else {
                hideError(passwordError);
                return true;
            }
        }
        
        function validateConfirmPassword() {
            if (!confirmPasswordInput.value) {
                showError(confirmPasswordError, 'Please confirm your password');
                return false;
            } else if (confirmPasswordInput.value !== passwordInput.value) {
                showError(confirmPasswordError, 'Passwords do not match');
                return false;
            } else {
                hideError(confirmPasswordError);
                return true;
            }
        }
        
        function showError(errorElement, message) {
            errorElement.textContent = message;
            errorElement.style.display = 'block';
        }
        
        function hideError(errorElement) {
            errorElement.style.display = 'none';
        }
    </script>
</body>
</html>
