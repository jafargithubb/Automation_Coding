import {request} from "@playwright/test"

export class ApiClient {
     async getPetDetails(): Promise<string[]>{
        const apiContext =await request.newContext();
        const response = await apiContext.get("https://petstore.swagger.io/v2/pet/findByStatus?status=available");
        const pets = await response.json();
        return pets.slice(0,5).map((p:any)=> p.name).filter((name: string)=> name);
     
    } 
}