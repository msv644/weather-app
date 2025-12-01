const text = "Кіт спить, собака бігає, птах літає.";
const pattern = /(?:кіт|собака|птах) (спить|бігає|літає)/gi;

const matches = text.match(pattern);
console.log(`Знайдені відповідності: ${matches}`);