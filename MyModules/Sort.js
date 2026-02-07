function stripAndLower(input) {
    return String(input).replace(/\s+/g, "").toLowerCase();
}

function sortTextArray(items, options = {}) {
    const lang = options.locale || "ru";
    const comparer = new Intl.Collator(lang, { sensitivity: "base" });

    return items.slice().sort((x, y) => comparer.compare(stripAndLower(x), stripAndLower(y)));
}

module.exports = { sortTextArray };