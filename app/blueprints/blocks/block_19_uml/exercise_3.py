def exercise_3():
    import datetime
 
    class DetalleFactura:
        def __init__(self, descripcion: str, cantidad: int, precio_unitario: float):
            if cantidad <= 0:
                raise ValueError("La cantidad debe ser mayor a 0")
            if precio_unitario < 0:
                raise ValueError("El precio no puede ser negativo")
            self.descripcion     = descripcion
            self.cantidad        = cantidad
            self.precio_unitario = precio_unitario
 
        @property
        def subtotal(self) -> float:
            return round(self.cantidad * self.precio_unitario, 2)
 
        def __str__(self) -> str:
            return (f"  {self.descripcion:<20} "
                    f"x{self.cantidad}  "
                    f"${self.precio_unitario:.2f}  "
                    f"= ${self.subtotal:.2f}")
 
    class Factura:
        def __init__(self, numero: str, cliente: str):
            if not numero.strip():
                raise ValueError("Numero de factura vacio")
            if not cliente.strip():
                raise ValueError("Cliente vacio")
            self.numero    = numero
            self.cliente   = cliente
            self.fecha     = datetime.date.today().strftime("%d/%m/%Y")
            self._detalles = []
 
        def agregar_item(self, descripcion: str, cantidad: int, precio: float):
            detalle = DetalleFactura(descripcion, cantidad, precio)
            self._detalles.append(detalle)
 
        @property
        def subtotal(self) -> float:
            return round(sum(d.subtotal for d in self._detalles), 2)
 
        @property
        def iva(self) -> float:
            return round(self.subtotal * 0.15, 2)
 
        @property
        def total(self) -> float:
            return round(self.subtotal + self.iva, 2)
 
        @property
        def num_items(self) -> int:
            return len(self._detalles)
 
    # crear factura
    f = Factura("F-2026-001", "Ileana Alcaide")
    f.agregar_item("Laptop ASUS",    1, 850.00)
    f.agregar_item("Mouse Inalamb.", 2,  25.00)
    f.agregar_item("Teclado USB",    1,  35.00)
    f.agregar_item("Memoria USB",    3,  12.00)
 
    resultado = [
        "=== COMPOSICION: Factura ◆──→ DetalleFactura ===",
        "",
        "Diagrama UML:",
        "  Factura ◆──→ DetalleFactura",
        "",
        "COMPOSICION significa:",
        "  - DetalleFactura NO existe sin su Factura.",
        "  - Si se elimina la Factura sus detalles desaparecen.",
        "  - Diferencia con Agregacion: en Agregacion las partes",
        "    pueden existir independientemente.",
        "",
        "=== FACTURA GENERADA ===",
        "",
        f"Factura N: {f.numero}",
        f"Cliente  : {f.cliente}",
        f"Fecha    : {f.fecha}",
        "-" * 45,
    ]
 
    for d in f._detalles:
        resultado.append(str(d))
 
    resultado += [
        "-" * 45,
        f"Subtotal : ${f.subtotal:.2f}",
        f"IVA 15%  : ${f.iva:.2f}",
        f"TOTAL    : ${f.total:.2f}",
        "",
        f"Items registrados: {f.num_items}",
        "",
        "=== VALIDACIONES ===",
        "",
        "Intentando cantidad 0...",
    ]
 
    try:
        DetalleFactura("test", 0, 10)
    except ValueError as e:
        resultado.append(f"ValueError: {e}")
 
    resultado.append("Intentando precio negativo...")
 
    try:
        DetalleFactura("test", 1, -5)
    except ValueError as e:
        resultado.append(f"ValueError: {e}")
 
    return resultado