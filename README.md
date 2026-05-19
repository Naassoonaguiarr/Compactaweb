# Image Optimizer Tool

Mini-projeto fora do app principal para gerar imagens leves em WebP.

## Como usar

1. Coloque imagens em `input`.
2. Rode:

```bash
npm install
npm run optimize
```

3. Pegue os arquivos otimizados em `output`.

## Opcoes

Voce pode controlar largura e qualidade:

```bash
npm run optimize -- --width=1280 --quality=72
```

Para limpar a pasta `output`:

```bash
npm run clean
```

Formatos aceitos: `.png`, `.jpg`, `.jpeg`, `.webp`, `.avif`, `.tiff`.

Esta pasta fica fora do projeto `navega-facil`, entao nao entra no build do Vercel nem no app Android.
