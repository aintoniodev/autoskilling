# SPEC: "gridfc vs REE": un viaje en pizarra

GOAL:    Al acabar, el espectador sabe qué hace gridfc, cómo se mide, dónde gana y pierde frente a REE, y dónde encaja el producto. Además se lleva unos 20 términos (ES · EN).
OUTPUT:  HyperFrames, 1920x1080, 30 fps.
TIME:    unos 190 s, marcados por la locución (9 tramos, Kokoro ef_dora, es) y una música suave a 0,11.
LOOK:    Pizarra blanca (#ffffff) con una retícula de puntos #dee2e6 cada 40 px. Tinta #1e1e1e.
         Trazos rough.js: roughness 1.3, bowing 1.2, 3 px. Rellenos hachure (gap 9, ángulo −41°).
         Colores con rol fijo: azul #1971c2 / #a5d8ff = nosotros; naranja #e8590c / #ffd8a8 = REE; violeta #6741d9 = Prevista y red neuronal; verde #2f9e44 = victoria o idea; rojo #e03131 = error.
         Tipografía Excalifont (subconjunto latino, OFL), con Virgil de respaldo. Títulos de 70 a 78 px, etiquetas de 34 a 48 px; nada por debajo de 28 px.
         Glosario: el término en español en tinta y "· inglés" en gris #868e96.
OBJECTS: curva de demanda de 24 h, línea temporal hoy/mañana con las marcas 09:50 y 11:00, tres cajas de ingredientes con garabatos (nube, calendario, zigzag),
         red neuronal (nodos y aristas), recta sobre nube de puntos (ridge), árboles (LightGBM), gráfico de error frente a antelación (eje logarítmico),
         línea de peores días (datos reales, daily.csv), dos jarras que vierten en un cuenco 50/50, marcador del directo.
MOTION:  Los trazos se dibujan con stroke-dashoffset 1→0 (lineal, de 0,2 a 2,4 s). El texto se escribe con un clip de izquierda a derecha (power1.inOut, 0,03 s por carácter, 1,3 s como máximo).
         Cámara: un solo plano continuo por un tablero de 3x3 en serpiente, con viajes de 1,3 s (power2.inOut) mientras se dibuja una flecha de unión.
         Final: alejamiento a 1/3 (2,6 s) que enseña el mapa entero y se mantiene 4 s.
SHOTS:   s1 la curva → s2 dos productos → s3 ingredientes y ablación → s4 modelos y mezcla → s5 cómo medimos → s6 la carrera por antelación → s7 peores días → s8 la mezcla con REE → s9 el directo y la idea → mapa completo.
         Cada elemento aparece al nombrarlo, con su momento fijado por las marcas de tiempo por palabra.
BANNED:  fondo oscuro, brillos y partículas, papel crema con serifa, tres tarjetas en fila como diapositiva, fundidos, deslizarse hacia arriba, texto que se mueve mientras se lee, logo en una esquina.
QA:      fotograma 0 (título y retícula visibles), mitad de cada parada, gráfico de s6 completo, línea de s7 completa, mapa final.
