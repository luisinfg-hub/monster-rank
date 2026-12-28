MONSTER RANK — AJUSTES: CONQUISTAS + REAÇÕES

Arquivos:
- index.html
- achievement-01.webp
- achievement-02.webp
- achievement-03.webp
- monster-can.webp
- monster-podium.webp
- firestore.rules.reactions-ready.txt

O que mudou:
1. Conquistas:
   - hover mostra descrição/meta;
   - clique em conquista desbloqueada faz entrada curta de 280 ms;
   - sem rachadura, sem estilhaços e sem quique;
   - animação respeita prefers-reduced-motion;
   - timer do pop-up pode ser cancelado quando fechado.

2. Reações no feed:
   - 🔥, 😂 e 🤢;
   - uma reação por usuário em cada lançamento;
   - clicar na mesma reação remove a própria reação;
   - clicar em outra troca a reação;
   - contagem aparece no lançamento.

IMPORTANTE:
- O Firestore atual NÃO deve ser apagado ou recriado.
- O arquivo firestore.rules.reactions-ready.txt é uma evolução das regras atuais.
- Publique essas regras no Firebase Console em Firestore Database > Rules antes de testar as reações.
- As regras continuam permitindo que o autor da lata faça as alterações que já fazia.
- Usuários autenticados que não são o autor só conseguem alterar a própria chave dentro de reactions.
