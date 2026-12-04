import  {test, expect} from '@playwright/test';


const expectedProductStructure = expect.objectContaining({
  id: expect.any(Number),
  name: expect.any(String),
  description: expect.any(String),
  stock: expect.any(Number),
  price: expect.any(Number),
  is_location_offer: expect.any(Number),
  is_rental: expect.any(Number),
  co2_rating: expect.any(String),
  brand_id: expect.any(Number),
  category_id: expect.any(Number),
  product_image_id: expect.any(Number),
  is_eco_friendly: expect.any(Boolean),
  product_image: expect.objectContaining({
    id: expect.any(Number),
    by_name: expect.any(String),
    by_url: expect.any(String),
    source_name: expect.any(String),
    source_url: expect.any(String),
    file_name: expect.any(String),
    title: expect.any(String),
  }),
  category: expect.objectContaining({
    id: expect.any(Number),
    parent_id: expect.any(Number),
    name: expect.any(String),
    slug: expect.any(String),
  }),
  brand: expect.objectContaining({
    id: expect.any(Number),
    name: expect.any(String),
    slug: expect.any(String),
  }),
});

test('Get product by ID @api', async({request})=>{

    const response = await request.get(`${process.env.API_BASE_URL}/products/1`,
    );

    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    expect(responseBody).toEqual(expectedProductStructure);
    
})