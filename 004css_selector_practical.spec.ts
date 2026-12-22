import {test,expect} from "@playwright/test"

test.beforeEach(async({page})=>{
    page.goto("https://demowebshop.tricentis.com/")
})

test.afterEach(async({page})=>{
    page.close()
})

test("1.css selector locating searchbox and filling and verifying prd title",async({page})=>{
    const search_box=page.locator("input#small-searchterms")
    await expect(search_box).toBeVisible()
    await search_box.fill("14.1-inch Laptop")
    //tag with attribute 
    const search_btn=page.locator("input[value='Search']")
    await search_btn.click()
    //tag with classname with child descendant 
    const prd_title=page.locator("h2.product-title a")
    await expect(prd_title).toBeVisible()
    await expect(prd_title).toHaveText("14.1-inch Laptop")
})
