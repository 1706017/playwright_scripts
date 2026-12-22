import {test,expect} from "@playwright/test"

test.beforeEach(async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
})

test.afterEach(async({page})=>{
    await page.close()
})

const baseUrl="https://demowebshop.tricentis.com/"

//1.Application loading
//Exapected result : The application should load successfully
test("1.Verify application loading",async({page})=>{
    await expect(page).toHaveURL(baseUrl)
    console.log("Application is loading with success....")
})

//2.Logo visibility on the page
//The logo should be visible on the page
test("2.Logo visibility on the page",async({page})=>{
    //tag[attribute='value']
    const logo=page.locator("img[alt='Tricentis Demo Web Shop']")
    await expect(logo).toBeVisible()
    console.log("Logo is visible...")

})

//Test 3: Find Products Containing "computer"
//Expected result : At least one matching product should be displayed
test("3.Products containing Computer",async({page})=>{
    const products=page.locator("h2>a[href*='computer']")
    const products_count=await products.count()
    console.log("Product count matching with computer is:-->",products_count)
    expect(products_count).toBeGreaterThan(0)
})

//Test 4: Print product details
//Expected result : Product names should be displayed in the console
test("4.Print product on console",async({page})=>{
    const products=page.locator("h2>a[href*='computer']")
    const first_product=await products.first().textContent()
    const second_product=await products.nth(2).textContent()
    const last_product=await products.last().textContent()
    console.log(first_product)
    console.log(second_product)
    console.log(last_product)

})

//Test 5: Find Products Starting with "/build"
//Expected result : At least one matching product should exist

test("5.Find Products Starting with '/build'",async({page})=>{
    const build_prds=page.locator("h2>a[href*='/build']")
    const count_build_prd=await build_prds.count()
    expect(count_build_prd).toBeGreaterThan(0)
    console.log("Product count starting with /builds are ",count_build_prd)
})

//Test 6: Verify Register Link
//Expected result : The register link should be visible
test("6.Verify Register Link",async({page})=>{
    const register_url=page.locator("a[href='/register']")
    await expect(register_url).toBeVisible()
})

//Test 7:Verify Last Social Media Link
//Expected result : The text should be Google+
test("7.Verify Last Social Media Link",async({page})=>{
    const gogle_link=await page.locator("ul a[href*='plus.google.com/']").textContent()
    expect(gogle_link).toEqual("Google+")
    console.log(gogle_link)

})
