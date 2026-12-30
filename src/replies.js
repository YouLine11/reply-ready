// Hand-written reply variants. Each string is authored, not assembled from parts.
// Registers change how the same checked fact is said; they never change the fact or source.
export const REGISTERS = [
  { id: 'suave', labelEs: 'Suave', labelEn: 'Gentle' },
  { id: 'corta', labelEs: 'Corta', labelEn: 'Short' },
  { id: 'directa', labelEs: 'Directa', labelEn: 'Direct' }
];

const AUTHORED = {
  vapeo: {
    es: {
      suave: 'Lo he mirado y entiendo que parezcan inofensivos, pero la mayoría de los vapeadores llevan nicotina, y el aerosol puede incluir otras sustancias dañinas. No es solo agua. Fuente: Ministerio de Sanidad, 2022; CDC, 2026.',
      corta: 'No, los vapeadores no son solo agua: la mayoría lleva nicotina y el aerosol puede ser dañino. Fuente: Ministerio de Sanidad, 2022.',
      directa: 'Los vapeadores no son solo agua. La mayoría lleva nicotina, y el aerosol puede incluir otras sustancias dañinas. Fuente: Ministerio de Sanidad, 2022; CDC, 2026.'
    },
    en: {
      suave: "I looked it up, and I get why they seem harmless, but most vapes contain nicotine, and the aerosol can include other harmful substances. It's not just water. Source: Spain's Ministry of Health, 2022; CDC, 2026.",
      corta: "No, vapes are not just water: most contain nicotine and the aerosol can be harmful. Source: Spain's Ministry of Health, 2022.",
      directa: "Vapes are not just water. Most contain nicotine, and the aerosol can include other harmful substances. Source: Spain's Ministry of Health, 2022; CDC, 2026."
    }
  },
  energeticas: {
    es: {
      suave: 'Entiendo que parezcan refrescos, pero una lata de 500 ml puede llevar 160 mg de cafeína, y la AESAN no las recomienda en adolescentes. No son solo vitaminas. Fuente: AESAN, 22-03-2022.',
      corta: 'No son solo refrescos con vitaminas: una lata de 500 ml puede llevar 160 mg de cafeína y la AESAN no las recomienda en adolescentes. Fuente: AESAN, 22-03-2022.',
      directa: 'Las bebidas energéticas no son solo refrescos: una lata de 500 ml puede tener 160 mg de cafeína. Por eso la AESAN no las recomienda en adolescentes. Fuente: AESAN, 22-03-2022.'
    },
    en: {
      suave: "I get why they look like soft drinks, but a 500 ml can may contain 160 mg of caffeine, and AESAN does not recommend them for teenagers. They're not just vitamins. Source: AESAN, 22 Mar 2022.",
      corta: 'They are not just soft drinks with vitamins: a 500 ml can may contain 160 mg of caffeine, and AESAN does not recommend them for teenagers. Source: AESAN, 22 Mar 2022.',
      directa: 'Energy drinks are not just soft drinks: a 500 ml can may contain 160 mg of caffeine. That is why AESAN does not recommend them for teenagers. Source: AESAN, 22 Mar 2022.'
    }
  },
  'protector-solar': {
    es: {
      suave: "Me lo he mirado porque me preocupa que esto se extienda: el 'callo solar' no existe. La piel no se acostumbra al sol de forma segura; sin protector, acumula daño. Fuente: AEMPS, 21-04-2026.",
      corta: "El 'callo solar' no existe: la piel no se acostumbra al sol y, sin protector, acumula daño. Fuente: AEMPS, 21-04-2026.",
      directa: "El 'callo solar' no existe. La piel no desarrolla una protección segura al sol: lo que hace es acumular daño. Fuente: AEMPS, 21-04-2026."
    },
    en: {
      suave: "I checked because I keep seeing this: a 'sun callus' does not exist. Skin does not get used to the sun safely; without sunscreen, it accumulates damage. Source: AEMPS, 21 Apr 2026.",
      corta: "A 'sun callus' does not exist: skin does not get used to the sun, and unprotected exposure accumulates damage. Source: AEMPS, 21 Apr 2026.",
      directa: "A 'sun callus' does not exist. Skin does not develop safe protection from the sun; it accumulates damage. Source: AEMPS, 21 Apr 2026."
    }
  },
  aspartamo: {
    es: {
      suave: "Entiendo la duda, porque el titular se quedó a medias: el aspartamo se clasificó como 'posiblemente carcinógeno', pero la OMS mantiene que una ingesta habitual de hasta 40 mg/kg al día es segura. 'Posible' no es lo mismo que 'causa'. Fuente: OMS y FAO (JECFA), 14-07-2023.",
      corta: "El aspartamo es 'posiblemente carcinógeno', pero la OMS considera segura una ingesta habitual de hasta 40 mg/kg al día. Fuente: OMS y FAO (JECFA), 14-07-2023.",
      directa: 'El titular está a medias. El aspartamo está clasificado como posiblemente carcinógeno, pero la OMS mantiene que hasta 40 mg/kg al día es una ingesta segura. Fuente: OMS y FAO (JECFA), 14-07-2023.'
    },
    en: {
      suave: "I get the worry, because the headline stopped halfway: aspartame was classified as 'possibly carcinogenic', but WHO maintains that usual intake up to 40 mg/kg a day is safe. 'Possible' is not the same as 'causes'. Source: WHO and FAO (JECFA), 14 Jul 2023.",
      corta: "Aspartame is 'possibly carcinogenic', but WHO considers usual intake up to 40 mg/kg a day safe. Source: WHO and FAO (JECFA), 14 Jul 2023.",
      directa: 'The headline is only half the story. Aspartame is classified as possibly carcinogenic, but WHO maintains that up to 40 mg/kg a day is a safe intake. Source: WHO and FAO (JECFA), 14 Jul 2023.'
    }
  },
  antibioticos: {
    es: {
      suave: 'Sé que cuando uno está malo apetece algo que lo cure ya, pero los resfriados y la gripe son virus. Los antibióticos solo tratan infecciones bacterianas. Fuente: CDC y OMS, 24-04-2024.',
      corta: 'Los antibióticos no curan resfriados ni gripe: esas infecciones son víricas, no bacterianas. Fuente: CDC y OMS, 24-04-2024.',
      directa: 'Los antibióticos no curan resfriados ni gripe. Esas infecciones son virus; los antibióticos solo tratan bacterias. Fuente: CDC y OMS, 24-04-2024.'
    },
    en: {
      suave: "I know it is miserable when you are ill, but colds and flu are caused by viruses. Antibiotics only treat bacterial infections. Source: CDC and WHO, 24 Apr 2024.",
      corta: 'Antibiotics do not cure colds or flu: those infections are viral, not bacterial. Source: CDC and WHO, 24 Apr 2024.',
      directa: 'Antibiotics do not cure colds or flu. Those infections are viruses; antibiotics only treat bacteria. Source: CDC and WHO, 24 Apr 2024.'
    }
  },
  vph: {
    es: {
      suave: 'Te entiendo, es una duda que circula mucho. Pero no hay evidencia de que la vacuna del VPH cause infertilidad; el comité de seguridad de la OMS lo revisó y no encontró esa relación. Fuente: CAV-AEP y OMS (GACVS), 13-02-2020.',
      corta: 'La vacuna del VPH no está relacionada con la infertilidad. Fuente: CAV-AEP y OMS (GACVS), 13-02-2020.',
      directa: 'Es falso que la vacuna del VPH cause infertilidad. La revisión del comité de seguridad de vacunas de la OMS no encontró esa relación. Fuente: CAV-AEP y OMS (GACVS), 13-02-2020.'
    },
    en: {
      suave: "I get it, it is a common worry. But there is no evidence that the HPV vaccine causes infertility; WHO's vaccine safety committee reviewed it and found no such link. Source: CAV-AEP and WHO (GACVS), 13 Feb 2020.",
      corta: 'The HPV vaccine is not linked to infertility. Source: CAV-AEP and WHO (GACVS), 13 Feb 2020.',
      directa: "It is false that the HPV vaccine causes infertility. WHO's vaccine safety committee review found no such link. Source: CAV-AEP and WHO (GACVS), 13 Feb 2020."
    }
  },
  movil: {
    es: {
      suave: 'Entiendo que dé miedo, pero la OMS y la ICNIRP dicen que no hay evidencia convincente de que el móvil cause cáncer; si hubiera un efecto, sería muy pequeño. Fuente: OMS, 2016; ICNIRP, 2020.',
      corta: 'No hay evidencia convincente de que el móvil cause cáncer; la OMS no ha encontrado un aumento claro de riesgo. Fuente: OMS, 2016; ICNIRP, 2020.',
      directa: 'No hay evidencia convincente de que usar el móvil cause cáncer. La OMS no ha encontrado un aumento claro de riesgo. Fuente: OMS, 2016; ICNIRP, 2020.'
    },
    en: {
      suave: 'I get why it is worrying, but WHO and ICNIRP say there is no convincing evidence that phones cause cancer; if there were an effect, it would be very small. Source: WHO, 2016; ICNIRP, 2020.',
      corta: 'There is no convincing evidence that phones cause cancer; WHO has not found a clear increase in risk. Source: WHO, 2016; ICNIRP, 2020.',
      directa: 'There is no convincing evidence that using a phone causes cancer. WHO has not found a clear increase in risk. Source: WHO, 2016; ICNIRP, 2020.'
    }
  },
  limon: {
    es: {
      suave: 'Ojalá fuera tan fácil, pero el agua con limón no cura el cáncer y ningún alimento por sí solo lo cura. Fuente: Maldita.es, 11-12-2019; AECC, 30-11-2020.',
      corta: 'El agua con limón no cura el cáncer: ningún alimento por sí solo lo cura. Fuente: Maldita.es, 2019; AECC, 2020.',
      directa: 'No, el agua con limón no cura el cáncer. Ningún alimento por sí solo lo cura. Fuente: Maldita.es, 2019; AECC, 2020.'
    },
    en: {
      suave: 'I wish it were that easy, but lemon water does not cure cancer, and no single food cures it. Source: Maldita.es, 11 Dec 2019; AECC, 30 Nov 2020.',
      corta: 'Lemon water does not cure cancer: no single food cures it. Source: Maldita.es, 2019; AECC, 2020.',
      directa: 'No, lemon water does not cure cancer. No single food cures it. Source: Maldita.es, 2019; AECC, 2020.'
    }
  },
  'vph-prevencion': {
    es: {
      suave: 'Sí, esta es de las que merece la pena repetir: la vacunación contra el VPH reduce de forma significativa el riesgo de cáncer de cuello uterino, junto con las pruebas de cribado. Fuente: OMS, 10-11-2026.',
      corta: 'Sí: la vacuna del VPH reduce de forma significativa el riesgo de cáncer de cuello uterino, junto con el cribado. Fuente: OMS, 10-11-2026.',
      directa: 'Correcto: la vacunación contra el VPH reduce de forma significativa el riesgo de cáncer de cuello uterino, junto con el cribado. Fuente: OMS, 10-11-2026.'
    },
    en: {
      suave: 'Yes, this one is worth repeating: HPV vaccination significantly reduces the risk of cervical cancer, together with screening. Source: WHO, 10 Nov 2026.',
      corta: 'Yes: the HPV vaccine significantly reduces the risk of cervical cancer, together with screening. Source: WHO, 10 Nov 2026.',
      directa: 'Correct: HPV vaccination significantly reduces the risk of cervical cancer, together with screening. Source: WHO, 10 Nov 2026.'
    }
  }
};

export function getReply(claim, register = 'suave', lang = 'es') {
  const byLang = AUTHORED[claim.id];
  if (byLang) {
    const variants = byLang[lang === 'en' ? 'en' : 'es'];
    if (variants && variants[register]) return variants[register];
    if (variants && variants.suave) return variants.suave;
  }
  const es = lang !== 'en';
  const fact = es ? claim.fact : claim.factEn;
  const org = es ? claim.sourceOrg : claim.sourceOrgEn;
  const date = es ? claim.sourceDate : claim.sourceDateEn;
  return (es ? 'Lo he mirado: ' : 'I checked: ') + fact + (es ? ' Fuente: ' : ' Source: ') + org + ', ' + date + '.';
}

export function buildReply(claim, register = 'suave', lang = 'es') {
  return getReply(claim, register, lang);
}

export function whyThisWorks(register = 'suave', lang = 'es') {
  if (lang === 'en') {
    if (register === 'corta') return 'The short version goes straight to the fact and skips the conversational padding. It is the one that takes least space in a chat.';
    if (register === 'directa') return 'The direct version states the fact without hedging or adjectives. It corrects, cites and does not insult.';
    return 'The gentle version acknowledges the doubt and corrects without putting anyone on the spot. It keeps the fact, the source and the date.';
  }
  if (register === 'corta') return 'La versión corta va directa al dato y se salta las fórmulas. Es la que menos ocupa en un chat.';
  if (register === 'directa') return 'La versión directa dice el hecho sin rodeos ni adjetivos. Corrige, cita y no insulta.';
  return 'La versión suave reconoce la duda y corrige sin poner a nadie en evidencia. Mantiene el hecho, la fuente y la fecha.';
}

export function safeReply(lang = 'es') {
  return lang === 'en'
    ? 'Can you send me where you saw it? I want to check it before I share it.'
    : '¿Me pasas de dónde lo has sacado? Lo quiero comprobar antes de compartirlo.';
}

export function unknownMessage(lang = 'es') {
  return lang === 'en'
    ? 'This claim is not in our checked index, so we cannot give it a verdict. We would rather say we do not know than guess.'
    : 'Esta afirmación no está en nuestra base revisada, así que no podemos darte un veredicto. Preferimos decir que no lo sabemos antes que inventar.';
}

export function crisisHelp(lang = 'es') { return lang === 'en' ? 'Get help now' : 'Buscar ayuda ahora'; }
