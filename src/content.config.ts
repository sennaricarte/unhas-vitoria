import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Os caminhos de imagem vêm do Pages CMS como texto, ex.: /src/assets/uploads/foto.jpg
// (resolvidos para imagem otimizada em src/lib/images.ts).
const imagem = z.string().optional();

const site = defineCollection({
  loader: glob({ pattern: 'site.json', base: './src/content/site' }),
  schema: z.object({
    nome: z.string(),
    slogan: z.string().default(''),
    logo: imagem,
    fotoPrincipal: imagem,
    sobreTitulo: z.string().default('Sobre mim'),
    sobre: z.string().default(''),
    whatsapp: z.string().default(''),
    instagram: z.string().default(''),
    endereco: z.string().default(''),
    linkMapa: z.string().default(''),
    observacaoHorarios: z.string().default(''),
    horarios: z
      .array(z.object({ dia: z.string(), horario: z.string() }))
      .default([]),
    // Pedido de agendamento (enviado pelo WhatsApp)
    agendaAtiva: z.boolean().default(true),
    agendaIntervalo: z.coerce.number().min(10).max(240).default(30),
    agendaDias: z.coerce.number().min(1).max(120).default(30),
    agendaAvisoHoras: z.coerce.number().min(0).max(72).default(2),
    datasBloqueadas: z
      .array(z.object({ data: z.string(), motivo: z.string().optional() }))
      .default([]),
  }),
});

const servicos = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/servicos' }),
  schema: z.object({
    nome: z.string(),
    descricao: z.string().default(''),
    preco: z.number().nonnegative().optional(),
    aPartirDe: z.boolean().default(false),
    duracao: z.string().default(''),
    foto: imagem,
    ordem: z.number().default(100),
    visivel: z.boolean().default(true),
  }),
});

const galeria = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/galeria' }),
  schema: z.object({
    titulo: z.string(),
    foto: imagem,
    ordem: z.number().default(100),
    visivel: z.boolean().default(true),
  }),
});

const depoimentos = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/depoimentos' }),
  schema: z.object({
    nome: z.string(),
    texto: z.string(),
    nota: z.number().min(1).max(5).default(5),
    ordem: z.number().default(100),
    visivel: z.boolean().default(true),
  }),
});

export const collections = { site, servicos, galeria, depoimentos };
