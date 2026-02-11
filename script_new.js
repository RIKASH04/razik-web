// Initialize EmailJS and app settings
document.addEventListener('DOMContentLoaded', function() {
    // Initialize with your EmailJS public key
    emailjs.init({
        publicKey: "BvfkWIZ3hSV7f_Xow"
    });
    
    // Initialize navigation
    initializeNavigation();
    
    // Initialize competition dropdown as disabled
    if (competitionNameInput) {
        competitionNameInput.disabled = true;
    }
});

// Navigation functionality
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    // Handle navigation clicks
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetPage = this.getAttribute('data-page');
            navigateToPage(targetPage);
            
            // Update active nav link
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Close mobile menu if open
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
    
    // Handle hamburger menu
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }
    
    // Handle contact form
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
}

function navigateToPage(pageName) {
    // Hide all pages
    const pages = document.querySelectorAll('.page-container');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // Show target page
    const targetPage = document.getElementById(pageName + '-page');
    if (targetPage) {
        targetPage.classList.add('active');
    }
    
    // Special handling for scoring page
    if (pageName === 'scoring') {
        const scoringContainer = document.getElementById('scoring-container');
        if (scoringContainer) {
            scoringContainer.classList.remove('hidden');
        }
    }
}

function handleContactForm(e) {
    e.preventDefault();
    
    const name = document.getElementById('contact-name').value;
    const email = document.getElementById('contact-email').value;
    const subject = document.getElementById('contact-subject').value;
    const message = document.getElementById('contact-message').value;
    
    // Here you could integrate with EmailJS or another service
    alert(`Thank you ${name}! Your message has been received. We'll get back to you soon.`);
    
    // Reset form
    e.target.reset();
}

function logout() {
    // Hide scoring container
    const scoringContainer = document.getElementById('scoring-container');
    if (scoringContainer) {
        scoringContainer.classList.add('hidden');
    }
    
    // Navigate back to login page
    navigateToPage('login');
    
    // Reset login form
    const passwordInput = document.getElementById('password');
    const errorMessage = document.getElementById('error-message');
    if (passwordInput) passwordInput.value = '';
    if (errorMessage) errorMessage.style.display = 'none';
    
    // Reset scoring form
    resetScoringForm();
}

// DOM Elements
const loginContainer = document.getElementById('login-container');
const scoringContainer = document.getElementById('scoring-container');
const passwordInput = document.getElementById('password');
const errorMessage = document.getElementById('error-message');
const loginBtn = document.getElementById('login-btn');
const logoImage = document.getElementById('logo-image');
const ageCategorySelect = document.getElementById('age-category');
const competitionNameInput = document.getElementById('competition-name');
const participantCountInput = document.getElementById('participant-count');
const generateBtn = document.getElementById('generate-btn');
const participantsContainer = document.getElementById('participants-container');
const submitBtn = document.getElementById('submit-btn');
const resultsContainer = document.getElementById('results-container');
const resultsTableContainer = document.getElementById('results-table-container');
const sendEmailBtn = document.getElementById('send-email-btn');
const newScoringBtn = document.getElementById('new-scoring-btn');
const successMessage = document.getElementById('success-message');
const successOkBtn = document.getElementById('success-ok-btn');

// Competition categories mapping
const COMPETITION_CATEGORIES = {
    'Kiddies': [
        'FATHIHA RECITING',
        'STORY TELLING',
        'MALAYALAM SONG',
        'GROUP SONG'
    ],
    'Sub Junior': [
        'KIRATH',
        'MALAYALAM SPEECH',
        'GROUP SONG',
        'ARABIC SONG',
        'KANNADA SPEECH',
        'MADH HUNNEBI SONG',
        'MALAYALAM SONG',
        'URDU SONG'
    ],
    'Junior': [
        'KIRATH',
        'KANNADA SONG',
        'KANNADA SPEECH',
        'ARABIC SONG',
        'GROUP SONG',
        'MALAYALAM SPEECH'
    ],
    'Senior': [
        'MALAYALAM SONG',
        'URDU SONG',
        'KATHA PRASANGA',
        'MAPILAPATT',
        'KANNADA SPEECH',
        'URDU SPEECH',
        'KANNADA SONG',
        'ENGLISH SPEECH'
    ],
    'General': [
        'MASHUP',
        'BURDHA',
        'MOULID'
    ]
};

// Constants
const CORRECT_PASSWORD = 'WEB';

// Event Listeners
if (loginBtn) {
    loginBtn.addEventListener('click', handleLogin);
}

if (passwordInput) {
    passwordInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleLogin();
        }
    });
}

// Add event listener for age category change
if (ageCategorySelect) {
    ageCategorySelect.addEventListener('change', updateCompetitionOptions);
}

// Logo upload functionality
if (logoImage) {
    logoImage.addEventListener('click', function() {
        const fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.accept = 'image/*';
        fileInput.style.display = 'none';
        
        fileInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    logoImage.src = event.target.result;
                    // Store the logo in localStorage for persistence
                    localStorage.setItem('userLogo', event.target.result);
                };
                reader.readAsDataURL(file);
            }
        });
        
        document.body.appendChild(fileInput);
        fileInput.click();
        document.body.removeChild(fileInput);
    });
    
    // Load saved logo if exists
    const savedLogo = localStorage.getItem('userLogo');
    if (savedLogo) {
        logoImage.src = savedLogo;
    }
}

if (generateBtn) {
    generateBtn.addEventListener('click', generateParticipantInputs);
}

if (participantCountInput) {
    participantCountInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            generateParticipantInputs();
        }
    });
}

if (submitBtn) {
    submitBtn.addEventListener('click', handleSubmit);
}

if (sendEmailBtn) {
    sendEmailBtn.addEventListener('click', sendEmail);
}

if (newScoringBtn) {
    newScoringBtn.addEventListener('click', resetScoringForm);
}

if (successOkBtn) {
    successOkBtn.addEventListener('click', hideSuccessMessage);
}

// Functions
function handleLogin() {
    const password = passwordInput.value.trim();
    
    if (password === CORRECT_PASSWORD) {
        // Correct password - navigate to scoring page
        navigateToPage('scoring');
        
        // Show scoring container
        setTimeout(() => {
            if (scoringContainer) {
                scoringContainer.classList.remove('hidden');
            }
        }, 100);
        
        // Clear password field
        passwordInput.value = '';
        if (errorMessage) {
            errorMessage.style.display = 'none';
        }
    } else {
        // Incorrect password
        if (errorMessage) {
            errorMessage.style.display = 'flex';
        }
        if (passwordInput) {
            passwordInput.classList.add('invalid-input');
            
            setTimeout(() => {
                passwordInput.classList.remove('invalid-input');
            }, 500);
        }
    }
}

function generateParticipantInputs() {
    const count = parseInt(participantCountInput.value);
    
    if (isNaN(count) || count < 1 || count > 100) {
        participantCountInput.classList.add('invalid-input');
        setTimeout(() => {
            participantCountInput.classList.remove('invalid-input');
        }, 500);
        return;
    }
    
    participantsContainer.innerHTML = '';
    
    for (let i = 1; i <= count; i++) {
        const row = document.createElement('div');
        row.className = 'participant-row';
        row.style.animationDelay = `${i * 0.05}s`;
        
        row.innerHTML = `
            <label for="participant-${i}">Code Number ${i}</label>
            <input type="number" id="participant-${i}" class="mark-input" min="0" max="100" placeholder="Mark out of 100" required>
        `;
        
        participantsContainer.appendChild(row);
    }
    
    // Add event listeners to validate marks
    const markInputs = document.querySelectorAll('.mark-input');
    markInputs.forEach(input => {
        input.addEventListener('input', validateMark);
        input.addEventListener('blur', validateMark);
    });
    
    if (submitBtn) {
        submitBtn.disabled = false;
    }
}

function validateMark(e) {
    const input = e.target;
    const value = parseInt(input.value);
    
    if (isNaN(value) || value < 0 || value > 100) {
        input.classList.add('invalid-input');
    } else {
        input.classList.remove('invalid-input');
    }
    
    // Check if all inputs are valid
    const invalidInputs = document.querySelectorAll('.mark-input.invalid-input');
    if (submitBtn) {
        submitBtn.disabled = invalidInputs.length > 0;
    }
}

function handleSubmit() {
    const ageCategory = ageCategorySelect.value;
    const competitionName = competitionNameInput.value;
    const markInputs = document.querySelectorAll('.mark-input');
    
    // Validate all fields
    if (!ageCategory || !competitionName) {
        if (!ageCategory) ageCategorySelect.classList.add('invalid-input');
        if (!competitionName) competitionNameInput.classList.add('invalid-input');
        
        setTimeout(() => {
            ageCategorySelect.classList.remove('invalid-input');
            competitionNameInput.classList.remove('invalid-input');
        }, 500);
        
        return;
    }
    
    let allValid = true;
    const participantScores = [];
    
    markInputs.forEach((input, index) => {
        const value = parseInt(input.value);
        
        if (isNaN(value) || value < 0 || value > 100) {
            input.classList.add('invalid-input');
            allValid = false;
        } else {
            participantScores.push({
                participant: index + 1,
                mark: value
            });
        }
    });
    
    if (!allValid) return;
    
    // Sort participants by mark in descending order
    participantScores.sort((a, b) => b.mark - a.mark);
    
    // Generate results table
    const tableHTML = `
        <table class="results-table">
            <thead>
                <tr>
                    <th colspan="3">
                        <strong>Age Category:</strong> ${ageCategory} | 
                        <strong>Competition:</strong> ${competitionName}
                    </th>
                </tr>
                <tr>
                    <th>Rank</th>
                    <th>Code Number</th>
                    <th>Mark</th>
                </tr>
            </thead>
            <tbody>
                ${participantScores.map((score, index) => `
                    <tr>
                        <td>${index + 1}</td>
                        <td>Code Number ${score.participant}</td>
                        <td>${score.mark}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
    
    resultsTableContainer.innerHTML = tableHTML;
    resultsContainer.classList.remove('hidden');
    
    // Store results data for email
    window.resultsData = {
        ageCategory,
        competitionName,
        participantScores
    };
}

function sendEmail() {
    const { ageCategory, competitionName, participantScores } = window.resultsData;
    
    // Create a simple HTML table for email clients - using most basic HTML for maximum compatibility
    let tableRows = '';
    participantScores.forEach((score, index) => {
        const bgColor = index % 2 === 0 ? '#f2f2f2' : '#ffffff';
        tableRows += `<tr bgcolor="${bgColor}"><td align="center">${index + 1}</td><td align="left">Code Number ${score.participant}</td><td align="center"><b>${score.mark}</b></td></tr>`;
    });
    
    // Format the email content with extremely basic HTML that works in all email clients
    const emailContent = `
    <h2>Judges Scoring Results</h2>
    <p><b>Institution:</b> PA College of Engineering</p>
    <p><b>Age Category:</b> ${ageCategory}</p>
    <p><b>Competition:</b> ${competitionName}</p>
    <table border="1" cellpadding="5" cellspacing="0">
      <tr bgcolor="#667eea">
        <th style="color: white;">Rank</th>
        <th style="color: white;">Participant</th>
        <th style="color: white;">Mark</th>
      </tr>
      ${tableRows}
    </table>
    <p>This is an automated email from PA College of Engineering Judges Scoring System.</p>
    `;
    
    // Prepare EmailJS parameters
    const templateParams = {
        to_email: 'sksbvpadeel6516@gmail.com',
        subject: `Scoring Results: ${competitionName} (${ageCategory})`,
        message: emailContent,  // Using the HTML content directly as the message
        content_type: 'html'  // Explicitly specify HTML content type
    };
    
    // Check if EmailJS is properly configured
    if (emailjs.init.toString().includes('YOUR_EMAILJS_PUBLIC_KEY')) {
        alert('EmailJS is not configured. Please follow the setup guide.');
        console.error('EmailJS configuration missing. Please set up EmailJS according to the guide.');
        return;
    }
    
    // Send the email using EmailJS
    emailjs.send('service_4c7qi3m','template_kgz8zdr', templateParams)
        .then(function(response) {
            console.log('Email sent successfully:', response);
            showSuccessMessage();
        }, function(error) {
            console.error('Email failed to send:', error);
            alert('Failed to send email. Please try again: ' + JSON.stringify(error) + '\n\nPlease check the EmailJS setup guide for instructions.');
        });
}

function showSuccessMessage() {
    successMessage.classList.remove('hidden');
}

function hideSuccessMessage() {
    successMessage.classList.add('hidden');
    resetScoringForm();
}

function resetScoringForm() {
    // Reset form fields
    if (ageCategorySelect) ageCategorySelect.value = '';
    if (competitionNameInput) {
        competitionNameInput.innerHTML = '<option value="" disabled selected>Select Competition</option>';
        competitionNameInput.disabled = true;
    }
    if (participantCountInput) participantCountInput.value = '';
    if (participantsContainer) participantsContainer.innerHTML = '';
    if (resultsContainer) resultsContainer.classList.add('hidden');
    if (submitBtn) submitBtn.disabled = true;
    
    // Clear stored results
    window.resultsData = null;
}

// Function to update competition options based on selected age category
function updateCompetitionOptions() {
    const selectedCategory = ageCategorySelect.value;
    
    // Clear current options
    competitionNameInput.innerHTML = '<option value="" disabled selected>Select Competition</option>';
    
    // If no category is selected, disable the competition dropdown
    if (!selectedCategory) {
        competitionNameInput.disabled = true;
        return;
    }
    
    // Get competitions for the selected category
    const competitions = COMPETITION_CATEGORIES[selectedCategory] || [];
    
    // Add options to the dropdown
    competitions.forEach(competition => {
        const option = document.createElement('option');
        option.value = competition;
        option.textContent = competition;
        competitionNameInput.appendChild(option);
    });
    
    // Enable the competition dropdown
    competitionNameInput.disabled = false;
}
