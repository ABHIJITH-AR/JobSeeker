// Helpers for turning user supplied search text into safe case-insensitive
// regular expressions. Always escape the input so a keyword like "c++" or
// "$500" cannot break (or manipulate) the query.
const escapeRegex = (value) => String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const regex = (value) => new RegExp(escapeRegex(value), 'i');

module.exports = { escapeRegex, regex };
