/**
 * js/cliente.js
 * Logic for the Client side interfaces (Dashboard & Reservas)
 */
document.addEventListener('DOMContentLoaded', () => {
    
    // Booking Form Simulation
    const bookingForm = document.getElementById('bookingForm');
    const resultsArea = document.getElementById('resultsArea');
    const searchBtn = document.getElementById('searchBtn');

    if (bookingForm && resultsArea && searchBtn) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Visual feedback
            searchBtn.innerHTML = '<span class="material-symbols-outlined" style="animation: spin 1s linear infinite;">sync</span> Buscando...';
            searchBtn.disabled = true;
            resultsArea.style.display = 'block';

            // Simulate API request delay
            setTimeout(() => {
                searchBtn.innerHTML = '<span class="material-symbols-outlined">search</span> Buscar Vuelos';
                searchBtn.disabled = false;
                
                resultsArea.innerHTML = `
                    <div style="border: 1px solid var(--border-color); border-radius: 8px; padding: 20px; background: white; text-align: left;">
                        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #eee; padding-bottom: 15px; margin-bottom: 15px;">
                            <div>
                                <h4 style="color: var(--accent-blue); font-size: 1.1rem; margin-bottom: 4px;">Vuelo Directo - OB734</h4>
                                <p style="color: var(--text-muted); font-size: 0.9rem;">Operado por BOA B737-800</p>
                            </div>
                            <div style="text-align: right;">
                                <h2 style="color: var(--text-main); margin-bottom: 4px;">Bs. 450</h2>
                                <p style="color: var(--status-green); font-size: 0.85rem; font-weight: 600;">Asientos Disponibles</p>
                            </div>
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                            <div style="text-align: center;">
                                <h3 style="font-size: 1.5rem;">08:30</h3>
                                <p style="color: var(--text-muted);">VVI</p>
                            </div>
                            <div style="flex: 1; text-align: center; color: var(--text-muted); padding: 0 20px;">
                                <span class="material-symbols-outlined" style="color: var(--accent-blue);">flight_takeoff</span>
                                <div style="height: 1px; background: var(--border-color); width: 100%; margin: -10px 0 10px 0; position:relative; z-index:-1;"></div>
                                <p style="font-size: 0.8rem;">1h 15m</p>
                            </div>
                            <div style="text-align: center;">
                                <h3 style="font-size: 1.5rem;">09:45</h3>
                                <p style="color: var(--text-muted);">LPB</p>
                            </div>
                        </div>
                        <button class="btn-primary" style="width: 100%;" onclick="alert('Funcionalidad de pago y reserva confirmada pendiente para integración con Backend (Semanas 3-6).')">Seleccionar Tarifa</button>
                    </div>
                `;
            }, 1500);
        });
    }

    // Type Selector Buttons (Ida vs Ida y Vuelta)
    const typeBtns = document.querySelectorAll('.type-btn');
    typeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            typeBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
        });
    });
});
