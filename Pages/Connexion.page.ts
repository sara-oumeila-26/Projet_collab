import { expect, type Locator, type Page } from "@playwright/test"

export class ConnexionPage {
    readonly page: Page

    constructor(p: Page) {
        this.page = p
    }

    element = {
        email_input: () => this.page.locator("#champ-email"),
        pass_input: () => this.page.locator("#champ-password"),
        bt_cnx: () => this.page.locator("#bouton-connexion"),
        
    }

    // mÃ©thodes
    async saisirEmail(email: string): Promise<void> {
        await this.element.email_input().fill(email)
    }
    async saisirPassword(pass: string): Promise<void> {
        await this.element.pass_input().fill(pass)
    }
    async cliquebutton(): Promise<void> {
        await this.element.bt_cnx().click()
    }
}
