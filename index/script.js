// DATOS DE LAS ORACIONES PARA EL JUEGO
const oraciones = [
    {
        id: 0,
        texto: "El gato negro duerme en el sofá.",
        sujeto: "El gato negro",
        nucleo: "gato",
        tipo_presencia: "expreso",
        tipo_nucleos: "simple",
        md: ["El", "negro"],
        mi: [],
        aposicion: null,
        elementos: [
            { elemento: "El gato negro", tipo: "Sujeto expreso simple", regla: "Sujeto escrito en la oración que habla de UN gato. Es completo: artículo (El) + núcleo (gato) + adjetivo (negro)." },
            { elemento: "gato", tipo: "Núcleo del sujeto", regla: "Sustantivo más importante del sujeto. Es la palabra principal que indica sobre quién se habla." },
            { elemento: "El, negro", tipo: "Modificador directo", regla: "'El' es el artículo determinado, 'negro' es el adjetivo calificativo. Ambos acompañan al núcleo sin preposición." }
        ]
    },
    {
        id: 1,
        texto: "María y Pedro estudian matemáticas.",
        sujeto: "María y Pedro",
        nucleo: "María y Pedro",
        tipo_presencia: "expreso",
        tipo_nucleos: "compuesto",
        md: [],
        mi: [],
        aposicion: null,
        elementos: [
            { elemento: "María y Pedro", tipo: "Sujeto expreso compuesto", regla: "Sujeto escrito con DOS NÚCLEOS unidos por 'y'. Se habla de DOS personas: María Y Pedro que realizan la acción de estudiar." },
            { elemento: "María y Pedro", tipo: "Núcleos del sujeto", regla: "DOS sustantivos propios unidos por la conjunción 'y'. Son igualmente importantes y forman un sujeto compuesto sin modificadores adicionales." }
        ]
    },
    {
        id: 2,
        texto: "Jugamos fútbol todos los días.",
        sujeto: "[Nosotros]",
        nucleo: "Nosotros",
        tipo_presencia: "tácito",
        tipo_nucleos: "simple",
        md: [],
        mi: [],
        aposicion: null,
        elementos: [
            { elemento: "[Nosotros]", tipo: "Sujeto tácito simple", regla: "Sujeto NO ESCRITO pero sobreentendido por la conjugación del verbo 'jugamos' (primera persona plural). No aparece de forma explícita." },
            { elemento: "Nosotros", tipo: "Núcleo del sujeto", regla: "Pronombre personal sobreentendido. El verbo en plural nos indica que es 'nosotros' quien realiza la acción." }
        ]
    },
    {
        id: 3,
        texto: "El profesor de ciencias explicó la lección.",
        sujeto: "El profesor de ciencias",
        nucleo: "profesor",
        tipo_presencia: "expreso",
        tipo_nucleos: "simple",
        md: ["El"],
        mi: ["de ciencias"],
        aposicion: null,
        elementos: [
            { elemento: "El profesor de ciencias", tipo: "Sujeto expreso simple", regla: "Sujeto completo escrito que habla de UN profesor. Tiene artículo (El), núcleo (profesor) y complemento con preposición (de ciencias)." },
            { elemento: "profesor", tipo: "Núcleo del sujeto", regla: "Sustantivo común más importante. Es la palabra central que indica de quién se habla." },
            { elemento: "El", tipo: "Modificador directo", regla: "Artículo determinado que acompaña al núcleo sin preposición, especificando que es un profesor particular." },
            { elemento: "de ciencias", tipo: "Modificador indirecto", regla: "Sintagma preposicional: preposición 'de' + sustantivo 'ciencias'. Especifica QUÉ TIPO de profesor es (de la materia de ciencias)." }
        ]
    },
    {
        id: 4,
        texto: "Compramos frutas en el mercado.",
        sujeto: "[Nosotros]",
        nucleo: "Nosotros",
        tipo_presencia: "tácito",
        tipo_nucleos: "simple",
        md: [],
        mi: [],
        aposicion: null,
        elementos: [
            { elemento: "[Nosotros]", tipo: "Sujeto tácito simple", regla: "Sujeto NO APARECE en la oración pero está sobreentendido. El verbo 'compramos' (primera persona plural) nos indica que es 'nosotros'." },
            { elemento: "Nosotros", tipo: "Núcleo del sujeto", regla: "Pronombre personal no escrito. Se deduce de la conjugación del verbo en tiempo pasado, primera persona plural." }
        ]
    },
    {
        id: 5,
        texto: "Los niños del colegio, muy alegres, cantan en el patio.",
        sujeto: "Los niños del colegio, muy alegres,",
        nucleo: "niños",
        tipo_presencia: "expreso",
        tipo_nucleos: "simple",
        md: ["Los"],
        mi: ["del colegio"],
        aposicion: "muy alegres",
        elementos: [
            { elemento: "Los niños del colegio, muy alegres,", tipo: "Sujeto expreso simple", regla: "Sujeto completo escrito con artículo, núcleo, modificador indirecto con preposición, y una aposición explicativa entre comas." },
            { elemento: "niños", tipo: "Núcleo del sujeto", regla: "Sustantivo común más importante. Indica el grupo de personas de quienes se habla (Los niños cantan)." },
            { elemento: "Los", tipo: "Modificador directo", regla: "Artículo determinado plural. Acompaña al núcleo sin preposición, indicando que nos referimos a UNOS niños específicos." },
            { elemento: "del colegio", tipo: "Modificador indirecto", regla: "Preposición 'de' + artículo 'el' (contraído en 'del') + sustantivo 'colegio'. Especifica DÓNDE ESTUDIAN o A QUÉ colegio pertenecen." },
            { elemento: "muy alegres", tipo: "Aposición", regla: "Expresión adjetiva entre comas que ACLARA O EXPLICA cómo son los niños: muy alegres. Proporciona información adicional sobre el núcleo." }
        ]
    },
    {
        id: 6,
        texto: "Ana y Luis, mis primos, viven en Arequipa.",
        sujeto: "Ana y Luis, mis primos,",
        nucleo: "Ana y Luis",
        tipo_presencia: "expreso",
        tipo_nucleos: "compuesto",
        md: [],
        mi: [],
        aposicion: "mis primos",
        elementos: [
            { elemento: "Ana y Luis, mis primos,", tipo: "Sujeto expreso compuesto", regla: "Sujeto con DOS NÚCLEOS (Ana Y Luis) unidos por 'y', más una aposición explicativa entre comas (mis primos) que los aclara." },
            { elemento: "Ana y Luis", tipo: "Núcleos del sujeto", regla: "DOS sustantivos propios unidos por la conjunción coordinante 'y'. Ambos son igualmente importantes y realizan la acción juntos." },
            { elemento: "mis primos", tipo: "Aposición", regla: "Sustantivo con posesivo entre comas que EXPLICA O ACLARA la relación de Ana y Luis. Especifica QUIÉNES son: 'mis primos'." }
        ]
    },
    {
        id: 7,
        texto: "Leemos cuentos interesantes.",
        sujeto: "[Nosotros]",
        nucleo: "Nosotros",
        tipo_presencia: "tácito",
        tipo_nucleos: "simple",
        md: [],
        mi: [],
        aposicion: null,
        elementos: [
            { elemento: "[Nosotros]", tipo: "Sujeto tácito simple", regla: "Sujeto NO ESCRITO pero sobreentendido. El verbo 'leemos' en primera persona plural indica que es 'nosotros' quien ejecuta la acción." },
            { elemento: "Nosotros", tipo: "Núcleo del sujeto", regla: "Pronombre personal tácito. Se identifica por la conjugación del verbo 'leemos' que indica primera persona plural." }
        ]
    },
    {
        id: 8,
        texto: "Los estudiantes de sexto grado, muy talentosos, y los profesores, excelentes educadores, coordinan la feria.",
        sujeto: "Los estudiantes de sexto grado, muy talentosos, y los profesores, excelentes educadores,",
        nucleo: "estudiantes y profesores",
        tipo_presencia: "expreso",
        tipo_nucleos: "compuesto",
        md: ["Los", "muy", "los", "excelentes"],
        mi: ["de sexto grado"],
        aposicion: "muy talentosos, excelentes educadores",
        elementos: [
            { elemento: "Los estudiantes de sexto grado, muy talentosos, y los profesores, excelentes educadores,", tipo: "Sujeto expreso compuesto", regla: "Sujeto completo con DOS NÚCLEOS (estudiantes Y profesores) unidos por 'y', artículos, modificadores, aposiciones explicativas. TODOS los elementos presentes: MD, MI y aposición." },
            { elemento: "estudiantes y profesores", tipo: "Núcleos del sujeto", regla: "DOS sustantivos comunes unidos por 'y'. Ambos son igualmente importantes y realizan conjuntamente la acción de coordinar." },
            { elemento: "Los, los", tipo: "Modificador directo", regla: "Artículos determinados. 'Los' acompaña a 'estudiantes' y el segundo 'los' acompaña a 'profesores', sin preposición." },
            { elemento: "de sexto grado", tipo: "Modificador indirecto", regla: "Sintagma preposicional: preposición 'de' + nombre 'sexto grado'. Especifica QUÉ grado de estudiantes son." },
            { elemento: "muy talentosos", tipo: "Aposición", regla: "Expresión adjetiva entre comas que ACLARA cómo son los estudiantes: muy talentosos. Proporciona información adicional explicativa." },
            { elemento: "excelentes educadores", tipo: "Aposición", regla: "Sustantivo con adjetivo entre comas que EXPLICA la calidad de los profesores: excelentes educadores. Es una aclaración del segundo núcleo." }
        ]
    }
];

// ESTADO DEL JUEGO
let oracionActual = null;
let pasoActual = 0;

// NAVEGACIÓN ENTRE SECCIONES
const navBtns = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.section');

navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const targetSection = btn.getAttribute('data-section');
        
        // Actualizar botones activos
        navBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Mostrar sección correspondiente
        sections.forEach(section => {
            section.classList.remove('active');
            if (section.id === targetSection) {
                section.classList.add('active');
            }
        });
        
        // Scroll al inicio
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});

// SELECTOR DE ORACIONES
const oracionCards = document.querySelectorAll('.oracion-card');
const oracionSelector = document.getElementById('oracion-selector');
const juegoArea = document.getElementById('juego-area');
const btnVolver = document.getElementById('btn-volver');

oracionCards.forEach(card => {
    card.addEventListener('click', () => {
        const oracionId = parseInt(card.getAttribute('data-id'));
        iniciarJuego(oracionId);
    });
});

btnVolver.addEventListener('click', () => {
    oracionSelector.classList.remove('hidden');
    juegoArea.classList.add('hidden');
    resetearJuego();
});

// INICIAR JUEGO
function iniciarJuego(oracionId) {
    oracionActual = oraciones.find(o => o.id === oracionId);
    pasoActual = 0;
    
    // Ocultar selector y mostrar juego
    oracionSelector.classList.add('hidden');
    juegoArea.classList.remove('hidden');
    
    // Mostrar oración
    document.getElementById('oracion-text').textContent = oracionActual.texto;
    
    // Limpiar tabla
    const tablaBody = document.getElementById('tabla-body');
    tablaBody.innerHTML = '<tr class="empty-row"><td colspan="3">Completa el análisis para llenar la tabla</td></tr>';
    
    // Mostrar primer paso
    mostrarPaso();
}

// MOSTRAR PASO ACTUAL
function mostrarPaso() {
    const preguntaTitulo = document.getElementById('pregunta-titulo');
    const preguntaInstruccion = document.getElementById('pregunta-instruccion');
    const opcionesContainer = document.getElementById('opciones-container');
    const feedback = document.getElementById('feedback');
    
    feedback.classList.add('hidden');
    opcionesContainer.innerHTML = '';
    
    switch(pasoActual) {
        case 0:
            // Identificar el sujeto
            preguntaTitulo.textContent = 'Paso 1: Identifica el sujeto';
            preguntaInstruccion.textContent = '¿De quién se habla en la oración?';
            
            const opcionesSujeto = generarOpcionesSujeto();
            opcionesSujeto.forEach((opcion, index) => {
                const btn = crearBotonOpcion(opcion.texto, () => {
                    verificarRespuesta(opcion.correcta, btn, () => {
                        agregarFilaTabla(oracionActual.elementos[0]);
                        pasoActual++;
                        setTimeout(mostrarPaso, 1500);
                    });
                });
                opcionesContainer.appendChild(btn);
            });
            break;
            
        case 1:
            // Identificar el núcleo
            preguntaTitulo.textContent = 'Paso 2: Identifica el núcleo del sujeto';
            preguntaInstruccion.textContent = '¿Cuál es la palabra más importante del sujeto?';
            
            const opcionesNucleo = generarOpcionesNucleo();
            opcionesNucleo.forEach((opcion, index) => {
                const btn = crearBotonOpcion(opcion.texto, () => {
                    verificarRespuesta(opcion.correcta, btn, () => {
                        agregarFilaTabla(oracionActual.elementos[1]);
                        pasoActual++;
                        setTimeout(mostrarPaso, 1500);
                    });
                });
                opcionesContainer.appendChild(btn);
            });
            break;
            
        case 2:
            // Clasificar por presencia
            preguntaTitulo.textContent = 'Paso 3: Clasifica el sujeto por presencia';
            preguntaInstruccion.textContent = '¿El sujeto está escrito en la oración o está sobreentendido?';
            
            const opcionesPresencia = [
                { texto: 'Sujeto expreso (está escrito)', correcta: oracionActual.tipo_presencia === 'expreso' },
                { texto: 'Sujeto tácito (no está escrito)', correcta: oracionActual.tipo_presencia === 'tácito' }
            ];
            
            opcionesPresencia.forEach((opcion, index) => {
                const btn = crearBotonOpcion(opcion.texto, () => {
                    verificarRespuesta(opcion.correcta, btn, () => {
                        const tipoPresencia = oracionActual.tipo_presencia === 'expreso' ? 'Sujeto expreso' : 'Sujeto tácito';
                        const reglaPresencia = oracionActual.tipo_presencia === 'expreso' 
                            ? 'El sujeto aparece escrito en la oración.' 
                            : 'El sujeto no está escrito, se sobreentiende.';
                        agregarFilaTabla({
                            elemento: 'Clasificación por presencia',
                            tipo: tipoPresencia,
                            regla: reglaPresencia
                        });
                        pasoActual++;
                        setTimeout(mostrarPaso, 1500);
                    });
                });
                opcionesContainer.appendChild(btn);
            });
            break;
            
        case 3:
            // Clasificar por núcleos
            preguntaTitulo.textContent = 'Paso 4: Clasifica el sujeto por número de núcleos';
            preguntaInstruccion.textContent = '¿Cuántos núcleos tiene el sujeto?';
            
            const opcionesNucleos = [
                { texto: 'Sujeto simple (un núcleo)', correcta: oracionActual.tipo_nucleos === 'simple' },
                { texto: 'Sujeto compuesto (dos o más núcleos)', correcta: oracionActual.tipo_nucleos === 'compuesto' }
            ];
            
            opcionesNucleos.forEach((opcion, index) => {
                const btn = crearBotonOpcion(opcion.texto, () => {
                    verificarRespuesta(opcion.correcta, btn, () => {
                        const tipoNucleos = oracionActual.tipo_nucleos === 'simple' ? 'Sujeto simple' : 'Sujeto compuesto';
                        const reglaNucleos = oracionActual.tipo_nucleos === 'simple' 
                            ? 'El sujeto tiene un solo núcleo.' 
                            : 'El sujeto tiene dos o más núcleos.';
                        agregarFilaTabla({
                            elemento: 'Clasificación por núcleos',
                            tipo: tipoNucleos,
                            regla: reglaNucleos
                        });
                        pasoActual++;
                        setTimeout(mostrarPaso, 1500);
                    });
                });
                opcionesContainer.appendChild(btn);
            });
            break;
            
        case 4:
            // Identificar elementos adicionales
            if (oracionActual.elementos.length > 2) {
                preguntaTitulo.textContent = 'Paso 5: Identifica los elementos del sujeto';
                preguntaInstruccion.textContent = 'Selecciona los elementos que encuentres en el sujeto:';
                
                identificarElementosAdicionales();
            } else {
                finalizarJuego();
            }
            break;
            
        default:
            finalizarJuego();
    }
}

// GENERAR OPCIONES DE SUJETO
function generarOpcionesSujeto() {
    const opciones = [
        { texto: oracionActual.sujeto, correcta: true }
    ];
    
    // Agregar opciones incorrectas
    const incorrectas = [
        'duerme en el sofá',
        'estudian matemáticas',
        'todos los días',
        'en el mercado',
        'cantan en el patio'
    ];
    
    opciones.push(
        { texto: incorrectas[Math.floor(Math.random() * incorrectas.length)], correcta: false },
        { texto: incorrectas[Math.floor(Math.random() * incorrectas.length)], correcta: false }
    );
    
    return mezclarArray(opciones);
}

// GENERAR OPCIONES DE NÚCLEO
function generarOpcionesNucleo() {
    const palabrasSujeto = oracionActual.sujeto.replace('[', '').replace(']', '').split(' ');
    
    // Si es compuesto, mostrar ambos núcleos
    let nucleoOpcion;
    let nucleoTexto;
    if (oracionActual.tipo_nucleos === 'compuesto') {
        nucleoOpcion = oracionActual.nucleo;
        nucleoTexto = oracionActual.nucleo;
    } else {
        nucleoOpcion = oracionActual.nucleo.split(',')[0].trim();
        nucleoTexto = nucleoOpcion;
    }
    
    const opciones = [
        { texto: nucleoTexto, correcta: true }
    ];
    
    // Agregar otras palabras del sujeto como opciones incorrectas
    palabrasSujeto.forEach(palabra => {
        if (palabra !== nucleoOpcion && palabra.length > 2 && palabra !== 'y' && opciones.length < 4) {
            opciones.push({ texto: palabra, correcta: false });
        }
    });
    
    // Si no hay suficientes, agregar opciones genéricas
    while (opciones.length < 3) {
        const incorrectas = ['del', 'en', 'muy', 'los', 'las', 'el', 'un'];
        opciones.push({ texto: incorrectas[Math.floor(Math.random() * incorrectas.length)], correcta: false });
    }
    
    return mezclarArray(opciones);
}

// IDENTIFICAR ELEMENTOS ADICIONALES
function identificarElementosAdicionales() {
    const opcionesContainer = document.getElementById('opciones-container');
    let elementosRestantes = oracionActual.elementos.slice(2);
    let elementoIndex = 0;
    
    mostrarSiguienteElemento();
    
    function mostrarSiguienteElemento() {
        if (elementoIndex >= elementosRestantes.length) {
            finalizarJuego();
            return;
        }
        
        opcionesContainer.innerHTML = '';
        const elemento = elementosRestantes[elementoIndex];
        
        const preguntaInstruccion = document.getElementById('pregunta-instruccion');
        preguntaInstruccion.textContent = `¿Qué tipo de elemento es "${elemento.elemento}"?`;
        
        const tiposElementos = [
            'Modificador directo',
            'Modificador indirecto',
            'Aposición',
            'Núcleo del sujeto'
        ];
        
        tiposElementos.forEach(tipo => {
            const esCorrecta = elemento.tipo.includes(tipo);
            const btn = crearBotonOpcion(tipo, () => {
                verificarRespuesta(esCorrecta, btn, () => {
                    agregarFilaTabla(elemento);
                    elementoIndex++;
                    setTimeout(mostrarSiguienteElemento, 1500);
                });
            });
            opcionesContainer.appendChild(btn);
        });
    }
}

// CREAR BOTÓN DE OPCIÓN
function crearBotonOpcion(texto, callback) {
    const btn = document.createElement('button');
    btn.className = 'opcion-btn';
    btn.textContent = texto;
    btn.addEventListener('click', callback);
    return btn;
}

// VERIFICAR RESPUESTA
function verificarRespuesta(esCorrecta, boton, onSuccess) {
    const feedback = document.getElementById('feedback');
    const opcionesContainer = document.getElementById('opciones-container');
    const todosLosBotones = opcionesContainer.querySelectorAll('.opcion-btn');
    
    // Deshabilitar todos los botones
    todosLosBotones.forEach(btn => btn.disabled = true);
    
    if (esCorrecta) {
        boton.classList.add('correct');
        feedback.textContent = '¡Correcto! ✓';
        feedback.className = 'feedback success';
        feedback.classList.remove('hidden');
        
        if (onSuccess) {
            onSuccess();
        }
    } else {
        boton.classList.add('incorrect');
        feedback.textContent = 'Incorrecto. Intenta de nuevo.';
        feedback.className = 'feedback error';
        feedback.classList.remove('hidden');
        
        // Reactivar botones después de un momento
        setTimeout(() => {
            todosLosBotones.forEach(btn => {
                btn.disabled = false;
                btn.classList.remove('incorrect');
            });
            feedback.classList.add('hidden');
        }, 2000);
    }
}

// AGREGAR FILA A LA TABLA
function agregarFilaTabla(elemento) {
    const tablaBody = document.getElementById('tabla-body');
    
    // Remover fila vacía si existe
    const emptyRow = tablaBody.querySelector('.empty-row');
    if (emptyRow) {
        emptyRow.remove();
    }
    
    const tr = document.createElement('tr');
    tr.innerHTML = `
        <td><strong>${elemento.elemento}</strong></td>
        <td>${elemento.tipo}</td>
        <td>${elemento.regla}</td>
    `;
    tablaBody.appendChild(tr);
}

// FINALIZAR JUEGO
function finalizarJuego() {
    const preguntaTitulo = document.getElementById('pregunta-titulo');
    const preguntaInstruccion = document.getElementById('pregunta-instruccion');
    const opcionesContainer = document.getElementById('opciones-container');
    const feedback = document.getElementById('feedback');
    
    preguntaTitulo.textContent = '¡Análisis completado!';
    preguntaInstruccion.textContent = 'Has terminado de analizar la oración. Revisa la tabla con todos los elementos identificados.';
    opcionesContainer.innerHTML = '';
    
    feedback.textContent = '🎉 ¡Excelente trabajo! Has identificado todos los elementos correctamente.';
    feedback.className = 'feedback success';
    feedback.classList.remove('hidden');
}

// RESETEAR JUEGO
function resetearJuego() {
    oracionActual = null;
    pasoActual = 0;
}

// MEZCLAR ARRAY
function mezclarArray(array) {
    const nuevo = [...array];
    for (let i = nuevo.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [nuevo[i], nuevo[j]] = [nuevo[j], nuevo[i]];
    }
    return nuevo;
}
