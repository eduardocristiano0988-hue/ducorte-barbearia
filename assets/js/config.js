/* ==========================================================================
   CONFIGURAÇÕES DA DUCORTE BARBEARIA
   --------------------------------------------------------------------------
   Este é o único arquivo que você precisa editar para trocar o número do
   WhatsApp, o Instagram, o link do Google Maps ou as mensagens padrão.
   Depois de editar, salve o arquivo e atualize a página no navegador.

   IMPORTANTE: mantenha as aspas e as vírgulas exatamente como estão,
   apenas troque o texto que fica DENTRO das aspas.
   ========================================================================== */

const SITE_CONFIG = {

  // Número de WhatsApp no formato internacional: 55 + DDD + número (sem espaços, traços ou parênteses)
  whatsappNumber: "5516981885885",

  // Mensagem padrão enviada pelos botões gerais de "Agendar Horário"
  whatsappDefaultMessage: "Olá! Vim pelo site e gostaria de agendar um horário na Ducorte Barbearia.",

  // Link e usuário do Instagram
  instagramUrl: "https://www.instagram.com/du.cortes0/",
  instagramHandle: "@du.cortes0",

  // Link para abrir a localização no Google Maps
  mapsViewUrl: "https://www.google.com/maps/place/Ducorte+barbearia/@-21.7330295,-48.0982811,16.29z/data=!4m6!3m5!1s0x94b8f7001fbaa601:0x51986cb97be143cc!8m2!3d-21.7327585!4d-48.0978944!16s%2Fg%2F11yp0t4_ky",

  // Link que já abre a rota até a barbearia (usado no botão "Como Chegar")
  mapsDirectionsUrl: "https://www.google.com/maps/dir/?api=1&destination=-21.7327585,-48.0978944",

};

/* Constrói um link de WhatsApp a partir de um texto de mensagem */
function buildWhatsAppLink(message) {
  const text = message && message.trim() ? message : SITE_CONFIG.whatsappDefaultMessage;
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
