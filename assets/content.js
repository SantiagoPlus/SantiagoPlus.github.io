/* Demonstration content only. Each note has one identity and multiple classifications. */
window.PortalContent = {
  categories: [
    { id: "noticias-ciudad", label: 'NOTICIAS "CIUDAD"' },
    { id: "industria-produccion", label: "INDUSTRIA/PRODUCCIÓN" },
    { id: "tecnologia", label: "TECNOLOGÍA" },
    { id: "entrevistas", label: "ENTREVISTAS" },
    { id: "finanzas-mundo", label: "FINANZAS MUNDO" },
    { id: "finanzas-argentina", label: "FINANZAS ARGENTINA" },
    { id: "notas-de-opinion", label: "NOTAS DE OPINIÓN", separatorBefore: true }
  ],
  // The example notes have no assignments to the active category list.
  notes: [
    {
      id: "una-plaza-una-conversacion",
      title: "Una plaza también es una conversación",
      excerpt: "A veces, para volver a encontrarnos, alcanza con hacer lugar en el banco de al lado. Sobre esos espacios que nos recuerdan que no estamos solos.",
      author: "Redacción de muestra",
      date: "2026-12-13",
      categories: [],
      illustration: "plaza",
      quote: "El espacio público empieza a ser nuestro cuando dejamos de pasar y empezamos a quedarnos.",
      paragraphs: [
        "Hay una hora en la que la plaza cambia de ritmo. Las personas que la cruzan camino al trabajo dejan lugar a quienes se acercan sin un destino preciso. Una bicicleta apoyada contra un árbol, un mate que pasa de mano en mano, alguien que se sienta a mirar.",
        "No hace falta que ocurra un gran acontecimiento para que ese lugar tenga algo que decirnos. A veces basta con reconocer una cara, saludar a quien vemos todos los días o preguntar si el banco está ocupado. Esos gestos pequeños también son una forma de hacer ciudad.",
        "Nos acostumbramos a pensar la comunidad como algo que aparece en las ocasiones importantes. Sin embargo, buena parte de lo que nos une se sostiene en encuentros discretos: una charla a la sombra, una indicación para quien está perdido, el cuidado de un espacio que no tiene dueño porque es de todos.",
        "Una plaza puede reunir edades, oficios e historias que no se encontrarían en otro sitio. No exige estar de acuerdo ni tener algo especial para contar. Ofrece una posibilidad más sencilla: compartir un rato el mismo lugar.",
        "Tal vez por eso vale la pena volver a mirarla. Preguntarnos quiénes pueden disfrutarla, quiénes encuentran dificultades para llegar y qué podríamos cuidar mejor. Escuchar esas respuestas es empezar una conversación sobre la ciudad que queremos.",
        "La próxima vez que pasemos por ahí, podríamos probar algo distinto. Dejar unos minutos libres. Sentarnos. Hacer lugar. A veces, una comunidad empieza exactamente así."
      ]
    },
    {
      id: "cultura-a-la-vuelta",
      title: "La cultura que sucede a la vuelta de casa",
      excerpt: "Un taller, una biblioteca, una sala pequeña. No siempre hay que ir lejos para encontrar algo que nos cambie la mirada.",
      author: "Una voz de ejemplo",
      date: "2026-12-12",
      categories: [],
      illustration: "library",
      quote: "La cultura cercana no es una versión más pequeña de otra cosa. Tiene su propia voz.",
      paragraphs: [
        "A pocas cuadras puede haber una biblioteca que abre cada tarde, un taller donde alguien enseña lo que sabe o una sala que prepara su próxima función. Son espacios que a veces pasan inadvertidos, aunque forman parte de la vida de un barrio.",
        "Acercarse no siempre requiere experiencia ni conocimientos previos. Muchas veces alcanza con la curiosidad y el tiempo para escuchar. Lo que sucede después puede ser una lectura nueva, una conversación inesperada o las ganas de volver.",
        "En esos lugares, la cultura deja de ser algo que observamos a distancia. Tiene el rostro de quienes acomodan las sillas, recomiendan un libro o ensayan después de trabajar. Se construye con dedicación, pero también con la presencia de quienes participan.",
        "Darles lugar en nuestras conversaciones es una manera de reconocer ese trabajo. Preguntar qué están preparando, compartir una propuesta o invitar a alguien puede tener más valor del que imaginamos.",
        "Quizás la próxima salida no necesite un plan extraordinario. Tal vez empiece por mirar con otros ojos lo que ya está sucediendo a la vuelta de casa."
      ]
    },
    {
      id: "volver-a-caminar",
      title: "Volver a caminar sin mirar el reloj",
      excerpt: "Las calles de siempre cuentan otras historias cuando dejamos de atravesarlas con tanta prisa.",
      author: "Una mirada de ejemplo",
      date: "2026-12-10",
      categories: [],
      illustration: "street",
      quote: "Ir más despacio no cambia la calle. Cambia lo que somos capaces de ver.",
      paragraphs: [
        "Conocemos el camino de memoria: la esquina, el negocio, el semáforo. Pero conocer un recorrido no siempre significa haberlo mirado. Hay días en los que llegamos a destino sin recordar casi nada del trayecto.",
        "Caminar sin apuro propone otra relación con lo cotidiano. Aparecen una fachada que nunca habíamos notado, el movimiento de un árbol o una conversación que se escapa de una puerta abierta. La calle habitual se vuelve un poco menos conocida.",
        "No se trata de convertir cada paseo en una experiencia extraordinaria. Se trata, quizás, de recuperar la posibilidad de prestar atención. De permitir que el barrio sea algo más que el espacio entre un compromiso y el siguiente.",
        "También aparecen preguntas: si las veredas son cómodas, si hay sombra, si una persona con dificultades para moverse puede hacer el mismo recorrido. Mirar con tiempo nos permite reconocer lo que funciona y lo que todavía falta.",
        "Cuando podamos, hagamos una parte del camino sin mirar el reloj. No para llegar antes ni para completar una tarea. Simplemente para estar un poco más presentes en el lugar que compartimos."
      ]
    },
    {
      id: "aprender-entre-vecinos",
      title: "Todos tenemos algo que enseñar",
      excerpt: "Reparar una silla, cuidar una planta, contar una historia. Los saberes de un barrio también son un patrimonio compartido.",
      author: "Redacción de muestra",
      date: "2026-12-08",
      categories: [],
      illustration: "workshop",
      quote: "Compartir lo que sabemos es otra forma de hacer lugar.",
      paragraphs: [
        "Hay conocimientos que no figuran en un diploma. Viven en las manos de quien arregla una persiana, en la paciencia de quien cuida una huerta y en la memoria de quien puede contar cómo era una cuadra hace muchos años.",
        "A menudo esos saberes quedan dentro de cada casa. No por falta de valor, sino porque no siempre encontramos la ocasión para compartirlos. Sin embargo, pueden ser el comienzo de un encuentro muy sencillo.",
        "Aprender de alguien cercano cambia la forma en que nos relacionamos. Dejamos de ser solamente personas que viven en la misma zona y empezamos a reconocer lo que cada una puede aportar. También descubrimos que tenemos algo para ofrecer.",
        "No hace falta organizarlo todo desde el primer día. Una conversación, una mesa y una pregunta pueden alcanzar: ¿qué te gustaría aprender y qué podrías enseñar?",
        "En esas respuestas hay herramientas, historias y posibilidades. Un barrio también puede conocerse a través de lo que sus vecinos saben hacer."
      ]
    }
  ]
};
