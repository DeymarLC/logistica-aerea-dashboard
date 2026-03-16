/**
 * js/vuelos.js
 * Logic for the Vuelos en Curso page with CRUD functionality
 */
document.addEventListener('DOMContentLoaded', () => {
    const vuelosList = document.getElementById('vuelosList');
    
    // Initial mock data
    let vuelosData = [
        { id: 'OB-734', route: 'VVI - LPB', aircraft: 'B737-800', scheduled: '14:30', estimated: '14:30', status: 'En Vuelo' },
        { id: 'OB-502', route: 'MIA - VVI', aircraft: 'A330-200', scheduled: '15:15', estimated: '15:15', status: 'Aterrizado' },
        { id: 'OB-311', route: 'CBB - TJA', aircraft: 'CRJ-200', scheduled: '16:00', estimated: '16:20', status: 'Retrasado' },
        { id: 'OB-982', route: 'MAD - VVI', aircraft: 'A330-200', scheduled: '18:45', estimated: '18:45', status: 'Abordando' },
        { id: 'OB-112', route: 'LPB - SRE', aircraft: 'B737-700', scheduled: '19:30', estimated: '19:30', status: 'Abordando' }
    ];

    const getStatusBadgeClass = (status) => {
        switch(status.toLowerCase()) {
            case 'en vuelo': return 'status-en-vuelo';
            case 'aterrizado': return 'status-aterrizado';
            case 'retrasado': return 'status-retrasado';
            case 'abordando': return 'status-abordando';
            default: return '';
        }
    };

    const renderTable = () => {
        if (!vuelosList) return;
        vuelosList.innerHTML = '';
        vuelosData.forEach((flight, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><strong>${flight.id}</strong></td>
                <td>${flight.route}</td>
                <td>${flight.aircraft}</td>
                <td>${flight.scheduled}</td>
                <td>${flight.estimated}</td>
                <td><span class="status-badge ${getStatusBadgeClass(flight.status)}">${flight.status}</span></td>
                <td class="action-btns">
                    <button class="icon-btn edit" onclick="editFlight(${index})" title="Editar Vuelo"><span class="material-symbols-outlined">edit</span></button>
                    <button class="icon-btn delete" onclick="deleteFlight(${index})" title="Eliminar Vuelo"><span class="material-symbols-outlined">delete</span></button>
                </td>
            `;
            vuelosList.appendChild(row);
        });
    };

    renderTable();

    // Modal Logic
    const modal = document.getElementById('flightModal');
    const newFlightBtn = document.getElementById('newFlightBtn');
    const closeModal = document.querySelector('.close-modal');
    const newFlightForm = document.getElementById('newFlightForm');
    const modalTitle = document.getElementById('modalTitle');

    // Make functions globally available for inline onclick
    window.editFlight = (index) => {
        const flight = vuelosData[index];
        document.getElementById('flightId').value = index; // Store index to know we are editing
        document.getElementById('flNum').value = flight.id;
        document.getElementById('flRoute').value = flight.route;
        document.getElementById('flAircraft').value = flight.aircraft;
        document.getElementById('flSched').value = flight.scheduled;
        document.getElementById('flEst').value = flight.estimated;
        document.getElementById('flStatus').value = flight.status;
        
        modalTitle.textContent = "Editar Vuelo";
        modal.style.display = 'block';
    };

    window.deleteFlight = (index) => {
        if (confirm(`¿Estás seguro de que deseas eliminar el vuelo ${vuelosData[index].id}?`)) {
            vuelosData.splice(index, 1);
            renderTable();
        }
    };

    if (newFlightBtn) {
        newFlightBtn.addEventListener('click', () => {
            newFlightForm.reset();
            document.getElementById('flightId').value = ""; // Empty string means creating
            modalTitle.textContent = "Programar Nuevo Vuelo";
            modal.style.display = 'block';
        });
    }

    if (closeModal) {
        closeModal.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    if (newFlightForm) {
        newFlightForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const editIndex = document.getElementById('flightId').value;
            const flightDataObj = {
                id: document.getElementById('flNum').value,
                route: document.getElementById('flRoute').value,
                aircraft: document.getElementById('flAircraft').value,
                scheduled: document.getElementById('flSched').value,
                estimated: document.getElementById('flEst').value,
                status: document.getElementById('flStatus').value
            };

            if (editIndex !== "") {
                // Edit existing
                vuelosData[parseInt(editIndex)] = flightDataObj;
            } else {
                // Create new
                vuelosData.unshift(flightDataObj);
            }
            
            renderTable();
            modal.style.display = 'none';
            newFlightForm.reset();
        });
    }

    // Close modal if clicked outside
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Filtering logic
    const filterBtn = document.querySelector('.filter-btn');
    const searchInput = document.querySelector('.search-bar input');

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            const rows = vuelosList.querySelectorAll('tr');
            rows.forEach(row => {
                const text = row.innerText.toLowerCase();
                row.style.display = text.includes(term) ? '' : 'none';
            });
        });
    }
});
