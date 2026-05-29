from abc import ABC, abstractmethod

def exercise_1():
    class Figura(ABC):
        @abstractmethod
        def area(self) -> float:
            pass

        @abstractmethod
        def perimetro(self) -> float:
            pass

    class Triangulo(Figura):
        def __init__(self, base: float, altura: float,
                     lado_a: float, lado_b: float, lado_c: float):
            if base <= 0 or altura <= 0:
                raise ValueError("Base y altura deben ser positivos")
            self.base   = base
            self.altura = altura
            self.lado_a = lado_a
            self.lado_b = lado_b
            self.lado_c = lado_c

        def area(self) -> float:
            return round((self.base * self.altura) / 2, 2)

        def perimetro(self) -> float:
            return round(self.lado_a + self.lado_b + self.lado_c, 2)

    t1 = Triangulo(10, 5, 10, 7, 8)
    t2 = Triangulo(6,  4, 6,  5, 5)

    resultado = [
        "=== Clase Abstracta Figura ===",
        "Figura define area() y perimetro() como métodos abstractos.",
        "Triangulo DEBE implementarlos o Python lanzará TypeError.",
        "",
        f"Triangulo 1 → base={t1.base}, altura={t1.altura}",
        f"  area()      = {t1.area()}",
        f"  perimetro() = {t1.perimetro()}",
        "",
        f"Triangulo 2 → base={t2.base}, altura={t2.altura}",
        f"  area()      = {t2.area()}",
        f"  perimetro() = {t2.perimetro()}",
        "",
        "Intentando instanciar Figura directamente...",
    ]

    try:
        Figura()
    except TypeError as e:
        resultado.append(f"TypeError: {e}")
        resultado.append("No se puede instanciar una clase abstracta.")

    return resultado