from abc import ABC, abstractmethod
import io, sys

def exercise_1():

    buffer = io.StringIO()
    sys.stdout = buffer

    class IGestion(ABC):
        @abstractmethod
        def registrar(self): pass

    class Biblioteca:
        def __init__(self, nombre):
            self.nombre = nombre

    class Persona:
        def __init__(self, cedula, nombre):
            self.cedula = cedula
            self.nombre = nombre

    class Estudiante(Persona):
        def __init__(self, cedula, nombre, carrera):
            super().__init__(cedula, nombre)
            self.carrera = carrera

    class Libro:
        def __init__(self, codigo, titulo, dias_prestamo):
            self.codigo        = codigo
            self.titulo        = titulo
            self.dias_prestamo = dias_prestamo

    class DetallePrestamo:
        def __init__(self, libro, cantidad):
            self.libro    = libro
            self.cantidad = cantidad
        def total_dias(self):
            return self.libro.dias_prestamo * self.cantidad

    class Prestamo(IGestion):
        def __init__(self, estudiante):
            self.estudiante = estudiante
            self.detalles   = []
        def agregar_libro(self, libro, cantidad):
            self.detalles.append(DetallePrestamo(libro, cantidad))
        def registrar(self, biblioteca):
            print(f"  Biblioteca : {biblioteca.nombre}")
            print(f"  Estudiante : {self.estudiante.nombre}  ({self.estudiante.cedula})")
            print(f"  Carrera    : {self.estudiante.carrera}")
            print()
            for d in self.detalles:
                print(f"    [{d.libro.codigo}] {d.libro.titulo:20}  x{d.cantidad}  ->  {d.total_dias()} dias")
            print(f"  {'TOTAL DIAS':>28}   {self.total_dias()}")
            print()
            print("  Prestamo registrado correctamente")
        def total_dias(self):
            return sum(d.total_dias() for d in self.detalles)

    class Docente(Persona):
        def __init__(self, cedula, nombre, especialidad):
            super().__init__(cedula, nombre)
            self.especialidad = especialidad

    class DetalleMulta:
        def __init__(self, concepto, dias_retraso, valor_dia):
            self.concepto     = concepto
            self.dias_retraso = dias_retraso
            self.valor_dia    = valor_dia
        def subtotal(self):
            return self.dias_retraso * self.valor_dia

    class Multa:
        def __init__(self, estudiante):
            self.estudiante = estudiante
            self._cargos    = []
        def agregar_cargo(self, concepto, dias_retraso, valor_dia):
            self._cargos.append(DetalleMulta(concepto, dias_retraso, valor_dia))
        @property
        def total(self):
            return sum(c.subtotal() for c in self._cargos)
        def emitir(self):
            print(f"  Multa - Estudiante: {self.estudiante.nombre}")
            for c in self._cargos:
                print(f"    {c.concepto:22}  {c.dias_retraso} dias  x  ${c.valor_dia:.2f}  ->  ${c.subtotal():.2f}")
            print(f"  {'TOTAL':>32}       ${self.total:.2f}")

    relaciones = [
        ("HERENCIA",    "Estudiante   ->  Persona",        "Estudiante ES una Persona. Hereda cedula y nombre."),
        ("HERENCIA",    "Docente      ->  Persona",        "Docente ES una Persona. Agrega especialidad."),
        ("REALIZACION", "Prestamo     ->  IGestion",       "Prestamo IMPLEMENTA el contrato: define registrar()."),
        ("AGREGACION",  "Prestamo     ->  Estudiante",     "Prestamo RECIBE al estudiante desde afuera."),
        ("AGREGACION",  "Multa        ->  Estudiante",     "Multa RECIBE al estudiante desde afuera."),
        ("COMPOSICION", "Prestamo     ->  DetallePrestamo","Prestamo CREA sus detalles internamente."),
        ("COMPOSICION", "Multa        ->  DetalleMulta",   "Multa CREA sus cargos internamente."),
        ("ASOCIACION",  "Prestamo     ->  Biblioteca",     "Prestamo USA Biblioteca en registrar()."),
        ("ASOCIACION",  "DetallePrestamo -> Libro",        "DetallePrestamo USA Libro para calcular total_dias()."),
    ]

    print("  SISTEMA BIBLIOTECA - RELACIONES UML")
    print()
    for tipo, clases, desc in relaciones:
        print(f"  [{tipo:12}]  {clases}")
        print(f"                {desc}")
        print()

    print("  EJERCICIO 1 - Registro de Prestamo")
    print()
    bib  = Biblioteca("Biblioteca UNEMI")
    est1 = Estudiante("0912345678", "Ileana Alcaide", "Ing. Software")
    lib1 = Libro("L001", "Python POO",     7)
    lib2 = Libro("L002", "Bases de Datos", 5)
    lib3 = Libro("L003", "Redes I",        3)
    prestamo = Prestamo(est1)
    prestamo.agregar_libro(lib1, 1)
    prestamo.agregar_libro(lib2, 2)
    prestamo.agregar_libro(lib3, 1)
    prestamo.registrar(bib)

    print()
    print("  EJERCICIO 2 - Clase Docente(Persona) - HERENCIA")
    print()
    doc = Docente("0911223344", "Carlos Perez", "Bases de Datos")
    print(f"  Cedula       : {doc.cedula}")
    print(f"  Nombre       : {doc.nombre}")
    print(f"  Especialidad : {doc.especialidad}")
    print()
    print("  Docente ES una Persona - hereda cedula y nombre.")
    print("  Agrega el atributo propio: especialidad.")
    print(f"  MRO: {[c.__name__ for c in Docente.__mro__]}")

    print()
    print("  EJERCICIO 3 - Multa con COMPOSICION")
    print()
    est2  = Estudiante("0922334455", "Maria Lopez", "Software")
    multa = Multa(est2)
    multa.agregar_cargo("Python Basico (L001)", 3, 0.50)
    multa.agregar_cargo("Base de Datos (L002)", 5, 0.50)
    multa.emitir()
    print()
    print("  Multa CREA los DetalleMulta internamente.")
    print("  Si la Multa se elimina, los cargos desaparecen con ella.")

    sys.stdout = sys.__stdout__
    output = buffer.getvalue()
    return output.splitlines()