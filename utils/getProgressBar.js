const loadDb = require('../deploy-mysql');

module.exports = (percentage, length) => {
    let progressBarLength = length; // Longueur totale de la barre
    let progressBarChars = {
        start: '[',
        end: ']',
        progress: ':white_large_square:',
        empty: ':black_large_square:',
    };

    let progressCharsCount = Math.round((percentage / 100) * progressBarLength);
    let emptyCharsCount = progressBarLength - progressCharsCount;

    let progressBar =
        progressBarChars.start +
        progressBarChars.progress.repeat(progressCharsCount) +
        progressBarChars.empty.repeat(emptyCharsCount) +
        progressBarChars.end;

    return progressBar;
}
