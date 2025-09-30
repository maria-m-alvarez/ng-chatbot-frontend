export const environment = {
    production: true,
    apiBaseUrl: '/api',
    
    allowUserRegistration: false,
    allowSimulatedLogin: false,
    allowFileUpload: false,
    allowSidebar: true,
    allowDocumentChat: false,

    simulateLogins: {
      'admin@minsait.com': { password: 'admin@minsait.com', role: 'admin' },
      'moderator@minsait.com': { password: 'moderator@minsait.com', role: 'moderator' },
      'user@minsait.com': { password: 'user@minsait.com', role: 'user' }
    } as Record<string, { password: string; role: string }>,

    CHAT_MODE_RAG: 0,
    CHAT_MODE_ONLINE: 1,
    
};