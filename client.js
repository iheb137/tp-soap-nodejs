const soap = require('soap');

const url = 'http://localhost:8000/calculator?wsdl';

soap.createClient(url, function(err, client) {
    if (err) {
        console.log("Erreur connexion :", err);
        return;
    }

    console.log("✅ Client connecté");

    client.Add({ a: 10, b: 5 }, function(err, result) {
        console.log("10 + 5 =", result.result);
    });

    client.Subtract({ a: 10, b: 3 }, function(err, result) {
        console.log("10 - 3 =", result.result);
    });

    client.Multiply({ a: 4, b: 7 }, function(err, result) {
        console.log("4 × 7 =", result.result);
    });

    client.Divide({ a: 20, b: 4 }, function(err, result) {
        console.log("20 ÷ 4 =", result.result);
    });

});