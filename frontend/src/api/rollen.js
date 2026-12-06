// Geeft true als de gebruiker Editor of Admin heeft. Alleen voor de interface;
// de API controleert zelf bij elke schrijfactie.
export function isSchrijver(gebruiker) {
    return Boolean(gebruiker?.rollen?.some((r) => r === 'Editor' || r === 'Admin'));
}