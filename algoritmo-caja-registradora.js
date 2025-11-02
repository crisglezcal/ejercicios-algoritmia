// ================================================ ALGORITMO DE CAJA REGISTRADORA ================================================

// Disponemos en la caja del siguiente dinero distribuido de la siguiente manera: 234,27 € (información que se debe cargar en un array)

const caja = [
    { 
        valor: 500, 
        tipo: "billete", 
        cantidad: 0 
    },
    { 
        valor: 200, 
        tipo: "billete", 
        cantidad: 0 
    },
    {
        valor: 100, 
        tipo: "billete", 
        cantidad: 0 
    },
    { 
        valor: 50, 
        tipo: "billete", 
        cantidad: 1 
    },
    { 
        valor: 20, 
        tipo: "billete", 
        cantidad: 4 
    },
    { 
        valor: 10, 
        tipo: "billete", 
        cantidad: 8 
    },
    { 
        valor: 5, 
        tipo: "billete", 
        cantidad: 2 
    },
    { 
        valor: 2, 
        tipo: "moneda", 
        cantidad: 5 
    },
    { 
        valor: 1, 
        tipo: "moneda", 
        cantidad: 4 
    },
    { 
        valor: 0.5, 
        tipo: "moneda", 
        cantidad: 0 
    },
    { 
        valor: 0.2, 
        tipo: "moneda", 
        cantidad: 0 
    },
    { 
        valor: 0.1, 
        tipo: "moneda", 
        cantidad: 1 
    },
    { 
        valor: 0.05, 
        tipo: "moneda", 
        cantidad: 2 
    },
    { 
        valor: 0.02, 
        tipo: "moneda", 
        cantidad: 3 
    },
    { 
        valor: 0.01, 
        tipo: "moneda", 
        cantidad: 1 
    }
];


/* El programa obtiene un precio de artículo y un importe pagado desglosado (se deben conocer las cantidades entregadas de todos los billetes y monedas) 
y responderá si no hay cambio, si está justo o si se devuelve cambio, de nuevo con el desglose que debe ser lo más óptimo (es decir, si puedo devolver un 
billete de 20, no devuelvo 2 de 10, por ejemplo). Debemos mostrar al final el desglose del cambio y el nuevo estado de la caja. */

// Función para calcular el total de dinero en la caja

function calcularTotalCaja(caja) {
    let totalCaja = 0;
    for (let elemento of caja) {
        total += elemento.valor * elemento.cantidad;
    }
    return totalCaja;
}

console.log (`Total en caja: ${totalCaja} €`)

// Función para procesar el pago y calcular el cambio

function procesarPago(precioArticulo, importePagado, desglosePagado) {
    // PASO 1: Calcular cuánto dinero nos dio el cliente en total (desglosePagado es un array similar a caja)
    let totalPagado = 0;
    for (let elemento of desglosePagado) {
        totalPagado += elemento.valor * elemento.cantidad;
    }   
    
    // PASO 2: Verificar si el pago es suficiente
    if (totalPagado < precioArticulo) {
        return "El importe pagado es insuficiente";
    } 
    // PASO 3: Verificar si pagó exacto
    else if (totalPagado === precioArticulo) {
        return "No hay cambio que devolver";
    } 
    // PASO 4: Calcular cambio (cuando pagó de más)
    else {
        let cambio = totalPagado - precioArticulo;
        let desgloseCambio = [];
        
        // PASO 5: Calcular qué billetes/monedas devolver
        for (let elemento of caja) {
            // Calcular cuántas unidades necesitamos
            let cantidadNecesaria = Math.floor(cambio / elemento.valor);
            // Verificar cuántas tenemos disponibles en caja
            let cantidadDisponible = elemento.cantidad;
            // Tomar la menor cantidad (la que necesitamos o la que tenemos)
            let cantidadADevolver = Math.min(cantidadNecesaria, cantidadDisponible);
            
            // Si debemos devolver alguna cantidad de esta denominación
            if (cantidadADevolver > 0) {
                // Agregar al desglose del cambio
                desgloseCambio.push({
                    valor: elemento.valor,
                    tipo: elemento.tipo,
                    cantidad: cantidadADevolver
                });
                // Restar del cambio pendiente lo que acabamos de devolver
                cambio -= cantidadADevolver * elemento.valor;
                // Quitar de la caja lo que devolvimos
                elemento.cantidad -= cantidadADevolver;
            }
        }
        
        // PASO 6: Verificar si pudimos devolver todo el cambio
        if (cambio > 0) {
            return "No hay suficiente cambio en la caja.";
        }
        
        // PASO 7: Devolver el desglose del cambio
        return desgloseCambio;
    }
}

// Ejemplo de uso
