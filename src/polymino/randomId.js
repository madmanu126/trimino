export function randomInt(nbdigit=6){
    const nb = Math.random();
    const pow10 = Number(`1e${nbdigit}`);
    return Math.floor(nb*pow10);
}