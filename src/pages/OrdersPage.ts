import { CommonPage } from "./CommonPage";
import { expect, Locator, Page } from "@playwright/test";
import { newOrder } from "../constants/constants";

export class OrdersPage extends CommonPage {

    newOrderButton : Locator
    customerName : Locator
    deliveryDate : Locator
    product : Locator
    saveOrder : Locator
    successMessage : Locator

    constructor(page: Page) {
        super(page)
        this.newOrderButton = page.getByTestId('records-button-button-2-orders')
        this.customerName = page.getByTestId("record-form-field-orders-customerId")
        this.deliveryDate = page.getByTestId("record-form-field-orders-deliveryAt")
        this.product = page.getByTestId("record-form-item-product-id-select-orders-0")
        this.saveOrder = page.getByTestId("record-form-button-button-2-orders")
        this.successMessage = page.getByTestId("app-toast-div")
    }

    async createNewOrder() {
        await this.newOrderButton.click()
        await this.customerName.selectOption(newOrder.customerName)
        await this.deliveryDate.type(newOrder.deliveryDate)
        await this.product.selectOption(newOrder.productName)
        await this.saveOrder.click()
        await expect(this.successMessage).toBeVisible()
    }
}