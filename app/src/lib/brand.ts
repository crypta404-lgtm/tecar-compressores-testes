/**
 * Fonte única da marca TecAr. Qualquer dado de identidade ou contato que apareça
 * em mais de um lugar do site mora aqui — nunca repita o número, o e-mail ou o
 * endereço numa página. Trocar aqui atualiza o site inteiro.
 */
export const brand = {
  name: "TecAr Compressores",
  shortName: "TecAr",
  since: 1999,
  origin: "https://www.tecarcompressores.com.br",
  contact: {
    phone: "(41) 3376-9966",
    phoneHref: "tel:+554133769966",
    phoneE164: "+554133769966",
    whatsapp: "5541996441330",
    email: "tecarindustrial@tecarcompressores.com.br",
    address: "R. das Carmelitas, 1935, Boqueirão, Curitiba PR",
  },
  og: {
    title: "TecAr Compressores | Soluções em Ar Comprimido",
    description:
      "Compressores, manutenção, locação, engenharia e monitoramento para indústrias em todo o Paraná.",
    image: "/assets/corporate/og-tecar.jpg",
  },
  logo: {
    /** Logo principal: cabeçalho, rodapé e impressão. */
    mark: "/assets/tecar/logo-cropped.png",
    /** Versão animada, usada nas telas de sistema (404/erro). */
    animated: "/assets/tecar/logo.gif",
    /** Vetor, para marca d'água e usos que precisam escalar. */
    vector: "/assets/tecar/logo-ta-v1.svg",
  },
} as const;

/** URL oficial de uma rota, sem barra no final. */
export const canonical = (path: string): string => brand.origin + (path === "/" ? "" : path);

/** Link de WhatsApp da TecAr. Sem texto, abre a conversa vazia. */
export const waLink = (text?: string): string =>
  `https://wa.me/${brand.contact.whatsapp}` + (text ? `?text=${encodeURIComponent(text)}` : "");

/** Mantido para compatibilidade: a origem canônica do site. */
export const SITE_ORIGIN = brand.origin;
