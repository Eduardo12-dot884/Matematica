'use strict';

/* AulaQuest Matemáticas
   Contenido y ejercicios elaborados únicamente a partir del PDF adjunto.
   Sin librerías, frameworks, API ni conexión a internet.
*/

const LEVELS = [
  { name: 'Básico', hint: 'Reconocer conceptos, definiciones y datos explícitos.' },
  { name: 'Intermedio', hint: 'Comprender conceptos y relacionar ideas.' },
  { name: 'Avanzado', hint: 'Aplicar procedimientos y comparar información.' },
  { name: 'Experto', hint: 'Combinar varias ideas y distinguir detalles cercanos.' },
  { name: 'Dominio', hint: 'Resolver preguntas integradoras del tema.' }
];

const TOPICS = [
  {
    id: '5-1', group: 'Potencias y raíces', code: '5.1', title: 'Componentes de una potencia',
    subtitle: 'Base, exponente, potencia y multiplicación repetida.', pages: 'PDF: páginas 66–70',
    subtopics: ['Qué es la potenciación', 'Base, exponente y potencia', '5.1.1 Operaciones con potenciación', '5.1.2 Exponentes negativos e inverso multiplicativo'],
    sections: [
      { title: '¿Qué es la potenciación?', text: 'La potenciación consiste en multiplicar un número por sí mismo una determinada cantidad de veces. Por ejemplo, 3 · 3 · 3 · 3 = 81; el 3 se repite como factor cuatro veces.', bullets: ['2⁵ se lee “dos elevado a la quinta potencia” o “dos a la quinta”.', 'La potencia es una forma abreviada de escribir una multiplicación repetida.'] },
      { title: 'Los tres componentes', text: 'En una potencia se distinguen la base, el exponente y el resultado o potencia.', bullets: ['Base: número que se multiplica por sí mismo. Puede ser positivo, negativo, fracción o decimal.', 'Exponente: indica cuántas veces se utiliza la base como factor; se escribe arriba y a la derecha.', 'Potencia: resultado final de la operación de potenciación.'] },
      { title: 'Ejemplos del documento', text: 'En 2⁵, la base es 2, el exponente es 5 y el resultado es 32. En (−3)², la base es −3 y el resultado es 9. En (1/3)³, el resultado es 1/27.', bullets: ['2⁴ = 16.', '(−3)² = 9.', '(1/3)³ = 1/27.'] },
      { title: '5.1.1 Operaciones con potenciación', text: 'El PDF presenta las leyes de los exponentes como propiedades que permiten simplificar operaciones con potencias sin desarrollar toda la multiplicación repetida. Entre ellas aparecen el exponente cero y uno, el producto y la división de potencias de igual base, la potencia de una potencia, de un producto y de una fracción.', bullets: ['Para el producto de potencias con la misma base se suman los exponentes.', 'Para la división de potencias con la misma base se restan los exponentes.', 'En una potencia de otra potencia se multiplican los exponentes.'] },
      { title: '5.1.2 Exponentes negativos e inverso multiplicativo', text: 'Un exponente negativo no significa que el resultado sea negativo: indica que se debe invertir la base. El documento presenta la regla a⁻ⁿ = 1/aⁿ y explica que el inverso multiplicativo o recíproco produce 1 al multiplicarse por el número original.', bullets: ['2⁻¹ = 1/2; 2⁻² = 1/4; 2⁻³ = 1/8.', 'Si (a)(b) = 1, entonces b es el inverso multiplicativo de a.', 'El inverso de una fracción a/b es b/a.'] }
    ],
    callout: 'No confundas la base con el exponente: la base es el factor que se repite; el exponente indica cuántas veces aparece.',
    flashcards: [
      ['¿Qué es la base?', 'Es el número que se multiplica por sí mismo.'],
      ['¿Qué indica el exponente?', 'Cuántas veces se multiplica la base por sí misma; se escribe como superíndice.'],
      ['¿Qué es la potencia?', 'Es el resultado final de la operación de potenciación.'],
      ['¿Cómo se desarrolla 2⁴?', '2 × 2 × 2 × 2 = 16.'],
      ['¿Qué significa un exponente negativo?', 'Indica que se debe invertir la base; no significa que el resultado sea negativo.'],
      ['¿Qué es el inverso multiplicativo de un número?', 'Es otro número que al multiplicarse por el primero da como resultado 1.']
    ],
    questions: [
      {id:'51a',level:1,type:'choice',subtopic:'Base, exponente y potencia',prompt:'En la expresión 2⁵, ¿cuál es la base?',options:['2','5','10','32'],answer:'2',explanation:'La base es el número que se multiplica por sí mismo; en 2⁵ es 2.'},
      {id:'51b',level:1,type:'tf',subtopic:'Base, exponente y potencia',prompt:'En 3⁴, el exponente indica que la base 3 se utiliza como factor cuatro veces.',answer:true,explanation:'El exponente señala cuántas veces se repite la base como factor.'},
      {id:'51c',level:2,type:'choice',subtopic:'Representación de una multiplicación repetida',prompt:'¿Qué resultado corresponde a 3³?',options:['9','18','27','81'],answer:'27',explanation:'3³ significa 3 × 3 × 3, cuyo resultado es 27.'},
      {id:'51d',level:2,type:'tf',subtopic:'Base, exponente y potencia',prompt:'En (−3)², la base es −3 y la potencia es −9.',answer:false,explanation:'El documento muestra (−3)² = (−3)(−3) = 9.'},
      {id:'51e',level:3,type:'match',subtopic:'Base, exponente y potencia',prompt:'Relaciona cada componente con su significado.',pairs:[{left:'Base',right:'Número que se repite como factor'},{left:'Exponente',right:'Cantidad de veces que se repite la base'},{left:'Potencia',right:'Resultado de la potenciación'}],explanation:'La base es el factor repetido, el exponente cuenta sus repeticiones y la potencia es el resultado.'},
      {id:'51f',level:3,type:'choice',subtopic:'Representación de una multiplicación repetida',prompt:'¿Cuál es el desarrollo y resultado correcto de (−3)²?',options:['(−3) + (−3) = −6','(−3) × (−3) = 9','3 × 2 = 6','−3 × 2 = −6'],answer:'(−3) × (−3) = 9',explanation:'La base completa es −3 y se multiplica por sí misma dos veces, como aparece en la tabla de ejemplos del documento.'},
      {id:'51g',level:4,type:'choice',subtopic:'Representación de una multiplicación repetida',prompt:'¿Qué valor tiene (2/3)³?',options:['6/9','4/9','8/27','27/8'],answer:'8/27',explanation:'La base 2/3 se multiplica tres veces: (2×2×2)/(3×3×3) = 8/27.'},
      {id:'51h',level:4,type:'tf',subtopic:'Base, exponente y potencia',prompt:'El exponente se escribe en tamaño normal a la izquierda de la base.',answer:false,explanation:'El exponente se escribe como superíndice, arriba y a la derecha de la base.'},
      {id:'51i',level:5,type:'choice',subtopic:'Representación de una multiplicación repetida',prompt:'Una expresión contiene (−4)² y 3³. ¿Qué par de resultados corresponde, en ese orden?',options:['−16 y 9','16 y 27','−8 y 27','16 y 9'],answer:'16 y 27',explanation:'(−4)² = 16 y 3³ = 27. Se identifica la base completa y se multiplica el número por sí mismo según el exponente.'},
      {id:'51j',level:5,type:'fill',subtopic:'Representación de una multiplicación repetida',prompt:'Escribe el resultado de 5².',accepted:['25'],displayAnswer:'25',explanation:'5² significa 5 × 5, por lo tanto el resultado es 25.'},
      {id:'51k',level:4,type:'choice',subtopic:'Exponentes negativos e inverso multiplicativo',prompt:'¿Cuál es la interpretación correcta de 2⁻²?',options:['−4','−1/4','1/4','4'],answer:'1/4',explanation:'Un exponente negativo indica invertir la base: 2⁻² = 1/2² = 1/4.'},
      {id:'51l',level:5,type:'tf',subtopic:'Exponentes negativos e inverso multiplicativo',prompt:'Un exponente negativo significa que el resultado siempre será un número negativo.',answer:false,explanation:'El documento recalca que el exponente negativo no hace negativo al resultado; indica invertir la base.'}
    ]
  },
  {
    id: '5-2', group: 'Potencias y raíces', code: '5.2', title: 'Operaciones con exponentes (reglas)',
    subtitle: 'Leyes de los exponentes para simplificar potencias.', pages: 'PDF: páginas 56–60 y 69–70',
    subtopics: ['Exponente cero y uno', 'Producto y división de potencias de igual base', 'Potencia de una potencia, producto y fracción', 'Ley de la uniformidad'],
    sections: [
      { title: 'Exponentes cero y uno', text: 'Todo número distinto de cero elevado a 0 es igual a 1. Todo número elevado a 1 es igual a sí mismo.', bullets: ['a⁰ = 1, cuando a ≠ 0.', 'a¹ = a.', 'Ejemplos: 2⁰ = 1 y 15¹ = 15.'] },
      { title: 'Producto y división con la misma base', text: 'Al multiplicar potencias de igual base se conserva la base y se suman los exponentes. Al dividir potencias de igual base se conserva la base y se restan los exponentes.', bullets: ['aᵐ · aⁿ = aᵐ⁺ⁿ.', 'aᵐ ÷ aⁿ = aᵐ⁻ⁿ, con base distinta de cero.', 'Ejemplos: 2³ · 2² = 2⁵; 5⁶ ÷ 5² = 5⁴.'] },
      { title: 'Otras leyes', text: 'Una potencia de una potencia conserva la base y multiplica los exponentes. La potencia de un producto o de una fracción se distribuye a cada factor, elevando numerador y denominador cuando corresponde.', bullets: ['(aᵐ)ⁿ = aᵐ·ⁿ.', '(a·b)ⁿ = aⁿ·bⁿ.', '(a/b)ⁿ = aⁿ/bⁿ.', 'Ley de uniformidad: si ambos miembros de una igualdad se elevan a la misma potencia, se obtiene otra igualdad.'] }
    ],
    callout: 'Antes de aplicar una ley, revisa si las bases son iguales y qué operación aparece entre las potencias.',
    flashcards: [
      ['¿Cuánto vale a⁰?', 'Vale 1 cuando a es diferente de cero.'],
      ['¿Qué se hace al multiplicar potencias de igual base?', 'Se conserva la base y se suman los exponentes.'],
      ['¿Qué se hace al dividir potencias de igual base?', 'Se conserva la base y se restan los exponentes.'],
      ['¿Cómo se resuelve una potencia de potencia?', 'Se conserva la base y se multiplican los exponentes.']
    ],
    questions: [
      {id:'52a',level:1,type:'choice',subtopic:'Exponente cero y uno',prompt:'¿Cuánto vale 7⁰, según la regla del exponente cero?',options:['0','1','7','49'],answer:'1',explanation:'Todo número distinto de cero elevado a cero es igual a 1.'},
      {id:'52b',level:1,type:'tf',subtopic:'Exponente cero y uno',prompt:'Todo número elevado a 1 es igual a sí mismo.',answer:true,explanation:'La regla indica que a¹ = a.'},
      {id:'52c',level:2,type:'choice',subtopic:'Producto y división de potencias de igual base',prompt:'Simplifica 2³ × 2⁵ como una única potencia.',options:['2¹⁵','2⁸','4⁸','2²'],answer:'2⁸',explanation:'Al multiplicar potencias de igual base, se suman los exponentes: 3 + 5 = 8.'},
      {id:'52d',level:2,type:'choice',subtopic:'Producto y división de potencias de igual base',prompt:'¿Cuál es la forma simplificada de 3⁶ ÷ 3²?',options:['3⁸','3³','3⁴','3¹²'],answer:'3⁴',explanation:'Al dividir potencias de igual base, se restan los exponentes: 6 − 2 = 4.'},
      {id:'52e',level:3,type:'match',subtopic:'Producto y división de potencias de igual base',prompt:'Relaciona la operación con la regla correspondiente.',pairs:[{left:'aᵐ · aⁿ',right:'Sumar exponentes'},{left:'aᵐ ÷ aⁿ',right:'Restar exponentes'},{left:'(aᵐ)ⁿ',right:'Multiplicar exponentes'}],explanation:'El documento distingue las reglas según se trate de producto, división o potencia de otra potencia.'},
      {id:'52f',level:3,type:'choice',subtopic:'Potencia de una potencia, producto y fracción',prompt:'¿Cuál es el resultado de (2 × 3)² al aplicar la potencia de un producto?',options:['2² + 3² = 13','2² × 3² = 36','2 × 3² = 18','(2 + 3)² = 25'],answer:'2² × 3² = 36',explanation:'La potencia de un producto es el producto de las potencias: 2² × 3² = 4 × 9 = 36.'},
      {id:'52g',level:4,type:'tf',subtopic:'Potencia de una potencia, producto y fracción',prompt:'La expresión (aᵐ)ⁿ se simplifica como aᵐ⁺ⁿ.',answer:false,explanation:'En una potencia de otra potencia se multiplican los exponentes: (aᵐ)ⁿ = aᵐ·ⁿ.'},
      {id:'52h',level:4,type:'choice',subtopic:'Potencia de una potencia, producto y fracción',prompt:'Simplifica (3²)³.',options:['3⁵','3⁶','3⁹','6³'],answer:'3⁶',explanation:'Se conserva la base 3 y se multiplican los exponentes: 2 × 3 = 6.'},
      {id:'52i',level:5,type:'choice',subtopic:'Combinación de leyes de exponentes',prompt:'Resuelve (2³ × 2²) ÷ 2⁴ como una única potencia y calcula su valor.',options:['2⁹ = 512','2¹ = 2','2⁵ = 32','2⁴ = 16'],answer:'2¹ = 2',explanation:'Primero se suman los exponentes del producto (3 + 2 = 5); después se resta el exponente del divisor (5 − 4 = 1).'},
      {id:'52j',level:5,type:'choice',subtopic:'Potencia de una potencia, producto y fracción',prompt:'¿Cuál es el resultado de (1/2)³?',options:['1/6','1/8','2/3','3/8'],answer:'1/8',explanation:'Se eleva el numerador y el denominador: 1³/2³ = 1/8.'}
    ]
  },
  {
    id: '5-3', group: 'Potencias y raíces', code: '5.3', title: 'Definición de raíz y sus partes',
    subtitle: 'Radical, índice, radicando y resultado de una raíz.', pages: 'PDF: páginas 61–64',
    subtopics: ['Qué representa la raíz', 'Partes de una expresión radical', 'Raíces con índices distintos de dos'],
    sections: [
      { title: '¿Qué representa una raíz cuadrada?', text: 'Para encontrar una raíz cuadrada se busca un número que, al multiplicarse dos veces por sí mismo, produzca la cantidad subradical. Por ejemplo, √16 = 4 porque 4 × 4 = 16.', bullets: ['El resultado de la raíz cuadrada principal es no negativo.', 'Ejemplo: √49 = 7 porque 7 × 7 = 49.'] },
      { title: 'Partes de una expresión radical', text: 'En √81 = 9, el símbolo √ se llama radical; 81 es el radicando; el índice de la raíz cuadrada es 2, aunque normalmente no se escribe; y 9 es la raíz o resultado.', bullets: ['Radical: símbolo que indica la operación de radicación.', 'Índice: indica qué tipo de raíz se busca.', 'Radicando: número al que se le calcula la raíz.', 'Raíz: resultado principal de la operación.'] },
      { title: 'Otros índices', text: 'La misma idea se extiende a raíces de otros índices. Si bⁿ = a, entonces b es una raíz n-ésima de a y n es el índice del radical.', bullets: ['∛27 = 3 porque 3³ = 27.', '⁴√81 = 3 porque 3⁴ = 81.', 'En la raíz cuadrada, el índice 2 suele omitirse.'] }
    ],
    callout: 'En una expresión radical, identifica primero el símbolo, el número que está dentro de él y el resultado.',
    flashcards: [
      ['¿Qué es el radicando?', 'Es el número al que se le calcula la raíz.'],
      ['¿Qué es el radical?', 'Es el símbolo que indica la operación de radicación.'],
      ['¿Cuál es el índice de una raíz cuadrada?', 'Es 2, aunque normalmente no se escribe.'],
      ['¿Qué indica el índice?', 'Qué tipo de raíz se busca.']
    ],
    questions: [
      {id:'53a',level:1,type:'choice',subtopic:'Partes de una expresión radical',prompt:'¿Cómo se llama el símbolo √?',options:['Base','Radical','Radicando','Exponente'],answer:'Radical',explanation:'El radical es el símbolo que indica la operación de radicación.'},
      {id:'53b',level:1,type:'choice',subtopic:'Partes de una expresión radical',prompt:'En √81 = 9, ¿qué número es el radicando?',options:['√','2','81','9'],answer:'81',explanation:'El radicando es el número al que se le calcula la raíz.'},
      {id:'53c',level:2,type:'tf',subtopic:'Partes de una expresión radical',prompt:'En una raíz cuadrada, el índice es 2 aunque normalmente no se escriba.',answer:true,explanation:'El documento señala que el índice de una raíz cuadrada es 2 y suele omitirse.'},
      {id:'53d',level:2,type:'choice',subtopic:'Raíces con índices distintos de dos',prompt:'¿Cuál es el resultado de ∛27?',options:['2','3','6','9'],answer:'3',explanation:'3³ = 27, por eso ∛27 = 3.'},
      {id:'53e',level:3,type:'match',subtopic:'Partes de una expresión radical',prompt:'Relaciona cada elemento de √81 = 9 con su función.',pairs:[{left:'√',right:'Radical'},{left:'2',right:'Índice implícito'},{left:'81',right:'Radicando'},{left:'9',right:'Raíz'}],explanation:'El documento identifica esas cuatro partes para la expresión √81 = 9.'},
      {id:'53f',level:3,type:'choice',subtopic:'Raíces con índices distintos de dos',prompt:'¿Qué valor corresponde a ⁴√81?',options:['2','3','4','9'],answer:'3',explanation:'El documento indica ⁴√81 = 3 porque 3⁴ = 81.'},
      {id:'53g',level:4,type:'order',subtopic:'Qué representa la raíz',prompt:'Ordena los pasos descritos para encontrar una raíz cuadrada exacta.',items:['Comprueba elevando la raíz al cuadrado.','Observa el radicando e identifica si es cuadrado perfecto.','Busca el número no negativo que produce ese radicando al cuadrado.'],correctOrder:['Observa el radicando e identifica si es cuadrado perfecto.','Busca el número no negativo que produce ese radicando al cuadrado.','Comprueba elevando la raíz al cuadrado.'],explanation:'El procedimiento del documento primero identifica el cuadrado perfecto, después encuentra la raíz y finalmente comprueba.'},
      {id:'53h',level:4,type:'choice',subtopic:'Raíces con índices distintos de dos',prompt:'Si bⁿ = a, ¿qué representa n en el radical correspondiente?',options:['El radicando','La raíz','El índice','El radical'],answer:'El índice',explanation:'El documento señala que n recibe el nombre de índice del radical.'},
      {id:'53i',level:5,type:'choice',subtopic:'Partes de una expresión radical',prompt:'En √225 = 15, ¿cuál es la descripción completa correcta?',options:['225 es la raíz y 15 el radicando','√ es el índice y 225 el radical','√ es el radical, 225 el radicando, 2 el índice y 15 la raíz','15 es el índice y 2 la raíz'],answer:'√ es el radical, 225 el radicando, 2 el índice y 15 la raíz',explanation:'Se identifican las cuatro partes con el mismo criterio utilizado en √81 = 9.'},
      {id:'53j',level:5,type:'fill',subtopic:'Raíces con índices distintos de dos',prompt:'Completa: ∛27 = ___ porque 3³ = 27.',accepted:['3'],displayAnswer:'3',explanation:'El número 3 elevado al cubo produce 27.'}
    ]
  },
  {
    id: '5-4', group: 'Potencias y raíces', code: '5.4', title: 'La raíz cuadrada como inverso de potencias',
    subtitle: 'Cancelación entre potencias y raíces, cuadrados perfectos y aplicación geométrica.', pages: 'PDF: páginas 45–54',
    subtopics: ['Relación inversa entre potencia y raíz', 'Cuadrados perfectos y raíces exactas', 'Procedimiento y aplicación geométrica'],
    sections: [
      { title: 'Una relación inversa', text: 'Elevar al cuadrado y obtener la raíz cuadrada principal permiten recorrer la relación en sentidos contrarios. Para números no negativos, ambas operaciones se cancelan.', bullets: ['(√a)² = a, para a ≥ 0.', '√(a²) = a, para a ≥ 0.', 'Ejemplo: 8² = 64 y √64 = 8.'] },
      { title: 'Cuadrados perfectos', text: 'Los cuadrados perfectos se obtienen al elevar un número entero al cuadrado. Reconocerlos facilita encontrar raíces cuadradas exactas.', bullets: ['1²=1, 2²=4, 3²=9, 4²=16, 5²=25.', '10²=100, 11²=121, 12²=144, 13²=169, 14²=196 y 15²=225.', 'Ejemplo: √144 = 12 porque 12² = 144.'] },
      { title: 'Cómo encontrar una raíz exacta', text: 'Observa el radicando, identifica si es un cuadrado perfecto, busca el número no negativo que al elevarse al cuadrado lo produce y comprueba el resultado.', bullets: ['√36 = 6.', '√169 = 13.', '√225 = 15.'] },
      { title: 'Aplicación geométrica', text: 'Si se conoce el área de un cuadrado y se desea obtener la longitud de un lado, se utiliza la raíz cuadrada. Si el área es 196 m², entonces L² = 196 y L = √196 = 14 m.', bullets: ['La raíz permite recuperar una medida lineal a partir de un área expresada al cuadrado.', 'La ilustración del PDF muestra el paso del área 196 m² al lado de 14 m.'] }
    ],
    callout: 'Comprueba una raíz elevando el resultado al cuadrado. Si recuperas el radicando, la operación está verificada.',
    flashcards: [
      ['¿Qué relación existe entre elevar al cuadrado y sacar raíz cuadrada?', 'Son operaciones inversas para números no negativos.'],
      ['¿Qué es un cuadrado perfecto?', 'Un número que se obtiene al elevar un número entero al cuadrado.'],
      ['¿Cómo se comprueba √144 = 12?', 'Calculando 12² = 144.'],
      ['¿Cómo se obtiene el lado de un cuadrado si se conoce el área?', 'Se calcula la raíz cuadrada del área.']
    ],
    questions: [
      {id:'54a',level:1,type:'choice',subtopic:'Cuadrados perfectos y raíces exactas',prompt:'¿Cuál es el resultado de √64?',options:['6','7','8','9'],answer:'8',explanation:'8 × 8 = 64, por lo tanto √64 = 8.'},
      {id:'54b',level:1,type:'tf',subtopic:'Relación inversa entre potencia y raíz',prompt:'Elevar al cuadrado y extraer la raíz cuadrada son operaciones inversas para números no negativos.',answer:true,explanation:'El documento presenta ambas operaciones como inversas cuando se trabaja con números positivos o con cero.'},
      {id:'54c',level:2,type:'choice',subtopic:'Cuadrados perfectos y raíces exactas',prompt:'¿Cuánto vale √144?',options:['10','11','12','14'],answer:'12',explanation:'12 × 12 = 144, así que √144 = 12.'},
      {id:'54d',level:2,type:'choice',subtopic:'Cuadrados perfectos y raíces exactas',prompt:'¿Cuál de estos números es el cuadrado de 11?',options:['100','111','121','144'],answer:'121',explanation:'La tabla del documento indica 11² = 121.'},
      {id:'54e',level:3,type:'match',subtopic:'Relación inversa entre potencia y raíz',prompt:'Relaciona cada potencia con su operación inversa.',pairs:[{left:'7² = 49',right:'√49 = 7'},{left:'5² = 25',right:'√25 = 5'},{left:'3³ = 27',right:'∛27 = 3'}],explanation:'Cada raíz indicada permite regresar al número que se elevó a la potencia correspondiente.'},
      {id:'54f',level:3,type:'choice',subtopic:'Aplicación geométrica',prompt:'El área de un jardín cuadrado es 196 m². ¿Cuánto mide cada lado?',options:['12 m','13 m','14 m','16 m'],answer:'14 m',explanation:'L² = 196, de modo que L = √196 = 14 m.'},
      {id:'54g',level:4,type:'order',subtopic:'Procedimiento y aplicación geométrica',prompt:'Ordena el procedimiento para obtener una raíz cuadrada exacta.',items:['Comprobar elevando la raíz obtenida al cuadrado.','Identificar si el radicando es un cuadrado perfecto.','Buscar el número no negativo cuyo cuadrado produce el radicando.'],correctOrder:['Identificar si el radicando es un cuadrado perfecto.','Buscar el número no negativo cuyo cuadrado produce el radicando.','Comprobar elevando la raíz obtenida al cuadrado.'],explanation:'El documento presenta esos tres pasos en ese orden.'},
      {id:'54h',level:4,type:'choice',subtopic:'Relación inversa entre potencia y raíz',prompt:'¿Cuál igualdad muestra correctamente la cancelación para a ≥ 0?',options:['√(a²) = 2a','(√a)² = a','√a = a²','(a²)² = a'],answer:'(√a)² = a',explanation:'La relación que aparece en el documento es (√a)² = a para a ≥ 0; también presenta √(a²) = a.'},
      {id:'54i',level:5,type:'choice',subtopic:'Aplicación geométrica',prompt:'Se conoce que el área de una superficie cuadrada es 256 cm². ¿Qué longitud tiene cada lado?',options:['8 cm','12 cm','16 cm','32 cm'],answer:'16 cm',explanation:'La raíz cuadrada de 256 es 16 porque 16² = 256.'},
      {id:'54j',level:5,type:'tf',subtopic:'Relación inversa entre potencia y raíz',prompt:'La raíz cuadrada principal devuelve un valor no negativo.',answer:true,explanation:'El documento define la raíz cuadrada principal como la raíz no negativa.'}
    ]
  },
  {
    id: '6-1', group: 'Medición', code: '6.1', title: 'Concepto de medición',
    subtitle: 'Medir una magnitud mediante una unidad de referencia.', pages: 'PDF: páginas 31–33',
    subtopics: ['Qué significa medir', 'Qué es la medición', 'Referencia y unidad de medida'],
    sections: [
      { title: 'Medir', text: 'Medir consiste en determinar una magnitud mediante la comparación con una referencia previamente establecida. En una longitud, se identifica la distancia entre dos puntos y se expresa con un valor numérico acompañado de una unidad.', bullets: ['Una medida combina un valor numérico y una unidad.', 'La referencia debe ser adecuada a la magnitud que se desea medir.'] },
      { title: 'Medición', text: 'La medición es el proceso por el cual una cantidad desconocida se compara con una cantidad conocida de la misma magnitud que funciona como unidad de referencia.', bullets: ['Primero se identifica qué se desea medir.', 'Se utiliza una unidad adecuada, perteneciente al Sistema Internacional o a otro sistema de medición.'] },
      { title: 'Apoyo visual del documento', text: 'La ilustración de la página 33 relaciona una ruta con unidades de longitud ordenadas desde el kilómetro hasta el milímetro.', bullets: ['km → hm → dam → m → dm → cm → mm.', 'La escala visual refuerza que las unidades deben elegirse de acuerdo con lo que se mide.'] }
    ],
    callout: 'La cantidad que se desconoce se compara con otra cantidad conocida de la misma magnitud.',
    flashcards: [
      ['¿Qué significa medir?', 'Determinar una magnitud comparándola con una referencia establecida.'],
      ['¿Qué es la medición?', 'El proceso de comparar una cantidad desconocida con una conocida de la misma magnitud.'],
      ['¿Qué debe acompañar a un valor de longitud?', 'Una unidad de medida.'],
      ['¿Qué se identifica antes de medir?', 'Qué se desea medir y qué unidad adecuada se va a utilizar.']
    ],
    questions: [
      {id:'61a',level:1,type:'choice',subtopic:'Qué significa medir',prompt:'Según el documento, ¿qué significa medir?',options:['Comparar una magnitud con una referencia previamente establecida','Multiplicar dos cantidades','Convertir todas las unidades a litros','Expresar una cantidad sin unidad'],answer:'Comparar una magnitud con una referencia previamente establecida',explanation:'El texto define medir como determinar una magnitud mediante la comparación con una referencia previamente establecida.'},
      {id:'61b',level:1,type:'tf',subtopic:'Qué es la medición',prompt:'La medición compara una cantidad desconocida con una cantidad conocida de la misma magnitud.',answer:true,explanation:'Esa es la definición de medición que presenta el material.'},
      {id:'61c',level:2,type:'match',subtopic:'Referencia y unidad de medida',prompt:'Relaciona cada término con su descripción.',pairs:[{left:'Medir',right:'Determinar una magnitud comparándola con una referencia'},{left:'Medición',right:'Proceso de comparar una cantidad desconocida con una conocida'},{left:'Unidad de referencia',right:'Cantidad conocida de la misma magnitud'}],explanation:'El documento distingue la acción de medir, el proceso de medición y la unidad de referencia.'},
      {id:'61d',level:2,type:'choice',subtopic:'Referencia y unidad de medida',prompt:'Al medir una longitud, ¿qué debe acompañar al valor numérico?',options:['Una unidad de medida','Una razón','Un exponente','Un radical'],answer:'Una unidad de medida',explanation:'El documento señala que una longitud se expresa mediante un valor numérico acompañado de una unidad.'},
      {id:'61e',level:3,type:'choice',subtopic:'Referencia y unidad de medida',prompt:'Para medir una cantidad desconocida, ¿qué referencia debe utilizarse?',options:['Una cantidad conocida de la misma magnitud','Cualquier cantidad sin importar la magnitud','Una potencia de base 10 necesariamente','Un número opuesto'],answer:'Una cantidad conocida de la misma magnitud',explanation:'La unidad de referencia debe corresponder a la misma magnitud que se mide.'},
      {id:'61f',level:3,type:'tf',subtopic:'Qué es la medición',prompt:'El texto indica que una unidad adecuada puede pertenecer al Sistema Internacional o a otro sistema de medición.',answer:true,explanation:'La definición permite unidades del SI o de otro sistema establecido.'},
      {id:'61g',level:4,type:'order',subtopic:'Qué es la medición',prompt:'Organiza una secuencia coherente con el proceso de medición descrito.',items:['Comparar la cantidad desconocida con una referencia conocida de la misma magnitud.','Identificar qué se desea medir.','Utilizar una unidad de referencia adecuada.'],correctOrder:['Identificar qué se desea medir.','Utilizar una unidad de referencia adecuada.','Comparar la cantidad desconocida con una referencia conocida de la misma magnitud.'],explanation:'El material indica identificar qué se desea medir y utilizar una unidad adecuada para comparar la cantidad desconocida con una conocida.'},
      {id:'61h',level:4,type:'choice',subtopic:'Qué significa medir',prompt:'¿Cuál enunciado distingue mejor una medida de la definición del proceso de medición?',options:['La medida es solo una cifra; la medición no requiere referencia','La medida expresa un valor numérico con unidad; la medición es el proceso de comparación','La medición es una unidad anglosajona','Ambos términos describen una potencia'],answer:'La medida expresa un valor numérico con unidad; la medición es el proceso de comparación',explanation:'El documento explica la expresión de una longitud con valor y unidad, y define la medición como proceso de comparación.'},
      {id:'61i',level:5,type:'choice',subtopic:'Referencia y unidad de medida',prompt:'Se quiere determinar la longitud de una mesa. ¿Qué procedimiento se ajusta al concepto de medición del documento?',options:['Comparar su longitud con una referencia conocida de longitud y expresarla con una unidad','Compararla con una cantidad conocida de masa','Elevar su longitud al cuadrado sin unidad','Elegir una cifra sin referencia'],answer:'Comparar su longitud con una referencia conocida de longitud y expresarla con una unidad',explanation:'La referencia debe ser una cantidad conocida de la misma magnitud: en este caso, longitud.'},
      {id:'61j',level:5,type:'fill',subtopic:'Qué es la medición',prompt:'La medición compara una cantidad desconocida con una cantidad conocida de la misma ________.',accepted:['magnitud'],displayAnswer:'magnitud',explanation:'El documento utiliza la expresión “misma magnitud” para definir la comparación.'}
    ]
  },
  {
    id: '6-2', group: 'Medición', code: '6.2', title: 'Unidades de medida y sistema internacional',
    subtitle: 'Sistema Internacional, sistema anglosajón y equivalencias de longitud, volumen y masa.', pages: 'PDF: páginas 32–42',
    subtopics: ['Sistema Internacional de Unidades', 'Longitud y equivalencias', 'Volumen y equivalencias', 'Masa y equivalencias'],
    sections: [
      { title: 'Sistema Internacional (SI)', text: 'El Sistema Internacional de Unidades se instauró en 1960 durante la XI Conferencia General de Pesos y Medidas. El material indica que fue actualizado en 2019 y que es un estándar mundial utilizado en ciencia, industria y comercio.', bullets: ['Se basa en un sistema métrico decimal.', 'Incluye siete unidades fundamentales: metro, kilogramo, segundo, amperio, kelvin, mol y candela.', 'La ilustración de la página 34 muestra masa–kilogramo (kg), longitud–metro (m), superficie–metro cuadrado (m²) y volumen–litro (L).'] },
      { title: 'Longitud', text: 'El documento presenta equivalencias de unidades tradicionales con unidades del SI.', bullets: ['1 in = 2.54 cm.', '1 ft = 30.48 cm.', '1 yd = 91.44 cm.', '1 mi = 1.6 km.', '1 legua = 4.82 km.', 'La escala métrica ilustrada va de km, hm, dam, m, dm, cm a mm.'] },
      { title: 'Volumen', text: 'El volumen expresa la cantidad de espacio tridimensional que ocupa un cuerpo. Su unidad derivada en el SI es el metro cúbico (m³); también se utiliza el litro.', bullets: ['1 L = 1 dm³ y 1 mL = 1 cm³.', 'Un cubo de 10 cm por lado tiene 1,000 cm³ = 1 dm³ = 1 L.', '1 fl oz = 29.57 mL; 1 pt = 473.18 mL.', '1 gal = 3.785 L; 1 bbl = 158.99 L.'] },
      { title: 'Masa', text: 'La masa expresa la cantidad de materia asociada a un cuerpo. Su unidad base en el SI es el kilogramo.', bullets: ['1 kg = 1,000 g; 1 g = 1,000 mg; 1 t = 1,000 kg.', '1 oz = 28.35 g; 1 lb = 453.59 g.', '1 short ton = 907.18 kg.', 'La página 36 ilustra la relación mg → g → kg → t.'] },
      { title: 'Otros sistemas', text: 'El documento señala que no todos los países adoptaron el SI; algunos utilizan unidades tradicionales del Sistema Anglosajón. Para convertir es necesario identificar qué sistema se está utilizando.', bullets: ['Longitud, volumen y masa pueden expresarse con unidades distintas según el sistema.', 'Las equivalencias del documento permiten relacionar esas unidades con el SI.'] }
    ],
    callout: 'Antes de convertir, identifica la magnitud y el sistema de unidades; después aplica la equivalencia que corresponde.',
    flashcards: [
      ['¿En qué año se instauró el SI?', 'En 1960, durante la XI Conferencia General de Pesos y Medidas.'],
      ['¿Cuántas unidades fundamentales menciona el SI?', 'Siete: metro, kilogramo, segundo, amperio, kelvin, mol y candela.'],
      ['¿Qué equivalencia presenta el documento para un litro?', '1 L = 1 dm³; también 1 mL = 1 cm³.'],
      ['¿Cuál es la unidad base de masa en el SI?', 'El kilogramo (kg).'],
      ['¿Cuántos gramos hay en un kilogramo?', '1,000 gramos.']
    ],
    questions: [
      {id:'62a',level:1,type:'choice',subtopic:'Sistema Internacional de Unidades',prompt:'¿Cuántas unidades fundamentales tiene el Sistema Internacional según el documento?',options:['5','6','7','10'],answer:'7',explanation:'El documento enumera siete unidades fundamentales del SI.'},
      {id:'62b',level:1,type:'tf',subtopic:'Sistema Internacional de Unidades',prompt:'El Sistema Internacional se instauró en 1960 y el material indica que fue actualizado en 2019.',answer:true,explanation:'Ambos datos aparecen en la explicación del SI.'},
      {id:'62c',level:2,type:'match',subtopic:'Sistema Internacional de Unidades',prompt:'Relaciona cada magnitud con la unidad que aparece en la ilustración del documento.',pairs:[{left:'Masa',right:'kilogramo (kg)'},{left:'Longitud',right:'metro (m)'},{left:'Superficie',right:'metro cuadrado (m²)'},{left:'Volumen',right:'litro (L)'}],explanation:'La ilustración de la página 34 presenta esas cuatro relaciones.'},
      {id:'62d',level:2,type:'choice',subtopic:'Masa y equivalencias',prompt:'¿A cuántos gramos equivalen 2 kg?',options:['20 g','200 g','2,000 g','20,000 g'],answer:'2,000 g',explanation:'El documento establece 1 kg = 1,000 g; por tanto, 2 kg = 2,000 g.'},
      {id:'62e',level:3,type:'choice',subtopic:'Volumen y equivalencias',prompt:'¿Qué igualdad presenta el documento para relacionar litros y volumen?',options:['1 L = 1 cm³','1 L = 1 dm³','1 L = 1 m³','1 L = 1 mm³'],answer:'1 L = 1 dm³',explanation:'El material indica que un litro equivale exactamente a un decímetro cúbico.'},
      {id:'62f',level:3,type:'match',subtopic:'Longitud y equivalencias',prompt:'Relaciona cada unidad con su equivalencia del documento.',pairs:[{left:'1 pulgada (in)',right:'2.54 cm'},{left:'1 pie (ft)',right:'30.48 cm'},{left:'1 yarda (yd)',right:'91.44 cm'},{left:'1 milla (mi)',right:'1.6 km'}],explanation:'Las cuatro equivalencias se enumeran en el apartado de longitud.'},
      {id:'62g',level:4,type:'choice',subtopic:'Masa y equivalencias',prompt:'Según la tabla del documento, ¿a cuántos gramos equivale aproximadamente 1 libra?',options:['28.35 g','100 g','453.59 g','907.18 g'],answer:'453.59 g',explanation:'La tabla indica 1 lb = 453.59 g.'},
      {id:'62h',level:4,type:'tf',subtopic:'Volumen y equivalencias',prompt:'El documento establece que 1 mL = 1 cm³.',answer:true,explanation:'Esa equivalencia aparece en la sección de volumen.'},
      {id:'62i',level:5,type:'choice',subtopic:'Volumen y equivalencias',prompt:'Un cubo mide 10 cm de largo, 10 cm de ancho y 10 cm de alto. ¿Qué equivalencia muestra el material para su volumen?',options:['100 cm³ = 1 mL','1,000 cm³ = 1 dm³ = 1 L','10 cm³ = 10 L','1 cm³ = 1 dm³'],answer:'1,000 cm³ = 1 dm³ = 1 L',explanation:'La ilustración y el texto de la página 35 relacionan ese cubo con 1,000 cm³, 1 dm³ y 1 litro.'},
      {id:'62j',level:5,type:'choice',subtopic:'Sistema Internacional de Unidades',prompt:'¿Cuál de estas unidades pertenece a la lista de siete unidades fundamentales del SI que presenta el documento?',options:['Pulgada','Galón','Candela','Libra'],answer:'Candela',explanation:'La candela aparece en la lista del SI junto con metro, kilogramo, segundo, amperio, kelvin y mol.'}
    ]
  },
  {
    id: '6-3', group: 'Medición', code: '6.3', title: 'Magnitudes y notación científica',
    subtitle: 'Expresar números grandes o pequeños como una potencia de base 10.', pages: 'PDF: páginas 14–16 y actividades 24–25',
    subtopics: ['Forma de la notación científica', 'Exponente positivo y negativo', 'Conversión entre forma decimal y científica'],
    sections: [
      { title: '¿Qué es la notación científica?', text: 'Expresa números muy grandes o pequeños como el producto de un número entre 1 y 10 y una potencia de base 10.', bullets: ['La parte numérica debe ser mayor o igual que 1 y menor que 10.', 'La potencia de 10 indica cuántos lugares se desplaza la coma decimal.'] },
      { title: 'Exponentes positivos y negativos', text: 'El documento explica que los exponentes positivos se utilizan para números grandes y los negativos para números menores que 1.', bullets: ['5000 = 5 × 10³.', '256,3 = 2,563 × 10².', '0,00438 = 4,38 × 10⁻³.'] },
      { title: 'Movimiento de la coma decimal', text: 'Para expresar un número en notación científica, la coma se desplaza hasta obtener una parte numérica entre 1 y 10. La potencia de 10 registra cuántos lugares se movió.', bullets: ['En los ejemplos del documento, al pasar 5000 a 5 la coma se desplaza 3 lugares hacia la izquierda.', 'En 0,00438 → 4,38 se desplaza 3 lugares hacia la derecha y se usa exponente −3.', 'Al convertir 4,2 × 10⁵ a forma decimal, se obtiene 420000.'] }
    ],
    callout: 'Comprueba que la parte numérica esté entre 1 y 10; si queda por debajo de 1 o es igual o mayor que 10, no está en la forma indicada.',
    flashcards: [
      ['¿Cuál es la forma general de la notación científica?', 'Un número entre 1 y 10 multiplicado por una potencia de base 10.'],
      ['¿Qué indican los exponentes positivos?', 'En el documento, se utilizan para expresar números grandes.'],
      ['¿Qué indican los exponentes negativos?', 'En el documento, se utilizan para expresar números menores que 1.'],
      ['¿Cómo se expresa 5000?', '5 × 10³.'],
      ['¿Cómo se expresa 0,00438?', '4,38 × 10⁻³.']
    ],
    questions: [
      {id:'63a',level:1,type:'choice',subtopic:'Forma de la notación científica',prompt:'¿Qué caracteriza a la notación científica según el documento?',options:['Un número entre 1 y 10 multiplicado por una potencia de base 10','Un número negativo multiplicado por 100','Una fracción sin potencia','Un número entre 10 y 100 multiplicado por 2'],answer:'Un número entre 1 y 10 multiplicado por una potencia de base 10',explanation:'Esa es la forma que define el documento.'},
      {id:'63b',level:1,type:'tf',subtopic:'Exponente positivo y negativo',prompt:'El material relaciona exponentes negativos con números menores que 1.',answer:true,explanation:'El texto explica que los exponentes negativos se utilizan para números menores que 1.'},
      {id:'63c',level:2,type:'fill',subtopic:'Conversión entre forma decimal y científica',prompt:'Completa la notación científica de 5000: 5 × 10^___',accepted:['3'],displayAnswer:'3',explanation:'5000 se expresa como 5 × 10³, porque la coma se desplaza tres lugares.'},
      {id:'63d',level:2,type:'choice',subtopic:'Conversión entre forma decimal y científica',prompt:'¿Cómo se expresa 0,00438 en notación científica?',options:['4,38 × 10⁻³','4,38 × 10³','0,438 × 10⁻²','43,8 × 10⁻³'],answer:'4,38 × 10⁻³',explanation:'La forma presentada en el documento es 4,38 × 10⁻³.'},
      {id:'63e',level:3,type:'choice',subtopic:'Conversión entre forma decimal y científica',prompt:'¿Cuál es la forma decimal de 2,56 × 10²?',options:['0,0256','25,6','256','2560'],answer:'256',explanation:'El exponente 2 indica desplazar la coma dos lugares a la derecha.'},
      {id:'63f',level:3,type:'tf',subtopic:'Forma de la notación científica',prompt:'0,62 × 10⁻⁶ cumple la forma indicada para la parte numérica porque 0,62 está entre 1 y 10.',answer:false,explanation:'La parte numérica debe ser mayor o igual que 1 y menor que 10; 0,62 es menor que 1.'},
      {id:'63g',level:4,type:'order',subtopic:'Conversión entre forma decimal y científica',prompt:'Ordena los pasos para expresar un número en notación científica, de acuerdo con el procedimiento ilustrado.',items:['Escribir el resultado como número por una potencia de 10.','Desplazar la coma hasta que la parte numérica quede entre 1 y 10.','Contar los lugares que se desplazó la coma para determinar el exponente.'],correctOrder:['Desplazar la coma hasta que la parte numérica quede entre 1 y 10.','Contar los lugares que se desplazó la coma para determinar el exponente.','Escribir el resultado como número por una potencia de 10.'],explanation:'Los ejemplos muestran primero la normalización de la parte numérica y después el exponente que representa el desplazamiento.'},
      {id:'63h',level:4,type:'fill',subtopic:'Conversión entre forma decimal y científica',prompt:'Escribe en forma decimal 4,2 × 10⁵.',accepted:['420000','420 000','420.000'],displayAnswer:'420 000',explanation:'Con exponente positivo 5, la coma se desplaza cinco lugares hacia la derecha.'},
      {id:'63i',level:5,type:'choice',subtopic:'Conversión entre forma decimal y científica',prompt:'¿Cuál es la forma decimal de 7,35 × 10⁻⁴?',options:['0,00735','0,0000735','0,000735','7350'],answer:'0,000735',explanation:'El exponente −4 indica que la coma se desplaza cuatro lugares a la izquierda.'},
      {id:'63j',level:5,type:'choice',subtopic:'Conversión entre forma decimal y científica',prompt:'¿Cómo se expresa 0,000000709 en notación científica?',options:['7,09 × 10⁻⁶','7,09 × 10⁻⁷','70,9 × 10⁻⁸','0,709 × 10⁻⁵'],answer:'7,09 × 10⁻⁷',explanation:'La parte numérica 7,09 queda entre 1 y 10 y la coma se desplaza siete lugares.'}
    ]
  },
  {
    id: '6-4', group: 'Medición', code: '6.4', title: 'Razones y proporciones',
    subtitle: 'Comparar cantidades, identificar términos y resolver proporciones.', pages: 'PDF: páginas 17–18 y ejercicios 26–27',
    subtopics: ['Concepto y representación de una razón', 'Términos medios y extremados', 'Proporcionalidad y razones equivalentes'],
    sections: [
      { title: 'Razones', text: 'Una razón compara dos cantidades. Puede expresarse con dos puntos o como una fracción. El material utiliza ejemplos de cocina, grupos de estudiantes y escalas de mapas.', bullets: ['2 tazas de agua por 1 taza de arroz: razón 2:1.', '20 niñas y 10 niños: 20/10, que se simplifica a 2:1.', 'Escala 1:100,000: 1 cm en el papel representa 100,000 cm en la realidad.'] },
      { title: 'Términos de una proporción', text: 'En una proporción escrita como a:b = c:d, los términos exteriores son los extremados y los interiores son los medios.', bullets: ['Extremados: a y d.', 'Medios: b y c.', 'Medida: cantidad utilizada para evaluar el tamaño o cantidad de un fenómeno.'] },
      { title: 'Proporcionalidad', text: 'La proporcionalidad indica que dos o más cantidades son proporcionales entre sí. El documento presenta ejercicios para reconocer razones equivalentes y encontrar el valor desconocido de una proporción.', bullets: ['La razón 20/10 se simplifica a 2:1.', 'El material incluye razones equivalentes como 3:4 y 9:12.', 'Los ejercicios plantean proporciones con una incógnita x.'] }
    ],
    callout: 'Lee siempre el orden de los elementos: “rojos y azules” no representa la misma razón que “azules y rojos”.',
    flashcards: [
      ['¿Qué es una razón?', 'Una comparación entre dos cantidades.'],
      ['¿Qué son los términos extremados?', 'Los que ocupan las posiciones exteriores en una proporción, como a y d en a:b = c:d.'],
      ['¿Qué son los términos medios?', 'Los que ocupan las posiciones interiores, como b y c.'],
      ['¿Qué significa proporcionalidad?', 'Que dos o más cantidades son proporcionales entre sí.']
    ],
    questions: [
      {id:'64a',level:1,type:'choice',subtopic:'Concepto y representación de una razón',prompt:'Si se utilizan 2 tazas de agua por cada taza de arroz, ¿cuál es la razón agua:arroz?',options:['1:2','2:1','2:3','3:2'],answer:'2:1',explanation:'El ejemplo de cocina del documento expresa la razón como 2:1.'},
      {id:'64b',level:1,type:'tf',subtopic:'Términos medios y extremados',prompt:'En a:b = c:d, los términos extremados son a y d.',answer:true,explanation:'Los términos extremados ocupan las posiciones exteriores.'},
      {id:'64c',level:2,type:'choice',subtopic:'Concepto y representación de una razón',prompt:'En un salón hay 20 niñas y 10 niños. ¿Cuál es la razón simplificada niñas:niños?',options:['1:2','2:1','2:3','3:2'],answer:'2:1',explanation:'20/10 se simplifica a 2:1, como aparece en el ejemplo del documento.'},
      {id:'64d',level:2,type:'match',subtopic:'Términos medios y extremados',prompt:'En la proporción a:b = c:d, relaciona los términos con su posición.',pairs:[{left:'a y d',right:'Extremados'},{left:'b y c',right:'Medios'}],explanation:'Los extremados son los términos externos; los medios ocupan las posiciones interiores.'},
      {id:'64e',level:3,type:'choice',subtopic:'Proporcionalidad y razones equivalentes',prompt:'¿Cuál de las siguientes razones es equivalente a 3:4?',options:['6:10','12:18','9:12','15:16'],answer:'9:12',explanation:'9:12 se simplifica dividiendo ambos términos entre 3, lo que da 3:4.'},
      {id:'64f',level:3,type:'choice',subtopic:'Concepto y representación de una razón',prompt:'Una escala de 1:100,000 indica que 1 cm en el mapa representa…',options:['100 cm en la realidad','1,000 cm en la realidad','10,000 cm en la realidad','100,000 cm en la realidad'],answer:'100,000 cm en la realidad',explanation:'El ejemplo de escala del documento indica que 1 cm en el papel representa 100,000 cm reales.'},
      {id:'64g',level:4,type:'fill',subtopic:'Proporcionalidad y razones equivalentes',prompt:'Encuentra x en la proporción x/5 = 12/20.',accepted:['3'],displayAnswer:'3',explanation:'12/20 = 3/5, por lo que x/5 = 3/5 y x = 3.'},
      {id:'64h',level:4,type:'choice',subtopic:'Proporcionalidad y razones equivalentes',prompt:'¿Cuál es el valor de x en 4/7 = x/21?',options:['8','10','12','14'],answer:'12',explanation:'21 es tres veces 7; para mantener la proporción, 4 también se multiplica por 3: x = 12.'},
      {id:'64i',level:5,type:'choice',subtopic:'Proporcionalidad y razones equivalentes',prompt:'¿Cuál es el valor de x en x/12 = 5/3?',options:['15','18','20','24'],answer:'20',explanation:'5/3 equivale a 20/12, por lo tanto x = 20. Es uno de los ejercicios del documento.'},
      {id:'64j',level:5,type:'tf',subtopic:'Concepto y representación de una razón',prompt:'La razón simplificada 2:1 expresa dos unidades de la primera cantidad por cada unidad de la segunda.',answer:true,explanation:'Esto corresponde al ejemplo de dos tazas de agua por cada taza de arroz y al ejemplo de 20 niñas por 10 niños.'}
    ]
  },
  {
    id: '7-1', group: 'Aplicación de la aritmética', code: '7.1', title: 'Técnicas para operaciones combinadas',
    subtitle: 'Jerarquía de operaciones, agrupación, potencias, raíces y orden de lectura.', pages: 'PDF: páginas 19–30',
    subtopics: ['Qué es una operación combinada', 'Jerarquía de operaciones', 'Operaciones del mismo nivel', 'Fracciones y radicales'],
    sections: [
      { title: 'Operaciones combinadas', text: 'Una operación combinada es una expresión matemática en la que aparecen dos o más operaciones diferentes. La jerarquía establece el orden para obtener resultados consistentes.', bullets: ['Ejemplo: 8 + 3 × 4 = 8 + 12 = 20.', 'No se resuelven las operaciones en cualquier orden.'] },
      { title: 'Jerarquía', text: 'El documento ordena los cálculos de la siguiente manera: primero los símbolos de agrupación más internos; después potencias y raíces; luego multiplicaciones y divisiones; y finalmente sumas y restas.', bullets: ['1. Paréntesis, corchetes y llaves, desde los más internos.', '2. Potencias y raíces.', '3. Multiplicaciones y divisiones, de izquierda a derecha.', '4. Sumas y restas, de izquierda a derecha.'] },
      { title: 'Operaciones con la misma prioridad', text: 'Multiplicación y división comparten nivel; suma y resta también. En cada par se resuelve de izquierda a derecha.', bullets: ['24 ÷ 6 × 2 = 4 × 2 = 8.', '20 − 8 + 3 = 12 + 3 = 15.', 'No se da prioridad automática a multiplicación sobre división.'] },
      { title: 'Barras de fracción y radicales', text: 'La barra de fracción también funciona como símbolo de agrupación: las operaciones del numerador y del denominador se resuelven antes de efectuar la división. Los radicales se atienden antes de multiplicar, dividir, sumar o restar.', bullets: ['(12 + 8) ÷ (3 + 2) = 20 ÷ 5 = 4.', 'Las potencias y raíces se resuelven antes de las operaciones de los niveles inferiores.'] }
    ],
    callout: 'La jerarquía no significa “multiplicar siempre antes que dividir”: ambas operaciones se resuelven de izquierda a derecha.',
    flashcards: [
      ['¿Qué es una operación combinada?', 'Una expresión matemática con dos o más operaciones diferentes.'],
      ['¿Qué se resuelve primero?', 'Los símbolos de agrupación, comenzando por los más internos.'],
      ['¿Cómo se resuelven multiplicación y división juntas?', 'De izquierda a derecha, según aparecen.'],
      ['¿Cómo se resuelven suma y resta juntas?', 'De izquierda a derecha, según aparecen.']
    ],
    questions: [
      {id:'71a',level:1,type:'choice',subtopic:'Jerarquía de operaciones',prompt:'¿Qué se resuelve primero en una operación combinada?',options:['Sumas y restas','Multiplicaciones y divisiones','Símbolos de agrupación','Potencias y raíces'],answer:'Símbolos de agrupación',explanation:'La jerarquía comienza con los paréntesis, corchetes o llaves más internos.'},
      {id:'71b',level:1,type:'tf',subtopic:'Operaciones del mismo nivel',prompt:'La multiplicación y la división tienen el mismo nivel de prioridad.',answer:true,explanation:'El documento explica que se resuelven en el orden en que aparecen, de izquierda a derecha.'},
      {id:'71c',level:2,type:'order',subtopic:'Jerarquía de operaciones',prompt:'Ordena los cuatro niveles de la jerarquía de operaciones.',items:['Sumas y restas','Potencias y raíces','Símbolos de agrupación','Multiplicaciones y divisiones'],correctOrder:['Símbolos de agrupación','Potencias y raíces','Multiplicaciones y divisiones','Sumas y restas'],explanation:'Ese es el orden presentado en la tabla de jerarquía del documento.'},
      {id:'71d',level:2,type:'choice',subtopic:'Qué es una operación combinada',prompt:'¿Cuál es el resultado de 8 + 3 × 4?',options:['44','20','32','11'],answer:'20',explanation:'Primero 3 × 4 = 12; después 8 + 12 = 20.'},
      {id:'71e',level:3,type:'choice',subtopic:'Operaciones del mismo nivel',prompt:'¿Cuál es el resultado de 24 ÷ 6 × 2?',options:['2','8','12','18'],answer:'8',explanation:'División y multiplicación se resuelven de izquierda a derecha: 24 ÷ 6 = 4 y 4 × 2 = 8.'},
      {id:'71f',level:3,type:'choice',subtopic:'Operaciones del mismo nivel',prompt:'¿Cuál es el resultado de 20 − 8 + 3?',options:['9','11','31','15'],answer:'15',explanation:'La suma y la resta comparten nivel: 20 − 8 = 12 y 12 + 3 = 15.'},
      {id:'71g',level:4,type:'choice',subtopic:'Operaciones con varios símbolos de agrupación',prompt:'Resuelve 7 + 3 × [8 ÷ (6 − 2) + 1].',options:['12','16','19','25'],answer:'16',explanation:'Primero 6−2=4; luego 8÷4=2; dentro del corchete 2+1=3; después 3×3=9 y 7+9=16.'},
      {id:'71h',level:4,type:'tf',subtopic:'Fracciones y radicales',prompt:'En una fracción, las operaciones del numerador y del denominador se resuelven antes de efectuar la división.',answer:true,explanation:'El documento indica que la barra de fracción funciona como símbolo de agrupación.'},
      {id:'71i',level:5,type:'choice',subtopic:'Jerarquía de operaciones',prompt:'¿Cuál es el resultado de 3 + 2³ × 5?',options:['25','43','55','125'],answer:'43',explanation:'Primero 2³=8; después 8×5=40; finalmente 3+40=43.'},
      {id:'71j',level:5,type:'choice',subtopic:'Fracciones y radicales',prompt:'Resuelve (12 + 8) ÷ (3 + 2).',options:['2','4','10','20'],answer:'4',explanation:'Se resuelven ambos grupos: 20 ÷ 5 = 4.'}
    ]
  },
  {
    id: '7-2', group: 'Aplicación de la aritmética', code: '7.2', title: 'Símbolos de agrupación en operaciones combinadas',
    subtitle: 'Paréntesis, corchetes, llaves y diferencia entre punto de multiplicación y punto decimal.', pages: 'PDF: páginas 3–4 y actividades 8–10',
    subtopics: ['Paréntesis, corchetes y llaves', 'Operación más interna', 'Punto de multiplicación y punto decimal'],
    sections: [
      { title: 'Símbolos de agrupación', text: 'Los paréntesis ( ), corchetes [ ] y llaves { } encierran operaciones que deben tratarse como una unidad. No existe una regla que haga siempre más importantes a las llaves que a los corchetes.', bullets: ['Cuando hay símbolos dentro de otros, se comienza por la operación más interna.', 'Después se avanza hacia afuera.', 'Sirven para dar claridad a expresiones con varios niveles.'] },
      { title: 'Ejemplo con los tres símbolos', text: 'En {50 − [3 · (8 − 2) + 4]} ÷ 2, primero se resuelve (8 − 2) = 6; después 3 · 6 = 18; luego 18 + 4 = 22; después 50 − 22 = 28 y finalmente 28 ÷ 2 = 14.', bullets: ['No se debe cambiar el orden y dividir 50 entre 2 al principio.', 'Cada signo indica qué cálculos forman una sola cantidad.'] },
      { title: 'Punto centrado y punto decimal', text: 'El punto centrado (·) es otra forma de escribir la multiplicación. El punto a la altura de las cifras puede señalar la parte decimal.', bullets: ['3 · 4 significa lo mismo que 3 × 4.', '2 · 5 representa diez unidades.', '2.5 representa dos unidades y cinco décimas.', 'Al escribir cantidades monetarias conviene mantener una notación consistente.'] }
    ],
    callout: 'El símbolo · centrado representa multiplicación; el punto decimal forma parte de la escritura de un número decimal.',
    flashcards: [
      ['¿Para qué sirven los paréntesis, corchetes y llaves?', 'Para encerrar operaciones que deben tratarse como una unidad.'],
      ['¿Por dónde se comienza cuando hay símbolos anidados?', 'Por la operación más interna y después hacia afuera.'],
      ['¿Qué significa 3 · 4?', 'Una multiplicación, equivalente a 3 × 4.'],
      ['¿Qué representa 2.5?', 'Dos unidades y cinco décimas.']
    ],
    questions: [
      {id:'72a',level:1,type:'choice',subtopic:'Punto de multiplicación y punto decimal',prompt:'En una expresión aritmética, ¿qué representa el símbolo «·» centrado?',options:['Una multiplicación entre cantidades','Una separación decimal','Una resta de enteros','Una agrupación'],answer:'Una multiplicación entre cantidades',explanation:'El punto centrado es otra manera de escribir la multiplicación.'},
      {id:'72b',level:1,type:'tf',subtopic:'Punto de multiplicación y punto decimal',prompt:'El número 2.5 representa dos unidades y cinco décimas.',answer:true,explanation:'El documento contrasta 2 · 5, que representa diez unidades, con 2.5, que es un decimal.'},
      {id:'72c',level:2,type:'choice',subtopic:'Operación más interna',prompt:'Cuando hay paréntesis dentro de corchetes y llaves, ¿qué operación se atiende primero?',options:['La que está en las llaves','La que está en los corchetes','La que está en los paréntesis más internos','La división exterior'],answer:'La que está en los paréntesis más internos',explanation:'Se inicia por el nivel de agrupación más interno y se avanza hacia afuera.'},
      {id:'72d',level:2,type:'choice',subtopic:'Paréntesis, corchetes y llaves',prompt:'¿Cuál es el valor de {50 − [3 × (8 − 2) + 4]} ÷ 2?',options:['12','14','22','28'],answer:'14',explanation:'(8−2)=6; 3×6=18; 18+4=22; 50−22=28; 28÷2=14.'},
      {id:'72e',level:3,type:'match',subtopic:'Punto de multiplicación y punto decimal',prompt:'Relaciona cada escritura con su significado.',pairs:[{left:'3 · 4',right:'Multiplicación entre 3 y 4'},{left:'14.50',right:'Número decimal con parte decimal'},{left:'2.5',right:'Dos unidades y cinco décimas'}],explanation:'El documento diferencia el punto centrado de multiplicación y el punto decimal.'},
      {id:'72f',level:3,type:'tf',subtopic:'Paréntesis, corchetes y llaves',prompt:'Las llaves siempre tienen prioridad sobre los corchetes, aunque no se considere qué operación está más adentro.',answer:false,explanation:'El documento aclara que no hay una jerarquía fija entre llaves y corchetes; se empieza por lo más interno.'},
      {id:'72g',level:4,type:'order',subtopic:'Operación más interna',prompt:'Ordena los cálculos de la expresión {50 − [3 · (8 − 2) + 4]} ÷ 2.',items:['50 − 22','3 · 6','28 ÷ 2','8 − 2','18 + 4'],correctOrder:['8 − 2','3 · 6','18 + 4','50 − 22','28 ÷ 2'],explanation:'Se comienza en el paréntesis, luego se continúa dentro del corchete, después en la llave y al final se divide.'},
      {id:'72h',level:4,type:'choice',subtopic:'Operación más interna',prompt:'Después de resolver (8 − 2) = 6 en {50 − [3 · (8 − 2) + 4]} ÷ 2, ¿qué cálculo sigue dentro del corchete?',options:['50 ÷ 2','3 · 6','22 + 50','8 − 4'],answer:'3 · 6',explanation:'Tras sustituir el paréntesis por 6, se realiza la multiplicación 3 · 6.'},
      {id:'72i',level:5,type:'choice',subtopic:'Punto de multiplicación y punto decimal',prompt:'¿Cuál afirmación distingue correctamente 2 · 5 de 2.5?',options:['Ambos representan diez','2 · 5 representa diez y 2.5 representa dos unidades y cinco décimas','2.5 representa veinticinco','2 · 5 representa dos y cinco décimas'],answer:'2 · 5 representa diez y 2.5 representa dos unidades y cinco décimas',explanation:'Esa diferencia visual se explica en el apartado “Punto de multiplicación y punto decimal”.'},
      {id:'72j',level:5,type:'choice',subtopic:'Paréntesis, corchetes y llaves',prompt:'¿Cuál es el resultado de 2 + [3 · (5 − 1)]?',options:['10','12','14','18'],answer:'14',explanation:'Primero 5−1=4; después 3×4=12; finalmente 2+12=14. Se respeta la operación más interna.'}
    ]
  },
  {
    id: '7-3', group: 'Aplicación de la aritmética', code: '7.3', title: 'Restas de enteros como suma con el opuesto',
    subtitle: 'Números opuestos y transformación de la sustracción.', pages: 'PDF: páginas 5–6',
    subtopics: ['Qué es el número opuesto', 'Propiedad de la sustracción', 'Diferenciar resta y signo negativo'],
    sections: [
      { title: 'Número opuesto', text: 'Dos números son opuestos cuando están a la misma distancia del cero en la recta numérica, pero en direcciones contrarias. Por ejemplo, +7 y −7 son opuestos. El opuesto de cero es cero.', bullets: ['Los enteros incluyen positivos, cero y negativos.', 'Los números opuestos se encuentran a igual distancia del cero.'] },
      { title: 'La resta como suma del opuesto', text: 'La resta de un número se puede escribir como la suma de su opuesto: a − b = a + (−b).', bullets: ['8 − 5 = 8 + (−5) = 3.', '8 − (−5) = 8 + (+5) = 13.', '−6 − 4 = −6 + (−4) = −10.', '−6 − (−4) = −6 + (+4) = −2.'] },
      { title: 'Funciones del signo menos', text: 'El signo menos puede representar una resta, indicar que un número es negativo o señalar que se toma el opuesto de otro número.', bullets: ['En 12 − 3, el signo representa una resta.', 'En −3, indica que el número es negativo.', 'En −(−3), indica tomar el opuesto de −3, es decir, +3.', 'La frase “menos por menos da más” corresponde a la multiplicación y no explica por sí sola una sustracción.'] }
    ],
    callout: 'Para transformar una resta, conserva el primer número y suma el opuesto del segundo: a − b = a + (−b).',
    flashcards: [
      ['¿Qué son dos números opuestos?', 'Están a la misma distancia del cero y en direcciones contrarias.'],
      ['¿Cuál es el opuesto de cero?', 'El mismo cero.'],
      ['¿Cómo se transforma a − b?', 'En a + (−b).'],
      ['¿Qué significa −(−3)?', 'Tomar el opuesto de −3, que es +3.']
    ],
    questions: [
      {id:'73a',level:1,type:'choice',subtopic:'Qué es el número opuesto',prompt:'¿Cuál es el opuesto de +7?',options:['+7','−7','0','+14'],answer:'−7',explanation:'+7 y −7 están a la misma distancia del cero en direcciones contrarias.'},
      {id:'73b',level:1,type:'tf',subtopic:'Qué es el número opuesto',prompt:'El opuesto del cero es el mismo cero.',answer:true,explanation:'El documento afirma que el opuesto de cero es cero.'},
      {id:'73c',level:2,type:'fill',subtopic:'Propiedad de la sustracción',prompt:'Completa la transformación: 9 − 4 = 9 + (___).',accepted:['-4','−4'],displayAnswer:'−4',explanation:'Se suma el opuesto del segundo número: el opuesto de 4 es −4.'},
      {id:'73d',level:2,type:'choice',subtopic:'Propiedad de la sustracción',prompt:'¿Cuál es el resultado de 8 − (−5)?',options:['3','−3','13','−13'],answer:'13',explanation:'8 − (−5) se transforma en 8 + (+5), cuyo resultado es 13.'},
      {id:'73e',level:3,type:'choice',subtopic:'Propiedad de la sustracción',prompt:'¿Cuál es el resultado de −6 − 4?',options:['−10','−2','2','10'],answer:'−10',explanation:'−6 − 4 = −6 + (−4) = −10.'},
      {id:'73f',level:3,type:'match',subtopic:'Propiedad de la sustracción',prompt:'Relaciona cada resta con su suma del opuesto.',pairs:[{left:'9 − (−4)',right:'9 + (+4)'},{left:'−6 − (−4)',right:'−6 + (+4)'},{left:'8 − 5',right:'8 + (−5)'}],explanation:'En cada caso se conserva el primer número y se suma el opuesto del segundo.'},
      {id:'73g',level:4,type:'choice',subtopic:'Diferenciar resta y signo negativo',prompt:'En la expresión −(−3), ¿qué indica el signo menos exterior?',options:['Una multiplicación','Tomar el opuesto de −3','Que el número es cero','Una división'],answer:'Tomar el opuesto de −3',explanation:'El documento explica que −(−3) significa tomar el opuesto de −3, que es +3.'},
      {id:'73h',level:4,type:'tf',subtopic:'Diferenciar resta y signo negativo',prompt:'La frase “menos por menos da más” explica por sí sola cómo transformar una sustracción.',answer:false,explanation:'El material aclara que esa frase corresponde a la multiplicación y no explica por sí sola una sustracción.'},
      {id:'73i',level:5,type:'choice',subtopic:'Propiedad de la sustracción',prompt:'Resuelve −5 − {2³ − [√36 + (−4)]}.',options:['−11','−3','−19','11'],answer:'−11',explanation:'√36=6; 6+(−4)=2; 2³=8; 8−2=6; finalmente −5−6=−11.'},
      {id:'73j',level:5,type:'choice',subtopic:'Diferenciar resta y signo negativo',prompt:'¿Cuál expresión representa correctamente 6 − (−4) como suma del opuesto?',options:['6 + (−4)','6 + (+4)','−6 + 4','−6 − 4'],answer:'6 + (+4)',explanation:'El opuesto de −4 es +4, por eso 6 − (−4) = 6 + (+4) = 10.'}
    ]
  },
  {
    id: '7-4', group: 'Aplicación de la aritmética', code: '7.4', title: 'Operaciones combinadas con potencias y raíces',
    subtitle: 'Integración de suma, resta, multiplicación, división, potencias y raíces.', pages: 'PDF: páginas 6–7 y ejercicios 9–10',
    subtopics: ['Integrar las seis operaciones', 'Alcance de signos negativos y radicales', 'Comprobación y errores frecuentes'],
    sections: [
      { title: 'Integrar varias operaciones', text: 'Una expresión puede contener adición, sustracción, multiplicación, división, potencias y raíces. Para resolverla se identifican los agrupamientos y se aplica la jerarquía.', bullets: ['Una potencia expresa multiplicación repetida: 3² = 3 × 3 = 9.', 'La raíz cuadrada principal de un número no negativo es el valor no negativo que, elevado al cuadrado, reproduce ese número.'] },
      { title: 'Signos y agrupación', text: 'Los paréntesis determinan el alcance de un signo negativo y de una raíz. Por eso −4² equivale a −(4²) = −16, mientras que (−4)² = +16.', bullets: ['√(9 + 16) = √25 = 5.', '√9 + 16 = 3 + 16 = 19.', 'Cambiar los símbolos de agrupación cambia la expresión que se resuelve.'] },
      { title: 'Ejemplo integrador del documento', text: 'En 18 − 24 ÷ (2 + √16) + 2³ × 2, primero √16 = 4 y 2+4=6; después 2³=8; luego 24÷6=4 y 8×2=16; finalmente 18−4+16=30.', bullets: ['Agrupación y raíces primero.', 'Después potencias.', 'Luego división y multiplicación.', 'Al final suma y resta de izquierda a derecha.'] },
      { title: 'Comprobación y errores', text: 'Comprobar consiste en revisar los resultados intermedios y estimar si el resultado final es razonable. Una calculadora puede ayudar a verificar, pero no sustituye la explicación de qué se calculó primero y por qué.', bullets: ['Multiplicación y división comparten prioridad.', 'No se debe confundir la resta de un número negativo.', 'No se debe cambiar el alcance de una raíz omitiendo paréntesis.'] }
    ],
    callout: 'Al resolver, explica el orden: agrupación → potencias y raíces → multiplicaciones y divisiones → sumas y restas.',
    flashcards: [
      ['¿Cuánto vale −4²?', '−16, porque equivale a −(4²).'],
      ['¿Cuánto vale (−4)²?', '+16, porque la base completa −4 se eleva al cuadrado.'],
      ['¿Cuánto vale √(9 + 16)?', '5, porque primero se suma 9 + 16 = 25 y después se calcula √25.'],
      ['¿Cuál es el resultado del ejemplo integrador 18 − 24 ÷ (2 + √16) + 2³ × 2?', '30.']
    ],
    questions: [
      {id:'74a',level:1,type:'choice',subtopic:'Integrar las seis operaciones',prompt:'¿Cuál es el resultado de 3²?',options:['6','8','9','12'],answer:'9',explanation:'3² expresa 3 × 3 = 9.'},
      {id:'74b',level:1,type:'tf',subtopic:'Integrar las seis operaciones',prompt:'En la jerarquía, las potencias y raíces se resuelven antes que las multiplicaciones y divisiones.',answer:true,explanation:'Ese es el orden que presenta el documento.'},
      {id:'74c',level:2,type:'choice',subtopic:'Alcance de signos negativos y radicales',prompt:'¿Cuál es el valor de −4²?',options:['16','−16','−8','8'],answer:'−16',explanation:'−4² equivale a −(4²) = −16.'},
      {id:'74d',level:2,type:'choice',subtopic:'Alcance de signos negativos y radicales',prompt:'¿Cuál es el valor de √(9 + 16)?',options:['3','5','19','25'],answer:'5',explanation:'Primero se suma dentro de la raíz: 9+16=25; después √25=5.'},
      {id:'74e',level:3,type:'choice',subtopic:'Integrar las seis operaciones',prompt:'Resuelve 18 − 24 ÷ (2 + √16) + 2³ × 2.',options:['14','26','30','34'],answer:'30',explanation:'√16=4; 2+4=6; 2³=8; 24÷6=4; 8×2=16; al final 18−4+16=30.'},
      {id:'74f',level:3,type:'tf',subtopic:'Comprobación y errores frecuentes',prompt:'Una calculadora puede ayudar a verificar, pero no sustituye explicar qué se calculó primero y por qué.',answer:true,explanation:'El documento dice que la calculadora ayuda a verificar, pero no reemplaza la explicación del procedimiento.'},
      {id:'74g',level:4,type:'match',subtopic:'Alcance de signos negativos y radicales',prompt:'Relaciona cada expresión con su resultado.',pairs:[{left:'−4²',right:'−16'},{left:'(−4)²',right:'+16'},{left:'√(9 + 16)',right:'5'},{left:'√9 + 16',right:'19'}],explanation:'Los paréntesis determinan qué cantidad se eleva al cuadrado o queda dentro del radical.'},
      {id:'74h',level:4,type:'choice',subtopic:'Alcance de signos negativos y radicales',prompt:'¿Cuál es el resultado de √(16 + 9)?',options:['4','5','7','25'],answer:'5',explanation:'Primero se suma el contenido del paréntesis: 16+9=25; luego √25=5.'},
      {id:'74i',level:5,type:'choice',subtopic:'Integrar las seis operaciones',prompt:'¿Cuál es el valor de 48 ÷ [2 + √16] + 2³ × 3 − 5?',options:['19','27','11','35'],answer:'27',explanation:'√16=4; 2+4=6; 48÷6=8; 2³×3=8×3=24; finalmente 8+24−5=27.'},
      {id:'74j',level:5,type:'choice',subtopic:'Comprobación y errores frecuentes',prompt:'¿Cuál es el resultado de −5 − {2³ − [√36 + (−4)]}?',options:['−11','−3','−19','11'],answer:'−11',explanation:'√36=6; 6+(−4)=2; 2³−2=6; −5−6=−11.'}
    ]
  }
];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const app = $('#app');
const STORAGE_KEY = 'aulaquest-matematicas-progress-v1';
const THEME_KEY = 'aulaquest-matematicas-theme-v1';
const ATTEMPT_SIZE = 10;
const MAX_ATTEMPT_SIZE = 20;

function freshProgress() {
  return {
    version: 1,
    levels: {},
    recentPerformance: {},
    usedQuestionIds: {},
    wrongQuestionIds: {},
    summariesViewed: [],
    attempts: [],
    topicStats: {},
    activeSession: null
  };
}

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return freshProgress();
    const parsed = JSON.parse(raw);
    if (!parsed || parsed.version !== 1) return freshProgress();
    return { ...freshProgress(), ...parsed };
  } catch (error) {
    console.warn('No se pudo recuperar el progreso guardado:', error);
    return freshProgress();
  }
}

let progress = loadProgress();
let currentScreen = 'home';
let currentTopicId = null;
let currentStudyTab = 'summary';
let flashcardIndex = 0;
let flashcardFlipped = false;
let lastResult = null;
let reviewAttempt = null;
let notice = '';
let noticeTimer = null;
let theme = 'light';
try {
  theme = localStorage.getItem(THEME_KEY) || 'light';
} catch (_) { theme = 'light'; }
document.documentElement.dataset.theme = theme;

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (error) {
    console.warn('No se pudo guardar el progreso:', error);
    showNotice('El almacenamiento no está disponible. Puedes seguir estudiando, pero el avance podría no conservarse.');
  }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}
function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
function getTopic(id) { return TOPICS.find(topic => topic.id === id); }
function getQuestion(topic, id) { return topic.questions.find(question => question.id === id); }
function getLevel(topicId) { return Math.min(5, Math.max(1, Number(progress.levels[topicId] || 1))); }
function formatLevel(level) { return LEVELS[level - 1]?.name || 'Básico'; }
function topicAttempts(topicId) { return progress.attempts.filter(attempt => attempt.topicId === topicId); }
function topicPercent(topicId) {
  const stats = progress.topicStats[topicId];
  return stats && stats.total ? Math.round((stats.correct / stats.total) * 100) : 0;
}
function topicStatus(topicId) {
  const stats = progress.topicStats[topicId];
  if (!stats || !stats.total) return 'Sin iniciar';
  const percent = topicPercent(topicId);
  if (percent >= 80) return 'Dominado';
  if (percent >= 50) return 'En proceso';
  return 'Reforzar';
}
function showNotice(message) {
  notice = message;
  if (noticeTimer) clearTimeout(noticeTimer);
  renderNotice();
  noticeTimer = setTimeout(() => { notice = ''; renderNotice(); }, 3600);
}
function renderNotice() {
  const existing = $('.notice-toast');
  if (existing) existing.remove();
  if (!notice) return;
  const toast = document.createElement('div');
  toast.className = 'notice-toast';
  toast.textContent = notice;
  toast.setAttribute('role', 'status');
  document.body.appendChild(toast);
}

function groupSummary(groupName) {
  if (groupName === 'Potencias y raíces') return 'Componentes de una potencia, leyes de exponentes, radicales y relación inversa entre potencia y raíz.';
  if (groupName === 'Medición') return 'Concepto de medición, unidades del SI, magnitudes, notación científica, razones y proporciones.';
  return 'Jerarquía de operaciones, símbolos de agrupación, números opuestos y operaciones combinadas.';
}

function renderApp() {
  updateNav();
  if (currentScreen === 'home') renderHome();
  else if (currentScreen === 'topics') renderTopics();
  else if (currentScreen === 'study') renderStudy();
  else if (currentScreen === 'quiz') renderQuiz();
  else if (currentScreen === 'results') renderResults();
  else if (currentScreen === 'stats') renderStats();
  else if (currentScreen === 'review') renderReview();
  else renderHome();
  app.focus({ preventScroll: true });
}

function updateNav() {
  $$('.nav-link').forEach(button => button.classList.remove('active'));
  const activeAction = currentScreen === 'topics' || currentScreen === 'study' || currentScreen === 'quiz' || currentScreen === 'results' || currentScreen === 'review' ? 'go-topics' : currentScreen === 'stats' ? 'go-stats' : 'go-home';
  const active = $(`.nav-link[data-action="${activeAction}"]`);
  if (active) active.classList.add('active');
}

function renderHome() {
  const totalAttempts = progress.attempts.length;
  const totalAnswers = progress.attempts.reduce((sum, attempt) => sum + attempt.total, 0);
  const totalCorrect = progress.attempts.reduce((sum, attempt) => sum + attempt.correct, 0);
  const accuracy = totalAnswers ? Math.round(totalCorrect / totalAnswers * 100) : 0;
  const viewedCount = progress.summariesViewed.length;
  const active = progress.activeSession && getTopic(progress.activeSession.topicId);
  const groups = [...new Set(TOPICS.map(topic => topic.group))];
  app.innerHTML = `
    <section class="hero">
      <div>
        <p class="eyebrow">Tu espacio de práctica y aprendizaje</p>
        <h1>Aprende paso a paso.<br>Domina las matemáticas.</h1>
        <p class="lead">Estudia con resúmenes, tarjetas y preguntas que ajustan su dificultad según tus respuestas.</p>
        <div class="hero-pills">
          <span class="hero-pill">12 temas de estudio</span>
          <span class="hero-pill">5 niveles adaptativos</span>
          <span class="hero-pill">Funciona sin conexión</span>
        </div>
        <div class="button-row">
          <button class="btn btn-white" data-action="go-topics">Explorar temas →</button>
          ${active ? '<button class="btn btn-secondary" data-action="continue-session">Continuar donde me quedé</button>' : '<button class="btn btn-secondary" data-action="start-first">Comenzar a estudiar</button>'}
        </div>
      </div>
      <div class="hero-art" aria-hidden="true"><div class="orbit"><div class="book-icon">∑</div></div></div>
    </section>
    <section class="stats-strip" aria-label="Resumen de progreso">
      <article class="stat-card"><div class="stat-value">${totalAttempts}</div><div class="stat-label">Intentos completados</div></article>
      <article class="stat-card"><div class="stat-value">${accuracy}%</div><div class="stat-label">Aciertos acumulados</div></article>
      <article class="stat-card"><div class="stat-value">${viewedCount}/12</div><div class="stat-label">Resúmenes consultados</div></article>
      <article class="stat-card"><div class="stat-value">${totalCorrect}</div><div class="stat-label">Respuestas correctas</div></article>
    </section>
    <div class="section-head"><div><p class="eyebrow">Contenido del material</p><h2>Elige qué quieres estudiar</h2><p>La información está organizada según los temas y encabezados del PDF.</p></div><button class="btn btn-ghost" data-action="go-topics">Ver todos los temas →</button></div>
    <div class="group-grid">
      ${groups.map((group, index) => {
        const topics = TOPICS.filter(topic => topic.group === group);
        const complete = topics.filter(topic => topicStatus(topic.id) === 'Dominado').length;
        const percent = Math.round(topics.reduce((sum, topic) => sum + (progress.topicStats[topic.id]?.lastPercent || 0), 0) / topics.length);
        return `<article class="group-card"><div class="group-number">0${index + 1}</div><h3>${escapeHTML(group)}</h3><p>${escapeHTML(groupSummary(group))}</p><div class="progress-track"><div class="progress-fill" style="width:${percent}%"></div></div><div class="group-meta"><span>${topics.length} temas · ${complete} dominados</span><button class="back-link" data-action="open-group" data-group="${escapeHTML(group)}">Abrir →</button></div></article>`;
      }).join('')}
    </div>
    <section class="section-head"><div><p class="eyebrow">Material de referencia</p><h2>¿Qué incluye esta guía?</h2><p>El PDF reúne las secciones 5.1–5.4, 6.1–6.4 y 7.1–7.4.</p></div></section>
    <div class="panel" style="padding:20px;box-shadow:none"><p class="muted small" style="margin:0">Se organizó el contenido bajo tres bloques: <strong>Potencias y raíces</strong>, <strong>Medición</strong> y <strong>Aplicación de la aritmética</strong>. Los resúmenes y ejercicios no incorporan información ajena al documento. El avance y los resultados se guardan localmente en este navegador.</p></div>
  `;
}

function renderTopics(groupFilter = null) {
  const groups = [...new Set(TOPICS.map(topic => topic.group))];
  const visible = groupFilter ? TOPICS.filter(topic => topic.group === groupFilter) : TOPICS;
  app.innerHTML = `
    <div class="toolbar"><div><p class="eyebrow">Biblioteca de estudio</p><h1 style="font-size:clamp(29px,4vw,42px);margin:0">Temas y subtemas</h1><p class="muted small" style="margin:7px 0 0">Selecciona un tema para leer el resumen, consultar tarjetas o practicar.</p></div><button class="btn btn-secondary" data-action="go-home">← Inicio</button></div>
    <div class="filter-row" style="margin:18px 0 22px"><button class="tab ${groupFilter ? '' : 'active'}" data-action="filter-group" data-group="all">Todos</button>${groups.map(group => `<button class="tab ${groupFilter === group ? 'active' : ''}" data-action="filter-group" data-group="${escapeHTML(group)}">${escapeHTML(group)}</button>`).join('')}</div>
    ${groups.filter(group => !groupFilter || group === groupFilter).map(group => `<section style="margin-bottom:28px"><div class="section-head" style="margin-top:12px"><div><p class="eyebrow">${escapeHTML(group)}</p><h2>${escapeHTML(group)}</h2><p>${escapeHTML(groupSummary(group))}</p></div></div><div class="topic-grid">${visible.filter(topic => topic.group === group).map(topicCard).join('')}</div></section>`).join('')}
  `;
}

function topicCard(topic) {
  const percent = progress.topicStats[topic.id]?.lastPercent || 0;
  const level = getLevel(topic.id);
  const status = topicStatus(topic.id);
  return `<article class="topic-card"><div class="topic-top"><span class="topic-code">${escapeHTML(topic.code)}</span><div style="min-width:0"><h3>${escapeHTML(topic.title)}</h3><p>${escapeHTML(topic.subtitle)}</p></div></div><div class="progress-track"><div class="progress-fill" style="width:${percent}%"></div></div><div class="topic-footer"><span class="small">${escapeHTML(status)} · ${percent}%</span><span class="level-badge level-${level}">Nivel ${level} · ${formatLevel(level)}</span></div><div class="topic-footer"><span class="small">${topic.questions.length} preguntas disponibles</span><button class="btn btn-ghost" data-action="open-topic" data-topic="${topic.id}">Estudiar →</button></div></article>`;
}

function openTopic(topicId) {
  currentTopicId = topicId;
  currentStudyTab = 'summary';
  flashcardIndex = 0;
  flashcardFlipped = false;
  currentScreen = 'study';
  const seen = new Set(progress.summariesViewed);
  seen.add(topicId);
  progress.summariesViewed = [...seen];
  saveProgress();
  renderApp();
}

function renderStudy() {
  const topic = getTopic(currentTopicId);
  if (!topic) { currentScreen = 'topics'; renderTopics(); return; }
  const level = getLevel(topic.id);
  const stat = progress.topicStats[topic.id];
  const content = currentStudyTab === 'cards' ? renderFlashcards(topic) : renderSummary(topic);
  app.innerHTML = `
    <div class="toolbar"><button class="back-link" data-action="go-topics">← Volver a temas</button><span class="level-badge level-${level}">Nivel actual: ${level} · ${formatLevel(level)}</span></div>
    <section class="topic-hero"><div class="topic-hero-top"><div><p class="eyebrow">${escapeHTML(topic.group)} · ${escapeHTML(topic.code)}</p><h1>${escapeHTML(topic.title)}</h1><p class="lead">${escapeHTML(topic.subtitle)}</p><p class="muted small">${escapeHTML(topic.pages)} · ${topic.questions.length} preguntas en el banco</p></div><div class="status-badge">${escapeHTML(topicStatus(topic.id))}</div></div></section>
    <div class="tabs"><button class="tab ${currentStudyTab === 'summary' ? 'active' : ''}" data-action="study-tab" data-tab="summary">Estudiar resumen</button><button class="tab ${currentStudyTab === 'cards' ? 'active' : ''}" data-action="study-tab" data-tab="cards">Tarjetas de estudio</button></div>
    <div class="study-layout"><section class="study-card">${content}</section><aside class="side-panel"><p class="eyebrow">Ruta del tema</p><h3>Subtemas</h3><ul class="subtopic-list">${topic.subtopics.map(item => `<li><span class="dot"></span><span>${escapeHTML(item)}</span></li>`).join('')}</ul><div class="callout" style="margin-top:15px"><strong>Consejo adaptativo</strong><br>${escapeHTML(LEVELS[level-1].hint)}</div><div style="margin-top:17px"><div class="metric-row"><span>Intentos</span><strong>${topicAttempts(topic.id).length}</strong></div><div class="metric-row"><span>Mejor resultado</span><strong>${stat?.bestPercent || 0}%</strong></div><div class="metric-row"><span>Preguntas acertadas</span><strong>${stat?.correct || 0}</strong></div></div><button class="btn btn-primary" style="width:100%;margin-top:18px" data-action="start-quiz" data-topic="${topic.id}">Practicar preguntas →</button></aside></div>
  `;
}

function renderSummary(topic) {
  return `<p class="eyebrow">Guía rápida</p><h2>Lo esencial de ${escapeHTML(topic.code)}</h2><p class="muted small">Este resumen conserva las ideas, términos y ejemplos del documento.</p>${topic.sections.map(section => `<section class="summary-block"><h3>${escapeHTML(section.title)}</h3><p>${escapeHTML(section.text)}</p>${section.bullets?.length ? `<ul>${section.bullets.map(bullet => `<li>${escapeHTML(bullet)}</li>`).join('')}</ul>` : ''}</section>`).join('')}<div class="callout">${escapeHTML(topic.callout)}</div><div class="button-row" style="margin-top:22px"><button class="btn btn-primary" data-action="start-quiz" data-topic="${topic.id}">Practicar preguntas →</button><button class="btn btn-secondary" data-action="study-tab" data-tab="cards">Repasar con tarjetas</button></div>`;
}

function renderFlashcards(topic) {
  const card = topic.flashcards[flashcardIndex];
  return `<p class="eyebrow">Memoria activa</p><h2>Tarjetas de estudio</h2><p class="muted small">Piensa la respuesta y después gira la tarjeta para comprobarla.</p><div class="flashcard"><div><span class="flashcard-count">${flashcardFlipped ? 'RESPUESTA' : 'CONCEPTO'} · ${flashcardIndex + 1} / ${topic.flashcards.length}</span><strong>${escapeHTML(flashcardFlipped ? card[1] : card[0])}</strong><p>${flashcardFlipped ? 'Vuelve a girar para ver el concepto.' : 'Intenta responder sin consultar el resumen.'}</p></div></div><div class="button-row" style="justify-content:space-between"><button class="btn btn-secondary" data-action="card-prev" ${flashcardIndex === 0 ? 'disabled' : ''}>← Anterior</button><button class="btn btn-ghost" data-action="flip-card">${flashcardFlipped ? 'Ver concepto' : 'Voltear tarjeta'}</button><button class="btn btn-secondary" data-action="card-next" ${flashcardIndex === topic.flashcards.length - 1 ? 'disabled' : ''}>Siguiente →</button></div><div class="button-row" style="margin-top:22px"><button class="btn btn-primary" data-action="start-quiz" data-topic="${topic.id}">Practicar preguntas →</button><button class="btn btn-secondary" data-action="study-tab" data-tab="summary">Volver al resumen</button></div>`;
}

function pickNextQuestion(topic, session) {
  const unusedInAttempt = topic.questions.filter(question => !session.usedIds.includes(question.id));
  if (!unusedInAttempt.length) return null;
  const alreadyUsed = new Set(progress.usedQuestionIds[topic.id] || []);
  const missedBefore = new Set(progress.wrongQuestionIds[topic.id] || []);
  let pool = unusedInAttempt.filter(question => !alreadyUsed.has(question.id));
  if (!pool.length) pool = unusedInAttempt.filter(question => missedBefore.has(question.id));
  if (!pool.length) pool = unusedInAttempt;
  const subtopicCounts = {};
  session.responses.forEach(response => { subtopicCounts[response.subtopic] = (subtopicCounts[response.subtopic] || 0) + 1; });
  const target = session.currentLevel;
  const score = question => Math.abs(question.level - target) * 10 + (subtopicCounts[question.subtopic] || 0) * 2 + (alreadyUsed.has(question.id) ? 1 : 0);
  const bestScore = Math.min(...pool.map(score));
  const best = pool.filter(question => score(question) === bestScore);
  return shuffle(best)[0];
}

function startQuiz(topicId) {
  const topic = getTopic(topicId);
  if (!topic) return;
  const size = Math.min(ATTEMPT_SIZE, MAX_ATTEMPT_SIZE, topic.questions.length);
  const session = {
    topicId,
    startedAt: new Date().toISOString(),
    targetCount: size,
    currentLevel: getLevel(topicId),
    maxLevel: getLevel(topicId),
    recent: [],
    usedIds: [],
    currentQuestionId: null,
    responses: [],
    pendingFeedback: null,
    levelChanges: []
  };
  const first = pickNextQuestion(topic, session);
  if (!first) return;
  session.currentQuestionId = first.id;
  session.usedIds.push(first.id);
  progress.activeSession = session;
  currentTopicId = topicId;
  currentScreen = 'quiz';
  saveProgress();
  renderApp();
}

function currentQuestion() {
  const session = progress.activeSession;
  if (!session) return null;
  const topic = getTopic(session.topicId);
  return topic ? getQuestion(topic, session.currentQuestionId) : null;
}

function questionAnswerText(question) {
  if (question.type === 'choice') return question.answer;
  if (question.type === 'tf') return question.answer ? 'Verdadero' : 'Falso';
  if (question.type === 'fill') return question.displayAnswer || question.accepted[0];
  if (question.type === 'match') return question.pairs.map(pair => `${pair.left} → ${pair.right}`).join(' · ');
  if (question.type === 'order') return question.correctOrder.join(' → ');
  return '';
}

function normalizeText(value) {
  return String(value ?? '').trim().toLocaleLowerCase('es-MX')
    .replace(/[−–—]/g, '-')
    .replace(/,/g, '.')
    .replace(/\s+/g, '')
    .replace(/×|·/g, '*')
    .replace(/\^/g, '');
}
function evaluateResponse(question, response) {
  if (question.type === 'choice') return response === question.answer;
  if (question.type === 'tf') return response === (question.answer ? 'Verdadero' : 'Falso');
  if (question.type === 'fill') {
    const normalized = normalizeText(response);
    if (question.accepted.some(answer => normalizeText(answer) === normalized)) return true;
    const numericResponse = Number(normalized);
    if (normalized !== '' && Number.isFinite(numericResponse)) {
      return question.accepted.some(answer => {
        const numericAnswer = Number(normalizeText(answer));
        return Number.isFinite(numericAnswer) && Math.abs(numericAnswer - numericResponse) < 0.000001;
      });
    }
    return false;
  }
  if (question.type === 'match') return Array.isArray(response) && response.length === question.pairs.length && response.every((value, index) => value === question.pairs[index].right);
  if (question.type === 'order') return Array.isArray(response) && response.length === question.correctOrder.length && response.every((value, index) => value === question.correctOrder[index]);
  return false;
}

function responseToText(question, response) {
  if (Array.isArray(response)) return response.join(' · ');
  if (response === undefined || response === null || response === '') return 'Sin respuesta';
  return String(response);
}

function renderQuestionInput(question) {
  if (question.type === 'choice' || question.type === 'tf') {
    const options = question.type === 'tf' ? ['Verdadero', 'Falso'] : shuffle(question.options);
    return `<div class="answer-options">${options.map((option, index) => `<label class="answer-option"><input type="radio" name="answer" value="${escapeHTML(option)}"><span><strong>${String.fromCharCode(65 + index)}.</strong> ${escapeHTML(option)}</span></label>`).join('')}</div>`;
  }
  if (question.type === 'fill') {
    return `<label class="field-label" for="fill-answer">Escribe tu respuesta</label><input class="answer-input" id="fill-answer" type="text" inputmode="text" autocomplete="off" placeholder="Escribe aquí…">`;
  }
  if (question.type === 'match') {
    const choices = shuffle([...new Set(question.pairs.map(pair => pair.right))]);
    return `<div class="match-grid">${question.pairs.map((pair, index) => `<div class="match-row"><strong>${escapeHTML(pair.left)}</strong><select class="answer-select" data-match-index="${index}"><option value="">Selecciona una relación…</option>${choices.map(choice => `<option value="${escapeHTML(choice)}">${escapeHTML(choice)}</option>`).join('')}</select></div>`).join('')}</div>`;
  }
  if (question.type === 'order') {
    const choices = shuffle(question.items);
    return `<div class="order-grid">${question.correctOrder.map((_, index) => `<div class="order-row"><span class="order-number">${index + 1}</span><select class="answer-select" data-order-index="${index}"><option value="">Elige el paso…</option>${choices.map(choice => `<option value="${escapeHTML(choice)}">${escapeHTML(choice)}</option>`).join('')}</select></div>`).join('')}</div><p class="muted small" style="margin:10px 0 0">Selecciona qué elemento corresponde a cada posición.</p>`;
  }
  return '';
}

function getResponseFromDOM(question) {
  if (question.type === 'choice' || question.type === 'tf') return $('input[name="answer"]:checked', app)?.value || '';
  if (question.type === 'fill') return $('#fill-answer', app)?.value.trim() || '';
  if (question.type === 'match') return question.pairs.map((_, index) => $(`[data-match-index="${index}"]`, app)?.value || '');
  if (question.type === 'order') return question.correctOrder.map((_, index) => $(`[data-order-index="${index}"]`, app)?.value || '');
  return '';
}

function currentTypeLabel(type) {
  return ({choice:'Opción múltiple',tf:'Verdadero o falso',fill:'Completar enunciado',match:'Relacionar conceptos',order:'Ordenar pasos'})[type] || 'Pregunta';
}

function renderQuiz() {
  const session = progress.activeSession;
  if (!session) { currentScreen = 'topics'; renderTopics(); return; }
  const topic = getTopic(session.topicId);
  const question = currentQuestion();
  if (!topic || !question) { currentScreen = 'topics'; renderTopics(); return; }
  const index = session.responses.length + 1;
  const percent = Math.round((session.responses.length / session.targetCount) * 100);
  const correct = session.responses.filter(response => response.correct).length;
  const feedback = session.pendingFeedback;
  const change = session.levelChanges.at(-1);
  app.innerHTML = `
    <div class="quiz-wrap">
      <div class="toolbar"><button class="back-link" data-action="exit-quiz">← Salir del intento</button><span class="level-badge level-${session.currentLevel}">Nivel ${session.currentLevel} · ${formatLevel(session.currentLevel)}</span></div>
      <div class="quiz-head"><div><p class="eyebrow">${escapeHTML(topic.code)} · ${escapeHTML(topic.title)}</p><h2 style="margin:0">Práctica adaptativa</h2></div><div class="quiz-meta"><span>${index} de ${session.targetCount}</span><span>✓ ${correct} correctas</span><span>✕ ${session.responses.length - correct} errores</span></div></div>
      <div class="progress-track"><div class="progress-fill" style="width:${percent}%"></div></div>
      <div class="quiz-card">
        <div class="quiz-meta"><span class="level-badge level-${question.level}">Dificultad: ${formatLevel(question.level)}</span><span class="status-badge">${currentTypeLabel(question.type)}</span></div>
        <div class="question-card"><div class="question-count">Pregunta ${index}</div><h2>${escapeHTML(question.prompt)}</h2><div class="question-subtopic">Subtema: ${escapeHTML(question.subtopic)}</div></div>
        ${feedback ? renderFeedback(question, feedback) : renderQuestionInput(question)}
        ${change && change.afterResponse === session.responses.length ? `<p class="adapt-note" style="margin-top:13px">${escapeHTML(change.message)}</p>` : ''}
        <div class="quiz-actions"><span class="adapt-note">El nivel cambia según tu rendimiento reciente, no por una sola respuesta.</span>${feedback ? '<button class="btn btn-primary" data-action="next-question">Siguiente pregunta →</button>' : '<button class="btn btn-primary" data-action="check-answer">Comprobar respuesta</button>'}</div>
      </div>
      <p class="muted small" style="text-align:center;margin-top:14px">Máximo permitido por intento: ${MAX_ATTEMPT_SIZE} preguntas por tema. Este intento contiene ${session.targetCount}.</p>
    </div>
  `;
}

function renderFeedback(question, feedback) {
  const className = feedback.correct ? 'correct' : 'incorrect';
  const title = feedback.correct ? '¡Correcto!' : 'Todavía no. Vamos a repasarlo.';
  const answer = questionAnswerText(question);
  return `<div class="feedback ${className}" role="status"><strong>${title}</strong><p>${escapeHTML(question.explanation)}</p>${feedback.correct ? '' : `<p class="answer-reveal">Respuesta correcta: ${escapeHTML(answer)}</p><p class="small">Tema para repasar: ${escapeHTML(question.subtopic)}</p>`}</div>`;
}

function updateAdaptivity(session, correct) {
  session.recent.push(correct);
  if (session.recent.length > 5) session.recent.shift();
  progress.recentPerformance[session.topicId] = [...session.recent];
  const responseCount = session.responses.length;
  if (session.recent.length === 5 && responseCount % 3 === 0) {
    const correctCount = session.recent.filter(Boolean).length;
    const oldLevel = session.currentLevel;
    if (correctCount >= 4) session.currentLevel = Math.min(5, session.currentLevel + 1);
    else if (correctCount <= 2) session.currentLevel = Math.max(1, session.currentLevel - 1);
    if (session.currentLevel !== oldLevel) {
      const direction = session.currentLevel > oldLevel ? 'aumentó' : 'disminuyó';
      const message = `Tu nivel ${direction} a ${session.currentLevel} · ${formatLevel(session.currentLevel)} por tu rendimiento en las últimas cinco respuestas.`;
      session.levelChanges.push({afterResponse: responseCount, from: oldLevel, to: session.currentLevel, message});
      showNotice(message);
    }
  }
  session.maxLevel = Math.max(session.maxLevel, session.currentLevel);
  progress.levels[session.topicId] = session.currentLevel;
}

function checkAnswer() {
  const session = progress.activeSession;
  const topic = session && getTopic(session.topicId);
  const question = currentQuestion();
  if (!session || !topic || !question || session.pendingFeedback) return;
  const response = getResponseFromDOM(question);
  const missing = response === '' || (Array.isArray(response) && response.some(value => !value));
  if (missing) { showNotice('Completa tu respuesta antes de comprobarla.'); return; }
  const correct = evaluateResponse(question, response);
  const record = { questionId: question.id, prompt: question.prompt, subtopic: question.subtopic, type: question.type, level: question.level, response, responseText: responseToText(question, response), correct, answerText: questionAnswerText(question), explanation: question.explanation };
  session.responses.push(record);
  session.pendingFeedback = {correct, response};
  const used = new Set(progress.usedQuestionIds[topic.id] || []);
  used.add(question.id);
  progress.usedQuestionIds[topic.id] = [...used];
  if (!correct) {
    const wrong = new Set(progress.wrongQuestionIds[topic.id] || []);
    wrong.add(question.id);
    progress.wrongQuestionIds[topic.id] = [...wrong];
  } else {
    const wrong = new Set(progress.wrongQuestionIds[topic.id] || []);
    wrong.delete(question.id);
    progress.wrongQuestionIds[topic.id] = [...wrong];
  }
  updateAdaptivity(session, correct);
  const oldStats = progress.topicStats[topic.id] || {correct:0,total:0,attempts:0,lastPercent:0,bestPercent:0};
  oldStats.correct += correct ? 1 : 0;
  oldStats.total += 1;
  progress.topicStats[topic.id] = oldStats;
  saveProgress();
  renderQuiz();
}

function nextQuestion() {
  const session = progress.activeSession;
  if (!session || !session.pendingFeedback) return;
  if (session.responses.length >= session.targetCount) {
    finishQuiz();
    return;
  }
  const topic = getTopic(session.topicId);
  const next = pickNextQuestion(topic, session);
  if (!next) {
    session.targetCount = session.responses.length;
    finishQuiz();
    return;
  }
  session.currentQuestionId = next.id;
  session.usedIds.push(next.id);
  session.pendingFeedback = null;
  saveProgress();
  renderQuiz();
}

function finishQuiz() {
  const session = progress.activeSession;
  if (!session) return;
  const topic = getTopic(session.topicId);
  const total = session.responses.length;
  const correct = session.responses.filter(response => response.correct).length;
  const percent = total ? Math.round(correct / total * 100) : 0;
  const subtopics = {};
  session.responses.forEach(response => {
    if (!subtopics[response.subtopic]) subtopics[response.subtopic] = {correct:0,total:0};
    subtopics[response.subtopic].total++;
    if (response.correct) subtopics[response.subtopic].correct++;
  });
  const subtopicStats = Object.entries(subtopics).map(([name, data]) => ({name, ...data, percent:Math.round(data.correct/data.total*100)}));
  const attempt = {
    id: `${topic.id}-${Date.now()}`,
    topicId: topic.id,
    topicTitle: topic.title,
    date: new Date().toISOString(),
    total,
    correct,
    percent,
    maxLevel: session.maxLevel,
    level: session.currentLevel,
    responses: session.responses,
    subtopicStats
  };
  progress.attempts.unshift(attempt);
  progress.attempts = progress.attempts.slice(0, 100);
  const stats = progress.topicStats[topic.id] || {correct:0,total:0,attempts:0,lastPercent:0,bestPercent:0};
  stats.attempts++;
  stats.lastPercent = percent;
  stats.bestPercent = Math.max(stats.bestPercent || 0, percent);
  progress.topicStats[topic.id] = stats;
  progress.activeSession = null;
  lastResult = attempt;
  reviewAttempt = attempt;
  currentTopicId = topic.id;
  currentScreen = 'results';
  saveProgress();
  renderApp();
}

function resultCategory(percent) {
  if (percent >= 80) return {label:'Dominado', text:'Has demostrado un buen dominio de este contenido.'};
  if (percent >= 50) return {label:'En proceso', text:'Vas avanzando; repasa los subtemas con errores y vuelve a practicar.'};
  return {label:'Pendiente de reforzar', text:'Conviene volver al resumen y repasar los conceptos antes de repetir el intento.'};
}

function renderResults() {
  const attempt = lastResult || progress.attempts[0];
  if (!attempt) { currentScreen = 'topics'; renderTopics(); return; }
  const category = resultCategory(attempt.percent);
  const wrong = attempt.responses.filter(response => !response.correct);
  const strong = attempt.subtopicStats.filter(item => item.percent >= 80);
  const needsWork = attempt.subtopicStats.filter(item => item.percent < 80);
  app.innerHTML = `
    <div class="toolbar"><button class="back-link" data-action="go-topics">← Volver a temas</button><span class="status-badge">Intento finalizado</span></div>
    <p class="eyebrow">Informe de resultados</p><h1 style="font-size:clamp(28px,4vw,42px);margin-bottom:9px">${escapeHTML(attempt.topicTitle)}</h1><p class="muted small">${new Date(attempt.date).toLocaleString('es-MX')}</p>
    <div class="results-grid" style="margin-top:18px"><section class="panel score-panel"><p class="eyebrow">Calificación final</p><div class="score-circle" style="--score:${attempt.percent}%"><strong>${attempt.percent}%</strong></div><h2>${escapeHTML(category.label)}</h2><p class="muted small">${escapeHTML(category.text)}</p><div class="metric-row"><span>Respuestas correctas</span><strong>${attempt.correct} / ${attempt.total}</strong></div><div class="metric-row"><span>Errores</span><strong>${attempt.total-attempt.correct}</strong></div><div class="metric-row"><span>Nivel máximo alcanzado</span><strong>${attempt.maxLevel} · ${formatLevel(attempt.maxLevel)}</strong></div><div class="metric-row"><span>Nivel actual guardado</span><strong>${attempt.level} · ${formatLevel(attempt.level)}</strong></div></section>
    <section class="panel" style="padding:23px"><p class="eyebrow">Análisis por subtema</p><h2 style="font-size:22px">Dónde estás avanzando</h2>${attempt.subtopicStats.map(item => `<div class="performance-item" style="margin:14px 0"><span>${escapeHTML(item.name)}</span><div class="progress-track"><div class="progress-fill" style="width:${item.percent}%"></div></div><span>${item.percent}%</span></div>`).join('')}<div class="metric-row"><span>Subtemas con mejor desempeño</span><strong>${strong.length}</strong></div><div class="metric-row"><span>Subtemas para repasar</span><strong>${needsWork.length}</strong></div></section></div>
    ${wrong.length ? `<section style="margin-top:24px"><div class="section-head"><div><p class="eyebrow">Retroalimentación</p><h2>Preguntas para revisar (${wrong.length})</h2><p>Las respuestas correctas y explicaciones quedan disponibles para repasar.</p></div><button class="btn btn-ghost" data-action="review-last">Revisar errores →</button></div><div class="review-list">${wrong.slice(0,3).map((item,index) => `<article class="review-item"><span class="muted">${index+1}. ${escapeHTML(item.subtopic)}</span><p>${escapeHTML(item.prompt)}</p><div class="correct-answer">Respuesta correcta: ${escapeHTML(item.answerText)}</div></article>`).join('')}${wrong.length>3?`<p class="muted small">Hay ${wrong.length-3} errores más en la revisión completa.</p>`:''}</div></section>` : `<div class="callout" style="margin-top:23px">¡Excelente! No hubo respuestas incorrectas en este intento. Para confirmar el aprendizaje, puedes realizar otro intento con preguntas distintas.</div>`}
    <div class="button-row" style="margin-top:25px"><button class="btn btn-primary" data-action="repeat-quiz" data-topic="${attempt.topicId}">Repetir intento</button><button class="btn btn-secondary" data-action="open-topic" data-topic="${attempt.topicId}">Volver al resumen</button><button class="btn btn-secondary" data-action="go-topics">Elegir otro tema</button></div>
  `;
}

function renderReview() {
  const attempt = reviewAttempt || lastResult;
  if (!attempt) { currentScreen = 'stats'; renderStats(); return; }
  const wrong = attempt.responses.filter(response => !response.correct);
  app.innerHTML = `<div class="toolbar"><button class="back-link" data-action="back-results">← Volver a resultados</button><span class="status-badge">Repaso de errores</span></div><p class="eyebrow">Aprender de cada respuesta</p><h1 style="font-size:clamp(28px,4vw,42px)">Revisión de errores</h1><p class="muted">${escapeHTML(attempt.topicTitle)} · ${wrong.length} respuestas por reforzar</p>${wrong.length ? `<div class="review-list" style="margin-top:20px">${wrong.map((item,index)=>`<article class="review-item"><span class="muted">Pregunta ${index+1} · ${escapeHTML(item.subtopic)} · Nivel ${item.level}</span><p><strong>${escapeHTML(item.prompt)}</strong></p><p>Tu respuesta: ${escapeHTML(item.responseText)}</p><div class="correct-answer">Respuesta correcta: ${escapeHTML(item.answerText)}</div><p>${escapeHTML(item.explanation)}</p><button class="btn btn-ghost" data-action="review-topic" data-topic="${attempt.topicId}">Repasar este tema →</button></article>`).join('')}</div>` : `<div class="empty-state"><div class="empty-icon">✓</div><h3>Sin errores que revisar</h3><p>Este intento quedó completamente correcto.</p></div>`}<div class="button-row" style="margin-top:22px"><button class="btn btn-primary" data-action="repeat-quiz" data-topic="${attempt.topicId}">Practicar de nuevo</button><button class="btn btn-secondary" data-action="back-results">Volver a resultados</button></div>`;
}

function renderStats() {
  const totalAttempts = progress.attempts.length;
  const total = progress.attempts.reduce((sum, attempt) => sum + attempt.total, 0);
  const correct = progress.attempts.reduce((sum, attempt) => sum + attempt.correct, 0);
  const percent = total ? Math.round(correct / total * 100) : 0;
  const mastered = TOPICS.filter(topic => topicStatus(topic.id) === 'Dominado').length;
  const inProgress = TOPICS.filter(topic => topicStatus(topic.id) === 'En proceso').length;
  const pending = TOPICS.filter(topic => topicStatus(topic.id) === 'Reforzar').length;
  app.innerHTML = `<div class="toolbar"><div><p class="eyebrow">Seguimiento personal</p><h1 style="font-size:clamp(29px,4vw,42px);margin:0">Mi progreso</h1><p class="muted small" style="margin:7px 0 0">Los resultados se almacenan en este navegador.</p></div><button class="btn btn-secondary" data-action="go-home">← Inicio</button></div>
    <div class="stats-strip"><article class="stat-card"><div class="stat-value">${totalAttempts}</div><div class="stat-label">Intentos completados</div></article><article class="stat-card"><div class="stat-value">${percent}%</div><div class="stat-label">Aciertos acumulados</div></article><article class="stat-card"><div class="stat-value">${mastered}</div><div class="stat-label">Temas dominados</div></article><article class="stat-card"><div class="stat-value">${progress.summariesViewed.length}</div><div class="stat-label">Resúmenes consultados</div></article></div>
    <div class="results-grid"><section class="panel" style="padding:22px"><p class="eyebrow">Estado de aprendizaje</p><h2 style="font-size:22px">Clasificación de temas</h2><div class="metric-row"><span>Dominados · 80% o más</span><strong>${mastered}</strong></div><div class="metric-row"><span>En proceso · 50% a 79%</span><strong>${inProgress}</strong></div><div class="metric-row"><span>Pendientes de reforzar · menos de 50%</span><strong>${pending}</strong></div><p class="muted small" style="margin:14px 0 0">La clasificación se calcula con los resultados acumulados de cada tema.</p></section><section class="panel" style="padding:22px"><p class="eyebrow">Dificultad adaptativa</p><h2 style="font-size:22px">Nivel actual por tema</h2>${TOPICS.map(topic=>`<div class="metric-row"><span>${escapeHTML(topic.code)} · ${escapeHTML(topic.title)}</span><strong class="level-badge level-${getLevel(topic.id)}">${getLevel(topic.id)} · ${formatLevel(getLevel(topic.id))}</strong></div>`).join('')}</section></div>
    <section style="margin-top:25px"><div class="section-head"><div><p class="eyebrow">Resultados por tema</p><h2>Tu avance</h2></div><button class="btn btn-ghost" data-action="go-topics">Seguir practicando →</button></div><div class="topic-grid">${TOPICS.map(topic=>`<article class="topic-card"><div class="topic-top"><span class="topic-code">${escapeHTML(topic.code)}</span><div><h3>${escapeHTML(topic.title)}</h3><p>${escapeHTML(topicStatus(topic.id))} · ${topicAttempts(topic.id).length} intentos</p></div></div><div class="progress-track"><div class="progress-fill" style="width:${topicPercent(topic.id)}%"></div></div><div class="topic-footer"><span class="small">${topicPercent(topic.id)}% de aciertos</span><button class="back-link" data-action="open-topic" data-topic="${topic.id}">Abrir →</button></div></article>`).join('')}</div></section>
    <section class="panel" style="padding:20px;margin-top:25px;box-shadow:none"><div class="section-head" style="margin:0 0 10px"><div><h3>Administrar datos</h3><p>Elimina los intentos, niveles y resúmenes guardados en este dispositivo.</p></div><button class="btn btn-danger" data-action="clear-progress">Borrar mi progreso</button></div><p class="muted small" style="margin:0">Esta acción solicita confirmación antes de borrar los datos locales.</p></section>
    ${totalAttempts ? `<section style="margin-top:25px"><div class="section-head"><div><p class="eyebrow">Historial</p><h2>Últimos intentos</h2></div></div><div class="review-list">${progress.attempts.slice(0,8).map(attempt=>`<article class="review-item"><div class="topic-footer"><strong>${escapeHTML(attempt.topicTitle)}</strong><span class="level-badge">${attempt.percent}%</span></div><p class="muted">${new Date(attempt.date).toLocaleString('es-MX')} · ${attempt.correct}/${attempt.total} aciertos · Nivel máximo ${attempt.maxLevel}</p><button class="back-link" data-action="open-attempt" data-attempt="${escapeHTML(attempt.id)}">Ver revisión →</button></article>`).join('')}</div></section>` : `<div class="empty-state" style="margin-top:25px"><div class="empty-icon">✦</div><h3>Aún no hay intentos</h3><p>Completa un quiz para comenzar a ver tus estadísticas.</p><button class="btn btn-primary" data-action="go-topics">Elegir un tema</button></div>`}
  `;
}

function continueSession() {
  if (!progress.activeSession || !getTopic(progress.activeSession.topicId)) return;
  currentTopicId = progress.activeSession.topicId;
  currentScreen = 'quiz';
  renderApp();
}

function handleAction(button) {
  const action = button.dataset.action;
  if (action === 'go-home') { currentScreen = 'home'; renderApp(); }
  else if (action === 'go-topics') { currentScreen = 'topics'; renderTopics(); updateNav(); }
  else if (action === 'go-stats') { currentScreen = 'stats'; renderStats(); updateNav(); }
  else if (action === 'start-first') { openTopic(TOPICS[0].id); }
  else if (action === 'continue-session') { continueSession(); }
  else if (action === 'open-group') { currentScreen = 'topics'; renderTopics(button.dataset.group); updateNav(); }
  else if (action === 'filter-group') { currentScreen = 'topics'; renderTopics(button.dataset.group === 'all' ? null : button.dataset.group); }
  else if (action === 'open-topic') { openTopic(button.dataset.topic); }
  else if (action === 'study-tab') { currentStudyTab = button.dataset.tab; flashcardFlipped = false; renderStudy(); }
  else if (action === 'flip-card') { flashcardFlipped = !flashcardFlipped; renderStudy(); }
  else if (action === 'card-prev') { flashcardIndex = Math.max(0, flashcardIndex - 1); flashcardFlipped = false; renderStudy(); }
  else if (action === 'card-next') { const topic = getTopic(currentTopicId); flashcardIndex = Math.min(topic.flashcards.length - 1, flashcardIndex + 1); flashcardFlipped = false; renderStudy(); }
  else if (action === 'start-quiz' || action === 'repeat-quiz') { startQuiz(button.dataset.topic); }
  else if (action === 'check-answer') { checkAnswer(); }
  else if (action === 'next-question') { nextQuestion(); }
  else if (action === 'exit-quiz') { if (confirm('¿Deseas salir del intento? Tu avance actual se conservará para que puedas continuarlo después.')) { currentScreen = 'home'; renderHome(); updateNav(); } }
  else if (action === 'review-last') { reviewAttempt = lastResult; currentScreen = 'review'; renderReview(); }
  else if (action === 'back-results') { currentScreen = 'results'; renderResults(); }
  else if (action === 'review-topic') { openTopic(button.dataset.topic); }
  else if (action === 'toggle-theme') { theme = theme === 'light' ? 'dark' : 'light'; document.documentElement.dataset.theme = theme; try { localStorage.setItem(THEME_KEY, theme); } catch (_) {} }
  else if (action === 'clear-progress') {
    if (confirm('¿Seguro que deseas borrar todos tus intentos, niveles y resúmenes consultados? Esta acción no se puede deshacer.')) {
      progress = freshProgress(); lastResult = null; reviewAttempt = null; saveProgress(); currentScreen = 'stats'; renderStats(); showNotice('Se borró el progreso guardado.');
    }
  }
  else if (action === 'open-attempt') {
    const attempt = progress.attempts.find(item => item.id === button.dataset.attempt);
    if (attempt) { reviewAttempt = attempt; lastResult = attempt; currentScreen = 'results'; renderResults(); }
  }
}

app.addEventListener('click', event => {
  const button = event.target.closest('[data-action]');
  if (!button || button.disabled) return;
  handleAction(button);
});

$('.topbar').addEventListener('click', event => {
  const button = event.target.closest('[data-action]');
  if (!button || button.disabled) return;
  event.preventDefault();
  handleAction(button);
});

// Inicia la pantalla y restaura la opción de continuar si había una sesión activa.
renderApp();
