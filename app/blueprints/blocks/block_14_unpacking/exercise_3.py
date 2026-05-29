
# Ejercicio 3 ------------------------------------------------------------
def exercise_3():
    dict1    = {"a": 1}
    dict2    = {"b": 2}
    combined = {**dict1, **dict2}
 
    return {"status": "success", "resultado": [
        f"dict1    : {dict1}",
        f"dict2    : {dict2}",
        "combined = {**dict1, **dict2}",
        f"combined : {combined}",
        f"dict1 sigue intacto : {dict1}",
        f"dict2 sigue intacto : {dict2}",
    ]}