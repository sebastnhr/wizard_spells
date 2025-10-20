const schoolNames = {
    'Abjur': 'Abjuración',
    'Conj': 'Conjuración',
    'Adiv': 'Adivinación',
    'Enc': 'Encantamiento',
    'Evoc': 'Evocación',
    'Ilus': 'Ilusión',
    'Nigro': 'Nigromancia',
    'Trans': 'Transmutación',
    'Univ': 'Universal'
};

function createCard(spell) {
    const schoolClass = spell.school.toLowerCase();
    return `
        <div class="spell-card ${schoolClass}" data-level="${spell.level}" data-school="${spell.school}" data-name="${spell.name.toLowerCase()}">
            <div class="card-header ${schoolClass}">
                <div class="card-level">Nivel ${spell.level}</div>
                <div class="card-name">${spell.name}</div>
                <div class="card-school">${schoolNames[spell.school]}</div>
            </div>
            <div class="card-body">
                <div class="card-stat"><strong>Componentes:</strong> ${spell.comp}</div>
                <div class="card-stat"><strong>Tiempo:</strong> ${spell.time}</div>
                <div class="card-stat"><strong>Rango:</strong> ${spell.range}</div>
                <div class="card-stat"><strong>Objetivo:</strong> ${spell.target}</div>
                <div class="card-stat"><strong>Duración:</strong> ${spell.duration}</div>
                <div class="card-stat"><strong>Salvación:</strong> ${spell.save}</div>
                <div class="card-description">${spell.desc}</div>
            </div>
            <div class="card-footer">
                D&D 3.5 - Hechizos de Mago
            </div>
        </div>
    `;
}

function renderCards() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
    const levelFilter = document.getElementById('levelFilter').value;
    const schoolFilter = document.getElementById('schoolFilter').value;
    
    let filteredSpells = spells;
    
    // Filtro de búsqueda por nombre
    if (searchTerm) {
        filteredSpells = filteredSpells.filter(s => 
            s.name.toLowerCase().includes(searchTerm) ||
            s.desc.toLowerCase().includes(searchTerm)
        );
    }
    
    // Filtro de nivel
    if (levelFilter !== 'all') {
        filteredSpells = filteredSpells.filter(s => s.level == levelFilter);
    }
    
    // Filtro de escuela
    if (schoolFilter !== 'all') {
        filteredSpells = filteredSpells.filter(s => s.school === schoolFilter);
    }
    
    const grid = document.getElementById('cardGrid');
    const searchResults = document.getElementById('searchResults');
    
    if (filteredSpells.length === 0) {
        grid.innerHTML = `
            <div class="no-results">
                <h2>🔍 No se encontraron hechizos</h2>
                <p>Intenta con otros filtros o términos de búsqueda</p>
            </div>
        `;
        searchResults.textContent = '(0 hechizos encontrados)';
    } else {
        grid.innerHTML = filteredSpells.map(spell => createCard(spell)).join('');
        searchResults.textContent = `(${filteredSpells.length} hechizo${filteredSpells.length !== 1 ? 's' : ''} encontrado${filteredSpells.length !== 1 ? 's' : ''})`;
        
        // Animación de entrada
        if (searchTerm) {
            document.querySelectorAll('.spell-card').forEach((card, index) => {
                setTimeout(() => {
                    card.classList.add('highlight-search');
                    setTimeout(() => card.classList.remove('highlight-search'), 500);
                }, index * 30);
            });
        }
    }
}

function clearFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('levelFilter').value = 'all';
    document.getElementById('schoolFilter').value = 'all';
    renderCards();
}

// Event listeners
document.getElementById('searchInput').addEventListener('input', renderCards);
document.getElementById('levelFilter').addEventListener('change', renderCards);
document.getElementById('schoolFilter').addEventListener('change', renderCards);
document.getElementById('clearFilters').addEventListener('click', clearFilters);

// Render inicial
renderCards();

// Atajos de teclado
document.getElementById('searchInput').addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        this.value = '';
        renderCards();
        this.blur();
    }
});

// Auto-focus en el buscador al cargar (opcional)
window.addEventListener('load', function() {
    document.getElementById('searchInput').focus();
});