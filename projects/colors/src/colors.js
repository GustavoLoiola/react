export function getHex() {
    const number = Math.floor(Math.random() *0x1000000);
    return '#' + number.toString(16).padStart(6, '0');
}