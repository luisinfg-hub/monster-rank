MONSTER RANK — AJUSTES DE UX V2

Base usada:
- Versão que estava funcionando com o Firebase/Firestore.
- Caminho do Firestore NÃO foi alterado.
- Nenhum dado do Firebase é apagado ou migrado pelo código.

Arquivos para o GitHub:
- index.html
- achievement-01.webp
- achievement-02.webp
- achievement-03.webp
- monster-can.webp
- monster-podium.webp

Opcional — reações:
- firestore.rules.reactions-ready.txt
  Só publique estas Rules depois de testar o site.
  Elas preservam as regras atuais e adicionam atualização restrita ao campo reactions.

O arquivo BACKUP_index_trabalhando.html é apenas uma cópia da versão enviada pelo usuário e não precisa ser publicado.

Principais ajustes:
- animações com cubic-bezier(.2,.8,.2,1)
- respeito a prefers-reduced-motion
- ranking reaproveita linhas e faz FLIP na troca de posição
- pódio anima apenas mudanças numéricas após a primeira abertura
- contador pulsa na cor do sabor ao registrar
- perfil ficou mais discreto no botão
- repetir última lata
- bloquear duplicação durante o salvamento
- desfazer último lançamento
- rivalidade com diferença para o próximo competidor
- reações 🔥 😂 🤢 no feed
- exportar histórico em JSON
- perfil não grava mais e-mail público
- modal com entrada adequada para celular/desktop
- conquista sem estilhaço/rachadura, apenas elevação/fade
- timer da conquista é cancelável ao fechar manualmente
