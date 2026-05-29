from flask import Blueprint, render_template, request, redirect, url_for, session, flash, send_file
import json
import os
import io
import datetime
import sys
import traceback

# --- IMPORTACIONES PARA EL RENDERIZADO DE ALTA PRECISIÓN ---
from reportlab.lib.pagesizes import A4, landscape
from reportlab.lib import colors
from reportlab.pdfgen import canvas
from reportlab.lib.units import cm
from reportlab.lib.pagesizes import letter

# 1. INSTANCIACIÓN ÚNICA DEL BLUEPRINT
blocks_bp = Blueprint('blocks', __name__)

# --- FUNCIÓN AUXILIAR REPARADA: LOGO MEDIANTE GEOMETRÍA SÓLIDA ---
def dibujar_logo_python(c, x_centro, y_centro, escala=1.0):
    """
    Dibuja el logotipo de Python de forma exacta usando geometría sólida pura.
    Evita por completo los fallos de renderizado de trayectos (Paths) en ReportLab.
    """
    c.saveState()
    c.translate(x_centro, y_centro)
    c.scale(escala, escala)
    
    azul_python = colors.HexColor('#3776ab')
    amarillo_python = colors.HexColor('#ffd43b')
    blanco = colors.white
    
    # --- SUB-FUNCIÓN: DIBUJAR UNA SOLA SERPIENTE ESTABLE ---
    def dibujar_serpiente_solida(canvas_obj, color_cuerpo, color_ojo):
        canvas_obj.setFillColor(color_cuerpo)
        
        # 1. Cabeza principal (rectángulo redondeado superior)
        canvas_obj.roundRect(-20, 0, 40, 30, 14, fill=1, stroke=0)
        
        # 2. Cuerpo lateral (rectángulo extendido a la derecha)
        canvas_obj.roundRect(-20, 0, 55, 16, 8, fill=1, stroke=0)
        
        # 3. Cuello de conexión inferior izquierdo
        canvas_obj.roundRect(-20, -15, 16, 20, 7, fill=1, stroke=0)
        
        # 4. Parche de unión central para eliminar costuras visuales
        canvas_obj.rect(-20, 0, 16, 16, fill=1, stroke=0)
        canvas_obj.rect(-4, 0, 24, 10, fill=1, stroke=0)
        
        # 5. Cola interior (pequeño gancho hacia arriba a la izquierda)
        canvas_obj.roundRect(-35, -15, 20, 15, 7, fill=1, stroke=0)
        canvas_obj.rect(-20, -15, 5, 10, fill=1, stroke=0)
        
        # 6. Ojo de la serpiente perfectamente centrado en la cabeza
        canvas_obj.setFillColor(color_ojo)
        canvas_obj.circle(-7, 16, 3.5, fill=1, stroke=0)

    # DIBUJAR SERPIENTE 1: SUPERIOR (AZUL)
    c.saveState()
    c.translate(0, 3) # Separación milimétrica central reglamentaria
    dibujar_serpiente_solida(c, azul_python, blanco)
    c.restoreState()

    # DIBUJAR SERPIENTE 2: INFERIOR (AMARILLA - ROTADA 180°)
    c.saveState()
    c.rotate(180)
    c.translate(0, 3) # Misma separación simétrica inversa
    dibujar_serpiente_solida(c, amarillo_python, blanco)
    c.restoreState()
    
    c.restoreState()


@blocks_bp.route('/api/certificado/<correo>')
def generar_certificado(correo):
    BASE_DIR = os.path.dirname(os.path.abspath(__file__))
    ruta_progreso = os.path.abspath(os.path.join(BASE_DIR, '..', '..', 'data', 'progress.json'))

    # Carga de progreso y datos del estudiante
    if os.path.exists(ruta_progreso):
        with open(ruta_progreso, 'r', encoding='utf-8') as f:
            try:
                data = json.load(f)
            except json.JSONDecodeError:
                data = {}
    else:
        data = {}

    progreso = data.get(correo, {})
    completados = 0
    puntaje_total = 0
    puntaje_maximo = 0

    for bloque_id in range(18):
        bloque = progreso.get(str(bloque_id), {})
        if 'quiz' in bloque and 'verdadero_falso' in bloque and 'completar' in bloque:
            completados += 1
        for tipo in bloque.values():
            puntaje_total  += tipo.get('puntaje', 0)
            puntaje_maximo += tipo.get('total', 0)

    porcentaje = round((puntaje_total / puntaje_maximo * 100)) if puntaje_maximo > 0 else 0
    if completados == 18:
        porcentaje = 100

    nombre_estudiante = session.get('estudiante_nombre')
    if not nombre_estudiante:
        nombre_estudiante = correo.split('@')[0].replace('%20', ' ').title() if '@' in correo else correo.replace('%20', ' ').title()

    # Inicializar Canvas de ReportLab en Horizontal (A4: 841.89 x 595.27)
    buffer = io.BytesIO()
    c = canvas.Canvas(buffer, pagesize=landscape(A4))
    W, H = landscape(A4)

    # Paleta de Colores de la Imagen de Referencia
    color_fondo = colors.HexColor('#01020d')
    color_fucsia = colors.HexColor('#e60067')
    color_cyan = colors.HexColor('#00e1d9')
    color_azul_tarjeta = colors.HexColor('#040a1e')
    color_borde_tarjeta = colors.HexColor('#0b1a3a')
    color_texto_secundario = colors.HexColor('#7988a3')

    # --- FONDO OSCURO ---
    c.setFillColor(color_fondo)
    c.rect(0, 0, W, H, fill=1, stroke=0)

    # --- MARCO GENERAL FUCSIA ---
    c.setStrokeColor(color_fucsia)
    c.setLineWidth(1.5)
    margin = 35
    c.rect(margin, margin, W - (margin*2), H - (margin*2), fill=0, stroke=1)

    # --- ESQUINAS TECNOLÓGICAS CYAN ---
    c.setStrokeColor(color_cyan)
    c.setLineWidth(3)
    l_esq = 22
    # Superior Izquierda
    c.line(margin, H - margin, margin + l_esq, H - margin)
    c.line(margin, H - margin, margin, H - margin - l_esq)
    # Superior Derecha
    c.line(W - margin, H - margin, W - margin - l_esq, H - margin)
    c.line(W - margin, H - margin, W - margin, H - margin - l_esq)
    # Inferior Izquierda
    c.line(margin, margin, margin + l_esq, margin)
    c.line(margin, margin, margin, margin + l_esq)
    # Inferior Derecha
    c.line(W - margin, margin, W - margin - l_esq, margin)
    c.line(W - margin, margin, W - margin, margin + l_esq)

    # --- TITULACIÓN ACADÉMICA ---
    c.setFillColor(color_cyan)
    c.setFont("Courier-Bold", 11)
    c.drawCentredString(W/2, H - 122, "C E R T I F I C A D O   D E")

    c.setFillColor(colors.white)
    c.setFont("Helvetica-Bold", 34)
    c.drawCentredString(W/2, H - 165, "COMPLETACIÓN EXITOSA")

    # Línea de diseño dinámica (Fucsia a Cyan)
    c.setLineWidth(2.5)
    c.setStrokeColor(color_fucsia)
    c.line(W/2 - 110, H - 182, W/2, H - 182)
    c.setStrokeColor(color_cyan)
    c.line(W/2, H - 182, W/2 + 110, H - 182)

    # Introducción
    c.setFillColor(color_texto_secundario)
    c.setFont("Helvetica", 11)
    c.drawCentredString(W/2, H - 212, "Por cuanto se confiere legítimamente este reconocimiento al estudiante:")

    # --- NOMBRE DEL ESTUDIANTADO (ENORME Y CENTRADO) ---
    c.setFillColor(colors.white)
    c.setFont("Helvetica-Bold", 38)
    c.drawCentredString(W/2, H - 262, nombre_estudiante.upper())

    # Bloque de descripción formateado renglón por renglón para evitar colisiones
    c.setFillColor(color_texto_secundario)
    c.setFont("Helvetica", 10.5)
    c.drawCentredString(W/2, H - 302, "Por haber completado con éxito la totalidad de los módulos teóricos y prácticos programados en la")
    c.drawCentredString(W/2, H - 320, "Guía Práctica Experimental 1 — Programación Orientada a Objetos en Python, demostrando")
    c.drawCentredString(W/2, H - 338, "solvencia, rigurosidad y capacidades técnicas avanzadas en el desarrollo algorítmico.")

    # --- COMPONENTES: TARJETAS DE MÉTRICAS (EJE CENTRAL) ---
    ancho_tarjeta = 175
    alto_tarjeta = 82
    y_tarjeta = H - 450
    espacio_x = 35

    x_tarjeta1 = W/2 - (ancho_tarjeta * 1.5) - espacio_x
    x_tarjeta2 = W/2 - (ancho_tarjeta / 2)
    x_tarjeta3 = W/2 + (ancho_tarjeta / 2) + espacio_x

    # Tarjeta 1: Progreso Módulos
    c.setFillColor(color_azul_tarjeta)
    c.setStrokeColor(color_borde_tarjeta)
    c.setLineWidth(1.2)
    c.roundRect(x_tarjeta1, y_tarjeta, ancho_tarjeta, alto_tarjeta, 6, fill=1, stroke=1)
    c.setFillColor(color_texto_secundario)
    c.setFont("Courier-Bold", 9)
    c.drawCentredString(x_tarjeta1 + ancho_tarjeta/2, y_tarjeta + 58, "COMPLETADO")
    c.setFillColor(colors.white)
    c.setFont("Helvetica-Bold", 18)
    c.drawCentredString(x_tarjeta1 + ancho_tarjeta/2, y_tarjeta + 32, f"{completados} / 18")
    c.setFillColor(color_texto_secundario)
    c.setFont("Helvetica", 9)
    c.drawCentredString(x_tarjeta1 + ancho_tarjeta/2, y_tarjeta + 16, "MÓDULOS")

    # Tarjeta 2: Score Global
    c.setFillColor(color_azul_tarjeta)
    c.roundRect(x_tarjeta2, y_tarjeta, ancho_tarjeta, alto_tarjeta, 6, fill=1, stroke=1)
    c.setStrokeColor(color_fucsia)
    c.setLineWidth(2)
    c.line(x_tarjeta2 + 40, y_tarjeta + 8, x_tarjeta2 + ancho_tarjeta - 40, y_tarjeta + 8)
    c.setFillColor(color_texto_secundario)
    c.setFont("Courier-Bold", 9)
    c.drawCentredString(x_tarjeta2 + ancho_tarjeta/2, y_tarjeta + 58, "PUNTAJE GLOBAL")
    c.setFillColor(color_fucsia)
    c.setFont("Helvetica-Bold", 20)
    c.drawCentredString(x_tarjeta2 + ancho_tarjeta/2, y_tarjeta + 28, f"{porcentaje}%")

    # Tarjeta 3: Nivel Técnico
    c.setFillColor(color_azul_tarjeta)
    c.setStrokeColor(color_borde_tarjeta)
    c.setLineWidth(1.2)
    c.roundRect(x_tarjeta3, y_tarjeta, ancho_tarjeta, alto_tarjeta, 6, fill=1, stroke=1)
    c.setStrokeColor(color_cyan)
    c.setLineWidth(2)
    c.line(x_tarjeta3 + 40, y_tarjeta + 8, x_tarjeta3 + ancho_tarjeta - 40, y_tarjeta + 8)
    c.setFillColor(color_texto_secundario)
    c.setFont("Courier-Bold", 9)
    c.drawCentredString(x_tarjeta3 + ancho_tarjeta/2, y_tarjeta + 58, "NIVEL OBTENIDO")
    c.setFillColor(color_cyan)
    c.setFont("Helvetica-Bold", 16)
    c.drawCentredString(x_tarjeta3 + ancho_tarjeta/2, y_tarjeta + 28, "POO BASIC")

   #logo de Python dibujado con geometría sólida para evitar fallos de renderizado
    dibujar_logo_python(c, x_centro=W/2, y_centro=H - 62, escala=0.8)
    # ==========================================================

    # --- PIE DE PÁGINA REORGANIZADO (SIN COLISIONES) ---
    y_footer = 70
    fecha_actual = datetime.datetime.now().strftime("%d de mayo de 2026")
    token_usuario = f"UNEMI-POO-{correo.split('@')[0].upper() if '@' in correo else 'USER'}"

    # Bloque Izquierdo Superior: Validación ID (Subido arriba de la fecha, alineación X=70)
    c.setFillColor(color_texto_secundario)
    c.setFont("Helvetica", 9)
    c.drawString(70, y_footer + 42, "VALIDACIÓN ID") 
    
    c.setFillColor(color_cyan)
    c.setFont("Courier-Bold", 10)
    c.drawString(70, y_footer + 28, token_usuario)
    
    # Bloque Izquierdo: Fecha
    c.setFillColor(color_texto_secundario)
    c.setFont("Helvetica", 9)
    c.drawString(70, y_footer + 14, "FECHA DE EMISIÓN")
    c.setFillColor(colors.white)
    c.setFont("Helvetica-Bold", 10)
    c.drawString(70, y_footer, fecha_actual)

    # Bloque Central: Institución
    c.setFillColor(colors.white)
    c.setFont("Helvetica-Bold", 11)
    c.drawCentredString(W/2 + 30, y_footer + 12, "UNIVERSIDAD ESTATAL DE MILAGRO")
    c.setFillColor(color_fucsia)
    c.setFont("Helvetica-Bold", 9)
    c.drawCentredString(W/2 + 30, y_footer - 2, "INGENIERÍA EN SOFTWARE — 4TO SEMESTRE")

    # Sello de código de barras / Seguridad derecho
    x_sello = W - 110
    y_sello = y_footer + 8
    c.setStrokeColor(color_fucsia)
    c.setLineWidth(1)
    c.circle(x_sello, y_sello, 30, fill=0, stroke=1)
    c.setStrokeColor(color_cyan)
    c.circle(x_sello, y_sello, 26, fill=0, stroke=1)
    c.setFillColor(colors.white)
    c.setFont("Helvetica-Bold", 12)
    c.drawCentredString(x_sello, y_sello - 4, "</>")

    c.showPage()
    c.save()
    buffer.seek(0)

    return send_file(
        buffer,
        mimetype='application/pdf',
        as_attachment=True,
        download_name=f'Certificado_POO_{nombre_estudiante.replace(" ", "_")}.pdf'
    )

# --- TODAS LAS DEMÁS RUTAS SIN TOCAR NI UN SOLO CARÁCTER ---

@blocks_bp.route('/')
def index():
    return render_template('index.html')

@blocks_bp.route('/procesar-ingreso', methods=['POST'])
def procesar_ingreso():
    nombres = request.form.get('nombres', '').strip()
    correo = request.form.get('correo', '').strip()

    if len(nombres) < 7 or "@" not in correo:
        flash("Error: Los datos ingresados no son validos.", "danger")
        return redirect(url_for('blocks.index'))

    session['estudiante_nombre'] = nombres
    session['estudiante_correo'] = correo
    return redirect(url_for('main.menu'))

@blocks_bp.route('/blocks')
def lista_blocks():
    BASE_DIR = os.path.dirname(os.path.abspath(__file__))
    ruta = os.path.abspath(os.path.join(BASE_DIR, '..', '..', 'data', 'blocks.json'))
    with open(ruta, 'r', encoding='utf-8') as f:
        bloques = json.load(f)
    return render_template('blocks.html', 
        bloques=bloques, 
        datetime=datetime,
        estudiante_nombre=session.get('estudiante_nombre', 'Invitado')
    )

@blocks_bp.route('/blocks/<int:bloque_id>')
def ver_block(bloque_id):
    BASE_DIR = os.path.dirname(os.path.abspath(__file__))
    ruta = os.path.abspath(os.path.join(BASE_DIR, '..', '..', 'data', 'blocks.json'))
    with open(ruta, 'r', encoding='utf-8') as f:
        bloques = json.load(f)
    bloque = next((b for b in bloques if b['id'] == bloque_id), None)
    return render_template('block.html', bloque=bloque)

@blocks_bp.route('/api/blocks/<int:bloque_id>')
def api_ver_block(bloque_id):
    BASE_DIR = os.path.dirname(os.path.abspath(__file__))
    ruta = os.path.abspath(os.path.join(BASE_DIR, '..', '..', 'data', 'blocks.json'))
    try:
        with open(ruta, 'r', encoding='utf-8') as f:
            bloques = json.load(f)
        bloque = next((b for b in bloques if b['id'] == bloque_id), None)
        if bloque:
            return {"status": "success", "bloque": bloque}, 200
        return {"status": "error", "message": "Bloque no encontrado"}, 404
    except Exception as e:
        return {"status": "error", "message": str(e)}, 500
    
@blocks_bp.route('/api/progreso/<correo>', methods=['GET'])
def get_progreso(correo):
    BASE_DIR  = os.path.dirname(os.path.abspath(__file__))
    ruta      = os.path.join(BASE_DIR, '..', '..', 'data', 'progress.json')
    if not os.path.exists(ruta):
        return {"status": "success", "progreso": {}}
    with open(ruta, 'r', encoding='utf-8') as f:
        data = json.load(f)
    progreso = data.get(correo, {})
    return {"status": "success", "progreso": progreso}

@blocks_bp.route('/api/progreso/guardar', methods=['POST'])
def guardar_progreso():
    BASE_DIR  = os.path.dirname(os.path.abspath(__file__))
    ruta      = os.path.join(BASE_DIR, '..', '..', 'data', 'progress.json')
    body      = request.json
    correo    = body.get('correo')
    bloque_id = body.get('bloque_id')
    tipo      = body.get('tipo')
    puntaje   = body.get('puntaje')
    total     = body.get('total')

    if not correo or bloque_id is None:
        return {"status": "error", "message": "Datos incompletos"}, 400

    if os.path.exists(ruta):
        with open(ruta, 'r', encoding='utf-8') as f:
            data = json.load(f)
    else:
        data = {}

    if correo not in data: data[correo] = {}
    if str(bloque_id) not in data[correo]: data[correo][str(bloque_id)] = {}

    data[correo][str(bloque_id)][tipo] = {
        "puntaje" : puntaje,
        "total"   : total,
        "fecha"   : datetime.datetime.now().strftime("%Y-%m-%d %H:%M")
    }
    with open(ruta, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
    return {"status": "success", "message": "Progreso guardado"}

@blocks_bp.route('/api/progreso/global/<correo>', methods=['GET'])
def get_progreso_global(correo):
    BASE_DIR = os.path.dirname(os.path.abspath(__file__))
    ruta     = os.path.join(BASE_DIR, '..', '..', 'data', 'progress.json')
    if not os.path.exists(ruta):
        return {"status": "success", "completados": 0, "total": 18, "porcentaje": 0}
    with open(ruta, 'r', encoding='utf-8') as f:
        data = json.load(f)

    progreso   = data.get(correo, {})
    completados = 0
    for bloque_id in range(18):
        bloque = progreso.get(str(bloque_id), {})
        tipos  = list(bloque.keys())
        if 'quiz' in tipos and 'verdadero_falso' in tipos and 'completar' in tipos:
            completados += 1

    porcentaje = round((completados / 18) * 100)
    return {"status": "success", "completados": completados, "total": 18, "porcentaje": porcentaje, "detalle": progreso}

#SIMULADOR DE EJECUCIÓN DE CÓDIGOS PYTHON (CON CAPTURA DE OUTPUT Y ERRORES)
@blocks_bp.route('/api/ejecutar-codigo', methods=['POST'])
def ejecutar_codigo():
    body   = request.json
    codigo = body.get('codigo', '')

    # capturar el output de print()
    salida   = io.StringIO()
    sys.stdout = salida

    try:
        exec(codigo, {})  # entorno vacío por seguridad
        resultado = salida.getvalue()
        if not resultado:
            resultado = "✅ Código ejecutado sin output."
        return {"status": "success", "resultado": resultado}
    except Exception as e:
        return {"status": "error", "resultado": traceback.format_exc()}
    finally:
        sys.stdout = sys.__stdout__  # restaurar stdout