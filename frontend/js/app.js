const API_BASE = "http://localhost:8000/api";
let authToken = localStorage.getItem("authToken");

// Configurações da aplicação
const CONFIG = {
    API_TIMEOUT: 10000,
    ANIMATION_DURATION: 300,
    DEBOUNCE_DELAY: 500
};

// Atualizar status de autenticação com animações
function updateAuthStatus() {
    const statusDiv = document.getElementById("authStatus");
    const statusText = document.getElementById("authStatusText");
    const logoutBtn = document.getElementById("logoutBtn");
    const testBtn = document.getElementById("testAuthBtn");

    // Animação de transição
    statusDiv.style.transform = "scale(0.95)";
    setTimeout(() => {
        if (authToken) {
            statusDiv.className = "status-badge authenticated";
            statusText.textContent = "Autenticado";
            logoutBtn.style.display = "inline-flex";
            testBtn.innerHTML = '<i class="fas fa-user-check"></i> Verificar Autenticação';
            testBtn.disabled = false;
        } else {
            statusDiv.className = "status-badge not-authenticated";
            statusText.textContent = "Não autenticado";
            logoutBtn.style.display = "none";
            testBtn.innerHTML = '<i class="fas fa-user-check"></i> Verificar Autenticação';
            testBtn.disabled = true;
        }
        statusDiv.style.transform = "scale(1)";
    }, 150);

    // Atualizar Base URL se o elemento existir
    const baseUrlElement = document.getElementById("baseUrl");
    if (baseUrlElement) {
        baseUrlElement.textContent = API_BASE;
    }
}

// Mostrar resposta com animações avançadas
function showResponse(elementId, data, type = "info") {
    const element = document.getElementById(elementId);
    const formattedData = JSON.stringify(data, null, 2);

    // Preparar elemento
    element.textContent = formattedData;
    element.className = `response ${type}`;
    element.style.display = "block";
    element.style.opacity = "0";
    element.style.transform = "translateY(20px) scale(0.95)";

    // Animação de entrada com stagger
    setTimeout(() => {
        element.style.transition = `all ${CONFIG.ANIMATION_DURATION}ms cubic-bezier(0.34, 1.56, 0.64, 1)`;
        element.style.opacity = "1";
        element.style.transform = "translateY(0) scale(1)";
    }, 50);

    // Highlight JSON com delay
    setTimeout(() => {
        highlightJSON(element, formattedData);
    }, CONFIG.ANIMATION_DURATION);

    // Feedback tátil
    if (navigator.vibrate) {
        navigator.vibrate(50);
    }
}

// Esconder resposta com animação
function hideResponse(elementId) {
    const element = document.getElementById(elementId);
    element.style.transition = `all ${CONFIG.ANIMATION_DURATION}ms ease`;
    element.style.opacity = "0";
    element.style.transform = "translateY(-20px) scale(0.95)";
    setTimeout(() => {
        element.style.display = "none";
    }, CONFIG.ANIMATION_DURATION);
}

// Highlight JSON syntax com cores melhoradas
function highlightJSON(element, json) {
    try {
        const parsed = JSON.parse(json);
        const highlighted = syntaxHighlight(parsed);
        element.innerHTML = highlighted;
    } catch (e) {
        element.textContent = json;
    }
}

// Syntax highlighting aprimorado
function syntaxHighlight(json) {
    if (typeof json != 'string') {
        json = JSON.stringify(json, undefined, 2);
    }
    json = json.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return json.replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g, function (match) {
        let cls = 'json-number';
        if (/^"/.test(match)) {
            if (/:$/.test(match)) {
                cls = 'json-key';
            } else {
                cls = 'json-string';
            }
        } else if (/true|false/.test(match)) {
            cls = 'json-boolean';
        } else if (/null/.test(match)) {
            cls = 'json-null';
        }
        return '<span class="' + cls + '">' + match + '</span>';
    });
}

// Fazer request para API com timeout e melhor tratamento de erro
async function apiRequest(endpoint, options = {}) {
    const button = options.button;
    const timeoutId = setTimeout(() => {
        if (button) {
            button.classList.remove('loading');
            button.disabled = false;
        }
        throw new Error('Request timeout');
    }, CONFIG.API_TIMEOUT);

    if (button) {
        button.classList.add('loading');
        button.disabled = true;
    }

    try {
        const response = await fetch(`${API_BASE}${endpoint}`, {
            headers: {
                "Content-Type": "application/json",
                ...(authToken && { Authorization: `Bearer ${authToken}` }),
                ...options.headers,
            },
            ...options,
        });

        clearTimeout(timeoutId);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || `HTTP ${response.status}: ${response.statusText}`);
        }

        return data;
    } catch (error) {
        clearTimeout(timeoutId);
        throw error;
    } finally {
        if (button) {
            button.classList.remove('loading');
            button.disabled = false;
        }
    }
}

// Registrar usuário com validações aprimoradas
document.getElementById("registerForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;

    // Validações
    if (!name || !email || !password) {
        showResponse("registerResponse", { error: "Todos os campos são obrigatórios" }, "error");
        return;
    }

    if (name.length < 2) {
        showResponse("registerResponse", { error: "Nome deve ter pelo menos 2 caracteres" }, "error");
        return;
    }

    if (password.length < 8) {
        showResponse("registerResponse", { error: "A senha deve ter pelo menos 8 caracteres" }, "error");
        return;
    }

    if (!validateEmail(email)) {
        showResponse("registerResponse", { error: "Email inválido" }, "error");
        return;
    }

    const submitBtn = e.target.querySelector('button[type="submit"]');

    try {
        const data = await apiRequest("/register", {
            method: "POST",
            body: JSON.stringify({ name, email, password }),
            button: submitBtn
        });

        showResponse("registerResponse", { ...data, message: "Usuário criado com sucesso! Fazendo login automático..." }, "success");

        // Auto-login após registro
        setTimeout(() => {
            document.getElementById("loginEmail").value = email;
            document.getElementById("loginPassword").value = password;
            document.getElementById("loginForm").dispatchEvent(new Event("submit"));
        }, 2000);

    } catch (error) {
        showResponse("registerResponse", { error: error.message }, "error");
    }
});

// Fazer login com melhor UX
document.getElementById("loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    if (!email || !password) {
        showResponse("loginResponse", { error: "Email e senha são obrigatórios" }, "error");
        return;
    }

    if (!validateEmail(email)) {
        showResponse("loginResponse", { error: "Email inválido" }, "error");
        return;
    }

    const submitBtn = e.target.querySelector('button[type="submit"]');

    try {
        const data = await apiRequest("/login", {
            method: "POST",
            body: JSON.stringify({ email, password }),
            button: submitBtn
        });

        authToken = data.token;
        localStorage.setItem("authToken", authToken);
        updateAuthStatus();

        showResponse("loginResponse", { ...data, message: `Bem-vindo, ${data.user.name}!` }, "success");

        // Preencher campos de registro
        document.getElementById("registerName").value = data.user.name;
        document.getElementById("registerEmail").value = data.user.email;

    } catch (error) {
        showResponse("loginResponse", { error: error.message }, "error");
    }
});

// Testar autenticação com feedback visual
async function testAuth() {
    if (!authToken) {
        showResponse("testAuthResponse", { error: "Não autenticado. Faça login primeiro." }, "error");
        return;
    }

    const testBtn = document.getElementById("testAuthBtn");

    try {
        const data = await apiRequest("/user-auth", { button: testBtn });
        showResponse("testAuthResponse", { ...data, message: "Autenticação verificada com sucesso!" }, "success");
    } catch (error) {
        showResponse("testAuthResponse", { error: error.message }, "error");
    }
}

// Fazer logout com confirmação
async function logout() {
    if (!authToken) return;

    // Confirmação visual
    if (!confirm('Tem certeza que deseja fazer logout?')) {
        return;
    }

    const logoutBtn = document.getElementById("logoutBtn");

    try {
        await apiRequest("/logout", { method: "POST", button: logoutBtn });
        authToken = null;
        localStorage.removeItem("authToken");
        updateAuthStatus();
        hideResponse("testAuthResponse");
        showResponse("loginResponse", { message: "Logout realizado com sucesso!" }, "success");

        // Limpar formulários com animação
        setTimeout(() => {
            document.getElementById("registerForm").reset();
            document.getElementById("loginForm").reset();
        }, 500);

    } catch (error) {
        showResponse("loginResponse", { error: error.message }, "error");
    }
}

// Toggle password visibility com melhor feedback
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const icon = input.parentNode.querySelector('.toggle-password i');

    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
        input.parentNode.querySelector('.toggle-password').title = 'Ocultar senha';
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
        input.parentNode.querySelector('.toggle-password').title = 'Mostrar senha';
    }
}

// Validação de email melhorada
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Validação em tempo real com debounce
let validationTimeout;
function debounceValidation(elementId, validationFn) {
    clearTimeout(validationTimeout);
    validationTimeout = setTimeout(() => {
        const element = document.getElementById(elementId);
        const value = element.value.trim();

        if (value) {
            if (elementId.includes('Email') && !validateEmail(value)) {
                element.style.borderColor = "#f56565";
                element.style.boxShadow = "0 0 0 3px rgba(245, 101, 101, 0.1)";
            } else {
                element.style.borderColor = "#48bb78";
                element.style.boxShadow = "0 0 0 3px rgba(72, 187, 120, 0.1)";
            }
        } else {
            element.style.borderColor = "";
            element.style.boxShadow = "";
        }
    }, CONFIG.DEBOUNCE_DELAY);
}

// Eventos de validação em tempo real
document.getElementById("registerEmail").addEventListener("input", function() {
    debounceValidation("registerEmail");
});

document.getElementById("loginEmail").addEventListener("input", function() {
    debounceValidation("loginEmail");
});

// Atalhos de teclado aprimorados
document.addEventListener("keydown", function(e) {
    // Ctrl/Cmd + Enter para submit
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        if (document.activeElement.closest("#registerForm")) {
            document.getElementById("registerForm").dispatchEvent(new Event("submit"));
        } else if (document.activeElement.closest("#loginForm")) {
            document.getElementById("loginForm").dispatchEvent(new Event("submit"));
        }
    }

    // Escape para limpar
    if (e.key === "Escape") {
        hideResponse("registerResponse");
        hideResponse("loginResponse");
        hideResponse("testAuthResponse");
    }

    // F1 para ajuda
    if (e.key === "F1") {
        e.preventDefault();
        showHelp();
    }
});

// Função de ajuda
function showHelp() {
    const helpMessage = {
        title: "Atalhos de Teclado",
        shortcuts: [
            "Ctrl + Enter: Enviar formulário",
            "Escape: Limpar respostas",
            "F1: Mostrar esta ajuda"
        ],
        tips: [
            "Clique no ícone 👁️ para mostrar/ocultar senhas",
            "As respostas JSON são destacadas com cores",
            "O cache é atualizado automaticamente"
        ]
    };

    showResponse("loginResponse", helpMessage, "info");
    setTimeout(() => hideResponse("loginResponse"), 8000);
}

// Preencher dados de demo
function fillDemoData() {
    document.getElementById("registerName").value = "João Silva";
    document.getElementById("registerEmail").value = "joao@example.com";
    document.getElementById("registerPassword").value = "demo123456";
    document.getElementById("loginEmail").value = "joao@example.com";
    document.getElementById("loginPassword").value = "demo123456";

    showResponse("registerResponse", { message: "Dados de exemplo preenchidos!" }, "info");
    setTimeout(() => hideResponse("registerResponse"), 3000);
}

// Inicialização da aplicação
document.addEventListener("DOMContentLoaded", function() {
    updateAuthStatus();

    // Adicionar estilos para syntax highlighting
    const style = document.createElement('style');
    style.textContent = `
        .json-string { color: #48bb78; font-weight: 500; }
        .json-number { color: #4299e1; font-weight: 600; }
        .json-boolean { color: #ed8936; font-weight: 600; }
        .json-null { color: #ed8936; font-weight: 600; }
        .json-key { color: #e83e8c; font-weight: 700; }
    `;
    document.head.appendChild(style);

    // Verificar conectividade da API
    checkApiConnection();
});

// Verificar conectividade com a API
async function checkApiConnection() {
    try {
        const response = await fetch(`${API_BASE}/user`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                ...(authToken && { Authorization: `Bearer ${authToken}` })
            }
        });

        if (response.status === 401) {
            console.log('✅ API conectada - autenticação necessária');
        } else if (response.ok || response.status === 404) {
            console.log('✅ API conectada e funcionando');
        }
    } catch (error) {
        console.warn('⚠️ API não acessível:', error.message);
        showResponse("loginResponse", {
            warning: "API não está acessível. Verifique se o backend está rodando em http://localhost:8000"
        }, "info");
        setTimeout(() => hideResponse("loginResponse"), 5000);
    }
}
