function execute(queryObj,logs){

    if(queryObj.command === "SHOW"){

        return logs.filter(log=>log.level === queryObj.argument);

    }

    if(queryObj.command === "COUNT"){

        const count = logs.filter(log=>log.level === queryObj.argument).length;

        return {count};

    }

}

module.exports = execute;