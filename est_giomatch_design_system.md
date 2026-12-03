---
name: "EstágioMatch — Sistema de Design Institucional"
description: "Sistema de design SaaS EdTech/HRTech para conciliação automática entre grade horária universitária, descoberta de estágios e homologação digital de TCE."
---

## Overview

EstágioMatch é uma plataforma acadêmica e corporativa que conecta estudantes universitários, empresas concedentes e coordenadores de estágio de Instituições de Ensino Superior (IES). A interface adota uma estética **Corporate / Modern** voltada a EdTech e HRTech: limpa, confiável, de alto contraste e orientada à tomada de decisão rápida.

A personalidade visual equilibra rigor institucional (azul-marinho profundo na navegação e cabeçalhos) com clareza operacional (superfícies claras em cinza-gelo, cartões brancos com cantos arredondados suaves e codificação semântica determinística para compatibilidade de horários).

## Colors

A paleta combina **Azul Vibrante** (`#2563EB`) para ações principais e indicadores de score, **Azul Profundo** (`#123B70`) para a estrutura institucional, **Laranja** (`#EA580C`) como destaque quente, **Verde Esmeralda** (`#10B981`) para confirmações positivas e um fundo **Cinza-Gelo Claro** (`#F8FAFC`).

- **Navy (`#123B70`):** Barra lateral persistente, cabeçalhos de tabela e blocos de disciplinas ocupadas na grade horária.
- **Primary (`#2563EB`):** Botões de ação principal, estados ativos de navegação, links e badges de score de conciliação.
- **Accent (`#EA580C`):** Destaques quentes, ícones e chamadas visuais complementares. Use `accent-container` (`#FFEDD5`) com texto `on-accent-container` (`#9A3412`).
- **Success (`#10B981`):** Indicadores determinísticos de ausência de choque horário, janelas livres na grade e selo de homologação pela IES. Use `success-container` (`#ECFDF5`) com texto `on-success-container` (`#047857`) para badges e blocos legíveis.
- **Warning (`#C2410C`):** Alertas de conflito parcial de horário e cartões de sugestão de turno alternativo. Use `warning-container` (`#FFEDD5`) com texto `on-warning-container` (`#9A3412`).
- **Surface (`#F8FAFC`):** Fundo principal da aplicação, contrastando com cartões elevados em `surface-container-lowest` (`#FFFFFF`).

Nunca utilize cor como único sinalizador de estado: acompanhe sempre cada status com ícone e rótulo textual explícito em Português do Brasil.

```yaml
colors:
  navy: "#123B70"
  on-navy: "#FFFFFF"
  navy-container: "#1E40AF"
  on-navy-container: "#EFF6FF"
  primary: "#2563EB"
  on-primary: "#FFFFFF"
  primary-container: "#DBEAFE"
  on-primary-container: "#1E40AF"
  accent: "#EA580C"
  accent-container: "#FFEDD5"
  on-accent-container: "#9A3412"
  secondary: "#334155"
  on-secondary: "#FFFFFF"
  secondary-container: "#F1F5F9"
  on-secondary-container: "#1E293B"
  success: "#10B981"
  on-success: "#022C22"
  success-container: "#ECFDF5"
  on-success-container: "#047857"
  warning: "#C2410C"
  on-warning: "#FFFFFF"
  warning-container: "#FFEDD5"
  on-warning-container: "#9A3412"
  error: "#DC2626"
  on-error: "#FFFFFF"
  error-container: "#FEF2F2"
  on-error-container: "#991B1B"
  surface: "#F8FAFC"
  on-surface: "#0F172A"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F1F5F9"
  surface-container: "#E2E8F0"
  on-surface-variant: "#475569"
  outline: "#64748B"
  outline-variant: "#CBD5E1"
```

## Typography

A tipografia utiliza **Plus Jakarta Sans** para títulos, métricas e rótulos de interface, **PT Sans** para textos corridos, descrições de vagas e cláusulas do Termo de Compromisso, e **Spline Sans Mono** para códigos de disciplina, percentuais de conciliação e registros de protocolo. Todos os números, horários e percentuais devem usar `tabular-nums`.

```yaml
typography:
  display-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  display-md-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.3px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "PT Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "PT Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.3px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

A aplicação segue um **Shell Institucional Responsivo**: em desktop (`>= 1024px`), utiliza barra lateral fixa à esquerda (`260px`) em Azul Profundo (`#123B70`), barra superior com seletor rápido de perfil (`Visão: Estudante | Empresa | Coordenador IES`) e área de conteúdo fluida com largura máxima de `1280px`. Em mobile e tablet, a barra lateral recolhe para menu retrátil e os grids multi-coluna convertem-se em coluna única.

A escala de espaçamento baseia-se em múltiplos de **4px** e **8px**.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
  3xl: 48px
```

## Elevation & Depth

A hierarquia visual combina **camadas tonais** (`surface` `#F8FAFC` sob cartões `surface-container-lowest` `#FFFFFF`) com **bordas sutis** (`outline-variant` `#CBD5E1`) e **sombras ambientes suaves** (`shadow-sm` / `shadow-md` com baixa opacidade). Cartões interativos elevam suavemente no hover sem deslocamento brusco.

## Shapes

Os cantos arredondados transmitem acessibilidade moderna sem perder a sobriedade acadêmica:
- Cartões principais e painéis: `lg` (`16px`) ou `md` (`12px`)
- Botões, inputs e blocos de grade horária: `DEFAULT` (`8px`)
- Badges, tags de modalidade e pílulas de score: `full` (`9999px`)

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

As transições são rápidas, precisas e restritas a `opacity`, `transform` e cor. Feedbacks de clique e hover respondem em `120ms`, enquanto trocas de filtro ou painéis entram em `200ms` com desaceleração suave. Respeita `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Idioma obrigatório:** Estritamente Português do Brasil (`pt-BR`) em todos os menus, botões, alertas, datas (`DD/MM/AAAA`), horários (`08h às 12h`) e dados de exemplo.
- **Tom de voz:** Claro, institucional, encorajador e objetivo — sem jargões vazios.
- **Botões orientados a ação:** Verbos específicos no infinitivo ou imperativo claro ("Salvar Grade e Buscar Vagas Compatíveis", "Candidatar-se", "Candidatar-se com Turno Alternativo", "Assinar Digitalmente TCE").
- **Terminologia consistente:** "Grade Horária", "Janela Livre", "Score de Conciliação", "Choque de Horário", "Termo de Compromisso de Estágio (TCE)", "Homologado pela IES".

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Alert** → `@components/alert.html` — `alert-info`
- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Toggle** → `@components/toggle.html` — `toggle-standard`, `toggle-label`, `toggle-description`
