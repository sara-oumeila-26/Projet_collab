import { expect, type Locator, type Page } from "@playwright/test"

export class tableauBord {
    readonly page: Page

    constructor(p: Page) {
        this.page = p
    }

    element = {
        bt_decnx: () => this.page.locator("#bouton-deconnexion"),
        
    }

   
       getBtDeconnexion(){
        return this.element.bt_decnx()
    }
}
