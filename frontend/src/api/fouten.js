// Zet een HTTP-statuscode om naar een begrijpelijke melding voor de gebruiker
export function fouttekst(status) {
    if (status === 401) {
        return 'Je bent niet ingelogd. Log eerst in om deze actie uit te voeren.';
    }
    if (status === 403) {
        return 'Je hebt geen rechten voor deze actie. Alleen Editor of Admin mag dit.';
    }
    if (status === 404) {
        return 'Dit item bestaat niet (meer).';
    }
    if (status === 400) {
        return 'De ingevulde gegevens zijn niet geldig.';
    }
    return `Er ging iets mis (status ${status}).`;
}