import{test as baseTest} from "@playwright/test";

interface TestDataForOrder {
    username: string, 
    password: string, 
    productName: string
};
export const customtest = baseTest.extend<{testDataForOrder: TestDataForOrder}>(
    {
        testDataForOrder: {
            username: "AdamCole@gmail.com",
            password: "Ssqa1234$",
            productName: "iphone 13 pro"
        }
    }
)