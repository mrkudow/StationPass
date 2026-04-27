const { bold, italic, strikethrough, underscore, spoiler, quote, blockQuote, inlineCode, codeBlock } = require("discord.js");

/**
 * @param {string} string - La chaîne de texte à formater.
 * @param {'gras' | 'italique' | 'barré' | 'souligné' | 'spoil' | 'quote' | 'bigquote' | 'code' | 'block'} option - L'option de formatage.
 * @returns {string} - La chaîne de texte formatée.
 */

module.exports = (string, option) => {
    let str;

    switch(option) {
        case 'gras':
            str = bold(string);
            break;
        case 'italique':
            str = italic(string);
            break;
        case 'barré':
            str = strikethrough(string);
            break;
        case 'souligné':
            str = underscore(string);
            break;
        case 'spoil':
            str = spoiler(string);
            break;
        case 'quote':
            str = quote(string);
            break;
        case 'bigquote':
            str = blockQuote(string);
            break;
        case 'code':
            str = inlineCode(string);
            break;
        case 'block':
            str = codeBlock(string);
            break;
        default:
            str = string;
    }

    return str;
}