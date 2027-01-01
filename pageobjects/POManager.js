const {LoginPage} = require("./LoginPage");
const {DashBoardPage} = require("./DashBoardPage");
const {MyCartPage} = require("./MyCartPage");
const {CheckoutPage} = require("./CheckoutPage");
const {ConfirmationPage} = require("./ConfirmationPage");
const {OrdersHistoryPage} = require("./OrdersHistoryPage");
const{OrderDetailsPage} = require("./OrderDetailsPage");

class POManager{

    constructor(page){
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.dashBoardPage = new DashBoardPage(this.page);
        this.myCartPage = new MyCartPage(this.page);
        this.checkoutPage = new CheckoutPage(this.page);
        this.confirmationPage = new ConfirmationPage(this.page);
        this.ordersHistoryPage = new OrdersHistoryPage(this.page);
        this.orderDetailsPage = new OrderDetailsPage(this.page);
    }

    getLoginPage(){
        return this.loginPage;
    }
    getDashBoardPage(){
        return this.dashBoardPage;
    }
    getMyCartPage(){
        return this.myCartPage;
    }
    getCheckoutPage(){
        return this.checkoutPage;
    }
    getConfirmationPage(){
        return this.confirmationPage;
    }
    getOrdersHistoryPage(){
        return this.ordersHistoryPage;
    }
    getOrderDetailsPage(){
        return this.orderDetailsPage;
    }

}
module.exports = {POManager};