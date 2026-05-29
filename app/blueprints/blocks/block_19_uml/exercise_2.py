def exercise_2():
    # ================================================================
    # EJERCICIO 2 — Clase Empleado(Persona) — Relación: HERENCIA
    # ================================================================

    class Persona:
        def __init__(self, nombre: str, edad: int, correo: str):
            if not nombre.strip():
                raise ValueError("El nombre no puede estar vacío")
            if edad < 0:
                raise ValueError("La edad no puede ser negativa")
            if "@" not in correo:
                raise ValueError("Correo inválido")
            self.nombre = nombre
            self.edad   = edad
            self.correo = correo

        def presentarse(self) -> str:
            return f"Hola, soy {self.nombre}, tengo {self.edad} años."

        def __str__(self) -> str:
            return f"Persona({self.nombre}, {self.edad})"

    class Empleado(Persona):
        def __init__(self, nombre: str, edad: int, correo: str,
                     cargo: str, salario: float):
            super().__init__(nombre, edad, correo)  # llama a Persona.__init__
            if salario < 0:
                raise ValueError("El salario no puede ser negativo")
            self.cargo   = cargo
            self.salario = salario

        def info_laboral(self) -> str:
            return f"Cargo: {self.cargo} | Salario: ${self.salario:,.2f}"

        def aplicar_aumento(self, porcentaje: float):
            if porcentaje <= 0:
                raise ValueError("El porcentaje debe ser positivo")
            self.salario = round(self.salario * (1 + porcentaje / 100), 2)

        def presentarse(self) -> str:
            base = super().presentarse()
            return f"{base} Trabajo como {self.cargo}."

        def __str__(self) -> str:
            return f"Empleado({self.nombre}, {self.cargo}, ${self.salario})"

    # instanciar
    p1 = Persona("Daniel",  22, "daniel@correo.com")
    e1 = Empleado("Ileana", 21, "ileana@unemi.edu.ec", "Desarrolladora", 1200.0)
    e2 = Empleado("Carlos", 30, "carlos@unemi.edu.ec", "Líder Técnico",  2500.0)

    e1.aplicar_aumento(10)
    e2.aplicar_aumento(5)

    return [
        "=== HERENCIA: Empleado ES UNA Persona ===",
        "",
        "Diagrama UML:",
        "  Persona",
        "    ▲",
        "    │  (herencia)",
        "  Empleado",
        "",
        "Empleado hereda: nombre, edad, correo, presentarse()",
        "Empleado agrega: cargo, salario, info_laboral(), aplicar_aumento()",
        "Empleado sobreescribe: presentarse()",
        "",
        "=== INSTANCIAS ===",
        "",
        f"Persona  : {p1}",
        f"  → {p1.presentarse()}",
        "",
        f"Empleado 1: {e1}",
        f"  → {e1.presentarse()}",
        f"  → {e1.info_laboral()}",
        "",
        f"Empleado 2: {e2}",
        f"  → {e2.presentarse()}",
        f"  → {e2.info_laboral()}",
        "",
        "=== isinstance() verifica la herencia ===",
        f"  isinstance(e1, Empleado) = {isinstance(e1, Empleado)}",
        f"  isinstance(e1, Persona)  = {isinstance(e1, Persona)}",
        f"  isinstance(p1, Empleado) = {isinstance(p1, Empleado)}",
        "",
        "Empleado ES UNA Persona — pero Persona NO ES un Empleado.",
    ]