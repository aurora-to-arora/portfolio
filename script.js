const startBtn = document.getElementById('start-btn');
const startScreen = document.getElementById('start-screen');
const vehicleScreen = document.getElementById('vehicle-screen');
const vehicles = document.querySelectorAll('.vehicle');
const roadVehicle = document.getElementById('road-vehicle');
const beginBtn = document.getElementById('begin-btn');
const cityScreen = document.getElementById('city-screen');
const cityVehicle = document.getElementById('city-vehicle');
const cityText = document.getElementById('city-text');

const vehicleIcons = {
  car: '🚗',
  scooter: '🛵',
  bike: '🏍️'
};

startBtn.addEventListener('click', () => {
    startScreen.classList.add('start-zoom');

  setTimeout(() => {
    startScreen.classList.remove('active');
    vehicleScreen.classList.add('active');
  }, 800);
});

vehicles.forEach(vehicle => {
  vehicle.addEventListener('click', () => {
    const selected = vehicle.dataset.vehicle;

    // fade others
    vehicles.forEach(v => {
      if (v !== vehicle) v.classList.add('faded');
    });

    vehicle.classList.add('selected');

    // show on road
    roadVehicle.textContent = vehicleIcons[selected];
    roadVehicle.classList.add('show');

    localStorage.setItem('vehicle', selected);
  });
});

setTimeout(() => {
  beginBtn.classList.add('show');
}, 1200);

beginBtn.addEventListener('click', () => {
  // hide vehicle screen
  vehicleScreen.classList.remove('active');

  // show city
  cityScreen.classList.add('active');

  // load selected vehicle
  const selected = localStorage.getItem('vehicle');
  cityVehicle.textContent = vehicleIcons[selected];

  // drive in
  setTimeout(() => {
    cityVehicle.classList.add('drive');
  }, 300);

  // show text
  setTimeout(() => {
    cityText.classList.add('show');
  }, 2000);
});