// Utility functions for localStorage
function getUsers() {
    return JSON.parse(localStorage.getItem('users')) || [];
}

function saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
}

function getBalances() {
    return JSON.parse(localStorage.getItem('balances')) || {};
}

function saveBalances(balances) {
    localStorage.setItem('balances', JSON.stringify(balances));
}

function getCompletedTasks() {
    return JSON.parse(localStorage.getItem('completedTasks')) || {};
}

function saveCompletedTasks(completedTasks) {
    localStorage.setItem('completedTasks', JSON.stringify(completedTasks));
}

function getCurrentUser() {
    return localStorage.getItem('currentUser');
}

function setCurrentUser(email) {
    localStorage.setItem('currentUser', email);
}

function clearCurrentUser() {
    localStorage.removeItem('currentUser');
}

// Registration Logic
if (document.getElementById('registerForm')) {
    document.getElementById('registerForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        const users = getUsers();
        if (users.find(user => user.email === email)) {
            alert('Email already registered!');
            return;
        }

        users.push({ name, email, password });
        saveUsers(users);

        // Initialize balance and completed tasks
        const balances = getBalances();
        balances[email] = 0;
        saveBalances(balances);

        const completedTasks = getCompletedTasks();
        completedTasks[email] = [];
        saveCompletedTasks(completedTasks);

        alert('Registration successful!');
        window.location.href = 'index.html';
    });
}

// Login Logic
if (document.getElementById('loginForm')) {
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        const users = getUsers();
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            setCurrentUser(email);
            window.location.href = 'dashboard.html';
        } else {
            alert('Invalid email or password!');
        }
    });
}

// Dashboard Logic
if (document.getElementById('welcomeMessage')) {
    const currentUser = getCurrentUser();
    if (!currentUser) {
        window.location.href = 'index.html';
    } else {
        const users = getUsers();
        const user = users.find(u => u.email === currentUser);
        document.getElementById('welcomeMessage').textContent = `Welcome, ${user.name}!`;

        const balances = getBalances();
        document.getElementById('balance').textContent = `₹${balances[currentUser] || 0}`;

        const completedTasks = getCompletedTasks();
        const userTasks = completedTasks[currentUser] || [];

        // Task buttons
        for (let i = 1; i <= 5; i++) {
            const btn = document.getElementById(`task${i}`);
            if (userTasks.includes(i)) {
                btn.disabled = true;
                btn.textContent = 'Completed';
            } else {
                btn.addEventListener('click', function() {
                    balances[currentUser] = (balances[currentUser] || 0) + 25;
                    saveBalances(balances);
                    document.getElementById('balance').textContent = `₹${balances[currentUser]}`;

                    userTasks.push(i);
                    saveCompletedTasks(completedTasks);

                    btn.disabled = true;
                    btn.textContent = 'Completed';
                });
            }
        }

        // Logout
        document.getElementById('logoutBtn').addEventListener('click', function() {
            clearCurrentUser();
            window.location.href = 'index.html';
        });
    }
}