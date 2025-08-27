============================================================
MANUAL DE INSTRUÇÕES - Jogo "Fuga do Laboratório Subterrâneo"
============================================================

Este documento contém todas as instruções necessárias para a execução, configuração e compilação do projeto da Fase 01 de Programação Orientada a Objetos.


---------------------------------
1. REQUISITOS DO SISTEMA
---------------------------------

Para executar o jogo a partir do código-fonte ou para gerar um novo executável, você precisará ter o seguinte software instalado:

- Node.js (versão 16 ou superior recomendada)
- NPM (geralmente instalado junto com o Node.js)


---------------------------------
2. COMO EXECUTAR O JOGO
---------------------------------
Executando a Partir do Código-Fonte


Este método permite rodar o jogo diretamente dos arquivos JavaScript.

1.  Abra um terminal na pasta raiz do projeto (a pasta Códigos).
2.  Execute o seguinte comando para instalar as dependências necessárias (neste caso, o prompt-sync):

    npm install

3.  Após a instalação, execute o jogo com o seguinte comando:

    node index.js


---------------------------------
3. COMO GERAR UM NOVO EXECUTÁVEL (.exe)
---------------------------------

Estas são as instruções para empacotar o código-fonte e gerar um novo arquivo executável.

1.  Instalar a Ferramenta pkg: Se você ainda não a tiver, instale-a globalmente executando o seguinte comando no terminal:

    npm install -g pkg

2.  Gerar o Executável: Com o terminal aberto na pasta raiz do projeto, execute o comando abaixo. Ele irá empacotar todos os arquivos necessários em um único .exe, usando uma base do Node.js v16 para garantir um tamanho de arquivo menor e aplicando a compressão Brotli.

    pkg . --targets node16-win-x64 --compress Brotli

3.  Ao final do processo, um novo arquivo fuga-laboratorio.exe aparecerá na pasta.


---------------------------------
4. COMANDOS DO JOGO
---------------------------------

Seu objetivo nesta versão é reativar a energia do laboratório.
Comandos disponíveis:
	sai <nome_da_sala>
	pega <nome_da_ferramenta>
	usa <ferramenta> <objeto>
	inventario
	fim

---------------------------------
5. Passo a passo para vencer a demo
--------------------------------- 

Pegue a Lanterna:  Você começa no Dormitório. A primeira coisa a fazer é pegar uma das lanternas que estão na sala.    Comando: pega lanterna_a
Vá para a Sala de Controle:    Saia do dormitório e vá para a sala de controle.    Comando: sai corredor_principal    Comando: sai sala_de_controle
Ilumine a Sala e Pegue as Ferramentas: A sala de controle está escura. Use a lanterna para poder enxergar e pegar os itens.    Comando: usa lanterna_a    Comando: pega chave_grade    Comando: pega cartao_acesso
Abra o Caminho para a Oficina:    Volte ao corredor e use a chave para abrir a grade que bloqueia o caminho.    Comando: sai corredor_principal    Comando: usa chave_grade porta_grade
Pegue o Pé de Cabra: Agora com o caminho livre, entre na oficina e pegue a ferramenta essencial.    Comando: sai oficina    Comando: pega pe_de_cabra
Ative a Energia e Conclua a Demo:    Volte para a sala de controle. Como você saiu, ela estará escura novamente. Use a lanterna mais uma vez e, em seguida, use o pé de cabra no painel de energia para finalizar a demonstração.    Comando: sai sala_de_controle    Comando: usa lanterna_a    Comando: usa pe_de_cabra painel_energia
Ao fazer isso, a mensagem de final da versão parcial aparecerá e o jogo será encerrado.
