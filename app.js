
const userContainer = document.getElementById('user-container');
const searchInput = document.getElementById('search-input');
const loadingState = document.getElementById('loading-state');
const errorState = document.getElementById('error-state');

let usersData = [];

async function fetchUsers() {
  try {
    
    loadingState.classList.remove('hidden');
    errorState.classList.add('hidden');

    await new Promise(resolve => setTimeout(resolve, 2000));

    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    usersData = await response.json();

    renderUsers(usersData);

  } catch (error) {
    console.error('Fetch error:', error);
    errorState.classList.remove('hidden');
    errorState.textContent = 'Something went wrong.';
  } finally {
    loadingState.classList.add('hidden');
  }
}

function renderUsers(usersArray) {
  userContainer.innerHTML = '';

  if (usersArray.length === 0) {
    userContainer.innerHTML = '<p class="status-message">No users found matching your search.</p>';
    return;
  }

  const usersHTML = usersArray.map(user => {
    return `
      <div class="user-card">
        <h2>${user.name}</h2>
        <p><strong>Username:</strong> ${user.username}</p>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>Phone:</strong> ${user.phone}</p>
        <p><strong>Company:</strong> ${user.company.name}</p>
      </div>
    `;
  }).join('');

  userContainer.innerHTML = usersHTML;
}

searchInput.addEventListener('input', (event) => {
  const searchTerm = event.target.value.toLowerCase();

  const filteredUsers = usersData.filter(user => {
    const nameMatch = user.name.toLowerCase().includes(searchTerm);
    const usernameMatch = user.username.toLowerCase().includes(searchTerm);
    return nameMatch || usernameMatch;
  });

  renderUsers(filteredUsers);
});

fetchUsers();