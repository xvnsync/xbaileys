/* Elaina Baileys maintained distribution. Upstream notices and license are preserved in LICENSE and NOTICE.md. */

const RESET = '\x1b[0m';

// Standard ANSI codes (30-37 / 90-97) — safe and consistent across
// Pterodactyl (xterm.js) and regular terminals alike.
const STYLES = {
    red: '91',
    green: '92',
    yellow: '93',
    blue: '94',
    magenta: '95',
    cyan: '96',
    white: '97',
    dim: '2'
};

// ASCII art logo
const ASCII_LOGO = `⣿⣿⣿⣿⣿⣷⣿⣿⣿⡅⡹⢿⠆⠙⠋⠉⠻⠿⣿⣿⣿⣿⣿⣿⣮⠻⣦⡙⢷⡑⠘⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣷⣌⠡⠌⠂⣙⠻⣛⠻⠷⠐⠈⠛⢱⣮⣷⣽⣿
⣿⣿⣿⣿⡇⢿⢹⣿⣶⠐⠁⠀⣀⣠⣤⠄⠀⠀⠈⠙⠻⣿⣿⣿⣦⣵⣌⠻⣷⢝⠦⠚⢿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⢟⣻⣿⣊⡃⠀⣙⠿⣿⣿⣿⣎⢮⡀⢮⣽⣿⣿
⢿⣿⣿⣿⣧⡸⡎⡛⡩⠖⠀⣴⣿⣿⣿⠀⠀⠀⠀⠸⠇⠀⠙⢿⣿⣿⣿⣷⣌⢷⣑⢷⣄⠻⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⡿⣫⠶⠛⠉⠀⠁⠀⠈⠈⠀⠠⠜⠻⣿⣆⢿⣼⣿⣿⣿
⢐⣿⣿⣿⣿⣧⢧⣧⢻⣦⢀⣹⣿⣿⣿⣇⠀⠄⠀⠀⠀⡀⠀⠈⢻⣿⣿⣿⣿⣷⣝⢦⡹⠷⡙⢿⣿⣿⣿⣿⣿⣿⣿⣿⠈⠁⠀⠀⠀⠁⠀⠀⠀⠱⣶⣄⡀⠀⠈⠛⠜⣿⣿⣿⣿
⠀⠊⢫⣿⣏⣿⡌⣼⣄⢫⡌⣿⣿⣿⣿⣿⣦⡈⠲⣄⣤⣤⡡⢀⣠⣿⣿⣿⣿⣿⣿⣷⣼⣍⢬⣦⡙⣿⣿⣿⣿⣿⣯⢁⡄⠀⡀⡀⠀⠄⢈⣠⢪⠀⣿⣿⣿⣦⠀⢉⢂⠹⡿⣿⣿
⠀⠀⠄⢹⢃⢻⣟⠙⣿⣦⠱⢻⣿⣿⣿⣿⣿⣿⣷⣬⣍⣭⣥⣾⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣶⡙⢿⣼⡿⣿⣿⣿⣿⣿⣷⣄⠘⣱⢦⣤⡴⡿⢈⣼⣿⣿⣿⣇⣴⣶⣮⣅⢻⣿⡏
⠀⠀⠈⠹⣇⢡⢿⡆⠻⣿⣷⠀⢻⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣷⣍⡻⣿⣟⣻⣿⣿⣿⣿⣷⣦⣥⣬⣤⣴⣾⣿⣿⣿⣿⣷⣿⣿⣿⣿⣷⡜⠃
⠀⠀⠀⢀⣘⠈⢂⠃⣧⡹⣿⣷⡄⠙⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣮⣅⡙⢿⣟⠿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⠋⡕⠂
⠀⠀⠀⠀⠀⠀⠛⢷⣜⢷⡌⠻⣿⣿⣦⣝⣻⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣯⣹⣷⣦⣹⢿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⠿⠉⠃⠀⠉`;

// ASCII wordmark
const ASCII_TEXT = `░█░█░█░█░█▀█░█▀▀░█░█░█▀█░█▀▀░░░█▀▄░█▀█░▀█▀░█░░░█▀▀░█░█░█▀▀
░▄▀▄░▀▄▀░█░█░▀▀█░░█░░█░█░█░░░░░█▀▄░█▀█░░█░░█░░░█▀▀░░█░░▀▀█
░▀░▀░░▀░░▀░▀░▀▀▀░░▀░░▀░▀░▀▀▀░░░▀▀░░▀░▀░▀▀▀░▀▀▀░▀▀▀░░▀░░▀▀▀`;

const paintFor = (enabled) => (style, text) => enabled ? `\x1b[${STYLES[style]}m${text}${RESET}` : text;

const paintLines = (paint, style, art) => art
    .split('\n')
    .map(line => paint(style, line))
    .join('\n');

export const buildStartupBanner = (options = {}) => {
    const env = options.env || process.env;
    const enabled = options.color ?? (env.NO_COLOR == null && Boolean(process.stdout.isTTY));
    const paint = paintFor(enabled);

    return [
        paintLines(paint, 'cyan', ASCII_LOGO),
        '',
        paintLines(paint, 'magenta', ASCII_TEXT),
        '',
        `  ${paint('yellow', '✨ xBaileys ✨')}`,
        '',
        `  ${paint('magenta', "Hey, thanks for using my Baileys")}`,
        '',
        `  ${paint('cyan', 'Follow @aboutvin7x for more information and updates')}`,
        ''
    ].join('\n');
};

let printed = false;

export const printStartupBanner = (options = {}) => {
    const env = options.env || process.env;
    if (printed || env.ELAINA_BANNER === '0' || env.ELAINA_BANNER === 'false') {
        return false;
    }
    printed = true;
    console.log(buildStartupBanner({ ...options, env }));
    return true;
};
