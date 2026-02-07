require("dotenv").config();

const system = require("os");

function printSystemSummary() {

    console.log("OS type:", system.platform());
    console.log("CPU arch:", system.arch());

    console.log("Computer name:", system.hostname());
    console.log("User home path:", system.homedir());

    const memoryFree = (system.freemem() / 1024 ** 3).toFixed(2);
    const memoryTotal = (system.totalmem() / 1024 ** 3).toFixed(2);

    console.log(`Memory available: ${memoryFree} GB`);
    console.log(`Memory installed: ${memoryTotal} GB`);

    console.log("\nNetwork adapters:");
    const interfaces = system.networkInterfaces();

    Object.entries(interfaces).forEach(([ifaceName, ifaceList]) => {
        (ifaceList || []).forEach((item) => {
            console.log(
                `${ifaceName} -> ${item.family} | ${item.address} | local=${item.internal} | mac=${item.mac}`
            );
        });
    });

}

function hasEnoughFreeRAM() {
    const availableGB = system.freemem() / 1024 ** 3;

    const result = availableGB > 4;

    console.log(
        result ?
        `OK: free RAM > 4 GB (${availableGB.toFixed(2)} GB)` :
        `WARNING: free RAM <= 4 GB (${availableGB.toFixed(2)} GB)`
    );

    return result;
}


function runIfAdminMode() {
    const currentMode = (process.env.MODE || "").toLowerCase();

    if (currentMode === "admin") {
        console.log("Access granted. Admin mode detected.");
        printSystemSummary();
    } else {
        console.log(
            `Access denied. MODE="${process.env.MODE}". Required MODE=admin`
        );
    }
}