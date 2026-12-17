# Funções do Hubify

Guia de uso para quem vai utilizar ou avaliar o Hubify. A instalação está no [README](../README.md).

## Conta e acesso

- **Criar conta:** nome completo, nome de usuário, e-mail e senha.
- **Senha:** mínimo de 8 caracteres, com número, letra maiúscula e caractere especial.
- **Entrar:** com usuário ou e-mail.
- **Perfil:** foto, nome, cargo e status. A senha é trocada em Configurações → Senha e segurança.
- **Status:** Disponível, Ausente, Em reunião, Ocupado ou Offline.

## Conversas

- **Conversa direta** entre duas pessoas e **grupos**.
- Indicação de **digitando**, confirmação de envio e de leitura (a leitura, nas conversas diretas).
- **Anexos** (imagens e arquivos) e **mensagens de voz**. Envie arquivos pequenos: o limite efetivo do servidor fica em torno de 7 MB.
- **Responder**, **encaminhar**, **copiar**, **reagir** (👍 ❤️ 😂 😮 😢 🙏) e **fixar** mensagens.
- **Editar** as próprias mensagens nos primeiros 5 minutos e **apagar** as próprias mensagens.
- **Buscar** dentro da conversa e **selecionar várias** mensagens para encaminhar.
- **Silenciar** uma conversa, escolher o **fundo** e apagar a conversa.
- Mensagens que não saíram (sem rede) ficam marcadas e podem ser reenviadas.

A mensagem fixada aparece no topo da conversa para todos os participantes.

### No celular

| Gesto | Ação |
|---|---|
| Puxar a mensagem para a direita | Responder |
| Pressionar a mensagem | Reações e opções |
| Puxar a conversa para a esquerda, na lista | Ações rápidas da conversa |

### No computador

| Ação | Como |
|---|---|
| Opções da mensagem | Passe o mouse sobre ela |
| Reagir e fixar | Botão de carinha na barra da mensagem |
| Buscar conversas e pessoas | `Ctrl + K` |
| Fechar o que está aberto e depois a conversa | `Esc` |
| Editar a última mensagem | `↑` com o campo vazio |

## Grupos

- Criar com nome, foto, descrição e participantes.
- Quem é convidado aceita ou recusa em **Convites**.
- Quem criou o grupo é o **administrador** e pode remover participantes.
- Qualquer participante pode sair do grupo.

## Chamadas e reuniões

- **Chamada direta** de voz ou vídeo, com toque para quem recebe e aviso de "chamada perdida".
- **Reunião em grupo:** grade de participantes, ligar e desligar microfone e câmera, **compartilhar a tela**, **levantar a mão**, chat da chamada e convite de mais pessoas.
- **Reunir agora** abre uma sala na hora; **Agendar reunião** envia o convite com data e horário.

Compartilhar a tela depende do navegador e em geral não está disponível no celular.

## Agenda

- Reuniões agendadas com convidados e **lembretes** pessoais, visíveis só para quem criou.
- Avisos dentro do app antes do início e quando o organizador entra na sala.

## Pessoas

Diretório de quem tem conta, com busca por nome, cargo ou e-mail, status e atalhos para mensagem e vídeo.

## Notificações

Ative em **Configurações → Notificações**. Exige HTTPS com o certificado confiável no aparelho e acesso à internet no servidor e nos aparelhos.

| | Computador | Android | iPhone |
|---|---|---|---|
| Aviso de mensagem | Sim | Sim | Sim, com o app na Tela de Início |
| Aviso de chamada | Sim | Sim | Sim |
| Botões Atender e Recusar | Conforme o navegador | Sim | Não (o iOS não permite) |

O Hubify é um app web: com o celular bloqueado, a chamada chega como notificação repetida, e não como uma ligação em tela cheia.

## Instalar como aplicativo

- **Computador (Chrome/Edge):** ícone de instalar na barra de endereço.
- **Android (Chrome):** menu ⋮ → Instalar app.
- **iPhone/iPad (Safari):** Compartilhar → Adicionar à Tela de Início.

## Aparência, voz e vídeo

Tema claro, escuro ou do sistema. Em **Voz e vídeo** você escolhe microfone, alto-falante e câmera, testa os dois e liga a supressão de ruído, o cancelamento de eco e o ajuste automático de volume.

## Limites atuais

- A API **não exige autenticação por token**: quem alcança o servidor na rede consegue ler e alterar dados. Use apenas em rede interna confiável e nunca exponha à internet.
- Não há toque de ligação nativo no celular.
