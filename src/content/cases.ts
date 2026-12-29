import { LINKS, type Lang } from './portfolio';

type Table = { head: string[]; rows: string[][]; pick: number; note: string };
type Section = { t: string; p?: string[]; table?: Table; l?: string[]; after?: string[] };
type Stat = { v: string; label: string };
type CaseLink = { href: string; label: Record<Lang, string> };

export type CaseCopy = {
  tag: string; title: string; summary: string; meta: string[]; stats: Stat[]; sections: Section[];
};

export type CaseEntry = {
  slug: string; name: string; icon: string; plate?: boolean; description: string; links: CaseLink[]; copy: Record<Lang, CaseCopy>;
};

const MODEL_ROWS = [
  ['gemini-3.5-flash-lite', '55-66', '100', '-', '-'],
  ['gemini-3.1-flash-lite · low', '86.8', '100', '4.14', '2.6 s'],
  ['gemini-3.1-flash-lite · minimal', '96.5', '100', '3.57', '1.7 s'],
  ['gemini-3.8-flash · low', '86.2', '100', '11.92', '8.9 s'],
  ['gemini-2.5-flash', '91.1', '37.8', '4.60', '1.5 s'],
];

const OBRA: CaseEntry = {
  slug: 'obra-nova',
  name: 'Obra Nova',
  icon: '/assets/obranova-logo.png',
  plate: true,
  description: 'How the model behind the Obra Nova WhatsApp assistant was chosen by evals, gated on every release, traced in production and measured per turn.',
  links: [{ href: LINKS.obra, label: { en: 'obranova.com.br', pt: 'obranova.com.br' } }],
  copy: {
    en: {
      tag: 'AI · WhatsApp assistant',
      title: 'An AI assistant for construction sites, chosen by evals',
      summary: 'A WhatsApp assistant that writes the construction daily report from text and voice notes. I picked its model with evals, gate every release on them and measured what users actually wait for.',
      meta: ['Built and run solo · Jan 2025 to now', 'Next.js · Postgres · Gemini · Langfuse'],
      stats: [
        { v: '6.4 s', label: 'p95 reply, per turn' },
        { v: '55 → 99.7', label: 'diary extraction score' },
        { v: '3.3 s', label: 'median reply, per turn' },
        { v: '< 1¢', label: 'US per reply, traced' },
      ],
      sections: [
        { t: 'Choosing the model', table: {
          head: ['Configuration', 'Diary', 'Tool choice', 'US$ / 1k turns', 'p95'],
          rows: MODEL_ROWS,
          pick: 2,
          note: 'October 2026, same suites. Cost at list price.',
        }, after: [
          '31 dictated reports and 17 first messages, each run three times. 3.1-flash-lite won on score, cost and latency, and two fixes found in its raw failures took extraction to 99.7. Any release that touches the prompt or the tools fails if a score drops more than 5 points.',
        ] },
        { t: 'The lesson', p: [
          'My first p95 was 82 s. I had paired each message with the next reply, but people send bursts and the bot answers once. Per turn it is 6.4 s. Before quoting a number, check what it counts.',
        ] },
      ],
    },
    pt: {
      tag: 'IA · Assistente no WhatsApp',
      title: 'Um assistente com IA para o canteiro, escolhido por evals',
      summary: 'Um assistente no WhatsApp que monta o diário de obra a partir de texto e áudio. Escolhi o modelo com evals, travo todo release nelas e medi o tempo que o usuário realmente espera.',
      meta: ['Feito e operado sozinho · jan 2025 até hoje', 'Next.js · Postgres · Gemini · Langfuse'],
      stats: [
        { v: '6,4 s', label: 'resposta no p95, por turno' },
        { v: '55 → 99,7', label: 'nota da extração do diário' },
        { v: '3,3 s', label: 'resposta mediana, por turno' },
        { v: '< R$ 0,05', label: 'por resposta, medido' },
      ],
      sections: [
        { t: 'Escolhendo o modelo', table: {
          head: ['Configuração', 'Diário', 'Escolha de tool', 'US$ / mil turnos', 'p95'],
          rows: MODEL_ROWS,
          pick: 2,
          note: 'Outubro de 2026, mesmas suítes. Custo a preço de tabela.',
        }, after: [
          '31 diários ditados e 17 primeiras mensagens, cada caso três vezes. O 3.1-flash-lite ganhou em nota, custo e latência, e duas correções achadas nas falhas cruas dele levaram a extração a 99,7. Release que mexe no prompt ou nas tools falha se uma nota cair mais de 5 pontos.',
        ] },
        { t: 'A lição', p: [
          'Meu primeiro p95 foi de 82 s. Eu tinha pareado cada mensagem com a próxima resposta, mas as pessoas mandam rajadas e o bot responde uma vez. Por turno, são 6,4 s. Antes de citar um número, confira o que ele conta.',
        ] },
      ],
    },
  },
};

const FUNNEL: CaseEntry = {
  slug: 'task-funnel',
  name: 'task-funnel',
  icon: '/assets/task-funnel-icon.svg',
  description: 'An open source Claude Code plugin that turns one task into a reviewed draft pull request and never merges on its own. Measured against plain Claude: all seven steps in 9 of 9 runs, for 2.6 times the price.',
  links: [{ href: LINKS.kit, label: { en: 'See it on GitHub', pt: 'Ver no GitHub' } }],
  copy: {
    en: {
      tag: 'Open source · AI dev tools',
      title: 'One task in, a reviewed draft pull request out, and what that costs',
      summary: 'A Claude Code plugin I maintain: a task goes in, a reviewed draft pull request comes out, and nothing merges without a person. Measured against Claude Code alone on the same tasks, including where it loses.',
      meta: ['Open source, MIT · Aug 2026 to now', 'Claude Code · Bash · Python'],
      stats: [
        { v: '9 of 9', label: 'runs with all seven steps of the process, 0 of 9 for Claude alone' },
        { v: '36 of 41', label: 'known bugs found by one reader, in 26 real commits' },
        { v: 'US$ 1.29', label: 'a task with the plugin, 0.50 for Claude alone' },
        { v: '14%', label: 'of five weeks of spend lost to a prompt-only cap' },
      ],
      sections: [
        { t: 'Measured', p: [
          'Three tasks, three runs each, the same model and the same starting commit. Claude alone did four of the seven steps in every run: it left out the review, the draft and the board, which nothing in that repository asked for. With the plugin, seven of seven in all nine runs. Neither failed any of the 183 hidden checks.',
          'The review went from five specialised readers to one reader with the spec. On 41 known bugs in 26 real commits it went from 19 found to 36, for half the money, part of it from a newer model.',
        ] },
        { t: 'Where it loses', p: [
          'On small tasks, a heading and five bullets in the repository guide did the same seven steps for US$ 0.77 a task. It does not write safer code either: on 38 tasks of the SusVibes security benchmark an earlier version got 24 safe solutions and Claude alone got 26. What it adds is hooks that refuse instead of advise, and one process for every repository.',
        ] },
        { t: 'The lesson', p: [
          'The cap on review rounds used to be a sentence in the prompt. Two pull requests ran 21 and 25 rounds under a written cap of 2, 14% of five weeks of spend. Now the count lives in code and a round past the cap exits with an error. A limit the model is only told to follow is not a limit.',
        ] },
      ],
    },
    pt: {
      tag: 'Open source · Dev tools com IA',
      title: 'Uma tarefa entra, um pull request revisado sai em rascunho, e quanto isso custa',
      summary: 'Um plugin para o Claude Code que eu mantenho: entra uma tarefa, sai um pull request em rascunho revisado, e nada é mesclado sem uma pessoa. Medido contra o Claude Code sozinho nas mesmas tarefas, inclusive onde ele perde.',
      meta: ['Open source, MIT · ago 2026 até hoje', 'Claude Code · Bash · Python'],
      stats: [
        { v: '9 de 9', label: 'rodadas com as sete etapas do processo, 0 de 9 com o Claude sozinho' },
        { v: '36 de 41', label: 'bugs conhecidos achados por um leitor, em 26 commits reais' },
        { v: 'US$ 1,29', label: 'por tarefa com o plugin, 0,50 com o Claude sozinho' },
        { v: '14%', label: 'de cinco semanas de gasto num limite só no prompt' },
      ],
      sections: [
        { t: 'Medido', p: [
          'Três tarefas, três rodadas cada, o mesmo modelo e o mesmo commit inicial. O Claude sozinho fez quatro das sete etapas em todas as rodadas: deixou de fora a revisão, o rascunho e o board, que nada naquele repositório pedia. Com o plugin, sete de sete nas nove rodadas. Nenhum dos dois falhou em qualquer um dos 183 testes ocultos.',
          'A revisão passou de cinco leitores especializados para um leitor com a spec. Em 41 bugs conhecidos de 26 commits reais, foi de 19 achados para 36, pela metade do dinheiro, parte disso por causa de um modelo mais novo.',
        ] },
        { t: 'Onde ele perde', p: [
          'Em tarefas pequenas, um título e cinco tópicos no guia do repositório fizeram as mesmas sete etapas por US$ 0,77 por tarefa. Ele também não escreve código mais seguro: em 38 tarefas do benchmark de segurança SusVibes, uma versão anterior entregou 24 soluções seguras e o Claude sozinho, 26. O que ele acrescenta são hooks que recusam em vez de aconselhar e um processo só para todos os repositórios.',
        ] },
        { t: 'A lição', p: [
          'O limite de rodadas de revisão era uma frase no prompt. Dois pull requests rodaram 21 e 25 rodadas com limite escrito de 2, 14% do gasto de cinco semanas. Agora a contagem mora no código e uma rodada além do limite sai com erro. Limite que o modelo só é instruído a seguir não é limite.',
        ] },
      ],
    },
  },
};

export const CASES: CaseEntry[] = [OBRA, FUNNEL];

export function findCase(slug: string) {
  return CASES.find((entry) => entry.slug === slug);
}

export const CASES_UI: Record<Lang, { home: string; kicker: string; all: string; read: string; indexKicker: string; indexTitle: string; indexIntro: string }> = {
  en: {
    home: 'Home',
    kicker: 'Case study',
    all: 'All case studies',
    read: 'Read the case',
    indexKicker: 'Case studies',
    indexTitle: 'Numbers I measured, and what they taught me',
    indexIntro: 'Two short write-ups. Only what was measured: the number, how it was taken and the lesson.',
  },
  pt: {
    home: 'Início',
    kicker: 'Estudo de caso',
    all: 'Todos os estudos de caso',
    read: 'Ler o caso',
    indexKicker: 'Estudos de caso',
    indexTitle: 'Números que medi, e o que eles me ensinaram',
    indexIntro: 'Dois relatos curtos. Só o que foi medido: o número, como foi tirado e a lição.',
  },
};
