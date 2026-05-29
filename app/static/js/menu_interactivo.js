// obtener correo del estudiante desde la sesión
const estudianteCorreo = document.getElementById('correo-estudiante')
    ? document.getElementById('correo-estudiante').textContent.trim()
    : 'invitado';

const estudianteNombre = document.getElementById('nombre-usuario-display')
    ? document.getElementById('nombre-usuario-display').textContent.trim()
    : 'Invitado';

document.addEventListener("DOMContentLoaded", function() {
    document.addEventListener("click", function(event) {
        if (event.target && event.target.classList.contains("btn-ver-mas")) {
            const bloqueId = event.target.getAttribute("data-id");
            if (bloqueId !== null) cargarDetalleBloque(bloqueId);
        }
        if (event.target && event.target.classList.contains("btn-minijuego")) {
            const bloqueId = event.target.getAttribute("data-id");
            if (bloqueId !== null) cargarMinijuego(bloqueId);
        }
    });
    cargarProgresoInicial();
});
// Dentro de la sección donde pintas los ejercicios del Bloque 4:


let ejerciciosProcesos = {};

function cargarDetalleBloque(bloqueId) {
    const modal          = document.getElementById('modal-detalle');
    const contenedorBody = document.getElementById('modal-dinamico-body');

    contenedorBody.innerHTML = '<p style="text-align:center;">Cargando...</p>';
    modal.classList.add('activo');

    fetch(`/api/blocks/${bloqueId}`)
    
        .then(response => {
            if (!response.ok) throw new Error("Error al conectar con el servidor.");
            return response.json();
        })
        .then(data => {
            if (data.status === "success") {
                const bloque = data.bloque;

                bloque.ejercicios.forEach(ej => {
    if (ej.proceso && ej.proceso.length > 0) {
        ejerciciosProcesos[`${bloque.id}_${ej.id}`] = ej.proceso;
    }
    if (ej.inputs && ej.inputs.length > 0) {
        ejerciciosInputs[`${bloque.id}_${ej.id}`] = ej.inputs;
    }
});

                const ejerciciosHTML = bloque.ejercicios.map(e => `
                    <button onclick="ejecutarEjercicio(${bloque.id}, ${e.id})"
                        style="display:block; width:100%; text-align:left;
                        padding:10px 15px; margin-bottom:8px;
                        background:#1a1a2e; border:1px solid rgba(148,0,211,0.4);
                        color:white; border-radius:6px; cursor:pointer;">
                        ▶ Ejercicio ${e.id} — ${e.titulo}
                        ${e.proceso ? '<span style="color:var(--fucsia); font-size:0.75rem;"> • guía paso a paso</span>' : ''}
                    </button>
                `).join('');

                const minijuegoBtn = bloque.minijuegos ? `
                    <button onclick="cargarMinijuego(${bloque.id})"
                        style="display:block; width:100%; text-align:center;
                               padding:12px; margin-top:15px; background:transparent;
                               border:1px solid rgba(255,0,127,0.5);
                               color:var(--fucsia); border-radius:6px;
                               cursor:pointer; font-weight:bold; font-size:0.9rem;">
                        Ir a Minijuegos del Bloque ${bloque.id}
                    </button>
                ` : '';


                // ================================================================
                // PESTAÑAS INTERACTIVAS
                // ================================================================
                let introduccionTeoricaHTML = '';
                const idNumerico = parseInt(bloque.id);

                function generarMenuInteractivo(idB, conceptoContent, codigoContent, tipsContent) {
                    return `
                        <div class="bloque-introduccion" style="margin-bottom:30px;">
                            <div style="display:flex; gap:10px; margin-bottom:20px; background:#0c0c1e; padding:6px; border-radius:8px; border:1px solid rgba(148,0,211,0.15);">
                                <button onclick="cambiarPestañaTeoria('b${idB}-concepto')" id="btn-b${idB}-concepto"
                                    style="flex:1; padding:10px; background:rgba(255,0,127,0.2); border:1px solid var(--fucsia); color:white; border-radius:6px; cursor:pointer; font-weight:bold; font-size:0.85rem;">
                                    1. Concepto Base
                                </button>
                                <button onclick="cambiarPestañaTeoria('b${idB}-codigo')" id="btn-b${idB}-codigo"
                                    style="flex:1; padding:10px; background:#111128; border:1px solid rgba(255,255,255,0.05); color:#a0a8c0; border-radius:6px; cursor:pointer; font-weight:bold; font-size:0.85rem;">
                                    2. Ejemplo en Código
                                </button>
                                
                            </div>
                            <div id="pestaña-b${idB}-concepto" class="pestaña-teoria-contenido" style="display:block; background:rgba(30,30,50,0.3); border:1px solid rgba(148,0,211,0.2); padding:20px; border-radius:12px;">${conceptoContent}</div>
                            <div id="pestaña-b${idB}-codigo"   class="pestaña-teoria-contenido" style="display:none;  background:rgba(30,30,50,0.3); border:1px solid rgba(148,0,211,0.2); padding:20px; border-radius:12px;">${codigoContent}</div>
                            <div id="pestaña-b${idB}-tips"     class="pestaña-teoria-contenido" style="display:none;  background:rgba(30,30,50,0.3); border:1px solid rgba(148,0,211,0.2); padding:20px; border-radius:12px;">${tipsContent}</div>
                        </div>
                        <hr style="border:0; height:1px; background:linear-gradient(90deg,transparent,rgba(255,0,127,0.4),transparent); margin:25px 0;">
                    `;
                }

                if (idNumerico === 0) {
                    introduccionTeoricaHTML = generarMenuInteractivo(0,
                        `<h3 style="color:#00ffcc;margin-top:0;">BLOQUE 0: INTRODUCCIÓN A LA POO</h3>
                         <h4 style="color:var(--fucsia);">¿Qué es la POO?</h4>
                         <p style="color:#a0a8c0;font-size:0.9rem;line-height:1.6;">La Programación Orientada a Objetos (POO) organiza el software alrededor de objetos que representan entidades del mundo real.<br><br><b>Idea central: POO = Modelar la realidad en código</b></p>
                         <h4 style="color:var(--fucsia);">¿Por qué usar POO?</h4>
                         <ul style="color:#a0a8c0;font-size:0.85rem;padding-left:20px;line-height:1.5;">
                            <li>• Organización y estructura clara.</li>
                            <li>• Reutilización de código.</li>
                            <li>• Escalabilidad del sistema.</li>
                            <li>• Mantenimiento más sencillo.</li>
                            <li>• Base de frameworks: Django, Flask, Spring.</li>
                         </ul>`,
                        
                         `<h4 style="color:var(--fucsia);">Clase vs Objeto</h4>
                         <ul style="color:#e0e0ff;font-size:0.85rem;padding-left:20px;line-height:1.6;">
                            <li><b>Clase:</b> molde o plantilla — es el plano de una casa.</li>
                            <li><b>Objeto:</b> instancia real — es la casa construida.</li>
                         </ul>
                         <pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;">class Cliente:
    def __init__(self, nombre):
        self.nombre = nombre

cli = Cliente("Daniel")
print(cli.nombre)  # Daniel</pre>`,
                        
                    );
                } else if (idNumerico === 1) {
                    introduccionTeoricaHTML = generarMenuInteractivo(1,
                        `<h3 style="color:#00ffcc;margin-top:0;">BLOQUE 1: EL CONSTRUCTOR __init__</h3>
                            <h4 style="color:var(--fucsia);">¿Qué es el constructor?</h4>
                            <p style="color:#a0a8c0;font-size:0.9rem;line-height:1.6;">Método especial que se ejecuta automáticamente cuando se crea un objeto. En Python se escribe <code>__init__</code> (doble guion bajo).<br>Su propósito es inicializar el objeto dejándolo preparado con sus datos iniciales.</p>
                            <h4 style="color:var(--fucsia);">¿Qué es self?</h4>
                            <p style="color:#a0a8c0;font-size:0.9rem;line-height:1.6;"><code>self</code> representa al objeto actual. Permite guardar atributos dentro de ese objeto específico; por eso cada instancia puede tener sus propios valores.</p>
                            <h4 style="color:var(--fucsia);">Puntos clave</h4>
                            <ul style="color:#a0a8c0;font-size:0.85rem;padding-left:20px;line-height:1.6;">
                            <li>• <code>__init__</code> inicializa objetos al momento de crearse.</li>
                            <li>• Se ejecuta automáticamente; no hay que llamarlo.</li>
                            <li>• Usa <code>self</code> para guardar atributos dentro del objeto.</li>
                            <li>• No retorna valores.</li>
                            <li>• Puede recibir parámetros y definir valores por defecto.</li>
                            <li>• Puede validar datos antes de guardarlos.</li>
                            <li>• Si no se define, Python crea uno vacío internamente.</li>
                            </ul>`,
                                                    `<h4 style="color:#00ffcc;margin-top:0;">Ejemplo básico</h4>
                            <pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;line-height:1.5;">class Cliente:
                                def __init__(self, id_cliente, nombre):
                                    self.id_cliente = id_cliente
                                    self.nombre = nombre

                            cli1 = Cliente(1, "Daniel")
                            cli2 = Cliente(2, "Ana")
                            print(cli1.nombre)  # Daniel
                            print(cli2.nombre)  # Ana</pre>
                            <h4 style="color:#00ffcc;">Constructor con validación</h4>
                            <pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;line-height:1.5;">class Producto:
                                def __init__(self, nombre, precio):
                                    if precio &lt; 0:
                                        raise ValueError("El precio no puede ser negativo")
                                    self.nombre = nombre
                                    self.precio = precio

                            p = Producto("Laptop", 900)   # OK
                            p = Producto("Mouse", -10)    # ValueError</pre>
                            <h4 style="color:#00ffcc;">Parámetros por defecto y @classmethod</h4>
                            <pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;line-height:1.5;">class Cliente:
                                def __init__(self, nombre, estado="activo"):
                                    self.nombre = nombre
                                    self.estado = estado

                                @classmethod
                                def desde_diccionario(cls, datos):
                                    return cls(datos["id_cliente"], datos["nombre"])

                            cli = Cliente("Daniel")        # estado = "activo"
                            datos = {"id_cliente": 1, "nombre": "Ana"}
                            cli2 = Cliente.desde_diccionario(datos)</pre>`,
                                                    `<h4 style="color:var(--fucsia);margin-top:0;">EJERCICIOS - Bloque 1</h4>
                            <ol style="font-size:0.85rem;color:#a0a8c0;line-height:1.8;padding-left:20px;">
                            <li>Crea la clase <b>Producto</b> con código, nombre y precio. Instancia 2 productos.<br><span style="color:#00ffcc;">✓ Producto("P001","Laptop",900) y Producto("P002","Mouse",25)</span></li>
                            <li>Agrega validación para que el precio no sea negativo.<br><span style="color:#00ffcc;">✓ if precio &lt; 0: raise ValueError(...)</span></li>
                            <li>Crea <b>Estudiante</b> con nombre y notas=None. Si no hay notas, inicia lista vacía.<br><span style="color:#00ffcc;">✓ if notas is None: self.notas = []</span></li>
                            <li>Agrega un <code>@classmethod desde_diccionario</code> que cree un Estudiante desde un dict.</li>
                            </ol>`
                    );
                } else if (idNumerico === 2) {
                    introduccionTeoricaHTML = generarMenuInteractivo(2,
                        `<h3 style="color:#00ffcc;margin-top:0;">BLOQUE 2: VARIABLES Y TIPOS DE DATOS</h3>
                        <h4 style="color:var(--fucsia);">Tipos simples</h4>
                        <ul style="color:#a0a8c0;font-size:0.85rem;padding-left:20px;line-height:1.6;">
                        <li>• <b>int:</b> 19, -5, 0</li>
                        <li>• <b>float:</b> 3.14, -2.5</li>
                        <li>• <b>str:</b> "Hola", "Python"</li>
                        <li>• <b>bool:</b> True, False</li>
                        <li>• <b>None:</b> ausencia de valor</li>
                        </ul>
                        <h4 style="color:var(--fucsia);">Tipos complejos</h4>
                        <ul style="color:#a0a8c0;font-size:0.85rem;padding-left:20px;line-height:1.6;">
                        <li>• <b>list</b> - colección ordenada y mutable: <code>[1, 2, 3, "python"]</code></li>
                        <li>• <b>tuple</b> - colección inmutable: <code>(1, "hello", 3.14)</code></li>
                        <li>• <b>dict</b> - pares clave-valor: <code>{"nombre": "Juan", "edad": 25}</code></li>
                        <li>• <b>set</b> - elementos únicos sin orden: <code>{1, 2, 3}</code></li>
                        </ul>
                        <h4 style="color:var(--fucsia);">Acceso por índice</h4>
                        <p style="color:#a0a8c0;font-size:0.9rem;line-height:1.6;">Python cuenta desde 0: posición 0 = primer elemento, -1 = último elemento.</p>
                        <h4 style="color:var(--fucsia);">Slicing (rebanado)</h4>
                        <p style="color:#a0a8c0;font-size:0.9rem;line-height:1.6;">Sintaxis: <code>[inicio:fin]</code> → incluye inicio, NO incluye fin.</p>`,
                                                `<h4 style="color:#00ffcc;margin-top:0;">Anotaciones de tipo</h4>
                        <pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;line-height:1.5;">from typing import List, Tuple, Dict, Set, Any

                        entero: int       = 19
                        flotante: float   = 3.14
                        cadena: str       = "Hello World"
                        booleano: bool    = True
                        nulo              = None

                        lista: List[Any]       = [1, 2, 3, "python", True]
                        tupla: Tuple           = (1, "hello", 3.14)
                        diccionario: Dict[str, Any] = {"nombre": "Juan", "edad": 25}
                        conjunto: Set[int]     = {1, 2, 3, 4, 5}</pre>
                        <h4 style="color:#00ffcc;">Acceso por índice y Slicing</h4>
                        <pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;line-height:1.5;">lista = [10, 20, 30, 40]
                        print(lista[0])    # 10
                        print(lista[-1])   # 40

                        lista = [1, 2, 3, 4, 5]
                        print(lista[1:4])  # [2, 3, 4]
                        print(lista[:3])   # [1, 2, 3]
                        print(lista[-2:])  # [4, 5]

                        cadena = "Hello World"
                        print(cadena[0])   # H
                        print(cadena[0:5]) # Hello</pre>`,
                                                `<h4 style="color:var(--fucsia);margin-top:0;">EJERCICIOS - Bloque 2</h4>
                        <ol style="font-size:0.85rem;color:#a0a8c0;line-height:1.8;padding-left:20px;">
                        <li>Declara una variable de cada tipo simple y complejo e imprímelas.</li>
                        <li>Crea una lista con 5 elementos. Imprime el primero, el último y lista[1:4].<br><span style="color:#00ffcc;">✓ lista[0], lista[-1], lista[1:4]</span></li>
                        <li>Crea una clase con un método que declare un str, una list y un dict.<br><span style="color:#00ffcc;">✓ Imprimir: primer carácter del texto, último elemento de la lista, valor de una clave del dict.</span></li>
                        </ol>`
                    );
                } else if (idNumerico === 3) {
                    introduccionTeoricaHTML = generarMenuInteractivo(3,
                        `<h3 style="color:#00ffcc;margin-top:0;">BLOQUE 3: OPERADORES</h3>
                        <h4 style="color:var(--fucsia);">Operadores Aritméticos</h4>
                        <ul style="color:#a0a8c0;font-size:0.85rem;padding-left:20px;line-height:1.4;">
                        <li><b>+</b> → suma &nbsp;&nbsp; <b>-</b> → resta &nbsp;&nbsp; <b>*</b> → multiplicación</li>
                        <li><b>/</b> → división decimal &nbsp;&nbsp; <b>//</b> → división entera</li>
                        <li><b>%</b> → módulo / residuo &nbsp;&nbsp; <b>**</b> → potencia</li>
                        </ul>
                        <h4 style="color:var(--fucsia);">Operadores de Comparación</h4>
                        <ul style="color:#a0a8c0;font-size:0.85rem;padding-left:20px;line-height:1.4;">
                        <li><b>==</b> igual &nbsp;&nbsp; <b>!=</b> diferente &nbsp;&nbsp; <b>&gt;</b> mayor &nbsp;&nbsp; <b>&lt;</b> menor &nbsp;&nbsp; <b>&gt;=</b> mayor o igual &nbsp;&nbsp; <b>&lt;=</b> menor o igual</li>
                        </ul>
                        <h4 style="color:var(--fucsia);">Operadores Lógicos</h4>
                        <ul style="color:#a0a8c0;font-size:0.85rem;padding-left:20px;line-height:1.4;">
                        <li><b>and</b> → ambas verdaderas &nbsp;&nbsp; <b>or</b> → al menos una verdadera &nbsp;&nbsp; <b>not</b> → invierte</li>
                        </ul>
                        <h4 style="color:var(--fucsia);">CONCEPTO CLAVE: == vs is</h4>
                        <p style="color:#a0a8c0;font-size:0.9rem;line-height:1.5;"><b>==</b> compara el VALOR (contenido).<br><b>is</b> compara la REFERENCIA en memoria (¿es el mismo objeto?).</p>
                        <h4 style="color:var(--fucsia);">Precedencia de operadores (mayor → menor)</h4>
                        <ol style="color:#a0a8c0;font-size:0.85rem;padding-left:20px;line-height:1.4;">
                        <li>** (potencia)</li><li>*, /, //, %</li><li>+, -</li>
                        <li>==, !=, &gt;, &lt;, &gt;=, &lt;=</li><li>not</li><li>and</li><li>or</li>
                        </ol>`,
                                                `<h4 style="color:#00ffcc;margin-top:0;">Demostración == vs is</h4>
                        <pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;line-height:1.5;">a = [1, 2]
                        b = [1, 2]
                        c = a

                        print(a == b)  # True  → mismo contenido
                        print(a is b)  # False → objetos distintos en memoria
                        print(a is c)  # True  → misma referencia</pre>
                        <h4 style="color:#00ffcc;">Operadores aritméticos</h4>
                        <pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;line-height:1.5;">a, b = 20, 4
                        print(a + b)   # 24
                        print(a - b)   # 16
                        print(a * b)   # 80
                        print(a / b)   # 5.0
                        print(a // b)  # 5   (división entera)
                        print(a % b)   # 0   (módulo)
                        print(a ** b)  # 160000 (potencia)

                        # Precedencia:
                        x = 2 + 1 * 2 % 2 + (2**1)//2
                        print(x)  # 3  → (**→%→//→+)</pre>`,
                                                `<h4 style="color:var(--fucsia);margin-top:0;">EJERCICIOS - Bloque 3</h4>
                        <ol style="font-size:0.85rem;color:#a0a8c0;line-height:1.8;padding-left:20px;">
                        <li>Con a=20, b=4 imprime todos los operadores aritméticos y sus resultados.</li>
                        <li>Crea dos listas idénticas y demuestra que == es True pero is es False.<br><span style="color:#00ffcc;">✓ a=[1,2]; b=[1,2]; a==b → True; a is b → False</span></li>
                        <li>Evalúa: x = 2 + 1 * 2 % 2 + (2**1)//2 → explica el orden de evaluación.<br><span style="color:#00ffcc;">✓ Resultado: 3 (** → % → // → +)</span></li>
                        </ol>`
                    );
                } else if (idNumerico === 4) {
                    introduccionTeoricaHTML = generarMenuInteractivo(4,
                        `<h3 style="color:#00ffcc;margin-top:0;">BLOQUE 4: ENTRADA Y SALIDA (input / print)</h3>
                        <h4 style="color:var(--fucsia);">print()</h4>
                        <p style="color:#a0a8c0;font-size:0.9rem;line-height:1.6;">Muestra información en pantalla. Admite f-strings, <code>sep</code> y <code>end</code>.</p>
                        <h4 style="color:var(--fucsia);">input()</h4>
                        <p style="color:#a0a8c0;font-size:0.9rem;line-height:1.6;">Lee datos del usuario. <b>⚠ SIEMPRE devuelve str (texto).</b></p>
                        <h4 style="color:var(--fucsia);">Casting (conversión de tipos)</h4>
                        <ul style="color:#a0a8c0;font-size:0.85rem;padding-left:20px;line-height:1.6;">
                        <li>• <code>int()</code> → convierte a entero</li>
                        <li>• <code>float()</code> → convierte a decimal</li>
                        <li>• <code>str()</code> → convierte a texto</li>
                        </ul>
                        <h4 style="color:var(--fucsia);">Error común</h4>
                        <p style="color:#a0a8c0;font-size:0.9rem;line-height:1.5;">Intentar operar directamente con el valor de <code>input()</code> sin convertir genera fallo: <code>str + int → TypeError</code>.</p>`,
                                                `<h4 style="color:#00ffcc;margin-top:0;">Uso de print() con f-strings</h4>
                        <pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;line-height:1.5;">nombre = "Ana"
                        edad   = 25
                        print("Nombre:", nombre)
                        print(f"Nombre: {nombre}, Edad: {edad}")
                        print("Python", "Java", sep=" → ", end="!\\n")</pre>
                        <h4 style="color:#00ffcc;">input() con casting obligatorio</h4>
                        <pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;line-height:1.5;">nombre = input("Ingrese su nombre: ")
                        edad   = int(input("Ingrese su edad: "))    # casting a int
                        altura = float(input("Ingrese su altura: ")) # casting a float</pre>
                        <h4 style="color:#00ffcc;">Error común - str + int</h4>
                        <pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;line-height:1.5;">edad = input("Edad: ")
                        print(edad + 5)        # ERROR: str + int

                        edad = int(input("Edad: "))
                        print(edad + 5)        # OK: int + int</pre>`,
                                                `<h4 style="color:var(--fucsia);margin-top:0;">EJERCICIOS - Bloque 4</h4>
                        <ol style="font-size:0.85rem;color:#a0a8c0;line-height:1.8;padding-left:20px;">
                        <li>Solicita nombre y edad; muestra un mensaje personalizado con f-string.</li>
                        <li>Lee dos números, calcula su suma y promedio, e imprímelos.<br><span style="color:#00ffcc;">✓ num1 = int(input(...)); suma = num1+num2; promedio = suma/2</span></li>
                        <li>Sin convertir el input, imprime el resultado de número + "5". ¿Qué pasa?<br><span style="color:#00ffcc;">✓ Se concatenan como strings: "10"+"5" = "105"</span></li>
                        </ol>`

                        
                    );
                }
                 else if (idNumerico === 5) {
                    introduccionTeoricaHTML = generarMenuInteractivo(5,
                        `<h3 style="color:#00ffcc;margin-top:0;">BLOQUE 5: CONDICIONALES (if / elif / else)</h3>
                        <h4 style="color:var(--fucsia);">Estructura básica</h4>
                        <pre style="background:#060610;padding:10px;color:#c586c0;border-radius:6px;font-family:monospace;font-size:0.85rem;">if condicion:
                            # se ejecuta si es verdadera
                        elif otra_condicion:
                            # si la anterior era falsa y esta verdadera
                        else:
                            # si ninguna fue verdadera</pre>
                        <h4 style="color:var(--fucsia);">Operador ternario</h4>
                        <p style="color:#a0a8c0;font-size:0.9rem;">Evalúa una condición en una línea: <code>valor_si_true if condicion else valor_si_false</code></p>
                        <h4 style="color:var(--fucsia);">Evaluación corta (short-circuit)</h4>
                        <p style="color:#a0a8c0;font-size:0.9rem;line-height:1.6;">Si la primera condición de un <code>and</code> es <code>False</code>, Python NO evalúa la segunda. Optimiza rendimiento.</p>
                        <h4 style="color:var(--fucsia);">match-case (Python 3.10+)</h4>
                        <p style="color:#a0a8c0;font-size:0.9rem;">Alternativa elegante al if/elif para múltiples valores exactos.</p>`,
                                                `<h4 style="color:#00ffcc;margin-top:0;">Ejemplos: Par/Impar y Calificación</h4>
                        <pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;line-height:1.5;">numero = 15
                        if numero % 2 == 0:
                            print("Par")
                        else:
                            print("Impar")

                        nota = 85
                        if nota >= 90:   print("A")
                        elif nota >= 80: print("B")
                        elif nota >= 70: print("C")
                        else:            print("D")</pre>
                        <h4 style="color:#00ffcc;">Ternario, short-circuit y match-case</h4>
                        <pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;line-height:1.5;">mensaje = "Mayor de edad" if edad >= 18 else "Menor de edad"

                        if edad >= 18 and tiene_licencia:
                            print("Puede conducir")

                        dia = "lunes"
                        match dia:
                            case "lunes":   print("Inicio de semana")
                            case "viernes": print("Fin laboral")
                            case _:         print("Otro día")</pre>`,
                                                `<h4 style="color:var(--fucsia);margin-top:0;">EJERCICIOS - Bloque 5</h4>
                        <ol style="font-size:0.85rem;color:#a0a8c0;line-height:1.8;padding-left:20px;">
                        <li>Programa que determine si un número ingresado es par o impar.</li>
                        <li>Asigna calificación letra (A, B, C, D) según nota numérica.</li>
                        <li>Sistema de login: usuario=="admin" y password=="123" → "Bienvenido"; si no → "Acceso denegado".</li>
                        </ol>`
                    );
                } else if (idNumerico === 6) {
                    introduccionTeoricaHTML = generarMenuInteractivo(6,
                        `<h3 style="color:#00ffcc;margin-top:0;">BLOQUE 6: BUCLES (for / while)</h3>
    <h4 style="color:var(--fucsia);">while</h4>
    <p style="color:#a0a8c0;font-size:0.9rem;line-height:1.6;">Ejecuta un bloque mientras una condición sea verdadera. Úsalo cuando no sabes cuántas veces repetir.</p>
    <h4 style="color:var(--fucsia);">for con range()</h4>
    <p style="color:#a0a8c0;font-size:0.9rem;line-height:1.6;">Itera un número determinado de veces. <code>range(inicio, fin, paso)</code></p>
    <h4 style="color:var(--fucsia);">for sobre colecciones</h4>
    <p style="color:#a0a8c0;font-size:0.9rem;line-height:1.6;">Recorre listas, tuplas, dicts. Usa <code>enumerate()</code> para obtener índice y valor, <code>.items()</code> para dicts.</p>
    <h4 style="color:var(--fucsia);">break y continue</h4>
    <ul style="color:#a0a8c0;font-size:0.85rem;padding-left:20px;line-height:1.4;">
    <li>• <b>break:</b> termina el bucle inmediatamente.</li>
    <li>• <b>continue:</b> salta la iteración actual.</li>
    </ul>
    <h4 style="color:var(--fucsia);">List Comprehension</h4>
    <p style="color:#a0a8c0;font-size:0.9rem;">Sintaxis compacta para crear listas en una línea: <code>[expresion for var in iterable if condicion]</code></p>`,
                            `<h4 style="color:#00ffcc;margin-top:0;">while y for básico</h4>
    <pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;line-height:1.5;">contador = 1
    while contador <= 3:
        print(f"Contador: {contador}")
        contador += 1

    for i in range(5):          # 0,1,2,3,4
        print(i)

    for i in range(0, 10, 2):  # 0,2,4,6,8
        print(i)</pre>
    <h4 style="color:#00ffcc;">Colecciones, break, continue y Comprehension</h4>
    <pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;line-height:1.5;">frutas = ["manzana", "pera", "uva"]
    for indice, fruta in enumerate(frutas):
        print(indice, fruta)

    persona = {"nombre": "Juan", "edad": 25}
    for clave, valor in persona.items():
        print(clave, valor)

    for i in range(5):
        if i == 3: break      # termina en 0,1,2
        print(i)

    cuadrados = [x**2 for x in range(5)]   # [0,1,4,9,16]
    pares     = [x for x in range(10) if x % 2 == 0]
    cubos     = {x: x**3 for x in range(4)}</pre>`,
                            `<h4 style="color:var(--fucsia);margin-top:0;">EJERCICIOS - Bloque 6</h4>
    <ol style="font-size:0.85rem;color:#a0a8c0;line-height:1.8;padding-left:20px;">
    <li>Imprime los números del 1 al 10 con while.</li>
    <li>Recorre una lista de frutas con enumerate() e imprime índice y nombre.</li>
    <li>Crea lista de cuadrados de pares del 1 al 10 usando list comprehension.<br><span style="color:#00ffcc;">✓ [4, 16, 36, 64, 100]</span></li>
    </ol>`
                        );
                    } else if (idNumerico === 7) {
                        introduccionTeoricaHTML = generarMenuInteractivo(7,
                            `<h3 style="color:#00ffcc;margin-top:0;">BLOQUE 7: FUNCIONES</h3>
    <h4 style="color:var(--fucsia);">Estructura básica</h4>
    <p style="color:#a0a8c0;font-size:0.9rem;line-height:1.6;">Bloques de código reutilizables definidos con <code>def</code>. Pueden recibir parámetros y retornar valores.</p>
    <h4 style="color:var(--fucsia);">Parámetros por defecto y retorno múltiple</h4>
    <p style="color:#a0a8c0;font-size:0.9rem;line-height:1.6;">Asigna valores predeterminados con <code>param=valor</code>. Retorna múltiples valores como tupla.</p>
    <h4 style="color:var(--fucsia);">*args y **kwargs</h4>
    <ul style="color:#a0a8c0;font-size:0.85rem;padding-left:20px;line-height:1.4;">
    <li>• <code>*args</code> → múltiples argumentos posicionales (se reciben como tupla)</li>
    <li>• <code>**kwargs</code> → múltiples argumentos con nombre (se reciben como dict)</li>
    </ul>
    <h4 style="color:var(--fucsia);">Funciones lambda</h4>
    <p style="color:#a0a8c0;font-size:0.9rem;">Funciones anónimas de una línea: <code>lambda params: expresion</code></p>
    <h4 style="color:var(--fucsia);">Recursividad</h4>
    <p style="color:#a0a8c0;font-size:0.9rem;line-height:1.6;">Función que se llama a sí misma. Requiere un <b>caso base</b> para no entrar en bucle infinito.</p>`,
                            `<h4 style="color:#00ffcc;margin-top:0;">Estructura y retorno múltiple</h4>
    <pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;line-height:1.5;">def sumar(a, b):
        return a + b

    def presentarse(nombre, edad=25):
        return f"{nombre} tiene {edad} años"

    def dividir(a, b):
        return a // b, a % b   # retorna tupla

    cociente, resto = dividir(10, 3)</pre>
    <h4 style="color:#00ffcc;">*args, **kwargs y lambda</h4>
    <pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;line-height:1.5;">def sumar_varios(*numeros):
        return sum(numeros)

    def mostrar_datos(**datos):
        for clave, valor in datos.items():
            print(clave, valor)

    sumar_varios(1, 2, 3, 4)
    mostrar_datos(nombre="Ana", edad=25)

    cuadrado = lambda x: x**2
    print(cuadrado(4))   # 16</pre>
    <h4 style="color:#00ffcc;">Recursividad</h4>
    <pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;line-height:1.5;">def factorial(n):
        if n == 0: return 1          # caso base
        return n * factorial(n - 1)  # llamada recursiva

    print(factorial(5))   # 120

    def fibonacci(n):
        if n <= 1: return n
        return fibonacci(n-1) + fibonacci(n-2)

    print(fibonacci(6))   # 8</pre>`,
                            `<h4 style="color:var(--fucsia);margin-top:0;">EJERCICIOS - Bloque 7</h4>
    <ol style="font-size:0.85rem;color:#a0a8c0;line-height:1.8;padding-left:20px;">
    <li>Función que calcule el doble de un número.<br><span style="color:#00ffcc;">✓ def doble(x): return x * 2</span></li>
    <li>Función que sume todos los elementos de una lista con *args.</li>
    <li>Función recursiva para calcular el factorial de n.<br><span style="color:#00ffcc;">✓ factorial(5) = 120</span></li>
    </ol>`
                    );
                } else if (idNumerico === 8) {
                    introduccionTeoricaHTML = generarMenuInteractivo(8,
                        `<h3 style="color:#00ffcc;margin-top:0;">BLOQUE 8: LISTAS</h3>
                <h4 style="color:var(--fucsia);">Métodos principales</h4>
                <ul style="color:#a0a8c0;font-size:0.85rem;padding-left:20px;line-height:1.4;">
                <li><code>append(x)</code> → agregar al final</li>
                <li><code>extend(L)</code> → agregar múltiples elementos</li>
                <li><code>insert(i,x)</code> → insertar en posición i</li>
                <li><code>pop()</code> → eliminar y retornar el último</li>
                <li><code>remove(x)</code> → eliminar primera ocurrencia de x</li>
                <li><code>sort()</code> → ordenar in-place</li>
                <li><code>reverse()</code> → invertir in-place</li>
                <li><code>clear()</code> → vaciar la lista</li>
                <li><code>copy()</code> → copia superficial</li>
                <li><code>count(x)</code> → contar ocurrencias de x</li>
                <li><code>index(x)</code> → posición de x</li>
                </ul>
                <h4 style="color:var(--fucsia);">CONCEPTO CLAVE - referencia vs copia</h4>
                <p style="color:#a0a8c0;font-size:0.9rem;line-height:1.5;">Asignar con <code>=</code> copia la referencia (ambas apuntan al mismo objeto). Para crear un objeto independiente usar <code>.copy()</code>.</p>`,
                                        `<h4 style="color:#00ffcc;margin-top:0;">Funciones integradas sobre listas</h4>
                <pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;line-height:1.5;">nums = [10, 5, 8, 1, 9]
                print(len(nums))    # 5
                print(sum(nums))    # 33
                print(max(nums))    # 10
                print(min(nums))    # 1
                print(sorted(nums)) # [1,5,8,9,10] - NO modifica original
                nums.sort()         # [1,5,8,9,10] - SÍ modifica original</pre>
                <h4 style="color:#00ffcc;">Referencia vs Copia</h4>
                <pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;line-height:1.5;">lista     = [1, 2, 3]
                copia_ref  = lista         # misma referencia
                copia_real = lista.copy()  # objeto nuevo

                copia_ref.append(4)
                print(lista)      # [1, 2, 3, 4] ← también cambió
                print(copia_real) # [1, 2, 3]   ← no cambió</pre>`,
                                        `<h4 style="color:var(--fucsia);margin-top:0;">EJERCICIOS - Bloque 8</h4>
                <ol style="font-size:0.85rem;color:#a0a8c0;line-height:1.8;padding-left:20px;">
                <li>Crea lista, agrégale 3 elementos con append(), ordénala y muéstrala.</li>
                <li>Calcula suma, máximo y mínimo de [5,3,8,1,9,3].</li>
                <li>¿Qué pasa si haces copia=lista y luego copia.append(4)? ¿Por qué?<br><span style="color:#00ffcc;">✓ lista también cambia porque ambas variables apuntan al mismo objeto.</span></li>
                </ol>`
                                    );
                                } else if (idNumerico === 9) {
                                    introduccionTeoricaHTML = generarMenuInteractivo(9,
                                        `<h3 style="color:#00ffcc;margin-top:0;">BLOQUE 9: TUPLAS</h3>
                <h4 style="color:var(--fucsia);">Concepto</h4>
                <p style="color:#a0a8c0;font-size:0.9rem;line-height:1.6;">Las tuplas son <b>INMUTABLES</b>: no se pueden modificar tras crearse. Son más rápidas que las listas y se usan cuando los datos no deben cambiar.</p>
                <h4 style="color:var(--fucsia);">Métodos disponibles</h4>
                <ul style="color:#a0a8c0;font-size:0.85rem;padding-left:20px;line-height:1.4;">
                <li>• <code>count(x)</code> → contar ocurrencias de x</li>
                <li>• <code>index(x)</code> → posición de x</li>
                </ul>
                <h4 style="color:var(--fucsia);">Unpacking (desempaquetado)</h4>
                <p style="color:#a0a8c0;font-size:0.9rem;line-height:1.6;">Extrae valores de la tupla y los asigna a variables. Usa <code>*</code> para capturar múltiples valores restantes.</p>
                <h4 style="color:var(--fucsia);">Conversión</h4>
                <p style="color:#a0a8c0;font-size:0.9rem;">Para modificar una tupla: convertir a lista con <code>list()</code>, modificar y reconvertir con <code>tuple()</code>.</p>`,
                                        `<h4 style="color:#00ffcc;margin-top:0;">Inmutabilidad</h4>
                <pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;line-height:1.5;">lista = [1, 2, 3]
                lista[0] = 10    # ✓ permitido

                tupla = (1, 2, 3)
                tupla[0] = 10    # TypeError: inmutable</pre>
                <h4 style="color:#00ffcc;">Unpacking y conversión</h4>
                <pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;line-height:1.5;">a, b, c = (1, 2, 3)

                primero, *resto, ultimo = (1, 2, 3, 4, 5)
                # primero=1, resto=[2,3,4], ultimo=5

                coordenadas = [(1,2), (3,4)]
                for x, y in coordenadas:
                    print(f"x={x}, y={y}")

                # Conversión para modificar:
                lista_temp = list(tupla)
                lista_temp.append(6)
                nueva_tupla = tuple(lista_temp)</pre>`,
                                        `<h4 style="color:var(--fucsia);margin-top:0;">EJERCICIOS - Bloque 9</h4>
                <ol style="font-size:0.85rem;color:#a0a8c0;line-height:1.8;padding-left:20px;">
                <li>Crea una tupla con 4 elementos. Intenta modificar el primero y observa el error.</li>
                <li>Usa unpacking para asignar los valores (100,200,300,400) → a, b, *resto.<br><span style="color:#00ffcc;">✓ a=100, b=200, resto=[300,400]</span></li>
                <li>Recorre una lista de coordenadas (tuplas) con for e imprime x e y.</li>
                </ol>`
                    );
                } else if (idNumerico === 10) {
                    introduccionTeoricaHTML = generarMenuInteractivo(10,
                        `<h3 style="color:#00ffcc;margin-top:0;">BLOQUE 10: DICCIONARIOS</h3>
                <h4 style="color:var(--fucsia);">Concepto</h4>
                <p style="color:#a0a8c0;font-size:0.9rem;line-height:1.6;">Estructura de pares <code>clave:valor</code>. Base de JSON, APIs y configuraciones. Acceso en O(1) por clave.</p>
                <h4 style="color:var(--fucsia);">Acceso y modificación</h4>
                <ul style="color:#a0a8c0;font-size:0.85rem;padding-left:20px;line-height:1.4;">
                <li>• <code>dict["clave"]</code> → acceso directo (KeyError si no existe)</li>
                <li>• <code>dict.get("clave", default)</code> → acceso seguro</li>
                <li>• <code>dict["clave"] = valor</code> → modificar / agregar</li>
                <li>• <code>del dict["clave"]</code> / <code>dict.pop("clave")</code> → eliminar</li>
                </ul>
                <h4 style="color:var(--fucsia);">Métodos útiles</h4>
                <ul style="color:#a0a8c0;font-size:0.85rem;padding-left:20px;line-height:1.4;">
                <li>• <code>keys()</code> <code>values()</code> <code>items()</code> <code>update()</code> <code>copy()</code></li>
                </ul>
                <h4 style="color:var(--fucsia);">Dict comprehension y anidados</h4>
                <p style="color:#a0a8c0;font-size:0.9rem;">Generación compacta en una línea y diccionarios dentro de diccionarios.</p>`,
                                        `<h4 style="color:#00ffcc;margin-top:0;">Definición y acceso</h4>
                <pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;line-height:1.5;">persona = {"nombre": "Juan", "edad": 25, "hobbies": ["música"]}

                print(persona["nombre"])               # Juan
                print(persona.get("telefono", "N/A"))  # N/A - acceso seguro

                persona["edad"] = 26       # modificar
                persona["telefono"] = "099" # agregar
                del persona["telefono"]    # eliminar</pre>
                <h4 style="color:#00ffcc;">Métodos, comprehension y anidados</h4>
                <pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;line-height:1.5;">for clave, valor in persona.items():
                    print(clave, valor)

                persona.update({"apellido": "Pérez"})
                copia = persona.copy()

                cuadrados = {x: x**2 for x in range(5)}

                universidad = {
                    "estudiante": {"nombre": "María", "edad": 20},
                    "profesor":   {"nombre": "Carlos", "materia": "POO"},
                }
                print(universidad["estudiante"]["nombre"])  # María</pre>`,
                                        `<h4 style="color:var(--fucsia);margin-top:0;">EJERCICIOS - Bloque 10</h4>
                <ol style="font-size:0.85rem;color:#a0a8c0;line-height:1.8;padding-left:20px;">
                <li>Crea un dict de persona con nombre, edad y ciudad. Accede con [] y con get().</li>
                <li>Itera sobre los items del dict e imprime cada clave y valor.</li>
                <li>¿Qué pasa si haces copia=datos y luego copia["b"]=2?<br><span style="color:#00ffcc;">✓ datos también cambia. Usar datos.copy() para evitarlo.</span></li>
                </ol>`
                    );
                } else if (idNumerico === 11) {
                    introduccionTeoricaHTML = generarMenuInteractivo(11,
                        `<h3 style="color:#00ffcc;margin-top:0;">BLOQUE 11: CONJUNTOS (set)</h3>
                <h4 style="color:var(--fucsia);">Concepto</h4>
                <ul style="color:#a0a8c0;font-size:0.85rem;padding-left:20px;line-height:1.4;">
                <li>• Sin duplicados, sin orden garantizado.</li>
                <li>• Muy útil para eliminar repetidos y operaciones matemáticas.</li>
                </ul>
                <h4 style="color:var(--fucsia);">Operaciones matemáticas</h4>
                <ul style="color:#a0a8c0;font-size:0.85rem;padding-left:20px;line-height:1.4;">
                <li>• Unión <code>|</code> ó <code>.union()</code></li>
                <li>• Intersección <code>&amp;</code> ó <code>.intersection()</code></li>
                <li>• Diferencia <code>-</code> ó <code>.difference()</code></li>
                <li>• Dif. simétrica <code>^</code> ó <code>.symmetric_difference()</code></li>
                </ul>
                <h4 style="color:var(--fucsia);">Métodos</h4>
                <ul style="color:#a0a8c0;font-size:0.85rem;padding-left:20px;line-height:1.4;">
                <li>• <code>add(x)</code> <code>remove(x)</code> <code>discard(x)</code> <code>pop()</code></li>
                <li>• <code>issubset()</code> <code>issuperset()</code> <code>isdisjoint()</code></li>
                </ul>`,
                                        `<h4 style="color:#00ffcc;margin-top:0;">Definición y operaciones</h4>
                <pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;line-height:1.5;">numeros = {1, 2, 2, 3, 3}
                print(numeros)  # {1, 2, 3} ← elimina duplicados

                A = {1, 2, 3, 4}
                B = {3, 4, 5, 6}
                print(A | B)  # {1,2,3,4,5,6}  unión
                print(A &amp; B)  # {3,4}           intersección
                print(A - B)  # {1,2}           diferencia
                print(A ^ B)  # {1,2,5,6}      dif. simétrica

                # Eliminar duplicados de una lista:
                lista  = [1, 2, 2, 3, 3, 3]
                sin_dup = list(set(lista))  # [1, 2, 3]</pre>`,
                                        `<h4 style="color:var(--fucsia);margin-top:0;">EJERCICIOS - Bloque 11</h4>
                <ol style="font-size:0.85rem;color:#a0a8c0;line-height:1.8;padding-left:20px;">
                <li>Crea dos conjuntos y calcula unión, intersección y diferencia.</li>
                <li>Elimina los duplicados de [1,2,2,3,3,3,4] usando set.<br><span style="color:#00ffcc;">✓ list(set(...)) = [1,2,3,4]</span></li>
                <li>Calcula (A|B) - (A&amp;B). Explica el resultado.<br><span style="color:#00ffcc;">✓ Es la diferencia simétrica: elementos que no comparten.</span></li>
                </ol>`
                    );
                } else if (idNumerico === 12) {
                    introduccionTeoricaHTML = generarMenuInteractivo(12,
                        `<h3 style="color:#00ffcc;margin-top:0;">BLOQUE 12: EXCEPCIONES (try / except)</h3>
                    <h4 style="color:var(--fucsia);">Estructura completa</h4>
                    <ul style="color:#a0a8c0;font-size:0.85rem;padding-left:20px;line-height:1.6;">
                    <li>• <b>try:</b> código que puede fallar.</li>
                    <li>• <b>except TipoError:</b> manejar el error específico.</li>
                    <li>• <b>else:</b> se ejecuta si NO hubo error.</li>
                    <li>• <b>finally:</b> se ejecuta SIEMPRE.</li>
                    </ul>
                    <h4 style="color:var(--fucsia);">Tipos de error comunes</h4>
                    <ul style="color:#a0a8c0;font-size:0.85rem;padding-left:20px;line-height:1.4;">
                    <li>• <b>ValueError</b> → valor inválido (ej. int("abc"))</li>
                    <li>• <b>TypeError</b> → tipo incorrecto (str + int)</li>
                    <li>• <b>IndexError</b> → índice fuera de rango</li>
                    <li>• <b>KeyError</b> → clave no existe en dict/set</li>
                    <li>• <b>ZeroDivisionError</b> → división por cero</li>
                    <li>• <b>FileNotFoundError</b> → archivo no encontrado</li>
                    </ul>
                    <h4 style="color:var(--fucsia);">raise, assert y excepciones personalizadas</h4>
                    <p style="color:#a0a8c0;font-size:0.9rem;line-height:1.6;"><code>raise</code> lanza manualmente una excepción. <code>assert</code> verifica condiciones. Se pueden crear clases de error personalizadas heredando de <code>Exception</code>.</p>`,
                                            `<h4 style="color:#00ffcc;margin-top:0;">Múltiples excepciones y raise</h4>
                    <pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;line-height:1.5;">try:
                        n = int("abc")
                    except ValueError as e:
                        print("Error de conversión:", e)

                    def validar_edad(edad):
                        if edad &lt; 0:
                            raise ValueError("Edad inválida")
                        return edad</pre>
                    <h4 style="color:#00ffcc;">Estructura completa + excepción personalizada</h4>
                    <pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;line-height:1.5;">try:
                        print("Abriendo archivo")
                    except Exception as e:
                        print("Error:", e)
                    else:
                        print("Todo salió bien")
                    finally:
                        print("Se ejecuta SIEMPRE")

                    class MiError(Exception): pass
                    raise MiError("Error personalizado")

                    assert x > 0, "Debe ser positivo"</pre>`,
                                            `<h4 style="color:var(--fucsia);margin-top:0;">EJERCICIOS - Bloque 12</h4>
                    <ol style="font-size:0.85rem;color:#a0a8c0;line-height:1.8;padding-left:20px;">
                    <li>Captura el ValueError al convertir input del usuario a int.</li>
                    <li>Captura IndexError al acceder lista[5] en una lista de 3 elementos.</li>
                    <li>Escribe un try/except que maneje tanto ValueError como ZeroDivisionError.</li>
                    </ol>`
                    );
                } else if (idNumerico === 13) {
                    introduccionTeoricaHTML = generarMenuInteractivo(13,
                        `<h3 style="color:#00ffcc;margin-top:0;">BLOQUE 13: DECORADORES</h3>
<h4 style="color:var(--fucsia);">Concepto</h4>
<p style="color:#a0a8c0;font-size:0.9rem;line-height:1.6;">Un decorador es una función que recibe otra función, modifica su comportamiento y retorna una nueva función. Se aplica con <code>@nombre_decorador</code> antes de la función a decorar.</p>
<h4 style="color:var(--fucsia);">Estructura</h4>
<pre style="background:#060610;padding:10px;color:#c586c0;border-radius:6px;font-family:monospace;font-size:0.85rem;">def mi_decorador(funcion_original):
    def wrapper(*args, **kwargs):
        # código antes
        resultado = funcion_original(*args, **kwargs)
        # código después
        return resultado
    return wrapper</pre>
<h4 style="color:var(--fucsia);">Usos reales</h4>
<ul style="color:#a0a8c0;font-size:0.85rem;padding-left:20px;line-height:1.4;">
<li>• Validar datos antes de ejecutar.</li>
<li>• Controlar acceso (autenticación en Django/Flask).</li>
<li>• Registrar logs de ejecución.</li>
<li>• Medir tiempo de ejecución.</li>
</ul>`,
                        `<h4 style="color:#00ffcc;margin-top:0;">Decorador básico</h4>
<pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;line-height:1.5;">def mi_decorador(funcion_original):
    def wrapper(*args, **kwargs):
        print("Antes de ejecutar")
        resultado = funcion_original(*args, **kwargs)
        print("Después de ejecutar")
        return resultado
    return wrapper

@mi_decorador
def saludar():
    print("Hola mundo")

saludar()
# Antes de ejecutar
# Hola mundo
# Después de ejecutar</pre>
<h4 style="color:#00ffcc;">Decorador con validación</h4>
<pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;line-height:1.5;">def validar_division(funcion):
    def wrapper(a, b):
        if b == 0:
            print("Error: división por cero")
            return None
        return funcion(a, b)
    return wrapper

@validar_division
def dividir(a, b):
    return a / b

print(dividir(10, 2))   # 5.0
print(dividir(10, 0))   # Error: división por cero</pre>`,
                        `<h4 style="color:var(--fucsia);margin-top:0;">EJERCICIOS - Bloque 13</h4>
<ol style="font-size:0.85rem;color:#a0a8c0;line-height:1.8;padding-left:20px;">
<li>Crea un decorador que imprima "Iniciando..." antes de ejecutar la función.</li>
<li>Crea un decorador que verifique que el argumento sea positivo antes de calcular su cuadrado.</li>
<li>Analiza: <code>@log def suma(a,b)</code>. ¿Qué imprime suma(2,3)?<br><span style="color:#00ffcc;">✓ "Llamando función..." y luego 5.</span></li>
</ol>`
                    );
                } else if (idNumerico === 14) {
                    introduccionTeoricaHTML = generarMenuInteractivo(14,
                        `<h3 style="color:#00ffcc;margin-top:0;">BLOQUE 14: UNPACKING (DESEMPAQUETADO)</h3>
<h4 style="color:var(--fucsia);">Concepto</h4>
<p style="color:#a0a8c0;font-size:0.9rem;line-height:1.6;">Unpacking = extraer valores de una estructura y asignarlos a variables individuales.</p>
<h4 style="color:var(--fucsia);">Básico</h4>
<pre style="background:#060610;padding:8px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.82rem;">a, b = [1, 2]
a, b, c = (1, 2, 3)</pre>
<h4 style="color:var(--fucsia);">Con operador *</h4>
<p style="color:#a0a8c0;font-size:0.9rem;line-height:1.6;">Captura múltiples valores restantes en una lista: <code>primero, *resto, ultimo = [1,2,3,4,5]</code></p>
<h4 style="color:var(--fucsia);">En funciones</h4>
<ul style="color:#a0a8c0;font-size:0.85rem;padding-left:20px;line-height:1.4;">
<li>• <code>*lista</code> desempaqueta como argumentos posicionales.</li>
<li>• <code>**dict</code> desempaqueta como argumentos con nombre.</li>
<li>• <code>{**dict1, **dict2}</code> combina dos diccionarios.</li>
</ul>`,
                        `<h4 style="color:#00ffcc;margin-top:0;">Unpacking básico y con *</h4>
<pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;line-height:1.5;">primero, *resto, ultimo = [1, 2, 3, 4, 5]
# primero=1, resto=[2,3,4], ultimo=5

a, b = [1, 2]
a, b, c = (1, 2, 3)</pre>
<h4 style="color:#00ffcc;">En funciones y bucles</h4>
<pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;line-height:1.5;">def suma(a, b, c):
    return a + b + c

numeros = [1, 2, 3]
suma(*numeros)          # equivale a suma(1, 2, 3)

dict1 = {"a": 1}
dict2 = {"b": 2}
combinado = {**dict1, **dict2}   # {"a":1, "b":2}

coordenadas = [(1,2), (3,4), (5,6)]
for x, y in coordenadas:
    print(f"x={x}, y={y}")</pre>`,
                        `<h4 style="color:var(--fucsia);margin-top:0;">EJERCICIOS - Bloque 14</h4>
<ol style="font-size:0.85rem;color:#a0a8c0;line-height:1.8;padding-left:20px;">
<li>Desempaqueta (10, 20, 30, 40) → primera, *mitad, ultima.<br><span style="color:#00ffcc;">✓ primera=10, mitad=[20,30], ultima=40</span></li>
<li>Usa *lista para pasar [2,3,4] como argumentos a multiplicar(a,b,c).<br><span style="color:#00ffcc;">✓ resultado = 24</span></li>
<li>Combina dos diccionarios usando ** sin sobrescribir el original.</li>
</ol>`
                    );
                } else if (idNumerico === 15) {
                    introduccionTeoricaHTML = generarMenuInteractivo(15,
                        `<h3 style="color:#00ffcc;margin-top:0;">BLOQUE 15: FUNCIONES DE ORDEN SUPERIOR</h3>
<h4 style="color:var(--fucsia);">Concepto</h4>
<p style="color:#a0a8c0;font-size:0.9rem;line-height:1.6;">Una función de orden superior recibe otra función como parámetro o devuelve una función.</p>
<h4 style="color:var(--fucsia);">map()</h4>
<p style="color:#a0a8c0;font-size:0.9rem;line-height:1.6;">Aplica una función a cada elemento de una colección y retorna un iterador.</p>
<h4 style="color:var(--fucsia);">filter()</h4>
<p style="color:#a0a8c0;font-size:0.9rem;line-height:1.6;">Filtra elementos según una condición (True/False) y retorna un iterador con los que cumplen.</p>
<h4 style="color:var(--fucsia);">reduce()</h4>
<p style="color:#a0a8c0;font-size:0.9rem;line-height:1.6;">Reduce la colección a un único valor acumulado. Importar de <code>functools</code>.</p>`,
                        `<h4 style="color:#00ffcc;margin-top:0;">map(), filter() y reduce()</h4>
<pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;line-height:1.5;">numeros = [1, 2, 3, 4]

cuadrados = list(map(lambda x: x**2, numeros))
# [1, 4, 9, 16]

pares = list(filter(lambda x: x % 2 == 0, numeros))
# [2, 4]

from functools import reduce
suma = reduce(lambda x, y: x + y, numeros)
# 10  →  1+2=3, 3+3=6, 6+4=10</pre>
<h4 style="color:#00ffcc;">Combinación</h4>
<pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;line-height:1.5;">numeros = [1, 2, 3, 4, 5, 6]

# Cuadrado de los pares:
resultado = list(
    map(lambda x: x**2,
        filter(lambda x: x % 2 == 0, numeros))
)
# [4, 16, 36]</pre>`,
                        `<h4 style="color:var(--fucsia);margin-top:0;">EJERCICIOS - Bloque 15</h4>
<ol style="font-size:0.85rem;color:#a0a8c0;line-height:1.8;padding-left:20px;">
<li>Usa map() para incrementar en 1 cada elemento de [2,4,6].<br><span style="color:#00ffcc;">✓ [3, 5, 7]</span></li>
<li>Usa filter() para obtener los mayores a 3 de [1,2,3,4,5].<br><span style="color:#00ffcc;">✓ [4, 5]</span></li>
<li>Usa reduce() para multiplicar todos los elementos de [1,2,3,4].<br><span style="color:#00ffcc;">✓ 24</span></li>
</ol>`
                    );
                } else if (idNumerico === 16) {
                    introduccionTeoricaHTML = generarMenuInteractivo(16,
                        `<h3 style="color:#00ffcc;margin-top:0;">BLOQUE 16: ARCHIVOS Y JSON</h3>
<h4 style="color:var(--fucsia);">Modos de apertura</h4>
<ul style="color:#a0a8c0;font-size:0.85rem;padding-left:20px;line-height:1.4;">
<li>• <code>"r"</code> → lectura (por defecto)</li>
<li>• <code>"w"</code> → escritura (sobrescribe)</li>
<li>• <code>"a"</code> → append - agrega al final</li>
<li>• <code>"x"</code> → crear; error si ya existe</li>
</ul>
<h4 style="color:var(--fucsia);">Context Manager (with open)</h4>
<p style="color:#a0a8c0;font-size:0.9rem;line-height:1.6;">Usar <code>with open()</code> garantiza el cierre automático del archivo, incluso si ocurre una excepción.</p>
<h4 style="color:var(--fucsia);">JSON</h4>
<ul style="color:#a0a8c0;font-size:0.85rem;padding-left:20px;line-height:1.4;">
<li>• <code>json.dump(datos, f, indent=2)</code> → guarda en archivo</li>
<li>• <code>json.load(f)</code> → carga desde archivo</li>
<li>• <code>json.dumps(datos)</code> → convierte a string JSON</li>
<li>• <code>json.loads(texto)</code> → convierte string JSON a dict</li>
</ul>`,
                        `<h4 style="color:#00ffcc;margin-top:0;">Lectura y escritura de texto</h4>
<pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;line-height:1.5;">with open("archivo.txt", "w") as f:
    f.write("Hola mundo\\n")
    f.write("Segunda línea\\n")

with open("archivo.txt", "r") as f:
    contenido = f.read()
    print(contenido)

with open("archivo.txt", "r") as f:
    for linea in f:
        print(linea.strip())</pre>
<h4 style="color:#00ffcc;">JSON - guardar y cargar</h4>
<pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;line-height:1.5;">import json

datos = {"nombre": "Juan", "edad": 25, "activo": True}

with open("datos.json", "w") as f:
    json.dump(datos, f, indent=2)

with open("datos.json", "r") as f:
    cargado = json.load(f)
    print(cargado["nombre"])  # Juan

usuarios = [{"nombre": "Ana"}, {"nombre": "Luis"}]
with open("usuarios.json", "w") as f:
    json.dump(usuarios, f)</pre>`,
                        `<h4 style="color:var(--fucsia);margin-top:0;">EJERCICIOS - Bloque 16</h4>
<ol style="font-size:0.85rem;color:#a0a8c0;line-height:1.8;padding-left:20px;">
<li>Escribe "Python" en un archivo y léelo.<br><span style="color:#00ffcc;">✓ f.write("Python\\n"); print(f.read())</span></li>
<li>Guarda {"x":10, "y":20} en JSON y vuelve a cargarlo.</li>
<li>Guarda una lista de 2 usuarios en JSON, carga y recorre con for.<br><span style="color:#00ffcc;">✓ for u in data: print(u["nombre"])</span></li>
</ol>`
                    );
                } else if (idNumerico === 17) {
                    introduccionTeoricaHTML = generarMenuInteractivo(17,
                        `<h3 style="color:#00ffcc;margin-top:0;">BLOQUE 17: MIXINS</h3>
<h4 style="color:var(--fucsia);">¿Qué es un Mixin?</h4>
<p style="color:#a0a8c0;font-size:0.9rem;line-height:1.6;">Un Mixin es una clase que <b>NO se usa sola</b>. Se diseña para agregar funcionalidad a otras clases mediante herencia, evitando duplicar código.<br><b>Regla:</b> si una clase es un Mixin, su nombre suele terminar en <code>Mixin</code>.</p>
<h4 style="color:var(--fucsia);">Reglas de oro</h4>
<ul style="color:#a0a8c0;font-size:0.85rem;padding-left:20px;line-height:1.4;">
<li>• No se instancian directamente.</li>
<li>• No deben tener <code>__init__</code> propio.</li>
<li>• Se usan para comportamientos utilitarios: validación, serialización, logging.</li>
</ul>
<h4 style="color:var(--fucsia);">MRO - Orden de Resolución de Métodos</h4>
<p style="color:#a0a8c0;font-size:0.9rem;line-height:1.6;">Python resuelve métodos de izquierda a derecha en la herencia múltiple. Inspecciona con <code>Clase.__mro__</code> o <code>Clase.mro()</code>.</p>`,
                        `<h4 style="color:#00ffcc;margin-top:0;">ValidacionMixin</h4>
<pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;line-height:1.5;">class ValidacionMixin:
    # Clase auxiliar - no se instancia sola.
    def validar_nombre(self, nombre):
        if not nombre:
            raise ValueError("Nombre vacío")
    def validar_edad(self, edad):
        if edad &lt; 0:
            raise ValueError("Edad inválida")

class SistemaEstudiantes(ValidacionMixin):
    def __init__(self):
        self.estudiantes = []
    def registrar(self, nombre, edad):
        self.validar_nombre(nombre)
        self.validar_edad(edad)
        self.estudiantes.append({"nombre": nombre, "edad": edad})

sistema = SistemaEstudiantes()
sistema.registrar("Daniel", 20)</pre>
<h4 style="color:#00ffcc;">MRO</h4>
<pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;line-height:1.5;">class A:
    def metodo(self): print("A")
class B:
    def metodo(self): print("B")
class C(A, B): pass  # hereda de A primero

C().metodo()  # "A"  (Python usa MRO de izquierda a derecha)
print(C.mro())</pre>`,
                        `<h4 style="color:var(--fucsia);margin-top:0;">EJERCICIOS - Bloque 17</h4>
<ol style="font-size:0.85rem;color:#a0a8c0;line-height:1.8;padding-left:20px;">
<li>Crea <b>PromedioMixin</b> con <code>calcular_promedio(notas)</code> e intégralo en clase Estudiante.<br><span style="color:#00ffcc;">✓ Si notas=[8,9,10] → promedio = 9.0</span></li>
<li>Crea <b>ValidacionMixin</b> con <code>validar_email(correo)</code> y <code>validar_edad(edad)</code> e intégralo en clase Usuario.<br><span style="color:#00ffcc;">✓ validar_email verifica que contenga @ y .com; validar_edad verifica &gt;= 18</span></li>
<li>Crea <b>ExportarMixin</b> con <code>exportar_json(datos)</code> y <code>exportar_csv(datos)</code> e intégralo en clase Reporte.</li>
</ol>`
                    );
                } else if (idNumerico === 18) {
                    introduccionTeoricaHTML = generarMenuInteractivo(18,
                        `<h3 style="color:#00ffcc;margin-top:0;">BLOQUE 18: POO AVANZADA</h3>
<h4 style="color:var(--fucsia);">Clases Abstractas (ABC)</h4>
<p style="color:#a0a8c0;font-size:0.9rem;line-height:1.6;">Una clase abstracta define métodos que las subclases <b>deben</b> implementar obligatoriamente. No se puede instanciar directamente. Se importa desde <code>abc</code>.</p>
<h4 style="color:var(--fucsia);">@property y setter</h4>
<p style="color:#a0a8c0;font-size:0.9rem;line-height:1.6;"><code>@property</code> convierte un método en atributo de lectura. El <code>@setter</code> agrega validación al asignar un valor.</p>
<h4 style="color:var(--fucsia);">Herencia y polimorfismo</h4>
<p style="color:#a0a8c0;font-size:0.9rem;line-height:1.6;">Cada subclase puede sobreescribir métodos de la clase base con comportamiento distinto. Esto es <b>polimorfismo</b>.</p>`,
                        `<h4 style="color:#00ffcc;margin-top:0;">Clase Abstracta</h4>
<pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;line-height:1.5;">from abc import ABC, abstractmethod

class Figura(ABC):
    @abstractmethod
    def area(self) -> float: pass

class Triangulo(Figura):
    def __init__(self, base, altura):
        self.base = base; self.altura = altura
    def area(self):
        return (self.base * self.altura) / 2

t = Triangulo(10, 5)
print(t.area())   # 25.0
# Figura()        # TypeError: no se puede instanciar</pre>
<h4 style="color:#00ffcc;">@property con setter + Polimorfismo</h4>
<pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;line-height:1.5;">class Producto:
    def __init__(self, nombre, precio):
        self.nombre = nombre
        self.precio = precio   # llama al setter

    @property
    def precio(self):
        return self._precio

    @precio.setter
    def precio(self, valor):
        if valor &lt; 0:
            raise ValueError("Precio negativo")
        self._precio = valor

class Animal:
    def sonido(self): return "..."

class Perro(Animal):
    def sonido(self): return "¡Guau!"

class Gato(Animal):
    def sonido(self): return "¡Miau!"

for a in [Perro(), Gato()]:
    print(a.sonido())</pre>`,
                        `<h4 style="color:var(--fucsia);margin-top:0;">EJERCICIOS - Bloque 18</h4>
<ol style="font-size:0.85rem;color:#a0a8c0;line-height:1.8;padding-left:20px;">
<li>Crea clase <b>Triangulo</b> que implemente <code>area()</code> de una clase abstracta <b>Figura</b>.</li>
<li>Agrega <code>@property</code> con setter a <b>Producto</b> para validar que precio &gt;= 0.</li>
<li>Crea jerarquía: <b>Animal → Perro, Gato, Vaca</b>; cada uno con su propio <code>sonido()</code>.</li>
</ol>`
                    );
                } else if (idNumerico === 19) {
                    introduccionTeoricaHTML = generarMenuInteractivo(19,
                        `<h3 style="color:#00ffcc;margin-top:0;">BLOQUE 19: RELACIONES UML</h3>
                         <h4 style="color:var(--fucsia);">Las 6 relaciones</h4>
                         <ul style="color:#a0a8c0;font-size:0.85rem;padding-left:20px;line-height:1.5;">
                            <li>• Asociación ──→ "usa/conoce"</li>
                            <li>• Agregación ◇──→ "tiene (partes independientes)"</li>
                            <li>• Composición ◆──→ "contiene (partes dependientes)"</li>
                            <li>• Herencia ──▷ "es un"</li>
                            <li>• Dependencia - - → "usa temporalmente"</li>
                            <li>• Realización ──▷▷ "implementa"</li>
                         </ul>`,
                        `<pre style="background:#060610;padding:12px;color:#d4d4d4;border-radius:6px;font-family:monospace;font-size:0.85rem;">class Persona:
    def __init__(self, nombre, edad):
        self.nombre = nombre
        self.edad   = edad

class Empleado(Persona):  # HERENCIA
    def __init__(self, nombre, edad, salario):
        super().__init__(nombre, edad)
        self.salario = salario

e = Empleado("Ileana", 21, 1200)
print(isinstance(e, Persona))  # True</pre>`,
                        `<h4 style="color:var(--fucsia);">EJERCICIOS - Bloque 19</h4>
                         <ol style="font-size:0.85rem;color:#a0a8c0;line-height:1.6;padding-left:20px;">
                            <li>Identifica todas las relaciones UML del ejemplo integrado.</li>
                            <li>Agrega Empleado(Persona) con salario usando super().</li>
                            <li>Crea Factura con composición hacia DetalleFactura.</li>
                         </ol>`
                    );
                }
                // ── FIN DE LOS BLOQUES ──────────────────────────────────────────

                contenedorBody.innerHTML = `
                    <div style="border-bottom:2px solid var(--morado);padding-bottom:10px;margin-bottom:20px;">
                        <span style="color:var(--fucsia);font-weight:bold;text-transform:uppercase;">Módulo Universitario</span>
                        <h2>Bloque ${bloque.id}: ${bloque.titulo}</h2>
                    </div>
                    ${introduccionTeoricaHTML}
                    <p style="line-height:1.6;margin-bottom:20px;">${bloque.teoria_completa}</p>
                    <h3 style="color:var(--fucsia);margin-bottom:12px;">Ejercicios disponibles:</h3>
                    ${ejerciciosHTML}
                    ${minijuegoBtn}
                    <div id="resultado-ejercicio" style="margin-top:20px;"></div>
                `;

            } else {
                contenedorBody.innerHTML = `<p style="color:red;">Error: ${data.message}</p>`;
            }
        })
        .catch(error => {
            contenedorBody.innerHTML = `<p style="color:red;">Error: ${error.message}</p>`;
        });
}

// ================================================================
// CONTROLADOR DE PESTAÑAS
// ================================================================
window.cambiarPestañaTeoria = function(pestañaTargetId) {
    document.querySelectorAll('.pestaña-teoria-contenido').forEach(el => {
        el.style.display = 'none';
    });

    const prefijoBloque = pestañaTargetId.split('-')[0];
    const panelActivo   = document.getElementById(`pestaña-${pestañaTargetId}`);
    if (panelActivo) panelActivo.style.display = 'block';

    ['concepto', 'codigo', 'tips'].forEach(sub => {
        const btn = document.getElementById(`btn-${prefijoBloque}-${sub}`);
        if (btn) {
            const esActivo = `${prefijoBloque}-${sub}` === pestañaTargetId;
            btn.style.background = esActivo ? 'rgba(255,0,127,0.2)' : '#111128';
            btn.style.border     = esActivo ? '1px solid var(--fucsia)' : '1px solid rgba(255,255,255,0.05)';
            btn.style.color      = esActivo ? 'white' : '#a0a8c0';
        }
    });
};

// ================================================================
// COLOREADO DE CÓDIGO
// ================================================================
function colorearLinea(linea) {
    if (/^[=\-─]+$/.test(linea.trim()))
        return `<span style="color:rgba(148,0,211,0.5);">${linea}</span>`;
    if (linea.trim().startsWith('#'))
        return `<span style="color:#6a9955;">${linea}</span>`;
    if (/Error:|Exception:|Traceback|ValueError|TypeError|IndexError|KeyError/i.test(linea))
        return `<span style="color:#f44747;">${linea}</span>`;
    if (/\b(True|False|None)\b/.test(linea))
        return linea.replace(/\b(True|False|None)\b/g, '<span style="color:#569cd6;">$1</span>');
    if (/['"][^'"]*['"]/.test(linea))
        return linea.replace(/(['"][^'"]*['"])/g, '<span style="color:#ce9178;">$1</span>');
    if (/\b(class|def|return|import|from|if|else|elif|for|while|try|except|with|as|in|not|and|or|is|lambda|pass|raise|self|super)\b/.test(linea))
        return linea.replace(/\b(class|def|return|import|from|if|else|elif|for|while|try|except|with|as|in|not|and|or|is|lambda|pass|raise|self|super)\b/g, '<span style="color:#c586c0;">$1</span>');
    if (/\b\d+\.?\d*\b/.test(linea))
        return linea.replace(/\b(\d+\.?\d*)\b/g, '<span style="color:#b5cea8;">$1</span>');
    if (/^\s*\w+.*=/.test(linea) && !linea.includes('=='))
        return `<span style="color:#9cdcfe;">${linea}</span>`;
    if (linea.includes('='))
        return `<span style="color:#dcdcaa;">${linea}</span>`;
    return `<span style="color:#d4d4d4;">${linea}</span>`;
}

function renderTerminal(titulo, lineas, icono = '▶') {
    const filas = lineas.map((l, i) => `
        <div style="display:flex; gap:10px; padding:3px 0; border-bottom:1px solid rgba(255,255,255,0.03);">
            <span style="color:rgba(100,100,120,0.6); font-size:0.75rem; min-width:24px; text-align:right; user-select:none;">${i + 1}</span>
            <span style="font-family:'JetBrains Mono',monospace; font-size:0.83rem; line-height:1.6; white-space:pre-wrap; word-break:break-all;">${colorearLinea(l)}</span>
        </div>`).join('');

    return `
        <div style="border-radius:10px; overflow:hidden; margin-top:12px; border:1px solid rgba(148,0,211,0.25); box-shadow:0 4px 20px rgba(0,0,0,0.5);">
            <div style="background:#1a1a2e; padding:8px 14px; display:flex; align-items:center; gap:8px; border-bottom:1px solid rgba(148,0,211,0.2);">
                <div style="width:12px;height:12px;border-radius:50%;background:#ff5f57;"></div>
                <div style="width:12px;height:12px;border-radius:50%;background:#febc2e;"></div>
                <div style="width:12px;height:12px;border-radius:50%;background:#28c840;"></div>
                <span style="color:rgba(255,255,255,0.4); font-size:0.78rem; font-family:monospace; margin-left:8px;">${icono} ${titulo}</span>
            </div>
            <div style="background:#0d0d1a; padding:14px 16px; max-height:380px; overflow-y:auto;">
                <div style="display:flex; align-items:center; gap:8px; margin-bottom:10px; padding-bottom:8px; border-bottom:1px solid rgba(148,0,211,0.15);">
                    <span style="color:#28c840; font-family:monospace; font-size:0.8rem;">python</span>
                    <span style="color:rgba(255,255,255,0.3); font-size:0.8rem;">~$</span>
                    <span style="color:#569cd6; font-family:monospace; font-size:0.8rem;">run exercise</span>
                </div>
                ${filas}
                <div style="display:flex; align-items:center; gap:6px; margin-top:8px;">
                    <span style="color:#28c840; font-size:0.8rem; font-family:monospace;">▮</span>
                    <span style="color:rgba(255,255,255,0.2); font-size:0.75rem;">proceso finalizado</span>
                </div>
            </div>
        </div>`;
}

// ================================================================
// EJECUTAR EJERCICIO
// ================================================================
function ejecutarEjercicio(bloqueId, ejercicioId) {
    const contenedor = document.getElementById('resultado-ejercicio');
    const key        = `${bloqueId}_${ejercicioId}`;
    const proceso    = ejerciciosProcesos[key] || [];
    const inputsDef  = ejerciciosInputs[key]   || [];

    // Si tiene proceso, muéstralo PRIMERO — inputs aparecen al final
    if (proceso && proceso.length > 0) {
        mostrarProceso(bloqueId, ejercicioId, proceso, inputsDef);
        return;
    }

    // Sin proceso pero con inputs → directo al formulario
    if (inputsDef.length > 0) {
        mostrarFormularioInputs(bloqueId, ejercicioId, inputsDef);
        return;
    }

    // Sin proceso ni inputs → ejecutar directo
    contenedor.innerHTML = `<div style="display:flex;align-items:center;gap:8px;
        padding:12px;color:#28c840;font-family:monospace;font-size:0.85rem;">
        <span>⏳</span> Ejecutando Python...</div>`;

    fetch(`/blocks/${bloqueId}/ejercicio/${ejercicioId}`)
        .then(r => r.json())
        .then(data => {
            let resultado = data.resultado;
            if (!resultado) { contenedor.innerHTML = `<p style="color:#f44747;">Error: respuesta vacía</p>`; return; }
            if (typeof resultado === 'object' && !Array.isArray(resultado)) { mostrarQuiz(resultado); return; }
            contenedor.innerHTML = renderTerminal(`Bloque ${bloqueId} — Ejercicio ${ejercicioId}`, resultado, '▶');
        })
        .catch(err => { contenedor.innerHTML = `<p style="color:#f44747;">Error: ${err.message}</p>`; });
}
let ejerciciosInputs = {};

function mostrarFormularioInputs(bloqueId, ejercicioId, inputs) {
    const contenedor = document.getElementById('resultado-ejercicio');

    const campos = inputs.map(inp => `
        <div style="margin-bottom:14px;">
            <label style="display:block; color:#a0a8c0; font-size:0.82rem;
                          margin-bottom:6px; font-family:monospace;">
                ${inp.label}
            </label>
            <input
                id="input-${inp.id}"
                type="${inp.tipo}"
                placeholder="${inp.placeholder}"
                style="width:100%; padding:10px 14px;
                       background:#0d0d1a; border:1px solid rgba(148,0,211,0.4);
                       color:#00ffcc; border-radius:8px; font-family:monospace;
                       font-size:0.9rem; outline:none; box-sizing:border-box;"
            />
        </div>
    `).join('');

    contenedor.innerHTML = `
        <div style="border-radius:12px; overflow:hidden; margin-top:12px;
                    border:1px solid rgba(148,0,211,0.3);">
            <div style="background:#1a1a2e; padding:8px 14px;
                        display:flex; align-items:center; gap:8px;
                        border-bottom:1px solid rgba(148,0,211,0.2);">
                <div style="width:12px;height:12px;border-radius:50%;background:#ff5f57;"></div>
                <div style="width:12px;height:12px;border-radius:50%;background:#febc2e;"></div>
                <div style="width:12px;height:12px;border-radius:50%;background:#28c840;"></div>
                <span style="color:rgba(255,255,255,0.3);font-size:0.78rem;
                             font-family:monospace;margin-left:8px;">
                    stdin — ingresa los datos
                </span>
            </div>
            <div style="background:#0d0d1a; padding:20px;">
                ${campos}
                <button onclick="ejecutarConInputs(${bloqueId}, ${ejercicioId})"
                    style="width:100%; padding:12px;
                           background:linear-gradient(135deg,var(--fucsia),var(--morado));
                           border:none; color:white; font-weight:bold;
                           border-radius:8px; cursor:pointer; font-family:monospace;
                           font-size:0.9rem; margin-top:4px;">
                    ▶ ejecutar con mis datos
                </button>
            </div>
        </div>`;
}

function ejecutarConInputs(bloqueId, ejercicioId) {
    const key    = `${bloqueId}_${ejercicioId}`;
    const inputs = ejerciciosInputs[key] || [];

    // construye la query string con los valores ingresados
    const params = inputs.map(inp => {
        const val = document.getElementById(`input-${inp.id}`)?.value || '';
        return `${inp.id}=${encodeURIComponent(val)}`;
    }).join('&');

    const contenedor = document.getElementById('resultado-ejercicio');
    contenedor.innerHTML = `<div style="padding:12px;color:#28c840;font-family:monospace;">
        ⏳ Ejecutando con tus datos...</div>`;

    fetch(`/blocks/${bloqueId}/ejercicio/${ejercicioId}?${params}`)
        .then(r => r.json())
        .then(data => {
            contenedor.innerHTML = renderTerminal(
                `Bloque ${bloqueId} — Ejercicio ${ejercicioId}`,
                data.resultado, '▶');
        })
        .catch(err => {
            contenedor.innerHTML = `<p style="color:#f44747;">Error: ${err.message}</p>`;
        });
}

// ================================================================
// MOSTRAR PROCESO
// ================================================================
function mostrarProceso(bloqueId, ejercicioId, proceso) {
    const contenedor = document.getElementById('resultado-ejercicio');

    function renderPaso(index) {
        const paso             = proceso[index];
        const esUltimo         = index === proceso.length - 1;
        const mostrarBotonEjecutar = !(bloqueId == 0 && ejercicioId == 3);

        const puntos = Array.from({length: proceso.length}, (_, i) => `
            <div style="width:9px;height:9px;border-radius:50%;background:${i===index?'var(--fucsia)':i<index?'rgba(255,0,127,0.35)':'rgba(255,255,255,0.15)'};transition:background 0.3s;"></div>`).join('');

        const codigoColoreado = paso.codigo.split('\n').map(l => `
            <div style="display:flex;gap:8px;padding:1px 0;">
                <span style="font-family:'JetBrains Mono',monospace;font-size:0.83rem;line-height:1.6;white-space:pre-wrap;word-break:break-word;">${colorearLinea(l)}</span>
            </div>`).join('');

        contenedor.innerHTML = `
            <div style="border-radius:12px;overflow:hidden;margin-top:12px;border:1px solid rgba(148,0,211,0.3);">
                <div style="background:#1a1a2e;padding:10px 16px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(148,0,211,0.2);">
                    <div style="display:flex;align-items:center;gap:10px;">
                        <div style="width:12px;height:12px;border-radius:50%;background:#ff5f57;"></div>
                        <div style="width:12px;height:12px;border-radius:50%;background:#febc2e;"></div>
                        <div style="width:12px;height:12px;border-radius:50%;background:#28c840;"></div>
                        <span style="color:var(--fucsia);font-family:monospace;font-size:0.8rem;margin-left:6px;">paso ${paso.paso} / ${proceso.length}</span>
                    </div>
                    <div style="display:flex;gap:5px;align-items:center;">${puntos}</div>
                </div>
                <div style="background:#0d0d1a;padding:16px 18px;">
                    <h3 style="color:#00ffcc;margin:0 0 10px 0;font-size:0.95rem;font-family:monospace;">// ${paso.titulo}</h3>
                    <p style="color:#a0a8c0;line-height:1.7;margin:0 0 16px 0;font-size:0.87rem;">${paso.explicacion}</p>
                    <div style="background:#060610;border-radius:8px;overflow:hidden;border:1px solid rgba(148,0,211,0.2);margin-bottom:16px;">
                        <div style="background:#111128;padding:6px 12px;border-bottom:1px solid rgba(148,0,211,0.15);display:flex;align-items:center;gap:8px;">
                            <span style="color:#569cd6;font-size:0.75rem;font-family:monospace;">python</span>
                            <span style="color:rgba(255,255,255,0.2);font-size:0.75rem;">●</span>
                            <span style="color:rgba(255,255,255,0.3);font-size:0.72rem;">ejercicio_${ejercicioId}.py</span>
                        </div>
                        <div style="padding:14px 16px;">${codigoColoreado}</div>
                    </div>
                    <div style="display:flex;gap:10px;justify-content:space-between;">
                        <button onclick="cambiarPaso(${bloqueId},${ejercicioId},${index-1})"
                            style="padding:8px 18px;background:transparent;border:1px solid rgba(148,0,211,0.4);color:rgba(255,255,255,0.7);border-radius:6px;cursor:pointer;font-family:monospace;font-size:0.82rem;${index===0?'opacity:0.25;pointer-events:none;':''}">
                            ← anterior
                        </button>
                        ${esUltimo ? (mostrarBotonEjecutar ? `
                            <button onclick="ejecutarFinal(${bloqueId},${ejercicioId})"
                                style="padding:8px 22px;background:linear-gradient(135deg,var(--fucsia),var(--morado));border:none;color:white;font-weight:bold;border-radius:6px;cursor:pointer;font-family:monospace;font-size:0.85rem;">
                                ▶ ejecutar código
                            </button>` : '') : `
                            <button onclick="cambiarPaso(${bloqueId},${ejercicioId},${index+1})"
                                style="padding:8px 18px;background:rgba(148,0,211,0.2);border:1px solid rgba(148,0,211,0.5);color:white;font-weight:bold;border-radius:6px;cursor:pointer;font-family:monospace;font-size:0.82rem;">
                                siguiente →
                            </button>`}
                    </div>
                </div>
            </div>`;
    }

    renderPaso(0);

    window.cambiarPaso = function(bloqueId, ejercicioId, index) {
        const proc = ejerciciosProcesos[`${bloqueId}_${ejercicioId}`];
        if (proc && index >= 0 && index < proc.length) renderPaso(index);
    };
}

// ================================================================
// EJECUTAR FINAL
// ================================================================
function ejecutarFinal(bloqueId, ejercicioId) {
    const contenedor = document.getElementById('resultado-ejercicio');
    contenedor.innerHTML = `<div style="display:flex;align-items:center;gap:8px;padding:12px;color:#28c840;font-family:monospace;font-size:0.85rem;"><span>⏳</span> Ejecutando Python...</div>`;

    fetch(`/blocks/${bloqueId}/ejercicio/${ejercicioId}`)
        .then(r => r.json())
        .then(data => {
            contenedor.innerHTML = renderTerminal(`Bloque ${bloqueId} — Ejercicio ${ejercicioId} — Resultado Final`, data.resultado, '✅');
        })
        .catch(err => { contenedor.innerHTML = `<p style="color:#f44747;">Error: ${err.message}</p>`; });
}

// ================================================================
// QUIZ
// ================================================================
function mostrarQuiz(data) {
    const contenedor  = document.getElementById('resultado-ejercicio');
    const explicacion = data.explicacion.map(l => `<p style="margin:4px 0;color:#e0e0ff;">${l}</p>`).join('');
    const preguntas   = data.desafios.map(d => `
        <div style="margin-bottom:15px;padding:10px;background:#1a1a2e;border-radius:6px;border:1px solid rgba(148,0,211,0.3);">
            <p style="color:var(--fucsia);margin:0 0 8px;">${d.pregunta}</p>
            <button onclick="verificarRespuesta(this,'${d.respuesta}')" data-respuesta="clase"
                style="margin-right:8px;padding:6px 14px;background:transparent;border:1px solid rgba(148,0,211,0.5);color:white;border-radius:4px;cursor:pointer;">clase</button>
            <button onclick="verificarRespuesta(this,'${d.respuesta}')" data-respuesta="objeto"
                style="padding:6px 14px;background:transparent;border:1px solid rgba(148,0,211,0.5);color:white;border-radius:4px;cursor:pointer;">objeto</button>
        </div>`).join('');

    contenedor.innerHTML = `
        <div style="background:#0f0f1a;padding:15px;border-radius:8px;border:1px solid rgba(0,255,204,0.3);margin-top:10px;">
            <h4 style="color:#00ffcc;">Teoría:</h4>${explicacion}
            <h4 style="color:var(--fucsia);margin-top:15px;">Minijuego:</h4>${preguntas}
        </div>`;
}

function verificarRespuesta(boton, correcta) {
    const elegida = boton.getAttribute('data-respuesta');
    if (elegida === correcta) {
        boton.style.background = '#28a745'; boton.style.border = '1px solid #28a745'; boton.textContent = '✅ ' + elegida;
    } else {
        boton.style.background = '#dc3545'; boton.style.border = '1px solid #dc3545'; boton.textContent = '❌ ' + elegida;
    }
}

// ================================================================
// CARGAR MINIJUEGO
// ================================================================
function cargarMinijuego(bloqueId) {
    const modal          = document.getElementById('modal-detalle');
    const contenedorBody = document.getElementById('modal-dinamico-body');

    contenedorBody.innerHTML = '<p style="text-align:center;">Cargando minijuego...</p>';
    modal.classList.add('activo');

    fetch(`/api/blocks/${bloqueId}`)
        .then(r => r.json())
        .then(data => {
            const bloque = data.bloque;
            const mj     = bloque.minijuegos;

            if (!mj) {
                contenedorBody.innerHTML = `<p style="color:#e0e0ff;text-align:center;padding:30px;">Minijuegos próximamente.</p>`;
                return;
            }

            window._minijuegos   = mj;
            window._bloqueActual = parseInt(bloqueId);

            contenedorBody.innerHTML = `
                <button onclick="cargarDetalleBloque(${bloqueId})"
                    style="padding:6px 14px;background:transparent;border:1px solid rgba(148,0,211,0.4);color:var(--morado);border-radius:6px;cursor:pointer;font-size:0.85rem;margin-bottom:15px;">
                    ← Volver a ejercicios
                </button>
                <div style="border-bottom:2px solid var(--morado);padding-bottom:10px;margin-bottom:20px;">
                    <h2 style="color:var(--fucsia);">🎮 Minijuegos — Bloque ${bloque.id}: ${bloque.titulo}</h2>
                </div>
                <div style="display:flex;gap:10px;flex-wrap:wrap;">
                    ${mj.quiz ? `<button onclick="iniciarQuiz(${bloqueId})" style="flex:1;min-width:140px;padding:20px;background:#1a1a2e;border:1px solid rgba(255,0,127,0.4);color:white;border-radius:8px;cursor:pointer;font-size:1rem;">🧠 Quiz<br><span style="font-size:0.8rem;color:var(--fucsia);">${mj.quiz.length} preguntas</span></button>` : ''}
                    ${mj.completar ? `<button onclick="iniciarCompletar(${bloqueId})" style="flex:1;min-width:140px;padding:20px;background:#1a1a2e;border:1px solid rgba(148,0,211,0.4);color:white;border-radius:8px;cursor:pointer;font-size:1rem;">💻 Completar<br><span style="font-size:0.8rem;color:#c060ff;">${mj.completar.length} ejercicios</span></button>` : ''}
                    ${mj.verdadero_falso ? `<button onclick="iniciarVF(${bloqueId})" style="flex:1;min-width:140px;padding:20px;background:#1a1a2e;border:1px solid rgba(0,255,150,0.4);color:white;border-radius:8px;cursor:pointer;font-size:1rem;">✅ V/F<br><span style="font-size:0.8rem;color:#00ff96;">${mj.verdadero_falso.length} afirmaciones</span></button>` : ''}
                </div>
                <div id="area-minijuego" style="margin-top:20px;"></div>`;
        });
}

// ================================================================
// QUIZ MINIJUEGO
// ================================================================
function iniciarQuiz(bloqueId) {
    const preguntas = window._minijuegos.quiz;
    let   puntaje   = 0;

    function renderPregunta(index) {
        const p    = preguntas[index];
        const area = document.getElementById('area-minijuego');
        area.innerHTML = `
            <div style="background:#0f0f1a;padding:20px;border-radius:8px;border:1px solid rgba(255,0,127,0.3);">
                <div style="display:flex;justify-content:space-between;margin-bottom:10px;">
                    <span style="color:var(--fucsia);">Pregunta ${index+1} de ${preguntas.length}</span>
                    <span style="color:#00ffcc;">Puntaje: ${puntaje}/${preguntas.length}</span>
                </div>
                <div style="background:#060610;height:4px;border-radius:2px;margin-bottom:20px;">
                    <div style="height:100%;width:${(index/preguntas.length)*100}%;background:var(--fucsia);border-radius:2px;transition:width 0.3s;"></div>
                </div>
                <h3 style="color:white;margin-bottom:20px;">${p.pregunta}</h3>
                <div style="display:flex;flex-direction:column;gap:10px;">
                    ${p.opciones.map((op, i) => `
                        <button onclick="responderQuiz(${i},${p.correcta},${index})" id="opcion-${i}"
                            style="padding:12px 15px;background:#1a1a2e;border:1px solid rgba(148,0,211,0.3);color:white;border-radius:6px;cursor:pointer;text-align:left;">
                            ${String.fromCharCode(65+i)}. ${op}
                        </button>`).join('')}
                </div>
            </div>`;
    }

    window.responderQuiz = function(elegida, correcta, index) {
        const p = preguntas[index];
        document.querySelectorAll('[id^="opcion-"]').forEach(b => b.style.pointerEvents = 'none');

        if (elegida === correcta) {
            document.getElementById(`opcion-${elegida}`).style.background = '#1a3a1a';
            document.getElementById(`opcion-${elegida}`).style.border     = '1px solid #28a745';
            puntaje++;
            const fb = document.createElement('div');
            fb.style.cssText = 'margin-top:12px;padding:10px 14px;background:rgba(40,167,69,0.12);border:1px solid rgba(40,167,69,0.3);border-radius:8px;color:#28a745;font-size:0.85rem;';
            fb.innerHTML = '✅ ¡Correcto!';
            document.getElementById('area-minijuego').querySelector('div').appendChild(fb);
        } else {
            document.getElementById(`opcion-${elegida}`).style.background = '#3a1a1a';
            document.getElementById(`opcion-${elegida}`).style.border     = '1px solid #dc3545';
            document.getElementById(`opcion-${correcta}`).style.background = '#1a3a1a';
            document.getElementById(`opcion-${correcta}`).style.border     = '1px solid #28a745';
            const fb = document.createElement('div');
            fb.style.cssText = 'margin-top:12px;padding:12px 14px;background:rgba(220,53,69,0.1);border:1px solid rgba(220,53,69,0.3);border-radius:8px;font-size:0.85rem;';
            fb.innerHTML = `
                <p style="color:#ff6b6b;margin:0 0 6px 0;font-weight:bold;">❌ Incorrecto</p>
                <p style="color:#e0e0ff;margin:0 0 4px 0;">Correcta: <strong style="color:#28a745;">${String.fromCharCode(65+correcta)}. ${p.opciones[correcta]}</strong></p>
                ${p.explicacion ? `<p style="color:#a0a0c0;margin:6px 0 0 0;font-size:0.82rem;border-top:1px solid rgba(255,255,255,0.08);padding-top:6px;">💡 ${p.explicacion}</p>` : ''}`;
            document.getElementById('area-minijuego').querySelector('div').appendChild(fb);
        }

        setTimeout(() => {
            if (index + 1 < preguntas.length) renderPregunta(index + 1);
            else mostrarResultadoFinal('quiz', puntaje, preguntas.length);
        }, elegida === correcta ? 1000 : 2500);
    };

    renderPregunta(0);
}

// ================================================================
// VERDADERO / FALSO
// ================================================================
function iniciarVF(bloqueId) {
    const afirmaciones = window._minijuegos.verdadero_falso;
    let   puntaje      = 0;

    function renderAfirmacion(index) {
        const a    = afirmaciones[index];
        const area = document.getElementById('area-minijuego');
        area.innerHTML = `
            <div style="background:#0f0f1a;padding:20px;border-radius:8px;border:1px solid rgba(0,255,150,0.3);">
                <div style="display:flex;justify-content:space-between;margin-bottom:10px;">
                    <span style="color:#00ff96;">Afirmación ${index+1} de ${afirmaciones.length}</span>
                    <span style="color:#00ffcc;">Puntaje: ${puntaje}/${afirmaciones.length}</span>
                </div>
                <h3 style="color:white;margin:20px 0;line-height:1.5;">${a.afirmacion}</h3>
                <div style="display:flex;gap:15px;justify-content:center;">
                    <button onclick="responderVF(true,${a.respuesta},${index})" style="padding:15px 40px;background:#1a3a1a;border:1px solid #28a745;color:#28a745;border-radius:8px;cursor:pointer;font-size:1.1rem;font-weight:bold;">✅ Verdadero</button>
                    <button onclick="responderVF(false,${a.respuesta},${index})" style="padding:15px 40px;background:#3a1a1a;border:1px solid #dc3545;color:#dc3545;border-radius:8px;cursor:pointer;font-size:1.1rem;font-weight:bold;">❌ Falso</button>
                </div>
                <div id="feedback-vf" style="margin-top:15px;text-align:center;"></div>
            </div>`;
    }

    window.responderVF = function(elegida, correcta, index) {
        if (elegida === correcta) puntaje++;
        document.getElementById('feedback-vf').innerHTML = elegida === correcta
            ? '<p style="color:#28a745;font-size:1.1rem;">✅ ¡Correcto!</p>'
            : `<p style="color:#dc3545;font-size:1.1rem;">❌ Era ${correcta ? 'Verdadero' : 'Falso'}</p>`;
        setTimeout(() => {
            if (index + 1 < afirmaciones.length) renderAfirmacion(index + 1);
            else mostrarResultadoFinal('verdadero_falso', puntaje, afirmaciones.length);
        }, 1200);
    };

    renderAfirmacion(0);
}

// ================================================================
// COMPLETAR CÓDIGO
// ================================================================
function iniciarCompletar(bloqueId) {
    const ejercicios = window._minijuegos.completar;
    let   puntaje    = 0;

    function renderEjercicio(index) {
        const ej   = ejercicios[index];
        const area = document.getElementById('area-minijuego');
        const codigoHTML = ej.codigo.replace(/___/g,
            `<input type="text" style="background:#0f0f1a;border:1px solid var(--morado);color:#00ffcc;font-family:monospace;padding:2px 6px;border-radius:4px;width:120px;font-size:0.85rem;" class="campo-completar"/>`);
        area.innerHTML = `
            <div style="background:#0f0f1a;padding:20px;border-radius:8px;border:1px solid rgba(148,0,211,0.3);">
                <div style="display:flex;justify-content:space-between;margin-bottom:10px;">
                    <span style="color:#c060ff;">Ejercicio ${index+1} de ${ejercicios.length}</span>
                    <span style="color:#00ffcc;">Puntaje: ${puntaje}/${ejercicios.length}</span>
                </div>
                <p style="color:var(--fucsia);margin-bottom:10px;">💡 Pista: ${ej.pista}</p>
                <div style="background:#060610;padding:15px;border-radius:6px;font-family:monospace;font-size:0.9rem;line-height:2;">${codigoHTML}</div>
                <button onclick="verificarCompletar(${index})" style="margin-top:15px;padding:10px 20px;background:var(--morado);border:none;color:white;font-weight:bold;border-radius:6px;cursor:pointer;">Verificar</button>
                <div id="feedback-completar" style="margin-top:10px;"></div>
            </div>`;
    }

    window.verificarCompletar = function(index) {
        const ej       = ejercicios[index];
        const inputs   = document.querySelectorAll('.campo-completar');
        const feedback = document.getElementById('feedback-completar');
        let   correcto = true;
        inputs.forEach((inp, i) => {
            if (inp.value.trim() === ej.blancos[i]) { inp.style.border = '1px solid #28a745'; inp.style.color = '#28a745'; }
            else { inp.style.border = '1px solid #dc3545'; inp.style.color = '#dc3545'; correcto = false; }
        });
        if (correcto) { puntaje++; feedback.innerHTML = '<p style="color:#28a745;">✅ ¡Correcto!</p>'; }
        else { feedback.innerHTML = '<p style="color:#dc3545;">❌ Revisa los campos en rojo.</p>'; }
        setTimeout(() => {
            if (index + 1 < ejercicios.length) renderEjercicio(index + 1);
            else mostrarResultadoFinal('completar', puntaje, ejercicios.length);
        }, 1500);
    };

    renderEjercicio(0);
}

// ================================================================
// RESULTADO FINAL
// ================================================================
function mostrarResultadoFinal(tipo, puntaje, total) {
    const area       = document.getElementById('area-minijuego');
    const porcentaje = Math.round((puntaje / total) * 100);
    const bloqueId   = window._bloqueActual;
    let   mensaje    = porcentaje === 100 ? '🏆 ¡Perfecto! Dominás el tema.' : porcentaje >= 70 ? '👍 ¡Muy bien! Sigue practicando.' : '💪 Sigue estudiando, puedes mejorar.';

    area.innerHTML = `
        <div style="background:#0f0f1a;padding:25px;border-radius:8px;border:1px solid rgba(255,0,127,0.4);text-align:center;">
            <h2 style="color:var(--fucsia);">Resultado Final</h2>
            <div style="font-size:3rem;margin:15px 0;">${porcentaje}%</div>
            <p style="color:#00ffcc;font-size:1.2rem;">${puntaje} / ${total} correctas</p>
            <p style="color:#e0e0ff;margin:10px 0;">${mensaje}</p>
            <div style="background:#060610;height:8px;border-radius:4px;margin:20px 0;overflow:hidden;">
                <div style="height:100%;width:${porcentaje}%;background:var(--fucsia);border-radius:4px;transition:width 1s ease;"></div>
            </div>
            <button onclick="cargarMinijuego(${bloqueId})" style="padding:10px 20px;background:var(--morado);border:none;color:white;font-weight:bold;border-radius:6px;cursor:pointer;">🔄 Volver a intentar</button>
        </div>`;

    guardarProgreso(bloqueId, tipo, puntaje, total);
    actualizarBarra(bloqueId, tipo, puntaje, total);
    fetch(`/api/progreso/global/${estudianteCorreo}`)
        .then(r => r.json())
        .then(data => {
            actualizarBarraGlobal(data.completados, data.total, data.porcentaje);
            if (porcentaje === 100) lanzarConfetti();
        })
        .catch(() => {});
}

// ================================================================
// PROGRESO
// ================================================================
function guardarProgreso(bloqueId, tipo, puntaje, total) {
    fetch('/api/progreso/guardar', {
        method: 'POST', headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ correo: estudianteCorreo, bloque_id: bloqueId, tipo, puntaje, total })
    });
}

function actualizarBarra(bloqueId, tipo, puntaje, total) {
    const fill  = document.getElementById(`fill-${bloqueId}`);
    const label = document.getElementById(`puntaje-${bloqueId}`);
    if (fill && label) {
        fill.style.width  = `${Math.round((puntaje/total)*100)}%`;
        label.textContent = `${tipo}: ${puntaje}/${total}`;
    }
}

function cargarProgresoInicial() {
    fetch(`/api/progreso/${estudianteCorreo}`)
        .then(r => r.json())
        .then(data => {
            if (data.status === "success") {
                Object.keys(data.progreso).forEach(bloqueId => {
                    const bloque = data.progreso[bloqueId];
                    const tipos  = Object.keys(bloque);
                    if (tipos.length > 0) {
                        const ultimo = bloque[tipos[tipos.length - 1]];
                        actualizarBarra(bloqueId, tipos[tipos.length-1], ultimo.puntaje, ultimo.total);
                    }
                });
            }
        }).catch(() => {});

    fetch(`/api/progreso/global/${estudianteCorreo}`)
        .then(r => r.json())
        .then(data => actualizarBarraGlobal(data.completados, data.total, data.porcentaje))
        .catch(() => {});
}

function actualizarBarraGlobal(completados, total, porcentaje) {
    const barra   = document.getElementById('barra-progreso-global');
    const label   = document.getElementById('label-progreso-global');
    const pct     = document.getElementById('label-porcentaje-global');
    const btnCert = document.getElementById('btn-certificado');
    if (barra && label && pct) {
        barra.style.width  = `${porcentaje}%`;
        label.textContent  = `${completados} / ${total} bloques`;
        pct.textContent    = `${porcentaje}%`;
    }
    if (btnCert) btnCert.style.display = completados === total ? 'inline-block' : 'none';
}

// ================================================================
// CONFETTI
// ================================================================
function lanzarConfetti() {
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:9999;';
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth; canvas.height = window.innerHeight;
    const colores = ['#ff007f','#9400d3','#00ffcc','#ffdd00','#ff6600','#ffffff'];
    const piezas = Array.from({length:150}, () => ({
        x: Math.random()*canvas.width, y: Math.random()*-canvas.height,
        w: Math.random()*10+5, h: Math.random()*6+3,
        color: colores[Math.floor(Math.random()*colores.length)],
        speedY: Math.random()*4+2, speedX: (Math.random()-0.5)*3,
        rotation: Math.random()*360, rotSpeed: (Math.random()-0.5)*6, opacity: 1
    }));
    let frame = 0;
    function animar() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        piezas.forEach(p => {
            p.y += p.speedY; p.x += p.speedX; p.rotation += p.rotSpeed;
            if (frame > 120) p.opacity -= 0.01;
            ctx.save(); ctx.globalAlpha = Math.max(0, p.opacity);
            ctx.translate(p.x+p.w/2, p.y+p.h/2); ctx.rotate(p.rotation*Math.PI/180);
            ctx.fillStyle = p.color; ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h); ctx.restore();
        });
        frame++;
        if (piezas.some(p => p.opacity > 0 && p.y < canvas.height+20)) requestAnimationFrame(animar);
        else document.body.removeChild(canvas);
    }
    animar();
}

// ================================================================
// CERRAR MODAL
// ================================================================
function cerrarModal() {
    document.getElementById('modal-detalle').classList.remove('activo');
}

window.onclick = function(event) {
    const modal = document.getElementById('modal-detalle');
    if (event.target == modal) modal.classList.remove('activo');
};

// ================================================================
// MODO OSCURO / CLARO
// ================================================================
function toggleTema() {
    const body = document.body;
    const btn  = document.getElementById('btn-tema');
    body.classList.toggle('modo-claro');
    if (body.classList.contains('modo-claro')) {
        if (btn) btn.textContent = '🌙 Modo oscuro';
        localStorage.setItem('tema', 'claro');
    } else {
        if (btn) btn.textContent = '☀️ Modo claro';
        localStorage.setItem('tema', 'oscuro');
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const tema = localStorage.getItem('tema');
    const btn  = document.getElementById('btn-tema');
    if (tema === 'claro' && btn) {
        document.body.classList.add('modo-claro');
        btn.textContent = '🌙 Modo oscuro';
    }
},
function procesarEjercicio1() {
    const nameInput = document.getElementById("input-name") ? document.getElementById("input-name").value.trim() : "";
    const ageInput = document.getElementById("input-age") ? document.getElementById("input-age").value.trim() : "";
    const contenedorResultados = document.getElementById("resultado-ejercicio");

    if (!contenedorResultados) return;

    // Validación interna en Frontend
    if (!nameInput || !ageInput) {
        contenedorResultados.innerHTML = `<p style="color: #ffcc00; font-size:0.85rem; margin-top:10px;">⚠️ Por favor, rellena ambos campos antes de enviar a Flask.</p>`;
        return;
    }

    contenedorResultados.innerHTML = `<p style="color: var(--morado); font-size:0.85rem; margin-top:10px;">Procesando en Flask...</p>`;

    // Ajusta esta URL a la ruta exacta asignada en tu app.py
    fetch(`/api/ejercicio1?name=${encodeURIComponent(nameInput)}&age=${ageInput}`)
        .then(response => {
            if (!response.ok) throw new Error("Error en la respuesta del servidor");
            return response.json();
        })
        .then(data => {
            if (data.status === "success" || data.success) {
                contenedorResultados.innerHTML = `
                    <div style="background: #020205; padding: 12px; border-radius: 6px; border-left: 4px solid #00ffcc; margin-top: 15px; font-family: monospace; font-size: 0.9rem;">
                        <p style="color: #00ffcc; margin: 0 0 5px 0;">${data.resultado[0]}</p>
                        <p style="color: #a0a8c0; margin: 0;">${data.resultado[1]}</p>
                    </div>
                `;
            } else {
                contenedorBody.innerHTML = `<p style="color:red;">Error: ${data.message}</p>`;
            }
        }) // <-- Este cierra el .then(data => {
        .catch(error => {
            contenedorBody.innerHTML = `<p style="color:red;">Error: ${error.message}</p>`;
        });
});