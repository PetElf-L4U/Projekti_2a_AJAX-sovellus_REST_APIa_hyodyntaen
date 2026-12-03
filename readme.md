# Juna-aikataulut-sovellus Digitrafficin LIVE JSON APIa hyödyntäen

**Tekijä:** Petteri Elf

## Projektisuunnitelma

### Projektin idea

Sovellus poimii digitraffic.fi sivun APIa hyödyntäen Suomen junaliikenteen, ja suodattaa sitä asemakohtaisesti.  Sovellus on suunnattu ihmisille, jotka haluavat nähdä valitsemansa aseman juna-aikataulun ja tietoja siihen liittyen, esim. lähtöraiteen ja ajankohdan.
### Suunnitellut toiminnot

- Sovelluksesta voi valita haluamansa suomalaisen juna-aseman alasveto-valikosta.
- Junia on mahdollista suodattaa vapaamuotoisella tekstikenttä-syötteellä.
- Listan tietojen päivitys napilla

### Rautalankamalli / luonnos

![Wireframe](img/wireframe.png)


## Verkkolinkit

- **Julkaistu sovellus:** [https://petelf-l4u.github.io/Projekti_2a_AJAX-sovellus_REST_APIa_hyodyntaen/]
- **GitHub-repositorio:** [https://github.com/PetElf-L4U/Projekti_2a_AJAX-sovellus_REST_APIa_hyodyntaen]
- **Projektin videoesittely:** [Lisää tähän videon osoite](https://example.com/)

## Tietoja sovelluksesta

**[Juna-aikataulut]** on verkkosovellus, joka on tarkoitettu Suomen junaliikenteen seuraamiseen. Valikosta käyttäjä voi valita haluamansa aseman. Tekstisyöte-hakukentällä on mahdollista suodattaa junia, esim. "I (8905)". Sovellus on suunnattu ihmisille, jotka haluavat helposti tarkistaa juna-aikataulun reaaliaikaisesta palvelusta.

## Teknologiat

Kuvaile, mitä teknologioita käytit ja mikä niiden rooli oli projektissasi.

- HTML – sivun rakenne
- CSS – ulkoasu ja asettelu
- JavaScript – toiminnallisuus, DOM-skriptaus ja lomakkeiden validointi
- Digitraffic REST API - Reaaliaikainen rautatieliikenteen avoin rajapinta
- AJAX / Fetch API & JSON - Tiedonhaku ja JSON-muotoisen datan jäsentäminen

## Sovelluksen käyttö

1. Avaa julkaistu sovellus yllä olevasta linkistä.
2. Valitse haluamasi juna-asema alasveto-valikosta.
3. Tarvittaessa, voit suodattaa listaa junan tunnuksen perusteella, esim. "K", "I (1234)" tai "IC".  

## Sovelluksen käynnistäminen paikallisesti

1. Kloonaa tai lataa tämä repositorio omalle koneellesi.
2. Avaa projektikansio.
3. Avaa `index.html` selaimessa.

## Kuvakaappaukset

![img/screenshot.png](img/screenshot.png)

## Tunnetut virheet / puutteet

- Junien suodattaminen ei välttämättä aina toimi odotetulla tavalla. 
  - Tätä voi yrittää kiertää tarkentamalla hakua, esim. "I (...)"

## Oma arvio ja oppimisen reflektointi

Pohdi työtäsi ja oppimisprosessiasi.

- Missä onnistuin? Käyttöliittymä on yksinkertainen, mutta selkeähkö.
- Mikä oli haastavaa? JavaScript, DOM-skriptaus ja API käsittely ja näiden hahmottaminen.
- Mitä parantaisin, jos aikaa olisi enemmän? Lisää toiminnallisuuksia, käännökset ja parempi responsiivisuus.
- Mitä opin HTML:stä, CSS:stä, JavaScriptistä ja DOM-skriptauksesta? HTML ja CSS, opin parempaa jäsentelyä. JavaScriptissä uusia metodeja ja rakenteen hallintaa. REST APIn käyttöä.
- Mikä jäi epäselväksi tai mistä haluaisin oppia lisää? DOM-skriptausta ja JavaScriptiä saa kyllä paukuttaa vieläkin. APIen kanssa oli ehkä vähän vielä haasteita, mutta uskoisin niiden selviävän tulevaisuudessa.
- Oma arvio projektista: **6/10 pistettä**

## Lähteet ja kiitokset

- [https://developer.mozilla.org/en-US/docs/Web/API/Document/DOMContentLoaded_event]
- [https://www.w3schools.com/]
- Käytetty tekoälytyökalu: Google Gemini 4 
  - Miten työkalua käytettiin: Selvittelin REST APIin liittyen tietoja ja osoitteita, sekä JavaScriptin ja DOM-skriptauksen esimerkkejä ja selvennyksiä.

  ## Lisenssi

Tämä projekti on lisensoitu MIT-lisenssillä.

Lisätietoa lisenssin lisäämisestä GitHub-projektiin:
https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/adding-a-license-to-a-repository