import { Given,When,Then } from  "@cucumber/cucumber";
import { chromium,Browser,Page } from "@playwright/test";
import { ApiClient } from "../utils/apiClient";
import {strict as assert }from 'assert';


let petNames :string[]=[];
let searchResults: Record<string,boolean> = {};
let page: Page;

Given ("I fetch top 5 pet names from API",async function () {
//  petNames =["Dogs","cat","Barsik","doggie","fish"];
//  console.log("Fetched pet names:", petNames);
const api =new ApiClient();
petNames = await api.getPetDetails();
console.log("Fetched pet names:", petNames);
});


 When("I search each pet name on Google browser", async function(){
 const browser =await chromium.launch({headless:false});
const context = await browser.newContext();
 page = await context.newPage();
channel:"msedge"

  for(const pet of petNames){
  await page.goto(`https://www.bing.com/search?q=${pet}`);
  const resultsExist = await page.locator('#sb_form_q').isVisible();
  searchResults[pet]= resultsExist;
  console.log(`Searching on msEdge: ${pet}`);
 }
  
});
 

Then ("I can see results displayed for each pet", async function(){
    for (const pet of petNames){
await page.goto('https://www.bing.com/search?q=${pet}');
     console.log(`checking result for: ${pet}`);
      await this.page.waitForSelector("li.b_algo h2 a",{timeout:1000});
       //const resultsExist = await this.page.textContent("h3").first().isVisible;
      const result = await page.$("li.b_algo h2 a");
      if(result){
        const text =await result.textContent();
        console.log(`${pet}:${text}`);}
        else{
        throw new Error (`result not founf for ${pet}`);
        }
      }
    // assert.strictEqual(
    //    searchResults[pet],
    //     true,
    //     `Result not found for ${pet}`
    
    
    }
       
);
 


 
