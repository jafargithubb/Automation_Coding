import { Page } from "@playwright/test";
export class GooglePage{
   constructor(private page: Page){}

    async open(){
        await this.page.goto("https://www.google.com");
    }
    async search(query:string){
        await this.page.fill("textarea[name='q']",query);
        await this.page.press("textarea[name='q']","Enter");
    }
    async validateResults(query:string){
        const results = await this.page.locator("h3").allTextContents();
        return results.some(r => r.toLowerCase().includes(query.toLowerCase()));

    }
   }


