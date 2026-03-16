/**
 * js/dashboard.js
 * Logic specifically for dashboard KPIs and Map
 */
document.addEventListener('DOMContentLoaded', () => {
    const flightsTableBody = document.getElementById('flightsTableBody');
    const refreshBtn = document.getElementById('refreshFlightsBtn');
    
    // Initial mock data
    let flightsData = [
        { id: 'OB-734', origin: 'VVI', dest: 'LPB', status: 'En Vuelo' },
        { id: 'OB-502', origin: 'MIA', dest: 'VVI', status: 'Aterrizado' },
        { id: 'OB-311', origin: 'CBB', dest: 'TJA', status: 'Abordando' },
        { id: 'OB-982', origin: 'MAD', dest: 'VVI', status: 'En Vuelo' }
    ];

    const getStatusBadgeClass = (status) => {
        switch(status.toLowerCase()) {
            case 'en vuelo': return 'status-en-vuelo';
            case 'aterrizado': return 'status-aterrizado';
            case 'abordando': return 'status-abordando';
            default: return '';
        }
    };

    const renderTable = (data) => {
        if (!flightsTableBody) return;
        flightsTableBody.innerHTML = '';
        data.forEach(flight => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><strong>${flight.id}</strong></td>
                <td>${flight.origin}</td>
                <td>${flight.dest}</td>
                <td><span class="status-badge ${getStatusBadgeClass(flight.status)}">${flight.status}</span></td>
            `;
            flightsTableBody.appendChild(row);
        });
    };

    const fetchLatestFlights = () => {
        if (!refreshBtn) return;
        refreshBtn.innerHTML = '<span class="material-symbols-outlined" style="animation: spin 1s linear infinite;">refresh</span> Actualizando...';
        refreshBtn.disabled = true;

        setTimeout(() => {
            if (flightsData[2].status === 'Abordando') {
                flightsData[2].status = 'En Vuelo';
            } else {
                flightsData[2].status = 'Aterrizado';
            }
            
            if (Math.random() > 0.5) {
                flightsData.unshift({
                    id: `OB-${Math.floor(Math.random() * 900) + 100}`,
                    origin: 'SRE',
                    dest: 'LPB',
                    status: 'Abordando'
                });
                if(flightsData.length > 5) flightsData.pop();
            }

            renderTable(flightsData);
            
            const activeFlights = flightsData.filter(f => f.status === 'En Vuelo').length;
            const activeEl = document.getElementById('activeFlightsCount');
            if (activeEl) activeEl.textContent = 20 + activeFlights;

            refreshBtn.innerHTML = '<span class="material-symbols-outlined">refresh</span> Actualizar';
            refreshBtn.disabled = false;
        }, 800);
    };

    if (refreshBtn) {
        refreshBtn.addEventListener('click', fetchLatestFlights);
    }

    renderTable(flightsData);
});
