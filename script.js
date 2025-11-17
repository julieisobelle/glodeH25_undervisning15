console.log("Hello?");
/*
Operatører:
< less then / mindre enn
> greater then / større enn
<= less then / mindre enn && det samme som
>= greater then / større enn && det samme som
&& and / og
|| or / eller
== som sjekker etter lik verdi
=== som sjekker etter lik verdi && lik datatype
*/

// OBS:
/*Vi jobber med statisk kode her. I en ekte nettside hadde disse verdiene
kommet fra brukerinput eller databasen. For å teste ulike tilfeller
må vi derfor endre variablene manuelt.
*/

const userAge = 18;
const healthDecline = false;

/* Sjekker om alder er under 18. Her ligger "sannheten" i else, altså det som er mest sannsynlig eller hovedtilfellet. */
if (userAge < 18) {
    console.log("Du er ikke gammel nok til å kjøre bil");
} else {
    console.log("Du er gammel nok til å kjøre bil");
};

/* Sjekker om alder er 18 eller mer. Her ligger "sannheten" i if, som kan gjøre koden litt enklere å lese hvis det er dette som er hovedtilfellet. */
if (userAge >= 18) {
    console.log("Du er gammel nok til å kjøre bil");
} else {
    console.log("Du er ikke gammel nok til å kjøre bil");
};

/* Starter med å fange opp de yngste først. Går deretter videre med flere spesifikke tilfeller. Rekkefølgen er viktig her for at riktige sjekker treffer. */
if (userAge < 18) {
    console.log("Du er ikke gammel nok til å kjøre bil");

} else if (userAge >= 16 && userAge < 18) {
    // Kombinerer to sjekker med && for å treffe aldersspennet
    console.log("Du er gammel nok til å lærekjøre");

} else if (userAge >= 80 || healthDecline === true) {
    // Bruker || fordi ett av kravene er nok
    console.log("Du må ha legeattest for å beholde førerkort");

} else if (userAge === 18) {
    // Sjekker helt spesifikk alder
    console.log("Du er akkurat gammel nok til å prøve på førerkort");

} else {
    // Standardtilfelle som dekker alle andre verdier
    console.log("Du er gammel nok til å kjøre bil");
};


//
//
//


const userName = "Julie";
let loggedIn = false;
let isAdmin = true;
let isMod = true;

// Sjekker om brukernavnet stemmer. Hvis ikke, hopper vi rett til else.
if (userName === "Julie") {
    loggedIn = true;
    console.log("Du er logget inn");

    // Nested if: sjekker admin-rettigheter mens du allerede er inne.
    /* Her kunne man også slått dette sammen til en større betingelse,men det kan noen ganger bli mindre lesbart. */
    if (isAdmin === false) {
        console.log("Du er logget inn");
    } else {
        isAdmin = true;
        console.log("Du er logget inn som admin");
    };

    /* Samme opplegg for moderatorstatus. Holder sjekkene atskilt fordi de handler om to ulike roller. */
    if (isMod === false) {
        console.log("Du er logget inn");
    } else {
        isMod = true;
        console.log("Du er logget inn som moderator");
    }

} else {
    // Treffer når brukernavnet ikke stemmer
    console.log("Du er ikke logget inn");
};
