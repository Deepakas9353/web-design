/* Chart.js Global Config */
Chart.defaults.font.family = "'Inter', sans-serif";
Chart.defaults.color = '#64748b';

/* Chart Data & Initialization */
window.salesChartInstance = null;
window.productChartInstance = null;

// Tab Switching Logic
window.switchTab = function (tabName) {
    // Handle Navigation Items Highlighting
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        if (item.getAttribute('onclick').includes(tabName)) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    // Show/Hide Sections
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    const activeSection = document.getElementById(tabName);
    if (activeSection) {
        activeSection.classList.add('active');

        // Trigger Chart Resize if Dashboard is shown
        if (tabName === 'dashboard' && window.salesChartInstance && window.productChartInstance) {
            setTimeout(() => {
                window.salesChartInstance.resize();
                window.productChartInstance.resize();
            }, 50);
        }
    }
};

/* Initialize Dashboard Charts */
document.addEventListener('DOMContentLoaded', function () {
    // 1. Revenue Trends Chart (Line)
    const ctxSales = document.getElementById('salesChart').getContext('2d');

    // Gradient Fill for Line Chart
    const gradientSales = ctxSales.createLinearGradient(0, 0, 0, 400);
    gradientSales.addColorStop(0, 'rgba(59, 130, 246, 0.5)'); // Blue start
    gradientSales.addColorStop(1, 'rgba(59, 130, 246, 0.0)'); // Blue end

    window.salesChartInstance = new Chart(ctxSales, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Revenue ($)',
                data: [1200, 1900, 3000, 5000, 2300, 3400, 4500],
                borderColor: '#3b82f6', // Bright Blue
                backgroundColor: gradientSales,
                borderWidth: 3,
                tension: 0.4, // Smooth curve
                fill: true,
                pointBackgroundColor: '#ffffff',
                pointBorderColor: '#3b82f6',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: '#1e293b',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    padding: 10,
                    cornerRadius: 8,
                    displayColors: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: '#f1f5f9',
                        borderDash: [5, 5]
                    },
                    ticks: {
                        callback: function (value) {
                            return '$' + value;
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });

    // 2. Sales Distribution Chart (Doughnut)
    const ctxProduct = document.getElementById('productChart').getContext('2d');
    window.productChartInstance = new Chart(ctxProduct, {
        type: 'doughnut',
        data: {
            labels: ['Printing', 'Binding', 'Design', 'Supplies'],
            datasets: [{
                data: [45, 25, 20, 10],
                backgroundColor: [
                    '#3b82f6', // Blue
                    '#8b5cf6', // Violet
                    '#10b981', // Emerald
                    '#f59e0b'  // Amber
                ],
                borderWidth: 0,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        usePointStyle: true,
                        padding: 20,
                        font: {
                            size: 12
                        }
                    }
                }
            },
            cutout: '70%'
        }
    });

    // Date Time Update
    function updateDateTime() {
        const now = new Date();
        const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
        document.getElementById('datetime-display').textContent = now.toLocaleDateString('en-US', options);
    }
    setInterval(updateDateTime, 1000);
    updateDateTime();
});

// Search Filter Function
function filterContent() {
    const searchInput = document.getElementById('global-search').value.toLowerCase();
    const activeSection = document.querySelector('.content-section.active');

    if (!activeSection) return;

    // Filter Stats Cards
    const statCards = activeSection.querySelectorAll('.stat-card');
    if (statCards) {
        statCards.forEach(card => {
            const text = card.textContent.toLowerCase();
            if (text.includes(searchInput)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }

    // Filter Chart Boxes
    const chartBoxes = activeSection.querySelectorAll('.chart-box');
    if (chartBoxes) {
        chartBoxes.forEach(box => {
            const text = box.textContent.toLowerCase();
            if (text.includes(searchInput)) {
                box.style.display = 'block';
            } else {
                box.style.display = 'none';
            }
        });
    }

    // Filter Table Rows
    const tableRows = activeSection.querySelectorAll('table tbody tr');
    if (tableRows) {
        tableRows.forEach(row => {
            const text = row.textContent.toLowerCase();
            if (text.includes(searchInput)) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        });
    }
}

/* QR Code Modal Logic */
window.openQrModal = function () {
    const modal = document.getElementById('qr-modal');
    modal.style.display = 'flex';
}

window.closeQrModal = function () {
    const modal = document.getElementById('qr-modal');
    modal.style.display = 'none';
}

window.downloadQrCode = async function () {
    const qrImageSrc = "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=XPCO9353";
    try {
        const response = await fetch(qrImageSrc);
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.href = url;
        link.download = 'shop-qr-code.png';
        document.body.appendChild(link);
        link.click();

        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
    } catch (error) {
        console.error('Download failed:', error);
        alert('Could not download QR code. Please try again.');
    }
}

// Close modal when clicking outside
window.onclick = function (event) {
    const modal = document.getElementById('qr-modal');
    if (event.target == modal) {
        window.closeQrModal();
    }
}

// Close modal on Escape key
document.addEventListener('keydown', function (event) {
    if (event.key === "Escape") {
        window.closeQrModal();
    }
});

// AI Stat Reveal Logic
window.toggleStat = function (btn) {
    const card = btn.closest('.stat-card');
    const valueElement = card.querySelector('.stat-value');

    // Toggle active state
    btn.classList.toggle('active');

    // Toggle visibility
    if (btn.classList.contains('active')) {
        valueElement.classList.remove('hidden-stat');
    } else {
        valueElement.classList.add('hidden-stat');
    }
}
