import { type Page } from '@playwright/test';

export async function addProductToCart(page: Page, index: number) {
    const productWrapper = page.locator('.p-6').nth(index); //Busca todos los elementos con la clase .p-6
    const productName = await productWrapper.getByRole('heading').first().textContent(); //Dentro del wrapper del producto: Busca un elemento con rol heading --Toma el primero--Extrae su texto
    const ProductPrice = await productWrapper.locator('.font-bold').textContent(); //Busca un elemento con clase .font-bold --Obtiene el texto (precio)
    const firstButton = productWrapper.getByRole('button', { //Localización del botón “Add to cart”
        name: 'Add to cart'
    });

    await firstButton.click();

    return {
        name: productName,
        price: Number(ProductPrice?.substring(1))

    }
}