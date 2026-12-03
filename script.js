// API osoite
const API_BASE = "https://rata.digitraffic.fi/api/v1";

// Listamuuttujat suodatusta varten
let passengerStations = [];
let currentTrains = [];

// Vakiot HTML-elementteihin
const stationSelect = document.getElementById("station-select");
const customSearchInput = document.getElementById("custom-search");
const refreshBtn = document.getElementById("refresh-btn");
const statusMessage = document.getElementById("status-message");
const timetableBody = document.getElementById("timetable-body");

// Käynnistetään tapahtumakuuntelijat käyttäen DOMContentLoaded-tapahtumaa.
// DOMContentLoaded-tapahtuma: Tapahtuu, kun HTML dokumentti on kokonaan parsittu, ja defer scripti ladattu ja suoritettu.
document.addEventListener("DOMContentLoaded", () => {
  fetchStations();

  // Tapahtumakuuntelija aseman vaihdolle
  stationSelect.addEventListener("change", () => {
    const selectedCode = stationSelect.value;
    if (selectedCode) {
      fetchTrainsForStation(selectedCode);
    }
  });

  // Tapahtumakuuntelija päivityspainikkeelle
  refreshBtn.addEventListener("click", () => {
    const selectedCode = stationSelect.value;
    if (selectedCode) {
      fetchTrainsForStation(selectedCode);
    }
  });

  // Tapahtumakuuntelija vapaalle tekstihaulle. | Suodattaa tallennettua listaa (currentTrains).
  customSearchInput.addEventListener("input", () => {
    renderTimetable(currentTrains, stationSelect.value);
  });
});

// FetchStations funktio: Koettaa hakea kaikki asemat ja suodattaa niistä matkustajaliikenteen asemat.
// Muuten, virheilmoitus.
async function fetchStations() {
  try {
    statusMessage.textContent = "Haetaan asemalistaa...";
    const response = await fetch(`${API_BASE}/metadata/stations`);

    if (!response.ok) {
      throw new Error(`HTTP-virhe: ${response.status}`);
    }
    // Kutsun parsinta JS-taulukoksi
    const data = await response.json();

    // Matkustajaliikenteen asemien valinta ja aakkosellinen järjestäminen
    passengerStations = data
      .filter((station) => station.passengerTraffic === true)
      .sort((a, b) => a.stationName.localeCompare(b.stationName, "fi"));

    populateStationSelect(passengerStations);
    statusMessage.textContent = "";

    // Valitaan oletuksena esim. Tikkurila (TKL) ja haetaan sen junat.
    stationSelect.value = "TKL";
    fetchTrainsForStation("TKL");
  } catch (error) {
    statusMessage.textContent = `Virhe asemien haussa: ${error.message}`;
  }
}

// PopulateStationSelect-funktio: Täyttää pudotusvalikon asemilla.
function populateStationSelect(stations) {
  stationSelect.innerHTML = "";

  stations.forEach((station) => {
    const option = document.createElement("option");
    option.value = station.stationShortCode;
    option.textContent = `${station.stationName} (${station.stationShortCode})`;
    stationSelect.appendChild(option);
  });
}

// FetchTrainsForStation-funktio: Hakee valitun aseman saapuvat ja lähtevät junat.
async function fetchTrainsForStation(stationCode) {
  try {
    statusMessage.textContent = "Haetaan junien aikatauluja...";
    const url = `${API_BASE}/live-trains/station/${stationCode}?arriving_trains=15&departing_trains=15&include_nonstopping=false`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP-virhe: ${response.status}`);
    }

    // Tallennetaan tulos muuttujaan
    currentTrains = await response.json();
    statusMessage.textContent = `Näytetään aseman ${stationCode} junat.`;

    renderTimetable(currentTrains, stationCode);
  } catch (error) {
    statusMessage.textContent = `Virhe aikataulujen haussa: ${error.message}`;
  }
}

// RenderTimetable-funktio: Valitun datan muokkaaminen ja koostaminen taulukkoon

function renderTimetable(trains, stationCode) {
  timetableBody.innerHTML = "";
  const searchTerm = customSearchInput.value.trim().toLowerCase();

  // Junien asemakohtaisten aikatauluriven keräys
  const rowsToDisplay = [];

  trains.forEach((train) => {
    // Etsitään junan reitiltä valitun aseman pysähdys (Departure:Arrival)
    const stationRow = train.timeTableRows.find(
      (row) => row.stationShortCode === stationCode && row.commercialStop,
    );

    if (!stationRow) return;

    // Junan tunnuksen muodostaminen (esim. "IC 59" tai lähijuna "K")
    const trainLabel = train.commuterLineID
      ? `${train.commuterLineID} (${train.trainNumber})`
      : `${train.trainType} ${train.trainNumber}`;

    // Suodattaminen tekstihaun perusteella
    const matchesSearch =
      !searchTerm ||
      trainLabel.toLowerCase().includes(searchTerm) ||
      train.trainCategory.toLowerCase().includes(searchTerm);

    if (matchesSearch) {
      rowsToDisplay.push({
        train,
        stationRow,
        trainLabel,
      });
    }
  });

  // Aikataulun järjestäminen (nousevassa järjestyksessä)
  rowsToDisplay.sort(
    (a, b) =>
      new Date(a.stationRow.scheduledTime) -
      new Date(b.stationRow.scheduledTime),
  );

  if (rowsToDisplay.length === 0) {
    timetableBody.innerHTML =
      '<tr><td colspan="6">Ei hakuehtoja vastaavia junia.</td></tr>';
    return;
  }

  rowsToDisplay.forEach(({ train, stationRow, trainLabel }) => {
    const tr = document.createElement("tr");

    // Suomen aika -muotoilu
    const scheduledDate = new Date(stationRow.scheduledTime);
    const formattedTime = scheduledDate.toLocaleTimeString("fi-FI", {
      hour: "2-digit",
      minute: "2-digit",
    });

    // Viiveiden ja peruutusten tarkistus
    let statusText = "Aikataulussa";
    let statusClass = "";

    if (train.cancelled || stationRow.cancelled) {
      statusText = "Peruttu";
      statusClass = "cancelled";
    } else if (
      stationRow.differenceInMinutes &&
      stationRow.differenceInMinutes > 0
    ) {
      statusText = `Myöhässä ${stationRow.differenceInMinutes} min`;
      statusClass = "late";
    }
    // Suunta-tekstin käännös suomeksi
    const directionText =
      stationRow.type === "DEPARTURE" ? "Lähtevä" : "Saapuva";
    // Taulukon koosto innerHTML:llä
    tr.innerHTML = `
      <td><strong>${trainLabel}</strong></td>
      <td>${train.trainCategory}</td>
      <td>${directionText}</td>
      <td>${formattedTime}</td>
      <td class="${statusClass}">${statusText}</td>
      <td>${stationRow.commercialTrack || "-"}</td>
    `;

    timetableBody.appendChild(tr);
  });
}
