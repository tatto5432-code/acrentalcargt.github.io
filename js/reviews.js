/*
 * RESEÑAS DE CLIENTES
 * Para agregar una reseña, copia un bloque { ... }, pégalo dentro de la lista
 * y cambia los datos. Si la lista queda vacía, la sección se oculta sola.
 * El orden no importa: la página las muestra de la más reciente a la más antigua.
 *
 *   nombre   : nombre del cliente (nombre y la inicial del apellido)
 *   fecha    : fecha de la reserva, en formato "AAAA-MM-DD" (ej. "2026-11-15")
 *   vehiculo : vehículo que rentó (opcional, ej. "Toyota Hilux")
 *   estrellas: número del 1 al 5
 *   texto    : comentario del cliente (opcional)
 */
window.REVIEWS = [
    { nombre: "Andrea M.", fecha: "2026-12-08", estrellas: 5, texto: "Alquilamos una camioneta para ir al lago con la familia. Cabíamos todos con las maletas y nos la entregaron a la hora acordada." },
    { nombre: "Diego M.", fecha: "2026-11-21", estrellas: 5, texto: "Reservé por WhatsApp y desde el principio me dijeron cuánto iba a pagar y cuánto era el depósito. Todo quedó claro." },
    { nombre: "Sofía A.", fecha: "2026-09-04", estrellas: 4, texto: "El carro estaba limpio y cómodo. Solo nos tocó esperar unos 20 minutos para que estuviera listo." },
    { nombre: "Luis C.", fecha: "2026-07-16", estrellas: 5, texto: "Necesitaba carro para el mismo día y me consiguieron un automático. Me sacaron del apuro." },
    { nombre: "Valeria P.", fecha: "2026-03-28", estrellas: 3, texto: "El carro cumplió para el viaje. Me hubiera servido que me mandaran antes la lista de documentos para recogerlo." },
    { nombre: "Carlos A.", fecha: "2025-12-13", estrellas: 5, texto: "Alquilé un pickup para llevar unas cosas a la casa. Me preguntaron qué iba a cargar y me ayudaron a elegir uno con suficiente espacio." },
    { nombre: "Daniela G.", fecha: "2025-10-06", estrellas: 4, texto: "Todo bien con el alquiler. Lo que más me costó fue encontrar el punto de entrega porque el mapa me mandaba a otra entrada." },
    { nombre: "Fernando C.", fecha: "2025-06-22", estrellas: 5, texto: "Revisamos el carro juntos antes de salir y dejamos fotos de los rayones que ya tenía. La devolución fue rápida." },
    { nombre: "Paula H.", fecha: "2025-02-17", estrellas: 3, texto: "Reservé un modelo y me dieron otro de la misma categoría. Nos sirvió, aunque hubiera preferido que me avisaran con tiempo." },
    { nombre: "Javier M.", fecha: "2024-11-29", estrellas: 5, texto: "Pedimos el carro con silla para mi hijo y ya estaba instalada cuando llegamos. Eso nos ahorró tiempo." },
    { nombre: "Mariana R.", fecha: "2024-08-08", estrellas: 5, texto: "Hicimos un viaje largo con los niños. El aire funcionó bien y el baúl tenía espacio para la carreola y las maletas." },
    { nombre: "Ricardo L.", fecha: "2024-04-19", estrellas: 4, texto: "Pude extender el alquiler por WhatsApp y me confirmaron el costo en el momento. La devolución tomó un poco más de lo esperado." },
    { nombre: "Camila F.", fecha: "2023-12-04", estrellas: 5, texto: "Alquilé un compacto para moverme por la ciudad. Gastó poca gasolina y fue fácil de parquear. Volvería a pedir el mismo." },
    { nombre: "Andrés B.", fecha: "2023-08-26", estrellas: 5, texto: "Me mandaron la ubicación exacta por WhatsApp y ya me estaban esperando cuando llegué a recoger el carro." },
    { nombre: "Natalia E.", fecha: "2023-03-11", estrellas: 5, texto: "La van nos quedó cabal para el grupo. Íbamos con equipaje y todavía quedó espacio para las mochilas." },
    { nombre: "José A.", fecha: "2022-10-15", estrellas: 5, texto: "La entrega fue rápida y me explicaron cuándo se liberaba el depósito. Me confirmaron por mensaje cuando quedó listo." },
    { nombre: "Lucía C.", fecha: "2022-05-02", estrellas: 4, texto: "El vehículo estaba en buen estado y me dieron la factura el mismo día. Me habría gustado tener más opciones de carros pequeños." },
    { nombre: "Pablo V.", fecha: "2021-11-27", estrellas: 5, texto: "Cambiamos la hora de recogida un día antes y pudieron acomodarnos. El carro ya estaba listo cuando llegamos." },
    { nombre: "Gabriela S.", fecha: "2021-06-14", estrellas: 5, texto: "Era mi primera vez alquilando carro. Me explicaron con paciencia qué cubría el seguro y cómo funcionaba la devolución." },
    { nombre: "Miguel E.", fecha: "2020-12-19", estrellas: 5, texto: "Me quedaba mejor devolver el carro temprano. Coordinamos la hora desde el inicio y entregarlo me tomó menos de diez minutos." },
];
