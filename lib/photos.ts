// Fotos do site, organizadas por grupo. Os arquivos ficam em public/fotos/<grupo>/.
// Para incluir uma foto: converta para .webp (até 1280 px no lado maior, sem EXIF),
// salve na pasta do grupo e acrescente uma linha aqui com a medida real do arquivo.

export type Photo = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type PhotoGroup = {
  id: string;
  title: string;
  intro: string;
  photos: Photo[];
};

const p = (src: string, caption: string, alt: string, width = 960, height = 1280): Photo => ({
  src: `/fotos/${src}.webp`,
  caption,
  alt,
  width,
  height,
});

export const PORTRAIT = p("perfil/misael", "Misael Cruz", "Misael Cruz de terno, com o mar ao fundo");

export const PHOTO_GROUPS: PhotoGroup[] = [
  {
    id: "sebratel",
    title: "Sebratel",
    intro: "O dia a dia com o time de Desenvolvimento e Inteligência.",
    photos: [
      p("sebratel/time-trabalhando", "Mão na massa com o time", "Misael numa selfie com o time em volta da mesa, com notebooks abertos", 1280, 960),
      p("sebratel/time-reuniao", "Alinhamento do time", "Time reunido em volta da mesa de reunião, com uma apresentação na tela"),
      p("sebratel/time-evento", "Com o time num evento de inovação", "Misael e cinco colegas posando com crachás num evento"),
      p("sebratel/boas-vindas-nova-sede", "Boas-vindas na nova sede", "Mesa com balão escrito Misael, carta de boas-vindas e caderno da Sebratel"),
      p("sebratel/na-sebratel", "Na Sebratel", "Misael de braços cruzados em frente ao logo da Sebratel"),
    ],
  },
  {
    id: "john-deere",
    title: "John Deere",
    intro: "Indústria 4.0 na fábrica: BI industrial, OEE e Digital Twin.",
    photos: [
      p("john-deere/feira-de-melhorias", "Com o time na 1ª Feira de Melhorias", "Misael numa selfie com cerca de dez colegas na entrada da 1ª Feira de Melhorias", 1280, 960),
      p("john-deere/oee-ignition", "Painel de OEE no Ignition, na Feira de Melhorias", "Misael com dois colegas no estande do Ignition, com o painel de OEE na tela", 1280, 960),
      p("john-deere/cabine-trator", "Na cabine de um trator John Deere", "Misael sentado na cabine de um trator, de jaqueta da John Deere"),
      p("john-deere/time-patio", "Com o time no pátio de tratores", "Misael numa selfie com quatro colegas de boné da John Deere em frente aos tratores", 1280, 960),
      p("john-deere/time-reuniao", "Mão na massa com o time", "Misael numa selfie com três colegas trabalhando nos notebooks numa sala de reunião", 1280, 960),
      p("john-deere/trator-campo", "Trator no campo", "Trator verde da John Deere no gramado, com céu azul"),
    ],
  },
  {
    id: "esportes",
    title: "Esportes",
    intro: "O que me tira da frente da tela.",
    photos: [
      p("pessoal/jiu-jitsu-faixa", "Troca de faixa no jiu-jitsu", "Misael de quimono recebendo uma faixa nova do professor", 768, 1280),
      p("pessoal/corrida-de-aventura", "Vila Rica Adventure Race", "Misael molhado, saindo da água durante uma corrida de aventura", 853, 1280),
      p("pessoal/corrida-de-rua", "Medalha de corrida de rua", "Misael com número de peito mostrando a medalha depois da corrida", 1052, 1280),
    ],
  },
  {
    id: "eventos",
    title: "Eventos e conquistas",
    intro: "Onde vou para aprender e trocar ideia com quem faz.",
    photos: [
      p("pessoal/secops-summit-2025", "SecOps Summit 2025", "Misael de braços cruzados na entrada do SecOps Summit 2025"),
      p("pessoal/semana-caldeira-2025", "Semana Caldeira 2025", "Misael em frente ao painel de boas-vindas da Semana Caldeira 2025"),
      p("pessoal/google-cloud", "Google Cloud", "Misael em pé ao lado de um grande logo do Google Cloud"),
      p("pessoal/google-cloud-evento", "Evento do Google Cloud", "Misael em frente ao painel de um evento do Google Cloud"),
      p("pessoal/evento-tecnologia", "Em evento de tecnologia", "Misael sorrindo, de crachá, num evento de tecnologia"),
    ],
  },
];

// Recorte da home, pelo nome do arquivo (sem a extensão).
const ALL = PHOTO_GROUPS.flatMap((g) => g.photos);
const pick = (...names: string[]) =>
  names.map((n) => {
    const ph = ALL.find((x) => x.src === `/fotos/${n}.webp`);
    if (!ph) throw new Error(`Foto não catalogada: ${n}`);
    return ph;
  });

export const HOME_TEAM = pick("sebratel/time-trabalhando", "sebratel/time-evento");
export const HOME_DEERE = pick("john-deere/oee-ignition", "john-deere/cabine-trator");
export const HOME_LIFE = pick(
  "pessoal/jiu-jitsu-faixa",
  "pessoal/corrida-de-aventura",
  "pessoal/secops-summit-2025",
  "pessoal/corrida-de-rua",
);
