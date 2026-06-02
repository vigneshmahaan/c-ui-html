// Mock Authentication logic for Prototype
const auth = {
    login: (role, portal) => {
        const userSession = {
            role: role,
            portal: portal,
            name: role === 'pm' ? 'Sarah Connor' : (role === 'client' ? 'Mr. Anderson' : 'John Doe'),
            avatar: `https://ui-avatars.com/api/?name=${role}&background=F59E0B&color=fff`,
            timestamp: new Date().getTime()
        };
        localStorage.setItem('erp_session', JSON.stringify(userSession));
        window.location.href = 'dashboard.html';
    },
    logout: () => {
        localStorage.removeItem('erp_session');
        window.location.href = 'login.html';
    },
    getSession: () => {
        const session = localStorage.getItem('erp_session');
        return session ? JSON.parse(session) : null;
    },
    checkAuth: () => {
        const session = auth.getSession();
        const currentPath = window.location.pathname;
        const isPublicPage = currentPath.endsWith('login.html') || 
                             currentPath.endsWith('index.html') || 
                             currentPath.endsWith('portal-selection.html') || 
                             currentPath.endsWith('onboarding.html') ||
                             currentPath === '/' || 
                             currentPath === '';
                             
        if (!session && !isPublicPage) {
            window.location.href = 'login.html';
        }
    }
};

// Auto-check on protected pages (uncomment in prod-like testing)
// auth.checkAuth();
