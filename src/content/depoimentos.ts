/**
 * Depoimentos reais de participantes das formações, copiados das avaliações finais das turmas (26/12/2026).
 *
 * Regras (pedido do Diego em 26/12): nunca o nome da pessoa nem o da empresa; a assinatura é só o tipo de turma e o
 * tema. Não entra frase de quem respondeu que prefere não ter a frase divulgada, nem frase que cite colega, empresa
 * ou dado interno. O texto é o que a pessoa escreveu: não reescrever, não juntar duas respostas, não inventar.
 */
interface Depoimento {
  texto: string;
  /** Quem fala, sem identificar: o tipo de turma. */
  quem: string;
  /** O tema da turma. */
  turma: string;
}

export const depoimentos: Depoimento[] = [
  {
    texto:
      "Entender as possibilidades reais de trabalhar com a IA como ferramenta que auxilia e que ajuda na rapidez e eficiência das atividades, reduzindo atividades operacionais e repetitivas.",
    quem: "Participante de turma in company",
    turma: "IA no time de Marketing",
  },
  {
    texto:
      "Aprender como a IA realmente funciona e usar esse conhecimento para utilizar as ferramentas de IA para otimizar minha produtividade e melhorar as entregas.",
    quem: "Participante de turma in company",
    turma: "Letramento em IA",
  },
  {
    texto:
      "Hoje consigo utilizar todos os recursos que a IA pode me proporcionar no trabalho, agora de forma mais completa do que antes.",
    quem: "Participante de turma in company",
    turma: "IA no time de Marketing",
  },
];
