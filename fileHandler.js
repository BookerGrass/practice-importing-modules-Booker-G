const fs = require('fs');

function saveTasks(filePath, tasks){
    try{
    fs.writeFileSync(filePath, JSON.stringify(tasks));
    console.log("Successful");
    } catch (err){
        console.log("Error");
    }
};

function loadTasks(filePath){
    if (fs.existsSync(filePath)){
        const data = fs.readFileSync(filePath, "utf-8");
        return JSON.parse(data);
    } else {
       return [];
    }
};




module.exports = {saveTasks, loadTasks};



