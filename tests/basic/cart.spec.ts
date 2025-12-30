import { test, expect } from '@playwright/test';

test('El artículo se añade al carrito de compras.', async ({ page }) => { //Items are added to the shopping cart
    await page.goto('/products');

    const firstProductWrapper = page.locator('.p-6').first(); //Busca todos los elementos con la clase .p-6
    const firstProductName = await firstProductWrapper.getByRole('heading').first().textContent(); //Dentro del wrapper del producto: Busca un elemento con rol heading --Toma el primero--Extrae su texto
    const firstProductPrice = await firstProductWrapper.locator('.font-bold').textContent(); //Busca un elemento con clase .font-bold --Obtiene el texto (precio)
    const firstButton = firstProductWrapper.getByRole('button', { //Localización del botón “Add to cart”
        name: 'Add to cart'
    });

    await firstButton.click();
    await page.locator('[data-test-id="header-cart-button"]').getByRole('button').click(); //Localiza el botón del carrito usando data-test-id --Dentro de ese contenedor:--Busca el botón--Hace click

    //Afirmar el primer nombre del producto
    const firstProducHeading = page.getByRole('heading', { //Busca un heading en el carrito con: El mismo nombre del producto agregado
        name: firstProductName!
    });
    await expect(firstProducHeading).toBeVisible(); //Verifica que sea visible

    //El subtotal mostrado coincide con el precio del producto agregado
    const subTotalWrapper = page.getByText('Subtotal').locator('..').locator('.font-semibold'); //Encuentra el texto "Subtotal"--Sube al contenedor padre--Busca el valor numérico con .font-semibold
    const subtotal = await subTotalWrapper.textContent(); //Obtener y transformar el subtotal
    const expectedSubTotal = Number(subtotal?.substring(1));
    const actualSubtotal = Number(firstProductPrice?.substring(1)); //Obtener el precio real del producto: Obtener el precio real del producto
    expect(actualSubtotal).toEqual(expectedSubTotal); //Valida que el subtotal del carrito es igual al precio del producto agregado

});