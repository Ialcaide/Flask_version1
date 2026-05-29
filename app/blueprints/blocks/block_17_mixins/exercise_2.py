
def exercise_2():
    class ValidacionMixin:
        def validate_email(self, email: str):
            if "@" not in email or ".com" not in email:
                raise ValueError("Email invalido")
 
        def validate_age(self, age: int):
            if age < 18:
                raise ValueError("La edad debe ser mayor o igual a 18")
 
    class Usuario(ValidacionMixin):
        def __init__(self, name: str, email: str, age: int):
            self.validate_email(email)
            self.validate_age(age)
            self.name  = name
            self.email = email
            self.age   = age
 
    resultado = ["ESCENARIO A: Datos validos"]
 
    try:
        user = Usuario("Ana Gomez", "ana@correo.com", 22)
        resultado.append(f"Nombre : {user.name}")
        resultado.append(f"Email  : {user.email}")
        resultado.append(f"Edad   : {user.age}")
    except ValueError as e:
        resultado.append(f"Error: {e}")
 
    resultado.append("ESCENARIO B: Menor de edad (15)")
 
    try:
        Usuario("Pedrito", "pedro@correo.com", 15)
    except ValueError as e:
        resultado.append(f"Validacion bloqueada: {e}")
 
    return {"status": "success", "resultado": resultado}
