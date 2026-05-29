def exercise_3():
    class DataTypes:
        def __init__(self):
            self.texto       : str  = "Hola Python"
            self.lista       : list = ["manzana", "pera", "uva", "sandia", "mango"]
            self.diccionario : dict = {"nombre": "Juan", "edad": 25, "ciudad": "Guayaquil"}
 
    data = DataTypes()
    return {"status": "success", "resultado": [
        "TIPO STR:",
        f"Texto completo      : {data.texto}",
        f"Primer caracter [0] : {data.texto[0]}",
        "TIPO LIST:",
        f"Lista completa      : {data.lista}",
        f"Ultimo elemento [-1]: {data.lista[-1]}",
        "TIPO DICT:",
        f"Diccionario completo: {data.diccionario}",
        f"Valor de 'nombre'   : {data.diccionario['nombre']}",
    ]}