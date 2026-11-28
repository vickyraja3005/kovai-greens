import { test } from "../src/config/fixtures"
import { sideBarMenuItems } from "../src/constants/constants"
import { OrdersPage } from "../src/pages/OrdersPage"

// npx playwright test e2e --project=chromium --headed
test.describe('Orders Page Validations', async () => {

    let ordersPage: OrdersPage

    test.beforeEach(async ({ pageWithLogin }) => {
        ordersPage = new OrdersPage(pageWithLogin)
    })
    
    test('Verifying Creating New Order Flow', async ({ }) => {
        await ordersPage.navigateViaHomePage(sideBarMenuItems.orders.locator, sideBarMenuItems.orders.expectedURL)
        await ordersPage.createNewOrder()
    })
})