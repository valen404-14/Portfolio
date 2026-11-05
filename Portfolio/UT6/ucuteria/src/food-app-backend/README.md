# Food App Backend (JSON Server)

```bash
npm install
npm start        # http://0.0.0.0:3000, accesible desde el celular en la misma red
npm run reset    # vuelve a los datos iniciales (seed.json)
```

## Datos

- **categorias**: `id`, `nombre`, `icono`
- **menus**: `id`, `categoriaId`, `nombre`, `descripcion`, `precio`, `cantidad`, `imagen` (URL), `vegetariano`, `tiempoPreparacion` (min), `destacado`
- **compras**: vacía, para registrar compras

Hay un menú con `cantidad: 0` para probar el caso "sin stock". Las fotos son de [TheMealDB](https://www.themealdb.com) (uso educativo; si cambian sus URLs, la app funciona igual pero sin fotos).

## Endpoints útiles

| Método | Ruta | Uso |
|---|---|---|
| GET | `/menus` | Todos los menús |
| GET | `/menus?categoriaId=5` | Filtrar por categoría |
| GET | `/menus?vegetariano=true` | Solo vegetarianos |
| GET | `/menus?destacado=true` | Destacados |
| GET | `/menus?nombre_like=pizza` | Buscar por nombre |
| GET | `/menus?_sort=precio&_order=asc` | Ordenar por precio |
| GET | `/menus/1?_expand=categoria` | Menú con su categoría incluida |
| GET | `/categorias?_embed=menus` | Categorías con sus menús |
| POST | `/menus` | Agregar comida |
| PATCH | `/menus/:id` | Actualizar stock `{ "cantidad": n }` |
| POST | `/compras` | Registrar compra `{ items, total, fecha }` |

## Desde la app

```js
const API_URL = "http://192.168.1.42:3000"; // IP de tu PC
```

Con ngrok (`npx ngrok http 3000`), agregá el header `"ngrok-skip-browser-warning": "true"` a los fetch.
