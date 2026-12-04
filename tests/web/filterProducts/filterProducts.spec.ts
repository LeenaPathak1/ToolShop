import {expect} from '@playwright/test';
import {test} from '../../../fixtures/web/pageObjects';
import emptyProductsResponse from '../../../testdata/productResponses.json';
import {handTools} from '../../../testdata/products';

for(const tool of handTools){
test(`Filter products by ${tool} @regression`,async({page, productsPage})=>{
    const toolCategoryId = await productsPage.getCategoryId(tool);
    const responsePromise = page.waitForResponse(response=>{
        const request = response.request();
        const postData = request.postData();
        const requestURL = new URL(response.url()); 
        return (
            response.request().method() === 'QUERY'
            && requestURL.pathname === '/products' 
            && postData?.includes(toolCategoryId!) === true
        );
    });
    
    const [response] = await Promise.all([
        responsePromise,
        productsPage.checkCategory(tool)
    ]);
    
    expect(response.ok()).toBe(true);
    const apiResponse = await response.json();
    const apiProductNames : string[] = apiResponse.data.map((product:{name: string}) =>product.name);
    await expect(productsPage.searchResults).toHaveCount(apiProductNames.length);
    const displayedProductText = await productsPage.getSearchResultsText();
    for(let i=0;i<apiProductNames.length;i++){
        expect(displayedProductText[i].toLowerCase()).toContain(apiProductNames[i].toLowerCase());
    }
    await productsPage.uncheckCategory(tool);
});
}

test('Show no results when Hammer tool is selected @regression', async ({ page, productsPage }) => {
    const hammerCategoryId = await productsPage.getCategoryId('Hammer');
    expect(hammerCategoryId).not.toBeNull();

    await page.route('**/products**', async route => {
        let payload : {by_category:string}|undefined;
        const request = route.request();
        const postData = request.postData();
        try{
             payload = postData ? JSON.parse(postData) : undefined;
        } catch{
           
        }
        const isHammerFilter = payload?.by_category === hammerCategoryId;
        if (isHammerFilter) {
            console.log('Intercepted request for Hammer filter. Returning empty response.');
            //const response = await route.fetch();
            await route.fulfill({ 
              //  response,
                json: emptyProductsResponse.empty});
            return;
        }

        await route.continue();
    });

    await productsPage.checkCategory('Hammer');
    await expect(productsPage.noProductsFoundMessage).toBeVisible();
});


