import {test,expect} from "@playwright/test"

test("playwright built in locators",async({page})=>{
    await page.goto("https://sdetqa.vercel.app/pw-locators-demo-app")

    //getByRole()
    const projectlink=page.getByRole('link',{name:'Projects'})
    await expect(projectlink).toBeVisible()

    const signinButton=page.getByRole('button',{name:'Sign In'})
    await expect(signinButton).toBeVisible()
    await signinButton.click()

    //getByText()
    const textelement =page.getByText('Welcome, John! 👋')
    await expect(textelement).toBeVisible()

    //getByLabel()
    const firstnamefield=page.getByLabel("First Name")
    await expect(firstnamefield).toBeVisible()
    await firstnamefield.fill("Amrit")

    //getByPlaceholder()
    const username=page.getByPlaceholder("Enter your username")
    await expect(username).toBeVisible()
    await username.fill("Amrit Manash")

    //getByAltText()
    const appleImage=page.getByAltText("Red apple fruit")
    await expect(appleImage).toBeVisible()

    

})
