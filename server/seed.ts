import mysql from "mysql2/promise";

const CATEGORIES = [
  { id: 1, name: "Cardiologia", slug: "cardiologia" },
  { id: 2, name: "Prevenção", slug: "prevencao" },
  { id: 3, name: "Estilo de Vida", slug: "estilo-de-vida" },
  { id: 4, name: "Hipertensão", slug: "hipertensao" },
  { id: 5, name: "Colesterol", slug: "colesterol" },
  { id: 6, name: "Serviços", slug: "servicos" },
];

const POSTS = [
  {
    id: 1,
    title: "Eletrocardiograma: o que é, para que serve e quando fazer",
    slug: "eletrocardiograma-o-que-e-para-que-serve-e-quando-fazer",
    excerpt: "O eletrocardiograma (ECG) é um dos exames mais solicitados na cardiologia. Entenda como funciona, o que ele detecta e em quais situações ele é indicado.",
    categoryId: 1,
    coverImage: "/eletrocardiograma-cover.webp",
    content: `## O que é o eletrocardiograma?

O eletrocardiograma (ECG) é um exame que registra a atividade elétrica do coração ao longo do tempo. Por meio de eletrodos posicionados no tórax, nos pulsos e nos tornozelos, o aparelho capta os impulsos elétricos que coordenam cada batimento cardíaco e os transforma em um traçado gráfico — a "linha do coração" que aparece nos filmes e séries médicas.

O exame é rápido, indolor, não invasivo e fornece informações valiosas sobre o funcionamento do coração em repouso. Leva cerca de 5 a 10 minutos para ser realizado e não exige preparo especial.

## O que o ECG detecta?

O eletrocardiograma é útil para identificar uma série de condições cardíacas:

- **Arritmias cardíacas** — alterações no ritmo ou na frequência dos batimentos (bradicardia, taquicardia, fibrilação atrial, bloqueios)
- **Infarto agudo do miocárdio** — o ECG pode mostrar sinais de infarto em curso ou de infarto antigo (sequela)
- **Sobrecarga cardíaca** — aumento das câmaras do coração (ventrículos e átrios)
- **Distúrbios de condução** — bloqueios no sistema elétrico do coração
- **Alterações por medicamentos ou eletrólitos** — potássio e magnésio, por exemplo, afetam o traçado elétrico
- **Pericardite** — inflamação do saco que envolve o coração

É importante saber que o ECG em repouso tem limitações: ele registra o coração apenas naquele momento. Um ECG normal não exclui doença coronariana — um paciente pode ter obstrução significativa nas artérias e ter um ECG absolutamente normal em repouso.

## Quando o ECG é indicado?

O eletrocardiograma é solicitado em diversas situações clínicas, como **cardiologista em São Paulo**, o Dr. Bruno Mioto avalia individualmente:

- Avaliação pré-operatória (especialmente em pacientes com fatores de risco cardiovascular ou acima de 40 anos)
- Check-up cardiológico de rotina
- Investigação de palpitações, tontura ou síncope (desmaio)
- Dor no peito ou falta de ar
- Hipertensão arterial (para avaliar sobrecarga ventricular)
- Monitoramento de pacientes com doença cardíaca conhecida
- Avaliação antes de iniciar atividade física intensa

## ECG x Holter x Teste ergométrico: qual a diferença?

O ECG convencional captura apenas alguns segundos de atividade elétrica. Em casos onde a arritmia é esporádica, pode ser necessário um **Holter de 24 horas** — um monitor portátil que registra o coração continuamente por 24 a 48 horas.

Já o **teste ergométrico** (ou "esteira") combina o ECG com exercício físico progressivo, permitindo identificar isquemia (falta de sangue no coração) que só aparece sob esforço. É um exame diferente e com indicações específicas.

## O ECG substitui outros exames cardíacos?

Não. O ECG é um exame de triagem — muito útil, barato e amplamente disponível, mas com limitações. Ele integra uma avaliação cardiológica completa que pode incluir ecocardiograma, exames laboratoriais, teste ergométrico ou outros exames de imagem, conforme a necessidade clínica de cada paciente.

Se você está em Pinheiros, São Paulo, e quer realizar um check-up cardiológico completo com um **cardiologista em Pinheiros**, o consultório do Dr. Bruno Mioto está disponível para avaliação personalizada.`,
  },
  {
    id: 2,
    title: "Hipertensão arterial: o que é, sintomas, causas e tratamento",
    slug: "pressao-alta-o-que-e-hipertensao-arterial-e-como-controlar",
    excerpt: "A hipertensão arterial afeta cerca de 35% dos adultos brasileiros e é a principal causa de infarto, AVC e insuficiência renal. Entenda como reconhecer, diagnosticar e tratar a pressão alta.",
    categoryId: 4,
    coverImage: "/hipertensao-cover.webp",
    content: `## O que é hipertensão arterial?

Hipertensão arterial — popularmente chamada de pressão alta — é uma condição em que a força do sangue contra as paredes das artérias está cronicamente elevada. O diagnóstico é feito quando a pressão arterial se mantém igual ou acima de **140/90 mmHg** em medições repetidas.

É a doença cardiovascular mais comum no Brasil: afeta cerca de 35% dos adultos e é a principal causa de infarto, AVC e insuficiência renal.

## Como a pressão arterial é classificada?

A Diretriz Brasileira de Hipertensão Arterial 2025 da Sociedade Brasileira de Cardiologia (SBC) classifica a pressão da seguinte forma:

| Classificação | Sistólica (mmHg) | Diastólica (mmHg) |
|---|---|---|
| Normal | < 120 | < 80 |
| Pré-hipertensão | 120–139 | 80–89 |
| Hipertensão estágio 1 | 140–159 | 90–99 |
| Hipertensão estágio 2 | 160–179 | 100–109 |
| Hipertensão estágio 3 | ≥ 180 | ≥ 110 |

Valores entre 120–139/80–89 mmHg são classificados como **pré-hipertensão** e já indicam necessidade de mudanças no estilo de vida e acompanhamento médico, mesmo sem diagnóstico formal de hipertensão.

## A hipertensão tem sintomas?

Na maioria dos casos, não. Por isso é chamada de "assassina silenciosa" — a pessoa convive com a pressão alta por anos sem perceber.

Quando sintomas aparecem, geralmente indicam níveis muito elevados ou complicações já instaladas:

- Dor de cabeça intensa, especialmente na nuca
- Tontura ou sensação de cabeça pesada
- Visão turva ou flashes de luz
- Sangramento nasal
- Falta de ar aos esforços

Esses sinais não são específicos e podem estar ausentes mesmo com pressão muito alta. A única forma confiável de saber é medir a pressão regularmente.

## Quais são as causas da pressão alta?

Em 90% dos casos, a hipertensão é chamada de **primária ou essencial** — sem uma causa única identificável. Ela resulta da combinação de fatores:

- Histórico familiar (genética)
- Alimentação com excesso de sal e gordura
- Sedentarismo
- Obesidade e sobrepeso
- Tabagismo e consumo excessivo de álcool
- Estresse crônico e fatores psicossociais
- Distúrbios do sono, incluindo apneia obstrutiva do sono
- Envelhecimento

Os 10% restantes têm causa identificável (**hipertensão secundária**), como doenças renais, alterações hormonais (hipotireoidismo, hiperaldosteronismo) ou uso de medicamentos como anti-inflamatórios e anticoncepcionais orais.

## Como é feito o diagnóstico?

O diagnóstico exige pelo menos duas medições elevadas em ocasiões diferentes, em repouso e com técnica adequada. O cardiologista pode solicitar:

- **MAPA** (Monitorização Ambulatorial da Pressão Arterial): registra a pressão durante 24 horas, incluindo durante o sono
- **MRPA** (Monitorização Residencial da Pressão Arterial): medições realizadas em casa ao longo de dias
- Exames laboratoriais e de imagem para avaliar impacto nos órgãos-alvo (coração, rins, olhos)

A Diretriz SBC 2025 reforça o uso de MAPA ou MRPA para confirmação diagnóstica e para identificar fenótipos como hipertensão do avental branco e hipertensão mascarada.

## Hipertensão tem cura?

A hipertensão primária não tem cura, mas tem controle eficaz. Com tratamento adequado, é possível manter a pressão em níveis seguros e prevenir complicações.

A hipertensão secundária pode ser curada ao tratar a causa de base.

## Como tratar a pressão alta?

O tratamento combina mudanças no estilo de vida com, quando necessário, medicamentos.

### Mudanças de estilo de vida

A Diretriz SBC 2025 recomenda medidas não medicamentosas para todos os pacientes com pressão acima de 120/80 mmHg:

- Reduzir o sal para menos de 5 g por dia
- Adotar dieta rica em frutas, vegetais e grãos integrais (padrão DASH)
- Praticar atividade física regular (pelo menos 150 minutos por semana)
- Manter peso adequado
- Parar de fumar
- Limitar o consumo de álcool
- Cuidar da qualidade do sono
- Gerenciar o estresse

### Medicamentos

Existem diversas classes de anti-hipertensivos: diuréticos, betabloqueadores, inibidores da ECA (IECA), bloqueadores do receptor de angiotensina (BRA) e bloqueadores de canal de cálcio. A escolha depende do perfil de cada paciente, das comorbidades e dos riscos individuais.

A meta pressórica estabelecida pela Diretriz SBC 2025 é **abaixo de 130/80 mmHg para todos os pacientes**, independentemente da idade ou risco cardiovascular. O tratamento deve ser sempre individualizado e acompanhado por um cardiologista.

## Quando procurar um cardiologista?

- Se sua pressão estiver igual ou acima de 130/80 mmHg em medições repetidas (faixa de pré-hipertensão)
- Se você tem histórico familiar de hipertensão, infarto ou AVC
- Se já tem diagnóstico, mas a pressão não está controlada
- Se apresentou qualquer sintoma mencionado acima
- Antes de iniciar atividade física intensa

Como cardiologista em São Paulo, realizo avaliação completa do risco cardiovascular, com exames e acompanhamento personalizado para cada paciente.

## FAQ — Perguntas frequentes sobre hipertensão

**Pressão 13 por 8 é alta?** Pela Diretriz SBC 2025, valores entre 120–139/80–89 mmHg são classificados como pré-hipertensão. Uma pressão de 130/80 está nessa faixa: não configura diagnóstico de hipertensão, mas indica risco aumentado e justifica mudanças no estilo de vida e acompanhamento médico.

**Posso parar o remédio quando a pressão normalizar?** Não sem orientação médica. A pressão normaliza porque o medicamento está funcionando. Suspender sem acompanhamento pode causar rebote perigoso.

**Jovem pode ter pressão alta?** Sim. A hipertensão pode surgir em qualquer idade. Em jovens, investigar causas secundárias é especialmente importante.

**Sal light é seguro para hipertenso?** Com moderação e orientação médica. O sal light substitui parte do sódio por potássio, mas não elimina a necessidade de redução global do consumo de sal.

**Estresse causa hipertensão?** O estresse agudo eleva a pressão temporariamente. O estresse crônico, assim como fatores psicossociais em geral, contribui para o desenvolvimento da hipertensão ao longo do tempo.`,
  },
  {
    id: 3,
    title: "Alimentação saudável para o coração: o que a ciência recomenda",
    slug: "alimentacao-saudavel-para-o-coracao-o-que-a-ciencia-recomenda",
    excerpt: "A dieta é um dos pilares da saúde cardiovascular. Saiba quais alimentos protegem o coração, quais devem ser evitados e como montar um padrão alimentar cardioprotetor.",
    categoryId: 3,
    coverImage: "/alimentacao-saudavel-cover.webp",
    content: `## A dieta e o coração: por que a alimentação importa tanto?

O padrão alimentar influencia diretamente os principais fatores de risco cardiovascular: colesterol, pressão arterial, glicemia, peso corporal e inflamação sistêmica. Não existe nenhum medicamento que faça o que uma dieta saudável faz — de forma sustentável, sem efeitos colaterais e com benefícios que vão muito além do coração.

A boa notícia é que não existe uma única "dieta do coração". O que a ciência cardiovascular mostrou nos últimos 30 anos é que alguns **padrões alimentares** são consistentemente associados a menor risco cardiovascular.

## O que comer para proteger o coração?

### Gorduras boas: um aliado mal compreendido

Por décadas, toda gordura foi tratada como inimiga do coração. Hoje sabemos que o tipo de gordura importa muito mais do que a quantidade.

**Gorduras insaturadas** — presentes no azeite de oliva, abacate, oleaginosas (castanhas, nozes, amêndoas) e peixes gordurosos (salmão, sardinha, atum) — têm efeito cardioprotetor. Reduzem o LDL, elevam o HDL e têm propriedades anti-inflamatórias.

**Ômega-3** — encontrado em peixes de água fria e sementes de linhaça — reduz triglicerídeos, melhora a função vascular e tem efeito antiarrítmico.

### Fibras: o nutriente esquecido

As fibras solúveis (aveia, leguminosas, frutas) reduzem a absorção de colesterol no intestino. Uma dieta rica em fibras está associada a menor risco de doenças cardíacas, diabetes e hipertensão.

### Frutas, verduras e legumes

O consumo de pelo menos 5 porções ao dia de frutas e vegetais fornece antioxidantes, potássio, folato e fibras — todos com efeitos cardiovasculares positivos.

## O que evitar ou reduzir?

- **Gorduras saturadas** (carnes gordurosas, laticínios integrais, alimentos ultraprocessados): elevam o LDL-colesterol
- **Gorduras trans** (margarinas hidrogenadas, biscoitos industrializados): elevam o LDL e reduzem o HDL
- **Sal em excesso**: principal fator dietético de hipertensão arterial
- **Açúcar e carboidratos refinados**: elevam triglicerídeos e contribuem para resistência à insulina
- **Álcool em excesso**: eleva a pressão arterial e os triglicerídeos

## Qual dieta seguir? Dieta Mediterrânea ou DASH?

Ambas têm evidência científica robusta de benefício cardiovascular.

A **Dieta Mediterrânea** enfatiza azeite de oliva, peixes, leguminosas, cereais integrais, frutas e vegetais, com consumo moderado de vinho tinto. Mostrou redução significativa de eventos cardiovasculares no estudo PREDIMED.

A **Dieta DASH** (Dietary Approaches to Stop Hypertension) foi desenvolvida especificamente para reduzir a pressão arterial: rica em frutas, vegetais, laticínios com baixo teor de gordura e cereais integrais, com redução de sódio, gordura saturada e açúcar.

Na prática, ambas compartilham os mesmos pilares: alimentos naturais, gorduras de qualidade, fibras e redução de ultraprocessados.

## Alimentação e colesterol: o que realmente funciona?

Contrariando o senso comum, o consumo de ovos moderado (até 1 por dia) não eleva significativamente o LDL na maioria das pessoas. O maior impacto no colesterol vem da gordura saturada e trans, não do colesterol dietético.

Para quem tem colesterol alto, a combinação de dieta adequada com medicação (quando indicada) pelo **cardiologista em São Paulo** é a estratégia mais eficaz. A dieta isolada reduz o LDL em cerca de 10-20%; medicamentos como as estatinas podem reduzir 40-60%.`,
  },
  {
    id: 4,
    title: "Colesterol alto: entenda os números e as metas que realmente importam",
    slug: "colesterol-alto-entenda-os-numeros-e-as-metas-que-realmente-importam",
    excerpt: "Colesterol alto não é tudo igual. Entenda a diferença entre LDL, HDL e triglicerídeos, por que as metas variam de paciente para paciente e o que fazer quando os números estão fora do ideal.",
    categoryId: 5,
    coverImage: "/colesterol-alto-cover.webp",
    content: `## O que é colesterol e por que ele importa?

O colesterol é uma gordura produzida pelo fígado e obtida através da alimentação. É essencial para o organismo — faz parte da membrana de todas as células, é precursor de hormônios e da vitamina D. O problema não é o colesterol em si, mas seu excesso e, especialmente, o tipo de partícula que o transporta.

## LDL, HDL e triglicerídeos: o que cada um significa?

**LDL (colesterol "ruim"):** é o principal alvo do tratamento cardiovascular. Quando em excesso, o LDL penetra na parede das artérias, oxida-se e desencadeia a formação de placas ateroscleróticas. Quanto mais alto o LDL — e por mais tempo — maior o risco de infarto e AVC.

**HDL (colesterol "bom"):** remove o colesterol das artérias e o leva de volta ao fígado para ser eliminado. Níveis baixos de HDL (abaixo de 40 mg/dL em homens e 50 mg/dL em mulheres) são fator de risco independente para doenças cardiovasculares.

**Triglicerídeos:** gorduras circulantes no sangue, fortemente influenciadas por carboidratos refinados, açúcar e álcool. Níveis elevados (acima de 150 mg/dL) aumentam o risco cardiovascular, especialmente quando associados a LDL alto e HDL baixo.

**Colesterol não-HDL:** soma de todas as partículas aterogênicas (LDL + VLDL). É um marcador mais completo que o LDL isolado.

## Quais são as metas de LDL?

As metas de LDL são **individualizadas** de acordo com o risco cardiovascular global. Não existe uma meta única para todos:

| Categoria de risco | Meta de LDL-colesterol |
|---|---|
| Baixo risco | < 115 mg/dL |
| Risco intermediário | < 100 mg/dL |
| Alto risco | < 70 mg/dL |
| Risco muito alto (ex: pós-infarto) | < 50 mg/dL |
| Risco extremo (mais de um evento grave, ou um evento somado a outras condições de alto risco) | < 40 mg/dL |

Por isso, saber apenas que o colesterol está "alterado" não é suficiente. O que importa é saber **qual é a sua meta**, dado o seu perfil de risco. Um LDL de 90 mg/dL pode ser ótimo para uma pessoa de baixo risco e insuficiente para um paciente pós-infarto. Se você está com o exame na mão, veja [o que significa cada valor de LDL](/blog/ldl-100-130-160-e-normal).

## Como calcular o risco cardiovascular?

O risco cardiovascular é calculado com base em vários fatores: idade, sexo, pressão arterial, colesterol, tabagismo, diabetes, histórico familiar. A [Diretriz Brasileira de Dislipidemias de 2025](https://doi.org/10.36660/abc.20250640) recomenda a calculadora PREVENT, que estima a probabilidade de um evento cardiovascular nos próximos 10 anos em pessoas de 30 a 79 anos.

Essa estratificação é feita pelo **cardiologista** e determina quão agressivo deve ser o tratamento.

## Quando tratar com medicamento?

A decisão de iniciar um medicamento para colesterol não depende apenas dos números — depende do risco cardiovascular global do paciente. Para alguns, mudanças no estilo de vida são suficientes. Para outros, especialmente pacientes de alto risco, a medicação é indispensável mesmo com colesterol "apenas levemente elevado".

As **estatinas** são os medicamentos mais usados e com melhor evidência de redução de eventos cardiovasculares. Quando a meta não é atingida com estatina, pode-se adicionar [ezetimiba](/blog/estatina-e-ezetimiba-juntas-quando-comecar) ou inibidores de PCSK9.

Se você quer entender seu perfil lipídico e saber se seu tratamento está adequado, agende uma consulta com o Dr. Bruno Mioto, **cardiologista em São Paulo** especializado em prevenção cardiovascular e dislipidemia.`,
  },
  {
    id: 5,
    title: "Infarto do miocárdio: sintomas, prevenção e o que fazer em uma emergência",
    slug: "infarto-do-miocardio-sintomas-prevencao-e-o-que-fazer-em-emergencia",
    excerpt: "O infarto é uma emergência médica em que cada minuto conta. Conheça os sintomas, os fatores de risco e o que fazer diante de uma suspeita de infarto.",
    categoryId: 1,
    coverImage: "/infarto-cover.webp",
    content: `## O que é um infarto?

O infarto agudo do miocárdio ocorre quando o fluxo de sangue para uma parte do músculo cardíaco é interrompido — geralmente pela ruptura de uma placa aterosclerótica seguida de formação de um coágulo. Sem sangue, as células do coração começam a morrer em minutos. Quanto mais tempo leva para restaurar o fluxo, maior o dano permanente ao músculo cardíaco.

"Tempo é músculo" — essa frase resume a urgência do tratamento do infarto.

## Quais são os sintomas?

O sintoma clássico é a **dor ou pressão no peito**, frequentemente descrita como uma sensação de aperto, queimação ou peso. Mas o infarto pode se apresentar de formas variadas:

**Sintomas típicos:**
- Dor ou pressão no centro do peito, que pode irradiar para o braço esquerdo, pescoço, mandíbula ou costas
- Dor que dura mais de 15–20 minutos
- Suor frio e náusea associados à dor

**Sintomas atípicos (mais comuns em mulheres, diabéticos e idosos):**
- Falta de ar sem dor no peito
- Dor abdominal ou na mandíbula isolada
- Cansaço intenso e incomum
- Tontura ou mal-estar

Nunca ignore uma dor no peito persistente. Na dúvida, acione o SAMU (192) ou vá ao pronto-socorro imediatamente.

## O que fazer diante de suspeita de infarto?

1. **Ligue imediatamente para o SAMU (192)** ou peça para ser levado ao pronto-socorro mais próximo
2. **Não dirija você mesmo** — o risco de perder a consciência é real
3. **Não espere os sintomas passarem** — cada minuto sem tratamento significa mais músculo cardíaco perdido
4. **Mastigue um comprimido de AAS 100mg** se disponível e não houver contraindicação (alergia ou sangramento ativo) — isso pode reduzir o tamanho do coágulo

## Fatores de risco para infarto

Os principais fatores de risco modificáveis são:
- Hipertensão arterial não controlada
- Colesterol LDL elevado (especialmente sem atingir metas)
- Diabetes mellitus
- Tabagismo
- Obesidade e sedentarismo
- Estresse crônico

A prevenção é sempre melhor do que o tratamento. Como **cardiologista preventivo em São Paulo**, o Dr. Bruno Mioto trabalha com estratificação de risco cardiovascular e tratamento intensivo dos fatores de risco — para que o infarto nunca aconteça.

## Vida após o infarto

Sobreviver ao infarto é apenas o primeiro passo. A prevenção secundária — evitar um novo evento — é tão ou mais importante que o tratamento agudo. Isso inclui medicação rigorosa (estatinas, antiagregantes plaquetários, beta-bloqueadores, entre outros), reabilitação cardíaca e controle intensivo dos fatores de risco.

Um acompanhamento especializado com **cardiologista em Pinheiros** é fundamental para garantir que as metas terapêuticas sejam atingidas e mantidas após o infarto.`,
  },
  {
    id: 6,
    title: "Check-up cardiológico: quando fazer e o que esperar",
    slug: "check-up-cardiologico-quando-fazer-e-o-que-esperar",
    excerpt: "O check-up cardiológico é uma avaliação preventiva que identifica riscos antes que eles causem problemas. Saiba quando fazer, quais exames esperar e por que ele é essencial.",
    categoryId: 2,
    coverImage: "/check-up-cover.webp",
    content: `## O que é um check-up cardiológico?

O check-up cardiológico é uma avaliação preventiva do coração e do sistema cardiovascular. Seu objetivo é identificar fatores de risco, detectar doenças em fase inicial — quando o tratamento é mais eficaz — e orientar medidas preventivas personalizadas.

Não é um exame único. É um conjunto de avaliações clínicas e exames complementares escolhidos de acordo com o perfil de cada paciente: idade, sexo, histórico familiar, fatores de risco conhecidos e queixas específicas.

## Quem deve fazer?

Qualquer adulto se beneficia de uma avaliação cardiológica periódica. Mas algumas situações tornam o check-up especialmente importante:

- Homens a partir de 40 anos
- Mulheres a partir de 45–50 anos (ou após a menopausa)
- Pessoas com histórico familiar de infarto ou morte súbita antes dos 55 anos (homens) ou 65 anos (mulheres)
- Pacientes com diabetes, hipertensão ou colesterol elevado
- Fumantes ou ex-fumantes
- Pessoas com obesidade ou sobrepeso
- Qualquer pessoa que deseja iniciar atividade física intensa
- Pacientes com palpitações, falta de ar ou dor no peito, mesmo que esporádicos

## O que é avaliado em um check-up cardiológico?

**Consulta clínica:** história completa, incluindo sintomas, histórico familiar, medicamentos em uso, estilo de vida, fatores de risco. Exame físico com aferição da pressão arterial, ausculta cardíaca e pulmonar, avaliação dos pulsos periféricos.

**Exames laboratoriais:** perfil lipídico completo (LDL, HDL, triglicerídeos, colesterol total), glicemia de jejum, hemograma, função renal e hepática, TSH (tireoide), entre outros conforme indicação.

**Eletrocardiograma (ECG):** avalia o ritmo cardíaco, possíveis alterações elétricas, sequelas de infarto e sobrecarga das câmaras.

**Ecocardiograma:** ultrassom do coração que avalia a estrutura e função cardíaca — tamanho das câmaras, espessura das paredes, função dos ventrículos e das valvas.

**Teste ergométrico:** avalia o comportamento da pressão e do ritmo durante o esforço físico, e pode detectar isquemia (falta de fluxo coronariano) que só aparece sob esforço.

**Outros exames:** [escore de cálcio coronário](/blog/escore-de-calcio-o-que-e-valores-e-o-que-fazer-com-o-resultado), Holter 24h, mapa de pressão arterial — conforme a indicação clínica.

## Com que frequência fazer?

Para pacientes de baixo risco sem queixas, uma avaliação a cada 2–3 anos costuma ser suficiente. Para quem tem fatores de risco ou está em tratamento de condição cardiovascular, o acompanhamento pode ser anual ou mais frequente.

O Dr. Bruno Mioto, **cardiologista em São Paulo**, oferece check-up cardiológico personalizado, com avaliação clínica detalhada e solicitação criteriosamente individualizada de exames — sem excessos, sem subdiagnóstico.`,
  },
  {
    id: 7,
    title: "Atividade física e saúde do coração: benefícios, cuidados e como começar",
    slug: "atividade-fisica-e-saude-do-coracao-beneficios-cuidados-e-como-comecar",
    excerpt: "O exercício físico é um dos mais poderosos protetores cardiovasculares disponíveis. Mas há cuidados importantes antes de começar. Entenda os benefícios e como fazer de forma segura.",
    categoryId: 3,
    coverImage: "/atividade-fisica-cover.webp",
    content: `## Por que o exercício protege o coração?

A atividade física regular é um dos pilares mais sólidos da saúde cardiovascular. Os benefícios são múltiplos e cientificamente comprovados:

- **Reduz a pressão arterial** — o exercício aeróbico regular reduz a pressão sistólica em média 5–7 mmHg em hipertensos
- **Melhora o perfil lipídico** — eleva o HDL (colesterol "bom") e reduz triglicerídeos
- **Controla o peso** — reduz gordura abdominal, um importante fator de risco cardiovascular
- **Melhora a sensibilidade à insulina** — protege contra diabetes tipo 2
- **Reduz a inflamação** — marcadores inflamatórios como a PCR tendem a cair com exercício regular
- **Fortalece o músculo cardíaco** — o coração de quem se exercita bate com mais eficiência
- **Reduz o estresse** — com impacto direto na pressão arterial e no risco cardiovascular

Estudos mostram que pessoas sedentárias têm risco cardiovascular de 1,5 a 2 vezes maior do que pessoas ativas. E o benefício começa cedo: mesmo caminhadas leves de 30 minutos por dia já reduzem o risco de eventos cardiovasculares.

## Quanto exercício é necessário?

As diretrizes cardiovasculares recomendam:

- **Pelo menos 150 minutos por semana** de exercício aeróbico de intensidade moderada (caminhada rápida, natação, ciclismo) **OU**
- **75 minutos por semana** de exercício de alta intensidade (corrida, HIIT)
- **Mais 2 sessões por semana** de exercícios de resistência (musculação, pilates)

Para quem está sedentário, qualquer quantidade de exercício é melhor do que nenhuma. O objetivo é progredir gradualmente.

## Preciso de avaliação médica antes de começar?

**Sim — especialmente se:**
- Você tem mais de 40 anos e está sedentário
- Tem fatores de risco conhecidos (hipertensão, diabetes, colesterol alto)
- Tem histórico familiar de infarto ou morte súbita precoce
- Planeja iniciar atividade física intensa
- Sente qualquer sintoma durante esforço (dor no peito, falta de ar desproporcional, palpitações, tontura)

A avaliação pré-participação com **cardiologista em São Paulo** inclui anamnese detalhada, ECG e, em alguns casos, teste ergométrico — para garantir que o exercício seja seguro e eficaz.

## Musculação faz mal para o coração?

Não, desde que feita corretamente e com avaliação prévia adequada. O exercício de resistência tem benefícios complementares ao aeróbico: melhora a composição corporal, reduz a resistência à insulina e contribui para o controle da pressão arterial a longo prazo. Hipertensos não controlados devem evitar cargas muito elevadas, mas o exercício de resistência moderado é seguro e benéfico para a grande maioria dos pacientes.

## Morte súbita no esporte: risco real ou mito?

A morte súbita durante o exercício é rara, mas real — e tem causas diferentes dependendo da faixa etária. Em jovens (abaixo de 35 anos), geralmente está relacionada a doenças cardíacas estruturais congênitas não diagnosticadas. Em adultos mais velhos, a principal causa é a doença coronariana (aterosclerose).

A avaliação médica pré-participação existe exatamente para identificar condições que contraindiquem o exercício intenso — e são relativamente raras. Para a grande maioria das pessoas, o benefício do exercício supera em muito qualquer risco.`,
  },
  {
    id: 8,
    title: "Avaliação pré-operatória cardiológica: o que é e quando é necessária",
    slug: "avaliacao-pre-operatoria-cardiologica-o-que-e-e-quando-e-necessaria",
    excerpt: "Antes de uma cirurgia, o cardiologista avalia o risco cardíaco e define se o paciente está em condições seguras para o procedimento. Entenda como funciona essa avaliação.",
    categoryId: 6,
    coverImage: "/preop-cover.webp",
    content: `## O que é a avaliação pré-operatória cardiológica?

A avaliação pré-operatória cardiológica é uma consulta especializada realizada antes de procedimentos cirúrgicos para identificar riscos cardíacos e definir as condições de segurança para a anestesia e a cirurgia.

Seu objetivo não é autorizar ou vetar uma cirurgia — essa decisão é do cirurgião e do anestesista. O papel do cardiologista é fornecer uma avaliação detalhada do risco cardiovascular e, quando necessário, otimizar o tratamento antes do procedimento.

## Quando é necessária?

A indicação de avaliação cardiológica pré-operatória depende de três fatores: o tipo de cirurgia, o estado clínico do paciente e os fatores de risco presentes.

**Cirurgias de alto risco cardiovascular** (cirurgias vasculares, torácicas, abdominais complexas) podem indicar avaliação cardiológica independentemente da idade ou condição do paciente.

**Pacientes com condições cardíacas ativas** (angina instável, insuficiência cardíaca descompensada, arritmias graves, valvopatias severas) precisam de avaliação e estabilização antes de qualquer cirurgia eletiva.

**Fatores de risco cardiovascular** (diabetes, doença renal crônica, histórico de infarto ou AVC, insuficiência cardíaca, doença coronariana conhecida) aumentam o risco perioperatório e podem indicar avaliação especializada.

Em geral, pacientes acima de 45 anos submetidos a cirurgias de médio ou alto risco se beneficiam de avaliação cardiológica.

## O que é avaliado?

A consulta inclui:

- Anamnese detalhada: histórico cardíaco, medicamentos em uso, capacidade funcional (o quanto o paciente consegue se esforçar sem sintomas)
- Exame físico com aferição da pressão e ausculta cardíaca
- Análise dos exames já disponíveis
- Solicitação de exames complementares quando indicado: ECG, ecocardiograma, Holter, teste ergométrico ou de imagem

## Capacidade funcional: um conceito importante

Um dos critérios mais importantes na avaliação pré-operatória é a **capacidade funcional** do paciente, medida em equivalentes metabólicos (METs). Pacientes que conseguem realizar atividades equivalentes a subir dois lances de escada sem sintomas têm risco peri-operatório significativamente menor.

## O que acontece após a avaliação?

O cardiologista emite um laudo com o risco cardiovascular estimado, as condições clínicas do paciente e as recomendações para o período perioperatório — como ajustes de medicamentos (anticoagulantes, anti-hipertensivos, antidiabéticos) e monitoramento pós-operatório.

Em alguns casos, pode ser necessário otimizar o tratamento antes da cirurgia ou postergar o procedimento eletivo para estabilização clínica.

O Dr. Bruno Mioto realiza avaliação pré-operatória cardiológica em São Paulo, com resposta ágil e laudo detalhado para garantir segurança no procedimento cirúrgico.`,
  },
  {
    id: 9,
    title: "Diabetes e coração: por que o controle glicêmico é fundamental na cardiologia",
    slug: "diabetes-e-coracao-por-que-o-controle-glicemico-e-fundamental-na-cardiologia",
    excerpt: "O diabetes aumenta em 2 a 4 vezes o risco de eventos cardiovasculares. Entenda a conexão entre açúcar no sangue e saúde do coração, e por que o controle rigoroso faz diferença.",
    categoryId: 2,
    coverImage: "/diabetes-cover.webp",
    content: `## Diabetes e doenças cardiovasculares: uma conexão forte

O diabetes mellitus é um dos principais fatores de risco para doenças cardiovasculares. Pacientes diabéticos têm risco de 2 a 4 vezes maior de desenvolver doença coronariana e AVC em comparação com não diabéticos. Mulheres diabéticas têm risco cardiovascular proporcionalmente ainda mais elevado.

Por isso, o diabetes não é apenas uma doença metabólica — é uma condição cardiovascular. O cardiologista e o endocrinologista frequentemente trabalham juntos no manejo desses pacientes.

## Por que o diabetes faz mal ao coração?

O excesso de glicose no sangue causa danos às paredes dos vasos sanguíneos. Com o tempo, esse processo resulta em:

- **Aterosclerose acelerada** — as placas coronarianas progridem mais rapidamente em diabéticos
- **Disfunção endotelial** — prejuízo na função do revestimento interno das artérias
- **Estado pró-inflamatório e pró-trombótico** — maior tendência à formação de coágulos
- **Neuropatia autonômica** — pode "mascarar" sintomas de isquemia, tornando infartos silenciosos mais comuns em diabéticos
- **Cardiomiopatia diabética** — disfunção do músculo cardíaco mesmo sem doença coronariana significativa

## A importância do controle glicêmico

O controle da glicemia é fundamental para proteger o coração e os vasos. A hemoglobina glicada (HbA1c) é o principal marcador de controle: representa a média da glicemia dos últimos 3 meses. A meta habitual é HbA1c abaixo de 7%, mas pode ser individualizada.

Estudos mostraram que para cada 1% de redução na HbA1c, há redução de cerca de 21% no risco de complicações microvasculares e 14% no risco cardiovascular.

## Antidiabéticos com benefício cardiovascular

Nos últimos anos, novos medicamentos antidiabéticos mostraram benefício cardiovascular independente do controle glicêmico:

**Inibidores de SGLT-2 (empagliflozina, dapagliflozina):** reduzem hospitalização por insuficiência cardíaca e mortalidade cardiovascular. Hoje são usados também em pacientes com insuficiência cardíaca sem diabetes.

**Análogos de GLP-1 (semaglutida, liraglutida):** além do controle glicêmico e perda de peso, [reduzem eventos cardiovasculares maiores](/blog/canetas-para-obesidade-e-coracao) em pacientes de alto risco.

A escolha do antidiabético não deve considerar apenas o controle glicêmico — deve levar em conta o perfil cardiovascular do paciente.

## O que monitorar além da glicemia?

Pacientes diabéticos têm maior risco cardiovascular global e precisam de atenção especial para outros fatores de risco:

- Pressão arterial (meta frequentemente < 130/80 mmHg)
- Colesterol LDL (metas mais rigorosas — geralmente < 70 mg/dL para diabéticos de alto risco)
- Peso e circunferência abdominal
- Função renal (microalbuminúria e TFG)
- Exame dos pés (neuropatia periférica)

Se você tem diabetes e quer avaliar seu risco cardiovascular com um **cardiologista em São Paulo**, o Dr. Bruno Mioto oferece estratificação e tratamento integrado dos fatores de risco.`,
  },
  {
    id: 10,
    title: "Obesidade e coração: como o excesso de peso afeta a saúde cardiovascular",
    slug: "obesidade-e-coracao-como-o-excesso-de-peso-afeta-a-saude-cardiovascular",
    excerpt: "A obesidade não é apenas uma questão estética. Ela impacta diretamente o coração, os vasos e o metabolismo, aumentando o risco de infarto, AVC e insuficiência cardíaca.",
    categoryId: 3,
    coverImage: "/obesidade-cover.webp",
    content: `## Obesidade como doença cardiovascular

A obesidade — definida como índice de massa corporal (IMC) acima de 30 kg/m² — é reconhecida como uma doença crônica com impacto direto e indireto no sistema cardiovascular. Não é apenas um fator de risco entre outros: ela potencializa praticamente todos os outros fatores de risco.

Pessoas com obesidade têm risco significativamente maior de desenvolver hipertensão, diabetes tipo 2, colesterol alto, apneia do sono, doença coronariana, insuficiência cardíaca e fibrilação atrial.

## Como a gordura afeta o coração?

O tecido adiposo — especialmente a gordura visceral (abdominal) — não é inerte. Ele produz substâncias inflamatórias, interfere na sensibilidade à insulina e eleva a pressão arterial. A gordura ao redor do coração (gordura epicárdica) tem efeitos locais diretos sobre a função cardíaca.

**Mecanismos cardiovasculares da obesidade:**
- Aumento do volume de sangue circulante → maior sobrecarga para o coração
- Hipertensão arterial → espessamento das paredes ventriculares
- Resistência à insulina → diabetes e aterosclerose
- Inflamação sistêmica crônica → dano endotelial e aterosclerose
- Apneia do sono → episódios noturnos de queda de oxigenação e aumento do risco de arritmias
- Fibrilação atrial → risco aumentado com aumento do IMC

## Gordura visceral x IMC: o que importa mais?

O IMC é um indicador prático, mas imperfeito. A gordura visceral (abdominal) tem impacto cardiovascular maior do que a gordura subcutânea (aquela "que aparece"). Por isso, a circunferência abdominal é um marcador importante: acima de 94 cm em homens e 80 cm em mulheres indica risco aumentado.

Existe ainda o fenômeno do "obeso metabolicamente saudável" — pessoas com IMC elevado mas sem alterações metabólicas —, mas estudos mostram que mesmo esse grupo tem risco cardiovascular maior que pessoas com peso normal a longo prazo.

## Quanto a perda de peso beneficia o coração?

A boa notícia: mesmo perdas modestas de peso (5–10% do peso corporal) produzem benefícios cardiovasculares mensuráveis:

- Redução da pressão arterial
- Melhora do perfil lipídico
- Redução da glicemia e da resistência à insulina
- Diminuição da inflamação sistêmica
- Melhora da apneia do sono
- Redução da massa ventricular esquerda

## Tratamento da obesidade: além da dieta

O tratamento da obesidade é multidisciplinar. A dieta e o exercício são a base, mas em muitos casos precisam ser complementados por:

**Medicamentos antiobesidade:** como semaglutida (GLP-1), que além de promover perda de peso tem [benefícios cardiovasculares comprovados](/blog/canetas-para-obesidade-e-coracao). Um dos efeitos que os pacientes mais relatam com esses remédios é a diminuição do [food noise, o barulho da comida](/blog/food-noise-barulho-da-comida).

**Cirurgia bariátrica:** para pacientes com IMC ≥ 40, ou ≥ 35 com comorbidades, quando o tratamento clínico falhou. A cirurgia bariátrica reduz significativamente eventos cardiovasculares em longo prazo.

O Dr. Bruno Mioto inclui o tratamento da obesidade como parte integral do cuidado cardiovascular em São Paulo, reconhecendo que controlar o peso é tão importante quanto controlar a pressão ou o colesterol.`,
  },
  {
    id: 11,
    title: "Insuficiência cardíaca: o que é, sintomas e tratamento",
    slug: "insuficiencia-cardiaca-o-que-e-sintomas-e-tratamento",
    excerpt: "A insuficiência cardíaca afeta mais de 3 milhões de brasileiros. Entenda o que acontece quando o coração não consegue bombear sangue de forma eficiente e como o tratamento moderno mudou o prognóstico.",
    categoryId: 1,
    coverImage: "/insuficiencia-cardiaca-cover.webp",
    content: `## O que é insuficiência cardíaca?

A insuficiência cardíaca (IC) é uma síndrome clínica em que o coração não consegue bombear sangue suficiente para atender às demandas do organismo — ou só consegue fazê-lo com pressões elevadas dentro do coração. É importante entender que "insuficiência" não significa que o coração parou: significa que ele funciona de forma insuficiente para as necessidades do corpo.

É uma das condições cardíacas mais prevalentes e com maior impacto na qualidade de vida. No Brasil, estima-se que mais de 3 milhões de pessoas tenham IC diagnosticada.

## Causas mais comuns

- Doença coronariana (infarto prévio que danificou o músculo cardíaco)
- Hipertensão arterial crônica não controlada
- Cardiomiopatia dilatada (dilatação do coração de diversas causas)
- Valvopatias (doenças das válvulas cardíacas)
- Arritmias crônicas, especialmente fibrilação atrial
- Diabetes mellitus
- Uso excessivo de álcool ou determinadas drogas

## Sintomas: como reconhecer?

**Sintomas típicos:**
- Falta de ar ao esforço (que piora progressivamente — o que antes era possível, agora cansa)
- Falta de ar deitado (ortopneia) — o paciente precisa de mais travesseiros para dormir
- Edema (inchaço) nos pés e pernas
- Cansaço desproporcional ao esforço

**Sintomas menos típicos:**
- Tosse seca à noite
- Ganho de peso rápido (por retenção de líquido)
- Sensação de peso ou desconforto abdominal
- Redução do apetite

## Tipos de insuficiência cardíaca

**IC com fração de ejeção reduzida (ICFEr):** o coração dilata e perde força para contrair. Fração de ejeção abaixo de 40%. É o tipo com mais opções terapêuticas com evidência sólida.

**IC com fração de ejeção preservada (ICFEp):** o coração contrai normalmente, mas fica "rígido" e não relaxa bem. Fração de ejeção acima de 50%. Mais comum em mulheres, hipertensos e idosos.

## Tratamento moderno

O tratamento da IC evoluiu enormemente. Para a ICFEr, existe o chamado "quarteto da IC" — quatro classes de medicamentos com evidência de redução de mortalidade:

1. **Betabloqueadores** (carvedilol, bisoprolol)
2. **IECA ou BRA** (enalapril, losartana) ou ARNI (sacubitril/valsartana)
3. **Antagonistas da aldosterona** (espironolactona)
4. **Inibidores de SGLT-2** (dapagliflozina, empagliflozina)

Quando bem tratada, a IC tem seu prognóstico significativamente melhorado. O acompanhamento com **cardiologista em São Paulo** é essencial para garantir que o tratamento esteja otimizado e que as descompensações sejam identificadas precocemente.`,
  },
  {
    id: 12,
    title: "Fibrilação atrial: o que é, riscos e tratamento",
    slug: "fibrilacao-atrial-o-que-e-riscos-e-tratamento",
    excerpt: "A fibrilação atrial é a arritmia cardíaca mais comum e um dos principais fatores de risco para AVC. Entenda como ela ocorre, como é diagnosticada e quais são as opções de tratamento.",
    categoryId: 1,
    coverImage: "/fibrilacao-atrial-cover.webp",
    content: `## O que é fibrilação atrial?

A fibrilação atrial (FA) é uma arritmia cardíaca caracterizada pelo disparo caótico e desorganizado dos átrios — as câmaras superiores do coração. Em vez de se contrair de forma coordenada, os átrios "tremem" de forma irregular, transmitindo impulsos elétricos desorganizados aos ventrículos.

O resultado é um ritmo cardíaco irregular e frequentemente acelerado — a sensação de "coração disparado" ou "batimento irregular" que muitos pacientes descrevem.

A FA é a arritmia sustentada mais comum na prática clínica, afetando cerca de 1-2% da população geral e até 10% dos indivíduos acima de 80 anos.

## Por que a FA é perigosa?

O principal risco da fibrilação atrial é o **AVC isquêmico**. Quando os átrios não se contraem de forma eficiente, o sangue pode ficar estagnado nessas câmaras — especialmente no apêndice atrial esquerdo — e formar coágulos. Se um coágulo se desprende e vai para o cérebro, causa um AVC.

Pacientes com FA têm risco de AVC 5 vezes maior do que a população geral. E os AVCs por FA tendem a ser mais extensos e mais incapacitantes.

Além do AVC, a FA pode causar ou agravar insuficiência cardíaca, especialmente quando a frequência cardíaca fica cronicamente elevada.

## Sintomas

Muitos pacientes com FA são **assintomáticos** — a arritmia é detectada por acaso em um ECG de rotina. Outros descrevem:

- Palpitações (sensação de coração acelerado ou irregular)
- Falta de ar, especialmente ao esforço
- Cansaço desproporcional
- Tontura ou mal-estar
- Dor no peito (menos comum)

## Tratamento

O tratamento da FA tem dois pilares principais:

**1. Prevenção do AVC:** pacientes com FA e fatores de risco cardiovascular precisam de anticoagulação. Os anticoagulantes orais diretos (apixabana, rivaroxabana, dabigatrana) são hoje preferidos por eficácia e segurança superiores à varfarina na maioria dos pacientes.

**2. Controle do ritmo ou da frequência:**
- **Controle da frequência:** manter o ritmo irregular, mas com frequência cardíaca adequada — usando betabloqueadores ou outros medicamentos
- **Controle do ritmo:** tentar restaurar e manter o ritmo sinusal (normal) — com medicamentos antiarrítmicos ou ablação por cateter

A ablação de FA é um procedimento que "queima" as células responsáveis pelos disparos anormais. Em centros experientes, tem alta taxa de sucesso e pode ser a melhor opção para pacientes sintomáticos que não respondem bem aos medicamentos.

Se você suspeita de palpitações irregulares ou foi diagnosticado com FA, consulte um **cardiologista em São Paulo** para avaliação e definição da melhor estratégia terapêutica.`,
  },
  {
    id: 13,
    title: "Aterosclerose: a doença silenciosa que você pode — e deve — prevenir",
    slug: "aterosclerose-a-doenca-silenciosa-que-voce-pode-e-deve-prevenir",
    excerpt: "A aterosclerose está por trás da maioria dos infartos e AVCs. Entenda o que é, como progride, a importância da prevenção e por que atingir metas terapêuticas pode salvar sua vida.",
    categoryId: 1,
    coverImage: "/blog-aterosclerose-cover.webp",
    content: `## O que é aterosclerose?

Aterosclerose é o acúmulo progressivo de gordura, células inflamatórias e tecido fibroso nas paredes das artérias, formando as chamadas **placas ateroscleróticas**. Com o tempo, essas placas estreitam o interior das artérias, reduzem o fluxo de sangue e podem se romper — desencadeando um infarto ou AVC.

O processo começa com uma lesão no endotélio, a camada interna das artérias. Essa lesão pode ser causada por pressão arterial elevada, colesterol alto, tabagismo, diabetes ou inflamação crônica. A partir daí, o LDL (colesterol "ruim") penetra na parede arterial, oxida-se e desencadeia uma resposta inflamatória que, ao longo de anos, consolida a placa.

O que torna a aterosclerose especialmente traiçoeira é que ela é **assintomática por décadas**. A artéria pode estar com 50%, 60%, até 70% de obstrução sem que o paciente sinta absolutamente nada. Os sintomas — dor no peito, falta de ar, dor nas pernas ao caminhar — surgem quando a doença já está avançada.

## Fatores de risco: o que acelera a aterosclerose?

| Fator de risco | Modificável? |
|---|---|
| Colesterol LDL elevado | Sim |
| Hipertensão arterial | Sim |
| Diabetes e resistência à insulina | Sim |
| Tabagismo | Sim |
| Sedentarismo | Sim |
| Obesidade abdominal | Sim |
| Inflamação crônica | Parcialmente |
| Idade avançada | Não |
| Sexo masculino | Não |
| Histórico familiar de doença cardiovascular precoce | Não |

## Por que a prevenção é o melhor tratamento?

Existe uma frase que resume bem a cardiologia preventiva: **é muito mais fácil evitar um infarto do que sobreviver a ele**. Não porque o tratamento do infarto seja ineficaz — ele evoluiu enormemente nas últimas décadas —, mas porque o dano causado ao músculo cardíaco durante um evento agudo é, em grande parte, irreversível.

A prevenção da aterosclerose funciona em dois níveis:

**Prevenção primária** — para pacientes que ainda não tiveram nenhum evento cardiovascular, mas que têm fatores de risco. O objetivo é impedir que a doença progrida a ponto de causar um infarto ou AVC.

**Prevenção secundária** — para pacientes que já tiveram um infarto, AVC ou outra manifestação de doença cardiovascular. Aqui, o risco de um novo evento é muito maior, e as metas terapêuticas são mais rigorosas.

Como **cardiologista preventivo em São Paulo**, o Dr. Bruno Mioto trabalha com ambos os perfis — identificando riscos antes que se tornem eventos e intensificando o tratamento em quem já passou por uma complicação cardiovascular.

## A importância de atingir metas terapêuticas

As diretrizes cardiovasculares estabelecem metas individualizadas de acordo com o risco cardiovascular global do paciente:

| Categoria de risco | Meta de LDL-colesterol |
|---|---|
| Baixo risco | < 115 mg/dL |
| Risco intermediário | < 100 mg/dL |
| Alto risco | < 70 mg/dL |
| Risco muito alto (ex: pós-infarto) | < 50 mg/dL |
| Risco extremo (mais de um evento grave, ou um evento somado a outras condições de alto risco) | < 40 mg/dL |

O artigo sobre [LDL de 100, 130 ou 160](/blog/ldl-100-130-160-e-normal) explica como ler o seu exame.

Cada redução de 1 mmol/L no LDL reduz o risco de eventos cardiovasculares maiores em cerca de 22%. Quanto mais baixo o LDL — especialmente em pacientes de alto risco —, maior a proteção.

## Como é feito o diagnóstico?

A aterosclerose pode ser detectada antes de causar sintomas por meio de exames específicos:

- **[Escore de cálcio coronário (CAC)](/blog/escore-de-calcio-o-que-e-valores-e-o-que-fazer-com-o-resultado):** um dos melhores preditores de risco cardiovascular disponíveis
- **Espessura íntima-média carotídea (EIMC):** marcador de [aterosclerose subclínica](/blog/aterosclerose-subclinica-o-que-e-como-detectar-e-o-que-fazer), hoje menos valorizado que a presença de placa
- **Perfil lipídico completo:** incluindo ApoB e Lp(a) em casos selecionados

Como **cardiologista especialista em Aterosclerose**, o Dr. Bruno Mioto avalia quais investigações são necessárias em cada caso — evitando tanto o subdiagnóstico quanto exames desnecessários.

## Tratamento

O tratamento combina mudanças no estilo de vida e medicamentos (estatinas, ezetimiba, inibidores de PCSK9 conforme necessidade), sempre com foco em atingir as metas terapêuticas individualizadas.

Se você está em São Paulo e quer uma avaliação com um **cardiologista no Jardins** especializado em prevenção cardiovascular, o consultório do Dr. Bruno Mioto está disponível para agendamento.`,
  },
  {
    id: 14,
    title: "Plano de acompanhamento médico: o que é e por que pode mudar seus resultados de saúde",
    slug: "plano-de-acompanhamento-medico-o-que-e-e-por-que-pode-mudar-seus-resultados-de-saude",
    excerpt: "Se você já saiu de uma consulta com um plano bem definido, mas teve dificuldade em manter tudo ao longo do tempo, você não está sozinho. O problema, muitas vezes, não está no tratamento — está no modelo.",
    categoryId: 6,
    coverImage: "/plano-acompanhamento-cover.webp",
    content: `## O problema da consulta isolada

Condições como hipertensão, colesterol elevado, diabetes, obesidade e doença cardiovascular não são eventos isolados. São processos contínuos.

E processos contínuos não se resolvem com intervenções pontuais.

Na prática, isso se traduz em algo muito comum: o paciente até começa bem… mas não consegue sustentar.

## O que é um plano de acompanhamento médico

Um plano de acompanhamento é um modelo estruturado de cuidado contínuo.

Em vez de depender apenas de consultas espaçadas, o paciente passa a ser acompanhado ao longo de um período definido, com:

- Metas claras
- Monitoramento frequente
- Ajustes ao longo do tempo
- Contato estruturado entre consultas

A consulta deixa de ser o centro — e passa a ser o início da jornada.

## Por que o acompanhamento contínuo funciona melhor

Mudar comportamento não depende apenas de informação. Depende de consistência, reforço, acompanhamento e ajuste de rota.

É por isso que muitos pacientes sabem o que precisam fazer — mas não conseguem manter.

Quando existe um processo estruturado, a adesão aumenta, as decisões ficam mais precisas e os resultados tendem a ser mais consistentes.

## Não é só sobre exames

Um erro comum é focar apenas no resultado de um exame. Mas saúde cardiovascular envolve muito mais:

- Controle de pressão arterial
- Perfil lipídico
- Composição corporal
- Hábitos de vida
- Uso correto de medicações

Sem acompanhamento, esses fatores oscilam. Com acompanhamento, eles passam a ser gerenciados de forma integrada.

## Para quem faz sentido um plano de acompanhamento

Esse modelo costuma ser especialmente útil para pessoas que:

- Têm colesterol ou pressão fora da meta
- Já tentaram tratamento, mas não conseguiram manter
- Possuem risco cardiovascular elevado
- Querem um cuidado mais próximo e estruturado
- Buscam não apenas tratar, mas prevenir

## A diferença na prática

Na prática, a maior mudança é simples: você deixa de "consultar quando precisa" e passa a ser acompanhado ao longo do tempo.

Isso muda a relação com o tratamento, a consistência e a previsibilidade dos resultados.

## Vale a pena?

Depende do seu objetivo.

Se a ideia for apenas tirar dúvidas pontuais, uma consulta pode ser suficiente. Mas se o objetivo for realmente controlar fatores de risco e reduzir a chance de eventos no futuro, o acompanhamento contínuo costuma ser uma estratégia muito mais eficaz.

## Conclusão

A consulta médica continua sendo essencial. Mas, para muitas condições, ela não é suficiente sozinha.

O que muda o desfecho não é apenas o que é decidido no consultório — é o que é sustentado ao longo dos meses.

> **Quer entender se esse modelo faz sentido para você?** Cada caso é diferente. Se você tem fatores de risco cardiovascular ou quer estruturar melhor seu cuidado ao longo do tempo, vale a pena discutir isso em consulta com o Dr. Bruno Mioto, **cardiologista em São Paulo**.`,
  },
  {
    id: 15,
    title: "Lp(a): o que é, valor normal e risco para o coração",
    slug: "lpa-lipoproteina-a-o-que-e-valor-normal-e-risco-cardiovascular",
    excerpt: "A Lp(a) — lipoproteína(a) — é um marcador genético de risco cardiovascular que afeta 1 em cada 5 adultos. Entenda o que é, qual o valor normal e o que fazer se estiver elevada.",
    categoryId: 2,
    coverImage: "/lpa-cover.webp",
    content: `## O que é Lp(a)?

A **Lp(a)** — pronunciada "L P A" ou "lipoproteína a" — é uma partícula presente no sangue que transporta colesterol, semelhante ao LDL. A diferença está em uma proteína adicional chamada **apolipoproteína(a)**, que se liga à superfície da partícula e a torna significativamente mais perigosa para as artérias.

A Lp(a) elevada é um fator de risco cardiovascular **independente**: ela aumenta a chance de infarto, AVC e estenose aórtica mesmo quando o colesterol LDL está controlado e todos os outros parâmetros estão normais.

## Qual o valor normal de Lp(a)?

A **Diretriz Brasileira de Dislipidemias 2025** da Sociedade Brasileira de Cardiologia (SBC) classifica a Lp(a) da seguinte forma:

| Valor | Classificação |
|---|---|
| < 30 mg/dL | Ótimo |
| 30–50 mg/dL | Limítrofe |
| > 50 mg/dL | Elevado — risco aumentado |
| > 100 mg/dL | Muito elevado — risco muito aumentado |

A unidade pode variar: alguns laboratórios reportam em **nmol/L** (o equivalente aproximado de 50 mg/dL é 125 nmol/L). Sempre confirme com seu médico qual unidade está sendo usada no resultado.

## Por que a Lp(a) é diferente do colesterol LDL?

O LDL pode ser reduzido com dieta, exercício e medicamentos. A Lp(a) é **determinada em cerca de 90% pela genética** — e praticamente não responde a mudanças de estilo de vida. Isso significa que:

- Uma pessoa magra, com dieta saudável e sem outros fatores de risco pode ter Lp(a) muito alta
- O resultado não muda com emagrecer, parar de fumar ou fazer exercício
- A medição precisa ser feita pelo menos uma vez na vida — e o resultado tende a ser estável ao longo dos anos

## Lp(a) alta causa infarto?

Sim. A Lp(a) elevada é um fator de risco independente e causal para:

- **Infarto agudo do miocárdio** (ataque cardíaco)
- **AVC isquêmico** (derrame)
- **Estenose aórtica calcificada** (estreitamento da válvula aórtica)
- **Doença arterial periférica**

O mecanismo envolve deposição acelerada de colesterol nas paredes das artérias, inflamação vascular e tendência aumentada à formação de coágulos. Isso explica por que pessoas com Lp(a) muito elevada podem ter infartos em idade jovem, mesmo sem outros fatores de risco evidentes.

## Quem deve medir a Lp(a)?

A **Diretriz SBC 2025** recomenda medir a Lp(a) **pelo menos uma vez na vida** em todos os adultos. A medição é especialmente indicada para:

- Pessoas com história familiar de infarto ou AVC precoce (antes dos 55 anos nos homens, 65 nas mulheres)
- Quem já teve infarto, AVC ou angina sem explicação evidente
- Pacientes com colesterol LDL difícil de controlar
- Pessoas com estenose aórtica
- Avaliação de risco cardiovascular em geral — especialmente quando o médico está em dúvida sobre iniciar medicamento

Se um familiar direto tem Lp(a) elevada, há grande chance de outros membros da família também terem — a triagem familiar é recomendada.

## Lp(a) alta tem tratamento?

**Hoje, não existe medicamento aprovado especificamente para baixar a Lp(a).** As opções disponíveis:

- **Inibidores de PCSK9** (evolocumabe, alirocumabe): reduzem a Lp(a) em cerca de 20–30%, mas são indicados principalmente pelo efeito no LDL
- **Niacina**: reduz Lp(a) mas não mostrou benefício cardiovascular nos ensaios clínicos e tem efeitos adversos relevantes — não é recomendada

O que muda com o diagnóstico é a **estratégia preventiva global**: com Lp(a) elevada, o cardiologista tende a adotar metas mais agressivas para LDL, pressão arterial e outros fatores modificáveis.

### Novos tratamentos em desenvolvimento

Esta é uma das áreas mais movimentadas da cardiologia preventiva. Quatro medicamentos com mecanismos distintos avançaram para ensaios de fase 3, com reduções de Lp(a) entre 80% e 98%:

- **Pelacarsen** (RNA antisense): reduz ~80% da Lp(a) — o ensaio Lp(a)HORIZON (8.323 pacientes), divulgado em setembro de 2026, **não atingiu o desfecho primário**: apesar da redução expressiva da Lp(a), não houve redução significativa de eventos cardiovasculares maiores em comparação ao placebo, numa população já em tratamento otimizado. Os dados completos serão apresentados em congresso.
- **Olpasiran** (siRNA): reduz ~94% — ensaio OCEAN(a) com mais de 7.200 pacientes, resultados esperados
- **Lepodisiran** (siRNA): reduz >90% com dose única — fase 3 em andamento
- **Muvalaplin** (comprimido oral): reduz ~86% da Lp(a) — primeira opção oral em desenvolvimento

O resultado negativo do Lp(a)HORIZON com pelacarsen foi inesperado e levanta questões científicas importantes: a redução laboratorial da Lp(a) não se traduziu em benefício clínico nesse contexto, possivelmente porque o mecanismo da Lp(a) no risco cardiovascular seja mais complexo do que a concentração plasmática isolada — ou porque a população estudada já tinha os demais fatores de risco muito bem controlados. Os ensaios com olpasiran e lepodisiran, que usam mecanismos diferentes e atingem reduções maiores, poderão esclarecer essa questão. A Lp(a) permanece um fator de risco independente e seu rastreamento continua recomendado pelas principais diretrizes.

## O que fazer se a Lp(a) estiver alta?

O diagnóstico de Lp(a) elevada não é uma sentença — é informação. Com ele, é possível:

1. **Controlar com mais agressividade os fatores de risco modificáveis**: LDL, pressão arterial, glicemia, tabagismo, sedentarismo e obesidade
2. **Revisar a indicação de medicamentos preventivos**: em alguns casos, o risco aumentado pela Lp(a) justifica iniciar estatinas ou inibidores de PCSK9 que não seriam indicados pelo risco habitual
3. **Rastrear familiares de primeiro grau**
4. **Manter acompanhamento cardiológico regular** — e estar atento às aprovações dos novos medicamentos específicos

## FAQ — Perguntas frequentes sobre Lp(a)

**Lp(a) alta tem sintomas?** Não. A Lp(a) elevada é silenciosa — não causa dor, cansaço nem qualquer sintoma. O único jeito de saber é pelo exame de sangue.

**Posso baixar a Lp(a) com dieta?** Não. Diferente do LDL, a Lp(a) é determinada principalmente pela genética e praticamente não responde à alimentação, exercício ou emagrecimento. Por isso, quem tem Lp(a) alta precisa controlar com ainda mais rigor todos os outros fatores de risco que SÃO modificáveis.

**Com que frequência preciso repetir o exame?** Em geral, uma medição é suficiente para toda a vida — os valores são estáveis. Repetir pode ser útil em caso de resultado duvidoso ou mudança significativa do contexto clínico.

**A Lp(a) já aparece no exame de rotina?** Não. O perfil lipídico padrão (colesterol total, LDL, HDL, triglicérides) não inclui a Lp(a). É preciso pedir explicitamente no pedido médico.

**Tenho Lp(a) alta. Vou ter infarto?** Não necessariamente. Lp(a) elevada aumenta o risco, mas não determina o destino. O risco cardiovascular depende de múltiplos fatores — e controlar os modificáveis reduz significativamente o risco global, mesmo em quem tem Lp(a) alta.

**Filho de quem tem Lp(a) alta também vai ter?** Há grande probabilidade. Como é uma condição genética, filhos e irmãos de pessoas com Lp(a) elevada devem fazer o exame.

Como **cardiologista especializado em prevenção cardiovascular em São Paulo**, realizo a avaliação completa do perfil de risco — incluindo Lp(a) — e defino estratégias individualizadas para cada paciente. Se você tem histórico familiar de infarto ou dúvidas sobre seu risco cardiovascular, vale marcar uma consulta.`,
  },
  {
    id: 16,
    title: "Placa de aterosclerose: o que é, como se forma e se pode regredir",
    slug: "placa-de-aterosclerose-o-que-e-como-se-forma-e-se-pode-regredir",
    excerpt: "Entenda o que é uma placa de aterosclerose, como ela se forma nas artérias, a diferença entre placa estável e placa instável, e o que a ciência diz sobre regressão com o tratamento adequado.",
    categoryId: 1,
    coverImage: "/blog-placa-aterosclerose-cover.webp",
    content: `## O que é uma placa de aterosclerose?

A placa de aterosclerose é um depósito que se forma dentro da parede de artérias de médio e grande calibre ao longo de anos ou décadas. Ela é composta principalmente por lipídios (gorduras), células inflamatórias, células musculares lisas e tecido fibroso. Quando as placas crescem o suficiente, podem estreitar a artéria e reduzir o fluxo de sangue. Quando se rompem, podem causar um infarto ou um acidente vascular cerebral (AVC).

A aterosclerose começa na infância, avança silenciosamente e costuma se manifestar clinicamente apenas na meia-idade ou na velhice. O termo "placa de colesterol" é popular, mas impreciso: o colesterol é um componente importante, mas a placa é resultado de um processo inflamatório complexo que envolve muito mais do que gordura acumulada.

## Como uma placa de aterosclerose se forma?

O processo começa com uma lesão no endotélio, a camada interna das artérias. Essa lesão pode ser causada por pressão alta, tabagismo, hiperglicemia, estresse oxidativo ou mesmo pela própria força do fluxo sanguíneo em bifurcações arteriais. Quando o endotélio fica disfuncional, ele se torna permeável a partículas de LDL (o "colesterol ruim").

O LDL que penetra na parede arterial sofre oxidação e atrai células do sistema imunológico, os monócitos, que se diferenciam em macrófagos. Esses macrófagos tentam "engolir" o LDL oxidado, mas acabam sobrecarregados e se tornam células espumosas (foam cells). O acúmulo dessas células forma o núcleo lipídico da placa.

Com o tempo, células musculares lisas migram para a área e depositam colágeno, formando uma cápsula fibrosa ao redor do núcleo. A placa cresce progressivamente, tanto para dentro da artéria (causando estreitamento) quanto para fora, expandindo a parede. As diretrizes da Sociedade Europeia de Cardiologia (ESC 2021) descrevem esse processo como central para a fisiopatologia da doença cardiovascular aterosclerótica.

## Qual é a diferença entre placa estável e placa instável?

Essa distinção é clinicamente fundamental.

A **placa estável** tem uma cápsula fibrosa espessa e um núcleo lipídico pequeno. Ela pode causar sintomas de esforço (como [angina](/blog/stent-ou-tratamento-clinico-doenca-coronaria-cronica)) se estreitar bastante a artéria, mas raramente se rompe. O tratamento reduz os sintomas e estabiliza a placa.

A **placa instável** (ou vulnerável) tem uma cápsula fibrosa fina, um núcleo lipídico grande e muito inflamação ativa. Ela pode causar obstrução pequena na artéria, mas representar alto risco, porque tem grande probabilidade de ruptura. Quando a cápsula rompe, o conteúdo da placa entra em contato com o sangue e desencadeia a formação de um trombo (coágulo) em segundos. Esse trombo pode obstruir completamente a artéria e causar um infarto agudo.

Importante: não é o grau de obstrução que define o risco de infarto. Placas que obstruem apenas 40 a 50% do diâmetro arterial causam a maioria dos infartos, porque são mais numerosas e frequentemente instáveis. Esse conceito está bem documentado em estudos de autópsia e em séries de cineangiocoronariografia de pacientes que sofreram infarto (Falk E et al., JACC 2013).

## Como saber se tenho placas nas artérias?

Existem diferentes formas de detectar [aterosclerose subclínica](/blog/aterosclerose-subclinica-o-que-e-como-detectar-e-o-que-fazer) (antes de causar sintomas):

**Escore de cálcio coronário (CAC):** é um exame de tomografia sem contraste que quantifica o cálcio depositado nas artérias coronárias. Um escore elevado indica presença de placa aterosclerótica calcificada e prediz risco cardiovascular independentemente dos fatores de risco tradicionais. O CAC é recomendado pelas diretrizes da ACC/AHA (2019) para refinar a decisão de iniciar tratamento com estatina em pacientes de risco intermediário.

**[Angiotomografia coronária](/blog/angiotomografia-de-coronarias-quando-fazer) (ACTC):** visualiza as artérias coronárias com contraste e permite identificar tanto placas calcificadas quanto placas não calcificadas, que não aparecem no escore de cálcio. Fornece informação anatômica mais detalhada.

**Ultrassonografia de carótidas:** avalia a espessura da camada íntima-média das carótidas e pode identificar placas carotídeas. Técnica acessível, sem radiação.

**Cineangiocoronariografia:** padrão ouro para avaliar o grau de obstrução, mas é invasivo e reservado para situações com alta probabilidade de doença obstrutiva.

## A placa de aterosclerose pode regredir?

Parcialmente, sim. Estudos de imagem intravascular (IVUS) demonstraram que tratamento intensivo com estatinas de alta potência, sobretudo quando associado a [ezetimiba](/blog/estatina-e-ezetimiba-juntas-quando-comecar) ou inibidores de PCSK9, pode promover regressão do volume de placa aterosclerótica.

O estudo ASTEROID (JAMA 2006) mostrou que a rosuvastatina em alta dose levou a redução significativa do volume de placa nas coronárias avaliadas por IVUS. O estudo GLAGOV (JAMA 2016) demonstrou que a adição de evolocumabe (inibidor de PCSK9) a estatina produziu regressão adicional de placa em relação à estatina isolada, com maior benefício quanto mais baixo o LDL atingido.

O mecanismo principal não é apenas "derreter" o depósito lipídico. O que ocorre é a redução da inflamação, estabilização da cápsula fibrosa e diminuição do núcleo necrótico, tornando a placa menos vulnerável a ruptura. É por isso que o benefício clínico — redução de infartos — antecede em meses qualquer alteração visível no tamanho da placa.

Na prática clínica, a meta de LDL para pacientes com doença aterosclerótica estabelecida é abaixo de 70 mg/dL, e em pacientes de muito alto risco ou com eventos recorrentes, abaixo de 55 mg/dL, conforme as diretrizes da SBC e da ESC.

## Por que o tratamento precoce faz diferença?

Quanto mais tempo a placa existe e mais inflamada ela permanece, maior a probabilidade de instabilização e ruptura. O tratamento reduz progressivamente a carga inflamatória, estabiliza a placa existente e retarda ou interrompe a formação de novas lesões.

Reduzir o LDL cedo na vida evita décadas de exposição da parede arterial a partículas aterogênicas. Estudos de mendelização randômica e ensaios com intervenções precoces no LDL mostram que o benefício cardiovascular é proporcional ao tempo e à magnitude da redução do LDL. Cada queda de 1 mmol/L (cerca de 39 mg/dL) no LDL reduz eventos cardiovasculares maiores em cerca de 22%, conforme meta-análise do Cholesterol Treatment Trialists Collaboration (Lancet 2010).

## Perguntas frequentes sobre placa de aterosclerose

**O que é uma placa de aterosclerose?**
É um depósito formado dentro da parede das artérias, composto por lipídios, células inflamatórias e tecido fibroso. Cresce ao longo de anos e pode estreitar ou obstruir a artéria, além de se romper e causar infarto ou AVC.

**Placa de aterosclerose e placa de colesterol são a mesma coisa?**
O termo "placa de colesterol" é popular, mas incompleto. O colesterol LDL é um componente importante da placa, mas o processo envolve inflamação, células imunológicas e remodelamento da parede arterial. A denominação correta é placa aterosclerótica.

**Como saber se tenho placa nas artérias?**
O [escore de cálcio coronário (CAC)](/blog/escore-de-calcio-o-que-e-valores-e-o-que-fazer-com-o-resultado) é o exame mais indicado para detectar [aterosclerose subclínica](/blog/aterosclerose-subclinica-o-que-e-como-detectar-e-o-que-fazer) em pessoas sem sintomas. A angiotomografia coronária fornece informação mais detalhada, incluindo placas não calcificadas. A indicação do exame depende do perfil de risco de cada paciente.

**Placa de aterosclerose tem cura?**
Não existe cura no sentido de eliminação completa da placa. O tratamento adequado estabiliza a placa, reduz seu componente inflamatório e pode diminuir parcialmente seu volume. O objetivo clínico é prevenir ruptura e progressão, reduzindo o risco de infarto e AVC.

**A placa de aterosclerose pode diminuir com o tratamento?**
Sim. Estudos de imagem intracoronária demonstraram regressão parcial do volume de placa com estatinas de alta intensidade e com inibidores de PCSK9, especialmente quando o LDL é reduzido a níveis muito baixos. O benefício clínico ocorre mesmo antes de qualquer mudança visível na placa.

**Qual é o colesterol ideal para quem tem placa nas artérias?**
Para pacientes com doença aterosclerótica estabelecida, a meta de LDL é abaixo de 70 mg/dL. Em casos de muito alto risco, como doença multiarterial ou evento recente, a meta é abaixo de 55 mg/dL, conforme as diretrizes da Sociedade Brasileira de Cardiologia e da Sociedade Europeia de Cardiologia.

Se você tem diagnóstico de aterosclerose, histórico familiar de infarto precoce ou fatores de risco cardiovascular importantes, a avaliação com um cardiologista é o primeiro passo para definir seu risco e individualizar o tratamento. O consultório do Dr. Bruno Mioto, **cardiologista em São Paulo**, oferece avaliação especializada em doença coronariana e prevenção cardiovascular.`,
  },
  {
    id: 17,
    title: "Escore de cálcio: valor normal e tabela de resultados",
    slug: "escore-de-calcio-o-que-e-valores-e-o-que-fazer-com-o-resultado",
    excerpt: "O valor normal do escore de cálcio é zero. Veja a tabela de resultados, o que muda acima de 100 e de 300 e o que fazer quando o exame vem alto.",
    categoryId: 2,
    coverImage: "/escore-calcio-cover.webp",
    content: `O valor normal do escore de cálcio é zero. Zero quer dizer que a tomografia não achou cálcio nas artérias do coração, e o risco de infarto nos anos seguintes é baixo. De 1 a 100 já existe aterosclerose, em pequena quantidade. Acima de 100 o risco é alto, e acima de 300 é muito alto, segundo a [Diretriz Brasileira de Dislipidemias de 2025](https://doi.org/10.36660/abc.20250640), da Sociedade Brasileira de Cardiologia.

## Tabela do escore de cálcio: o que significa cada valor?

O resultado é um número único, em unidades Agatston, que soma o cálcio de todas as coronárias.

| Escore de cálcio | O que significa | Risco cardiovascular |
|---|---|---|
| 0 | Nenhum cálcio detectado | Baixo na maioria das pessoas |
| 1 a 100 | Aterosclerose em pequena quantidade | Depende da idade, do percentil e dos outros fatores |
| 101 a 300 | Aterosclerose em quantidade moderada | Alto |
| Acima de 300 | Aterosclerose extensa | Muito alto, parecido com o de quem já teve infarto ou AVC |
| 1.000 ou mais | Aterosclerose muito extensa | O mais alto da tabela |

Os cortes de 100 e de 300 são os da diretriz de 2025. Alguns laudos usam 400 como limite do risco muito alto, que era o corte da [diretriz brasileira de tomografia de 2024](https://doi.org/10.36660/abc.20240608). A última linha vem do estudo MESA, que acompanhou 6.814 pessoas sem doença cardíaca conhecida. Com escore de 1.000 ou mais, o risco cardiovascular foi 65% maior do que com escore entre 400 e 999 ([Peng e colaboradores, Circulation, 2021](https://doi.org/10.1161/CIRCULATIONAHA.120.050545)).

Os cortes mudam em dois grupos. Para quem tem diabetes, um escore entre 10 e 300 já indica risco alto. Na hipercolesterolemia familiar, o colesterol alto de origem genética, basta passar de 100 para o risco ser muito alto.

## Por que o valor depende da idade?

O cálcio aumenta com o passar dos anos, e os homens têm mais do que as mulheres. Por isso vale olhar também o **percentil**, que compara o seu número com o de pessoas da mesma idade e do mesmo sexo.

Um percentil acima de 75 significa mais cálcio do que 75 em cada 100 pessoas parecidas com você. Para a diretriz brasileira, isso já coloca a pessoa em risco alto, mesmo com escore abaixo de 100. Um escore de 80 preocupa muito mais aos 45 anos do que aos 70.

Se o percentil não estiver no laudo, o seu médico consegue calcular. A referência mais usada é a do [estudo MESA](https://doi.org/10.1161/CIRCULATIONAHA.105.580696).

## O que é o escore de cálcio?

O escore de cálcio coronário, que muita gente chama de score de cálcio, é uma tomografia que mede o cálcio nas paredes das artérias do coração. No laudo ele também aparece como escore de Agatston ou CAC, a sigla em inglês para cálcio da artéria coronária.

O cálcio nas coronárias faz parte da [placa de aterosclerose](/blog/placa-de-aterosclerose-o-que-e-como-se-forma-e-se-pode-regredir), a placa de gordura na parede da artéria. O exame mostra uma doença que já começou, muitas vezes anos antes do primeiro sintoma. Duas pessoas com a mesma idade e o mesmo colesterol podem ter escores bem diferentes, e isso muda o tratamento.

## Escore de cálcio zero: o que significa e por quanto tempo vale?

O zero é o melhor resultado. Quem estava na dúvida sobre começar uma estatina, em geral, pode esperar.

Esse resultado tem prazo. No estudo MESA, 53% das pessoas que começaram com zero já tinham algum cálcio dez anos depois. Os autores sugerem repetir o exame entre **3 e 7 anos**, conforme o perfil de cada um, e antes disso em quem tem diabetes ([Dzaye e colaboradores, JACC Cardiovascular Imaging, 2021](https://doi.org/10.1016/j.jcmg.2020.06.048)). A diretriz brasileira de tomografia fala em 3 a 5 anos.

O exame também tem um limite: a placa jovem, ainda sem cálcio, não aparece. O zero tranquiliza menos quem fuma, tem diabetes ou tem história de infarto precoce na família. A [Lp(a) elevada](/blog/lpa-lipoproteina-a-o-que-e-valor-normal-e-risco-cardiovascular) também entra nessa conta.

## Escore de cálcio alto: o que fazer?

Um escore alto pede consulta, mas não quer dizer que você vai ter um infarto nem que [precisa de cateterismo](/blog/stent-ou-tratamento-clinico-doenca-coronaria-cronica). O exame mede a quantidade de doença. Ele não mostra se a artéria está entupida.

Na prática, quatro coisas mudam:

- **A meta do LDL, o colesterol ruim, fica mais baixa.** Pela diretriz brasileira, o alvo é menos de 70 mg/dL no risco alto e menos de 50 mg/dL no risco muito alto. Isso costuma exigir estatina, muitas vezes [junto com a ezetimiba](/blog/estatina-e-ezetimiba-juntas-quando-comecar)
- **A pressão e o açúcar no sangue** passam a ser controlados mais de perto
- **Quem fuma precisa parar**
- **A aspirina entra em discussão** em alguns casos, pesando o risco de sangramento. O artigo sobre [quem deve tomar aspirina todo dia](/blog/aspirina-todo-dia-quem-deve-tomar) explica quando

## Como diminuir o escore de cálcio?

Não existe remédio que faça o escore baixar, e o tratamento não busca isso. A estatina muitas vezes aumenta o número, porque a placa mole fica mais dura e estável, e placa estável rompe menos.

Por isso a [diretriz americana de 2026](https://doi.org/10.1161/CIR.0000000000001423) não indica repetir o exame em quem já começou o tratamento. O acompanhamento é feito pelo colesterol, pela pressão e pelos outros fatores de risco.

## Quem deve fazer o exame?

O escore de cálcio ajuda quando ainda há dúvida sobre começar ou não o tratamento. A diretriz brasileira recomenda calcular antes o risco em 10 anos, com a calculadora PREVENT, em pessoas de 30 a 79 anos sem doença cardiovascular. Depois disso, o exame pode ajudar dois grupos:

- Quem ficou em **risco intermediário**, tem mais de 40 anos e LDL entre 70 e 159 mg/dL
- Quem ficou em **risco baixo**, na mesma faixa de idade e de LDL, e tem história de doença cardiovascular precoce na família

O exame não costuma ajudar quem já teve infarto ou AVC ou já colocou stent, porque o risco desses pacientes já é conhecido. Também não serve para investigar dor no peito.

## Como é feito o exame?

É uma tomografia sem contraste, que dura cerca de 10 minutos. Você deita, recebe eletrodos no peito e prende a respiração por alguns segundos. A dose de radiação é baixa, em torno de 1 mSv, parecida com a de uma mamografia. O exame precisa de pedido médico.

## Quando procurar o médico?

Marque uma consulta nestes casos:

- O escore veio acima de zero
- O percentil passou de 75
- O escore veio zero, mas você fuma, tem diabetes ou tem história de infarto precoce na família

Dor ou aperto no peito, falta de ar aos esforços ou desmaio precisam de avaliação mesmo com escore zero. Se a dor no peito for forte, durar mais de alguns minutos ou vier com suor frio e falta de ar, ligue para o SAMU (192).

## Perguntas frequentes

**Escore de cálcio zero significa que estou livre de infarto?**
Não. O risco é baixo por alguns anos, mas a placa ainda sem cálcio não aparece no exame.

**Escore de cálcio alto significa artéria entupida?**
Não. O exame mede a quantidade de cálcio, e uma pessoa pode ter escore alto sem nenhum estreitamento importante.

**Qual a diferença entre escore de cálcio e angiotomografia de coronárias?**
O escore não usa contraste e serve para estimar o risco de quem não tem sintomas. A [angiotomografia de coronárias](/blog/angiotomografia-de-coronarias-quando-fazer) usa contraste, mostra o interior das artérias e também enxerga a placa sem cálcio.

**Com que idade devo fazer o escore de cálcio?**
Em geral depois dos 40 anos, e quando o resultado puder mudar o tratamento.

**O plano de saúde cobre o escore de cálcio?**
Depende do plano e da indicação. Confirme com a operadora antes, com o pedido médico em mãos.

## Conversa no consultório

Uso o escore de cálcio principalmente no paciente que está no meio do caminho, quando ainda há dúvida sobre iniciar o tratamento. Se você está com o resultado na mão e quer entender o que ele muda no seu caso, atendo no consultório em Pinheiros, em São Paulo.

**Dr. Bruno Mioto**, médico cardiologista · CRM 112.007-SP · RQE 89316 (Cardiologia) · RQE 89317 (Clínica Médica)
Revisado em 31/12/2026

Este artigo é informativo e não substitui a consulta médica.

**Fontes:** Rached FH et al., Diretriz Brasileira de Dislipidemias e Prevenção da Aterosclerose 2025, Arq Bras Cardiol 2025 (doi:10.36660/abc.20250640). Magalhães TA et al., Diretriz de Tomografia Computadorizada e Ressonância Magnética Cardiovascular, Arq Bras Cardiol 2024 (doi:10.36660/abc.20240608). Blumenthal RS et al., 2026 ACC/AHA Guideline on the Management of Dyslipidemia, Circulation 2026 (doi:10.1161/CIR.0000000000001423). Peng AW et al., Circulation 2021 (doi:10.1161/CIRCULATIONAHA.120.050545). Dzaye O et al., JACC Cardiovasc Imaging 2021 (doi:10.1016/j.jcmg.2020.06.048). McClelland RL et al., Circulation 2006 (doi:10.1161/CIRCULATIONAHA.105.580696).`,
  },
  {
    id: 18,
    title: "Aterosclerose subclínica: o que é, como detectar e o que fazer",
    slug: "aterosclerose-subclinica-o-que-e-como-detectar-e-o-que-fazer",
    excerpt: "A aterosclerose subclínica é a doença já instalada na parede da artéria, antes de qualquer sintoma. Veja quais exames a detectam e o que muda no tratamento quando ela aparece.",
    categoryId: 2,
    coverImage: "/aterosclerose-subclinica-cover.webp",
    content: `## O que é aterosclerose subclínica?

**Aterosclerose** é o acúmulo de gordura, células inflamatórias e cálcio dentro da parede das artérias. Quando esse acúmulo já existe mas ainda não produziu nenhum sintoma, nenhuma dor no peito, nenhum infarto e nenhum derrame, ele recebe o nome de **aterosclerose subclínica**.

A palavra subclínica não quer dizer leve. Quer dizer invisível. A doença está instalada, avança em silêncio e só aparece no exame de quem foi procurar por ela. Esse é o motivo de o primeiro sinal da aterosclerose ser, em boa parte das pessoas, o próprio infarto.

Se você chegou até aqui porque leu esse termo em um laudo, vale a leitura ao contrário: o laudo chegou antes do evento. Ele é informação para agir, não uma sentença.

## Por que a doença silenciosa é tão comum

O estudo REACT, publicado no New England Journal of Medicine em agosto de 2026, avaliou 16.808 adultos de 18 a 70 anos sem doença cardiovascular conhecida, na Dinamarca e na Espanha, com ultrassom tridimensional das carótidas e das femorais somado à angiotomografia de coronárias. Entre os que completaram a avaliação dos três territórios, 57,1% tinham aterosclerose silenciosa. Nas palavras dos próprios autores, a doença já aparecia em cerca de 1 a cada 13 participantes na faixa de 18 a 29 anos, e chegava a 9 a cada 10 na faixa de 60 a 70 anos.

O dado mais incômodo, porém, não é a prevalência. É o descompasso com a calculadora de risco. No mesmo estudo, a faixa de alto risco do SCORE2, calculadora usada na Europa, quase nunca errava quando apontava alguém, mas deixava passar quase todo mundo: a sensibilidade para identificar quem tinha a doença foi de 1,9%. Em números redondos, de cada 100 pessoas com placa na artéria, a calculadora classificava como de alto risco cerca de duas. O estudo PESA já apontava na mesma direção em 2015, em 4.184 adultos de 40 a 54 anos, com aterosclerose em 63% do total e em 58% daqueles que a calculadora chamava de baixo risco (Circulation, 2015).

Esse é o ponto que muda a conversa dentro do consultório. A calculadora trabalha com a probabilidade média de um grupo de pessoas parecidas com você. O exame de imagem mostra o que existe na sua artéria hoje. São duas informações diferentes, e a segunda às vezes contraria a primeira.

## Como a aterosclerose subclínica é detectada

Não existe exame de sangue que diagnostique a doença instalada. O diagnóstico é de imagem, e cada exame enxerga um território.

**Escore de cálcio coronário.** Tomografia sem contraste que mede o cálcio depositado nas artérias do coração. É o método com melhor capacidade de prever eventos entre os marcadores disponíveis, e a Diretriz Brasileira de Dislipidemias e Prevenção da Aterosclerose de 2025 o posiciona como ferramenta para refinar a decisão de tratamento em pacientes de risco intermediário, a partir dos 40 anos. O resultado e o que fazer com cada faixa estão detalhados no artigo sobre [escore de cálcio](/blog/escore-de-calcio-o-que-e-valores-e-o-que-fazer-com-o-resultado).

**Ultrassom das carótidas.** O doppler das artérias do pescoço é barato, rápido e não usa radiação. O que importa no laudo é a palavra **placa**: a presença de placa carotídea é o achado que reclassifica risco. A medida isolada da espessura das camadas internas, a chamada espessura médio-intimal, perdeu peso nas diretrizes recentes e não deve ser usada sozinha para decidir tratamento.

**Índice tornozelo-braquial.** Compara a pressão do tornozelo com a do braço. Valor abaixo de 0,9 indica obstrução nas artérias das pernas e, por extensão, doença aterosclerótica em outros territórios. É um exame simples e subutilizado.

**[Angiotomografia de coronárias](/blog/angiotomografia-de-coronarias-quando-fazer).** Enxerga a placa em si, inclusive a que ainda não calcificou. Não é exame de rastreamento de rotina, e entra em situações selecionadas, quando há dúvida que os outros métodos não resolvem.

## O que muda quando o exame encontra a doença

Encontrar aterosclerose subclínica não transforma ninguém em cardiopata. Transforma a classificação de risco, e é isso que importa, porque a classificação de risco define a meta.

Na prática, três coisas mudam:

**A meta de colesterol fica mais baixa.** Quem tem doença documentada sai da faixa de meta frouxa. O alvo de **LDL**, lipoproteína de baixa densidade, passa a ser mais exigente, e o número exato depende da categoria em que a pessoa cai. Os valores e o raciocínio estão no artigo sobre [colesterol alto](/blog/colesterol-alto-entenda-os-numeros-e-as-metas-que-realmente-importam).

**A indicação de medicação deixa de ser discutível.** Em quem tem placa documentada, a estatina costuma sair do campo do talvez.

**O controle dos outros fatores aperta.** Pressão arterial, glicemia, peso, tabagismo e sono passam a ter alvo, não apenas recomendação genérica.

Vale dizer o que não muda: ter placa não significa precisar de cateterismo, [stent ou cirurgia](/blog/stent-ou-tratamento-clinico-doenca-coronaria-cronica). Esses procedimentos tratam obstrução que limita o fluxo, e aterosclerose subclínica, por definição, não é isso. A placa pequena e estável se trata com remédio e estilo de vida, e pode inclusive estabilizar e reduzir, assunto do artigo sobre [placa de aterosclerose](/blog/placa-de-aterosclerose-o-que-e-como-se-forma-e-se-pode-regredir).

## E se o exame não encontrar nada?

Exame limpo é uma boa notícia, com duas ressalvas honestas.

A primeira é que o resultado tem prazo. Artéria sem placa hoje não é artéria sem placa para sempre, e o intervalo até a próxima avaliação depende dos seus fatores de risco.

A segunda é que cada exame olha um território. Escore de cálcio zero não exclui placa sem cálcio, nem placa em carótida ou perna. E existem fatores de risco que o exame de imagem não enxerga, como a **Lp(a)**, lipoproteína (a), herdada e medida por exame de sangue, tratada no artigo sobre [Lp(a)](/blog/lpa-lipoproteina-a-o-que-e-valor-normal-e-risco-cardiovascular).

## Quem deve investigar

A pesquisa de aterosclerose subclínica não é para todo mundo. Ela faz mais sentido quando o resultado tem chance real de mudar a conduta, o que acontece principalmente em três situações:

Pessoas de risco intermediário, aquelas em que a calculadora não resolve e a decisão sobre iniciar medicação fica em cima do muro.

Pessoas com história familiar de infarto ou morte súbita precoce, especialmente em parente de primeiro grau.

Pessoas com um fator de risco isolado e expressivo, como Lp(a) muito elevada, colesterol muito alto de longa data, diabetes ou doença inflamatória crônica.

Quem já teve infarto, derrame ou colocou stent não precisa procurar: a doença já se manifestou, e o tratamento é o de prevenção secundária.

## FAQ: perguntas frequentes sobre aterosclerose subclínica

**Aterosclerose subclínica é grave?** Ela não causa sintoma e não exige procedimento, mas indica que o processo já começou. A gravidade está no que acontece nos próximos anos sem tratamento, e não no momento do diagnóstico.

**Aterosclerose subclínica tem cura?** Não tem cura no sentido de desaparecer. Tem controle, e com tratamento consistente a placa pode estabilizar, reduzir de volume e mudar de composição, ficando menos propensa a romper.

**Meu exame deu aterosclerose subclínica. Preciso tomar remédio?** Na maioria dos casos, sim, principalmente estatina. A decisão considera a quantidade de doença encontrada, seu colesterol e seus outros fatores de risco, e precisa ser conversada com o médico que vai acompanhar você.

**Qual o melhor exame para detectar aterosclerose subclínica?** Para o território coronário, o escore de cálcio é o de melhor desempenho na previsão de eventos. O ultrassom de carótidas é uma alternativa acessível, sem radiação, e muitas vezes os dois se complementam.

**Quem tem aterosclerose subclínica pode fazer exercício?** Pode, e deve. Exercício é parte do tratamento. A liberação e a intensidade são definidas na avaliação individual, especialmente antes de atividade vigorosa em quem era sedentário.

**Com que idade começar a investigar?** A partir dos 40 anos para a maioria das pessoas, e antes disso quando há história familiar precoce ou fator de risco expressivo.

Aterosclerose subclínica é, no fundo, uma oportunidade: a chance de tratar a doença na fase em que ela ainda não cobrou nada. Como **cardiologista em São Paulo** dedicado à prevenção cardiovascular, meu trabalho na consulta é decidir com você se vale procurar, qual exame faz sentido no seu caso e o que fazer com o que for encontrado.

Este artigo é informativo e não substitui a consulta médica.`,
  },
  {
    id: 19,
    title: "Stent ou tratamento com remédios? Como se decide na doença coronária crônica",
    slug: "stent-ou-tratamento-clinico-doenca-coronaria-cronica",
    excerpt: "Uma obstrução na artéria do coração nem sempre pede stent. Veja o que os grandes estudos mostram e como se decide entre procedimento e tratamento clínico na doença coronária crônica.",
    categoryId: 1,
    coverImage: "/stent-tratamento-clinico-cover.webp",
    content: `## Achei uma obstrução no coração. E agora?

O exame mostrou uma obstrução numa artéria do coração, e a primeira ideia que vem é "precisa desentupir". Muita gente chega ao consultório com essa dúvida, às vezes com o cateterismo já marcado, em busca de uma segunda opinião.

A resposta depende do que o tratamento precisa resolver. Na doença coronária crônica, ele tem dois objetivos: aliviar o sintoma, quando existe, e reduzir o risco de infarto e de morte. O stent pode ajudar no primeiro e, em situações específicas, no segundo. O tratamento com remédios age nos dois, em todos os pacientes.

## Doença crônica não é o mesmo que infarto

No **infarto agudo**, a artéria fecha de repente e o músculo do coração começa a sofrer. Ali, abrir a artéria o mais rápido possível com angioplastia salva vidas, e não existe dúvida. É outro cenário, explicado no artigo sobre [infarto do miocárdio](/blog/infarto-do-miocardio-sintomas-prevencao-e-o-que-fazer-em-emergencia).

Na **doença arterial coronária crônica**, também chamada de síndrome coronariana crônica, a placa de gordura estreita a artéria aos poucos, ao longo de anos. A pessoa pode sentir **angina**, a dor ou o aperto no peito que aparece no esforço e melhora com o repouso, ou pode não sentir nada. Nesse caso existe tempo para avaliar com calma, e é aqui que a pergunta "stent ou remédio" faz sentido.

## A base que todo paciente faz

Antes de falar de procedimento, vale dizer o que não muda. Todo paciente com doença coronária faz o chamado **tratamento clínico otimizado**:

1. Remédio para baixar o colesterol, em geral uma estatina, com meta de **LDL**, o colesterol ruim, mais baixa que a da população geral. Os números estão no artigo sobre [colesterol alto](/blog/colesterol-alto-entenda-os-numeros-e-as-metas-que-realmente-importam).
2. Antiagregante, como a [aspirina](/blog/aspirina-todo-dia-quem-deve-tomar), para diminuir a chance de formar coágulo.
3. Controle da pressão, da glicemia e do peso, e parar de fumar.
4. Remédio para angina, quando há sintoma.

O stent não substitui nada disso. Quem coloca stent continua com os mesmos remédios, e por um período ainda recebe mais um antiagregante. O tratamento clínico cuida da placa em todas as artérias, e não só no ponto que apareceu no exame.

## O que os grandes estudos mostram

Dois estudos grandes testaram se colocar stent de rotina, em quem está estável, reduz infarto e morte.

O estudo **COURAGE** (2007) acompanhou 2.287 pacientes com doença coronária estável e isquemia comprovada. Metade recebeu angioplastia mais tratamento clínico, e a outra metade só o tratamento clínico. Em 4,6 anos, morte ou infarto aconteceram em 19,0% do grupo do stent e em 18,5% do grupo dos remédios, sem diferença entre eles.

O estudo **ISCHEMIA** (2020) foi maior: 5.179 pacientes com isquemia moderada ou grave nos exames. Fazer o cateterismo e tratar a obstrução logo no início não reduziu os eventos cardiovasculares nem a mortalidade num acompanhamento de 3,2 anos. O grupo do procedimento teve menos infarto espontâneo ao longo do tempo e mais infarto ligado ao próprio procedimento no começo. Com sete anos de seguimento, houve menos morte de causa cardíaca no grupo invasivo. A mortalidade total, porém, ficou igual nos dois grupos, segundo as diretrizes brasileira de 2025 e europeia de 2024.

O ISCHEMIA deixou dois grupos de fora. Um é o de quem tem lesão importante no tronco da coronária esquerda, a artéria que leva sangue para a maior parte do coração. O outro é o de quem tem a **fração de ejeção**, a medida da força de bombeamento do coração, abaixo de 35%. O resultado vale para o paciente estável, fora desses grupos.

Por que o stent muda pouco o risco de infarto? Porque o infarto costuma começar numa placa que se rompe, e essa placa muitas vezes não é a mais apertada. O stent trata um ponto. O remédio age na doença da artéria inteira e ajuda a pacificar as placas, que ficam mais firmes e rompem menos. Esse é o assunto do artigo sobre [placa de aterosclerose](/blog/placa-de-aterosclerose-o-que-e-como-se-forma-e-se-pode-regredir).

## Quando o procedimento ajuda

**Angina que limita a vida, apesar dos remédios.** Aqui a angioplastia tem indicação forte na diretriz brasileira de 2025. O estudo **ORBITA-2** (2023) incluiu 301 pessoas com angina e isquemia comprovada, praticamente sem remédio para angina. Metade recebeu angioplastia e metade um procedimento simulado, sem saber qual tinha recebido. Em 12 semanas, o escore de angina ficou em 2,9 no grupo do stent e em 5,6 no grupo do procedimento simulado. É a evidência mais forte de que o stent alivia o sintoma.

**Anatomia de maior risco.** Em três situações a diretriz brasileira recomenda a **[cirurgia de revascularização](/blog/ponte-de-safena-cirurgia-riscos-recuperacao)**, a ponte de safena e de mamária, para reduzir infarto e aumentar a sobrevida. A primeira é a lesão importante no tronco da coronária esquerda. A segunda é a doença em vários vasos com a força do coração reduzida. A terceira são as lesões complexas em vários vasos que atingem o início da descendente anterior. Em parte desses casos, quando as lesões são favoráveis, a angioplastia pode ser uma opção.

**Coração fraco por doença coronária.** Mesmo aqui o stent não é automático. O estudo **REVIVED** (2022) incluiu 700 pacientes com fração de ejeção de 35% ou menos. Somar a angioplastia ao tratamento clínico não reduziu morte nem internação por insuficiência cardíaca: 37,2% contra 38,0%, em cerca de 41 meses.

## Como a decisão é tomada

Cinco coisas entram na conta:

1. **O sintoma:** se existe e quanto atrapalha a vida.
2. **A isquemia:** quanto do músculo do coração sofre com a falta de sangue. Ela aparece no teste de esforço, na cintilografia, na ressonância ou na **reserva de fluxo fracionada**, uma medida da pressão dentro da artéria feita durante o cateterismo.
3. **A anatomia:** onde estão as lesões e quantas artérias estão acometidas.
4. **A força do coração**, medida pelo ecocardiograma.
5. **A preferência do paciente**, depois de entender cada caminho.

Quando dois caminhos são bons, digo qual recomendo e por quê, e a escolha é do paciente. Nos casos mais complexos, a diretriz brasileira prevê a discussão pelo Heart Team, o time formado pelo cardiologista clínico, pelo especialista em cateterismo e pelo cirurgião.

## FAQ: perguntas frequentes sobre stent e doença coronária crônica

**Tenho uma obstrução de 70%. Preciso de stent?** Não necessariamente. A porcentagem sozinha não decide. Pesam o sintoma, a isquemia, a localização da lesão e a força do coração.

**O stent evita infarto?** Na doença estável, os grandes estudos não mostraram menos morte nem menos infarto no total com o stent de rotina. Ele alivia a angina e tem papel definido nas anatomias de maior risco. No infarto agudo, o cenário é outro, e ali o stent salva vidas.

**Quem coloca stent pode parar os remédios?** Não. O stent trata um ponto da artéria, e os remédios tratam a doença. Depois do stent eles continuam, e o antiagregante costuma ser reforçado por um período.

**Tratamento clínico é não fazer nada?** Não. É tratar a doença com remédios que reduzem o risco de infarto, controlar os fatores de risco e acompanhar de perto. Foi esse tratamento que teve resultado igual ao do stent nos estudos.

**Todo mundo com angina precisa de cateterismo?** Não. Muitos pacientes ficam bem controlados com remédios. O cateterismo entra quando a angina persiste apesar do tratamento ou quando os exames sugerem alto risco. Em quem tem sintomas e chance baixa ou intermediária de obstrução, a [angiotomografia de coronárias](/blog/angiotomografia-de-coronarias-quando-fazer) pode ser o primeiro exame.

**Vale pedir uma segunda opinião?** Sim. Antes de um procedimento programado existe tempo para isso.

Todo paciente faz o tratamento clínico. O stent entra para a angina que não cede ou para as anatomias de maior risco, e a decisão é feita caso a caso. Como **cardiologista em São Paulo**, cuido de pacientes com doença coronária crônica há mais de 20 anos, boa parte deles no InCor. Hoje atendo no consultório, muitas vezes para uma segunda opinião antes de um procedimento.

Este artigo é informativo e não substitui a consulta médica.

**Fontes:** Boden WE et al., estudo COURAGE, N Engl J Med 2007 (doi:10.1056/NEJMoa070829). Maron DJ et al., estudo ISCHEMIA, N Engl J Med 2020 (doi:10.1056/NEJMoa1915922). Rajkumar CA et al., estudo ORBITA-2, N Engl J Med 2023 (doi:10.1056/NEJMoa2310610). Perera D et al., estudo REVIVED-BCIS2, N Engl J Med 2022 (doi:10.1056/NEJMoa2206606). Diretriz de Síndrome Coronariana Crônica da SBC, Arq Bras Cardiol 2025 (doi:10.36660/abc.20250619). Diretriz de Síndromes Coronarianas Crônicas da ESC, Eur Heart J 2024 (doi:10.1093/eurheartj/ehae177).`,
  },
  {
    id: 20,
    title: "Food noise: o que é o \"barulho da comida\" e por que ele diminui no tratamento",
    slug: "food-noise-barulho-da-comida",
    excerpt: "Food noise é pensar em comida o tempo todo, sem querer. Entenda o que é, por que acontece na obesidade e o que muda com remédio e terapia comportamental.",
    categoryId: 3,
    coverImage: "/food-noise-cover.webp",
    content: `## O que é food noise?

Food noise, ou "barulho da comida", é o pensamento sobre comida que aparece sem ser chamado e não sai da cabeça, mesmo sem fome. O termo nasceu entre pessoas em tratamento para obesidade, que perceberam esse barulho diminuir com remédios como a semaglutida e a tirzepatida.

No consultório, a frase costuma ser outra: "penso em comida o tempo todo". A pessoa acabou de almoçar e já está pensando no lanche. Sabe que não está com fome, mas a ideia volta, uma vez atrás da outra.

Em 2025, um grupo de pesquisadores publicou a primeira definição formal: food noise são pensamentos persistentes sobre comida, vividos como indesejados ou desagradáveis, que podem trazer prejuízo social, mental ou físico ([Dhurandhar e colaboradores, Nutrition & Diabetes, 2025](https://doi.org/10.1038/s41387-025-00382-x)). Todo mundo pensa em comida. O que separa o food noise do pensamento comum é a intensidade e a insistência, parecida com a de uma preocupação que não vai embora.

## Food noise é uma doença?

Não. Food noise não é um diagnóstico. É um conceito novo, que a ciência começou a estudar há pouco tempo.

Já existe um questionário validado, de cinco perguntas, para medir a intensidade desse barulho ([Diktas e colaboradores, Obesity, 2025](https://doi.org/10.1002/oby.24216)). Ao mesmo tempo, pesquisadores, entre eles um grupo da Universidade de São Paulo, alertam para o risco de transformar em doença uma experiência que é comum na vida de muita gente ([Brewis e colaboradores, Appetite, 2026](https://doi.org/10.1016/j.appet.2026.108700)).

Na prática, o food noise funciona como um sintoma que ajuda a entender a obesidade.

## Por que esse barulho acontece?

O cérebro foi feito para buscar comida, porque comida é sobrevivência. Ele aprende rápido a ligar um lugar, um horário ou uma situação a um alimento muito saboroso.

Pense no sofá depois do jantar, na chegada em casa à noite ou no café da tarde no trabalho. Se esse cenário foi acompanhado de comida muitas vezes ao longo da vida, o próprio cenário passa a disparar a vontade. Os estudos chamam isso de **reatividade a pistas alimentares** ([Hayashi e colaboradores, Nutrients, 2023](https://doi.org/10.3390/nu15224809)).

Esse foi um dos temas que acompanhei de perto num evento internacional de obesidade em Frankfurt, em outubro. Cada pessoa tem o seu **horário de risco**: o momento do dia em que o barulho fica mais alto e o controle fica mais difícil. É um aprendizado do cérebro, e acontece com qualquer pessoa.

Junto com a vontade vêm pensamentos que dão permissão: "tive um dia difícil, eu mereço", "amanhã eu compenso", "vou comer só um pouco". Eles aparecem rápido, parecem razoáveis e quase nunca levam em conta como você vai se sentir depois.

## Por que ele diminui com a semaglutida e a tirzepatida?

A diminuição do food noise é um dos efeitos que os pacientes mais relatam com a semaglutida e a tirzepatida.

Num estudo com entrevistas de pessoas em tratamento, a redução do barulho da comida apareceu entre os principais benefícios descritos ([de Vere Hunt e colaboradores, JAMA Network Open, 2026](https://doi.org/10.1001/jamanetworkopen.2026.16951)). Um levantamento com 1.659 participantes encontrou o mesmo relato ([Naveed e colaboradores, Diabetes, Obesity and Metabolism, 2025](https://doi.org/10.1111/dom.16405)).

Aqui cabe uma cautela. Até agora, essas informações vêm do que os pacientes contam e de questionários. Ainda não há ensaio clínico que tenha medido o food noise como resultado principal, e o mecanismo exato não está esclarecido.

## O barulho volta?

Pode voltar. Quando o peso se aproxima do limite que aquela dose consegue alcançar, ou quando o remédio é suspenso, muitos pacientes contam que o barulho aumenta de novo.

É uma reação esperada do corpo, sem culpa de quem está em tratamento. Depois de emagrecer, o corpo muda os hormônios da fome e da saciedade de um jeito que aumenta o apetite. Essa mudança dura pelo menos um ano ([Sumithran e colaboradores, New England Journal of Medicine, 2011](https://doi.org/10.1056/NEJMoa1105816)). É um dos motivos pelos quais a obesidade é tratada como doença crônica, com acompanhamento contínuo, como explico no artigo sobre [plano de acompanhamento médico](/blog/plano-de-acompanhamento-medico-o-que-e-e-por-que-pode-mudar-seus-resultados-de-saude).

## O que ajuda além do remédio?

O remédio diminui a vontade. Os pensamentos que dão permissão são trabalhados com terapia comportamental. A diretriz canadense de obesidade em adultos coloca a terapia psicológica e comportamental como parte do tratamento, ao lado da nutrição, da atividade física, dos remédios e da cirurgia ([Wharton e colaboradores, CMAJ, 2020](https://doi.org/10.1503/cmaj.191707)).

Três passos que ajudam:

1. **Descobrir o seu horário de risco.** Quando, onde, com quem e fazendo o quê o barulho fica mais alto.
2. **Reconhecer o pensamento que dá permissão** no momento em que ele aparece, e trocar por uma pergunta sobre o futuro: "como vou me sentir daqui a uma hora?", "dá para esperar o jantar?".
3. **Contar ao médico como está o barulho**, além do peso. A intensidade do sintoma ajuda a decidir se a dose está certa.

Nos retornos de obesidade, pergunto pelo food noise e pelo horário de risco antes de perguntar o peso. Assim fica claro que o tratamento cuida do sintoma e da saúde, além do peso.

Para quem tem obesidade, cuidar do apetite também é cuidar do coração. A relação está no artigo sobre [obesidade e coração](/blog/obesidade-e-coracao-como-o-excesso-de-peso-afeta-a-saude-cardiovascular) e, quando há diabetes junto, no de [diabetes e coração](/blog/diabetes-e-coracao-por-que-o-controle-glicemico-e-fundamental-na-cardiologia).

## Quando procurar o médico?

- O pensamento em comida atrapalha o trabalho, o sono ou a convivência.
- Há episódios de comer muito, com sensação de perda de controle.
- Você come escondido, vomita, usa laxante ou usa algum remédio para "compensar" o que comeu. Esses sinais pedem avaliação para transtorno alimentar.
- O excesso de peso vem junto com pressão alta, glicose alterada, apneia do sono ou dor nas articulações.
- Você pensa em começar um remédio para obesidade. A semaglutida e a tirzepatida exigem prescrição, avaliação e acompanhamento. O que elas fazem pelo coração está no artigo sobre [canetas para obesidade e coração](/blog/canetas-para-obesidade-e-coracao).

## Perguntas frequentes sobre food noise

**Food noise é a mesma coisa que fome?** Não. A fome é a necessidade de comer e passa depois da refeição. O food noise é o pensamento em comida que continua mesmo sem fome.

**Food noise é compulsão alimentar?** Não. A compulsão alimentar é um transtorno, com episódios de comer grande quantidade e sensação de perda de controle. O food noise pode existir sem compulsão. Quando as duas coisas aparecem juntas, a avaliação precisa ser mais cuidadosa.

**Toda pessoa com obesidade tem food noise?** Não. Muitas pessoas com obesidade não descrevem esse barulho, e algumas pessoas sem obesidade descrevem.

**O food noise some de vez com o remédio?** Nem sempre. Ele costuma diminuir, mas pode voltar com o tempo ou depois da suspensão. Por isso o remédio funciona melhor junto com a terapia comportamental e com o acompanhamento médico.

## Conversa no consultório

Se o "penso em comida o tempo todo" faz parte da sua rotina, vale conversar sobre isso numa consulta. Atendo em Pinheiros, em São Paulo, pacientes com obesidade e risco cardiovascular, e o agendamento pode ser feito pelo [WhatsApp do consultório](https://wa.me/5511945556605).

**Dr. Bruno Mioto**, médico cardiologista · CRM 112.007-SP · RQE 89316 (Cardiologia) · RQE 89317 (Clínica Médica)
Publicado em 01/11/2026 · Revisado em 01/11/2026

Este artigo é informativo e não substitui a consulta médica.

**Fontes:** Dhurandhar EJ et al., Food noise: definition, measurement, and future research directions, Nutr Diabetes 2025 (doi:10.1038/s41387-025-00382-x). Diktas HE et al., Development and validation of the Food Noise Questionnaire, Obesity 2025 (doi:10.1002/oby.24216). Hayashi D et al., What is food noise? A conceptual model of food cue reactivity, Nutrients 2023 (doi:10.3390/nu15224809). Brewis A et al., Food noise: conceptual, methodological, and ethical considerations, Appetite 2026 (doi:10.1016/j.appet.2026.108700). de Vere Hunt I et al., Patient experiences with GLP-1 receptor agonists, JAMA Netw Open 2026 (doi:10.1001/jamanetworkopen.2026.16951). Naveed M et al., GLP-1 medication and weight loss: barriers and motivators among 1659 participants, Diabetes Obes Metab 2025 (doi:10.1111/dom.16405). Wharton S et al., Obesity in adults: a clinical practice guideline, CMAJ 2020 (doi:10.1503/cmaj.191707). Sumithran P et al., Long-term persistence of hormonal adaptations to weight loss, N Engl J Med 2011 (doi:10.1056/NEJMoa1105816).`,
  },
  {
    id: 21,
    title: "Estatina e ezetimiba juntas: quando começar com dois remédios para o colesterol",
    slug: "estatina-e-ezetimiba-juntas-quando-comecar",
    excerpt: "Entenda quando o médico começa o tratamento do colesterol com estatina e ezetimiba juntas, o que mostram os estudos RACING e FLOWPROMOTE e quais são os cuidados.",
    categoryId: 5,
    coverImage: "/estatina-ezetimiba-cover.webp",
    content: `## Quando começar estatina e ezetimiba juntas?

A combinação de estatina com ezetimiba já no início do tratamento é indicada para quem tem risco alto, muito alto ou extremo de infarto e de AVC (acidente vascular cerebral). É o caso de quem já tem placa nas artérias do coração ou já teve um infarto, segundo a [Diretriz Brasileira de Dislipidemias de 2025](https://doi.org/10.36660/abc.20250640), da Sociedade Brasileira de Cardiologia.

Por muitos anos, o caminho foi outro. Começava-se com a estatina, esperava-se o exame seguinte e só então, se o LDL não chegasse à meta, entrava o segundo remédio. Hoje, para quem tem mais risco, a diretriz brasileira recomenda as duas juntas desde o começo.

## O que a estatina e a ezetimiba fazem?

As duas baixam o LDL, o colesterol que se acumula na parede das artérias, por caminhos diferentes. A estatina diminui a produção de colesterol no fígado. A ezetimiba diminui a absorção do colesterol no intestino.

Por agirem em pontos diferentes, o efeito das duas juntas é maior do que o de qualquer uma sozinha. Se você quer entender o que cada número do exame significa, leia o artigo sobre [colesterol alto e as metas que importam](/blog/colesterol-alto-entenda-os-numeros-e-as-metas-que-realmente-importam).

## Por que juntar dois remédios em vez de aumentar a dose?

Porque a combinação baixa mais o LDL, com menos efeito colateral. O estudo RACING acompanhou 3.780 pacientes com doença aterosclerótica em 26 centros da Coreia do Sul. Ele comparou rosuvastatina 10 mg com ezetimiba 10 mg contra rosuvastatina 20 mg sozinha ([Kim e colaboradores, The Lancet, 2022](https://doi.org/10.1016/S0140-6736(22)00916-3)).

Em três anos, infarto, AVC e morte cardiovascular aconteceram em 9,1% dos pacientes da combinação e em 9,9% dos que usaram só a estatina. Pelo critério do estudo, os dois tratamentos se equivaleram. Com a combinação, 72% dos pacientes estavam com o LDL abaixo de 70 mg/dL no terceiro ano, contra 58% com a estatina sozinha. E só 4,8% precisaram parar ou reduzir o remédio por intolerância, contra 8,2%.

## O que o estudo FLOWPROMOTE mostrou?

Mostrou que a placa nas artérias do coração diminuiu mais quando o LDL ficou mais baixo. O FLOWPROMOTE foi publicado em outubro de 2026. Ele acompanhou 104 pacientes na Dinamarca que tinham acabado de descobrir doença nas coronárias e nunca tinham tomado estatina ([Mortensen e colaboradores, JAMA Cardiology, 2026](https://doi.org/10.1001/jamacardio.2026.4788)).

Metade tomou atorvastatina 40 mg. A outra metade tomou rosuvastatina 40 mg com ezetimiba 10 mg. Todos fizeram angiotomografia de coronárias no começo, aos 9 e aos 18 meses, para medir o volume de placa em todas as artérias do coração.

- O LDL caiu para 69,5 mg/dL com a atorvastatina e para 42,5 mg/dL com a combinação.
- Em 18 meses, o volume total de placa diminuiu 13,6% com a atorvastatina e 21,1% com a combinação.
- A placa não calcificada, a parte mais mole e rica em gordura, diminuiu em 77% dos pacientes com atorvastatina e em 98% dos pacientes com a combinação.
- Quanto mais baixo o LDL alcançado, maior foi a redução da placa.

O estudo tem limites. Foram poucos pacientes, a medida foi de imagem e não de infarto ou morte, e a maioria era de homens brancos. Ainda assim, o resultado vai na mesma direção de estudos anteriores feitos com ultrassom dentro da coronária. Para entender como a placa se forma, leia o artigo sobre [placa de aterosclerose](/blog/placa-de-aterosclerose-o-que-e-como-se-forma-e-se-pode-regredir).

## Quanto mais baixo o LDL, melhor?

Para quem já tem doença nas artérias, as diretrizes dizem que sim, e a meta fica mais baixa quanto maior o risco. As duas principais diretrizes usam números um pouco diferentes:

- A [diretriz brasileira de 2025](https://doi.org/10.36660/abc.20250640) define LDL abaixo de 50 mg/dL no risco muito alto. No risco extremo, a meta é abaixo de 40 mg/dL.
- A [atualização europeia de 2025](https://doi.org/10.1093/eurheartj/ehaf190), da Sociedade Europeia de Cardiologia e da Sociedade Europeia de Aterosclerose, define LDL abaixo de 55 mg/dL no risco muito alto.

Qual meta vale para você depende da sua história, dos seus exames e da conversa com o seu médico.

## Como eu trato no consultório

No consultório, procuro sempre usar tratamento de alta potência para o colesterol, dando preferência às combinações. Na prática, a dupla mais usada é rosuvastatina com ezetimiba. Quando a meta não é alcançada, sou ainda mais agressivo, e o tratamento pode chegar a três remédios.

Em alguns casos, com esse tratamento agressivo, é possível perceber a placa diminuir. Mas o objetivo principal continua sendo outro. O primeiro é retardar a progressão da doença. O segundo é pacificar a placa, deixando-a menos sujeita a se romper e causar um infarto.

## A combinação tem efeitos colaterais?

Pode ter, como qualquer remédio. No FLOWPROMOTE, os ajustes de dose vieram de dor muscular ou de alteração das enzimas do fígado no exame de sangue. Só 2 dos 104 pacientes pararam a estatina ([Mortensen e colaboradores, JAMA Cardiology, 2026](https://doi.org/10.1001/jamacardio.2026.4788)). No RACING, a combinação teve menos abandono por intolerância do que a estatina em dose maior ([Kim e colaboradores, The Lancet, 2022](https://doi.org/10.1016/S0140-6736(22)00916-3)).

Não pare nem mude a dose por conta própria. Se aparecer um efeito que incomoda, converse com o médico, que pode trocar o remédio ou ajustar a dose.

## Quando procurar o médico

- Seu exame mostrou LDL alto e você nunca conversou sobre tratamento.
- Você já teve infarto, AVC, stent ou cirurgia de ponte de safena e não sabe [qual é a sua meta de LDL](/blog/ldl-100-130-160-e-normal).
- Uma angiotomografia ou um [escore de cálcio](/blog/escore-de-calcio-o-que-e-valores-e-o-que-fazer-com-o-resultado) mostrou placa nas coronárias.
- Você toma estatina e sente dor muscular que atrapalha a rotina.
- Você sente dor ou aperto no peito ao fazer esforço. Dor no peito forte, que não passa em repouso, é motivo para ir ao pronto-socorro.

## Perguntas frequentes sobre estatina e ezetimiba

**Estatina e ezetimiba podem ser tomadas no mesmo comprimido?** Sim. Existem combinações em dose fixa no Brasil, e o [painel internacional ILEP](https://doi.org/10.1007/s40265-024-02105-5) recomenda esse formato porque facilita a adesão.

**A ezetimiba substitui a estatina?** Na maioria dos casos, não. As duas trabalham juntas, e a ezetimiba sozinha baixa menos o LDL. O uso sem estatina fica para casos específicos, decididos com o médico.

**Se o LDL chegou na meta, posso parar o remédio?** Não. O LDL está baixo por causa do remédio, e volta a subir quando ele é suspenso.

**A placa some com o tratamento?** Em alguns casos ela diminui, mas não desaparece. O objetivo principal do tratamento é frear o crescimento da placa e deixá-la mais estável. No FLOWPROMOTE, a parte calcificada da placa aumentou de forma parecida nos dois grupos, enquanto a parte mole diminuiu.

## Conversa no consultório

Se você tem placa nas coronárias ou um LDL que não chega à meta, vale revisar o tratamento numa consulta. Atendo em Pinheiros, em São Paulo, pacientes com doença coronária e risco cardiovascular, e o agendamento pode ser feito pelo [WhatsApp do consultório](https://wa.me/5511945556605).

**Dr. Bruno Mioto**, médico cardiologista · CRM 112.007-SP · RQE 89316 (Cardiologia) · RQE 89317 (Clínica Médica)
Publicado em 03/11/2026 · Revisado em 03/11/2026

Este artigo é informativo e não substitui a consulta médica.

**Fontes:** Mortensen MB et al., Intensive vs More Intensive Lipid-Lowering Therapy and Plaque Regression in Statin-Naive Patients: Prespecified Analyses From the FLOWPROMOTE Randomized Clinical Trial, JAMA Cardiol 2026 (doi:10.1001/jamacardio.2026.4788). Kim BK et al., RACING, Lancet 2022;400:380-390 (doi:10.1016/S0140-6736(22)00916-3). Rached FH et al., Diretriz Brasileira de Dislipidemias e Prevenção da Aterosclerose 2025, Arq Bras Cardiol 2025;122(9):e20250640 (doi:10.36660/abc.20250640). Mach F et al., 2025 Focused Update of the 2019 ESC/EAS Guidelines for the Management of Dyslipidaemias, Eur Heart J 2025;46:4359-4378 (doi:10.1093/eurheartj/ehaf190). Banach M et al., ILEP 2024, Drugs 2024;84(12):1541-1577 (doi:10.1007/s40265-024-02105-5).`,
  },
  {
    id: 22,
    title: "Canetas para obesidade fazem bem ao coração? O que os estudos mostram",
    slug: "canetas-para-obesidade-e-coracao",
    excerpt: "Canetas para obesidade e coração: em quem a semaglutida e a tirzepatida reduzem infarto e AVC, o efeito na insuficiência cardíaca e os cuidados.",
    categoryId: 2,
    coverImage: "/canetas-coracao-cover.webp",
    content: `## As canetas para obesidade fazem bem ao coração?

As canetas para obesidade fazem bem ao coração de quem já tem doença nas artérias e está acima do peso. No estudo SELECT, a semaglutida semanal diminuiu o risco de infarto, AVC (acidente vascular cerebral) e morte cardiovascular. Os pacientes do estudo não tinham diabetes ([Lincoff e colaboradores, New England Journal of Medicine, 2023](https://doi.org/10.1056/NEJMoa2307563)).

Em quem ainda não tem doença cardiovascular, esse benefício ainda não foi provado. As canetas tratam a obesidade nesse grupo, mas a redução de infarto ainda depende de estudos em andamento.

## O que são as canetas para obesidade?

São remédios que imitam hormônios produzidos pelo intestino depois da refeição. Esses hormônios aumentam a saciedade e ajudam a controlar o açúcar no sangue. Os dois mais usados são a semaglutida e a tirzepatida. A semaglutida age no receptor do GLP-1 (peptídeo semelhante ao glucagon 1). A tirzepatida age no GLP-1 e também no GIP (polipeptídeo insulinotrópico dependente de glicose).

A aplicação é uma injeção por semana, com caneta. A semaglutida também existe em comprimido diário. Em 4 de novembro de 2026, a [Anvisa aprovou a semaglutida oral para o tratamento da obesidade](https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/anvisa-aprova-primeiro-medicamento-de-glp-1-oral-para-obesidade) no Brasil. A aprovação se apoiou no estudo OASIS 4, que testou a dose de 25 mg ([Wharton e colaboradores, New England Journal of Medicine, 2025](https://doi.org/10.1056/NEJMoa2500969)). Até então, para obesidade, ela só existia como injeção.

## As canetas diminuem o risco de infarto e AVC?

Diminuem em quem já tem doença cardiovascular. O SELECT acompanhou 17.604 pessoas por cerca de três anos e quatro meses. Para entrar no estudo, era preciso ter 45 anos ou mais e já ter tido infarto, AVC ou doença nas artérias das pernas. Também era preciso ter IMC (índice de massa corporal) de 27 ou mais e não ter diabetes.

IMC de 27 fica na faixa do sobrepeso, abaixo da obesidade. Ou seja, o estudo incluiu também quem tinha poucos quilos a mais.

- Metade usou semaglutida 2,4 mg por semana. A outra metade usou placebo.
- Infarto, AVC ou morte cardiovascular aconteceram em 6,5% dos pacientes da semaglutida e em 8,0% dos que usaram placebo.
- Isso corresponde a 20% menos eventos.

A [diretriz europeia de síndromes coronarianas crônicas de 2024](https://doi.org/10.1093/eurheartj/ehae177), da Sociedade Europeia de Cardiologia, recomenda considerar a semaglutida na doença coronária crônica. Vale para quem não tem diabetes e tem IMC de 27 ou mais. A [Diretriz Brasileira de Síndrome Coronariana Crônica de 2025](https://doi.org/10.36660/abc.20250619), da Sociedade Brasileira de Cardiologia, vai na mesma direção. Se você quer entender como o peso pesa sobre o coração, leia o artigo sobre [obesidade e coração](/blog/obesidade-e-coracao-como-o-excesso-de-peso-afeta-a-saude-cardiovascular).

## E quem tem diabetes tipo 2?

Para quem tem diabetes e doença nas artérias, o benefício também foi demonstrado, mesmo sem obesidade. No estudo SOUL, a semaglutida em comprimido foi testada em 9.650 pessoas com diabetes. Todas tinham doença nas artérias, doença renal crônica ou as duas ([McGuire e colaboradores, New England Journal of Medicine, 2025](https://doi.org/10.1056/NEJMoa2501006)). Infarto, AVC ou morte cardiovascular aconteceram em 12,0% com o remédio e em 13,8% com placebo.

A tirzepatida foi comparada com a dulaglutida, outro remédio da mesma família que já tinha mostrado proteger o coração. O estudo SURPASS-CVOT incluiu 13.165 pacientes com diabetes e doença nas artérias. Os eventos aconteceram em 12,2% com a tirzepatida e em 13,1% com a dulaglutida ([Nicholls e colaboradores, New England Journal of Medicine, 2025](https://doi.org/10.1056/NEJMoa2505928)). Pelo critério do estudo, a tirzepatida foi pelo menos tão boa quanto a dulaglutida, sem diferença estatística a favor de uma delas.

A relação entre açúcar no sangue e coração está no artigo sobre [diabetes e coração](/blog/diabetes-e-coracao-por-que-o-controle-glicemico-e-fundamental-na-cardiologia).

## O benefício vem só da perda de peso?

Não parece. Uma análise do próprio SELECT mostrou que a proteção apareceu em todas as faixas de peso. Ela também não acompanhou a quantidade de quilos perdidos ([Deanfield e colaboradores, The Lancet, 2025](https://doi.org/10.1016/S0140-6736(25)01375-3)). A redução da cintura explicou cerca de um terço do benefício.

O restante deve vir de outros efeitos do remédio, ainda em estudo. Na prática, isso quer dizer que quem perde pouco peso também pode ter o coração protegido.

## As canetas ajudam na insuficiência cardíaca?

Ajudam quem tem insuficiência cardíaca com fração de ejeção preservada e obesidade. Nesse tipo de insuficiência cardíaca, o coração contrai bem, mas fica rígido e se enche mal.

- No estudo STEP-HFpEF, 529 pacientes com IMC de 30 ou mais usaram semaglutida ou placebo por um ano. Com a semaglutida, os sintomas e a distância caminhada em seis minutos melhoraram mais ([Kosiborod e colaboradores, New England Journal of Medicine, 2023](https://doi.org/10.1056/NEJMoa2306963)).
- No estudo SUMMIT, 731 pacientes usaram tirzepatida ou placebo. Morte cardiovascular ou piora da insuficiência cardíaca aconteceram em 9,9% com a tirzepatida e em 15,3% com placebo ([Packer e colaboradores, New England Journal of Medicine, 2025](https://doi.org/10.1056/NEJMoa2410027)).

A [Diretriz Brasileira de Insuficiência Cardíaca de 2026](https://doi.org/10.36660/abc.20260830), da Sociedade Brasileira de Cardiologia, recomenda as duas para esses pacientes. Para entender a doença, leia o artigo sobre [insuficiência cardíaca](/blog/insuficiencia-cardiaca-o-que-e-sintomas-e-tratamento).

## E quem tem obesidade, mas não tem doença no coração?

Nesse grupo, a redução de infarto e AVC ainda não foi provada. O estudo que testa isso com a tirzepatida, o SURMOUNT-MMO, ainda não publicou resultado ([registro NCT05556512 no ClinicalTrials.gov](https://clinicaltrials.gov/study/NCT05556512)).

Isso não impede o tratamento. A obesidade é uma doença crônica, e o remédio pode ser indicado por ela e pelas doenças que vêm junto, como pressão alta, apneia do sono e diabetes. O que ainda não se pode dizer é que ele previne o primeiro infarto.

## As canetas podem prejudicar o coração?

Nos grandes estudos, não. No SELECT, no SOUL e no SURPASS-CVOT, os eventos cardiovasculares foram iguais ou menores com o remédio do que no grupo comparado. No SOUL, os efeitos adversos graves aconteceram em 47,9% com a semaglutida e em 50,3% com placebo.

O risco maior está fora dos estudos. A Anvisa tem [alertado sobre canetas manipuladas e importadas de forma irregular](https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/anvisa-anuncia-novas-medidas-de-combate-a-irregularidades-na-importacao-e-manipulacao-de-canetas-emagrecedoras), sem controle do que há dentro delas. Remédio com registro, prescrito e acompanhado é o que foi testado.

## Quais são os efeitos colaterais?

Os mais comuns são do estômago e do intestino: náusea, vômito, diarreia e intestino preso. No SELECT, 16,6% dos pacientes pararam a semaglutida por efeito adverso, contra 8,2% no placebo. No SUMMIT, 6,3% pararam a tirzepatida, contra 1,4% no placebo.

Quando o remédio é suspenso, o peso tende a voltar. O corpo, depois de emagrecer, muda os hormônios da fome de um jeito que aumenta o apetite, como explico no artigo sobre o [food noise, o barulho da comida](/blog/food-noise-barulho-da-comida). Por isso o tratamento da obesidade é contínuo, e a caneta é uma parte dele.

## Como funciona no consultório

Obesidade e cardiometabolismo são temas que estudo e sobre os quais dou palestras, com cursos internacionais sobre o assunto em Boston e em Frankfurt.

No consultório, a indicação segue o perfil dos pacientes do SELECT: doença cardiovascular já estabelecida e IMC de 27 ou mais. Quando há diabetes junto, a indicação fica ainda mais forte, mesmo sem obesidade.

A caneta não entra sozinha. No plano de acompanhamento de obesidade, a nutricionista entra no grupo de WhatsApp com o paciente. A pergunta que mais ouço é "as canetas podem prejudicar o coração?". Para quem já tem doença nas artérias, os estudos respondem que o efeito vai na direção contrária.

## Quando procurar o médico?

- Você já teve infarto, colocou stent, fez cirurgia de ponte de safena ou teve AVC, e está acima do peso.
- Você tem diabetes tipo 2 e doença no coração, nas artérias ou nos rins.
- Você tem insuficiência cardíaca e obesidade.
- Você pensa em começar uma caneta ou um comprimido para obesidade. Os dois exigem prescrição, avaliação e acompanhamento.
- Você já usa e tem vômito que não passa, dor forte na barriga ou sinais de desidratação, como boca seca e pouca urina.

## Perguntas frequentes sobre canetas e coração

**Posso usar caneta sem prescrição?**
Não. A semaglutida e a tirzepatida exigem receita, e a dose é ajustada aos poucos pelo médico. Produto sem registro na Anvisa não passou pela conferência de qualidade da agência.

**A caneta substitui a estatina e os outros remédios do coração?**
Não. Nos estudos, os pacientes continuaram com o tratamento que já usavam, como estatina, aspirina e remédios para pressão. A caneta entra somada a eles.

**Se eu parar, o benefício para o coração continua?**
Os estudos mediram o benefício enquanto o remédio era usado. Depois de suspenso, o peso tende a voltar, e não há prova de que a proteção continue.

**A semaglutida em comprimido protege o coração como a injeção?**
No diabetes tipo 2 com doença nas artérias, o comprimido reduziu infarto, AVC e morte cardiovascular no estudo SOUL. Na obesidade sem diabetes, o benefício para o coração foi provado com a injeção, no SELECT, e o comprimido ainda não foi testado com esse objetivo.

## Conversa no consultório

Se você tem doença no coração e está acima do peso, ou tem dúvida se a caneta faz sentido para você, vale conversar. Atendo no consultório em Pinheiros, em São Paulo, e a decisão sobre o tratamento é feita junto com você, pesando a sua história, os seus exames e a sua preferência.

**Dr. Bruno Mioto**, médico cardiologista · CRM 112.007-SP · RQE 89316 (Cardiologia) · RQE 89317 (Clínica Médica)
Publicado em 15/11/2026 · Revisado em 15/11/2026

Este artigo é informativo e não substitui a consulta médica.

**Fontes:** Lincoff AM et al., Semaglutide and cardiovascular outcomes in obesity without diabetes, N Engl J Med 2023 (doi:10.1056/NEJMoa2307563). Deanfield J et al., Semaglutide and cardiovascular outcomes by baseline and changes in adiposity measurements: a prespecified analysis of the SELECT trial, Lancet 2025 (doi:10.1016/S0140-6736(25)01375-3). McGuire DK et al., Oral semaglutide and cardiovascular outcomes in high-risk type 2 diabetes, N Engl J Med 2025 (doi:10.1056/NEJMoa2501006). Nicholls SJ et al., Cardiovascular outcomes with tirzepatide versus dulaglutide in type 2 diabetes, N Engl J Med 2025 (doi:10.1056/NEJMoa2505928). Kosiborod MN et al., Semaglutide in patients with heart failure with preserved ejection fraction and obesity, N Engl J Med 2023 (doi:10.1056/NEJMoa2306963). Packer M et al., Tirzepatide for heart failure with preserved ejection fraction and obesity, N Engl J Med 2025 (doi:10.1056/NEJMoa2410027). Wharton S et al., Oral semaglutide at a dose of 25 mg in adults with overweight or obesity, N Engl J Med 2025 (doi:10.1056/NEJMoa2500969). Vrints C et al., 2024 ESC Guidelines for the management of chronic coronary syndromes, Eur Heart J 2024 (doi:10.1093/eurheartj/ehae177). Cesar LAM et al., Diretriz de Síndrome Coronariana Crônica, Arq Bras Cardiol 2025 (doi:10.36660/abc.20250619). Simões MV et al., Diretriz Brasileira de Insuficiência Cardíaca 2026, Arq Bras Cardiol 2026 (doi:10.36660/abc.20260830). Todos os estudos citados foram financiados pelos fabricantes dos remédios.`,
  },
  {
    id: 23,
    title: "Aspirina todo dia: quem deve tomar e quem não deve",
    slug: "aspirina-todo-dia-quem-deve-tomar",
    excerpt: "Aspirina todo dia: quem já teve infarto, AVC ou stent deve manter, e quem nunca teve quase sempre não precisa. O que os estudos mostram e quando conversar.",
    categoryId: 2,
    coverImage: "/aspirina-cover.webp",
    content: `## Devo tomar aspirina todo dia?

Tomar aspirina todo dia depende de você já ter tido ou não um problema nas artérias. Quem já teve infarto, AVC (acidente vascular cerebral), stent ou ponte de safena deve manter a aspirina. Ela reduz a chance de um novo evento. Quem nunca teve, na maioria das vezes não precisa: nos estudos mais recentes, o risco de sangramento empatou com o benefício ou passou dele.

Se você já toma, não pare por conta própria. A decisão de manter ou suspender é feita com o médico, olhando a sua história.

## Para que serve a aspirina no coração?

A aspirina, ou AAS (ácido acetilsalicílico), em dose baixa diminui a ação das plaquetas. Plaquetas são as células do sangue que formam o coágulo. O infarto acontece quando uma placa de colesterol dentro da artéria se rompe e um coágulo se forma em cima dela. Com menos coágulo, a artéria entope menos.

O outro lado é que o sangue coagula menos no corpo inteiro. Por isso a aspirina aumenta o sangramento, principalmente no estômago e no intestino e, mais raramente, no cérebro. Quem deve tomar depende de qual dos dois efeitos é maior para cada pessoa.

## Quem já teve infarto, AVC ou stent deve tomar?

Deve. É a situação em que a aspirina mais ajuda, e os estudos são antigos e consistentes. Uma análise conjunta de 16 estudos reuniu cerca de 17 mil pessoas que já tinham doença nas artérias. Os eventos vasculares graves aconteceram em 6,7% ao ano com aspirina e em 8,2% sem ela ([Antithrombotic Trialists' Collaboration, The Lancet, 2009](https://doi.org/10.1016/S0140-6736(09)60503-1)). Eventos vasculares graves são infarto, AVC e morte por causa cardiovascular.

A [diretriz europeia de síndromes coronarianas crônicas de 2024](https://doi.org/10.1093/eurheartj/ehae177), da Sociedade Europeia de Cardiologia, recomenda aspirina em dose baixa por toda a vida nesses casos. Para quem já teve infarto ou colocou stent, a mesma diretriz coloca o clopidogrel como alternativa segura e eficaz à aspirina. A [Diretriz Brasileira de Síndrome Coronariana Crônica de 2025](https://doi.org/10.36660/abc.20250619), da Sociedade Brasileira de Cardiologia, também considera o clopidogrel uma alternativa, com efeito pelo menos parecido com o da aspirina.

Essa troca vale para o tratamento de longo prazo. Logo depois do infarto ou do stent, os dois remédios costumam ser usados juntos, por um prazo que o seu cardiologista define. Depois da cirurgia de ponte de safena, as duas diretrizes mantêm a aspirina por tempo indefinido. A escolha entre aspirina e clopidogrel é do seu médico.

O lugar da aspirina no tratamento da doença coronária está no artigo sobre [stent ou tratamento clínico na doença coronária crônica](/blog/stent-ou-tratamento-clinico-doenca-coronaria-cronica).

## E quem nunca teve problema no coração?

Para quem nunca teve infarto, AVC ou stent, a aspirina de rotina deixou de ser recomendada. Isso é o que se chama de prevenção primária: evitar o primeiro evento. Três estudos grandes, publicados em 2018, mudaram a conduta. Os três compararam aspirina 100 mg com placebo.

- **ARRIVE**: 12.546 pessoas com risco cardiovascular moderado e sem diabetes. Infarto, AVC e outros eventos aconteceram em 4,29% com aspirina e em 4,48% com placebo, sem diferença. O sangramento digestivo, a maioria leve, dobrou: 0,97% contra 0,46% ([Gaziano e colaboradores, The Lancet, 2018](https://doi.org/10.1016/S0140-6736(18)31924-X)).
- **ASCEND**: 15.480 pessoas com diabetes e sem doença cardiovascular. A aspirina reduziu os eventos vasculares graves (8,5% contra 9,6%), mas aumentou o sangramento grave (4,1% contra 3,2%). Para os próprios autores, o sangramento anulou boa parte do benefício ([Bowman e colaboradores, New England Journal of Medicine, 2018](https://doi.org/10.1056/NEJMoa1804988)).
- **ASPREE**: 19.114 pessoas com 70 anos ou mais. A aspirina não reduziu a doença cardiovascular de forma significativa e aumentou o sangramento grave em 38% ([McNeil e colaboradores, New England Journal of Medicine, 2018](https://doi.org/10.1056/NEJMoa1805819)).

Em quem não tem doença nas artérias, o risco de evento já é baixo. Sobra pouco benefício para a aspirina, e o risco de sangramento continua o mesmo.

## O que dizem as diretrizes?

As diretrizes atuais seguem esses estudos.

- A Força-Tarefa de Serviços Preventivos dos Estados Unidos (USPSTF) recomenda não começar aspirina para prevenção primária a partir dos 60 anos. Entre 40 e 59 anos, com risco cardiovascular de 10% ou mais em dez anos, a decisão é individual. O benefício esperado é pequeno ([Davidson e colaboradores, JAMA, 2022](https://doi.org/10.1001/jama.2022.4983)).
- Em 2026, o American College of Cardiology publicou um documento sobre antiagregantes. Para ele, nos dados recentes, o uso de rotina na prevenção primária não traz benefício. A aspirina fica reservada para quem tem o maior risco de infarto. Em quem tem alto risco de sangramento, a aspirina faz mais mal do que bem ([Kumbhani e colaboradores, Journal of the American College of Cardiology, 2026](https://doi.org/10.1016/j.jacc.2026.05.037)).

## O escore de cálcio muda a decisão?

Pode ajudar em casos selecionados. O escore de cálcio é uma tomografia rápida, sem contraste, que mede o cálcio nas artérias do coração e mostra se já existe placa. O documento do American College of Cardiology de 2026 cita análises sobre isso. Nelas, um escore de 100 ou mais, e principalmente de 400 ou mais, apontou pessoas com balanço mais favorável para a aspirina.

O mesmo documento lembra que ainda não há estudo randomizado testando aspirina nesse grupo. E, em quem tem alto risco de sangramento, o escore alto não muda a conta. O exame está explicado no artigo sobre o [escore de cálcio](/blog/escore-de-calcio-o-que-e-valores-e-o-que-fazer-com-o-resultado). A placa que ainda não deu sintoma é o tema do artigo sobre [aterosclerose subclínica](/blog/aterosclerose-subclinica-o-que-e-como-detectar-e-o-que-fazer).

No consultório, o escore de cálcio é um dos fatores que uso para decidir sobre a aspirina em quem nunca teve evento, com base nos dados do estudo MESA.

## Posso parar a aspirina por conta própria?

Não. Um estudo sueco acompanhou 601.527 pessoas que usavam aspirina em dose baixa. Quem parou sem ter feito cirurgia e sem ter tido sangramento teve 37% mais eventos cardiovasculares do que quem continuou. O risco subiu logo depois da suspensão ([Sundström e colaboradores, Circulation, 2017](https://doi.org/10.1161/CIRCULATIONAHA.117.028321)).

No consultório, é comum chegar paciente tomando aspirina sem indicação. Se você toma aspirina sem ter tido infarto, AVC ou stent, leve a dúvida para a consulta. Pode ser que ela não faça sentido para você, mas quem decide a suspensão é o médico, conhecendo a sua história.

## E a aspirina na hora do infarto?

Essa é outra situação. Diante de dor no peito com suspeita de infarto, mastigar um comprimido de aspirina pode ajudar enquanto o atendimento de emergência chega. Isso vale se não houver alergia nem sangramento. O que fazer nessa hora está no artigo sobre [infarto: sintomas, prevenção e o que fazer na emergência](/blog/infarto-do-miocardio-sintomas-prevencao-e-o-que-fazer-em-emergencia). Este texto trata do uso todo dia, para prevenção.

## Quando procurar o médico?

- Você toma aspirina por conta própria, sem nunca ter tido infarto, AVC ou stent.
- Você tem 60 anos ou mais e começou a aspirina sem orientação médica.
- Você toma aspirina e tem fezes escuras como borra de café, vômito com sangue, manchas roxas sem motivo ou sangramento que demora a parar.
- Você vai fazer cirurgia ou tratamento dentário e usa aspirina.
- Você já teve infarto, AVC ou colocou stent e pensa em parar a aspirina.

## Perguntas frequentes sobre aspirina todo dia

**Aspirina infantil serve para o coração?**
A chamada aspirina infantil tem a dose baixa usada na cardiologia. O nome engana: ela não é recomendada para criança. Para o coração, a indicação é a mesma de qualquer aspirina em dose baixa. Depende de você já ter tido ou não um evento nas artérias.

**Quem tem diabetes deve tomar aspirina?**
Se já teve infarto, AVC ou stent, sim. Se nunca teve, não de rotina. No estudo ASCEND, em pessoas com diabetes sem doença cardiovascular, a redução de eventos foi em grande parte anulada pelo aumento de sangramento.

**Posso trocar a aspirina pelo clopidogrel?**
Para quem já teve infarto ou colocou stent, pode. A diretriz europeia de 2024 e a diretriz brasileira de 2025 colocam o clopidogrel como alternativa à aspirina no tratamento de longo prazo. Logo depois do evento, os dois costumam ser usados juntos. A troca é decisão do médico, porque depende do seu histórico e de outros remédios que você usa.

**Tomar aspirina todo dia faz mal ao estômago?**
Pode fazer. No estudo ARRIVE, o sangramento no estômago e no intestino dobrou com a aspirina. Por isso a aspirina só vale a pena quando o benefício para o coração é claro.

## Conversa no consultório

Se você toma aspirina e não sabe se precisa, ou já teve um evento e quer rever o tratamento, vale conversar. Atendo no consultório em Pinheiros, em São Paulo. A decisão é feita junto com você, pesando o seu risco de infarto, o seu risco de sangramento e a sua preferência.

**Dr. Bruno Mioto**, médico cardiologista · CRM 112.007-SP · RQE 89316 (Cardiologia) · RQE 89317 (Clínica Médica)
Publicado em 07/12/2026 · Revisado em 07/12/2026

Este artigo é informativo e não substitui a consulta médica.

**Fontes:** Antithrombotic Trialists' (ATT) Collaboration, Aspirin in the primary and secondary prevention of vascular disease: collaborative meta-analysis of individual participant data from randomised trials, Lancet 2009 (doi:10.1016/S0140-6736(09)60503-1). Gaziano JM et al., Use of aspirin to reduce risk of initial vascular events in patients at moderate risk of cardiovascular disease (ARRIVE), Lancet 2018 (doi:10.1016/S0140-6736(18)31924-X). ASCEND Study Collaborative Group (Bowman L et al.), Effects of aspirin for primary prevention in persons with diabetes mellitus, N Engl J Med 2018 (doi:10.1056/NEJMoa1804988). McNeil JJ et al., Effect of aspirin on cardiovascular events and bleeding in the healthy elderly (ASPREE), N Engl J Med 2018 (doi:10.1056/NEJMoa1805819). US Preventive Services Task Force (Davidson KW et al.), Aspirin use to prevent cardiovascular disease, JAMA 2022 (doi:10.1001/jama.2022.4983). Kumbhani DJ et al., Antiplatelet therapy in ASCVD: 2026 ACC Scientific Statement, J Am Coll Cardiol 2026 (doi:10.1016/j.jacc.2026.05.037). Sundström J et al., Low-dose aspirin discontinuation and risk of cardiovascular events, Circulation 2017 (doi:10.1161/CIRCULATIONAHA.117.028321). Vrints C et al., 2024 ESC Guidelines for the management of chronic coronary syndromes, Eur Heart J 2024 (doi:10.1093/eurheartj/ehae177). Cesar LAM et al., Diretriz de Síndrome Coronariana Crônica, Arq Bras Cardiol 2025 (doi:10.36660/abc.20250619). O estudo ARRIVE foi financiado pela Bayer, fabricante da aspirina.`,
  },
  {
    id: 24,
    title: "Cirurgia de ponte de safena: como é, riscos e recuperação",
    slug: "ponte-de-safena-cirurgia-riscos-recuperacao",
    excerpt: "Como é feita a cirurgia de ponte de safena, quem precisa dela, os riscos reais, como é a recuperação e os cuidados depois, segundo a revisão mais recente.",
    categoryId: 1,
    coverImage: "/ponte-de-safena-cover.webp",
    content: `## O que é a cirurgia de ponte de safena?

A ponte de safena é uma cirurgia que cria um desvio para o sangue passar por cima de uma artéria do coração entupida. O desvio é feito com um pedaço de veia da perna, a safena, ou com uma artéria do próprio tórax, a mamária. É a cirurgia cardíaca mais feita no mundo. O risco de morte na operação fica entre 0,5% e 2% para a maioria dos pacientes ([Gaudino e Sandner, New England Journal of Medicine, 2026](https://doi.org/10.1056/NEJMra2516382)).

O nome técnico é cirurgia de revascularização do miocárdio. "Ponte de safena" virou o nome popular, mas quase toda cirurgia usa também a artéria mamária. Ela é ligada à artéria mais importante do coração, a descendente anterior. As outras pontes costumam ser feitas com a safena.

## Quem precisa da cirurgia?

A cirurgia é indicada quando as lesões nas coronárias são extensas ou estão em pontos de maior risco. A decisão se baseia sobretudo no que o cateterismo mostra.

A [Diretriz Brasileira de Síndrome Coronariana Crônica de 2025](https://doi.org/10.36660/abc.20250619), da Sociedade Brasileira de Cardiologia, recomenda a cirurgia para reduzir infarto e aumentar a sobrevida em três situações:

1. Lesão importante no tronco da coronária esquerda, o primeiro trecho da artéria que irriga a maior parte do coração.
2. Doença em vários vasos com a força do coração reduzida.
3. Lesões complexas em vários vasos que atingem o início da descendente anterior, mesmo com a força do coração preservada.

A mesma diretriz diz que o benefício é maior em quem tem diabetes. Nem toda doença coronária precisa de cirurgia: em muitos casos o tratamento com remédios, ou um stent, resolve. Essa decisão está explicada no artigo sobre [stent ou tratamento clínico na doença coronária crônica](/blog/stent-ou-tratamento-clinico-doenca-coronaria-cronica).

## Como é feita a operação?

A técnica padrão segue alguns passos, sempre com anestesia geral:

1. O cirurgião abre o esterno, o osso no meio do peito.
2. A veia safena é retirada da perna, por um corte aberto ou por endoscopia. A endoscopia é preferida em quem tem mais risco de problema na ferida.
3. O coração é parado e uma máquina, a circulação extracorpórea, faz o trabalho do coração e do pulmão durante a operação.
4. A mamária é ligada à descendente anterior, e as safenas, às outras artérias entupidas.
5. O coração volta a bater e o esterno é fechado com fios de aço.

![Ilustração do coração com a artéria mamária ligada à descendente anterior e duas pontes de safena saindo da aorta até a circunflexa e a coronária direita](/ponte-de-safena-mamaria-coracao.webp)

*Esquema da cirurgia mais comum: a artéria mamária ligada à descendente anterior e duas pontes de safena saindo da aorta até a circunflexa e a coronária direita, cada uma passando por cima de um bloqueio. Ilustração própria, baseada na descrição de Gaudino e Sandner, New England Journal of Medicine, 2026.*

Existem variações, como operar sem a máquina, usar as duas mamárias ou fazer cortes menores. Segundo a revisão do New England Journal of Medicine, nenhuma delas mostrou ganho claro e consistente nos estudos, e a técnica padrão continua sendo a mais usada.

## Quais são os riscos da ponte de safena?

O risco depende sobretudo de quem é operado: idade, força do coração, rins, diabetes e outras doenças. A mortalidade da operação ficou estável nas últimas décadas, mesmo com pacientes mais velhos do que antes. Entre os 55 e os 80 anos, ela cerca de triplica.

As complicações mais conhecidas, com os números da revisão:

- **Fibrilação atrial**, uma arritmia, é a mais frequente: acontece em 20% a 30% dos operados e costuma ser passageira. O que ela é está no artigo sobre [fibrilação atrial](/blog/fibrilacao-atrial-o-que-e-riscos-e-tratamento).
- **AVC** (acidente vascular cerebral): de 0,5% a 1,5%.
- **Delirium**, uma confusão mental passageira nos primeiros dias: até 25%, quando é procurado com testes próprios.
- **Lesão nos rins**: de 15% a 50%. A necessidade de diálise permanente é rara. Vai de 0,2% em quem tem rim normal a mais de 5% em quem já tem doença renal grave.
- **Problema na ferida** do peito ou da perna: menos de 5%, mais comum com obesidade, diabetes, insuficiência cardíaca ou doença renal.

Nas mulheres, a mortalidade da operação é cerca de 30% maior, por razões que ainda estão sendo estudadas.

Ao mesmo tempo, a revisão lembra que a maioria dos pacientes tem uma redução importante e duradoura dos sintomas e melhora da qualidade de vida.

## Como é a recuperação?

Nos Estados Unidos, a internação dura em média 7 dias. Até 20% dos operados voltam a ser internados nos primeiros 30 dias, mais por infecção da ferida, líquido em volta do pulmão ou arritmia.

Em casa, a melhora vem aos poucos. A angina costuma melhorar em 3 a 6 meses, e a recuperação física fica evidente em cerca de 1 ano. O lado emocional melhora mais devagar. A depressão atinge até 30% dos operados e, quando é tratada, a recuperação também melhora.

A reabilitação cardíaca, com exercício supervisionado, melhora a capacidade física e a qualidade de vida e diminui as reinternações. Os prazos para dirigir, voltar ao trabalho e retomar esforço são combinados com a equipe, de acordo com a evolução de cada paciente.

## Quanto tempo dura uma ponte de safena?

A safena dura menos que as artérias. Pela revisão, cerca de 15% das safenas deixam de funcionar em 1 ano, 30% em 5 anos e até 50% em 10 anos. A mamária e a artéria radial, do braço, falham menos: cerca de 10% em 1 ano e de 20% a 25% em 5 anos.

Por isso a prevenção depois da cirurgia conta tanto. Ela ajuda a manter as pontes abertas e a frear a doença nas outras artérias.

## Quais cuidados depois da cirurgia?

A cirurgia trata as lesões, mas não cura a aterosclerose, que continua nas artérias. Os cuidados depois dela são para a vida toda:

- **Aspirina** em dose baixa, começando nas primeiras horas depois da cirurgia e mantida por tempo indefinido, como recomenda a diretriz brasileira de 2025. Quem deve tomar aspirina está explicado no artigo sobre [aspirina todo dia](/blog/aspirina-todo-dia-quem-deve-tomar).
- **Estatina** em dose alta, com meta de LDL, o colesterol ruim, bem baixa. A diretriz europeia de cirurgia cardíaca de 2024 fala em LDL abaixo de 55 mg/dL. Como chegar lá está no artigo sobre [estatina e ezetimiba juntas](/blog/estatina-e-ezetimiba-juntas-quando-comecar).
- **Parar de fumar.** O cigarro continua sendo um dos principais motivos de novos eventos.
- **Reabilitação cardíaca** e controle do peso.

No primeiro ano, parte dos pacientes usa um segundo antiagregante junto com a aspirina. Essa escolha é do seu médico.

## Como funciona no consultório

Cuido de pacientes com doença coronária crônica há muitos anos e já acompanhei mais de 1.000 pacientes operados de ponte de safena.

## Quando procurar o médico?

- Dor no peito, falta de ar ou palpitação depois da alta.
- Febre, vermelhidão, secreção ou dor que piora na ferida do peito ou da perna.
- Inchaço que aumenta, ganho rápido de peso ou falta de ar ao deitar.
- Tristeza, desânimo ou ansiedade que não passam nas semanas depois da cirurgia.
- Você recebeu indicação de cirurgia e quer entender as alternativas.

## Perguntas frequentes sobre ponte de safena

**Ponte de safena e ponte de mamária são a mesma coisa?**
São pontes feitas com materiais diferentes. A de safena usa uma veia da perna, e a de mamária usa uma artéria de dentro do tórax. Na maioria das cirurgias, as duas são usadas juntas.

**A cirurgia é feita com o coração parado?**
Na técnica padrão, sim. Uma máquina assume o trabalho do coração e do pulmão enquanto as pontes são feitas. Operar com o coração batendo é possível, mas nos estudos grandes não trouxe benefício claro.

**Depois da ponte de safena, ainda preciso tomar remédio?**
Precisa. A aspirina e a estatina são para a vida toda, e outros remédios dependem de cada caso. São eles que ajudam as pontes a durar e protegem as outras artérias.

**A ponte de safena cura a doença das coronárias?**
Não. Ela cria um caminho novo para o sangue, mas a aterosclerose continua. Por isso o controle do colesterol, da pressão, do diabetes e o fim do cigarro continuam necessários.

## Conversa no consultório

Se você recebeu indicação de ponte de safena, já foi operado ou quer uma segunda opinião sobre o tratamento, vale conversar. Atendo no consultório em Pinheiros, em São Paulo, e a decisão é feita junto com você, pesando a sua história, os seus exames e a sua preferência.

**Dr. Bruno Mioto**, médico cardiologista · CRM 112.007-SP · RQE 89316 (Cardiologia) · RQE 89317 (Clínica Médica)
Publicado em 13/12/2026 · Revisado em 13/12/2026

Este artigo é informativo e não substitui a consulta médica.

**Fontes:** Gaudino M, Sandner S, Coronary-artery bypass grafting, N Engl J Med 2026;395:2344-57 (doi:10.1056/NEJMra2516382). Cesar LAM et al., Diretriz de Síndrome Coronariana Crônica, Arq Bras Cardiol 2025 (doi:10.36660/abc.20250619). As recomendações europeias citadas são as da diretriz da European Association for Cardio-Thoracic Surgery de 2024, reproduzidas na revisão de Gaudino e Sandner. Os autores da revisão são cirurgiões e participaram de vários dos estudos que ela cita.`,
  },
  {
    id: 25,
    title: "LDL de 100, 130 ou 160 é normal? Como ler o seu exame",
    slug: "ldl-100-130-160-e-normal",
    excerpt: "O mesmo LDL pode estar bom para uma pessoa e alto para outra. Veja o que significa cada faixa, de 100 a 190, e como saber qual é o valor certo para você.",
    categoryId: 5,
    coverImage: "/ldl-exame-cover.webp",
    content: `Um LDL de 100 pode ser normal, 130 já é elevado e 160 é alto para qualquer pessoa. O LDL é o colesterol ruim, o que se acumula na parede das artérias. O valor ideal depende do seu risco de infarto e AVC. Para quem tem risco baixo, a meta é ficar abaixo de 115 mg/dL. Para quem já teve um infarto, abaixo de 50. As metas são da [Diretriz Brasileira de Dislipidemias de 2025](https://doi.org/10.36660/abc.20250640), da Sociedade Brasileira de Cardiologia.

## Tabela do LDL: o que significa cada valor?

Encontre o seu número na primeira coluna.

| LDL (mg/dL) | O que significa |
|---|---|
| Abaixo de 50 | Dentro da meta para quase todos, até no risco muito alto |
| 50 a 69 | Dentro da meta até o risco alto |
| 70 a 99 | Dentro da meta até o risco intermediário |
| 100 a 114 | Dentro da meta só para quem tem risco baixo |
| 115 a 159 | Acima da meta de todos os grupos |
| 160 a 189 | Alto. Já coloca a pessoa no risco intermediário, no mínimo |
| 190 ou mais | Muito alto. Já coloca a pessoa no risco alto e pode ter causa genética |

Existe ainda um grupo de risco extremo, com meta abaixo de 40. São pessoas que já tiveram mais de um evento grave, como dois infartos, ou um evento somado a outras condições de alto risco.

## Por que o valor de referência do laboratório não basta?

O laudo costuma trazer uma faixa geral, e o LDL ideal muda de pessoa para pessoa. Um LDL de 90 está ótimo para um adulto jovem e saudável. Para quem já teve um infarto, o mesmo 90 está longe da meta.

A própria diretriz brasileira pede que o laboratório informe no laudo a meta de cada categoria de risco. Se o seu exame só mostra um número de referência, falta saber em que categoria você está.

## Como saber qual é o meu risco?

Em pessoas de 30 a 79 anos sem doença cardiovascular, o médico usa uma calculadora chamada PREVENT. Ela estima a chance de um problema cardiovascular em 10 anos. Menos de 5% é risco baixo, de 5% a 20% é intermediário, e 20% ou mais é alto.

Algumas situações já aumentam o risco sem depender da conta:

- Infarto, AVC ou obstrução importante em alguma artéria
- Diabetes, na maioria dos casos
- [Escore de cálcio](/blog/escore-de-calcio-o-que-e-valores-e-o-que-fazer-com-o-resultado) acima de 100
- [Lp(a)](/blog/lpa-lipoproteina-a-o-que-e-valor-normal-e-risco-cardiovascular) muito elevada, um tipo de colesterol herdado da família

## LDL de 130 é alto? Precisa de remédio?

No consultório, quando alguém chega com um LDL de 130, eu digo que já é um valor elevado, qualquer que seja o risco. É hora de procurar o que dá para melhorar. Em alguns casos, já vale discutir remédio.

Com risco baixo, o primeiro passo é intensificar os hábitos: [alimentação](/blog/alimentacao-saudavel-para-o-coracao-o-que-a-ciencia-recomenda), exercício, peso e o fim do cigarro. Em geral, espero seis meses para reavaliar.

Se o LDL continuar alto apesar disso, a diretriz brasileira orienta considerar o remédio nestes casos:

- **Risco baixo:** LDL que se mantém em 145 ou mais
- **Risco intermediário:** LDL que se mantém em 130 ou mais
- **Risco alto ou acima:** o remédio entra junto com os hábitos, sem essa espera

O tratamento mais usado é a estatina, sozinha ou [junto com a ezetimiba](/blog/estatina-e-ezetimiba-juntas-quando-comecar).

## LDL de 190 ou mais: o que pode ser?

Um LDL nesse nível pode ser hipercolesterolemia familiar, uma condição genética em que o fígado retira pouco LDL do sangue desde o nascimento. A diretriz brasileira estima que ela afete 1 em cada 250 a 300 pessoas.

Quem tem LDL de 190 ou mais precisa de avaliação médica mesmo sem sentir nada e com hábitos bons. A diretriz recomenda começar o tratamento com estatina e ezetimiba. Pais, irmãos e filhos também devem medir o colesterol.

## Colesterol total de 200, 220 ou 240 é alto?

O valor de referência do colesterol total é menos de 190 mg/dL. Esse número soma o LDL, o HDL e outras partículas, e por isso decide pouco quando está sozinho. Duas pessoas com colesterol total de 220 podem ter LDL bem diferentes.

Olhe primeiro o LDL. Depois, o colesterol não-HDL, que é o total menos o HDL e aparece na maioria dos laudos. A meta do não-HDL fica 30 pontos acima da meta do LDL.

## Por que vale a pena baixar o LDL?

Porque o risco cai junto. Uma análise de 26 estudos, com cerca de 170 mil pessoas, mostrou que cada redução de 39 mg/dL no LDL diminui em 22% os infartos, os AVCs e as cirurgias ou stents ([Cholesterol Treatment Trialists, Lancet, 2010](https://doi.org/10.1016/S0140-6736%2810%2961350-5)).

O tempo também conta. O dano nas artérias se acumula ao longo da vida, e por isso não vale esperar anos com o LDL acima da meta.

## Quando procurar o médico?

Marque uma consulta nestes casos:

- LDL de 130 ou mais
- LDL de 100 ou mais, se você tem diabetes, pressão alta, fuma ou tem infarto precoce na família
- LDL de 50 ou mais, se você já teve infarto ou AVC ou já colocou stent
- LDL de 190 ou mais em você ou em um parente próximo

O colesterol alto não dá sintomas. Dor ou aperto no peito e falta de ar precisam de avaliação com qualquer valor de LDL.

## Perguntas frequentes

**Preciso de jejum para medir o LDL?**
Na maioria das vezes, não. A alimentação altera os triglicerídeos. Se eles vierem acima de 440 mg/dL sem jejum, a diretriz orienta repetir o exame com 12 horas de jejum.

**LDL muito baixo faz mal?**
Até agora, não há evidência consistente de que faça, segundo a diretriz brasileira. Na análise dos 26 estudos, o tratamento não aumentou os casos de câncer nem as mortes por outras causas.

**Qual é o LDL ideal?**
Para quem tem risco baixo, abaixo de 115 mg/dL. O valor desce conforme o risco sobe: 100, 70, 50 e 40.

**Quem é magro pode ter LDL alto?**
Pode. O LDL depende muito da genética e do fígado, e não só do peso e da alimentação.

## Conversa no consultório

Se você está com o exame na mão e não sabe qual é a sua meta, vale conversar. Atendo no consultório em Pinheiros, em São Paulo, e a meta é definida com você, pela sua história, pelos seus exames e pelo seu risco. Para entender a diferença entre LDL, HDL e triglicerídeos, leia o artigo sobre [colesterol alto](/blog/colesterol-alto-entenda-os-numeros-e-as-metas-que-realmente-importam).

**Dr. Bruno Mioto**, médico cardiologista · CRM 112.007-SP · RQE 89316 (Cardiologia) · RQE 89317 (Clínica Médica)
Publicado em 31/12/2026 · Revisado em 31/12/2026

Este artigo é informativo e não substitui a consulta médica.

**Fontes:** Rached FH et al., Diretriz Brasileira de Dislipidemias e Prevenção da Aterosclerose 2025, Arq Bras Cardiol 2025 (doi:10.36660/abc.20250640). Cholesterol Treatment Trialists' Collaboration, Lancet 2010;376:1670-81 (doi:10.1016/S0140-6736(10)61350-5).`,
  },
  {
    id: 26,
    title: "Angiotomografia de coronárias: quando fazer o exame",
    slug: "angiotomografia-de-coronarias-quando-fazer",
    excerpt: "A angiotomografia de coronárias mostra placas e estreitamentos nas artérias do coração. Veja quando ela é indicada, quando não ajuda e como é o preparo.",
    categoryId: 1,
    coverImage: "/angiotomografia-coronarias-cover.webp",
    content: `A angiotomografia de coronárias é indicada principalmente para quem tem dor no peito ou outro sintoma suspeito e chance baixa ou intermediária de ter uma artéria do coração obstruída. Para quem não sente nada e tem risco baixo ou intermediário, ela não é recomendada como exame de rotina. É o que diz a [diretriz brasileira de tomografia cardiovascular de 2024](https://doi.org/10.36660/abc.20240608), da Sociedade Brasileira de Cardiologia e do Colégio Brasileiro de Radiologia.

## O que a angiotomografia de coronárias mostra?

É uma tomografia do coração feita com contraste na veia. Ela mostra o interior e a parede das coronárias, as artérias que levam sangue ao músculo do coração. Com isso, encontra estreitamentos e placas de gordura, inclusive as que ainda não têm cálcio.

O exame é muito bom para afastar uma obstrução. Segundo a diretriz, ele encontra cerca de 95 em cada 100 pessoas que têm uma artéria obstruída. Para confirmar, é menos preciso: em cerca de 20 de cada 100 pessoas sem obstrução, a imagem sugere um problema que não existe.

## Quando fazer a angiotomografia?

No consultório, na maioria das vezes eu peço esse exame para pacientes com sintomas e chance baixa ou intermediária de obstrução. O médico estima essa chance pelo tipo de sintoma, pela idade e pelo sexo.

| Situação | O que diz a diretriz brasileira |
|---|---|
| Sintoma suspeito, com chance baixa ou intermediária de obstrução | Recomendada, inclusive como primeiro exame |
| Teste de esforço ou cintilografia com resultado duvidoso, ou que não combina com os sintomas | Recomendada |
| Cateterismo indicado, com chance intermediária de obstrução | Alternativa ao cateterismo |
| Ponte de safena e sintomas novos | Recomendada para avaliar as pontes |
| Stent e sintomas novos | Pode ser feita, sobretudo em stent de 3 mm ou mais |
| Sem sintomas, com risco alto | Só em casos selecionados |
| Sem sintomas, com risco baixo ou intermediário | Não recomendada como rotina |
| Sintomas e chance alta de obstrução | Não recomendada. A investigação segue por outro caminho |

## Não sinto nada. Vale a pena fazer?

Na maioria das vezes, não. Quando alguém sem sintomas chega ao consultório pedindo a angiotomografia, eu explico para que ela serve e mostro que há outras formas de avaliar o risco.

Uma delas é o [escore de cálcio](/blog/escore-de-calcio-o-que-e-valores-e-o-que-fazer-com-o-resultado), uma tomografia mais simples, sem contraste. Ele ajuda quando a avaliação clínica deixa dúvida sobre o risco e sobre o tratamento.

## Escore de cálcio, angiotomografia ou cateterismo?

São exames diferentes, para perguntas diferentes.

| Exame | Para que serve | Como é feito |
|---|---|---|
| Escore de cálcio | Estimar o risco de quem não tem sintomas | Tomografia sem contraste |
| Angiotomografia | Procurar placa e obstrução em quem tem sintomas | Tomografia com contraste na veia |
| Cateterismo | Ver a obstrução em detalhe e, se for o caso, tratar com stent | Cateter por uma artéria do punho ou da virilha |

## Angiotomografia ou teste ergométrico?

Os dois caminhos são válidos. O estudo PROMISE comparou a angiotomografia com testes como o ergométrico e a cintilografia em 10.003 pessoas com sintomas. Depois de cerca de dois anos, a taxa de morte, infarto e outras complicações foi parecida: 3,3% e 3,0% ([Douglas e colaboradores, New England Journal of Medicine, 2015](https://doi.org/10.1056/NEJMoa1415516)).

A angiotomografia mostra a artéria. O teste ergométrico mostra como o coração responde ao esforço. A escolha depende dos sintomas, da idade, de outras doenças e da estrutura disponível.

## A angiotomografia pode evitar um cateterismo?

Pode, em parte dos casos. O estudo DISCHARGE acompanhou 3.561 pessoas com dor no peito estável e cateterismo já indicado. Metade começou pela tomografia, e só 22% desse grupo precisaram do cateterismo depois, segundo a diretriz brasileira.

Os eventos cardiovasculares foram semelhantes nos dois grupos. As complicações graves do procedimento foram menos frequentes em quem começou pela tomografia: 0,5% contra 1,9% ([DISCHARGE, New England Journal of Medicine, 2022](https://doi.org/10.1056/NEJMoa2200963)).

## O exame deu placa. Preciso de stent?

Ter placa não é o mesmo que precisar de stent. A diretriz diz que um estreitamento visto só na tomografia não basta para indicar stent ou cirurgia. A decisão depende também dos sintomas, da falta de sangue no músculo e da resposta aos remédios. Expliquei essa escolha no artigo sobre [stent ou tratamento com remédios](/blog/stent-ou-tratamento-clinico-doenca-coronaria-cronica).

A placa que não obstrui também precisa de cuidado. O estudo SCOT-HEART acompanhou por 10 anos 4.146 pessoas com dor no peito estável. Infarto ou morte por doença coronária ocorreu em 6,6% do grupo que fez a angiotomografia e em 8,2% do outro grupo. A mortalidade geral foi parecida, e o grupo do exame recebeu mais tratamento preventivo ([Williams e colaboradores, The Lancet, 2025](https://doi.org/10.1016/S0140-6736%2824%2902679-5)).

Quando aparece uma placa, é hora de rever a pressão, o cigarro, o açúcar no sangue e a [meta de LDL](/blog/ldl-100-130-160-e-normal).

## Como é o preparo e quais são os riscos?

A clínica que faz o exame passa as orientações, inclusive sobre jejum. O que costuma acontecer:

- **Remédio para o coração bater mais devagar.** A imagem fica melhor abaixo de 60 batimentos por minuto
- **Nitrato embaixo da língua.** Ele dilata as artérias durante o exame
- **Prender a respiração** por menos de 15 segundos

A [sociedade internacional de tomografia cardiovascular](https://doi.org/10.1016/j.jcct.2016.10.002) orienta a equipe a perguntar sobre alergias, doenças e remédios. Avise antes do dia marcado se você:

- Já teve reação a contraste
- Tem doença nos rins ou usa metformina
- Está grávida ou pode estar
- Usou sildenafila, tadalafila ou remédio parecido, que não pode ser combinado com o nitrato
- Tem asma ou arritmia

Não suspenda a metformina por conta própria. A orientação depende da função dos rins, segundo o [consenso americano de radiologia e nefrologia](https://doi.org/10.1016/j.xkme.2020.01.001).

O exame usa radiação. A dose média vai de menos de 3 a cerca de 9 milisieverts, conforme o aparelho e a técnica. Coração acelerado, arritmia e muito cálcio nas artérias podem atrapalhar a imagem.

## Quando procurar o médico?

Marque uma consulta se você tem:

- Dor, aperto ou queimação no peito ao fazer esforço, que passa com o repouso
- Falta de ar ou cansaço novo em atividades que antes eram fáceis
- Um exame do coração com resultado duvidoso
- Stent ou ponte de safena e voltou a ter sintomas

Dor no peito forte, em repouso ou com suor frio e falta de ar é emergência. Ligue para o SAMU, no 192. Veja [como reconhecer um infarto](/blog/infarto-do-miocardio-sintomas-prevencao-e-o-que-fazer-em-emergencia).

## Perguntas frequentes

**Angiotomografia de coronárias é o mesmo que cateterismo?**
Não. A angiotomografia usa contraste na veia e só faz imagens. No cateterismo, um cateter chega até as artérias do coração e permite colocar um stent.

**Quem tem stent pode fazer angiotomografia?**
Pode. O metal atrapalha a imagem, principalmente em stent pequeno. Por isso, muitas vezes o primeiro exame é outro, como a cintilografia.

**Quem tem alergia a contraste pode fazer?**
Depende da reação. Quem já teve uma reação grave em geral não deve fazer. Nos outros casos, a equipe avalia o risco e o preparo.

**Se o exame vier normal, posso ficar tranquilo?**
É um bom sinal. Quem não tem placa nas coronárias tem menos infartos nos anos seguintes. Pressão, colesterol, peso e cigarro continuam pedindo cuidado.

## Conversa no consultório

Se você tem um pedido de angiotomografia na mão, ou um resultado que não entendeu, vale conversar. Atendo no consultório em Pinheiros, em São Paulo, e a escolha do exame parte dos seus sintomas, da sua história e do seu risco.

**Dr. Bruno Mioto**, médico cardiologista · CRM 112.007-SP · RQE 89316 (Cardiologia) · RQE 89317 (Clínica Médica)
Publicado em 31/12/2026 · Revisado em 31/12/2026

Este artigo é informativo e não substitui a consulta médica.

**Fontes:** Magalhães TA et al., Diretriz de Tomografia Computadorizada e Ressonância Magnética Cardiovascular da SBC e do CBR, Arq Bras Cardiol 2024 (doi:10.36660/abc.20240608). Douglas PS et al., N Engl J Med 2015 (doi:10.1056/NEJMoa1415516). DISCHARGE Trial Group, N Engl J Med 2022 (doi:10.1056/NEJMoa2200963). Williams MC et al., Lancet 2025;405:329-37 (doi:10.1016/S0140-6736(24)02679-5). Abbara S et al., diretriz da SCCT para a realização da angiotomografia, J Cardiovasc Comput Tomogr 2016;10:435-49 (doi:10.1016/j.jcct.2016.10.002). Davenport MS et al., contraste e função dos rins, Kidney Med 2020 (doi:10.1016/j.xkme.2020.01.001).`,
  },
];

export async function seedDatabase() {
  const dbUrl = process.env.DATABASE_URL;
  if (!dbUrl) {
    console.log("[Seed] DATABASE_URL not set, skipping seed.");
    return;
  }

  let conn: mysql.Connection | null = null;
  try {
    conn = await mysql.createConnection(dbUrl);

    console.log("[Seed] Seeding blog categories and posts...");

    // Insert categories
    for (const cat of CATEGORIES) {
      await conn.execute(
        "INSERT INTO blog_categories (id, name, slug, createdAt) VALUES (?, ?, ?, NOW()) ON DUPLICATE KEY UPDATE name=VALUES(name)",
        [cat.id, cat.name, cat.slug]
      );
    }

    // Insert posts
    const now = new Date();
    for (const post of POSTS) {
      await conn.execute(
        `INSERT INTO blog_posts (id, title, slug, excerpt, content, coverImage, categoryId, published, publishedAt, createdAt, updatedAt)
         VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?)
         ON DUPLICATE KEY UPDATE title=VALUES(title), slug=VALUES(slug), excerpt=VALUES(excerpt), content=VALUES(content), coverImage=VALUES(coverImage), categoryId=VALUES(categoryId)`,
        [post.id, post.title, post.slug, post.excerpt, post.content, post.coverImage, post.categoryId, now, now, now]
      );
    }

    console.log(`[Seed] Done! Inserted ${CATEGORIES.length} categories and ${POSTS.length} posts.`);
  } catch (err) {
    console.error("[Seed] Error seeding database:", err);
  } finally {
    if (conn) await conn.end();
  }
}
