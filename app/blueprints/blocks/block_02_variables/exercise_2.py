def exercise_2():
    lista = ["manzana", "pera", "uva", "sandia", "mango"]
    return {"status": "success", "resultado": [
        "Manipulacion de elementos dentro de una lista de 5 elementos:",
        f"Lista completa  : {lista}",
        f"Primero [0]     : {lista[0]}",
        f"Ultimo  [-1]    : {lista[-1]}",
        f"Sublista [1:4]  : {lista[1:4]}",
    ]}