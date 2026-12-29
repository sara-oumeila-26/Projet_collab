import { test, expect } from '@playwright/test';
import { ConnexionPage } from '../Pages/Connexion.page';
import { tableauBord } from '../Pages/tableaudebord.page';
import { tableauBord } from '../Pages/tableaudebord.page';

let cp: ConnexionPage
let tab: tableauBord

test.beforeEach('setup', async ({ page }) => {
  
    cp = new ConnexionPage(page)
    tab= new tableauBord(page)


  await page.goto("https://flydesk.thrundrz.fr/login");
});

test('Login with valid creditienl', async ({ page }) => {

 
  await cp.saisirEmail("admin@flydesk.test")
  await cp.saisirPassword("Gestionnaire")
  await cp.cliquebutton()
  await expect(page).toHaveURL("https://flydesk.thrundrz.fr/tableau-de-bord")
  await expect(tab.getBtDeconnexion()).toBeVisible()
})







