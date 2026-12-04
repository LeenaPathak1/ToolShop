import {test as base, expect} from '@playwright/test';

type APIFixtures = {
    authToken: string
}

export const test = base.extend<APIFixtures>({
    authToken : async ({request}, use)=>{
                const response = await request.post(`${process.env.API_BASE_URL}/users/login`,{
                    data:{
                    email:process.env.CUSTOMER_EMAIL,
                    password:process.env.CUSTOMER_PASSWORD
                }
                })
            expect(response.status()).toBe(200);
            const responseBody = await response.json();
            expect(responseBody.access_token).toBeDefined();
            const token = responseBody.access_token;
            await use(token);  
    }
})

export {expect};