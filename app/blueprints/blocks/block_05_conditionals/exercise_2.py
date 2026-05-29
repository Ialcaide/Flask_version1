def exercise_2():
    scores = [95, 85, 75, 65, 50]
    resultado = []
    for score in scores:
        if score >= 90:   grade = "A"
        elif score >= 80: grade = "B"
        elif score >= 70: grade = "C"
        elif score >= 60: grade = "D"
        else:             grade = "F"
        resultado.append(f"Nota {score} -> Calificacion: {grade}")
    return {"status": "success", "resultado": resultado}