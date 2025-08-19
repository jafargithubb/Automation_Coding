import { BeforeAll,AfterAll,setDefaultTimeout } from "@cucumber/cucumber";
import {chromium, Browser} from "@playwright/test";
let browser: Browser;

setDefaultTimeout(60*1000);

BeforeAll(async function (){
    browser= await chromium.launch({headless:false});
    

});
AfterAll(async function(){
    if(browser){
    await browser.close();
    }
});
export {browser};