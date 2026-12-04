import {test, expect} from '../../fixtures/api/auth';

test('Retrieve customer info @api', async ({request,authToken})=>{
    const response = await request.get(`${process.env.API_BASE_URL}/users/me`,
        {
            headers: {Authorization: `Bearer ${authToken}`}
        }
    );
   expect(response.status()).toBe(200);  
   const body = await response.json();
   expect(body.email).toBe(process.env.CUSTOMER_EMAIL);
 
})