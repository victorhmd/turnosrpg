# Escopo do projeto Turnos RPG

## Objetivo

O Turnos RPG é um aplicativo web para organizar combates de RPG de mesa. A versão inicial usa *Dungeons & Dragons* como referência para a ordem de iniciativa e para a duração de cada rodada dentro do jogo. O projeto foi criado para estudo e aprendizado, sem fins lucrativos.

## Público e uso

O público principal são mestres de RPG que precisam consultar a ordem de ação e acompanhar o andamento do combate durante uma sessão. O mestre prepara a lista de participantes e opera os controles de turno conforme os acontecimentos da partida.

## Funcionalidades da versão inicial

| Área | Funcionalidade |
| --- | --- |
| Participantes | Adicionar e remover personagens dos jogadores e personagens não jogadores (NPCs). Informar e editar a iniciativa de cada participante. |
| Ordem de iniciativa | Reunir os participantes em uma lista única e ordená-los da maior para a menor iniciativa. Permitir a atualização da lista antes de iniciar o combate. |
| Condução do combate | Iniciar ou reiniciar o combate, consultar o turno atual e o próximo, avançar a ordem e acompanhar o número da rodada. |
| Alterações durante o combate | Adiar a ação do personagem atual para depois de outro participante que ainda agirá na rodada. Retirar o personagem atual da ordem ao registrar sua morte. |
| Tempo | Somar seis segundos ao tempo de combate dentro do jogo a cada rodada concluída. Disponibilizar um cronômetro independente para medir o tempo real do turno, com controles de início, pausa e reinício. |
| Interface | Disponibilizar a lista de participantes, a ordem de iniciativa e os controles de combate em layouts para computador e celular. Acompanhar a preferência de tema claro ou escuro do navegador ou sistema. |

## Fora do escopo da versão inicial

- Fichas completas de personagem, pontos de vida, condições e resolução automática de ataques, danos ou magias.
- Rolagem de dados e cálculo automático de iniciativa. Os valores são informados pelo mestre.
- Contas de usuário, compartilhamento de combates e sincronização entre dispositivos.
- Salvamento e retomada de combates após recarregar a página. Os dados ficam no estado da página durante o uso.

## Critérios de aceitação

1. Com participantes cadastrados com iniciativas diferentes, atualizar a lista deve exibi-los em ordem decrescente, independentemente de serem personagens dos jogadores ou NPCs.
2. Ao iniciar o combate, a interface deve mostrar a rodada 1, o primeiro participante como turno atual e o tempo de combate em zero.
3. Ao concluir o último turno da rodada, a ordem deve voltar ao primeiro participante, a rodada deve avançar e o tempo de combate deve aumentar em seis segundos.
4. Ao adiar um turno, o personagem atual deve passar a agir depois do participante selecionado. Ao registrar uma morte, o personagem atual deve sair da ordem ativa.
5. O cronômetro deve poder ser iniciado, pausado e zerado enquanto estiver pausado. Os controles principais de combate devem estar disponíveis nos layouts para computador e celular.

## Base técnica

O projeto usa React e TypeScript, com Material UI para os componentes de interface. A lógica de iniciativa e rodadas fica na aplicação web.

- [Apresentação do projeto](README.md)
- [Lógica de iniciativa e combate](src/App.tsx)
- [Cadastro de participantes](src/components/charList/CharList.tsx)
- [Cronômetro](src/components/stopwatch/Stopwatch.tsx)
- [Dependências e scripts](package.json)
