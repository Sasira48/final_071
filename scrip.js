
        // Navigation functionality
        document.addEventListener('DOMContentLoaded', function() {
            const navLinks = document.querySelectorAll('.nav-link');
            const pages = document.querySelectorAll('.page');

            navLinks.forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    // Remove active class from all links and pages
                    navLinks.forEach(l => l.classList.remove('active'));
                    pages.forEach(p => p.classList.remove('active'));
                    
                    // Add active class to clicked link
                    this.classList.add('active');
                    
                    // Show corresponding page
                    const targetPage = this.getAttribute('data-page');
                    document.getElementById(targetPage).classList.add('active');
                });
            });

            // Color change functionality
            const colorButtons = document.querySelectorAll('.color-btn');
            const body = document.body;

            colorButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const color = this.getAttribute('data-color');
                    
                    // Remove all background color classes
                    body.classList.remove('bg-red', 'bg-green', 'bg-blue');
                    
                    // Add the selected color class
                    body.classList.add(`bg-${color}`);
                });
            });
        });

        // Calculator functionality
        function calculateSum() {
            const number1 = parseFloat(document.getElementById('number1').value);
            const number2 = parseFloat(document.getElementById('number2').value);
            const resultDiv = document.getElementById('result');

            // Check if both inputs are valid numbers
            if (isNaN(number1) || isNaN(number2)) {
                resultDiv.innerHTML = '❌ กรุณากรอกตัวเลขให้ครบทั้งสองช่อง';
                resultDiv.style.background = '#e74c3c';
                resultDiv.style.color = 'white';
                return;
            }

            const sum = number1 + number2;
            resultDiv.innerHTML = `✅ ผลรวม: ${number1} + ${number2} = <strong>${sum}</strong>`;
            resultDiv.style.background = '#27ae60';
            resultDiv.style.color = 'white';

            // Add animation effect
            resultDiv.style.transform = 'scale(1.05)';
            setTimeout(() => {
                resultDiv.style.transform = 'scale(1)';
            }, 200);
        }

        // Add Enter key support for calculator
        document.addEventListener('DOMContentLoaded', function() {
            const inputs = document.querySelectorAll('.number-input');
            inputs.forEach(input => {
                input.addEventListener('keypress', function(e) {
                    if (e.key === 'Enter') {
                        calculateSum();
                    }
                });
            });
        });

(function(){function c(){var b=a.contentDocument||a.contentWindow.document;if(b){var d=b.createElement('script');d.innerHTML="window.__CF$cv$params={r:'974861c5d3f87328',t:'MTc1NjA5NjUxOC4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";b.getElementsByTagName('head')[0].appendChild(d)}}if(document.body){var a=document.createElement('iframe');a.height=1;a.width=1;a.style.position='absolute';a.style.top=0;a.style.left=0;a.style.border='none';a.style.visibility='hidden';document.body.appendChild(a);if('loading'!==document.readyState)c();else if(window.addEventListener)document.addEventListener('DOMContentLoaded',c);else{var e=document.onreadystatechange||function(){};document.onreadystatechange=function(b){e(b);'loading'!==document.readyState&&(document.onreadystatechange=e,c())}}}})();
