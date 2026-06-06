window.addEventListener('DOMContentLoaded', function () {

    // =========================
    // MONTHLY CHART
    // =========================
    new Chart(document.getElementById('monthlyChart'), {
        type: 'line',
        data: {
            labels: ['Jan','Feb','Mar','Apr','May','Jun'],
            datasets: [{
                label: 'Applications',
                data: [5,10,8,12,15,20],
                borderColor: '#2563eb',
                backgroundColor: 'rgba(37,99,235,0.1)',
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            plugins: { legend: { display: false } }
        }
    });

    // =========================
    // STATUS CHART
    // =========================
    new Chart(document.getElementById('statusChart'), {
        type: 'doughnut',
        data: {
            labels: ['Accepted','Rejected','Pending'],
            datasets: [{
                data: [8,19,18],
                backgroundColor: ['#22c55e','#ef4444','#f59e0b']
            }]
        }
    });

    // =========================
    // INDUSTRY
    // =========================
    new Chart(document.getElementById('industryChart'), {
        type: 'bar',
        data: {
            labels: ['IT','Business','Engineering'],
            datasets: [{
                data: [20,15,10],
                backgroundColor: '#2563eb'
            }]
        }
    });

    // =========================
    // SUCCESS RATE
    // =========================
    new Chart(document.getElementById('successChart'), {
        type: 'pie',
        data: {
            labels: ['Success','Fail'],
            datasets: [{
                data: [60,40],
                backgroundColor: ['#22c55e','#ef4444']
            }]
        }
    });

    // =========================
    // COMPANY
    // =========================
    new Chart(document.getElementById('companyChart'), {
        type: 'bar',
        data: {
            labels: ['Google','Shopee','Grab'],
            datasets: [{
                data: [10,8,6],
                backgroundColor: '#0ea5e9'
            }]
        }
    });

    // =========================
    // LOCATION (HORIZONTAL)
    // =========================
    new Chart(document.getElementById('locationChart'), {
        type: 'bar',
        data: {
            labels: ['Kuala Lumpur','Selangor','Penang','Johor','Terengganu'],
            datasets: [{
                label: 'Applications',
                data: [18,14,10,7,5],
                backgroundColor: '#2563eb',
                borderRadius: 8
            }]
        },
        options: {
            indexAxis: 'y',
            plugins: {
                legend: { display: false }
            },
            scales: {
                x: { beginAtZero: true }
            }
        }
    });

    // =========================
    // RESPONSE TIME
    // =========================
    new Chart(document.getElementById('responseChart'), {
        type: 'line',
        data: {
            labels: ['Jan','Feb','Mar','Apr','May','Jun'],
            datasets: [{
                label: 'Response Time',
                data: [5,4,6,3,4,2],
                borderColor: '#ef4444',
                backgroundColor: 'rgba(239,68,68,0.1)',
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            plugins: { legend: { display: false } }
        }
    });

    // =========================
    // 🚀 TOAST (ADDED - SAFE)
    // =========================
    function showToast(message) {
        const toast = document.getElementById("toast");

        if (!toast) return; // prevent crash if element not found

        toast.innerText = message;
        toast.classList.add("show");

        setTimeout(() => {
            toast.classList.remove("show");
        }, 2000);
    }

    // OPTIONAL TEST (boleh delete nanti)
    // showToast("Dashboard Loaded ✅");

});