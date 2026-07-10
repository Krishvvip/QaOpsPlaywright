


import {test as floor} from '@playwright/test'

interface TestDataFromCustomFixture {
            productName: string,
            email: string,
            password: string,
            CVV: string,
            nameOnCard: string,
        }
export const customDataFromFixture = floor.extend<{testDataFromCustomFixture:TestDataFromCustomFixture}>( 
    {
        testDataFromCustomFixture : {
            productName: "ADIDAS ORIGINAL",
            email: "krishtest@gmail.com",
            password: "Test@123",
            CVV: "666",
            nameOnCard: "tester"
        }

    }
)




