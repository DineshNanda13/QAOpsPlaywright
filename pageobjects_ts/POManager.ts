import {Page} from "@playwright/test";
import {LoginPage} from "./LoginPage";
import {DashBoardPage} from "./DashBoardPage";
import {MyCartPage} from "./MyCartPage";
import {CheckoutPage} from "./CheckoutPage";
import {ConfirmationPage} from "./ConfirmationPage";
import {OrdersHistoryPage} from "./OrdersHistoryPage";
import {OrderDetailsPage} from "./OrderDetailsPage";

export class POManager{
    page: Page;
    loginPage: LoginPage;
    dashBoardPage: DashBoardPage;
    myCartPage: MyCartPage;
    checkoutPage: CheckoutPage;
    confirmationPage: ConfirmationPage;
    ordersHistoryPage: OrdersHistoryPage;
    orderDetailsPage: OrderDetailsPage;

    constructor(page: Page){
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
//module.exports = {POManager};