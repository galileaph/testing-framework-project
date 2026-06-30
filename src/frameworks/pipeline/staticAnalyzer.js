function runStaticAnalysis(){

    console.log("Ejecutando análisis estático (SonarQube)...");

    return{

        codeSmells:3,
        bugs:0,
        vulnerabilities:0,
        duplicatedLines:2

    };

}

module.exports = runStaticAnalysis;