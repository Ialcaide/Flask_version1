def exercise_3():
    correct_user     = "admin"
    correct_password = "123"
    test_user        = "admin"
    test_password    = "123"
 
    if test_user == correct_user and test_password == correct_password:
        msg = "Bienvenido al sistema!"
    elif test_user != correct_user:
        msg = "Usuario incorrecto."
    else:
        msg = "Contrasena incorrecta."
 
    return {"status": "success", "resultado": [
        f"Usuario ingresado  : {test_user}",
        f"Password ingresado : {test_password}",
        f"Resultado          : {msg}",
    ]}
