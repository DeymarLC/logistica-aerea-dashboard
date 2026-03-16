/**
 * js/flota.js
 * Logic for the Flota (Fleet) page with CRUD and History functionality
 */
document.addEventListener('DOMContentLoaded', () => {
    const flotaGrid = document.getElementById('flotaGrid');
    
    // Initial mock fleet data
    let fleetData = [
        { 
            registration: 'CP-3115', 
            model: 'Boeing 737-800', 
            status: 'Operativa', 
            hours: 12500, 
            nextMaint: '15 Días', 
            health: 85 
        },
        { 
            registration: 'CP-2993', 
            model: 'Airbus A330-200', 
            status: 'Mantenimiento', 
            hours: 18200, 
            nextMaint: 'En Curso', 
            health: 40 
        },
        { 
            registration: 'CP-3084', 
            model: 'Boeing 737-700', 
            status: 'Operativa', 
            hours: 8400, 
            nextMaint: '45 Días', 
            health: 92 
        },
        { 
            registration: 'CP-2851', 
            model: 'CRJ-200', 
            status: 'Operativa', 
            hours: 21000, 
            nextMaint: '5 Días', 
            health: 70 
        }
    ];

    const getStatusBadgeClass = (status) => {
        return status.toLowerCase() === 'operativa' ? 'status-operativa' : 'status-mantenimiento';
    };

    const getHealthClass = (health) => {
        if(health >= 80) return '';
        if(health >= 60) return 'warning';
        return 'danger';
    };

    const renderFleet = () => {
        if (!flotaGrid) return;
        flotaGrid.innerHTML = '';
        
        fleetData.forEach((ac, index) => {
            const card = document.createElement('div');
            card.className = 'flota-card';
            card.innerHTML = `
                <div class="flota-header">
                    <div>
                        <h3>${ac.registration}</h3>
                        <p>${ac.model}</p>
                    </div>
                    <div style="display:flex; gap:8px;">
                        <button class="icon-btn edit" onclick="editAircraft(${index})" title="Editar" style="background:none; border:none; cursor:pointer;"><span class="material-symbols-outlined" style="font-size:20px; color:var(--accent-blue);">edit</span></button>
                        <button class="icon-btn delete" onclick="deleteAircraft(${index})" title="Eliminar" style="background:none; border:none; cursor:pointer;"><span class="material-symbols-outlined" style="font-size:20px; color:var(--status-red);">delete</span></button>
                    </div>
                </div>
                
                <div style="margin-bottom: 20px;">
                    <span class="status-badge ${getStatusBadgeClass(ac.status)}">${ac.status}</span>
                </div>

                <div class="flota-details">
                    <div class="detail-item">
                        <span class="detail-label">Horas Vuelo</span>
                        <span class="detail-value">${ac.hours.toLocaleString()} hrs</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Próx. Mantenimiento</span>
                        <span class="detail-value">${ac.nextMaint}</span>
                    </div>
                </div>

                <div style="margin-bottom: 20px;">
                    <div style="display: flex; justify-content: space-between; font-size: 0.8rem; margin-bottom: 4px;">
                        <span>Salud Estructural</span>
                        <span>${ac.health}%</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill ${getHealthClass(ac.health)}" style="width: ${ac.health}%"></div>
                    </div>
                </div>

                <button class="btn-secondary" onclick="viewHistory(${index})">Ver Historial</button>
            `;
            flotaGrid.appendChild(card);
        });
    };

    renderFleet();

    // Modal Logic for CRUD
    const fleetModal = document.getElementById('fleetModal');
    const newAircraftBtn = document.getElementById('newAircraftBtn');
    const closeFleetModal = document.getElementById('closeFleetModal');
    const fleetForm = document.getElementById('fleetForm');
    const fleetModalTitle = document.getElementById('fleetModalTitle');

    // Make window functions globally accessible
    window.editAircraft = (index) => {
        const ac = fleetData[index];
        document.getElementById('acIndex').value = index;
        document.getElementById('acReg').value = ac.registration;
        document.getElementById('acModel').value = ac.model;
        document.getElementById('acHours').value = ac.hours;
        document.getElementById('acStatus').value = ac.status;
        document.getElementById('acHealth').value = ac.health;
        
        fleetModalTitle.textContent = "Editar Aeronave";
        fleetModal.style.display = 'block';
    };

    window.deleteAircraft = (index) => {
        if(confirm(`¿Desea dar de baja permanentemente la aeronave ${fleetData[index].registration}?`)) {
            fleetData.splice(index, 1);
            renderFleet();
        }
    };

    window.viewHistory = (index) => {
        const ac = fleetData[index];
        document.getElementById('historyReg').textContent = ac.registration;
        document.getElementById('historyNextMaint').textContent = ac.nextMaint;
        document.getElementById('historyModal').style.display = 'block';
    };

    if (newAircraftBtn) {
        newAircraftBtn.addEventListener('click', () => {
            fleetForm.reset();
            document.getElementById('acIndex').value = "";
            fleetModalTitle.textContent = "Registrar Aeronave";
            fleetModal.style.display = 'block';
        });
    }

    if (closeFleetModal) {
        closeFleetModal.addEventListener('click', () => {
            fleetModal.style.display = 'none';
        });
    }

    document.getElementById('closeHistoryModal')?.addEventListener('click', () => {
        document.getElementById('historyModal').style.display = 'none';
    });

    if (fleetForm) {
        fleetForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const editIndex = document.getElementById('acIndex').value;
            
            // Dummy logic for 'nextMaint' based on health
            const healthVal = parseInt(document.getElementById('acHealth').value);
            let nextMaintText = "90 Días";
            if(healthVal < 50) nextMaintText = "Inmediato";
            else if(healthVal < 80) nextMaintText = "15 Días";

            const acDataObj = {
                registration: document.getElementById('acReg').value,
                model: document.getElementById('acModel').value,
                hours: parseInt(document.getElementById('acHours').value),
                status: document.getElementById('acStatus').value,
                health: healthVal,
                nextMaint: nextMaintText
            };

            if (editIndex !== "") {
                fleetData[parseInt(editIndex)] = acDataObj;
            } else {
                fleetData.unshift(acDataObj);
            }
            
            renderFleet();
            fleetModal.style.display = 'none';
            fleetForm.reset();
        });
    }

    // Search Logic
    const searchInput = document.querySelector('.search-bar input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            const cards = flotaGrid.querySelectorAll('.flota-card');
            cards.forEach(card => {
                const text = card.querySelector('h3').innerText.toLowerCase();
                card.style.display = text.includes(term) ? '' : 'none';
            });
        });
    }

    // Close modals loosely
    window.addEventListener('click', (e) => {
        if (e.target === fleetModal) fleetModal.style.display = 'none';
        const histModal = document.getElementById('historyModal');
        if (e.target === histModal) histModal.style.display = 'none';
    });
});
