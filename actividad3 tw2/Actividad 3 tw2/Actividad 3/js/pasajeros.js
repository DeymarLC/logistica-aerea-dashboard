/**
 * js/pasajeros.js
 * Logic for the Pasajeros (Passengers) page
 */
document.addEventListener('DOMContentLoaded', () => {
    const paxList = document.getElementById('paxList');
    const searchInput = document.getElementById('paxSearch');
    
    // Mock passenger data
    let pasajerosData = [
        { name: 'Ana Condori', doc: '8392104 LP', flight: 'OB-734', seat: '12A', status: 'Abordado', notified: true },
        { name: 'Luis Morales', doc: '5610293 CB', flight: 'OB-311', seat: '04C', status: 'En Espera', notified: false },
        { name: 'Sofia Mamani', doc: '1092837 SC', flight: 'OB-502', seat: '18F', status: 'Tránsito', notified: true },
        { name: 'Carlos Pardo', doc: '4481920 TJ', flight: 'OB-311', seat: '05A', status: 'En Espera', notified: false },
        { name: 'Elena Rojas', doc: '9928173 OR', flight: 'OB-982', seat: '22B', status: 'Abordado', notified: true }
    ];

    const getStatusBadgeClass = (status) => {
        switch(status.toLowerCase()) {
            case 'abordado': return 'status-abordado';
            case 'en espera': return 'status-espera';
            case 'tránsito': return 'status-transito';
            default: return '';
        }
    };

    const renderPax = (filter = '') => {
        if (!paxList) return;
        paxList.innerHTML = '';
        
        const filteredData = pasajerosData.filter(p => 
            p.name.toLowerCase().includes(filter.toLowerCase()) || 
            p.doc.toLowerCase().includes(filter.toLowerCase())
        );

        filteredData.forEach(pax => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><strong>${pax.name}</strong></td>
                <td>${pax.doc}</td>
                <td><span class="status-badge" style="background:#f1f5f9; color:#475569;">${pax.flight}</span></td>
                <td>${pax.seat}</td>
                <td><span class="status-badge ${getStatusBadgeClass(pax.status)}">${pax.status}</span></td>
                <td>
                    <span class="sms-badge ${pax.notified ? 'sent' : ''}">
                        <span class="material-symbols-outlined" style="font-size: 14px;">${pax.notified ? 'mark_email_read' : 'mail'}</span>
                        ${pax.notified ? 'Enviado' : 'Pendiente'}
                    </span>
                </td>
            `;
            paxList.appendChild(row);
        });
    };

    renderPax();

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            renderPax(e.target.value);
        });
    }

    const simSmsBtn = document.getElementById('simulateSmsBtn');
    if (simSmsBtn) {
        simSmsBtn.addEventListener('click', () => {
            simSmsBtn.innerHTML = '<span class="material-symbols-outlined" style="animation: spin 1s linear infinite;">sync</span> Enviando...';
            simSmsBtn.disabled = true;

            setTimeout(() => {
                pasajerosData.forEach(p => p.notified = true);
                renderPax(searchInput ? searchInput.value : '');
                
                simSmsBtn.innerHTML = '<span class="material-symbols-outlined">chat</span> Enviar Notificación (SMS/Email)';
                simSmsBtn.disabled = false;
                
                alert("Se han enviado actualizaciones y notificaciones a todos los pasajeros pendientes.");
            }, 1000);
        });
    }
});
