(() => {
  const clockFace = document.getElementById('clock-face');
  function updateClock(){ const d=new Date(); clockFace.textContent=d.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}); }
  updateClock(); setInterval(updateClock, 60000);

  const cities = {
    hamburg: { population: '1.85M', area: '755 km²', sport: 'Football' },
    bayern: { population: '13.0M', area: '70,550 km²', sport: 'Football' }
  };
  const panels = {
    population: document.querySelector('#population .value'),
    area: document.querySelector('#area .value'),
    season: document.querySelector('#season .value')
  };
  const buttons = document.querySelectorAll('.city-switch button');
  function applyCity(key){ const d = cities[key]; panels.population.textContent = d.population; panels.area.textContent = d.area; panels.season.textContent = d.sport; }
  buttons.forEach(btn => btn.addEventListener('click', e => {
    buttons.forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    const city = e.target.getAttribute('data-city');
    applyCity(city);
  }));
  // init
  applyCity('hamburg');
  document.getElementById('refresh').addEventListener('click', () => {
    // simple playful animation: briefly flip colors
    const c = document.body.style; c.transition='background 0.25s';
    c.background = c.background === 'rgb(245, 245, 245)' ? '#f6f9fb' : '#f6f9fb';
  });
})();