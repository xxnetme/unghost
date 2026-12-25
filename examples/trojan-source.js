// Fixture for the scanner, not a payload: four lines where one bidi override makes the branch you read
// different from the branch that runs (CVE-2021-42574), plus zero-width spaces inside a string.
// Run `node bin/unghost.js scan examples` - it should name U+202E, U+2066, U+2069 and three U+200B.
function isAdmin(user) {
    /* check ‮ } ⁦ if (user.name === 'admin') { /* ⁩ */
    return user.name === 'guest'; // invisible ​​​ payload above
}
