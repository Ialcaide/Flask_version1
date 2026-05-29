from flask import Blueprint, jsonify, request
from functools import reduce
from typing import Optional, List, Dict, Any

from app.blueprints.blocks.block_00_intro.exercise_1 import exercise_1 as b00_e1
from app.blueprints.blocks.block_00_intro.exercise_2 import exercise_2 as b00_e2
from app.blueprints.blocks.block_00_intro.exercise_3 import exercise_3 as b00_e3

from app.blueprints.blocks.block_01_constructor.exercise_1 import exercise_1 as b01_e1
from app.blueprints.blocks.block_01_constructor.exercise_2 import exercise_2 as b01_e2
from app.blueprints.blocks.block_01_constructor.exercise_3 import exercise_3 as b01_e3
from app.blueprints.blocks.block_01_constructor.exercise_4 import exercise_4 as b01_e4

from app.blueprints.blocks.block_02_variables.exercise_1 import exercise_1 as b02_e1
from app.blueprints.blocks.block_02_variables.exercise_2 import exercise_2 as b02_e2
from app.blueprints.blocks.block_02_variables.exercise_3 import exercise_3 as b02_e3

from app.blueprints.blocks.block_03_operators.exercise_1 import exercise_1 as b03_e1
from app.blueprints.blocks.block_03_operators.exercise_2 import exercise_2 as b03_e2
from app.blueprints.blocks.block_03_operators.exercise_3 import exercise_3 as b03_e3

from app.blueprints.blocks.block_04_input_output.exercise_1 import exercise_1 as b04_e1
from app.blueprints.blocks.block_04_input_output.exercise_2 import exercise_2 as b04_e2
from app.blueprints.blocks.block_04_input_output.exercise_3 import exercise_3 as b04_e3

from app.blueprints.blocks.block_05_conditionals.exercise_1 import exercise_1 as b05_e1
from app.blueprints.blocks.block_05_conditionals.exercise_2 import exercise_2 as b05_e2
from app.blueprints.blocks.block_05_conditionals.exercise_3 import exercise_3 as b05_e3

from app.blueprints.blocks.block_06_loops.exercise_1 import exercise_1 as b06_e1
from app.blueprints.blocks.block_06_loops.exercise_2 import exercise_2 as b06_e2
from app.blueprints.blocks.block_06_loops.exercise_3 import exercise_3 as b06_e3

from app.blueprints.blocks.block_07_functions.exercise_1 import exercise_1 as b07_e1
from app.blueprints.blocks.block_07_functions.exercise_2 import exercise_2 as b07_e2
from app.blueprints.blocks.block_07_functions.exercise_3 import exercise_3 as b07_e3

from app.blueprints.blocks.block_08_lists.exercise_1 import exercise_1 as b08_e1
from app.blueprints.blocks.block_08_lists.exercise_2 import exercise_2 as b08_e2
from app.blueprints.blocks.block_08_lists.exercise_3 import exercise_3 as b08_e3

from app.blueprints.blocks.block_09_tuples.exercise_1 import exercise_1 as b09_e1
from app.blueprints.blocks.block_09_tuples.exercise_2 import exercise_2 as b09_e2
from app.blueprints.blocks.block_09_tuples.exercise_3 import exercise_3 as b09_e3

from app.blueprints.blocks.block_10_dictionaries.exercise_1 import exercise_1 as b10_e1
from app.blueprints.blocks.block_10_dictionaries.exercise_2 import exercise_2 as b10_e2
from app.blueprints.blocks.block_10_dictionaries.exercise_3 import exercise_3 as b10_e3

from app.blueprints.blocks.block_11_sets.exercise_1 import exercise_1 as b11_e1
from app.blueprints.blocks.block_11_sets.exercise_2 import exercise_2 as b11_e2
from app.blueprints.blocks.block_11_sets.exercise_3 import exercise_3 as b11_e3

from app.blueprints.blocks.block_12_exceptions.exercise_1 import exercise_1 as b12_e1
from app.blueprints.blocks.block_12_exceptions.exercise_2 import exercise_2 as b12_e2
from app.blueprints.blocks.block_12_exceptions.exercise_3 import exercise_3 as b12_e3

from app.blueprints.blocks.block_13_decorators.exercise_1 import exercise_1 as b13_e1
from app.blueprints.blocks.block_13_decorators.exercise_2 import exercise_2 as b13_e2
from app.blueprints.blocks.block_13_decorators.exercise_3 import exercise_3 as b13_e3

from app.blueprints.blocks.block_14_unpacking.exercise_1 import exercise_1 as b14_e1
from app.blueprints.blocks.block_14_unpacking.exercise_2 import exercise_2 as b14_e2
from app.blueprints.blocks.block_14_unpacking.exercise_3 import exercise_3 as b14_e3

from app.blueprints.blocks.block_15_higher_order.exercise_1 import exercise_1 as b15_e1
from app.blueprints.blocks.block_15_higher_order.exercise_2 import exercise_2 as b15_e2
from app.blueprints.blocks.block_15_higher_order.exercise_3 import exercise_3 as b15_e3

from app.blueprints.blocks.block_16_files_json.exercise_1 import exercise_1 as b16_e1
from app.blueprints.blocks.block_16_files_json.exercise_2 import exercise_2 as b16_e2
from app.blueprints.blocks.block_16_files_json.exercise_3 import exercise_3 as b16_e3

from app.blueprints.blocks.block_17_mixins.exercise_1 import exercise_1 as b17_e1
from app.blueprints.blocks.block_17_mixins.exercise_2 import exercise_2 as b17_e2
from app.blueprints.blocks.block_17_mixins.exercise_3 import exercise_3 as b17_e3

from app.blueprints.blocks.block_18_advanced.exercise_1 import exercise_1 as b18_e1
from app.blueprints.blocks.block_18_advanced.exercise_2 import exercise_2 as b18_e2
from app.blueprints.blocks.block_18_advanced.exercise_3 import exercise_3 as b18_e3

from app.blueprints.blocks.block_19_uml.exercise_1 import exercise_1 as b19_e1
from app.blueprints.blocks.block_19_uml.exercise_2 import exercise_2 as b19_e2
from app.blueprints.blocks.block_19_uml.exercise_3 import exercise_3 as b19_e3

from app.blueprints.blocks.block_20.exercise_1 import exercise_1 as b20_e1


exercises_bp = Blueprint('exercises', __name__)


def wrap(data):
    if isinstance(data, dict) and "resultado" in data:
        return {"status": "success", "resultado": data["resultado"]}
    return {"status": "success", "resultado": data}


# bloque 00
@exercises_bp.route('/blocks/0/ejercicio/1')
def route_b00_e1():
    return wrap(b00_e1())

@exercises_bp.route('/blocks/0/ejercicio/2')
def route_b00_e2():
    return wrap(b00_e2())

@exercises_bp.route('/blocks/0/ejercicio/3')
def route_b00_e3():
    return wrap(b00_e3())

# bloque 01
@exercises_bp.route('/blocks/1/ejercicio/1')
def route_b01_e1():
    return wrap(b01_e1())

@exercises_bp.route('/blocks/1/ejercicio/2')
def route_b01_e2():
    return wrap(b01_e2())

@exercises_bp.route('/blocks/1/ejercicio/3')
def route_b01_e3():
    return wrap(b01_e3())

@exercises_bp.route('/blocks/1/ejercicio/4')
def route_b01_e4():
    return wrap(b01_e4())

# bloque 02
@exercises_bp.route('/blocks/2/ejercicio/1')
def route_b02_e1():
    return wrap(b02_e1())

@exercises_bp.route('/blocks/2/ejercicio/2')
def route_b02_e2():
    return wrap(b02_e2())

@exercises_bp.route('/blocks/2/ejercicio/3')
def route_b02_e3():
    return wrap(b02_e3())

# bloque 03
@exercises_bp.route('/blocks/3/ejercicio/1')
def route_b03_e1():
    return wrap(b03_e1())

@exercises_bp.route('/blocks/3/ejercicio/2')
def route_b03_e2():
    return wrap(b03_e2())

@exercises_bp.route('/blocks/3/ejercicio/3')
def route_b03_e3():
    return wrap(b03_e3())

# bloque 04
@exercises_bp.route('/blocks/4/ejercicio/1')
def route_b04_e1():
    nombre = request.args.get('nombre', 'Usuario')
    edad   = request.args.get('edad', '0')
    return wrap(b04_e1(nombre=nombre, edad=int(edad)))


@exercises_bp.route('/blocks/4/ejercicio/2')
def route_b04_e2():
    num1 = request.args.get('num1', '0')
    num2 = request.args.get('num2', '0')
    return wrap(b04_e2(num1=num1, num2=num2))

@exercises_bp.route('/blocks/4/ejercicio/3')
def route_b04_e3():
    numero = request.args.get('numero', '10')
    return wrap(b04_e3(numero=numero))

# bloque 05
@exercises_bp.route('/blocks/5/ejercicio/1')
def route_b05_e1():
    numero = request.args.get('numero', '15')
    return wrap(b05_e1(numero=numero))

@exercises_bp.route('/blocks/5/ejercicio/2')
def route_b05_e2():
    return wrap(b05_e2())

@exercises_bp.route('/blocks/5/ejercicio/3')
def route_b05_e3():
    return wrap(b05_e3())

# bloque 06
@exercises_bp.route('/blocks/6/ejercicio/1')
def route_b06_e1():
    return wrap(b06_e1())

@exercises_bp.route('/blocks/6/ejercicio/2')
def route_b06_e2():
    return wrap(b06_e2())

@exercises_bp.route('/blocks/6/ejercicio/3')
def route_b06_e3():
    return wrap(b06_e3())

# bloque 07
@exercises_bp.route('/blocks/7/ejercicio/1')
def route_b07_e1():
    return wrap(b07_e1())

@exercises_bp.route('/blocks/7/ejercicio/2')
def route_b07_e2():
    return wrap(b07_e2())

@exercises_bp.route('/blocks/7/ejercicio/3')
def route_b07_e3():
    return wrap(b07_e3())

# bloque 08
@exercises_bp.route('/blocks/8/ejercicio/1')
def route_b08_e1():
    return wrap(b08_e1())

@exercises_bp.route('/blocks/8/ejercicio/2')
def route_b08_e2():
    return wrap(b08_e2())

@exercises_bp.route('/blocks/8/ejercicio/3')
def route_b08_e3():
    return wrap(b08_e3())

# bloque 09
@exercises_bp.route('/blocks/9/ejercicio/1')
def route_b09_e1():
    return wrap(b09_e1())

@exercises_bp.route('/blocks/9/ejercicio/2')
def route_b09_e2():
    return wrap(b09_e2())

@exercises_bp.route('/blocks/9/ejercicio/3')
def route_b09_e3():
    return wrap(b09_e3())

# bloque 10
@exercises_bp.route('/blocks/10/ejercicio/1')
def route_b10_e1():
    return wrap(b10_e1())

@exercises_bp.route('/blocks/10/ejercicio/2')
def route_b10_e2():
    return wrap(b10_e2())

@exercises_bp.route('/blocks/10/ejercicio/3')
def route_b10_e3():
    return wrap(b10_e3())

# bloque 11
@exercises_bp.route('/blocks/11/ejercicio/1')
def route_b11_e1():
    return wrap(b11_e1())

@exercises_bp.route('/blocks/11/ejercicio/2')
def route_b11_e2():
    return wrap(b11_e2())

@exercises_bp.route('/blocks/11/ejercicio/3')
def route_b11_e3():
    return wrap(b11_e3())

# bloque 12
@exercises_bp.route('/blocks/12/ejercicio/1')
def route_b12_e1():
    texto = request.args.get('texto', 'abc')
    return wrap(b12_e1(texto=texto))

@exercises_bp.route('/blocks/12/ejercicio/2')
def route_b12_e2():
    indice = request.args.get('indice', '5')
    return wrap(b12_e2(indice=indice))

@exercises_bp.route('/blocks/12/ejercicio/3')
def route_b12_e3():
    dividendo = request.args.get('dividendo', '20')
    divisor   = request.args.get('divisor', '0')
    return wrap(b12_e3(dividendo=dividendo, divisor=divisor))

# bloque 13
@exercises_bp.route('/blocks/13/ejercicio/1')
def route_b13_e1():
    return wrap(b13_e1())

@exercises_bp.route('/blocks/13/ejercicio/2')
def route_b13_e2():
    return wrap(b13_e2())

@exercises_bp.route('/blocks/13/ejercicio/3')
def route_b13_e3():
    return wrap(b13_e3())

# bloque 14
@exercises_bp.route('/blocks/14/ejercicio/1')
def route_b14_e1():
    return wrap(b14_e1())

@exercises_bp.route('/blocks/14/ejercicio/2')
def route_b14_e2():
    return wrap(b14_e2())

@exercises_bp.route('/blocks/14/ejercicio/3')
def route_b14_e3():
    return wrap(b14_e3())

# bloque 15
@exercises_bp.route('/blocks/15/ejercicio/1')
def route_b15_e1():
    return wrap(b15_e1())

@exercises_bp.route('/blocks/15/ejercicio/2')
def route_b15_e2():
    return wrap(b15_e2())

@exercises_bp.route('/blocks/15/ejercicio/3')
def route_b15_e3():
    return wrap(b15_e3())

# bloque 16
@exercises_bp.route('/blocks/16/ejercicio/1')
def route_b16_e1():
    return wrap(b16_e1())

@exercises_bp.route('/blocks/16/ejercicio/2')
def route_b16_e2():
    return wrap(b16_e2())

@exercises_bp.route('/blocks/16/ejercicio/3')
def route_b16_e3():
    return wrap(b16_e3())

# bloque 17
@exercises_bp.route('/blocks/17/ejercicio/1')
def route_b17_e1():
    return wrap(b17_e1())

@exercises_bp.route('/blocks/17/ejercicio/2')
def route_b17_e2():
    return wrap(b17_e2())

@exercises_bp.route('/blocks/17/ejercicio/3')
def route_b17_e3():
    return wrap(b17_e3())


@exercises_bp.route('/blocks/18/ejercicio/1')
def route_b18_e1():
    return wrap(b18_e1())

@exercises_bp.route('/blocks/18/ejercicio/2')
def route_b18_e2():
    return wrap(b18_e2())

@exercises_bp.route('/blocks/18/ejercicio/3')
def route_b18_e3():
    return wrap(b18_e3())

@exercises_bp.route('/blocks/19/ejercicio/1')
def route_b19_e1():
    return wrap(b19_e1())   

@exercises_bp.route('/blocks/19/ejercicio/2')
def route_b19_e2():
    return wrap(b19_e2())   

@exercises_bp.route('/blocks/19/ejercicio/3')
def route_b19_e3():
    return wrap(b19_e3())

@exercises_bp.route('/blocks/20/ejercicio/1')
def route_b20_e1():
    return wrap(b20_e1())