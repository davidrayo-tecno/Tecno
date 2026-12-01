/*
 * RayoBlocks · 10 prácticas guiadas con Chispa (v2, diciembre 2026).
 * Cada práctica tiene: título, enunciado, reto extra, dos ayudas con pistas y una tercera que carga la solución.
 * «inicio» y «sol» construyen el proyecto de partida y el proyecto resuelto con las funciones de app.js (h).
 */
window.RBPracticas = function (h) {
  'use strict';
  var L = h.L, blk = h.blk, n = h.n, tx = h.tx, sub = h.sub, programa = h.programa, estado = h.estado, obj = h.obj, esc = h.esc;
  function proyecto(objetos, variables, mensajes) {
    return { formato: 'rayoblocks', version: 1, objetos: objetos, variables: variables || [], mensajes: mensajes || [] };
  }
  var cond = function (b) { return { block: b }; };
  var bandera = function () { return blk('event_whenflagclicked'); };
  var alRecibir = function (m) { return blk('event_whenbroadcastreceived', { BROADCAST: m }); };
  var emite = function (m) { return blk('event_broadcast', { BROADCAST: m }); };
  var espera = function (s) { return blk('control_wait', null, { DURATION: n(s) }); };
  var mueve = function (p) { return blk('motion_move', null, { STEPS: n(p) }); };
  var sayS = function (t, s) { return blk('looks_sayforsecs', null, { MESSAGE: tx(t), SECS: n(s) }); };
  var rep = function (veces, lista) { return blk('control_repeat', null, { TIMES: n(veces), SUBSTACK: sub(lista) }); };
  var sig = function (lista) { return blk('control_forever', null, { SUBSTACK: sub(lista) }); };
  var azar = function (a, b) { return blk('operator_random', null, { FROM: n(a), TO: n(b) }); };
  var variable = function (id) { return blk('data_variable', { VARIABLE: id }); };
  var mensajes = ['robot', 'pez', 'chispa2', 'robot2', 'pez2', 'fin'];

  return [
    /* 1 ─────────────────────────────────────────────── */
    {
      t: { es: 'Dos programas a la vez' },
      d: { es: 'Chispa hace dos cosas a la vez: avanza y cambia de disfraz. Cada cosa tiene su propio programa, y los dos empiezan al pulsar la <b>bandera verde</b>. Chispa debe mirar a la derecha (dirección 90).' },
      extra: { es: 'Añade un tercer programa que diga «¡Hago tres cosas a la vez!» durante 2 segundos.' },
      h: [
        { es: 'Cada «al hacer clic en la bandera verde» inicia un programa distinto. Los programas se ejecutan a la vez, no uno detrás de otro.' },
        { es: 'Programa 1: «al hacer clic en la bandera verde» → «repetir 10» con dentro «mover 10 pasos» y «esperar 0.2 segundos». Programa 2: «al hacer clic en la bandera verde» → «repetir 20» con dentro «siguiente disfraz» y «esperar 0.1 segundos».' }
      ],
      inicio: function () { return proyecto([esc(['Cielo']), obj('Chispa', { y: -40 })]); },
      sol: function () {
        return proyecto([esc(['Cielo']), obj('Chispa', { y: -40, bloques: estado([
          programa(30, 30, [bandera(), rep(10, [mueve(10), espera(0.2)])]),
          programa(330, 30, [bandera(), rep(20, [blk('looks_nextcostume'), espera(0.1)])])
        ]) })], [], mensajes);
      }
    },

    /* 2 ─────────────────────────────────────────────── */
    {
      t: { es: 'Volar y cantar' },
      d: { es: 'Chispa vuela sin parar de un lado a otro mientras suena un sonido cada segundo. Son dos tareas a la vez: <b>moverse</b> y <b>tocar sonido</b>. Que no se ponga boca abajo.' },
      extra: { es: 'Cambia el sonido por otro de la biblioteca (Salto, Campana o Tambor) y haz que suene cada medio segundo.' },
      h: [
        { es: 'Para repetir sin fin usa el bloque «por siempre». Para que Chispa no se ponga boca abajo, usa «fijar estilo de rotación a izquierda-derecha».' },
        { es: 'Programa 1: «por siempre» con «mover 5 pasos», «si toca un borde, rebotar» y «esperar 0.05 segundos». Programa 2: «por siempre» con «iniciar sonido Pop» y «esperar 1 segundo».' }
      ],
      inicio: function () { return proyecto([esc(['Cielo']), obj('Chispa', { y: 0 })]); },
      sol: function () {
        return proyecto([esc(['Cielo']), obj('Chispa', { y: 0, bloques: estado([
          programa(30, 30, [bandera(), blk('motion_setrotationstyle', { STYLE: 'left-right' }), sig([mueve(5), blk('motion_ifonedgebounce'), espera(0.05)])]),
          programa(330, 30, [bandera(), sig([blk('sound_play', { SOUND: 'Pop' }), espera(1)])])
        ]) })], [], mensajes);
      }
    },

    /* 3 ─────────────────────────────────────────────── */
    {
      t: { es: 'Contar mientras avanza' },
      d: { es: 'Mientras Chispa avanza 10 pasos cada segundo, una variable cuenta los segundos que van pasando. Crea una variable llamada <b>segundos</b> y muéstrala en el escenario. Al terminar, Chispa dice «¡Llegué!» y se detiene todo.' },
      extra: { es: 'Crea también la variable «pasos» y que aumente en 10 cada vez que Chispa avanza.' },
      h: [
        { es: 'Crea la variable «segundos» desde la categoría Variables. Un programa pone la variable a 0 y la hace subir con «cambiar segundos en 1». El otro hace avanzar a Chispa.' },
        { es: 'Programa 1: «al hacer clic en la bandera verde» → «poner segundos a 0» → «mostrar variable segundos» → «repetir 10» con «esperar 1 segundo» y «cambiar segundos en 1». Programa 2: «al hacer clic…» → «repetir 10» con «mover 10 pasos» y «esperar 1 segundo» → «decir ¡Llegué! durante 2 segundos» → «detener todos».' }
      ],
      inicio: function () { return proyecto([esc(['Cuadrícula XY']), obj('Chispa', { x: -200, y: -40 })], [{ id: 'var-segundos', nombre: 'segundos', valor: 0, monitor: true }], mensajes); },
      sol: function () {
        return proyecto([esc(['Cuadrícula XY']), obj('Chispa', { x: -200, y: -40, bloques: estado([
          programa(30, 30, [bandera(), blk('data_setvariableto', { VARIABLE: 'var-segundos' }, { VALUE: tx(0) }), blk('data_showvariable', { VARIABLE: 'var-segundos' }),
            rep(10, [espera(1), blk('data_changevariableby', { VARIABLE: 'var-segundos' }, { VALUE: n(1) })])]),
          programa(330, 30, [bandera(), rep(10, [mueve(10), espera(1)]), sayS('¡Llegué!', 2), blk('control_stop', { STOP_OPTION: 'all' })])
        ]) })], [{ id: 'var-segundos', nombre: 'segundos', valor: 0, monitor: true }], mensajes);
      }
    },

    /* 4 ─────────────────────────────────────────────── */
    {
      t: { es: 'Lluvia de Chispas' },
      d: { es: 'Cada segundo aparece un clon de Chispa en un lugar al azar de la parte de arriba. Cada clon cae hasta el suelo y desaparece. Chispa original se oculta al empezar. Son tareas a la vez: <b>crear clones</b> y <b>hacer caer</b> cada uno por su cuenta.' },
      extra: { es: 'Cambia el tamaño de cada clon con un número aleatorio entre 50 y 150 (bloque «fijar tamaño a»).' },
      h: [
        { es: 'El programa de Chispa original crea clones con «crear clon de mí mismo». Cada clon tiene su propio programa, que empieza con «al empezar como clon».' },
        { es: 'Clon: «al empezar como clon» → «ir a x: (número aleatorio entre -200 y 200) y: 170» → «mostrar» → «repetir 68» con «cambiar y en -5» y «esperar 0.05» → «eliminar este clon».' }
      ],
      inicio: function () { return proyecto([esc(['Cielo']), obj('Chispa', { y: -120, tam: 50 })]); },
      sol: function () {
        return proyecto([esc(['Cielo']), obj('Chispa', { y: -120, tam: 50, bloques: estado([
          programa(30, 30, [bandera(), blk('looks_hide')]),
          programa(330, 30, [bandera(), sig([espera(1), blk('control_create_clone_of', { CLONE_OPTION: '_myself_' })])]),
          programa(30, 300, [blk('control_start_as_clone'), blk('motion_gotoxy', null, { X: n(0, azar(-200, 200)), Y: n(170) }), blk('looks_show'),
            rep(68, [blk('motion_changeyby', null, { DY: n(-5) }), espera(0.05)]), blk('control_delete_this_clone')])
        ]) })], [], mensajes);
      }
    },

    /* 5 ─────────────────────────────────────────────── */
    {
      t: { es: 'Teclas y disfraces' },
      d: { es: 'Chispa se mueve con las flechas izquierda y derecha. Mientras tanto, cambia de disfraz sin parar, aunque no pulses nada. Son dos tareas a la vez: <b>escuchar el teclado</b> y <b>animarse</b>.' },
      extra: { es: 'Añade la flecha arriba: al pulsarla, Chispa sube 20 pasos con «sumar 20 a y», espera 0.3 segundos y baja otra vez.' },
      h: [
        { es: 'Cada tecla necesita su propio programa, que empieza con «al presionar tecla». La animación del disfraz va en otro programa aparte.' },
        { es: 'Programa 1: «al presionar tecla flecha derecha» → «sumar 10 a x». Programa 2: «al presionar tecla flecha izquierda» → «sumar -10 a x». Programa 3: «al hacer clic en la bandera verde» → «ir a x: 0 y: -100» → «por siempre» con «siguiente disfraz» y «esperar 0.2 segundos».' }
      ],
      inicio: function () { return proyecto([esc(['Campo']), obj('Chispa', { x: 0, y: -100 })]); },
      sol: function () {
        return proyecto([esc(['Campo']), obj('Chispa', { x: 0, y: -100, bloques: estado([
          programa(30, 30, [blk('event_whenkeypressed', { KEY: 'right arrow' }), blk('motion_changexby', null, { DX: n(10) })]),
          programa(30, 170, [blk('event_whenkeypressed', { KEY: 'left arrow' }), blk('motion_changexby', null, { DX: n(-10) })]),
          programa(330, 30, [bandera(), blk('motion_gotoxy', null, { X: n(0), Y: n(-100) }), sig([blk('looks_nextcostume'), espera(0.2)])])
        ]) })], [], mensajes);
      }
    },

    /* 6 ─────────────────────────────────────────────── */
    {
      t: { es: 'Un mensaje, varias respuestas' },
      d: { es: 'Chispa da una señal con el mensaje <b>salto</b>. Al recibirlo, el Robot salta y, a la vez, dice algo. Dos personajes reaccionan al mismo mensaje, cada uno con sus propias tareas.' },
      extra: { es: 'Usa «enviar salto y esperar» en Chispa: primero el Robot salta, y después Chispa dice «¡Otra vez!».' },
      h: [
        { es: 'Crea el mensaje «salto» con «enviar». El Robot empieza con «al recibir salto». Cada programa del Robot se ejecuta a la vez.' },
        { es: 'Chispa: «al hacer clic en la bandera verde» → «decir ¡Ya! durante 1 segundo» → «enviar salto». Robot, programa 1: «al recibir salto» → «cambiar y en 40» → «esperar 0.2 segundos» → «cambiar y en -40». Robot, programa 2: «al recibir salto» → «decir ¡Uy! durante 1 segundo».' }
      ],
      inicio: function () { return proyecto([esc(['Campo']), obj('Chispa', { x: -120, y: -60 }), obj('Robot', { x: 120, y: -60 })], [], mensajes); },
      sol: function () {
        return proyecto([esc(['Campo']), obj('Chispa', { x: -120, y: -60, bloques: estado([
          programa(30, 30, [bandera(), sayS('¡Ya!', 1), emite('salto')])
        ]) }), obj('Robot', { x: 120, y: -60, bloques: estado([
          programa(30, 250, [alRecibir('salto'), blk('motion_changeyby', null, { DY: n(40) }), espera(0.2), blk('motion_changeyby', null, { DY: n(-40) })]),
          programa(330, 250, [alRecibir('salto'), sayS('¡Uy!', 1)])
        ]) })], [], mensajes);
      }
    },

    /* 7 ─────────────────────────────────────────────── */
    {
      t: { es: 'Carrera con azar' },
      d: { es: 'Chispa y el Robot corren hacia la derecha a la vez. En cada vuelta avanzan un número de pasos al azar entre 1 y 5. Cada uno repite hasta pasar de <b>x = 200</b> y entonces dice «¡Llegué!».' },
      extra: { es: 'Crea la variable «ganador». Al llegar, si «ganador» vale 0, pon 1 y di «¡Gané!»; si no, di «¡Llegué tarde!». Usa «si… si no».' },
      h: [
        { es: 'El bloque «repetir hasta que» repite sus bloques hasta que la condición sea verdadera. La condición es «posición x > 200», con «posición x» de Movimiento.' },
        { es: 'Chispa: «al hacer clic en la bandera verde» → «ir a x: -200 y: 60» → «repetir hasta que (posición x > 200)» con «mover (número aleatorio entre 1 y 5) pasos» y «esperar 0.1 segundos» → «decir ¡Llegué! durante 2 segundos». El Robot, igual, pero con «ir a x: -200 y: -60».' }
      ],
      inicio: function () { return proyecto([esc(['Campo']), obj('Chispa', { x: -200, y: 60 }), obj('Robot', { x: -200, y: -60 })], [], mensajes); },
      sol: function () {
        var carrera = function (y) {
          return [bandera(), blk('motion_gotoxy', null, { X: n(-200), Y: n(y) }),
            blk('control_repeat_until', null, { CONDITION: cond(blk('operator_gt', null, { OPERAND1: tx('', blk('motion_xposition')), OPERAND2: tx(200) })),
              SUBSTACK: sub([blk('motion_move', null, { STEPS: n(1, azar(1, 5)) }), espera(0.1)]) }),
            sayS('¡Llegué!', 2)];
        };
        return proyecto([esc(['Campo']), obj('Chispa', { x: -200, y: 60, bloques: estado([programa(30, 30, carrera(60))]) }),
          obj('Robot', { x: -200, y: -60, bloques: estado([programa(30, 30, carrera(-60))]) })], [], mensajes);
      }
    },

    /* 8 ─────────────────────────────────────────────── */
    {
      t: { es: 'Te atrapé' },
      d: { es: 'El Robot se mueve sin parar y rebota en los bordes. Chispa suma un punto en la variable <b>puntos</b> cada vez que lo toca. Hay que contar cada toque una sola vez.' },
      extra: { es: 'Haz que el Robot cambie de disfraz cada vez que rebota en un borde.' },
      h: [
        { es: 'Si Chispa sigue tocando al Robot, el «si» se repetiría muchas veces. Hay que esperar a que dejen de tocarse antes de volver a contar.' },
        { es: 'Chispa: «por siempre» → «si ¿tocando Robot? entonces» → «cambiar puntos en 1», «decir ¡Te atrapé! durante 1 segundo», «esperar hasta que no ¿tocando Robot?».' }
      ],
      inicio: function () { return proyecto([esc(['Campo']), obj('Chispa', { x: -100, y: -60 }), obj('Robot', { x: 100, y: 60 })], [{ id: 'var-puntos', nombre: 'puntos', valor: 0, monitor: true }], mensajes); },
      sol: function () {
        return proyecto([esc(['Campo']), obj('Chispa', { x: -100, y: -60, bloques: estado([
          programa(30, 250, [bandera(), blk('data_setvariableto', { VARIABLE: 'var-puntos' }, { VALUE: tx(0) }), blk('data_showvariable', { VARIABLE: 'var-puntos' }),
            sig([blk('control_if', null, { CONDITION: cond(blk('sensing_touchingobject', { TOUCHINGOBJECTMENU: 'Robot' })), SUBSTACK: sub([
              blk('data_changevariableby', { VARIABLE: 'var-puntos' }, { VALUE: n(1) }), sayS('¡Te atrapé!', 1),
              blk('control_wait_until', null, { CONDITION: cond(blk('operator_not', null, { OPERAND: cond(blk('sensing_touchingobject', { TOUCHINGOBJECTMENU: 'Robot' })) })) })]) })])])
        ]) }), obj('Robot', { x: 100, y: 60, bloques: estado([
          programa(30, 30, [bandera(), sig([mueve(5), blk('motion_ifonedgebounce'), espera(0.05)])])
        ]) })], [{ id: 'var-puntos', nombre: 'puntos', valor: 0, monitor: true }], mensajes);
      }
    },

    /* 9 ─────────────────────────────────────────────── */
    {
      t: { es: 'Espectáculo de luz' },
      d: { es: 'Chispa cambia de color, crece y se encoge, y se mueve por el escenario. Cada cosa va en su programa y todas ocurren a la vez. Con la <b>barra espaciadora</b> se quitan los efectos.' },
      extra: { es: 'Haz que, al pulsar la flecha arriba, Chispa cambie de disfraz tres veces seguidas.' },
      h: [
        { es: 'El efecto de color se cambia con «sumar al efecto color» dentro de un «por siempre». El tamaño se cambia con «cambiar tamaño en».' },
        { es: 'Programa 1: «por siempre» → «sumar al efecto color 5» y «esperar 0.1 segundos». Programa 2: «repetir 10» con «cambiar tamaño en 5» y «esperar 0.2», y después «repetir 10» con «cambiar tamaño en -5». Programa 3: «por siempre» con «mover 3 pasos», rebotar y esperar.' }
      ],
      inicio: function () { return proyecto([esc(['Cielo']), obj('Chispa', { x: 0, y: -40 })]); },
      sol: function () {
        return proyecto([esc(['Cielo']), obj('Chispa', { x: 0, y: -40, bloques: estado([
          programa(30, 30, [bandera(), blk('looks_seteffectto', { EFFECT: 'color' }, { VALUE: n(0) }), sig([blk('looks_changeeffectby', { EFFECT: 'color' }, { CHANGE: n(5) }), espera(0.1)])]),
          programa(330, 30, [bandera(), rep(10, [blk('looks_changesizeby', null, { CHANGE: n(5) }), espera(0.2)]), rep(10, [blk('looks_changesizeby', null, { CHANGE: n(-5) }), espera(0.2)])]),
          programa(630, 30, [bandera(), blk('motion_setrotationstyle', { STYLE: 'left-right' }), sig([mueve(3), blk('motion_ifonedgebounce'), espera(0.05)])]),
          programa(30, 250, [blk('event_whenkeypressed', { KEY: 'space' }), blk('looks_cleargraphiceffects')])
        ]) })], [], mensajes);
      }
    },

    /* 10 ────────────────────────────────────────────── */
    {
      t: { es: 'Gran final: diálogo de personajes' },
      d: { es: 'Chispa, el Robot y el Pez mantienen un diálogo. Cada uno habla cuando le toca, y se pasan el turno con mensajes. Mientras habla, cada personaje sigue con sus propias tareas: Chispa cambia de disfraz, el Robot sube y baja, y el Pez nada de un lado a otro. El resultado final es el diálogo completo.' },
      extra: { es: 'Añade un cuarto personaje, la Pelota, que diga la última frase. Usa «enviar … y esperar» para que el diálogo siga el orden sin solaparse.' },
      h: [
        { es: 'Cada personaje escucha su propio mensaje con «al recibir». Cuando termina de hablar, envía el mensaje del siguiente turno. Así el orden del diálogo está en los mensajes.' },
        { es: 'Chispa: «al hacer clic en la bandera verde» → «decir Hola, soy Chispa durante 2 segundos» → «enviar robot». Robot: «al recibir robot» → «decir Bip bop… durante 2 segundos» → «enviar pez». Pez: «al recibir pez» → «decir ¡Glub!… durante 2 segundos» → «enviar chispa2». Y así sigue hasta «enviar fin».' }
      ],
      inicio: function () { return proyecto([esc(['Cielo']), obj('Chispa', { x: -150, y: 40 }), obj('Robot', { x: 0, y: -100, tam: 70 }), obj('Pez', { x: 150, y: 40, tam: 70 })], [], mensajes); },
      sol: function () {
        return proyecto([esc(['Cielo']),
          obj('Chispa', { x: -150, y: 40, bloques: estado([
            programa(30, 30, [bandera(), sayS('Hola, soy Chispa.', 2), emite('robot')]),
            programa(330, 30, [alRecibir('chispa2'), sayS('¡Vamos a bailar!', 2), emite('robot2')]),
            programa(630, 30, [alRecibir('fin'), sayS('¡Gracias por el show!', 2)]),
            programa(30, 250, [bandera(), sig([blk('looks_nextcostume'), espera(0.3)])])
          ]) }),
          obj('Robot', { x: 0, y: -100, tam: 70, bloques: estado([
            programa(30, 30, [alRecibir('robot'), sayS('Bip bop, soy el Robot. ¿Qué hacemos?', 2), emite('pez')]),
            programa(330, 30, [alRecibir('robot2'), sayS('¡Yo bailo con los brazos!', 2), emite('pez2')]),
            programa(630, 30, [bandera(), sig([blk('motion_changeyby', null, { DY: n(5) }), espera(0.1), blk('motion_changeyby', null, { DY: n(-5) }), espera(0.1)])])
          ]) }),
          obj('Pez', { x: 150, y: 40, tam: 70, bloques: estado([
            programa(30, 30, [alRecibir('pez'), sayS('¡Glub! Yo quiero nadar.', 2), emite('chispa2')]),
            programa(330, 30, [alRecibir('pez2'), sayS('¡Y yo muevo la cola!', 2), emite('fin')]),
            programa(630, 30, [bandera(), blk('motion_setrotationstyle', { STYLE: 'left-right' }), sig([mueve(2), blk('motion_ifonedgebounce'), espera(0.05)])])
          ]) })], [], mensajes);
      }
    }
  ];
};
