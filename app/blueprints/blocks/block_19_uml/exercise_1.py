def exercise_1():
    # ================================================================
    # EJERCICIO 1 — Identificar todas las relaciones UML
    # ================================================================

    # ASOCIACIÓN — Persona tiene una dirección
    class Direccion:
        def __init__(self, calle: str, ciudad: str):
            self.calle  = calle
            self.ciudad = ciudad

    class Persona:
        def __init__(self, nombre: str, direccion: 'Direccion'):
            self.nombre    = nombre
            self.direccion = direccion  # Asociación: Persona → Direccion

    # AGREGACIÓN — Departamento tiene Empleados (pueden existir sin el depto)
    class Empleado:
        def __init__(self, nombre: str):
            self.nombre = nombre

    class Departamento:
        def __init__(self, nombre: str):
            self.nombre     = nombre
            self.empleados  = []  # Agregación: Departamento ◇→ Empleado

        def agregar(self, empleado: 'Empleado'):
            self.empleados.append(empleado)

    # COMPOSICIÓN — Pedido contiene DetallesPedido (mueren con el pedido)
    class DetallePedido:
        def __init__(self, producto: str, cantidad: int):
            self.producto  = producto
            self.cantidad  = cantidad

    class Pedido:
        def __init__(self, numero: str):
            self.numero  = numero
            self.detalles = []  # Composición: Pedido ◆→ DetallePedido

        def agregar_detalle(self, producto: str, cantidad: int):
            self.detalles.append(DetallePedido(producto, cantidad))

    # HERENCIA — Animal es base de Perro
    class Animal:
        def __init__(self, nombre: str):
            self.nombre = nombre
        def sonido(self): return "..."

    class Perro(Animal):       # Herencia: Perro ──▷ Animal
        def sonido(self): return "¡Guau!"

    # DEPENDENCIA — Reporte usa Impresora temporalmente
    class Impresora:
        def imprimir(self, texto: str) -> str:
            return f"[IMPRESORA] {texto}"

    class Reporte:
        def generar(self, impresora: 'Impresora') -> str:
            return impresora.imprimir("Reporte generado")  # Dependencia

    # REALIZACIÓN — Pagable es interfaz, Factura la implementa
    class Pagable:
        def pagar(self): raise NotImplementedError

    class Factura(Pagable):    # Realización: Factura ──▷▷ Pagable
        def pagar(self): return "Factura pagada"

    # ── instanciar y mostrar ──────────────────────────────────────
    dir1  = Direccion("Av. Principal 123", "Milagro")
    p1    = Persona("Ileana", dir1)

    emp1  = Empleado("Carlos")
    emp2  = Empleado("Ana")
    depto = Departamento("Desarrollo")
    depto.agregar(emp1)
    depto.agregar(emp2)

    pedido = Pedido("PED-001")
    pedido.agregar_detalle("Laptop", 2)
    pedido.agregar_detalle("Mouse",  5)

    perro   = Perro("Bobby")
    reporte = Reporte()
    factura = Factura()

    return [
        "=== RELACIONES UML IDENTIFICADAS ===",
        "",
        "1. ASOCIACIÓN  (──→)",
        f"   Persona '{p1.nombre}' vive en {p1.direccion.calle}, {p1.direccion.ciudad}",
        "   Persona conoce a Direccion pero no la controla.",
        "",
        "2. AGREGACIÓN  (◇──→)",
        f"   Departamento '{depto.nombre}' tiene {len(depto.empleados)} empleados:",
        f"   {[e.nombre for e in depto.empleados]}",
        "   Los empleados existen independientemente del departamento.",
        "",
        "3. COMPOSICIÓN (◆──→)",
        f"   Pedido '{pedido.numero}' contiene {len(pedido.detalles)} detalles:",
        f"   {[(d.producto, d.cantidad) for d in pedido.detalles]}",
        "   Los detalles NO existen sin el pedido.",
        "",
        "4. HERENCIA    (──▷)",
        f"   {perro.nombre} es un Perro que ES UN Animal.",
        f"   Perro.sonido() = '{perro.sonido()}'",
        "",
        "5. DEPENDENCIA (- - →)",
        f"   {reporte.generar(Impresora())}",
        "   Reporte usa Impresora temporalmente como parámetro.",
        "",
        "6. REALIZACIÓN (──▷▷)",
        f"   Factura implementa la interfaz Pagable: '{factura.pagar()}'",
    ]