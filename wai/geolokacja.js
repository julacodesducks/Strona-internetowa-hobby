document.addEventListener("DOMContentLoaded", () => {

    const przyciskDodaj = document.getElementById('dodajProjekt');
    const przyciskUsun = document.getElementById('usunProjekt');
    const przyciskToggle = document.getElementById('button');
    const lista = document.getElementById('listaProjektow');
    const naglowekProjekty = document.getElementById('naglowekProjekty');

    const przyciskMapa = document.getElementById('findMe'); 

    if (przyciskMapa) przyciskMapa.style.display = 'inline-block';
    if (przyciskDodaj) przyciskDodaj.style.display = 'inline-block';
    if (przyciskUsun) przyciskUsun.style.display = 'inline-block';
    if (przyciskToggle) przyciskToggle.style.display = 'inline-block';
    if (naglowekProjekty) naglowekProjekty.style.display = 'block';

    const naglowkiH2 = document.querySelectorAll('h2');
    naglowkiH2.forEach(naglowek => {
        naglowek.addEventListener('click', () => {
            naglowek.style.color = '#e22e6aff'; 
        });
    });
    
    if (lista && przyciskDodaj) {
        let licznik = 1;

        przyciskDodaj.addEventListener('click', () => {
            const nowyElementListy = document.createElement('li'); 
            const tekstWewnatrz = document.createTextNode(`Nieskończony projekt nr ${licznik}`);

            nowyElementListy.appendChild(tekstWewnatrz);
            nowyElementListy.style.margin = '5px 0'; 
            nowyElementListy.style.padding = '5px';

            lista.appendChild(nowyElementListy); 
            licznik++;
        });
    }

    if (lista && przyciskUsun) {
        przyciskUsun.addEventListener('click', () => {
            const elementDoUsuniecia = lista.querySelector('li');
            if (elementDoUsuniecia) {
                elementDoUsuniecia.remove(); 
            } else {
                alert('Lista projektów jest już pusta!');
            }
        });
    }

    const button = document.getElementById("findMe");
    const mapElement = document.getElementById('map');
    
    if (button && mapElement) {
        mapElement.style.display = 'block';
        button.textContent = 'Pokaż moją lokalizację';

        const companyLat = 54.350566454436915;
        const companyLon = 18.65744826891299; 
        const companyCoords = [companyLat, companyLon];
        const map = L.map('map').setView(companyCoords, 15);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(map);

        const companyMarker = L.marker(companyCoords).addTo(map);
        companyMarker.bindPopup("<b>Siedziba mojej firmy</b><br>Gdańsk, ul. Szeroka 67/68").openPopup();

        button.addEventListener("click", () => {
            if ("geolocation" in navigator) { 
                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        const userLat = position.coords.latitude;
                        const userLon = position.coords.longitude;
                        const userCoords = [userLat, userLon];

                        const userMarker = L.marker(userCoords).addTo(map);
                        userMarker.bindPopup("<b>Twoja lokalizacja</b>").openPopup();

                        const bounds = L.latLngBounds([companyCoords, userCoords]);
                        map.fitBounds(bounds, { padding: [100, 100] });
                    },
                    (error) => {
                        console.error("Błąd geolokalizacji: ", error.message);
                        alert(`Nie można pobrać lokalizacji: ${error.message}`);
                    }
                );
            } else {
                console.error("Geolocation API nie jest wspierane przez tę przeglądarkę.");
                alert("Twoja przeglądarka nie wspiera Geolocation API.");
            }
        });
        
        setTimeout(() => {
             map.invalidateSize();
        }, 100);
    }
});