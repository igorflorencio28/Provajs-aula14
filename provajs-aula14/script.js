// Elementos do DOM
const fetchButton = document.getElementById('fetchButton');
const clearButton = document.getElementById('clearButton');
const resultsDiv = document.getElementById('results');
const loadingDiv = document.getElementById('loading');
const errorDiv = document.getElementById('error');

// URL da API pública
const API_URL = 'https://jsonplaceholder.typicode.com/users';

/**
 * Função para exibir mensagens de erro
 */
function showError(message) {
    errorDiv.textContent = message;
    errorDiv.classList.remove('hidden');
    loadingDiv.classList.add('hidden');
}

/**
 * Função para ocultar mensagens de erro
 */
function hideError() {
    errorDiv.classList.add('hidden');
}

/**
 * Função para exibir o estado de carregamento
 */
function showLoading() {
    loadingDiv.classList.remove('hidden');
    hideError();
    resultsDiv.innerHTML = '';
}

/**
 * Função para ocultar o estado de carregamento
 */
function hideLoading() {
    loadingDiv.classList.add('hidden');
}

/**
 * Função para limpar os resultados
 */
function clearResults() {
    resultsDiv.innerHTML = '';
    hideError();
    hideLoading();
}

/**
 * Função para criar um card de usuário
 */
function createUserCard(user) {
    const card = document.createElement('div');
    card.className = 'user-card';

    const name = document.createElement('h3');
    name.textContent = user.name;

    const username = document.createElement('div');
    username.className = 'user-info';
    username.innerHTML = '<strong>Username:</strong> <span>' + user.username + '</span>';

    const email = document.createElement('div');
    email.className = 'user-info';
    email.innerHTML = '<strong>Email:</strong> <span>' + user.email + '</span>';

    const phone = document.createElement('div');
    phone.className = 'user-info';
    phone.innerHTML = '<strong>Telefone:</strong> <span>' + user.phone + '</span>';

    const website = document.createElement('div');
    website.className = 'user-info';
    website.innerHTML = '<strong>Website:</strong> <span>' + user.website + '</span>';

    const address = document.createElement('div');
    address.className = 'user-info';
    const fullAddress = `${user.address.street}, ${user.address.suite} - ${user.address.city}, ${user.address.zipcode}`;
    address.innerHTML = '<strong>Endereço:</strong> <span>' + fullAddress + '</span>';

    const company = document.createElement('div');
    company.className = 'user-info';
    company.innerHTML = '<strong>Empresa:</strong> <span>' + user.company.name + '</span>';

    card.appendChild(name);
    card.appendChild(username);
    card.appendChild(email);
    card.appendChild(phone);
    card.appendChild(website);
    card.appendChild(address);
    card.appendChild(company);

    return card;
}

/**
 * Função para exibir os dados dos usuários
 */
function displayUsers(users) {
    hideLoading();
    hideError();

    if (!users || users.length === 0) {
        resultsDiv.innerHTML = `
            <div class="empty-state">
                <p>Nenhum usuário encontrado.</p>
            </div>
        `;
        return;
    }

    // Limpar resultados anteriores
    resultsDiv.innerHTML = '';

    // Criar e adicionar cards para cada usuário
    users.forEach(user => {
        const userCard = createUserCard(user);
        resultsDiv.appendChild(userCard);
    });
}

/**
 * Função principal para buscar dados da API
 */
async function fetchUsers() {
    try {
        showLoading();

        // Realizar requisição HTTP usando fetch
        const response = await fetch(API_URL, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            }
        });

        // Verificar se a resposta foi bem-sucedida
        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status} - ${response.statusText}`);
        }

        // Converter a resposta para JSON
        const data = await response.json();

        // Exibir os dados processados
        displayUsers(data);

    } catch (error) {
        // Tratamento de erros
        console.error('Erro ao buscar dados:', error);
        
        let errorMessage = 'Erro ao buscar os dados.';
        
        if (error instanceof TypeError && error.message.includes('fetch')) {
            errorMessage = 'Erro de conexão. Verifique sua conexão com a internet ou a API não está respondendo.';
        } else if (error.message.includes('HTTP')) {
            errorMessage = `Erro na requisição: ${error.message}`;
        } else {
            errorMessage = 'Erro ao processar os dados da API. Tente novamente mais tarde.';
        }

        showError(errorMessage);
    }
}

// Event Listeners
fetchButton.addEventListener('click', fetchUsers);
clearButton.addEventListener('click', clearResults);

// Buscar dados automaticamente ao carregar a página (opcional)
// fetchUsers();
