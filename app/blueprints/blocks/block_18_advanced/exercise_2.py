def exercise_2():
    class Producto:
        def __init__(self, nombre: str, precio: float):
            self.nombre = nombre
            self.precio = precio

        @property
        def precio(self) -> float:
            return self._precio

        @precio.setter
        def precio(self, valor: float):
            if not isinstance(valor, (int, float)):
                raise TypeError("El precio debe ser un número")
            if valor < 0:
                raise ValueError("El precio no puede ser negativo")
            self._precio = round(float(valor), 2)

        def aplicar_descuento(self, porcentaje: float):
            if not (0 < porcentaje < 100):
                raise ValueError("El porcentaje debe estar entre 0 y 100")
            self._precio = round(self._precio * (1 - porcentaje / 100), 2)

    resultado = ["=== @property con setter — Clase Producto ===", ""]

    p = Producto("Laptop", 900.0)
    resultado.append(f"Producto creado : {p.nombre} | precio: ${p.precio}")

    p.precio = 850.0
    resultado.append(f"Precio actualizado a: ${p.precio}")

    p.aplicar_descuento(10)
    resultado.append(f"Tras descuento 10%  : ${p.precio}")

    resultado.append("")
    resultado.append("Intentando asignar precio negativo (-50)...")
    try:
        p.precio = -50
    except ValueError as e:
        resultado.append(f"ValueError: {e}")

    resultado.append("Intentando asignar precio como texto ('caro')...")
    try:
        p.precio = "caro"
    except TypeError as e:
        resultado.append(f"TypeError: {e}")

    resultado.append("")
    resultado.append(f"Precio final intacto: ${p.precio}")

    return resultado