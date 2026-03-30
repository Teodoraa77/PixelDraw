let departmentMap = {}; // Globalni objekat za čuvanje departmenata

// Kada se DOM u potpunosti učita, pozivamo potrebne funkcije
document.addEventListener('DOMContentLoaded', () => {
    ucitavanjeDepartmenta();
    handleSearchForm();
    ucitavanjeStranice();
});

// Funkcija za učitavanje departmenata i punjenje mape departmenta
function ucitavanjeDepartmenta() {
    fetch('https://collectionapi.metmuseum.org/public/collection/v1/departments')
        .then(response => response.json())
        .then(sviDepartmetni => {
            const departmentsList = document.querySelector('.dropdown-menu'); //Ova linija selektuje HTML element sa klasom dropdown-menu, koji će se koristiti za prikaz odeljenja u dropdown meniju.
            departmentsList.innerHTML = ''; // Očisti postojeće stavke da se ne bi ponavljale
            // Prolazimo kroz svaki department i punimo dropdown, kao i mapu departmenta
            sviDepartmetni.departments.forEach(jedan => {
                const listItem = document.createElement('li');
                const link = document.createElement('a');
                link.className = 'dropdown-item';  //dodeljuje klasu dropdown itemu
                link.href = `departments.html?departmentId=${jedan.departmentId}`; //link koji vodi na departments
                link.textContent = jedan.displayName; //Postavlja tekst linka na ime odeljenja.
                listItem.appendChild(link);
                departmentsList.appendChild(listItem); // Dodaje <li> element unutar dropdown menija.

                // Punimo mapu departmenta gde je ključ ID a vrednost ime
                departmentMap[jedan.departmentId] = jedan.displayName;
            });
        })
        .catch(error => { // u slucaju da dodje do greske da se ovo ispise
            console.error('Error fetching departments:', error);
        });
}

// Funkcija za obradu forme za pretragu
function handleSearchForm() {
    const searchForm = document.querySelector('.d-flex');
    if (searchForm) {
        searchForm.addEventListener('submit', (e) => { // određena funkcija izvršiti kada korisnik pošalje obrazac (npr. klikne na dugme za pretragu ili pritisne Enter).
            e.preventDefault(); // Sprečava default 
            const query = document.querySelector('.form-control').value.trim(); //Ako je taj element prisutan na stranici, biće dodeljen varijabli searchForm.
            if (query !== '') { //proverava da li je uneo neki tekst
                // Preusmeravanje na departments.html sa ?q= kao URL parametrom
                window.location.href = `departments.html?q=${encodeURIComponent(query)}`; //korisnik se preusmerava na stranicu departments.html sa dodatkom ?q= koji sadrži kodiranu vrednost pretrage
            } else {
                alert('Please enter a search query.');
            }
        });
    }
}

// Funkcija koja proverava da li postoji pretraga u URL-u i pokreće pretragu, prikaz po departmentu ili detalje eksponata
function ucitavanjeStranice() {
    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get('q'); // Parametar za pretragu
    const departmentId = urlParams.get('departmentId'); // departmentId. Ovaj identifikator se koristi za filtriranje eksponata prema određenom odeljenju.
    const objectID = urlParams.get('objectID'); // Parametar za exhibit detalje

    if (departmentId) {
        // Ako postoji departmentId, tražimo eksponate iz tog departmenta
        prikazivanjeEksponataPremaDep(departmentId);
    }

    if (searchQuery) {
        // Ako postoji pretraga, prikazujemo tekst "Search results for:" i pokrećemo pretragu
        tekstSearch(searchQuery);
        performSearch(searchQuery);
    }

    if (objectID) {
        // Ako postoji objectID, pozivamo funkciju za prikaz detalja eksponata
        prikazJednogEksponata(objectID);
    }
}

// Funkcija za prikazivanje naslova pretrage
function tekstSearch(searchTitle) {
    const searchResultTitle = document.querySelector('.heading');

    if (searchResultTitle) {
        searchResultTitle.textContent = `Search results for: ${searchTitle}`; // Tekst u h1
    }
}

// Funkcija koja traži eksponate na osnovu departmentId-a
function prikazivanjeEksponataPremaDep(departmentId) { //koristi za identifikaciju odeljenja čije se eksponate treba preuzeti.
    const searchEndpoint = `https://collectionapi.metmuseum.org/public/collection/v1/objects?departmentIds=${departmentId}`; 
    
    fetch(searchEndpoint) // vraca eksponate koji pripadaju odeljenju
        .then(response => response.json())
        .then(data => {
            const objectIDs = data.objectIDs; //data sadrži sve informacije dobijene sa API-ja.
            if (!objectIDs) {
                displayNoResults();
                return;
            }

            // Dinamički postavljamo ime departmenta na osnovu departmentId
            const departmentName = departmentMap[departmentId]; // Preuzimamo ime departmenta iz mape na osnovu id
            tekstSearch(departmentName)

            prikazivanjeSvihEksponata(objectIDs); // Renderujemo eksponate
        })
        .catch(error => {
            console.error('Error fetching department exhibits:', error);
            displayErrorMessage('Ne radi API?');
        });
}


// Funkcija za pretragu eksponata na osnovu upita
function performSearch(query) { //query, koji predstavlja tekst koji korisnik pretražuje.
    const searchEndpoint = `https://collectionapi.metmuseum.org/public/collection/v1/search?q=${encodeURIComponent(query)}`;

    fetch(searchEndpoint) //salje zahtev na api
        .then(response => response.json()) //kad se dobije odgovor pretvara ga u jonson
        .then(data => {
            const objectIDs = data.objectIDs; //kada su konvertovani onda ih koristi da se dobiju objectid
            if (!objectIDs) { // ako nema id onda nema rezutltata za tu pretragu
                displayNoResults();
                return;
            }

            prikazivanjeSvihEksponata(objectIDs); // ako su dostupni poziva funkciju da prikaze te eksponate
        })
        .catch(error => {
            console.error('Error fetching search results:', error);
        });
}

// Funkcija za dohvat detalja eksponata po njihovim ID-jevima
function prikazivanjeSvihEksponata(objectIDs) {
    const exhibitList = document.querySelector('.Frame');
    exhibitList.innerHTML = ''; // Očisti prethodni sadržaj

    objectIDs.forEach(id => { // prolazi kroz svaki id eksponata
        fetch(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`)
            .then(response => response.json())
            .then(data => {
                const card = document.createElement('div');
                card.className = 'card';

                //U ovom bloku se kreira HTML struktura za prikaz eksponata

                // Kreiramo sliku
                const img = document.createElement('img');
                img.src = data.primaryImage || './assets/images/noImgPlace.png'; // Placeholder ako nema slike
                img.className = 'customImageCard'; // Dodajemo klasu customImageCard
                card.appendChild(img);

                // Kreiramo ime
                const name = document.createElement('p');
                name.className = 'ime';
                name.textContent = data.title || 'Untitled';
                card.appendChild(name);

                // Kreiramo ostale podatke
                const year = document.createElement('p');
                year.className = 'godina';
                year.textContent = `Year: ${data.objectDate || 'Unknown'}`;
                card.appendChild(year);

                const city = document.createElement('p');
                city.className = 'grad';
                city.textContent = `City: ${data.city || 'Unknown'}`;
                card.appendChild(city);

                const country = document.createElement('p');
                country.className = 'zemlja';
                country.textContent = `Country: ${data.country || 'Unknown'}`;
                card.appendChild(country);

                // Dodajemo event listener na karticu, kad se klikne na karticu prikazuje trecu stranicu, detalje eksponata
                card.addEventListener('click', () => {
                    window.location.href = `exhibit.html?objectID=${data.objectID}`;
                });

                exhibitList.appendChild(card); // pravi listu eksponata
            })
            .catch(error => {
                console.error(`Error fetching exhibit ${id}:`, error);
            });
    });
}

// Funkcija za dohvat detalja eksponata po njegovom objectID-u
function prikazJednogEksponata(objectID) {
    const apiEndpoint = `https://collectionapi.metmuseum.org/public/collection/v1/objects/${objectID}`;

    fetch(apiEndpoint)
        .then(response => response.json())
        .then(data => {
            const title = document.getElementById('exhibit-title'); //postavlja tekst za naslov
            const image = document.getElementById('exhibit-image'); // postavlja izvor slike
            const description = document.getElementById('exhibit-description');
            const category = document.getElementById('exhibit-category');
            const year = document.getElementById('exhibit-year');
            const materials = document.getElementById('exhibit-materials');
            const location = document.getElementById('exhibit-location');

            title.textContent = data.title || 'Untitled';
            image.src = data.primaryImage || './assets/images/noImgPlace.png'; // Placeholder slika
            description.textContent = data.objectDescription || 'No description available.';
            category.textContent = data.department || 'Unknown'; // Kategorija je department
            year.textContent = data.objectDate || 'Unknown'; // Godina
            materials.textContent = data.medium || 'Unknown'; // Materijali
            location.textContent = data.repository || 'Unknown'; // Lokacija
        })
        .catch(error => {
            console.error('Error fetching exhibit details:', error);
        });
}


// Funkcija za prikazivanje poruke kada nema rezultata pretrage
function displayNoResults() {
    const exhibitList = document.querySelector('.Frame');
    exhibitList.innerHTML = '<p>No results found.</p>';
}
