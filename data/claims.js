// Verified claim index for Reply Ready.
// Every entry has at least one named institutional, expert or fact-checking source and a date checked.
// No claim here was collected from a private chat; provenance is labelled honestly.

export const INDEX_DATE = '2026-12-27';

export const CLAIMS = [
  {
    id: 'vapeo',
    themeEs: 'Vapeo', themeEn: 'Vaping', topicEs: 'el vapeo', topicEn: 'vaping',
    claim: 'Los vapeadores solo tienen agua y no hacen daño.',
    claimEn: 'Vapes are just water and are harmless.',
    verdict: 'Falso', verdictEn: 'False',
    fact: 'los vapeadores no son solo agua: la mayoría contiene nicotina y su aerosol puede incluir otras sustancias dañinas.',
    factEn: 'vapes are not just water: most contain nicotine, and their aerosol can include other harmful substances.',
    explanation: 'El líquido de un vapeador no es solo agua: suele llevar nicotina, aromas y disolventes, y el aerosol puede contener sustancias dañinas. La nicotina es muy adictiva y puede afectar al cerebro adolescente. El Ministerio de Sanidad advierte de que no se pueden excluir riesgos para los vasos sanguíneos, incluso sin nicotina.',
    explanationEn: 'The liquid in a vape is not just water: it usually contains nicotine, flavourings and solvents, and the aerosol can carry harmful substances. Nicotine is highly addictive and can affect the adolescent brain. The Spanish Ministry of Health warns that risks to blood vessels cannot be ruled out, even without nicotine.',
    sourceOrg: 'los CDC',
    sourceOrgEn: 'the CDC',
    sourceDate: 'consultado 27-12-2026',
    sourceDateEn: 'checked 27 Dec 2026',
    sources: [
      { org: 'Ministerio de Sanidad (PNSD)', title: 'Riesgos para la salud: cigarrillos electrónicos', url: 'https://pnsd.sanidad.gob.es/ciudadanos/informacion/cigarrilloelectronico/menuCigarrilloElectronico/riesgo.htm', date: '2022', checked: '2026-12-27' },
      { org: 'CDC', title: 'Datos breves sobre los riesgos de los cigarrillos electrónicos para jóvenes', url: 'https://www.cdc.gov/tobacco/basic_information/e-cigarettes/spanish/los-riesgos-de-los-cigarrillos-electronicos-para-jovenes.html', date: 'consultado 2026-12-27', checked: '2026-12-27' }
    ],
    provenanceEs: 'Tema de salud pública documentado por el Ministerio de Sanidad y los CDC; no se recogió de un chat.',
    provenanceEn: 'Public-health topic documented by the Spanish Ministry of Health and the CDC; not collected from a chat.',
    phrases: ['vapeadores solo agua', 'vapeadores solo tienen agua', 'vapeadores no hacen dano', 'vapear no hace dano', 'vape solo es agua', 'vape solo agua', 'vape no hace dano', 'cigarrillos electronicos solo agua', 'cigarrillos electronicos no hacen dano', 'vapes just water', 'vapes are just water', 'vapes harmless', 'vaping is harmless', 'vaping harmless', 'vape only water', 'e-cigarettes just water'],
    keywords: ['vapeador', 'vapeadores', 'vapear', 'vapeo', 'vape', 'vaper', 'cigarrillo electronico', 'cigarrillos electronicos', 'vaping', 'e-cigarette', 'e-cigarettes']
  },
  {
    id: 'energeticas',
    themeEs: 'Bebidas energéticas', themeEn: 'Energy drinks', topicEs: 'las bebidas energéticas', topicEn: 'energy drinks',
    claim: 'Las bebidas energéticas son solo refrescos con vitaminas y no afectan a los adolescentes.',
    claimEn: 'Energy drinks are just soft drinks with vitamins and do not affect teenagers.',
    verdict: 'Falso', verdictEn: 'False',
    fact: 'las bebidas energéticas no son solo refrescos con vitaminas: una lata de 500 ml puede tener 160 mg de cafeína y la AESAN no recomienda su consumo en adolescentes.',
    factEn: 'energy drinks are not just soft drinks with vitamins: a 500 ml can may contain 160 mg of caffeine, and AESAN does not recommend them for teenagers.',
    explanation: 'Una lata de 500 ml puede llevar 160 mg de cafeína (como dos cafés expreso) y entre 55 y 60 g de azúcar. La AESAN señala que más de 60 mg de cafeína en adolescentes de 11 a 17 años puede alterar el sueño, y que a partir de 160 mg puede provocar efectos psicológicos, conductuales y cardiovasculares. No se recomienda su consumo en adolescentes.',
    explanationEn: 'A 500 ml can may contain 160 mg of caffeine (about two espressos) and 55–60 g of sugar. AESAN notes that more than 60 mg of caffeine in 11–17-year-olds can disturb sleep, and from 160 mg it can cause psychological, behavioural and cardiovascular effects. It does not recommend energy drinks for teenagers.',
    sourceOrg: 'la AESAN',
    sourceOrgEn: 'AESAN (Spanish food safety agency)',
    sourceDate: '22-03-2022',
    sourceDateEn: '22 Mar 2022',
    sources: [
      { org: 'AESAN', title: 'Recomendaciones de consumo de bebidas energéticas', url: 'https://www.aesan.gob.es/actualidad/actualidad-noticias/recomendaciones_bebidas_energeticas', date: '22-03-2022', checked: '2026-12-27' }
    ],
    provenanceEs: 'Tema de salud pública documentado por la AESAN; no se recogió de un chat.',
    provenanceEn: 'Public-health topic documented by AESAN; not collected from a chat.',
    phrases: ['bebidas energeticas solo refrescos', 'bebidas energeticas no afectan', 'bebidas energeticas no hacen nada', 'energeticas no afectan a los adolescentes', 'energeticas son solo refrescos', 'energy drinks just soda', 'energy drinks are just soft drinks', 'energy drinks harmless', 'energy drinks do not affect teenagers', 'energy drinks no effect'],
    keywords: ['bebida energetica', 'bebidas energeticas', 'energetica', 'energetico', 'energy drink', 'energy drinks', 'cafeina', 'caffeine']
  },
  {
    id: 'protector-solar',
    themeEs: 'Callo solar', themeEn: 'Sun callus', topicEs: 'el callo solar', topicEn: 'the sun callus',
    claim: "El 'callo solar' protege la piel; hay que tomar el sol sin protector.",
    claimEn: "A 'sun callus' protects the skin; you should sunbathe without sunscreen.",
    verdict: 'Falso', verdictEn: 'False',
    fact: "el 'callo solar' no existe: la piel no se acostumbra al sol ni desarrolla una protección segura; la exposición sin protector acumula daño y aumenta el riesgo de cáncer de piel.",
    factEn: "a 'sun callus' does not exist: skin does not get used to the sun or develop safe protection; unprotected exposure accumulates damage and raises skin-cancer risk.",
    explanation: "La AEMPS desmiente el 'callo solar': no hay evidencia de que la piel pueda acostumbrarse al sol o crear una protección natural segura. El bronceado y el engrosamiento aparente son respuestas al daño de la radiación ultravioleta, no una defensa. La exposición sin protección acumula daño y aumenta el riesgo de cáncer de piel, sobre todo en la infancia y la juventud. La AEMPS recomienda fotoprotección y ropa, y evitar el sol entre las 12 y las 16.",
    explanationEn: "AEMPS debunks the 'sun callus': there is no evidence that skin can get used to the sun or build safe natural protection. Tanning and apparent thickening are responses to ultraviolet damage, not a defence. Unprotected exposure accumulates damage and raises skin-cancer risk, especially in childhood and youth. AEMPS recommends sunscreen and clothing, and avoiding the sun between 12:00 and 16:00.",
    sourceOrg: 'la AEMPS',
    sourceOrgEn: 'AEMPS (Spanish medicines agency)',
    sourceDate: '21-04-2026',
    sourceDateEn: '21 Apr 2026',
    sources: [
      { org: 'AEMPS', title: 'La AEMPS desmiente el "callo solar" y recuerda la importancia de una exposición solar segura', url: 'https://www.aemps.gob.es/informa/la-aemps-desmiente-el-callo-solar-y-recuerda-la-importancia-de-una-exposicion-solar-segura/', date: '21-04-2026', checked: '2026-12-27' },
      { org: 'AEMPS', title: 'La AEMPS recuerda cómo tomar el sol de forma segura', url: 'https://www.sanidad.gob.es/gabinete/notasPrensa.do?id=4610', date: '28-06-2019', checked: '2026-12-27' }
    ],
    provenanceEs: 'Tema de salud pública documentado por la AEMPS; no se recogió de un chat.',
    provenanceEn: 'Public-health topic documented by AEMPS; not collected from a chat.',
    phrases: ['callo solar', 'callo solar protege', 'callo solar es bueno', 'tomar el sol sin protector', 'tomar el sol sin crema', 'tomar el sol sin proteccion', 'sun callus', 'sun callus protects', 'sunbathe without sunscreen', 'sun without sunscreen', 'sunscreen is unnecessary'],
    keywords: ['callo solar', 'sin protector', 'sin crema', 'sin proteccion', 'sun callus', 'without sunscreen', 'no sunscreen']
  },
  {
    id: 'aspartamo',
    themeEs: 'Aspartamo', themeEn: 'Aspartame', topicEs: 'el aspartamo', topicEn: 'aspartame',
    claim: 'El aspartamo causa cáncer.',
    claimEn: 'Aspartame causes cancer.',
    verdict: 'Engañoso', verdictEn: 'Misleading',
    fact: 'el aspartamo está clasificado como posiblemente carcinógeno, pero la OMS mantiene que una ingesta habitual dentro de 40 mg/kg al día es segura.',
    factEn: 'aspartame is classified as possibly carcinogenic, but WHO maintains that usual intake within 40 mg/kg per day is safe.',
    explanation: 'El CIIC clasificó el aspartamo en el grupo 2B (posiblemente carcinógeno) por evidencia limitada. Esa clasificación describe si puede causar cáncer, no el riesgo a dosis normales. El Comité Mixto FAO/OMS (JECFA) mantuvo la ingesta diaria admisible en 40 mg/kg; para una persona de 70 kg son más de 9–14 latas de refresco dietético al día. Un consumo habitual dentro de ese límite se considera seguro.',
    explanationEn: 'IARC classified aspartame in group 2B (possibly carcinogenic) based on limited evidence. That classification describes whether it could cause cancer, not the risk at normal doses. The FAO/WHO expert committee (JECFA) kept the acceptable daily intake at 40 mg/kg; for a 70 kg adult that is more than 9–14 diet soft drinks a day. Usual intake within that limit is considered safe.',
    sourceOrg: 'la OMS y la FAO (JECFA)',
    sourceOrgEn: 'WHO and FAO (JECFA)',
    sourceDate: '14-07-2023',
    sourceDateEn: '14 Jul 2023',
    sources: [
      { org: 'OMS', title: 'Se publican los resultados de la evaluación del riesgo y la peligrosidad del aspartamo', url: 'https://www.who.int/es/news/item/14-07-2023-aspartame-hazard-and-risk-assessment-results-released', date: '14-07-2023', checked: '2026-12-27' }
    ],
    provenanceEs: 'Tema de salud pública documentado por la OMS; no se recogió de un chat.',
    provenanceEn: 'Public-health topic documented by WHO; not collected from a chat.',
    phrases: ['aspartamo causa cancer', 'aspartame causes cancer', 'aspartamo provoca cancer', 'aspartame cancer', 'edulcorante aspartamo cancer', 'el aspartamo es cancerigeno'],
    keywords: ['aspartamo', 'aspartame', 'edulcorante', 'edulcorantes']
  },
  {
    id: 'antibioticos',
    themeEs: 'Antibióticos', themeEn: 'Antibiotics', topicEs: 'los antibióticos', topicEn: 'antibiotics',
    claim: 'Los antibióticos curan los resfriados y la gripe.',
    claimEn: 'Antibiotics cure colds and the flu.',
    verdict: 'Falso', verdictEn: 'False',
    fact: 'los antibióticos solo tratan infecciones bacterianas; los resfriados y la gripe son causados por virus.',
    factEn: 'antibiotics only treat bacterial infections; colds and flu are caused by viruses.',
    explanation: 'Los antibióticos matan bacterias, no virus. Los resfriados y la gripe están causados por virus, así que los antibióticos no los curan ni los acortan. Tomarlos sin necesidad no ayuda y contribuye a la resistencia a los antibióticos, un problema de salud pública.',
    explanationEn: 'Antibiotics kill bacteria, not viruses. Colds and flu are caused by viruses, so antibiotics neither cure them nor shorten them. Taking them when they are not needed does not help and contributes to antibiotic resistance, a public-health problem.',
    sourceOrg: 'los CDC y la OMS',
    sourceOrgEn: 'the CDC and WHO',
    sourceDate: '24-04-2024',
    sourceDateEn: '24 Apr 2024',
    sources: [
      { org: 'CDC', title: 'Datos sobre el uso de antibióticos y la resistencia a los antimicrobianos', url: 'https://www.cdc.gov/antibiotic-use/es/data-research/facts-stats/index.html', date: '24-04-2024', checked: '2026-12-27' },
      { org: 'OMS', title: 'Resistencia a los antibióticos', url: 'https://www.who.int/es/news-room/fact-sheets/detail/antibiotic-resistance', date: 'consultado 2026-12-27', checked: '2026-12-27' }
    ],
    provenanceEs: 'Tema de salud pública documentado por los CDC y la OMS; no se recogió de un chat.',
    provenanceEn: 'Public-health topic documented by the CDC and WHO; not collected from a chat.',
    phrases: ['antibioticos curan resfriados', 'antibioticos curan la gripe', 'antibioticos sirven para resfriados', 'antibioticos para la gripe', 'antibiotics cure colds', 'antibiotics cure the flu', 'antibiotics cure flu', 'antibiotics for colds'],
    keywords: ['antibiotico', 'antibioticos', 'antibiotic', 'antibiotics']
  },
  {
    id: 'vph',
    themeEs: 'Vacuna del VPH', themeEn: 'HPV vaccine', topicEs: 'la vacuna del VPH', topicEn: 'the HPV vaccine',
    claim: 'La vacuna del VPH causa infertilidad.',
    claimEn: 'The HPV vaccine causes infertility.',
    verdict: 'Falso', verdictEn: 'False',
    fact: 'las vacunas contra el VPH no están relacionadas con la infertilidad, según la revisión del comité de seguridad de vacunas de la OMS.',
    factEn: 'HPV vaccines are not linked to infertility, according to the WHO vaccine safety committee review.',
    explanation: 'El comité de seguridad de vacunas de la OMS (GACVS) revisó en 2019 los datos sobre la vacuna del VPH y no encontró relación con la infertilidad; la Asociación Española de Pediatría lo resumió en 2020. La vacuna previene infecciones por VPH que pueden causar cáncer de cuello uterino.',
    explanationEn: 'The WHO Global Advisory Committee on Vaccine Safety (GACVS) reviewed the HPV vaccine data in 2019 and found no link to infertility; the Spanish Paediatric Association summarised it in 2020. The vaccine prevents HPV infections that can cause cervical cancer.',
    sourceOrg: 'la Asociación Española de Pediatría (CAV-AEP) y la OMS',
    sourceOrgEn: 'the Spanish Paediatric Association (CAV-AEP) and WHO',
    sourceDate: '13-02-2020',
    sourceDateEn: '13 Feb 2020',
    sources: [
      { org: 'CAV-AEP', title: 'La vacunación frente al VPH no está relacionada con la infertilidad', url: 'https://vacunasaep.org/profesionales/noticias/VPH-e-infertilidad-revision-GACVS', date: '13-02-2020', checked: '2026-12-27' },
      { org: 'OMS (GACVS)', title: 'Global Advisory Committee on Vaccine Safety, December 2019', url: 'https://www.who.int/groups/global-advisory-committee-on-vaccine-safety/topics/human-papillomavirus-vaccines/infertility', date: '2019', checked: '2026-12-27' }
    ],
    provenanceEs: 'Tema de salud pública documentado por la AEP y la OMS; no se recogió de un chat.',
    provenanceEn: 'Public-health topic documented by CAV-AEP and WHO; not collected from a chat.',
    phrases: ['vacuna vph causa infertilidad', 'vacuna del vph causa infertilidad', 'vacuna vph deja esteril', 'vacuna del papiloma deja esteril', 'vacuna papiloma infertilidad', 'hpv vaccine causes infertility', 'hpv vaccine infertility', 'gardasil infertility', 'gardasil causes infertility'],
    keywords: ['vph', 'papiloma', 'gardasil', 'cervarix', 'hpv', 'vacuna vph']
  },
  {
    id: 'movil',
    themeEs: 'Móvil y cáncer', themeEn: 'Mobile phones and cancer', topicEs: 'el móvil', topicEn: 'mobile phones',
    claim: 'Usar el móvil causa cáncer.',
    claimEn: 'Using a mobile phone causes cancer.',
    verdict: 'Sin evidencia', verdictEn: 'No evidence',
    fact: 'no hay evidencia convincente de que usar el móvil cause cáncer; la OMS no ha encontrado un aumento claro de riesgo.',
    factEn: 'there is no convincing evidence that mobile phone use causes cancer; WHO has not found a clear increase in risk.',
    explanation: 'La OMS revisó la evidencia sobre teléfonos móviles y cáncer: la considera controvertida, no ha encontrado un aumento claro de riesgo y señala que, si existiera un efecto, sería extremadamente pequeño. La ICNIRP actualizó en 2020 los límites de exposición. El CIIC clasificó los campos de radiofrecuencia como posiblemente carcinógenos (grupo 2B) en 2011 por evidencia limitada: eso no significa que el móvil cause cáncer, pero tampoco prueba una ausencia absoluta de riesgo.',
    explanationEn: 'WHO reviewed the evidence on mobile phones and cancer: it considers it controversial, has found no clear increase in risk, and says that if an effect exists it would be extremely small. ICNIRP updated its exposure limits in 2020. IARC classified radiofrequency fields as possibly carcinogenic (group 2B) in 2011 on limited evidence: that does not mean mobile phones cause cancer, but it does not prove absolute absence of risk either.',
    sourceOrg: 'la OMS y la ICNIRP',
    sourceOrgEn: 'WHO and ICNIRP',
    sourceDate: '2016 / 2020',
    sourceDateEn: '2016 / 2020',
    sources: [
      { org: 'OMS', title: 'Radiation: Electromagnetic fields', url: 'https://www.who.int/news-room/questions-and-answers/item/radiation-electromagnetic-fields', date: '04-08-2016', checked: '2026-12-27' },
      { org: 'ICNIRP', title: 'ICNIRP Guidelines for limiting exposure to electromagnetic fields (100 kHz to 300 GHz), 2020', url: 'https://www.icnirp.org/cms/upload/publications/ICNIRPrfgdl2020.pdf', date: '2020', checked: '2026-12-27' },
      { org: 'IARC', title: 'IARC classifies radiofrequency electromagnetic fields as possibly carcinogenic to humans (press release)', url: 'https://iarc.who.int/wp-content/uploads/2018/07/pr208_E.pdf', date: '31-05-2011', checked: '2026-12-27' }
    ],
    provenanceEs: 'Tema de salud pública documentado por la OMS; no se recogió de un chat.',
    provenanceEn: 'Public-health topic documented by WHO; not collected from a chat.',
    phrases: ['movil causa cancer', 'usar el movil causa cancer', 'telefono movil causa cancer', 'moviles causan cancer', 'mobile phone causes cancer', 'cell phone causes cancer', 'mobile phones cause cancer', 'phones cause cancer'],
    keywords: ['movil', 'moviles', 'telefono movil', 'mobile phone', 'mobile phones', 'cell phone', 'cell phones']
  },
  {
    id: 'limon',
    themeEs: 'Agua con limón', themeEn: 'Lemon water', topicEs: 'el agua con limón', topicEn: 'lemon water',
    claim: 'Beber agua con limón en ayunas cura el cáncer.',
    claimEn: 'Drinking lemon water on an empty stomach cures cancer.',
    verdict: 'Falso', verdictEn: 'False',
    fact: 'el agua con limón no cura el cáncer; ningún alimento por sí solo lo cura.',
    factEn: 'lemon water does not cure cancer; no single food cures it.',
    explanation: 'El agua con limón no cura el cáncer. Los estudios que sugieren propiedades anticancerígenas de algunos componentes de los cítricos son preliminares y se hicieron en células; la Asociación Española Contra el Cáncer incluye el zumo de limón en ayunas entre los mitos de alimentación y cáncer. Ningún alimento por sí solo cura o evita el cáncer.',
    explanationEn: 'Lemon water does not cure cancer. Studies suggesting anticancer properties of some citrus components are preliminary and were done in cells; the Spanish Association Against Cancer lists lemon juice on an empty stomach among food-and-cancer myths. No single food cures or prevents cancer.',
    sourceOrg: 'Maldita.es y la Asociación Española Contra el Cáncer',
    sourceOrgEn: 'Maldita.es and the Spanish Association Against Cancer',
    sourceDate: '2019 / 2020',
    sourceDateEn: '2019 / 2020',
    sources: [
      { org: 'Maldita.es', title: 'No, la limonada o el agua con limón no curan el cáncer', url: 'https://maldita.es/malditaciencia/20191211/no-la-limonada-o-el-agua-con-limon-no-curan-el-cancer/', date: '11-12-2019', checked: '2026-12-27' },
      { org: 'AECC', title: 'Mitos sobre alimentación y cáncer', url: 'https://contraelcancer.es/b/el-cancer/blog/mitos-alimentacion-cancer', date: '30-11-2020', checked: '2026-12-27' }
    ],
    provenanceEs: 'Documentado por Maldita.es (2019) y la AECC (2020); no se recogió de un chat.',
    provenanceEn: 'Documented by Maldita.es (2019) and AECC (2020); not collected from a chat.',
    phrases: ['agua con limon cura cancer', 'limon cura cancer', 'limonada cura cancer', 'zumo de limon cura cancer', 'limon en ayunas cura cancer', 'lemon water cures cancer', 'lemon cures cancer', 'lemonade cures cancer', 'lemon water cancer'],
    keywords: ['limon', 'limonada', 'zumo de limon', 'lemon', 'lemonade']
  },
  {
    id: 'vph-prevencion',
    themeEs: 'Vacuna del VPH: prevención', themeEn: 'HPV vaccine: prevention', topicEs: 'la vacuna del VPH', topicEn: 'the HPV vaccine',
    claim: 'La vacuna del VPH ayuda a prevenir el cáncer de cuello uterino.',
    claimEn: 'The HPV vaccine helps prevent cervical cancer.',
    verdict: 'Verdadero', verdictEn: 'True',
    fact: 'la vacunación contra el VPH reduce de forma significativa el riesgo de cáncer de cuello uterino, junto con las pruebas de cribado.',
    factEn: 'HPV vaccination significantly reduces the risk of cervical cancer, together with screening.',
    explanation: 'La OMS señala que el cáncer de cuello uterino se puede prevenir en gran medida: la vacunación contra el VPH y las pruebas de cribado reducen de forma significativa el riesgo. La vacuna no elimina todos los riesgos, pero es una herramienta preventiva importante; la OMS recomienda vacunar al 90% de las niñas antes de los 15 años.',
    explanationEn: 'WHO says cervical cancer can be largely prevented: HPV vaccination and screening significantly reduce the risk. The vaccine does not remove every risk, but it is an important preventive tool; WHO recommends vaccinating 90% of girls before age 15.',
    sourceOrg: 'la OMS',
    sourceOrgEn: 'WHO',
    sourceDate: '10-11-2026',
    sourceDateEn: '10 Nov 2026',
    sources: [
      { org: 'OMS', title: 'Cáncer de cuello uterino', url: 'https://www.who.int/es/news-room/fact-sheets/detail/human-papillomavirus-(hpv)-and-cervical-cancer', date: '10-11-2026', checked: '2026-12-27' }
    ],
    provenanceEs: 'Tema de salud pública documentado por la OMS; no se recogió de un chat.',
    provenanceEn: 'Public-health topic documented by WHO; not collected from a chat.',
    phrases: ['vacuna vph previene cancer', 'vacuna del vph previene el cancer', 'vacuna vph ayuda a prevenir', 'vacuna del vph ayuda a prevenir', 'vacuna del papiloma previene', 'vacuna vph reduce el riesgo de cancer', 'hpv vaccine prevents cancer', 'hpv vaccine helps prevent', 'hpv vaccine prevents cervical cancer', 'vaccine prevents cervical cancer'],
    keywords: ['cancer de cuello uterino', 'cervical cancer', 'previene el cancer', 'prevents cancer', 'reduce el riesgo de cancer']
  }
];


export const HELP_LINKS = [
  { label: 'Maldita.es', url: 'https://maldita.es/' },
  { label: 'Newtral', url: 'https://www.newtral.es/' },
  { label: 'EFE Verifica', url: 'https://www.efe.com/efe/espana/efeverifica/50001354' },
  { label: 'OMS — salud', url: 'https://www.who.int/es/health-topics' }
];

export const CRISIS = {
  es: {
    title: 'Esto no es un bulo que podamos verificar aquí.',
    body: 'Si hay riesgo inmediato, llama al 112. Si tienes pensamientos de suicidio, en España puedes llamar al 024. Si estás pasando por un problema con la comida o con tu cuerpo, habla con un adulto de confianza o con tu médico. No des un veredicto a una urgencia.',
    links: [
      { label: 'Emergencias 112', url: 'tel:112' },
      { label: 'Línea 024 (conducta suicida)', url: 'https://www.sanidad.gob.es/linea024/' },
      { label: 'ANAR 116 111', url: 'https://www.anar.org/' }
    ]
  },
  en: {
    title: 'This is not a rumour we can verify here.',
    body: 'If there is immediate danger, call 112 (Spain). If you are having thoughts of suicide, in Spain you can call 024. If you are struggling with food or your body, talk to a trusted adult or a doctor. Do not give a verdict on an emergency.',
    links: [
      { label: 'Emergencies 112', url: 'tel:112' },
      { label: 'Línea 024 (suicide prevention)', url: 'https://www.sanidad.gob.es/linea024/' },
      { label: 'ANAR 116 111', url: 'https://www.anar.org/' }
    ]
  }
};
