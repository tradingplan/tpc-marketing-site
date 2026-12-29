# Price Action Master — Campaign Extraction Audit

**Escopo:** inventário e preservação dos arquivos visuais associados à campanha no chat.  
**Estado:** Fase 1 — auditoria de assets concluída; transcrição integral peça a peça ainda depende de recuperar as mensagens originais completas.

## Estrutura

- `01-posts/`: inventário dos posts.
- `02-stories/`: inventário das sequências de Stories.
- `03-carrosseis/`: inventário dos carrosséis.
- `04-reels/`: inventário dos Reels.
- `assets/app-screenshots/`: capturas reais do Price Action Master anexadas pelo usuário.
- `assets/generated/`: artes geradas durante a conversa.
- `source-docs/`: README e PRD/UX Spec usados como fontes do produto.
- `manifest.json`: relação de arquivos preservados.

## Regra de integridade

Não foram inventados textos integrais para peças cujo conteúdo completo não está presente na documentação recuperável desta etapa. Os registros distinguem:
- **Confirmado:** título/tema/formato identificado no histórico disponível.
- **Parcial:** resumo e elementos conhecidos, mas falta transcrição integral.
- **Pendente:** associação exata entre arte e peça precisa ser validada contra a mensagem original.

## Observações importantes

1. Algumas artes geradas são variações ou repetições de Stories de Candlesticks. Não devem ser tratadas automaticamente como peças independentes.
2. Há uma arte de quiz em que a alternativa correta aparece destacada. A versão deve ser revisada antes de publicação.
3. O arquivo `Screenshot_1796493803(1).webp` é uma duplicata binária de `Screenshot_1796493803.webp` e foi mantido no inventário de origem, mas marcado como duplicado no manifesto.
4. O DIL descrito nos arquivos de peça deverá representar a composição editorial pretendida (texto, imagem, sequência e blocos), não uma promessa de recuperar código interno do renderizador.
5. A matriz Free x PRO foi conferida no `PRD_UX_SPEC.md` v1.1.0 Build 18. Confirme preço e disponibilidade na Google Play antes de publicar preço promocional.

## Próxima etapa

Recuperar/transcrever cada resposta final de conteúdo em seu arquivo individual, associando cada arte à peça correta e adicionando os elementos DIL correspondentes. Este pacote é o inventário auditável de assets, não a consolidação final dos textos.
