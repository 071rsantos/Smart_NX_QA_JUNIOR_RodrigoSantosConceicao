# language: pt
Funcionalidade: Gravação e Envio de Áudio pelo Operador na Tela de Atendimento

  Cenário: Exibição do ícone de microfone na tela de atendimento
    Dado que o operador está conectado ao sistema
    E que um atendimento foi direcionado para o operador
    Quando o operador abrir o atendimento
    Então o ícone de microfone deve ser exibido na tela de atendimento

  Cenário: Permissão para gravar áudio
    Dado que o operador está conectado ao sistema
    E que um atendimento foi direcionado para o operador
    E o ícone do microfone está sendo exibido na tela de atendimento
    Quando o operador clicar no ícone do microfone tentando iniciar a gravação pela primeira vez
    Então deve aparecer um modal pedindo permissão para acessar o microfone do aparelho

  Cenário: Garantir que está gravando
    Dado que o operador está conectado ao sistema
    E que um atendimento foi direcionado para o operador
    E o ícone do microfone está sendo exibido na tela de atendimento
    E a utilização do microfone já tenha sido autorizada
    Quando o operador iniciar uma gravação pressionando o ícone de microfone
    Então deve iniciar um contador mostrando o tempo de duração do áudio

  Cenário: Garantir pré-visualização do áudio
    Dado que o operador está conectado ao sistema
    E que um atendimento foi direcionado para o operador
    E o ícone do microfone está sendo exibido na tela de atendimento
    E a utilização do microfone já tenha sido autorizada
    Quando o operador iniciar uma gravação
    E após 5 segundos finalizar a gravação
    Então deve ser possível visualizar uma caixinha permitindo ouvir, enviar, regravar ou cancelar o áudio

  Cenário: Ouvir áudio gravado
    Dado que o operador está conectado ao sistema
    E que um atendimento foi direcionado para o operador
    E o ícone do microfone está sendo exibido na tela de atendimento
    E a utilização do microfone já tenha sido autorizada
    E o operador tenha gravado um áudio de 5 segundos
    E a caixa de pré-visualização esteja visível
    Quando o operador clicar no botão de play do áudio
    Então o áudio deve ser reproduzido

  Cenário: Cancelar áudio
    Dado que o operador está conectado ao sistema
    E que um atendimento foi direcionado para o operador
    E o ícone do microfone está sendo exibido na tela de atendimento
    E a utilização do microfone já tenha sido autorizada
    E o operador tenha gravado um áudio de 5 segundos
    E a caixa de pré-visualização esteja visível
    Quando o operador clicar no ícone de cancelar áudio
    Então a caixa de pré-visualização deve desaparecer
    E a caixa de mensagem e o ícone de microfone devem ser visíveis

  Cenário: Regravar áudio
    Dado que o operador está conectado ao sistema
    E que um atendimento foi direcionado para o operador
    E o ícone do microfone está sendo exibido na tela de atendimento
    E a utilização do microfone já tenha sido autorizada
    E o operador tenha gravado um áudio de 5 segundos
    E a caixa de pré-visualização esteja visível
    Quando o operador pressionar novamente o ícone do microfone
    Então a gravação do áudio deve ser inicializada novamente
    E o operador deve visualizar o contador reiniciando do zero

  Cenário: Enviar áudio
    Dado que o operador está conectado ao sistema
    E que um atendimento foi direcionado para o operador
    E o ícone do microfone está sendo exibido na tela de atendimento
    E a utilização do microfone já tenha sido autorizada
    E o operador tenha gravado um áudio de 5 segundos
    E a caixa de pré-visualização esteja visível
    Quando o operador clicar no ícone de enviar
    Então o áudio deve ser enviado com sucesso

  Cenário: Erro ao gravar com permissão negada
    Dado que o operador está conectado ao sistema
    E que um atendimento foi direcionado para o operador
    E o ícone do microfone está sendo exibido na tela de atendimento
    E a utilização do microfone não tenha sido autorizada
    Quando o operador clicar no ícone de microfone
    Então uma mensagem de erro deve aparecer informando que o sistema não tem a permissão necessária
