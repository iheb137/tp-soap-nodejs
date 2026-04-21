const soap = require('soap');
const express = require('express');
const http = require('http');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 8000;

// Service SOAP
const calculatorService = {
  CalculatorService: {
    CalculatorPort: {

      Add(args) {
        return { result: parseFloat(args.a) + parseFloat(args.b) };
      },

      Subtract(args) {
        return { result: parseFloat(args.a) - parseFloat(args.b) };
      },

      Multiply(args) {
        return { result: parseFloat(args.a) * parseFloat(args.b) };
      },

      Divide(args) {
        if (parseFloat(args.b) === 0) {
          throw {
            Fault: {
              Code: { Value: 'SOAP-ENV:Server' },
              Reason: { Text: 'Division par zéro impossible' }
            }
          };
        }
        return { result: parseFloat(args.a) / parseFloat(args.b) };
      }

    }
  }
};

// Lire WSDL
const wsdl = fs.readFileSync(path.join(__dirname, 'calculator.wsdl'), 'utf8');

// Créer serveur HTTP
const server = http.createServer(app);

// Attacher SOAP AU SERVEUR HTTP
soap.listen(server, '/calculator', calculatorService, wsdl);

// Lancer serveur
server.listen(PORT, () => {
  console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
  console.log(`📄 WSDL : http://localhost:${PORT}/calculator?wsdl`);
});