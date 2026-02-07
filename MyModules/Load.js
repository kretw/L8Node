const https = require("https");


function getJson(url) {
    if (typeof fetch === "function") {
        return fetch(url).then(async res => {
            if (!res.ok) throw new Error(`Ошибка HTTP: ${res.status} ${res.statusText}`);
            return await res.json();
        });
    }

    return new Promise((resolve, reject) => {
        https.get(url, res => {
            let body = "";
            res.setEncoding("utf8");

            res.on("data", chunk => {
                body += chunk;
            });

            res.on("end", () => {
                try {
                    if (res.statusCode < 200 || res.statusCode >= 300) {
                        return reject(new Error(`HTTP ошибка: ${res.statusCode}`));
                    }
                    const parsed = JSON.parse(body);
                    resolve(parsed);
                } catch (err) {
                    reject(err);
                }
            });
        }).on("error", reject);
    });
}

function fetchData(url) {
    const state = {
        payload: [],
        loading: true,
        error: null,
        finished: null,
    };

    state.finished = (async() => {
        try {
            const result = await getJson(url);
            state.payload = Array.isArray(result) ? result : [result];
            state.error = null;
        } catch (err) {
            state.payload = [];
            state.error = err;
        } finally {
            state.loading = false;
        }
        return state;
    })();

    return state;
}

module.exports = { fetchData };