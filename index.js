require("dotenv").config();

const { NAME, LAST_NAME, NUMBER_GROUP, NUMBER_SPISOK } = process.env;

console.log("Данные .env:");
console.log("Имя:", NAME);
console.log("Фамилия:", LAST_NAME);
console.log("Группа:", NUMBER_GROUP);
console.log("Номер по списку:", NUMBER_SPISOK);