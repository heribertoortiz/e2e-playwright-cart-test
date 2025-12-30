import { Page, expect } from '@playwright/test';

export async function assertProduct(page: Page, heading: string) {
    //Afirmar el primer nombre del producto
    const firstProducHeading = page.getByRole('heading', { //Busca un heading en el carrito con: El mismo nombre del producto agregado
        name: heading
    });
    await expect(firstProducHeading).toBeVisible(); //Verifica que sea visible
}

export async function getSubtotal(page: Page) {
    const subTotalWrapper = page.getByText('Subtotal').locator('..').locator('.font-semibold'); //Encuentra el texto "Subtotal"--Sube al contenedor padre--Busca el valor numérico con .font-semibold
    const subtotal = await subTotalWrapper.textContent(); //Obtener y transformar el subtotal
    return Number(subtotal?.substring(1));
    
}