const fs = require("fs");

function readLogs(){

    const data = fs.readFileSync("../logs/logs.txt","utf-8");

    const lines = data.split("\n");

    const logs = lines.map(line=>{
        const parts = line.split(" ");

        return {
            timestamp: parts[0],
            level: parts[1],
            message: parts[2],
            ip: parts[3]?.split("=")[1]
        };
    });

    return logs;
}

module.exports = readLogs;