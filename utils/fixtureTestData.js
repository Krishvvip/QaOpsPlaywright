
const floor = require('@playwright/test');

exports.customDataFromFixture = floor.test.extend(
    {
        testDataFromCustomFixture: {
            productName: "ADIDAS ORIGINAL",
            email: "krishtest@gmail.com",
            password: "Test@123",
            CVV: "666",
            nameOnCard: "tester"
        }

    }
)




