function parse(tokens){

    const command = tokens[0];
    const argument = tokens[1];

    return {
        command,
        argument
    };

}

module.exports = parse;