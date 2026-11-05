//const API_URL = 'http://10.210.216.26:3000'; //para cel
const API_URL = 'http://localhost:3000';

const fetchWithTimeout = async (url, options = {}, timeout = 8000) => {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), timeout);

    try {
        const response = await fetch(url, {
            ...options,
            signal: controller.signal,
        });
        clearTimeout(id);
        return response;
    } catch (error) {
        clearTimeout(id);
        if (error.name === 'AbortError') {
            throw new Error('El servidor tardó demasiado en responder (Timeout).');
        }
        throw error;
    }
};

export const getFoods = async () => {
    try {
        console.log('Pidiendo:', `${API_URL}/menus`);
        const response = await fetchWithTimeout(`${API_URL}/menus`);
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('Error al obtener los menús:', error.name, error.message);
        throw error;
    }
};

export const getFoodById = async (id) => {
    try {
        console.log('Pidiendo:', `${API_URL}/menus/${id}`);
        const response = await fetchWithTimeout(`${API_URL}/menus/${id}`);
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('Error al obtener el menú por id:', error.name, error.message);
        throw error;
    }
};

export const createFood = async (newFood) => {
    try {
        const response = await fetchWithTimeout(`${API_URL}/menus`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                ...newFood,
                precio: Number(newFood.precio),
                cantidad: Number(newFood.cantidad),
                availableMonths: newFood.availableMonths || [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
            }),
        });

        if (!response.ok) {
            throw new Error(`Error HTTP al crear: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error('Error en createFood:', error.name, error.message);
        throw error;
    }
};

export const updateFoodStock = async (id, newQuantity) => {
    try {
        const response = await fetchWithTimeout(`${API_URL}/menus/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ cantidad: newQuantity }),
        });

        if (!response.ok) {
            throw new Error(`Error HTTP al actualizar: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error('Error en updateFoodStock:', error.name, error.message);
        throw error;
    }
};

export const devolverStock = async (productoId) => {
    const food = await getFoodById(productoId);
    return await updateFoodStock(productoId, food.cantidad + 1);
};

export const obtenerCompras = async () => {
    try {
        console.log('Pidiendo:', `${API_URL}/compras`);
        const response = await fetchWithTimeout(`${API_URL}/compras`);
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('Error en obtenerCompras:', error.name, error.message);
        throw error;
    }
};

export const agregarAlCarrito = async (producto) => {
    try {
        // Si el producto ya está en el carrito, sumo 1 a la cantidad
        const respExistente = await fetchWithTimeout(
            `${API_URL}/compras?productoId=${producto.id}`
        );
        if (!respExistente.ok) {
            throw new Error(`Error HTTP al buscar en el carrito: ${respExistente.status}`);
        }
        const existentes = await respExistente.json();

        if (existentes.length > 0) {
            const item = existentes[0];
            const respUpdate = await fetchWithTimeout(`${API_URL}/compras/${item.id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ cantidad: item.cantidad + 1 }),
            });
            if (!respUpdate.ok) {
                throw new Error(`Error HTTP al actualizar el carrito: ${respUpdate.status}`);
            }
            return await respUpdate.json();
        }

        // Si no estaba, lo creo con cantidad 1
        const respCrear = await fetchWithTimeout(`${API_URL}/compras`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                productoId: producto.id,
                nombre: producto.nombre,
                precio: Number(producto.precio),
                imagen: producto.imagen,
                cantidad: 1,
            }),
        });
        if (!respCrear.ok) {
            throw new Error(`Error HTTP al agregar al carrito: ${respCrear.status}`);
        }
        return await respCrear.json();
    } catch (error) {
        console.error('Error en agregarAlCarrito:', error.name, error.message);
        throw error;
    }
};

export const eliminarDelCarrito = async (id) => {
    try {
        const response = await fetchWithTimeout(`${API_URL}/compras/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) {
            throw new Error(`Error HTTP al eliminar del carrito: ${response.status}`);
        }
        return true;
    } catch (error) {
        console.error('Error en eliminarDelCarrito:', error.name, error.message);
        throw error;
    }
};

export const quitarUnoDelCarrito = async (item) => {
    try {
        if (item.cantidad > 1) {
            const response = await fetchWithTimeout(`${API_URL}/compras/${item.id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ cantidad: item.cantidad - 1 }),
            });
            if (!response.ok) {
                throw new Error(`Error HTTP al actualizar el carrito: ${response.status}`);
            }
            return await response.json();
        }
        await eliminarDelCarrito(item.id);
        return null;
    } catch (error) {
        console.error('Error en quitarUnoDelCarrito:', error.name, error.message);
        throw error;
    }
};