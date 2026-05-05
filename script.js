
// ============================================================
// MAR5 — Lead capture → Google Sheets
// ─────────────────────────────────────────────────────────────
// CONFIGURACIÓN:
//   1. Abrí el archivo google-apps-script.js y seguí los pasos
//      que están comentados al inicio del archivo.
//   2. En Google Apps Script: Implementar → Nueva implementación →
//      Aplicación web → Ejecutar como: yo → Acceso: cualquier usuario.
//   3. Copiá la URL de la implementación (termina en /exec).
//   4. Pegá esa URL en SCRIPT_URL aquí abajo (reemplazá el string).
//
// Campos que recibe el script: { nombre, email, whatsapp, empresa, origen, idioma }
// ============================================================
const MAR5_LOGO_SVG = `<svg viewBox="0 0 548.03 148" style="height:.82em;width:auto;vertical-align:middle;display:inline-block;margin:0 2px -3px" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><defs><linearGradient id="cl1" x1="201.88" y1="130.23" x2="201.88" y2="61.12" gradientUnits="userSpaceOnUse"><stop offset=".27" stop-color="#1d3db2"/><stop offset=".9" stop-color="#2d76e0"/></linearGradient><linearGradient id="cl2" x1="259.02" y1="129.26" x2="259.02" y2="76.24" gradientUnits="userSpaceOnUse"><stop offset=".27" stop-color="#1d3db2"/><stop offset=".9" stop-color="#2d76e0"/></linearGradient><linearGradient id="cl3" x1="341.34" y1="130.23" x2="341.34" y2="61.12" gradientUnits="userSpaceOnUse"><stop offset=".27" stop-color="#1d3db2"/><stop offset=".9" stop-color="#2d76e0"/></linearGradient><linearGradient id="cl4" x1="-6444.5" y1="129.57" x2="-6444.5" y2="71.38" gradientTransform="translate(-6027.02) rotate(-180) scale(1 -1)" gradientUnits="userSpaceOnUse"><stop offset=".27" stop-color="#1d3db2"/><stop offset=".9" stop-color="#2d76e0"/></linearGradient><radialGradient id="cr1" cx="520.91" cy="32.72" r="90.96" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#f4971e"/><stop offset=".54" stop-color="#2d76e0"/><stop offset="1" stop-color="#1d3db2"/></radialGradient><linearGradient id="cl5" x1="2261.29" y1="5036.17" x2="2366.69" y2="5036.17" gradientTransform="translate(-5431.75 170.59) rotate(-66.34)" gradientUnits="userSpaceOnUse"><stop offset=".27" stop-color="#1d3db2"/><stop offset=".9" stop-color="#2d76e0"/></linearGradient><linearGradient id="cl6" x1="34.77" y1="14.11" x2="34.77" y2="129.35" gradientUnits="userSpaceOnUse"><stop offset=".27" stop-color="#1d3db2"/><stop offset=".9" stop-color="#2d76e0"/></linearGradient><radialGradient id="cr2" cx="2308.05" cy="5009.95" r="77.16" gradientTransform="translate(-5433.57 169.71) rotate(-66.34)" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#f4971e"/><stop offset=".54" stop-color="#2d76e0"/><stop offset="1" stop-color="#1d3db2"/></radialGradient><radialGradient id="cr3" cx="2411.09" cy="4598.34" r="112.99" gradientTransform="translate(-5109.03 -39.2) rotate(-61.9)" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#f4971e"/><stop offset=".54" stop-color="#2d76e0"/><stop offset="1" stop-color="#1d3db2"/></radialGradient></defs><text fill="#f4971e" font-size="21.36" font-family="Arial,sans-serif" font-weight="700" transform="translate(531.65 40.21) scale(.58)">®</text><path fill="url(#cl1)" d="M238.53,126.04h-16.16V39.75c-4.62.1-9.28.58-14,1.44-4.71.87-9.07,2.48-13.06,4.83-3.99,2.36-7.22,5.75-9.67,10.17-2.45,4.43-3.68,10.2-3.68,17.32v52.53h-16.74v-52.67c0-7.98,1.2-14.77,3.61-20.35,2.41-5.58,5.65-10.2,9.74-13.85,4.09-3.66,8.68-6.52,13.78-8.59,5.1-2.07,10.41-3.51,15.95-4.33,5.53-.82,10.94-1.23,16.23-1.23h14v101.01Z"/><path fill="url(#cl2)" d="M295.68,126.04h-16.16v-62.77c-4.62.1-9.28.58-14,1.44-4.71.87-9.07,2.48-13.06,4.83-3.99,2.36-7.22,5.75-9.67,10.17-2.45,4.43-3.68,10.2-3.68,17.32v29h-16.74v-29.15c0-7.98,1.2-14.77,3.61-20.35,2.41-5.58,5.65-10.2,9.74-13.85,4.09-3.66,8.68-6.52,13.78-8.59,5.1-2.07,10.41-3.51,15.95-4.33,5.53-.82,10.94-1.23,16.23-1.23h14v77.49Z"/><path fill="url(#cl3)" d="M372.29,89.25v36.8h-61.54c-.67-9.43-.17-17.22,1.52-23.38,1.68-6.16,4.18-11.06,7.5-14.72,3.32-3.65,6.73-6.58,10.84-8.64,4.03-2.02,4.98-2.47,9.5-3.05,4.52-.58,8.8-.87,12.84-.87-2.12-3.37-4.86-5.89-8.23-7.58-3.37-1.68-6.9-2.81-10.61-3.39-3.7-.58-7.14-.91-10.32-1.01h-13.42v-14.86h14.14c5.67.1,11.33.72,16.96,1.88,5.63,1.15,10.75,3.2,15.37,6.13,4.62,2.94,8.34,7.05,11.18,12.34,2.84,5.29,4.26,12.07,4.26,20.35ZM326.62,111.32h29.8v-21.79c-12.03.1-16.57,1.68-21.86,4.76-5.29,3.08-7.94,8.76-7.94,17.03Z"/><path fill="url(#cl4)" d="M387,126.04l-.47-24.55c0-8.27,1.42-15.05,4.26-20.35,2.84-5.29,6.57-9.4,11.18-12.34,4.62-2.93,9.74-4.98,15.37-6.13,5.63-1.15,11.28-1.78,16.96-1.88h14.14v14.86h-13.42c-3.17.1-6.61.43-10.32,1.01-3.7.58-7.24,1.71-10.61,3.39-3.37,1.68-6.37,4.06-8.23,7.58-3.7,7.01-3.46,14.14-3.46,14.14l.47,24.26h-15.87Z"/><path fill="url(#cr1)" d="M464.09,76.11c-.77-9.23-.48-16.96.87-23.16,1.35-6.21,3.44-11.18,6.28-14.94,2.84-3.75,6.16-6.59,9.96-8.51,3.8-1.92,7.84-3.2,12.12-3.82,4.28-.62,8.54-.94,12.77-.94h15.73v15.58h-12.27c-6.83,0-12.24.48-16.23,1.44-3.99.96-6.95,2.33-8.87,4.11-1.93,1.78-3.2,3.95-3.82,6.49-.63,2.55-.94,5.36-.94,8.44,3.75.1,7.79.41,12.12.94,4.33.53,8.22,1.47,11.69,2.81,5.96,2.31,10.61,5.84,13.92,10.61,3.32,4.76,4.98,10.89,4.98,18.4s-1.66,13.66-4.98,18.47c-3.32,4.81-7.79,8.35-13.42,10.61-5.63,2.26-11.9,3.39-18.83,3.39h-36.73v-15.44h38.31c6.64,0,11.71-1.49,15.22-4.47,3.51-2.98,5.27-6.83,5.27-11.54,0-5.87-1.97-10.41-5.92-13.64-3.95-3.22-9.91-4.83-17.89-4.83h-19.34Z"/><path fill="url(#cl5)" d="M123.79,119.75l-11.1,11.1-10.55-10.55c-3.99-3.99-7.76-8.38-11.32-13.17-3.55-4.79-6.47-9.88-8.76-15.29-2.28-5.4-3.59-11.02-3.92-16.86-.32-5.84.71-11.77,3.1-17.79,2.4-6.02,6.6-12.04,12.62-18.06l21.98-21.98,12.62,12.62-21.87,21.87c-5.37,5.37-8.79,10.64-10.28,15.83-1.49,5.19-1.61,10.17-.38,14.96,1.23,4.79,3.3,9.29,6.2,13.49,2.9,4.21,6.06,8.09,9.47,11.64l12.19,12.19Z"/><path fill="url(#cl6)" d="M14.26,28.25l11.1-11.1,10.55,10.55c3.99,3.99,7.76,8.38,11.32,13.17,3.55,4.79,6.47,9.88,8.76,15.29,2.28,5.4,3.59,11.02,3.92,16.86.32,5.84-.71,11.77-3.1,17.79-2.4,6.02-6.6,12.04-12.62,18.06l-21.98,21.98-12.62-12.62,21.87-21.87c5.37-5.37,8.79-10.64,10.28-15.83,1.49-5.19,1.61-10.17.38-14.96-1.23-4.79-3.3-9.29-6.2-13.49-2.9-4.21-6.06-8.09-9.47-11.64l-12.19-12.19Z"/><path fill="url(#cr2)" d="M71.11,148h-15.69v-14.92c0-5.64.44-11.41,1.31-17.31.87-5.9,2.41-11.56,4.62-17,2.21-5.44,5.26-10.33,9.16-14.69,3.9-4.36,8.82-7.82,14.77-10.39,5.95-2.56,13.18-3.85,21.69-3.85h31.08v17.85h-30.93c-7.59,0-13.74,1.31-18.46,3.92-4.72,2.62-8.33,6.05-10.85,10.31-2.51,4.26-4.23,8.9-5.15,13.92-.92,5.03-1.44,10-1.54,14.92v17.23Z"/><path fill="url(#cr3)" d="M66.93,0h15.69v14.92c0,5.64-.44,11.41-1.31,17.31-.87,5.9-2.41,11.56-4.62,17-2.21,5.44-5.26,10.33-9.16,14.69-3.9,4.36-8.82,7.82-14.77,10.39-5.95,2.56-13.18,3.85-21.69,3.85H0v-17.85h30.93c7.59,0,13.74-1.31,18.46-3.92,4.72-2.62,8.33-6.05,10.85-10.31,2.51-4.26,4.23-8.9,5.15-13.92.92-5.03,1.44-10,1.54-14.92V0Z"/></svg>`;

const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzj6k7euIVgUoqoVm1lpMAE6g7OC0OxJcQcORK13upkAv10m-25Z73mhfaMXAcs5WJK/exec';

function sendLead(email, origen) {
  if (!SCRIPT_URL || SCRIPT_URL === 'REEMPLAZAR_CON_TU_SCRIPT_URL') return;
  try {
    fetch(SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      body: JSON.stringify({
        email:    email,
        nombre:   '',
        whatsapp: '',
        empresa:  '',
        origen:   origen,
        idioma:   lang
      })
    }).catch(()=>{});
  } catch(e) {}
}
const T={
  Es:{links:['Apps','Hub','Verticales','Casos'],cta:'Ingresar al Hub',bdg:'Es',
    eyebrow:'<strong>Dominando la 5<sup style="font-size:.78em;vertical-align:super;font-weight:300">ta</sup> dimensión</strong>',
    row1:'Inteligencia',row2:'Espacial',
    sub:'El stack tecnológico completo<br>para vender propiedades de manera inmersiva.<br>AR, 3D, VR y datos — todo en una herramienta.',
    hint:'Cambiar idioma',ph:'Tu email de trabajo',btn:'Quiero una demo',
    ok:'✓ Perfecto! En breve te llegará un mail.',disc:'Sin compromisos. Te contactamos en menos de 24hs.',
    featLabel:'— Propuesta de valor',featTitle:'Tecnología que cierra ventas',
    feat1Title:'Del plano a la realidad aumentada',feat1Desc:'Escaneás el plano y la casa aparece en el espacio físico, en tamaño real, con AR. El cliente ve lo que compra antes de que exista.',feat1Proof:'Probado en Expoconstruir con Novakasa',
    feat2Title:'Decisiones con certidumbre',feat2Desc:'El cliente ve m², ambientes y detalles en 3D antes de pisar la obra. Entiende, confía y decide más rápido.',feat2Proof:'4 casas vendidas en una expo',
    feat3Title:'Ventas que escalan',feat3Desc:'El vendedor llega con AR, 3D, VR y tour 360 en el bolsillo. La tecnología cierra la brecha entre imaginación y decisión.',feat3Proof:'Por primera vez en la historia de Novakasa',
    feat4Title:'Un socio, no un proveedor',feat4Desc:'MAR5 integra branding, tecnología inmersiva y datos en un solo ecosistema. Real estate primero, después cualquier industria.',feat4Proof:'Brand · AR · VR · Web · Stand · Hub',
    appsLabel:'— Stack tecnológico',appsTitle:'Cuatro apps. Una experiencia.',appsSub:'Cada app resuelve un momento del proceso de venta. Juntas forman el stack más completo del mercado inmobiliario.',
    app1Badge:'Realidad Aumentada',app1Name:'App AR',app1Desc:'Escaneá el plano y la propiedad aparece en el espacio real, en escala 1:1.',
    app2Badge:'Visualizador 3D',app2Name:'App 3D',app2Desc:'Explorá el modelo con m², ambientes, baños y detalles. Sin escanear, sin obra.',app2Detail:'Sin app · Sin fricción',
    app3Badge:'Realidad Virtual',app3Name:'App VR',app3Desc:'Recorrido inmersivo completo con casco. El cliente camina por la propiedad antes de que exista.',
    app4Badge:'Tour Interactivo',app4Name:'Tour 360°',app4Desc:'Interiores reales navegables desde el celular, tablet o cualquier dispositivo.',app4Detail:'Sin app · Cualquier dispositivo',
    hubLabel:'— Hub del vendedor',hubTitle:'La herramienta que necesitás en el momento que más importa.',hubSub:'Mientras charlás con el cliente, tenés todo: su historial, las apps listas para mostrar y el seguimiento de la operación en tiempo real.',hubCta:'Ingresar al Hub',
    novaLabel:'Caso de éxito · 2024',novaDesc:'Rediseñamos su identidad de marca, construimos la app AR y 3D, la experiencia VR, el tour 360 y el stand para expo. Por primera vez en su historia, cerraron 4 ventas en un solo evento.',novaStat1:'casas vendidas\nen una sola expo',novaStat2:'vez en la historia\nde la empresa',
    vertLabel:'— Verticales',vertTitle:'Real estate primero. Después, el universo.',vertSub:'MAR5 nace en el real estate y escala a cualquier industria donde el espacio sea el producto.',
    vert1Name:'Real Estate',vert1Desc:'Casas, terrenos y edificios vendidos con tecnología inmersiva end-to-end.',
    vert2Name:'PropTech',vert2Desc:'Plataformas digitales que optimizan cada etapa del ciclo inmobiliario.',
    vert3Name:'Gaming',vert3Desc:'Mundos interactivos que fusionan entretenimiento con economía digital espacial.',
    vert4Name:'Retail',vert4Desc:'Showrooms digitales que eliminan la fricción entre ver y comprar.',
    vert5Name:'Metaverse',vert5Desc:'Activos espaciales digitales habitables y monetizables en entornos virtuales.',
    ctaLabel:'— Contacto',ctaTitle:'Sumá __LOGO__ a tu equipo de ventas.',ctaSub:'Branding, tecnología inmersiva y datos en un solo ecosistema. Tu equipo vende más. Tus clientes deciden más rápido.',ctaBtn:'Quiero una demo',ctaDisc:'Sin compromisos. Te contactamos en menos de 24hs.',ctaOk:'✓ Perfecto! En breve te llegará un mail.',
    footerCopy:'Spatial Intelligence ® · 2025',
    modalTitle:'Ingresar al Hub',modalSub:'Accedé con tu cuenta de Google o pedí una demo para tu equipo.',modalGoogle:'Continuar con Google',modalOr:'o pedí una demo',modalDemo:'Quiero una demo de MAR5',modalDisc:'Al continuar aceptás que MAR5 te contacte para coordinar la demo.'},
  En:{links:['Apps','Hub','Verticals','Cases'],cta:'Launch Hub',bdg:'En',
    eyebrow:'<strong>Mastering the 5<sup style="font-size:.78em;vertical-align:super;font-weight:300">th</sup> dimension</strong>',
    row1:'Spatial',row2:'Intelligence',
    sub:'The complete technology stack<br>to sell properties immersively. AR, 3D,<br>VR and data — all connected in one tool.',
    hint:'Change language',ph:'Your work email',btn:'I want a demo',
    ok:"✓ Perfect! You'll receive an email shortly.",disc:"No commitments. We'll reach out in under 24hs.",
    featLabel:'— Value proposition',featTitle:'Technology that closes deals',
    feat1Title:'From floor plan to augmented reality',feat1Desc:'Scan the floor plan and the house appears in the physical space, at real scale, with AR. The client sees what they buy before it exists.',feat1Proof:'Tested at Expoconstruir with Novakasa',
    feat2Title:'Decisions with certainty',feat2Desc:'The client sees m², rooms and details in 3D before setting foot on the site. They understand, trust and decide faster.',feat2Proof:'4 houses sold at one expo',
    feat3Title:'Scalable sales',feat3Desc:'The salesperson arrives with AR, 3D, VR and 360 tour in their pocket. Technology bridges the gap between imagination and decision.',feat3Proof:'For the first time in Novakasa history',
    feat4Title:'A partner, not a vendor',feat4Desc:'MAR5 integrates branding, immersive technology and data in one ecosystem. Real estate first, then any industry.',feat4Proof:'Brand · AR · VR · Web · Stand · Hub',
    appsLabel:'— Tech stack',appsTitle:'Four apps. One experience.',appsSub:'Each app solves a moment in the sales process. Together they form the most complete stack in the real estate market.',
    app1Badge:'Augmented Reality',app1Name:'AR App',app1Desc:'Scan the floor plan and the property appears in real space, at 1:1 scale.',
    app2Badge:'3D Visualizer',app2Name:'3D App',app2Desc:'Explore the model with m², rooms, bathrooms and details. No scanning, no construction.',app2Detail:'No app · No friction',
    app3Badge:'Virtual Reality',app3Name:'VR App',app3Desc:'Full immersive walkthrough with a headset. The client walks the property before it exists.',
    app4Badge:'Interactive Tour',app4Name:'360° Tour',app4Desc:'Real interiors navigable from phone, tablet or any device.',app4Detail:'No app · Any device',
    hubLabel:'— Salesperson Hub',hubTitle:'The tool you need at the moment that matters most.',hubSub:"While you talk to the client, you have everything: their history, apps ready to show and real-time operation tracking.",hubCta:'Enter the Hub',
    novaLabel:'Success story · 2024',novaDesc:'We redesigned their brand identity, built the AR and 3D app, the VR experience, the 360 tour and the expo stand. For the first time in their history, they closed 4 sales in a single event.',novaStat1:'houses sold\nat one single expo',novaStat2:'first time ever\nin company history',
    vertLabel:'— Verticals',vertTitle:'Real estate first. Then, the universe.',vertSub:'MAR5 was born in real estate and scales to any industry where space is the product.',
    vert1Name:'Real Estate',vert1Desc:'Houses, land and buildings sold with end-to-end immersive technology.',
    vert2Name:'PropTech',vert2Desc:'Digital platforms that optimize every stage of the real estate cycle.',
    vert3Name:'Gaming',vert3Desc:'Interactive worlds that merge entertainment with digital spatial economy.',
    vert4Name:'Retail',vert4Desc:'Digital showrooms that eliminate friction between seeing and buying.',
    vert5Name:'Metaverse',vert5Desc:'Habitable digital spatial assets, monetizable in persistent virtual environments.',
    ctaLabel:'— Contact',ctaTitle:'Add __LOGO__ to your sales team.',ctaSub:'Branding, immersive technology and data in one ecosystem. Your team sells more. Your clients decide faster.',ctaBtn:'I want a demo',ctaDisc:'No commitments. We will reach out in under 24hs.',ctaOk:'✓ Perfect! You will receive an email shortly.',
    footerCopy:'Spatial Intelligence ® · 2025',
    modalTitle:'Enter the Hub',modalSub:'Sign in with your Google account or request a demo for your team.',modalGoogle:'Continue with Google',modalOr:'or request a demo',modalDemo:'I want a MAR5 demo',modalDisc:'By continuing you agree that MAR5 may contact you to coordinate the demo.'},
  Pt:{links:['Apps','Hub','Verticais','Casos'],cta:'Acessar Hub',bdg:'Pt',
    eyebrow:'<strong>Dominando a 5<sup style="font-size:.78em;vertical-align:super;font-weight:300">ª</sup> dimensão</strong>',
    row1:'Inteligência',row2:'Espacial',
    sub:'O stack tecnológico completo<br>para vender imóveis de forma imersiva.<br>AR, 3D, VR e dados — tudo em uma ferramenta.',
    hint:'Mudar idioma',ph:'Seu email de trabalho',btn:'Quero uma demo',
    ok:'✓ Perfeito! Em breve você receberá um e-mail.',disc:'Sem compromissos. Te contatamos em menos de 24hs.',
    featLabel:'— Proposta de valor',featTitle:'Tecnologia que fecha vendas',
    feat1Title:'Da planta à realidade aumentada',feat1Desc:'Escaneie a planta e a casa aparece no espaço físico, em tamanho real, com AR. O cliente vê o que compra antes de existir.',feat1Proof:'Testado na Expoconstruir com Novakasa',
    feat2Title:'Decisões com certeza',feat2Desc:'O cliente vê m², ambientes e detalhes em 3D antes de visitar a obra. Entende, confia e decide mais rápido.',feat2Proof:'4 casas vendidas em uma expo',
    feat3Title:'Vendas que escalam',feat3Desc:'O vendedor chega com AR, 3D, VR e tour 360 no bolso. A tecnologia fecha a brecha entre imaginação e decisão.',feat3Proof:'Pela primeira vez na história da Novakasa',
    feat4Title:'Um parceiro, não um fornecedor',feat4Desc:'MAR5 integra branding, tecnologia imersiva e dados em um só ecossistema. Real estate primeiro, depois qualquer indústria.',feat4Proof:'Brand · AR · VR · Web · Stand · Hub',
    appsLabel:'— Stack tecnológico',appsTitle:'Quatro apps. Uma experiência.',appsSub:'Cada app resolve um momento do processo de venda. Juntas formam o stack mais completo do mercado imobiliário.',
    app1Badge:'Realidade Aumentada',app1Name:'App AR',app1Desc:'Escaneie a planta e a propriedade aparece no espaço real, em escala 1:1.',
    app2Badge:'Visualizador 3D',app2Name:'App 3D',app2Desc:'Explore o modelo com m², ambientes, banheiros e detalhes. Sem escanear, sem obra.',app2Detail:'Sem app · Sem fricção',
    app3Badge:'Realidade Virtual',app3Name:'App VR',app3Desc:'Percurso imersivo completo com headset. O cliente caminha pela propriedade antes de existir.',
    app4Badge:'Tour Interativo',app4Name:'Tour 360°',app4Desc:'Interiores reais navegáveis pelo celular, tablet ou qualquer dispositivo.',app4Detail:'Sem app · Qualquer dispositivo',
    hubLabel:'— Hub do vendedor',hubTitle:'A ferramenta que você precisa no momento que mais importa.',hubSub:'Enquanto conversa com o cliente, você tem tudo: histórico, apps prontas para mostrar e acompanhamento em tempo real.',hubCta:'Entrar no Hub',
    novaLabel:'Caso de sucesso · 2024',novaDesc:'Redesenhamos a identidade da marca, construímos o app AR e 3D, a experiência VR, o tour 360 e o stand para expo. Pela primeira vez em sua história, fecharam 4 vendas em um único evento.',novaStat1:'casas vendidas\nem uma única expo',novaStat2:'primeira vez na\nhistória da empresa',
    vertLabel:'— Verticais',vertTitle:'Real estate primeiro. Depois, o universo.',vertSub:'MAR5 nasce no real estate e escala para qualquer indústria onde o espaço é o produto.',
    vert1Name:'Real Estate',vert1Desc:'Casas, terrenos e edifícios vendidos com tecnologia imersiva end-to-end.',
    vert2Name:'PropTech',vert2Desc:'Plataformas digitais que otimizam cada etapa do ciclo imobiliário.',
    vert3Name:'Gaming',vert3Desc:'Mundos interativos que fundem entretenimento com economia digital espacial.',
    vert4Name:'Retail',vert4Desc:'Showrooms digitais que eliminam a fricção entre ver e comprar.',
    vert5Name:'Metaverse',vert5Desc:'Ativos espaciais digitais habitáveis e monetizáveis em ambientes virtuais.',
    ctaLabel:'— Contato',ctaTitle:'Some __LOGO__ à sua equipe de vendas.',ctaSub:'Branding, tecnologia imersiva e dados em um só ecossistema. Sua equipe vende mais. Seus clientes decidem mais rápido.',ctaBtn:'Quero uma demo',ctaDisc:'Sem compromissos. Entraremos em contato em menos de 24hs.',ctaOk:'✓ Perfeito! Em breve você receberá um e-mail.',
    footerCopy:'Spatial Intelligence ® · 2025',
    modalTitle:'Entrar no Hub',modalSub:'Entre com sua conta Google ou peça uma demo para sua equipe.',modalGoogle:'Continuar com Google',modalOr:'ou peça uma demo',modalDemo:'Quero uma demo do MAR5',modalDisc:'Ao continuar você aceita que o MAR5 entre em contato para coordenar a demo.'}
};

let isDark=true,lang='Es',scrollProg=0;
const nb=document.getElementById('nb');
const page=document.getElementById('page'); // ← #page scrollea, como en la versión que funcionaba
const overlay=document.getElementById('overlay');
const nls=nb.querySelectorAll('.nl');
const mls=nb.querySelectorAll('.ml');

// Stars
(()=>{const c=document.getElementById('stars');for(let i=0;i<60;i++){const s=document.createElement('div');s.className='star';const sz=Math.random()*1.6+.4;s.style.cssText=`width:${sz}px;height:${sz}px;top:${Math.random()*75}%;left:${Math.random()*100}%;--d:${2+Math.random()*4}s;--dl:${Math.random()*6}s;--oa:${.05+Math.random()*.1};--ob:${.3+Math.random()*.5}`;c.appendChild(s);}})();

// Spotlight cursor
const hero=document.getElementById('hero');
const glow=document.getElementById('cursorGlow');
hero.addEventListener('mousemove',e=>{
  const r=hero.getBoundingClientRect();
  const x=e.clientX-r.left,y=e.clientY-r.top;
  glow.style.left=x+'px';glow.style.top=y+'px';
  document.getElementById('heroSpot').style.background=`radial-gradient(520px circle at ${x}px ${y}px,rgba(45,118,224,.07) 0%,rgba(244,151,30,.04) 35%,transparent 68%)`;
});

// Navbar SVG stroke
function fitNb(){
  const W=nb.offsetWidth,H=nb.offsetHeight;if(!W||!H)return;
  const svg=document.getElementById('nbSvg'),rect=document.getElementById('nbRect'),prg=document.getElementById('nbProg');
  svg.setAttribute('width',W);svg.setAttribute('height',H);svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
  const o=.75,rx=25;
  rect.setAttribute('x',o);rect.setAttribute('y',o);rect.setAttribute('width',W-o*2);rect.setAttribute('height',H-o*2);
  const x=o,y=o,w=W-o*2,h=H-o*2,cx=x+w/2;
  prg.setAttribute('d',`M${cx},${y} L${x+w-rx},${y} A${rx},${rx} 0 0 1 ${x+w},${y+rx} L${x+w},${y+h-rx} A${rx},${rx} 0 0 1 ${x+w-rx},${y+h} L${x+rx},${y+h} A${rx},${rx} 0 0 1 ${x},${y+h-rx} L${x},${y+rx} A${rx},${rx} 0 0 1 ${x+rx},${y} L${cx},${y}`);
  const perim=2*(w-2*rx)+2*(h-2*rx)+2*Math.PI*rx;
  const L=scrollProg*perim;prg.style.strokeDasharray=`${L} ${Math.max(perim-L,.1)}`;
  nb.classList.remove('lg-nav','md-nav','sm-nav');nb.classList.add(W>1041?'lg-nav':W>670?'md-nav':W>430?'sm-nav':'xs-nav');
}

// Button SVG — función unificada
function fitBtn(wId,sId,tId,gId,rxv){
  const wrap=document.getElementById(wId);if(!wrap)return;
  const svg=document.getElementById(sId),trk=document.getElementById(tId),glw=document.getElementById(gId);
  const inner=wrap.querySelector('.bi,.email-btn-inner');if(!inner)return;
  const W=inner.offsetWidth,H=inner.offsetHeight;if(!W||!H)return;
  const p=1.5,rx=rxv||16;
  svg.setAttribute('width',W+p*2);svg.setAttribute('height',H+p*2);
  svg.style.cssText=`position:absolute;overflow:visible;pointer-events:none;z-index:2;left:-${p}px;top:-${p}px`;
  [trk,glw].forEach(r=>{r.setAttribute('x',p+.75);r.setAttribute('y',p+.75);r.setAttribute('width',W-1.5);r.setAttribute('height',H-1.5)});
  const per=2*((W-1.5-2*rx)+(H-1.5-2*rx))+2*Math.PI*rx;
  glw.style.strokeDasharray=`${per*.32} ${per*.68}`;glw.style.setProperty('--p',per);
}
function fitAll(){fitBtn('bw','bSvg','bTrk','bGlw',16);fitBtn('emailBtn','ebSvg','ebTrk','ebGlw',16)}

// Scroll — #page scrollea (igual que la versión que funcionaba)
page.addEventListener('scroll',()=>{
  const max=page.scrollHeight-page.clientHeight;
  scrollProg=max>0?page.scrollTop/max:0;
  fitNb();
},{passive:true});

new ResizeObserver(()=>{fitNb();fitAll()}).observe(nb);
window.addEventListener('resize',()=>{fitNb();fitAll()});

// Menu
function closeMenu(){nb.classList.remove('open');overlay.classList.remove('show')}
function toggleMenu(){const o=nb.classList.toggle('open');overlay.classList.toggle('show',o)}
document.getElementById('ham').addEventListener('click',toggleMenu);
overlay.addEventListener('click',closeMenu);
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
[...nls,...mls].forEach(l=>l.addEventListener('click',()=>{
  const i=l.dataset.i;
  nls.forEach(x=>x.classList.toggle('active',x.dataset.i===i));
  mls.forEach(x=>x.classList.toggle('active',x.dataset.i===i));
  const href=l.dataset.href;
  if(href){
    const target=document.querySelector(href);
    if(target){
      const offset=target.getBoundingClientRect().top+document.getElementById('page').scrollTop-120;
      document.getElementById('page').scrollTo({top:offset,behavior:'smooth'});
    }
  }
  closeMenu();
}));

// Theme
function toggleTheme(){
  isDark=!isDark;
  nb.classList.toggle('dark',isDark);nb.classList.toggle('light',!isDark);
  page.classList.toggle('light-pg',!isDark);
  document.body.classList.toggle('light-active',!isDark);
  const moon=document.getElementById('kmoon'),sun=document.getElementById('ksun'),tg=document.getElementById('tg');
  if(isDark){tg.prepend(moon);moon.classList.add('active');sun.classList.remove('active')}
  else{tg.prepend(sun);sun.classList.add('active');moon.classList.remove('active')}
  closeMenu();
}
document.getElementById('tg').addEventListener('click',toggleTheme);

// Lang
function toggleLang(){const k=['Es','En','Pt'];lang=k[(k.indexOf(lang)+1)%k.length];updateAll()}
document.getElementById('lb').addEventListener('click',toggleLang);
document.getElementById('mlng').addEventListener('click',toggleLang);

function updateAll(){
  const t=T[lang];
  nls.forEach((l,i)=>l.textContent=t.links[i]);mls.forEach((l,i)=>l.textContent=t.links[i]);
  document.getElementById('lb').textContent=t.bdg;document.getElementById('mlng').textContent=t.bdg;
  document.getElementById('btxt').textContent=t.cta;
  document.getElementById('eyebrow').innerHTML=t.eyebrow;
  document.getElementById('titleRow1').textContent=t.row1;document.getElementById('titleRow2').textContent=t.row2;
  document.getElementById('herosub').innerHTML=t.sub;
  document.getElementById('mhint').textContent=t.hint;
  document.getElementById('emailInput').placeholder=t.ph;
  document.getElementById('ebTxt').textContent=t.btn;
  document.getElementById('emailSuccess').textContent=t.ok;
  const disc=document.getElementById('emailDisclaimer');if(disc)disc.textContent=t.disc;
  document.getElementById('emailSuccess').classList.remove('show');
  document.getElementById('emailInput').value='';
  setTimeout(fitAll,40);
  translateSection();
}

// Email submit
function handleEmail(){
  const input=document.getElementById('emailInput');const v=input.value.trim();
  if(!v||!v.includes('@')){input.style.outline='1px solid rgba(244,100,80,.45)';setTimeout(()=>input.style.outline='',1500);return;}
  const btn=document.getElementById('ebInner');btn.style.opacity='.55';
  setTimeout(()=>{btn.style.opacity='';sendLead(v,'Hero');input.value='';document.getElementById('emailSuccess').classList.add('show');setTimeout(()=>document.getElementById('emailSuccess').classList.remove('show'),5500);},650);
}
document.getElementById('ebInner').addEventListener('click',handleEmail);
document.getElementById('emailInput').addEventListener('keydown',e=>{if(e.key==='Enter')handleEmail()});


// ── Translate all data-t elements ──────────────────
function translateSection(){
  const t=T[lang];
  document.querySelectorAll('[data-t]').forEach(el=>{
    const key=el.getAttribute('data-t');
    if(t[key]!==undefined){
      const val = t[key].replace(/__LOGO__/g, MAR5_LOGO_SVG);
      if(val.includes('<')) el.innerHTML = val;
      else el.textContent = val;
    }
  });
  // Update email2 placeholder
  const ei2=document.getElementById('emailInput2');
  if(ei2)ei2.placeholder=t.ph||'Tu email de trabajo';
  // Footer
  document.querySelectorAll('[data-t="footerCopy"]').forEach(el=>el.textContent=t.footerCopy||'');
}

// ── Modal ──────────────────────────────────────────

function handleModalForm(){
  const nombre=document.getElementById('mNombre')?.value.trim()||'';
  const email=document.getElementById('mEmail')?.value.trim()||'';
  const whatsapp=document.getElementById('mWsp')?.value.trim()||'';
  const empresa=document.getElementById('mEmpresa')?.value.trim()||'';
  if(!email||!email.includes('@')){
    const ei=document.getElementById('mEmail');
    if(ei){ei.style.borderColor='rgba(244,100,80,.5)';setTimeout(()=>ei.style.borderColor='',1500);}
    return;
  }
  // Send lead
  if(SCRIPT_URL&&SCRIPT_URL!=='REEMPLAZAR_CON_TU_SCRIPT_URL'){
    fetch(SCRIPT_URL,{method:'POST',mode:'no-cors',
      body:JSON.stringify({nombre,email,whatsapp,empresa,origen:'Hub Modal',idioma:lang})
    }).catch(()=>{});
  }
  const btn=document.querySelector('.modal-submit-btn');
  if(btn)btn.style.opacity='.55';
  setTimeout(()=>{
    if(btn)btn.style.opacity='';
    ['mNombre','mEmail','mWsp','mEmpresa'].forEach(id=>{const el=document.getElementById(id);if(el)el.value='';});
    const s=document.getElementById('modalSuccess');
    if(s){s.textContent=T[lang]?.ok||'✓ Perfecto! En breve te llegará un mail.';s.classList.add('show');}
    setTimeout(()=>{if(s)s.classList.remove('show');closeModal();},4000);
  },700);
}

function openModal(){document.getElementById('modal-overlay').classList.add('show')}
function closeModal(){document.getElementById('modal-overlay').classList.remove('show')}
// modal-overlay click outside handled via onclick attribute
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
// Modal triggers are handled via onclick attributes in HTML

// ── Email CTA final ───────────────────────────────
function handleEmail2(){
  const input=document.getElementById('emailInput2');
  const v=input.value.trim();
  if(!v||!v.includes('@')){input.style.outline='1px solid rgba(244,100,80,.45)';setTimeout(()=>input.style.outline='',1500);return;}
  const btn=document.getElementById('ebInner2');btn.style.opacity='.55';
  setTimeout(()=>{
    btn.style.opacity='';sendLead(v,'CTA');input.value='';
    const s=document.getElementById('emailSuccess2');
    s.textContent=T[lang].ctaOk||'✓ Perfecto!';s.classList.add('show');
    setTimeout(()=>s.classList.remove('show'),5500);
  },650);
}
document.getElementById('ebInner2').addEventListener('click',handleEmail2);
document.getElementById('emailInput2').addEventListener('keydown',e=>{if(e.key==='Enter')handleEmail2()});

// ── Fit email2 button SVG ──────────────────────────
function fitBtn2(){fitBtn('emailBtn2','ebSvg2','ebTrk2','ebGlw2',16)}
setTimeout(fitBtn2,100);
window.addEventListener('resize',fitBtn2);

// ── Scroll animation — sections fade up ───────────
const obs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.style.opacity='1';
      e.target.style.transform='none';
      obs.unobserve(e.target);
    }
  });
},{threshold:.1});
document.querySelectorAll('.feat-card,.app-card,.vert-card,.novakasa-card,.hub-inner,.cta-final-inner').forEach(el=>{
  el.style.opacity='0';
  el.style.transform='translateY(24px)';
  el.style.transition='opacity .6s ease,transform .6s ease';
  obs.observe(el);
});


// ═══ Orbital ecosystem JS — rotación continua ═══
(function(){
  const orbitWrap = document.getElementById('ecoOrbit');
  if(!orbitWrap) return;

  const nodes = document.querySelectorAll('.orbit-node');
  const wrapSize = ()=>orbitWrap.offsetWidth;
  let baseAngle = -Math.PI/2;
  let lastTs = null;
  let hoveredIdx = -1;

  function positionNodes(angle){
    const r = wrapSize() * 0.42;
    const sz = nodes[0]?.offsetWidth/2 || 36;
    nodes.forEach((n,i)=>{
      const a = angle + (i / nodes.length) * 2 * Math.PI;
      const x = Math.cos(a)*r + wrapSize()/2 - sz;
      const y = Math.sin(a)*r + wrapSize()/2 - sz;
      n.style.left = x+'px';
      n.style.top  = y+'px';
      n.style.opacity = '1';
      // keep label always upright (counter-rotate the inner label)
      const deg = (a * 180/Math.PI) % 360;
      n.style.transform = 'none';
    });
  }

  function animate(ts){
    if(lastTs){
      const dt = ts - lastTs;
      baseAngle += dt * 0.00018; // muy lento: ~1 vuelta cada ~35 seg
    }
    lastTs = ts;
    positionNodes(baseAngle);
    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
  window.addEventListener('resize',()=>positionNodes(baseAngle));

  nodes.forEach(node=>{
    node.addEventListener('mouseenter',()=>{
      hoveredIdx = parseInt(node.dataset.i);
      selectOrbit(hoveredIdx);
    });
    node.addEventListener('mouseleave',()=>{
      hoveredIdx = -1;
      resetOrbit();
    });
  });
})();

function selectOrbit(i){
  const t = T[lang];
  const names = ['vert1Name','vert2Name','vert3Name','vert4Name','vert5Name'];
  const descs = ['vert1Desc','vert2Desc','vert3Desc','vert4Desc','vert5Desc'];
  const title = document.getElementById('ecoOrbitTitle');
  const desc = document.getElementById('ecoOrbitDesc');
  if(title) title.textContent = t[names[i]]||'';
  if(desc) desc.textContent = t[descs[i]]||'';
  document.querySelectorAll('.orbit-node').forEach((n,j)=>{
    n.style.borderColor = j===i ? 'rgba(45,118,224,.55)' : '';
    n.style.boxShadow = j===i ? '0 0 28px rgba(43,82,226,.22)' : '';
  });
}
function resetOrbit(){
  const title = document.getElementById('ecoOrbitTitle');
  const desc = document.getElementById('ecoOrbitDesc');
  if(title) title.textContent = '';
  if(desc) desc.textContent = '';
  document.querySelectorAll('.orbit-node').forEach(n=>{n.style.borderColor='';n.style.boxShadow='';});
}




function switchVideo(thumb, src) {
  document.querySelectorAll('.nova-thumb').forEach(t => t.classList.remove('active'));
  thumb.classList.add('active');
  const mainVid = document.getElementById('novaMainVid');
  if (mainVid) {
    const wasPlaying = !mainVid.paused;
    mainVid.src = src;
    mainVid.load();
    if (wasPlaying || mainVid.autoplay) mainVid.play().catch(()=>{});
  }
}


// Single Novakasa video in loop


// ═══ SCROLL-TRIGGERED MICRO-ANIMATIONS ═══
(function(){
  // Add reveal classes to sections
  const toReveal = [
    ['.section-title', 'reveal'],
    ['.section-sub', 'reveal stagger-1'],
    ['.section-label', 'reveal'],
    ['.feat-card', 'reveal-scale'],
    ['.app-card', 'reveal-scale'],
    ['.vert-card,.eco-card', 'reveal-scale'],
    ['.novakasa-card', 'reveal-scale'],
    ['.nova-stat-widget', 'reveal stagger-1'],
    ['.hub-text', 'reveal-left'],
    ['.hub-visual', 'reveal-right'],
    ['.cta-final-inner', 'reveal'],
    ['.feat-body', ''],
    ['.hero-eyebrow', 'reveal'],
    ['.hero-sub', 'reveal stagger-1'],
    ['.hero-email-wrap', 'reveal stagger-2'],
  ];
  
  toReveal.forEach(([sel, cls])=>{
    document.querySelectorAll(sel).forEach((el,i)=>{
      if(cls) cls.split(' ').forEach(c2=>{if(c2)el.classList.add(c2)});
    });
  });

  // Add stagger to grid children
  document.querySelectorAll('.features-grid .feat-card').forEach((el,i)=>{
    el.classList.add(`stagger-${(i%4)+1}`);
  });
  document.querySelectorAll('.apps-grid .app-card').forEach((el,i)=>{
    el.classList.add(`stagger-${(i%4)+1}`);
  });

  // Intersection Observer
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('revealed');
        // Trigger counter if has data-count
        const cnt = e.target.querySelector('[data-count]');
        if(cnt) animateCount(cnt);
        obs.unobserve(e.target);
      }
    });
  },{threshold:0.1, rootMargin:'0px 0px -40px 0px'});

  document.querySelectorAll('.reveal,.reveal-left,.reveal-right,.reveal-scale').forEach(el=>{
    obs.observe(el);
  });

  // Number counter animation
  function animateCount(el){
    const target = parseInt(el.dataset.count);
    const suffix = el.dataset.suffix||'';
    const dur = 1200;
    const start = performance.now();
    function step(now){
      const progress = Math.min((now-start)/dur,1);
      const ease = 1 - Math.pow(1-progress,3);
      el.textContent = Math.round(target*ease) + suffix;
      if(progress<1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
})();


// ══ MICRO-ANIMATIONS — Scroll reveal ══
try {
  const revealObs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('visible');
        // Counter for data-count elements
        const cnt = e.target.querySelector('[data-count]');
        if(cnt && !cnt.dataset.done){
          cnt.dataset.done='1';
          const target=parseInt(cnt.dataset.count)||0;
          let n=0;const step=Math.max(1,Math.ceil(target/25));
          const t=setInterval(()=>{n=Math.min(n+step,target);cnt.textContent=n;if(n>=target)clearInterval(t);},50);
        }
        revealObs.unobserve(e.target);
      }
    });
  },{threshold:0.1,rootMargin:'0px 0px -40px 0px'});

  setTimeout(()=>{
    document.querySelectorAll('.reveal-up').forEach(el=>revealObs.observe(el));
    document.querySelectorAll('.feat-card,.app-card,.nova-stat-widget').forEach((el,i)=>{
      if(!el.classList.contains('reveal-up')){
        el.classList.add('reveal-up');
        el.style.transitionDelay=(i%4*0.07)+'s';
        revealObs.observe(el);
      }
    });
  },300);
} catch(e){ 
  // Fallback: show everything
  document.querySelectorAll('.reveal-up').forEach(el=>el.classList.add('visible'));
}

updateAll();
setTimeout(()=>{fitNb();fitAll();fitBtn2()},80);
