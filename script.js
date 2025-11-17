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

const userAge = 18;
const healthDecline = false;

// Metode 1: Sannheten er i else
if (userAge < 18) {
    console.log("Du er ikke gammel nok til å kjøre bil");
} else {
    console.log("Du er gammel nok til å kjøre bil");
};

// Metode 2: Sannheten er i if
if (userAge >= 18) {
    console.log("Du er gammel nok til å kjøre bil");
} else {
    console.log("Du er ikke gammel nok til å kjøre bil");
};

if (userAge < 18) {
    console.log("Du er ikke gammel nok til å kjøre bil");
} else if (userAge >= 16 && userAge < 18) {
    console.log("Du er gammel nok til å lærekjøre");
} else if (userAge >= 80 || healthDecline === true) {
    console.log("Du må ha legeattest for å beholde førerkort");
} else if (userAge === 18) {
    console.log("Du er akkurat gammel nok til å prøve på førerkort");
} else {
    console.log("Du er gammel nok til å kjøre bil");
};


//
//


const userName = "Juli";
let loggedIn = false;
let isAdmin = true;
let isMod = true;

if (userName === "Julie") {
    loggedIn = true;
    console.log("Du er logget inn");

    // Nested conditional / Sammenslått betingelse
    if (isAdmin === false) {
        console.log("Du er logget inn");
    } else {
        isAdmin = true;
        console.log("Du er logget inn som admin")
    };

    if (isMod === false) {
        console.log("Du er logget inn")
    } else {
        isMod = true;
        console.log("Du er logget inn som moderator");
    }
} else {
    console.log("Du er ikke logget inn");
};