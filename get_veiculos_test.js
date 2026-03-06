Feature('Consulta de veículos');

Scenario('Fazendo um GET para o endpoint',  ({ I }) => {
    I.sendGetRequest('/api/cars');
    I.seeResponseCodeIs(200);
});

Scenario('Cadastrando um veículo utilizando POST', ({ I }) => {

    I.sendPostRequest('/api/cars', {
        "brand": "volks",
        "model" : "fusca",
        "year": "2019"
    });
    I.seeResponseCodeIs(201);
    I.seeResponseContainsJson({
        "message" : "Car successfully registered!",
        "carId": 6
    });
});

Scenario('Validando veículo inexistente POST 404', ({ I }) => {

    I.sendPostRequest('/api/cars', {
        "brand": "volks",
        "model" : "etios",
        "year": "2019"
    });
    I.seeResponseCodeIs(404);

    I.seeResponseContainsJson({
        "message" : "Vehicle not found.",
    });
});

Scenario('Validando veículo não permitido POST 500', ({ I }) => {

    I.sendPostRequest('/api/cars', {
        "brand": "volks",
        "model" : "up tsi",
        "year": "2019"
    });
    I.seeResponseCodeIs(500);

    I.seeResponseContainsJson({
        "message" :  "Internal server error: model 'up tsi' is not allowed.",
    });
});