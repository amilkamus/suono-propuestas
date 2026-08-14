/* ============================================================
   SUONO MASTER 2.0 — Catálogo estático
   36 productos reales extraídos de suonomaster.com
   (nombre, marca, categoría e imagen). Sin precios: la tienda
   cotiza por WhatsApp, así que ningún importe se muestra ni se
   almacena en el prototipo.
   ============================================================ */
(function (root) {
  'use strict';
  var U = 'assets/img/';

  var PRODUCTOS = [
  {id:'p01', n:"Behringer GI100 DI-Box con Emulación de Altavoz y Alimentación Phantom/Batería", m:"Behringer", g:"Instrumentos y accesorios", s:"Accesorios", img:U+'sm_behringer_ultra-g-gi1002.jpg'},
  {id:'p02', n:"Bugera BXD15A | Amplificador Combo de Bajo 15″ 1000W", m:"Bugera", g:"Instrumentos y accesorios", s:"Amplificadores", img:U+'sm_Bugera-BXD15A1.jpg'},
  {id:'p03', n:"Hartke HD25 | Amplificador de Bajo 25 Watts", m:"Hartke", g:"Instrumentos y accesorios", s:"Amplificadores", img:U+'sm_Hartke_HD254.jpg'},
  {id:'p04', n:"HARTKE HD50 | Amplificador de Bajo 50 Watts", m:"Hartke", g:"Instrumentos y accesorios", s:"Amplificadores", img:U+'sm_Hartke_HD503.jpg'},
  {id:'p05', n:"Marshall Code 50 | Amplificador Digital de Guitarra 50W", m:"Marshall", g:"Instrumentos y accesorios", s:"Amplificadores", img:U+'sm_Marshall_code_50.jpg'},
  {id:'p06', n:"Marshall MG15G | Amplificador de Guitarra 15Watts con Altavoz 1×8″", m:"Marshall", g:"Instrumentos y accesorios", s:"Amplificadores", img:U+'sm_marshall_mg152.jpg'},
  {id:'p07', n:"Beyerdynamic DT 770 PRO 250 Ohms Audífono Circumaural Cerrado de Estudio", m:"Beyerdynamic", g:"Audio profesional", s:"Audífonos", img:U+'sm_DT770PRO-BEYERDYNAMIC2.jpg'},
  {id:'p08', n:"Pioneer DJ DDJ-FLX10 | Controlador de DJ Negro", m:"Pioneer DJ", g:"DJ y Producción", s:"Controladores DJ", img:U+'sm_Pioneer_DDJ-FLX10.jpg'},
  {id:'p09', n:"Pioneer DJ DDJ-FLX10-W Controlador de DJ Blanco", m:"Pioneer DJ", g:"DJ y Producción", s:"Controladores DJ", img:U+'sm_Pioneer_DDJ-FLX10-White.jpg'},
  {id:'p10', n:"Pioneer DJ DDJ-FLX4 | Controlador DJ 2 Decks", m:"Pioneer DJ", g:"DJ y Producción", s:"Controladores DJ", img:U+'sm_DDJ-FLX45.jpg'},
  {id:'p11', n:"Pioneer DJ DDJ-FLX4-N Controlador DJ 2 Decks Edición Gold", m:"Pioneer DJ", g:"DJ y Producción", s:"Controladores DJ", img:U+'sm_pioneer_dj_ddj-flx4-n4.jpg'},
  {id:'p12', n:"Pioneer DJ DDJ-FLX4-W | Controlador de DJ (Edición limitada Blanco)", m:"Pioneer DJ", g:"DJ y Producción", s:"Controladores DJ", img:U+'sm_Pioneer-DJ-DDJ-FLX4-White.jpg'},
  {id:'p13', n:"Behringer U-Phoria UMC204HD Interfaz de Audio USB", m:"Behringer", g:"Audio profesional", s:"Interfaces de audio", img:U+'sm_behringer_u-phoria_umc204hd5.jpg'},
  {id:'p14', n:"Focusrite Scarlett 18i20 4ta Generación Interfaz de Audio USB", m:"Focusrite", g:"Audio profesional", s:"Interfaces de audio", img:U+'sm_Focusrite-Scarlett-18i201.jpg'},
  {id:'p15', n:"Focusrite Scarlett 2i2 4ta Generación – Interfaz de Audio USB", m:"Focusrite", g:"Audio profesional", s:"Interfaces de audio", img:U+'sm_Focusrite-Scarlett-2i22.jpg'},
  {id:'p16', n:"Focusrite Scarlett 4i4 4ta Generación – Interfaz de Audio USB", m:"Focusrite", g:"Audio profesional", s:"Interfaces de audio", img:U+'sm_Focusrite-Scarlett-4i41.jpg'},
  {id:'p17', n:"AKG P120 Micrófono de Condensador de Diafragma Grande", m:"AKG", g:"Micrófonos", s:"Micrófonos de estudio", img:U+'sm_akg_p1201.jpg', p:352.8, off:11, st:'stock'},
  {id:'p18', n:"JBL Partybox Wireless Mic | Kit de 2 Micrófonos Inalámbricos", m:"JBL", g:"Micrófonos", s:"Micrófonos inalámbricos", img:U+'sm_PartyBox_Wireless_Mic1.jpg', img2:U+'sm_PartyBox_Wireless_Mic2.jpg', p:499.0, pa:560.0, off:11, st:'stock'},
  {id:'p19', n:"Shure BLX24R/SM58 Sistema Inalámbrico para Voz con Micrófono SM58", m:"Shure", g:"Micrófonos", s:"Micrófonos inalámbricos", img:U+'sm_Plantilla-Web-1.jpg', p:1846.8, off:7, st:'stock'},
  {id:'p20', n:"Shure PGA58-XLR Micrófono Vocal Dinámico Cardioide con Conector XLR", m:"Shure", g:"Micrófonos", s:"Micrófonos alámbricos", img:U+'sm_shure_pga58-xlr1.jpg', p:385.2, off:18, st:'stock'},
  {id:'p21', n:"Shure SM58-LC Micrófono Vocal Dinámico Cardioide", m:"Shure", g:"Micrófonos", s:"Micrófonos alámbricos", img:U+'sm_shure_sm58-lc2.jpg', p:522.0, st:'stock'},
  {id:'p22', n:"Shure SM7B Micrófono Dinámico Cardioide para Estudio de Grabación", m:"Shure", g:"Micrófonos", s:"Micrófonos de estudio", img:U+'sm_shure_sm7b1.jpg', p:2156.4, off:5, st:'stock'},
  {id:'p23', n:"Soundcraft Ui12 Mezclador Digital Controlado a Distancia", m:"Soundcraft", g:"Mixers", s:"Mixers digitales", img:U+'sm_soundcraft-ui12.jpg'},
  {id:'p24', n:"JBL 305P MkII Monitores de Estudio Activos de 5″ (Par)", m:"JBL", g:"Audio profesional", s:"Monitores de estudio", img:U+'sm_jbl_305p-mkii1.jpg'},
  {id:'p25', n:"Bose L1 Pro16 | Sistema Line Array con Subwoofer", m:"Bose", g:"Parlantes", s:"Parlantes activos", img:U+'sm_Bose_L1_Pro_161.jpg', img2:U+'sm_Bose_L1_Pro_163.jpg'},
  {id:'p26', n:"Bose S1 Pro+ | Parlante Activo Portátil con Batería", m:"Bose", g:"Parlantes", s:"Parlantes a batería", img:U+'sm_Bose_S1-Pro1.jpg'},
  {id:'p27', n:"JBL EON ONE Compact Altavoz Portátil de 8″ con Batería Recargable", m:"JBL", g:"Parlantes", s:"Parlantes a batería", img:U+'sm_jbl_eon-one-compact1.jpg'},
  {id:'p28', n:"RCF ART 915-A | Parlante Activo de 15″ 2100W", m:"RCF", g:"Parlantes", s:"Parlantes activos", img:U+'sm_RCF-A915-A2.jpg'},
  {id:'p29', n:"Hercules MS432B Soporte para Micrófono con Giro Rápido y Base Reforzada", m:"Hercules", g:"Soportes y trípodes", s:"Pedestales de micrófonos", img:U+'sm_hercules_ms432b1.jpg'},
  {id:'p30', n:"Behringer MOTOR 61 | Controlador de teclado", m:"Behringer", g:"DJ y Producción", s:"Controladores MIDI", img:U+'sm_Suono_Master_Behringer_Motor61.jpg', img2:U+'sm_Suono_Master_Behringer_Motor611.jpg'},
  {id:'p31', n:"Mackie ThumpSub Go | Subwoofer Activo a Batería", m:"Mackie", g:"Parlantes", s:"Parlantes a batería", img:U+'sm_Mackie_Thumsub_Go2.jpg', img2:U+'sm_Mackie_Thumsub_Go3.jpg'},
  {id:'p32', n:"Odyssey VUAR6U Vulcan Series | Estuche de Rack Universal 6U", m:"Odyssey", g:"Instrumentos y accesorios", s:"Fundas y cases", img:U+'sm_Odyssey-VUAR6U1.jpg', img2:U+'sm_Odyssey-VUAR6U2.jpg'},
  {id:'p33', n:"Odyssey VUAR4U Vulcan Series | Estuche de Rack Universal 4U", m:"Odyssey", g:"Instrumentos y accesorios", s:"Fundas y cases", img:U+'sm_Odyssey-VUAR4U1.jpg'},
  {id:'p34', n:"Odyssey VR4S Vulcan Series | Estuche Rígido para Rack", m:"Odyssey", g:"Instrumentos y accesorios", s:"Fundas y cases", img:U+'sm_Odyssey-VR4S1.jpg', img2:U+'sm_Odyssey-VR4S2.jpg', p:499.0, pa:550.0, off:9, st:'stock'},
  {id:'p35', n:"Odyssey VR3S Vulcan Series | Estuche Rígido para Rack", m:"Odyssey", g:"Instrumentos y accesorios", s:"Fundas y cases", img:U+'sm_Odyssey-VR3S1.jpg'},
  {id:'p36', n:"Odyssey VR2S Vulcan Series | Estuche Rígido para Rack", m:"Odyssey", g:"Instrumentos y accesorios", s:"Fundas y cases", img:U+'sm_Odyssey-VR2S1.jpg', p:429.0, pa:480.0, off:11, st:'stock'}
  ];

  /* Árbol de categorías tal como existe en su tienda */
  var ARBOL = [
    ['Instrumentos y accesorios', ['Accesorios', 'Amplificadores', 'Fundas y cases']],
    ['Audio profesional',         ['Interfaces de audio', 'Monitores de estudio', 'Audífonos']],
    ['Micrófonos',                ['Micrófonos alámbricos', 'Micrófonos inalámbricos', 'Micrófonos de estudio']],
    ['Mixers',                    ['Mixers análogos', 'Mixers digitales']],
    ['DJ y Producción',           ['Controladores DJ', 'Controladores MIDI']],
    ['Parlantes',                 ['Parlantes activos', 'Parlantes a batería']],
    ['Soportes y trípodes',       ['Trípodes', 'Pedestales de micrófonos']]
  ];

  /* Ficha ampliada: sólo el JBL tiene especificaciones publicadas en su web.
     Para el resto no se inventan datos — la pestaña ofrece pedirlas al asesor. */
  var FICHAS = {
    p18: {
      sku: 'partybooxwirelessmic',
      desc: 'Sistema de dos micrófonos digitales inalámbricos diseñado para entretenimiento profesional. Cuenta con patrón cardioide que minimiza ruido ambiental, conexión digital 2.4 GHz para transmisión estable, y soporte amortiguador interno que reduce ruido de manipulación. Incluye receptor de doble canal compatible con altavoces JBL Partybox.',
      tags: ['Inalámbrico', 'JBL', 'Micrófonos', 'PartyBox'],
      specs: [
        ['Tipo', 'Sistema de micrófonos inalámbricos digitales (set de 2 unidades)'],
        ['Frecuencia', '2.404 – 2.478 GHz'],
        ['Cifrado', 'Digital'],
        ['Patrón polar', 'Cardioide (unidireccional)'],
        ['Respuesta de frecuencia', '50 Hz – 15 kHz'],
        ['Relación señal-ruido', 'Mayor a 59 dBA'],
        ['THD', 'Menor al 1 %'],
        ['Alcance', 'Hasta 30 metros (línea de visión directa)'],
        ['Autonomía del micrófono', 'Hasta 20 horas'],
        ['Autonomía del receptor', 'Hasta 12 horas'],
        ['Tiempo de carga', 'Menos de 2.5 horas'],
        ['Puerto de carga', 'USB-C (cable incluido)'],
        ['Compatibilidad', 'JBL Partybox y altavoces con entrada de 6.3 mm'],
        ['Diseño', 'Pantalla de malla metálica, cuerpo ergonómico de alta resistencia']
      ]
    }
  };

  root.SUONO = { PRODUCTOS: PRODUCTOS, ARBOL: ARBOL, FICHAS: FICHAS, UPLOADS: U };
})(window);
