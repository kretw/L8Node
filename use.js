// run.js
const { fetchData } = require("./MyModules/Load");
const { sortTextArray } = require("./MyModules/Sort");
const fsx = require("./MyModules/File");

function processUsers() {
    const apiUrl = "https://jsonplaceholder.typicode.com/users";

    const resultState = fetchData(apiUrl);
    console.log("Начинаем загрузку данных... loading =", resultState.loading);

    resultState.finished.then(() => {
        console.log("Загрузка завершена. loading =", resultState.loading);

        if (resultState.error) {
            console.error("Не удалось получить данные:", resultState.error.message);
            return;
        }

        const userList = resultState.payload;
        console.log("Всего пользователей:", userList.length);

        const rawNames = userList.map(user => user.name);
        const sortedNames = sortTextArray(rawNames);

        const normalizeKey = str => String(str).replace(/\s+/g, "").toLowerCase();
        const orderedUsers = [...userList].sort((a, b) => normalizeKey(a.name).localeCompare(normalizeKey(b.name), "ru"));
        const orderedEmails = orderedUsers.map(u => u.email);

        fsx.makeDirSync("users");
        fsx.saveFileSync("users/names.txt", sortedNames.join("\n") + "\n");
        fsx.saveFileSync("users/emails.txt", orderedEmails.join("\n") + "\n");

        console.log("Файлы успешно созданы:");
        console.log("   - users/names.txt");
        console.log("   - users/emails.txt");
    }).catch(e => {
        console.error("Ошибка при обработке данных:", e);
    });
}

processUsers();