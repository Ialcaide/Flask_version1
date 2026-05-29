
# Ejercicio 1 ------------------------------------------------------------
def exercise_1():
    class PromedioMixin:
        def calculate_average(self, grades: list) -> float:
            if not grades: return 0.0
            return round(sum(grades) / len(grades), 2)

    class Student(PromedioMixin):
        def __init__(self, name: str, grades: list):
            self.name   = name
            self.grades = grades

    student = Student("Luis", [8.5, 9.0, 7.5, 10.0])
    average = student.calculate_average(student.grades)

    return {"status": "success", "resultado": [
        f"Estudiante : {student.name}",
        f"Notas      : {student.grades}",
        f"Promedio   : {average}",
    ]}