// CARRITO FUNCIONAL - VERSIÓN DEFINITIVA
document.addEventListener("DOMContentLoaded", function() {
    console.log("✅ Página cargada - Inicializando carrito");
    
    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    
    // Crear overlay del carrito si no existe
    let overlay = document.getElementById('carrito-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'carrito-overlay';
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.9);
            display: none;
            justify-content: center;
            align-items: center;
            z-index: 1000;
        `;
        
        overlay.innerHTML = `
            <div style="
                background: #1a1a1a;
                color: white;
                padding: 25px;
                border-radius: 15px;
                width: 90%;
                max-width: 500px;
                max-height: 80vh;
                overflow-y: auto;
                border: 2px solid #00ff88;
            ">
                <h2 style="color: #00ff88; margin-bottom: 20px; text-align: center;">🛒 Tu Carrito</h2>
                <div id="lista-carrito" style="min-height: 100px;"></div>
                <div id="total-carrito" style="font-weight: bold; margin: 20px 0; font-size: 18px; color: #00ff88;"></div>
                <div style="display: flex; gap: 10px; justify-content: center;">
                    <button onclick="vaciarCarrito()" style="
                        padding: 10px 20px;
                        background: #ff0055;
                        color: white;
                        border: none;
                        border-radius: 25px;
                        cursor: pointer;
                        font-weight: bold;
                    ">Vaciar Carrito</button>
                    <button onclick="cerrarCarrito()" style="
                        padding: 10px 20px;
                        background: #6c757d;
                        color: white;
                        border: none;
                        border-radius: 25px;
                        cursor: pointer;
                        font-weight: bold;
                    ">Cerrar</button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);
    }

    // CONFIGURAR CONTADOR DEL CARRITO - VERSIÓN CORREGIDA
    const carritoLink = document.getElementById('carrito-link');
    if (carritoLink) {
        console.log("✅ Enlace del carrito encontrado");
        
        // Asegurar que el link tenga posición relativa
        carritoLink.style.position = 'relative';
        
        // Crear o actualizar contador
        let contador = document.getElementById('contador-carrito');
        if (!contador) {
            contador = document.createElement('span');
            contador.id = 'contador-carrito';
            contador.style.cssText = `
                position: absolute;
                top: -8px;
                right: -8px;
                background: #ff0055;
                color: white;
                border-radius: 50%;
                width: 22px;
                height: 22px;
                font-size: 12px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-weight: bold;
                z-index: 1001;
            `;
            carritoLink.appendChild(contador);
        }

        // Event listener para abrir carrito
        carritoLink.addEventListener('click', function(e) {
            e.preventDefault();
            console.log("✅ Abriendo carrito...");
            abrirCarrito();
        });
        
        // Actualizar contador inicial
        actualizarContador();
    } else {
        console.error("❌ No se encontró el enlace del carrito");
    }

    // Agregar event listeners a los botones "Agregar al carrito"
    const botonesAgregar = document.querySelectorAll('.agregar-carrito');
    console.log(`✅ Encontrados ${botonesAgregar.length} botones de agregar al carrito`);
    
    botonesAgregar.forEach(boton => {
        boton.addEventListener('click', function(e) {
            e.stopPropagation(); // Evitar que el click se propague al card
            const card = this.closest('.producto');
            const nombre = card.getAttribute('data-nombre');
            const precio = parseFloat(card.getAttribute('data-precio'));
            
            console.log(`✅ Agregando producto: ${nombre} - Bs ${precio}`);
            agregarAlCarrito(nombre, precio);
        });
    });
});

// FUNCIÓN PARA AGREGAR PRODUCTOS AL CARRITO
function agregarAlCarrito(nombre, precio) {
    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    
    // Verificar si el producto ya está en el carrito
    const productoExistente = carrito.find(item => item.nombre === nombre);
    
    if (productoExistente) {
        productoExistente.cantidad += 1;
    } else {
        carrito.push({
            nombre: nombre,
            precio: precio,
            cantidad: 1
        });
    }
    
    // Guardar en localStorage
    localStorage.setItem('carrito', JSON.stringify(carrito));
    
    // Actualizar interfaz
    actualizarContador();
    mostrarMensaje(`✅ ${nombre} agregado al carrito`);
    
    console.log("Carrito actual:", carrito);
}

// FUNCIÓN PARA ACTUALIZAR CONTADOR - VERSIÓN CORREGIDA
function actualizarContador() {
    const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    let contador = document.getElementById('contador-carrito');
    
    // Si no existe el contador, crearlo
    if (!contador) {
        const carritoLink = document.getElementById('carrito-link');
        if (carritoLink) {
            contador = document.createElement('span');
            contador.id = 'contador-carrito';
            contador.style.cssText = `
                position: absolute;
                top: -8px;
                right: -8px;
                background: #ff0055;
                color: white;
                border-radius: 50%;
                width: 22px;
                height: 22px;
                font-size: 12px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-weight: bold;
                z-index: 1001;
            `;
            carritoLink.style.position = 'relative';
            carritoLink.appendChild(contador);
        }
    }
    
    if (contador) {
        const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
        contador.textContent = totalItems;
        // SIEMPRE mostrar el contador
        contador.style.display = 'flex';
        console.log(`🔄 Contador actualizado: ${totalItems} productos`);
    }
}

// FUNCIÓN PARA ABRIR CARRITO
function abrirCarrito() {
    const overlay = document.getElementById('carrito-overlay');
    const lista = document.getElementById('lista-carrito');
    const totalElemento = document.getElementById('total-carrito');
    
    if (!overlay || !lista || !totalElemento) {
        console.error("❌ Elementos del carrito no encontrados");
        return;
    }
    
    const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    
    // Limpiar lista
    lista.innerHTML = '';
    
    if (carrito.length === 0) {
        lista.innerHTML = '<p style="text-align: center; color: #888; font-style: italic;">Tu carrito está vacío</p>';
        totalElemento.textContent = 'Total: Bs 0.00';
    } else {
        let total = 0;
        
        carrito.forEach((item, index) => {
            const itemTotal = item.precio * item.cantidad;
            total += itemTotal;
            
            const div = document.createElement('div');
            div.style.cssText = `
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 12px;
                border-bottom: 1px solid #333;
                margin-bottom: 8px;
            `;
            
            div.innerHTML = `
                <div>
                    <strong>${item.nombre}</strong>
                    <br>
                    <small>Cantidad: ${item.cantidad} × Bs ${item.precio.toFixed(2)}</small>
                </div>
                <div>
                    <strong style="color: #00ff88;">Bs ${itemTotal.toFixed(2)}</strong>
                    <button onclick="eliminarDelCarrito(${index})" style="
                        margin-left: 10px;
                        background: #ff0055;
                        color: white;
                        border: none;
                        border-radius: 5px;
                        padding: 5px 10px;
                        cursor: pointer;
                        font-size: 12px;
                    ">Eliminar</button>
                </div>
            `;
            
            lista.appendChild(div);
        });
        
        totalElemento.textContent = `Total: Bs ${total.toFixed(2)}`;
    }
    
    overlay.style.display = 'flex';
}

// FUNCIÓN PARA VACIAR CARRITO COMPLETO
function vaciarCarrito() {
    localStorage.removeItem('carrito');
    mostrarMensaje('🗑️ Carrito vaciado');
    abrirCarrito();
    actualizarContador();
}

// FUNCIÓN PARA ELIMINAR PRODUCTOS INDIVIDUALES
function eliminarDelCarrito(index) {
    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    
    if (index >= 0 && index < carrito.length) {
        const productoEliminado = carrito[index].nombre;
        carrito.splice(index, 1);
        localStorage.setItem('carrito', JSON.stringify(carrito));
        
        // Actualizar interfaz
        abrirCarrito();
        actualizarContador();
        mostrarMensaje(`🗑️ ${productoEliminado} eliminado del carrito`);
    }
}

// FUNCIÓN PARA CERRAR CARRITO
function cerrarCarrito() {
    const overlay = document.getElementById('carrito-overlay');
    if (overlay) {
        overlay.style.display = 'none';
    }
}

// FUNCIÓN PARA MOSTRAR MENSAJES
function mostrarMensaje(mensaje) {
    // Crear toast si no existe
    let toast = document.getElementById('toast-mensaje');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast-mensaje';
        toast.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            background: #00ff88;
            color: #111;
            padding: 12px 20px;
            border-radius: 25px;
            font-weight: 600;
            z-index: 2000;
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.3s ease;
        `;
        document.body.appendChild(toast);
    }
    
    toast.textContent = mensaje;
    toast.style.opacity = '1';
    toast.style.transform = 'translateY(0)';
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(30px)';
    }, 3000);
}

// Cerrar carrito al hacer clic fuera
document.addEventListener('click', function(e) {
    const overlay = document.getElementById('carrito-overlay');
    if (overlay && overlay.style.display === 'flex' && e.target === overlay) {
        cerrarCarrito();
    }
});