document.addEventListener('DOMContentLoaded', () => {
    auth.checkAuth();
    const session = auth.getSession();
    if (!session) return;

    const avatarEl = document.getElementById('user-avatar');
    if(avatarEl) avatarEl.src = session.avatar;

    generateBottomNav(session.role);

    const widgetsEl = document.getElementById('dashboard-widgets');
    if (widgetsEl) {
        generateDashboardContent(session.role);
    }
});

function generateBottomNav(role) {
    const navEl = document.getElementById('bottom-nav');
    if (!navEl) return;

    const menus = {
        pm: [
            { icon: 'fa-house', text: 'Home', link: 'dashboard.html' },
            { icon: 'fa-building', text: 'Projects', link: 'projects.html' },
            { icon: 'fa-list-check', text: 'Tasks', link: 'tasks.html' },
            { icon: 'fa-user', text: 'Profile', link: 'profile.html' }
        ],
        engineer: [
            { icon: 'fa-house', text: 'Home', link: 'dashboard.html' },
            { icon: 'fa-list-check', text: 'Tasks', link: 'tasks.html' },
            { icon: 'fa-qrcode', text: 'Scan', link: 'qr-workflow.html' },
            { icon: 'fa-user', text: 'Profile', link: 'profile.html' }
        ],
        client: [
            { icon: 'fa-house', text: 'Home', link: 'dashboard.html' },
            { icon: 'fa-building', text: 'Projects', link: 'projects.html' },
            { icon: 'fa-folder-open', text: 'Docs', link: 'documents.html' },
            { icon: 'fa-user', text: 'Profile', link: 'profile.html' }
        ],
        vendor: [
            { icon: 'fa-house', text: 'Home', link: 'dashboard.html' },
            { icon: 'fa-truck-fast', text: 'Deliveries', link: 'materials.html' },
            { icon: 'fa-file-invoice', text: 'Invoices', link: '#' },
            { icon: 'fa-user', text: 'Profile', link: 'profile.html' }
        ]
    };

    const roleMenu = menus[role] || menus['pm'];
    const currentPage = window.location.pathname.split('/').pop() || 'dashboard.html';

    let html = `<div class="flex justify-around items-center w-full bg-white border-t border-gray-200 pb-2 pt-2 px-2 shadow-[0_-5px_15px_-10px_rgba(0,0,0,0.05)]">`;

    roleMenu.forEach(item => {
        const isActive = item.link === currentPage;
        const colorClass = isActive ? 'text-amber-500' : 'text-gray-400 hover:text-gray-600';
        html += `
            <a href="${item.link}" class="flex flex-col items-center p-2 min-w-[64px] transition-colors ${colorClass}">
                <i class="fa-solid ${item.icon} text-xl mb-1 ${isActive ? 'scale-110 drop-shadow-sm' : ''} transition-transform"></i>
                <span class="text-[10px] font-bold uppercase tracking-wider">${item.text}</span>
            </a>
        `;
    });

    html += `</div>`;
    navEl.innerHTML = html;
}

function generateDashboardContent(role) {
    const widgetsEl = document.getElementById('dashboard-widgets');
    const mainModEl = document.getElementById('main-module');
    const sideModEl = document.getElementById('side-module');

    setTimeout(() => {
        if (role === 'pm') {
            widgetsEl.innerHTML = `
                ${createWidget('Projects', '12', 'fa-building', 'blue')}
                ${createWidget('Tasks', '148', 'fa-list-check', 'amber')}
                ${createWidget('Budget', '$28M', 'fa-dollar-sign', 'emerald')}
                ${createWidget('Team', '342', 'fa-users', 'purple')}
            `;

            mainModEl.innerHTML = `
                <div class="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-6">
                    <div class="flex justify-between items-center mb-4">
                        <h3 class="font-bold text-gray-900">Progress</h3>
                        <a href="reports.html" class="text-xs text-amber-500 font-bold">View All</a>
                    </div>
                    <canvas id="mainChart" height="200"></canvas>
                </div>
                
                <div class="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                    <h3 class="font-bold text-gray-900 mb-4">Recent Leads</h3>
                    <div class="space-y-4">
                        <div class="flex justify-between items-center pb-3 border-b border-gray-50">
                            <div><p class="font-bold text-sm text-gray-900">Apex Corp</p><p class="text-xs text-gray-500">Skyline Tower</p></div>
                            <span class="bg-blue-100 text-blue-700 px-2 py-1 rounded text-[10px] font-bold">Negotiation</span>
                        </div>
                        <div class="flex justify-between items-center">
                            <div><p class="font-bold text-sm text-gray-900">BlueWave Ltd</p><p class="text-xs text-gray-500">Oceanview Res</p></div>
                            <span class="bg-emerald-100 text-emerald-700 px-2 py-1 rounded text-[10px] font-bold">Won</span>
                        </div>
                    </div>
                </div>
            `;

            sideModEl.innerHTML = `
                <div class="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mt-6">
                    <h3 class="font-bold text-gray-900 mb-4">Critical Alerts</h3>
                    <div class="space-y-3">
                        <div class="flex gap-3 items-center p-3 bg-red-50 rounded-xl border border-red-100">
                            <div class="bg-red-500 text-white w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"><i class="fa-solid fa-triangle-exclamation text-xs"></i></div>
                            <div>
                                <p class="text-xs font-bold text-gray-900">Concrete Delay</p>
                                <p class="text-[10px] text-gray-600">Vendor delayed 2 days.</p>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="bg-gray-900 rounded-2xl p-6 shadow-lg text-white mt-6 relative overflow-hidden group">
                    <div class="absolute right-0 top-0 opacity-10 transform scale-150"><i class="fa-solid fa-qrcode text-6xl"></i></div>
                    <h3 class="text-md font-bold mb-1 relative z-10">Scan QR Code</h3>
                    <p class="text-xs text-gray-400 mb-4 relative z-10">Site inspection check-in</p>
                    <a href="qr-workflow.html" class="inline-block bg-amber-500 text-gray-900 font-bold px-4 py-2 rounded-lg relative z-10 text-sm w-full text-center">Open Scanner</a>
                </div>
            `;
            initChart();

        } else if (role === 'client') {
             widgetsEl.innerHTML = `
                ${createWidget('Progress', '75%', 'fa-bars-progress', 'blue')}
                ${createWidget('Spent', '$11M', 'fa-wallet', 'emerald')}
                ${createWidget('Pending', '2', 'fa-file-signature', 'amber')}
                ${createWidget('Updates', '3', 'fa-camera', 'purple')}
            `;
            mainModEl.innerHTML = `<div class="bg-white rounded-2xl p-5 shadow-sm border border-gray-100"><h3 class="font-bold text-gray-900 mb-4">Timeline</h3><p class="text-sm text-gray-500">Foundation Completed - May 15</p></div>`;
            sideModEl.innerHTML = '';
        } else {
            widgetsEl.innerHTML = `${createWidget('Welcome', session.name, 'fa-user', 'blue')}`;
            mainModEl.innerHTML = `<div class="p-5"><p class="text-sm text-gray-500">Generic view.</p></div>`;
            sideModEl.innerHTML = '';
        }
    }, 300);
}

function createWidget(title, value, icon, color) {
    const bgColors = {
        blue: 'bg-blue-100 text-blue-600',
        amber: 'bg-amber-100 text-amber-600',
        emerald: 'bg-emerald-100 text-emerald-600',
        purple: 'bg-purple-100 text-purple-600'
    };
    const iconBg = bgColors[color] || bgColors.blue;

    return `
        <div class="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex flex-col justify-center items-center text-center">
            <div class="w-10 h-10 rounded-full flex items-center justify-center ${iconBg} mb-2">
                <i class="fa-solid ${icon}"></i>
            </div>
            <h4 class="text-xl font-bold text-gray-900 leading-tight">${value}</h4>
            <p class="text-[10px] font-bold text-gray-400 uppercase tracking-wide mt-1">${title}</p>
        </div>
    `;
}

function initChart() {
    const ctx = document.getElementById('mainChart');
    if (ctx) {
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
                datasets: [
                    { label: 'Planned', data: [15, 30, 45, 60, 75], backgroundColor: '#e5e7eb', borderRadius: 4 },
                    { label: 'Actual', data: [14, 28, 40, 58, 75], backgroundColor: '#F59E0B', borderRadius: 4 }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: { beginAtZero: true, max: 100, grid: { borderDash: [4, 4] }, ticks: { font: {size: 10}} },
                    x: { grid: { display: false }, ticks: { font: {size: 10}} }
                }
            }
        });
    }
}
