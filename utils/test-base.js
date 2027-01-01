const base = require("@playwright/test");

exports.customtest = base.test.extend(
    {
        testDataForOrder: {
            username: "AdamCole@gmail.com",
            password: "Ssqa1234$",
            productName: "iphone 13 pro"
        }
    }
)