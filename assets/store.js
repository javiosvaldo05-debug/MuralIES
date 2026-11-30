(function () {

    const MODULES = ["cumpleanos", "efemerides", "eventos", "avisos", "vip", "mensajes", "reuniones"];
    const API_KEYS = ["colaboradores", "efemerides", "eventos", "avisos", "reuniones", "mensajes"];
    const ITEM_KEYS = {
        colaboradores: "colaborador",
        efemerides: "efemeride",
        eventos: "evento",
        avisos: "aviso",
        reuniones: "reunion",
        mensajes: "mensaje"
    };
    const PRIORIDADES = { Baja: 1, Media: 2, Alta: 3 };
    const PRIORIDADES_LABEL = { 1: "Baja", 2: "Media", 3: "Alta" };
    const USER_KEY = "mural:user";
    const DATA_PREFIX = "mural:data:";
    const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
    const MENSAJES_DIA = [
        "Comienza el año con la actitud correcta: cada desafío es una oportunidad para crecer.",
        "El éxito no es final, el fracaso no es fatal: lo que cuenta es el valor de continuar.",
        "La innovación distingue al líder de los demás. ¡Hagámoslo diferente hoy!",
        "Ninguno de nosotros es tan bueno como todos nosotros juntos.",
        "La calidad nunca es un accidente; es el resultado de un esfuerzo inteligente.",
        "Tu actitud, no tu aptitud, determinará tu altitud.",
        "El único modo de hacer un gran trabajo es amar lo que haces.",
        "Cada cliente es una oportunidad para crear una experiencia memorable.",
        "Pequeños avances diarios suman grandes resultados a fin de año.",
        "El trabajo en equipo divide la tarea y multiplica el éxito.",
        "No busques errores, busca soluciones.",
        "El liderazgo se trata de inspirar a otros a hacer más de lo que creían posible.",
        "Cree en tus capacidades; el límite te lo pones tú.",
        "Hoy es un gran día para superar nuestras propias metas.",
        "La perseverancia es el trabajo duro que haces después de cansarte del trabajo duro que ya hiciste.",
        "Un objetivo es un sueño con fecha de entrega. ¡Cumplámosla!",
        "La excelencia es un hábito, no un acto aislado.",
        "Escucha con la intención de entender, no con la intención de responder.",
        "El cambio es inevitable, el crecimiento es opcional. ¡Elijamos crecer!",
        "Haz hoy lo que otros no quieren, para tener mañana lo que otros no pueden.",
        "La confianza es elpegamento de las organizaciones exitosas.",
        "Convierte tus obstáculos en escalones hacia el éxito.",
        "La energía positiva contagia el éxito en todo el equipo.",
        "Mantén tus ojos en las estrellas y los pies en la tierra.",
        "El talento gana partidos, pero el trabajo en equipo gana campeonatos.",
        "La mejor forma de predecir el futuro es creándolo.",
        "Haz que cada llamada, correo y tarea cuente con excelencia.",
        "El coraje es saber qué no temer.",
        "La disciplina tarde o temprano vence al talento.",
        "Nuestro valor no se mide por lo que decimos, sino por lo que hacemos.",
        "Cerramos enero con fuerza: ¡vamos por un febrero lleno de logros!",
        "Cada problema tiene en su interior la semilla de su propia solución.",
        "La empatía con el cliente es el motor de nuestra mejora continua.",
        "No esperes el momento oportuno, créalo.",
        "La pasión es energía; siente el poder de concentrarte en lo que te entusiasma.",
        "El éxito llega cuando la acción supera a las excusas.",
        "Un equipo fuerte se forja en los retos más difíciles.",
        "La simplicidad es la máxima sofisticación en nuestros procesos.",
        "Tu dedicación diaria construye el prestigio de nuestra empresa.",
        "El aprendizaje es un tesoro que seguirá a su dueño a todas partes.",
        "Si quieres ir rápido, ve solo. Si quieres llegar lejos, vayamos juntos.",
        "Hoy es un lienzo en blanco: pintemos grandes resultados.",
        "La resiliencia nos permite caernos siete veces y levantarnos ocho.",
        "El verdadero liderazgo se demuestra en losmomentos de incertidumbre.",
        "Diseñemos soluciones que enamoren a quienes confían en nosotros.",
        "La honestidad y la transparencia son los cimientos de nuestra cultura.",
        "No cuentes los días, haz que los días cuenten.",
        "El compromiso individual hace que un equipo funcione.",
        "Desafíate a ti mismo; es la única manera de evolucionar.",
        "El poder de la colaboración supera cualquier esfuerzo individual.",
        "Celebremos los pequeños triunfos en el camino hacia la meta grande.",
        "La actitud positiva abre puertas que el dinero no puede comprar.",
        "Enfócate en el impacto, no solo en la actividad.",
        "La creatividad es la inteligencia divirtiéndose en el trabajo.",
        "Cada obstáculo superado nos hace una empresa más fuerte.",
        "El respeto mutuo genera un ambiente de trabajo imparable.",
        "Nuestra meta no es competir con otros, sino ser mejores que ayer.",
        "La planificación de hoy es el éxito de mañana.",
        "La curiosidad impulsa la innovación. Nunca dejes de preguntar el 'por qué'.",
        "Ponle el corazón a todo lo que hagas hoy.",
        "El éxito es la suma de pequeños esfuerzos repetidos día tras día.",
        "La verdadera grandeza consiste en hacer las cosas ordinarias de manera extraordinaria.",
        "Un buen líder toma las decisiones difíciles con empatía y visión.",
        "La retroalimentación es el desayuno de los campeones. ¡Aceptémosla con gusto!",
        "Construyamos puentes de comunicación eficaces en cada área.",
        "La energía que proyectas define el clima de tu equipo de trabajo.",
        "No hay atajos para cualquier lugar al quevalga la pena ir.",
        "La gratitud en el trabajo transforma lugares comunes en equipos unidos.",
        "Innovar es encontrar nuevas formas de hacer lo mismo, pero mejor.",
        "Tu esfuerzo marca la diferencia en los resultados de la compañía.",
        "La paciencia y la perseverancia tienen un efecto mágico ante el que las dificultades desaparecen.",
        "El motor de nuestra empresa son las personas que la conforman.",
        "Haz que tus clientes se sientan valorados, no solo atendidos.",
        "La mejor manera de motivar es predicar con el ejemplo.",
        "Un error es solo una lección disfrazada de experiencia.",
        "La claridad en los objetivos es el primer paso para transformarlos en realidad.",
        "Trabaja con pasión y el éxito llegará por añadidura.",
        "La adaptabilidad es la clave de la supervivencia y el éxito moderno.",
        "Cada día trae una nueva oportunidad para destacar.",
        "El éxito de nuestros clientes es nuestro propio éxito.",
        "La unión hace la fuerza y la organización hace la eficiencia.",
        "Inspira confianza a través de la transparencia y la puntualidad.",
        "La excelencia no es un acto, es nuestra forma de ser.",
        "Nunca dejes de aprender, porque la vida nunca deja de enseñar.",
        "El optimismo es la fe que conduce al logro.",
        "Tu voz y tus ideas importan en este equipo. ¡Compártelas!",
        "La velocidad es importante, pero la dirección correcta lo es aún más.",
        "Convierte la presión en combustible para tu creatividad.",
        "Cierra el primer trimestre con broche de oro. ¡Tú puedes!",
        "El respeto al tiempo de los demás es la máxima expresión de profesionalismo.",
        "Comienza abril con una mentalidad fresca y objetivos renovados.",
        "La verdadera innovación requiere valentía para intentar lo desconocido.",
        "Cada proceso optimizado es tiempo ganado para crear más valor.",
        "La automotivación es la fuerza interna que nos impulsa a dar el extra.",
        "Un equipo alineado camina más rápido y llega más lejos.",
        "Escucha con atención: el cliente siempre nos da las claves del éxito.",
        "La dedicación de hoy construye el legado de mañana.",
        "No te compares con los demás; compite contra tu versión de ayer.",
        "La actitud de servicio es el sello distintivo de los grandes profesionales.",
        "¡Felicidades por llegar al día 100! Sigamos sumando victorias juntos.",
        "La simplicidad resuelve problemas complejos.",
        "Mantén la calma y mantén el enfoque en las prioridades.",
        "El reconocimiento sincero multiplica la motivación del equipo.",
        "La visión sin acción es solo un sueño. ¡Pongamos manos a la obra!",
        "La calidad empieza en los detalles más pequeños.",
        "Sé la energía positiva que te gustaría ver en tu oficina.",
        "La proactividad anticipa los problemas antes de que ocurran.",
        "El respeto y la diversidad enriquecen nuestras soluciones.",
        "Ningún reto es demasiado grande cuando hay unión y talento.",
        "La honestidad profesional genera relaciones comerciales duraderas.",
        "Hoy es un día excelente para aprender algo nuevo.",
        "La pasión por lo que hacemos se refleja en cada entrega.",
        "El orden y la organización reducen el estrés y aumentan la creatividad.",
        "Celebremos los aciertos y aprendamos de los tropiezos.",
        "La lealtad hacia nuestros valores fortalece nuestra marca.",
        "Un mensaje claro ahorra horas de corrección. Comuniquemos con eficacia.",
        "La innovación constante es el escudo contra la obsolescencia.",
        "Tu talento es un activo invaluable para esta empresa.",
        "La constancia supera al talento cuando el talento no es constante.",
        "Haz que cada interacción con un compañero sea constructiva.",
        "¡Hola mayo! Es tiempo de florecer y cosechar nuevos éxitos.",
        "La flexibilidad mental nos ayuda a adaptarnos a cualquier entorno.",
        "El enfoque láser en nuestras metas nos garantiza resultados.",
        "La automotivación es la brújula en los días grises.",
        "El verdadero valor de una empresa reside en su capital humano.",
        "Agradece el esfuerzo de quienes te rodean; juntos somos mejores.",
        "La mejora continua es el camino hacia la excelencia absoluta.",
        "Un cliente satisfecho es nuestro mejor embajador de marca.",
        "La energía que le pones a tu trabajo regresa multiplicada.",
        "Superar las expectativas del cliente debe ser nuestra rutina diaria.",
        "La confianza se construye con gotas y se pierde en litros. Cuidémosla.",
        "La creatividad florece en un ambiente de apoyo y seguridad psicológica.",
        "No tengas miedo al fracaso, ten miedo a no intentarlo.",
        "La colaboración rompe barreras y crea oportunidades únicas.",
        "Un objetivo claro es la mitad del camino recorrido.",
        "La resiliencia corporativa se nutre de la fortaleza de su equipo.",
        "Cada paso que damos hoy moldea el futuro de la organización.",
        "La paciencia ante los retos demuestra madurez profesional.",
        "Tu iniciativa es el motor que acelera nuestros proyectos.",
        "La integridad es hacer lo correcto, incluso cuando nadie nos mira.",
        "La empatía laboral crea un espacio donde todos queremos dar lo mejor.",
        "El compromiso no se dice, se demuestra con acciones.",
        "Celebremos la diversidad de ideas; ahí nace la verdadera innovación.",
        "La claridad en la comunicación evita malentendidos y acelera procesos.",
        "Un líder empático transforma la presión en inspiración.",
        "La excelencia operativa es tarea de todos los días.",
        "El optimismo inteligente analiza los riesgos y actúa con confianza.",
        "Tu bienestar es fundamental para alcanzar el éxito colectivo.",
        "La educación y el respeto abren todas las puertas profesionales.",
        "¡Mitad de año! Evaluemos nuestros logros y vamos por el resto con fuerza.",
        "Comienza junio con la firme convicción de alcanzar tus metas.",
        "La actitud determina el color con el que ves cada jornada laboral.",
        "El éxito colectivo sabe mejor y se disfruta más.",
        "La disciplina es el puente entre las metas y los logros tangibles.",
        "Escucha activamente: las mejores ideas a menudo vienen de donde menos lo esperas.",
        "La constancia en el esfuerzo diario vence cualquier obstáculo.",
        "El valor de una marca se construye con la suma de pequeñas acciones honestas.",
        "Haz que cada proyecto en el que participes lleve tu sello de calidad.",
        "La innovación es mirar lo que todos ven y pensar en lo que nadie ha pensado.",
        "Tu compromiso diario inspira a quienes trabajan a tu lado.",
        "La resiliencia nos mantiene de pie cuando las tormentas sacuden el negocio.",
        "El trabajo en equipo convierte lo imposible en alcanzable.",
        "La proactividad es la diferencia entre ver pasar las cosas y hacerlas suceder.",
        "La gratitud fortalece los lazos de equipo y mejora el clima laboral.",
        "Un buen clima de trabajo es la clave de la productividad sostenible.",
        "La energía positiva es contagiosa. ¡Espárcela hoy por toda la oficina!",
        "No esperes el momento perfecto, toma el momento y hazlo perfecto.",
        "La planificación estratégica nos guía sin perder el rumbo en tiempos de cambio.",
        "La adaptabilidad nos permite convertir los cambios en ventajas competitivas.",
        "Tu entusiasmo diario es fundamental para mantener el ritmo del equipo.",
        "La calidad de nuestros servicios habla por sí sola. Mantengamos el estándar.",
        "El respeto a los plazos pactados demuestra nuestro profesionalismo.",
        "La curiosidad intelectual es la gasolina del crecimiento profesional.",
        "Un reto superado es una nueva habilidad adquirida.",
        "La honestidad intelectual nos permite crecer admitiendo lo que aún debemos aprender.",
        "El éxito no es un destino, es la actitud con la que viajamos cada día.",
        "La sinergia de nuestro equipo rompe cualquier récord establecido.",
        "La empatía con el compañero de al lado fortalece el engranaje de la empresa.",
        "Cada día cuenta una historia de esfuerzo y dedicación. ¿Cómo será la de hoy?",
        "¡Mitad del año superada! Mantengamos el impulso hacia la recta final.",
        "Iniciamos julio con energía renovada y metas claras.",
        "La excelencia no es un golpe de suerte, es disciplina constante.",
        "El liderazgo efectivo empodera a los demás para que brillen con luz propia.",
        "La actitud correcta ante un problema es el 50% de su solución.",
        "La innovación constante nos mantiene en la preferencia del mercado.",
        "Tu participación activa hace que este proyecto cobre vida.",
        "La confianza se gana con gotas de coherencia y se mantiene con hechos.",
        "Un equipo unido es capaz de superar cualquier tormenta corporativa.",
        "La simplicidad en los procesos agiliza el camino al éxito.",
        "Cada cliente satisfecho valida el propósito de nuestro trabajo diario.",
        "La resiliencia es nuestra mejor armadura frente a la incertidumbre.",
        "El reconocimiento al esfuerzo ajeno enriquece la cultura de nuestra empresa.",
        "La proactividad transforma las ideas estáticas en realidades dinámicas.",
        "El orden mental y físico nos otorga claridad para tomar mejores decisiones.",
        "La pasión por la excelencia nos diferencia del resto de la competencia.",
        "Trabajar con propósito le da sentido a cada hora invertida.",
        "La comunicación transparente es la base de la confianza corporativa.",
        "Nunca subestimes el impacto positivo de un \"buen trabajo\" a un compañero.",
        "La adaptabilidad nos fortalece ante los giros inesperados del mercado.",
        "¡Día 200! Sigamos construyendo una historia de éxito y orgullo compartido.",
        "La constancia es el martillo que rompe las rocas más duras del camino.",
        "El verdadero valor de un equipo se ve en los momentos de mayor exigencia.",
        "La creatividad es inteligencia divirtiéndose en busca de mejores soluciones.",
        "El respeto por el tiempo y el espacio de los demás engrandece al equipo.",
        "La paciencia estratégica nos ayuda a sembrar hoy para cosechar mañana.",
        "Tu enfoque diario es el timón que guía tus resultados.",
        "La honestidad en cada trato comercial es nuestro activo más valioso.",
        "Un error bien analizado es una inversión en sabiduría corporativa.",
        "La energía con la que inicias tu jornada define el tono del resto del día.",
        "La colaboración abierta acelera la resolución de cualquier reto.",
        "¡Hola agosto! Vamos por nuevas metas con la misma pasión de siempre.",
        "La excelencia operativa es el reflejo del orgullo por lo que hacemos.",
        "El liderazgo no es mandar, es servir e inspirar a los demás.",
        "La actitud positiva transforma los lunes en días llenos de oportunidades.",
        "La formación continua nos mantiene a la vanguardia de nuestra industria.",
        "Cada pequeña mejora en nuestros procesos suma grandes beneficios globales.",
        "La empatía comercial nos permite entender profundamente las necesidades del cliente.",
        "El compromiso con la calidad no se negocia jamás.",
        "La resiliencia nos enseña que las caídas son solo impulso para saltar más alto.",
        "Tu talento y tu voz son piezas fundamentales en este engranaje.",
        "La claridad en las metas elimina la confusión y multiplica el enfoque.",
        "Trabajar en equipo significa ganar todos juntos o aprender todos juntos.",
        "La innovación empieza cuando nos atrevemos a cuestionar el \"status quo\".",
        "La gratitud diaria enriquece el ambiente de trabajo y fortalece el espíritu.",
        "El éxito es la consecuencia inevitable de hacer las cosas con pasión y rigor.",
        "La proactividad es el distintivo de los profesionales que marcan pauta.",
        "Mantén la mirada fija en el objetivo y el corazón en cada tarea.",
        "La flexibilidad ante los cambios nos vuelve una organización indestructible.",
        "El respeto mutuo es la piedra angular de nuestra cultura empresarial.",
        "Cada cliente es un mundo; tratemos a cada uno con dedicación única.",
        "La disciplina vence al talento cuando el talento decide descansar.",
        "La comunicación asertiva previene conflictos y potencia la colaboración.",
        "Un buen líder escucha más de lo que habla y actúa con el ejemplo.",
        "La perseverancia convierte los propósitos lejanos en realidades cercanas.",
        "Tu esfuerzo cotidiano deja una huella imborrable en nuestra empresa.",
        "La energía positiva disipa cualquier nube gris en el entorno laboral.",
        "La calidad de nuestras relaciones internas define la calidad de nuestro servicio externo.",
        "No hay reto imposible para un equipo motivado y bien coordinado.",
        "La honestidad y la ética profesional son inquebrantables aquí.",
        "¡Cerramos agosto con fuerza! Preparémonos para un cierre de año excepcional.",
        "¡Bienvenido septiembre! Mes de nuevos comienzos y grandes desafíos.",
        "La actitud proactiva anticipa el éxito antes de que este se manifieste.",
        "El verdadero trabajo en equipo divide los esfuerzos y multiplica las alegrías.",
        "La innovación no es opcional; es la clave para trascender en el tiempo.",
        "La resiliencia nos mantiene firmes cuando el entorno cambia rápidamente.",
        "Tu dedicación es el cimiento sobre el cual construimos nuestro prestigio.",
        "La claridad en los procesos reduce el margen de error y optimiza el tiempo.",
        "Un cliente fiel es el testimonio vivo de nuestra dedicación y calidad.",
        "La pasión por el trabajo transforma las obligaciones en satisfacciones.",
        "El liderazgo inspirador crea un sentido de pertenencia inquebrantable.",
        "La paciencia y el trabajo duro construyen imperios corporativos duraderos.",
        "La adaptabilidad es nuestra mejor herramienta frente a los retos del mercado.",
        "Celebremos cada avance, por pequeño que parezca, en el camino al éxito.",
        "La honestidad comercial es el mejor imán para atraer clientes leales.",
        "El respeto por la diversidad de criterios enriquece nuestras estrategias.",
        "La constancia en la excelencia es lo que nos convierte en líderes de sector.",
        "Tu iniciativa personal puede cambiar el rumbo de un proyecto entero.",
        "La empatía laboral fomenta un espacio seguro donde todos podemos crecer.",
        "El optimismo activo nos impulsa a buscar soluciones donde otros ven problemas.",
        "La planificación de hoy es la tranquilidad de mañana.",
        "La creatividad florece cuando nos permitimos experimentar sin miedo al error.",
        "El compromiso con el cliente externo empieza cuidando al cliente interno.",
        "La disciplina diaria es la mejor aliada de nuestros sueños profesionales.",
        "Un equipo alineado y motivado es imparable ante cualquier competencia.",
        "La calidad es hacer lo correcto cuando nadie te está mirando.",
        "La energía positiva transforma las reuniones de trabajo en espacios de creación.",
        "El verdadero éxito radica en aprender algo nuevo de cada experiencia.",
        "La proactividad es el sello distintivo de los agentes de cambio en la empresa.",
        "La gratitud sincera consolida los vínculos más fuertes en el equipo.",
        "¡Último tercio del año! Vamos con todo por nuestras metas anuales.",
        "¡Hola octubre! Mes de estrategia, enfoque y resultados contundentes.",
        "La resiliencia nos permite transformar las crisis en escalones de crecimiento.",
        "El liderazgo se demuestra guiando con el ejemplo y apoyando al equipo.",
        "La comunicación transparente es la vacuna contra los rumores y el estrés.",
        "Tu talento aporta un valor único e irremplazable a nuestra organización.",
        "La innovación constante asegura nuestra vigencia en un mundo cambiante.",
        "La paciencia ante la complejidad técnica demuestra madurez profesional.",
        "El compromiso compartido hace que las cargas pesadas se vuelvan ligeras.",
        "La excelencia en el servicio al cliente es nuestra mejor tarjeta de presentación.",
        "La actitud correcta puede cambiar por completo el resultado de un mal día.",
        "El respeto mutuo y la colaboración son los pilares de nuestra productividad.",
        "La disciplina y el enfoque nos mantienen en la ruta correcta hacia el éxito.",
        "Un error corregido a tiempo es una oportunidad de oro para mejorar procesos.",
        "La creatividad no tiene límites cuando trabajamos en un ambiente de confianza.",
        "La honestidad en nuestras acciones genera confianza inquebrantable en el mercado.",
        "El esfuerzo de hoy es la recompensa y el orgullo de mañana.",
        "La adaptabilidad nos vuelve ágiles frente a los retos del entorno global.",
        "Tu iniciativa constante es el motor que impulsa la mejora continua de la empresa.",
        "La empatía con las necesidades del cliente nos guía hacia soluciones perfectas.",
        "El optimismo inteligente visualiza los obstáculos para superarlos con estrategia.",
        "La planificación rigurosa es el mapa que nos lleva directo al cumplimiento de metas.",
        "La colaboración abierta derriba muros y construye grandes oportunidades.",
        "La pasión por lo que hacemos se nota en cada detalle de nuestro trabajo.",
        "El reconocimiento oportuno al esfuerzo de un compañero fortalece el espíritu del equipo.",
        "La constancia en los pequeños detalles genera resultados extraordinarios a gran escala.",
        "La proactividad es adelantarse a los acontecimientos con soluciones inteligentes.",
        "La flexibilidad mental nos permite ver oportunidades donde otros solo ven problemas.",
        "El compromiso con la ética profesional es nuestro estandarte más preciado.",
        "La energía positiva y entusiasta es el mejor antídoto contra la rutina.",
        "¡300 días de aprendizaje y crecimiento! Sigamos haciendo historia juntos.",
        "Restan 64 dias para acompletar un ultimo tramo del año para consolidar grandes logros.",
        "La excelencia no es un acto aislado, sino una cultura de trabajo diaria.",
        "El liderazgo empático crea equipos comprometidos, leales y altamente eficientes.",
        "La resiliencia nos enseña que ningún obstáculo es permanente si persistimos.",
        "La comunicación clara y directa ahorra tiempo y previene malentendidos.",
        "Tu contribución diaria es esencial para alcanzar los objetivos estratégicos.",
        "La innovación es la respuesta inteligente a un mercado en constante evolución.",
        "La disciplina constante es el puente seguro hacia la realización de nuestros sueños.",
        "Un cliente bien atendido es la mejor inversión publicitaria para la empresa.",
        "La actitud positiva ante la adversidad demuestra la madurez de nuestra organización.",
        "El respeto por las ideas de los demás es el origen de la verdadera creatividad.",
        "La colaboración estrecha entre departamentos multiplica nuestra capacidad de respuesta.",
        "La honestidad en el trato diario construye relaciones profesionales duraderas.",
        "La pasión por la calidad impregna cada tarea que realizamos hoy.",
        "El esfuerzo conjunto disuelve cualquier dificultad que se cruce en el camino.",
        "La proactividad convierte las intenciones en acciones concretas y efectivas.",
        "La adaptabilidad nos fortalece frente a los cambios imprevistos del entorno.",
        "La gratitud hacia nuestro equipo de trabajo genera un clima de bienestar inigualable.",
        "El compromiso con el éxito colectivo es lo que distingue a las grandes empresas.",
        "La planificación estratégica de hoy asegura la tranquilidad del mañana.",
        "La creatividad en la solución de problemas es nuestro sello distintivo.",
        "La empatía con el cliente interno y externo es la base de un servicio impecable.",
        "La constancia en el trabajo bien hecho siempre rinde frutos excelentes.",
        "El optimismo activo nos impulsa a buscar siempre la mejor versión de nosotros mismos.",
        "La confianza mutua es el cimiento más sólido sobre el cual edificamos nuestro futuro.",
        "¡Cerramos noviembre con metas cumplidas y listos para el gran cierre de año!",
        "¡Hola diciembre! El mes perfecto para cosechar el fruto de todo nuestro esfuerzo anual.",
        "La excelencia operativa se demuestra manteniendo altos estándares hasta el último día.",
        "El liderazgo transformador inspira a las personas a dar lo mejor de sí mismas.",
        "La resiliencia demostrada este año nos hace un equipo sumamente fuerte.",
        "La comunicación asertiva nos ayuda a cerrar los proyectos pendientes con éxito.",
        "Tu talento y entrega han sido piezas clave en los logros de este año.",
        "La innovación que hemos sembrado este año germinará en grandes éxitos futuros.",
        "La disciplina y el enfoque son nuestros mejores aliados en la recta final del año.",
        "Agradezcamos el camino recorrido y los retos superados codo a codo.",
        "La actitud positiva nos permite terminar el año con la misma energía con la que empezamos.",
        "El respeto por los compromisos adquiridos define nuestra categoría profesional.",
        "La colaboración estrecha ha sido el secreto de nuestro éxito durante todo este ciclo.",
        "La honestidad y la transparencia han guiado cada uno de nuestros pasos este año.",
        "La pasión por nuestro trabajo es el motor que nunca se apaga.",
        "El esfuerzo coordinado de cada área nos ha llevado a cumplir nuestras metas anuales.",
        "La proactividad en este cierre de año demuestra el compromiso absoluto del equipo.",
        "La adaptabilidad frente a los retos del año nos ha hecho más sabios y fuertes.",
        "La empatía con nuestros clientes ha consolidado la confianza en nuestra marca.",
        "El optimismo con el que miramos al futuro es nuestra mayor ventaja competitiva.",
        "La planificación detallada de hoy nos encamina hacia un nuevo año lleno de prosperidad.",
        "La creatividad aplicada a nuestros procesos nos ha permitido evolucionar constantemente.",
        "La constancia es la virtud que corona todos los esfuerzos del año.",
        "La gratitud hacia quienes forman parte de esta gran familia empresarial es infinita.",
        "¡Solo 15 días para finalizar el año! Mantengamos el entusiasmo a tope.",
        "La excelencia no conoce de fechas en el calendario; se practica todos los días.",
        "El liderazgo genuino celebra los éxitos del equipo como propios.",
        "La resiliencia nos ha permitido convertir cada obstáculo en un hito de aprendizaje.",
        "La comunicación abierta y sincera ha sido nuestro mejor puente este año.",
        "Tu esfuerzo diario ha construido momentos memorables para nuestra empresa.",
        "La innovación constante seguirá siendo nuestra brújula hacia el futuro.",
        "La disciplina de hoy garantiza un descanso merecido y un futuro brillante.",
        "El orgullo de pertenecer a este equipo se refleja en cada meta alcanzada.",
        "La actitud de servicio y entrega es el mejor regalo que podemos ofrecer a nuestros clientes.",
        "El respeto y la unión son los mayores tesoros que nos deja este año de trabajo.",
        "La colaboración de todos hizo posible lo que al inicio parecía inalcanzable.",
        "La honestidad y el trabajo bien hecho son nuestro mejor legado anual.",
        "La pasión por lo que hacemos nos prepara para recibir un nuevo ciclo lleno de retos.",
        "¡Último día laboral del año! Celebremos con orgullo todo lo que hemos construido juntos.",
        "¡Misión cumplida! Gracias por dar lo mejor de ti cada día. ¡Por un año nuevo lleno de éxitos extraordinarios!"
    ];

    function pad(value) {
        return String(value).padStart(2, "0");
    }

    function tag(module, payload) {
        return "[mural:" + module + "]" + JSON.stringify(payload);
    }

    function untag(text, module) {
        const prefix = "[mural:" + module + "]";
        const value = String(text || "");

        if (value.indexOf(prefix) !== 0) return null;

        const match = value.slice(prefix.length).match(/^\{[^}]*\}/);
        if (!match) return null;

        try {
            return JSON.parse(match[0]);
        } catch (error) {
            return null;
        }
    }

    function config() {
        return window.MURAL_CONFIG || {};
    }

    function tokenKey() {
        return config().tokenKey || "mural:token";
    }

    function apiEnabled() {
        return Boolean(config().enabled && config().endpoints);
    }

    function collectionEndpoint(name) {
        return String((config().endpoints || {})[name] || "").split("?")[0];
    }

    function endpoint(name, id) {
        const value = (config().endpoints || {})[name];
        return typeof value === "function" ? value(id) : value;
    }

    function remoteKey(module) {
        return (config().apiModules || {})[module];
    }

    function isRemote(module) {
        return Boolean(apiEnabled() && remoteKey(module));
    }

    function isLocalId(id) {
        const value = String(id || "");
        return !value || value.indexOf("id-") === 0 || value.indexOf("default-") === 0;
    }

    function emptyData() {
        const data = {};
        MODULES.forEach(function (module) {
            data[module] = [];
        });
        return data;
    }

    function defaultMensajes() {
        const records = [];
        const anio = new Date().getFullYear();

        for (let dia = 1; dia <= 365; dia += 1) {
            const date = new Date(Date.UTC(anio, 0, dia));
            const month = date.getUTCMonth();

            records.push({
                id: "default-" + dia,
                diaDelAnio: dia,
                fecha: anio + "-" + pad(month + 1) + "-" + pad(date.getUTCDate()),
                mensaje: MENSAJES_DIA[dia - 1] || "",
                predeterminado: true
            });
        }

        return records;
    }

    function withDefaultMensajes(data) {
        const custom = data.mensajes.filter(function (record) {
            return !record.predeterminado;
        });
        const byDia = {};

        custom.forEach(function (record) {
            byDia[Number(record.diaDelAnio)] = record;
        });

        data.mensajes = defaultMensajes().map(function (record) {
            return byDia[record.diaDelAnio] || record;
        });

        return data;
    }

    function getUser() {
        return sessionStorage.getItem(USER_KEY) || localStorage.getItem(USER_KEY) || "";
    }

    function isAuthenticated() {
        return Boolean(sessionStorage.getItem(tokenKey()) || sessionStorage.getItem(USER_KEY) || localStorage.getItem(USER_KEY));
    }

    async function verifySession() {
        if (!apiEnabled()) return isAuthenticated();

        try {
            const me = await request(config().endpoints.me);
            const email = me && (me.email || (me.user && me.user.email));

            if (email) {
                const remember = Boolean(localStorage.getItem(USER_KEY));
                setUser(email, remember);
                return true;
            }
        } catch (error) {
            if (error.status === 401) clearUser();
            return false;
        }

        return false;
    }

    function setReadOnly(value) {
        if (value) sessionStorage.setItem("mural:readonly", "1");
        else sessionStorage.removeItem("mural:readonly");
    }

    function isReadOnly() {
        return sessionStorage.getItem("mural:readonly") === "1";
    }

    function setUser(email, remember) {
        const clean = String(email || "").trim();
        if (!clean) return;
        sessionStorage.setItem(USER_KEY, clean);
        if (remember) localStorage.setItem(USER_KEY, clean);
        else localStorage.removeItem(USER_KEY);

        const token = sessionStorage.getItem(tokenKey());
        if (token) localStorage.setItem(tokenKey(), token);
    }

    function clearUser() {
        sessionStorage.removeItem(USER_KEY);
        localStorage.removeItem(USER_KEY);
        sessionStorage.removeItem(tokenKey());
        localStorage.removeItem(tokenKey());
    }

    function dataKey(email) {
        return DATA_PREFIX + (email || "admin");
    }

    function readLocal(email) {
        let stored = null;

        try {
            stored = JSON.parse(localStorage.getItem(dataKey(email)) || "null");
        } catch (error) {
            stored = null;
        }

        const data = emptyData();
        if (!stored || typeof stored !== "object") return data;

        MODULES.forEach(function (module) {
            if (Array.isArray(stored[module])) data[module] = stored[module];
        });

        return data;
    }

    function writeLocal(email, data) {
        localStorage.setItem(dataKey(email), JSON.stringify(data));
    }

    function request(path, options) {
        if (!path) return Promise.resolve(null);

        const base = String(config().apiBaseUrl || "").replace(/\/$/, "");
        const opts = Object.assign({ credentials: "include", method: "GET", cache: "no-store" }, options || {});
        const headers = Object.assign({ Accept: "application/json" }, (options && options.headers) || {});
        const token = sessionStorage.getItem(tokenKey()) || localStorage.getItem(tokenKey());

        if (opts.body && typeof FormData === "function" && !(opts.body instanceof FormData)) {
            headers["Content-Type"] = "application/json";
        }

        if (token) headers.Authorization = "Bearer " + token;

        opts.headers = headers;

        return fetch(base + path, opts)
            .then(function (response) {
                return response.text().then(function (text) {
                    if (!response.ok) {
                        let detail = text;
                        try {
                            const body = JSON.parse(text);
                            detail = body.message || body.error || JSON.stringify(body);
                        } catch (error) {
                            if (/^\s*</.test(text)) {
                                const title = text.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
                                detail = title ? title[1].trim() : "respuesta HTML del servidor";
                            }
                        }
                        const failure = new Error("HTTP " + response.status + " " + String(detail || "").slice(0, 160));
                        failure.status = response.status;
                        throw failure;
                    }
                    return text;
                });
            })
            .then(function (text) {
                if (!text) return null;
                try {
                    return JSON.parse(text);
                } catch (error) {
                    return { raw: text };
                }
            });
    }

    function createId() {
        if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
        return "id-" + Date.now() + "-" + Math.random().toString(36).slice(2);
    }

    async function ensureCsrf() {
        if (apiEnabled()) await request(config().endpoints.csrf);
    }

    function unwrapList(payload) {
        if (Array.isArray(payload)) return payload;
        if (payload && Array.isArray(payload.data)) return payload.data;
        if (payload && payload.data && Array.isArray(payload.data.data)) return payload.data.data;
        return [];
    }

    function extractRecord(payload) {
        if (!payload) return null;
        if (payload.data && typeof payload.data === "object") return payload.data;
        return payload;
    }

    function firstDefined() {
        const values = Array.prototype.slice.call(arguments);
        for (let index = 0; index < values.length; index += 1) {
            const value = values[index];
            if (value !== undefined && value !== null && value !== "") return value;
        }
        return "";
    }

    function assetUrl(value) {
        if (!value) return "";
        const text = String(value);
        if (/^(https?:\/\/|data:|blob:)/i.test(text)) return text;
        const base = String(config().apiBaseUrl || "").replace(/\/$/, "");
        return base + (text.charAt(0) === "/" ? "" : "/") + text;
    }

    async function loadFoto(value) {
        if (!value) return "";
        const url = assetUrl(value);
        if (/^(data:|blob:)/i.test(url)) return url;

        const token = sessionStorage.getItem(tokenKey()) || localStorage.getItem(tokenKey());
        const headers = { Accept: "image/*" };
        if (token) headers.Authorization = "Bearer " + token;

        try {
            const response = await fetch(url, { credentials: "include", headers: headers, cache: "no-store" });
            if (!response.ok) return url;
            return URL.createObjectURL(await response.blob());
        } catch (error) {
            return url;
        }
    }

    function normalizeFecha(value) {
        if (!value) return "";
        const text = String(value);
        if (/^\d{4}-\d{2}-\d{2}/.test(text)) return text.slice(0, 10);
        const date = new Date(text);
        if (isNaN(date.getTime())) return "";
        return date.getFullYear() + "-" + pad(date.getMonth() + 1) + "-" + pad(date.getDate());
    }

    function mesMvpNumero(value) {
        const text = String(value || "");
        const match = text.match(/^\d{4}-(\d{1,2})/);
        const numero = Number(match ? match[1] : text);
        return numero >= 1 && numero <= 12 ? numero : 0;
    }

    function normalizeMes(value) {
        const text = String(value || "");
        if (/^\d{4}-\d{1,2}/.test(text)) {
            const parts = text.split("-");
            return parts[0] + "-" + pad(parts[1]);
        }
        const numero = mesMvpNumero(text);
        return numero ? new Date().getFullYear() + "-" + pad(numero) : "";
    }

    function diaDeFecha(fecha) {
        const parts = String(fecha || "").split("-");
        if (parts.length !== 3) return 0;
        return Math.round((Date.UTC(2025, Number(parts[1]) - 1, Number(parts[2])) - Date.UTC(2025, 0, 0)) / 86400000);
    }

    function prioridadLabel(value) {
        return PRIORIDADES_LABEL[Number(value)] || String(value || "Media");
    }

    function prioridadValor(value) {
        return Number(value) || PRIORIDADES[String(value)] || PRIORIDADES.Media;
    }

    function normalizeEfemerie(item) {
        return {
            id: firstDefined(item.id, item.uuid) || createId(),
            titulo: firstDefined(item.titulo, item.title, item.nombre),
            fecha: normalizeFecha(firstDefined(item.fecha, item.fecha_efemeride, item.date)),
            descripcion: firstDefined(item.descripcion, item.detalle)
        };
    }

    function normalizeEvento(item) {
        const hora = String(firstDefined(item.hora, item.hora_evento, item.time) || "").slice(0, 5);
        return {
            id: firstDefined(item.id, item.uuid) || createId(),
            titulo: firstDefined(item.titulo, item.title, item.nombre),
            fecha: normalizeFecha(firstDefined(item.fecha, item.fecha_evento, item.date)),
            hora: hora,
            descripcion: firstDefined(item.descripcion, item.detalle)
        };
    }

    function normalizeAviso(item) {
        return {
            id: firstDefined(item.id, item.uuid) || createId(),
            comunicado: firstDefined(item.comunicado),
            vigenciaDesde: normalizeFecha(firstDefined(item.vigencia_desde, item.vigenciaDesde)),
            vigenciaHasta: normalizeFecha(firstDefined(item.vigencia_hasta, item.vigenciaHasta)),
            prioridad: prioridadLabel(firstDefined(item.prioridad, 2))
        };
    }

    function normalizeReunion(item) {
        const hora = String(firstDefined(item.hora, item.hora_reunion, item.time) || "").slice(0, 5);
        return {
            id: firstDefined(item.id, item.uuid) || createId(),
            titulo: firstDefined(item.titulo, item.title, item.nombre),
            fecha: normalizeFecha(firstDefined(item.fecha, item.fecha_reunion, item.date)),
            hora: hora,
            descripcion: firstDefined(item.descripcion, item.detalle)
        };
    }

    function normalizeMensaje(item) {
        const fecha = normalizeFecha(firstDefined(item.fecha, item.fecha_mensaje, item.date));
        const dia = firstDefined(item.diaDelAnio, item.dia_del_anio, item.dia, item.day) || diaDeFecha(fecha);
        return {
            id: firstDefined(item.id, item.uuid) || createId(),
            diaDelAnio: Number(dia) || 0,
            fecha: fecha,
            mensaje: firstDefined(item.mensaje, item.mensaje_del_dia, item.contenido, item.texto)
        };
    }

    function normalizeColaborador(item) {
        const foto = firstDefined(item.url_imagen, item.foto, item.fotografia, item.foto_url, item.url_foto);
        const fotoUrl = typeof foto === "string" ? foto : firstDefined(foto && foto.url, item.imagen);
        const mes = normalizeMes(firstDefined(item.mes, item.mes_vip, item.mvp_mes, item.mes_mvp));

        return {
            id: firstDefined(item.id, item.uuid) || createId(),
            persona: firstDefined(item.persona, item.nombre, item.name),
            mes: mes,
            foto: assetUrl(fotoUrl),
            descripcion: firstDefined(item.descripcion),
            fechaNacimiento: normalizeFecha(firstDefined(item.fecha_nacimiento, item.fecha)),
            mvp: item.mvp === true || item.mvp === 1 || item.mvp === "1"
        };
    }

    function encodeMvpDescripcion(mes, descripcion, colaboradorId, foto) {
        const fotoUrl = foto && String(foto).indexOf("data:") !== 0 ? String(foto) : "";
        const meta = [String(mes || ""), colaboradorId ? String(colaboradorId) : "", fotoUrl ? encodeURIComponent(fotoUrl) : ""]
            .join("|")
            .replace(/\|+$/, "");
        return "[mvp:" + meta + "] " + String(descripcion || "");
    }

    function decodeMvpDescripcion(text) {
        const match = String(text || "").match(/\[mvp:([^\]]*)\]\s?(.*)$/);
        if (!match) return { mes: "", colaboradorId: "", foto: "", descripcion: String(text || "") };

        const parts = match[1].split("|");
        let foto = "";
        try {
            foto = parts[2] ? decodeURIComponent(parts[2]) : "";
        } catch (error) {}

        return { mes: parts[0] || "", colaboradorId: parts[1] || "", foto: foto, descripcion: match[2] };
    }

    function apiPayload(module, record) {
        if (module === "vip") {
            const cumpleTag = record.fechaNacimiento
                ? tag("cumpleanos", { fecha: normalizeFecha(record.fechaNacimiento) })
                : "";
            return {
                nombre: record.persona,
                fecha_nacimiento: normalizeFecha(firstDefined(record.fechaNacimiento, record.fecha_nacimiento)) || "1990-01-01",
                descripcion: cumpleTag + encodeMvpDescripcion(record.mes, record.descripcion || "MVP del mes", record.colaboradorId, record.foto)
            };
        }

        if (module === "cumpleanos") {
            return {
                nombre: record.nombre,
                fecha_nacimiento: record.fecha,
                descripcion: tag("cumpleanos", { fecha: record.fecha })
            };
        }

        if (module === "efemerides") {
            return { titulo: record.titulo, fecha: record.fecha, descripcion: record.descripcion };
        }

        if (module === "eventos") {
            return { titulo: record.titulo, fecha: record.fecha, hora: record.hora, descripcion: record.descripcion };
        }

        if (module === "avisos") {
            return {
                comunicado: record.comunicado,
                vigencia_desde: normalizeFecha(firstDefined(record.vigenciaDesde, record.vigencia_desde)),
                vigencia_hasta: normalizeFecha(firstDefined(record.vigenciaHasta, record.vigencia_hasta)),
                prioridad: prioridadValor(record.prioridad)
            };
        }

        if (module === "reuniones") {
            return {
                titulo: record.titulo,
                fecha: normalizeFecha(record.fecha),
                hora: String(record.hora || "").slice(0, 5),
                descripcion: record.descripcion
            };
        }

        if (module === "mensajes") {
            return { fecha: record.fecha, mensaje: record.mensaje };
        }

        return record;
    }

    function decodeColaborador(item) {
        const record = normalizeColaborador(item);
        const text = String(record.descripcion || "");
        const entries = [];
        const cumple = untag(text, "cumpleanos");

        if (cumple) {
            entries.push({
                module: "cumpleanos",
                record: { id: record.id, nombre: record.persona, fecha: cumple.fecha || record.fechaNacimiento }
            });
        }

        const mvp = decodeMvpDescripcion(text);
        const hasMvpMarker = /\[mvp:/.test(text);

        if (record.mvp || record.mes || hasMvpMarker) {
            entries.push({
                module: "vip",
                record: {
                    id: record.id,
                    persona: record.persona,
                    colaboradorId: record.colaboradorId || mvp.colaboradorId || record.id,
                    mes: record.mes || mvp.mes,
                    foto: record.foto || mvp.foto,
                    descripcion: hasMvpMarker ? mvp.descripcion : ""
                }
            });
        }

        return entries;
    }

    function dataUrlToBlob(dataUrl) {
        const parts = String(dataUrl).split(",");
        const match = (parts[0] || "").match(/data:([^;]+)/);
        const mime = match ? match[1] : "image/png";
        const binary = window.atob(parts[1] || "");
        const bytes = new Uint8Array(binary.length);

        for (let index = 0; index < binary.length; index += 1) {
            bytes[index] = binary.charCodeAt(index);
        }

        return new Blob([bytes], { type: mime });
    }

    async function uploadFoto(id, dataUrl) {
        const body = new FormData();
        body.append("fotografia", dataUrlToBlob(dataUrl), "fotografia.png");
        return await request(endpoint("colaboradorFotografia", id), { method: "POST", body: body, headers: {} });
    }

    async function login(email, password, remember) {
        const cfg = config();
        const clean = String(email || "").trim().toLowerCase();

        if (!clean) throw new Error("Escribe tu correo.");
        if (!password) throw new Error("Escribe tu contraseña.");

        if (apiEnabled()) {
            try {
                await ensureCsrf();
            } catch (error) {}
            const result = await request(cfg.endpoints.login, {
                method: "POST",
                body: JSON.stringify({ email: clean, password: password })
            });

            const token = result && (result.token || (result.data && result.data.token));
            if (token) sessionStorage.setItem(tokenKey(), token);
        } else {
            const expectedEmail = String(cfg.adminEmail || "").trim().toLowerCase();
            const expectedPassword = cfg.adminPassword == null ? "" : String(cfg.adminPassword);

            if (expectedEmail && clean !== expectedEmail) throw new Error("Correo no autorizado");
            if (expectedPassword && String(password) !== expectedPassword) throw new Error("Contraseña incorrecta");
        }

        setUser(clean, remember);
        setReadOnly(false);
        return { email: clean };
    }

    async function logout() {
        if (apiEnabled()) {
            try {
                await request(config().endpoints.logout, { method: "POST" });
            } catch (error) {
                clearUser();
                return;
            }
        }

        clearUser();
        setReadOnly(false);
    }

    async function getAll() {
        const email = getUser() || "admin";
        const data = readLocal(email);

        if (apiEnabled()) {
            const byKey = {
                colaboradores: ["vip", "cumpleanos"],
                efemerides: ["efemerides"],
                eventos: ["eventos"],
                avisos: ["avisos"],
                reuniones: ["reuniones"],
                mensajes: ["mensajes"]
            };
            const results = await Promise.all(API_KEYS.map(function (key) {
                return request(config().endpoints[key]).catch(function () { return null; });
            }));

            results.forEach(function (payload, index) {
                if (payload === null) return;
                const key = API_KEYS[index];
                const incoming = emptyData();

                if (key === "colaboradores") {
                    const seen = { vip: {}, cumpleanos: {} };
                    unwrapList(payload).forEach(function (item) {
                        decodeColaborador(item).forEach(function (entry) {
                            const id = String(entry.record.id);
                            if (seen[entry.module][id]) return;
                            seen[entry.module][id] = true;
                            incoming[entry.module].push(entry.record);
                        });
                    });
                } else if (key === "eventos") {
                    incoming.eventos = unwrapList(payload).map(normalizeEvento);
                } else if (key === "avisos") {
                    incoming.avisos = unwrapList(payload).map(normalizeAviso);
                } else if (key === "reuniones") {
                    incoming.reuniones = unwrapList(payload).map(normalizeReunion);
                } else if (key === "efemerides") {
                    incoming.efemerides = unwrapList(payload).map(normalizeEfemerie);
                } else if (key === "mensajes") {
                    incoming.mensajes = unwrapList(payload).map(normalizeMensaje);
                }

                byKey[key].forEach(function (module) {
                    data[module] = incoming[module];
                });
            });

            writeLocal(email, data);
        }

        return withDefaultMensajes(data);
    }

    async function save(module, record) {
        const email = getUser();
        const data = readLocal(email);
        const now = new Date().toISOString();
        const copy = Object.assign({}, record, {
            id: record.id || createId(),
            createdAt: record.createdAt || now,
            updatedAt: now
        });
        const tempId = copy.id;

        const index = data[module].findIndex(function (item) {
            return String(item.id) === String(copy.id);
        });
        const previous = index >= 0 ? Object.assign({}, data[module][index]) : null;

        if (index >= 0) data[module][index] = copy;
        else data[module].push(copy);

        writeLocal(email, data);

        if (isRemote(module)) {
            const key = remoteKey(module);
            let existingId = index >= 0 && !isLocalId(copy.id) ? copy.id : null;

            if (module === "vip" && !existingId && !isLocalId(copy.id)) {
                const known = data.cumpleanos.some(function (item) {
                    return String(item.id) === String(copy.id);
                });
                if (known) existingId = copy.id;
            }

            let response = null;

            try {
                if (module === "vip" && copy.foto && String(copy.foto).indexOf("data:") === 0) {
                    const uploaded = extractRecord(await uploadFoto(copy.id, copy.foto));
                    const uploadedUrl = firstDefined(uploaded && uploaded.url_imagen, uploaded && uploaded.foto, uploaded && uploaded.url_foto);

                    if (uploadedUrl) {
                        copy.foto = assetUrl(uploadedUrl);
                        writeLocal(email, data);
                    }
                }

                if (existingId) {
                    await request(endpoint(ITEM_KEYS[key] || key, existingId), {
                        method: "PUT",
                        body: JSON.stringify(apiPayload(module, copy))
                    });
                } else {
                    response = await request(collectionEndpoint(key), {
                        method: "POST",
                        body: JSON.stringify(apiPayload(module, copy))
                    });

                    const created = extractRecord(response);
                    if (created && created.id) {
                        copy.id = created.id;
                        const local = readLocal(email);
                        const position = local[module].findIndex(function (item) {
                            return String(item.id) === String(tempId);
                        });
                        if (position >= 0) local[module][position] = copy;
                        writeLocal(email, local);
                    }
                }

                if (module === "vip") {
                    await request(endpoint("colaboradorMvp", copy.id), {
                        method: "POST",
                        body: JSON.stringify({ mes_mvp: mesMvpNumero(copy.mes) })
                    });
                }
            } catch (error) {
                const local = readLocal(email);
                const position = local[module].findIndex(function (item) {
                    return String(item.id) === String(tempId);
                });

                if (previous && position >= 0) local[module][position] = previous;
                else if (position >= 0) local[module].splice(position, 1);

                writeLocal(email, local);
                throw error;
            }
        }

        return copy;
    }

    async function remove(module, id) {
        const email = getUser();
        const data = readLocal(email);
        const removed = data[module].find(function (item) {
            return String(item.id) === String(id);
        });
        data[module] = data[module].filter(function (item) {
            return String(item.id) !== String(id);
        });
        writeLocal(email, data);

        if (isRemote(module) && !isLocalId(id)) {
            try {
                await request(endpoint(ITEM_KEYS[remoteKey(module)] || remoteKey(module), id), { method: "DELETE" });
            } catch (error) {
                if (removed) {
                    const local = readLocal(email);
                    local[module].push(removed);
                    writeLocal(email, local);
                }
                throw error;
            }
        }

        return true;
    }

    function getCalendarItems(data) {
        const items = [];
        const list = function (module) {
            return Array.isArray(data[module]) ? data[module] : [];
        };

        list("cumpleanos").forEach(function (record) {
            if (record.fecha) {
                items.push({
                    date: record.fecha,
                    titulo: "Cumpleaños: " + record.nombre,
                    tipo: "Cumpleaños",
                    modulo: "cumpleanos",
                    recurrente: true
                });
            }
        });

        list("eventos").forEach(function (record) {
            if (record.fecha) {
                items.push({
                    date: record.fecha,
                    titulo: "Evento: " + record.titulo + (record.hora ? " · " + record.hora : ""),
                    tipo: "Evento",
                    modulo: "eventos",
                    recurrente: false
                });
            }
        });

        list("reuniones").forEach(function (record) {
            if (record.fecha) {
                items.push({
                    date: record.fecha,
                    titulo: "Reunión: " + record.titulo + (record.hora ? " · " + record.hora : ""),
                    tipo: "Reunión",
                    modulo: "reuniones",
                    recurrente: false
                });
            }
        });

        return items;
    }

    window.MuralStore = {
        modules: MODULES,
        getUser: getUser,
        isAuthenticated: isAuthenticated,
        verifySession: verifySession,
        setReadOnly: setReadOnly,
        isReadOnly: isReadOnly,
        setUser: setUser,
        clearUser: clearUser,
        login: login,
        logout: logout,
        getAll: getAll,
        save: save,
        remove: remove,
        getCalendarItems: getCalendarItems,
        loadFoto: loadFoto
    };

})();
