import {expect,test} from "@playwright/test"


//defining hooks to be executed before and after each test case execution 
test.beforeEach(async({page})=>{
    await page.goto("https://sdetqa.vercel.app/filters_practice.html");
})

test.afterEach(async({page})=>{
    await page.close()
})

//1.Verify add to cart for Product 2

test("1.Verify add to cart for Product 2",async({page})=>{
    const add_to_cart_btn=page.getByRole('listitem')
        .filter({hasText:'Product 2'})
        .getByRole('button',{name:'Add to cart'})
    await expect(add_to_cart_btn).toBeVisible()
    await add_to_cart_btn.click()
})

//2.Find items with in stock status
test("2.Find items with in stock status",async({page})=>{
    const instockitems=page.getByRole('listitem').filter({hasText:'In stock'})
    await expect(instockitems).toHaveCount(3)
})

//3.Count items not having Out of stock status
test("3.Count items not having out of status",async({page})=>{
    const notOutOfStockitems=page.locator('.card').nth(1).getByRole('listitem').filter({hasNotText:'Out of stock'})
    await expect(notOutOfStockitems).toHaveCount(3)
})

//4.Verify stock status counts
test("4.Verify stock status counts",async({page})=>{
    const instockitems=page.getByRole('listitem').filter({hasText:'In stock'})
    const outofstockitems=page.getByRole('listitem').filter({hasText:'Out of stock'})
    await expect(instockitems).toHaveCount(3)
    await expect(outofstockitems).toHaveCount(2)
})

//5.Count all buttons for John
// expected: Count should be 2
test("5.Count all buttons for John",async({page})=>{
    const johnCount=page.getByRole('listitem').filter({hasText:'👤 John'})
    await expect(johnCount).toHaveCount(2)
})

//6.Find "Subscribe" buttons using multiple conditions
//expected : 2 buttons should be found and visible
test("6.Find 'Subscribe' buttons using multiple conditions",async({page})=>{
    const subscribebtn=page.getByTitle('Subscribe',{exact:true})
    //await expect(subscribebtn).toBeVisible()
    await expect(subscribebtn).toHaveCount(2)
    
})
