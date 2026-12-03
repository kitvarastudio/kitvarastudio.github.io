---
title: Scanner OCR: Imagem em Texto
name: OCRScanner
tagline: Transforme papel em texto editável no celular. Pesquise, copie e envie em PDF.
project: OCRScanner
package: io.github.varian1.ocrscanner
version: 1.2.8
updated: 2026-12-02
privacy: https://kitvarastudio.github.io/privacy/ocrscanner.html
---

## O que o app faz

O OCRScanner fotografa uma página de papel, endireita a imagem e lê o texto no seu celular. Você pode editar e copiar o texto, pesquisar em todas as digitalizações que fez e compartilhar uma digitalização como PDF pesquisável, arquivo de texto ou imagem.

- O reconhecimento de texto roda no seu aparelho e funciona sem internet.
- Sem conta. Suas digitalizações ficam no seu celular e nunca são enviadas.
- Importe um PDF ou compartilhe imagens de outros apps.
- Grátis com anúncios. Uma compra única do Premium remove os anúncios e adiciona ferramentas para trabalhar com várias digitalizações de uma vez.

## Primeiros passos

1. Abra o OCRScanner. A lista **Scans** está vazia na primeira vez.
2. Toque em **Scan** para usar a câmera ou em **Import** para escolher fotos que você já tem.
3. Permita o uso da câmera quando o Android perguntar. Importar não exige acesso a toda a sua galeria de fotos.

![A lista Scans com os botões Scan e Import](shots/01-home.png)

Para começar mais rápido, mantenha o ícone do app pressionado e escolha **Scan** ou **Import PDF**. Se **App lock** estiver ativado, desbloqueie o app primeiro. Se houver páginas abertas que ainda não foram salvas, o app pergunta antes de substituí-las.

## Digitalizar uma página

1. Toque em **Scan** e aponte a câmera para a página. Um contorno mostra as bordas da página que o app encontra. Toque no botão do obturador para tirar a foto.
2. Em **Review**, as bordas da página são encontradas para você. Arraste um canto azul se alguma borda estiver errada ou toque em **Full page** para manter a foto inteira.
3. Escolha um filtro para limpar a página: **Original**, **Magic**, **Gray** ou **B&W**.
4. Toque em **Rotate 90°** se a página estiver de lado ou em **Retake** para fotografar de novo.
5. Toque em **Recognize text**.

![Tela Review com os cantos da página, os filtros e o botão Recognize text](shots/02-review.png)

Para digitalizar várias páginas em um só documento, abra a digitalização depois, toque em **⋯** e escolha **Add pages**. As novas páginas são lidas no idioma de texto da própria digitalização.

## Importar um PDF

O OCRScanner lê até 20 páginas de um PDF, ou 50 com o Premium. Cada página é lida como imagem, então o texto que já existe dentro do PDF não é usado.

1. Escolha um PDF no seletor de arquivos do celular. Não é preciso permissão de armazenamento.
2. Em **Review**, confira as páginas. Se o PDF for maior que o limite, a tela Review informa quantas páginas ficaram de fora.
3. Toque em **Recognize text**.

Se você escolher vários PDFs sem o Premium, apenas o primeiro é importado, e a tela Review avisa isso.

Com o Premium, você pode escolher até 10 PDFs de uma vez. Cada PDF vira uma digitalização própria, com o nome do arquivo, e é lido sem passar pela etapa Review. Um PDF que não puder ser lido é ignorado e aparece pelo nome na lista no fim da importação.

## Compartilhar imagens de outros apps

Isso funciona no Android e no iPhone.

1. Na galeria ou em outro app, selecione até 20 imagens e toque em compartilhar.
2. Escolha OCRScanner.
3. No iPhone, as imagens são salvas e o app pede para você abrir o OCRScanner. Elas abrem na próxima vez que você abrir o app.
4. Desbloqueie o app se **App lock** estiver ativado. As imagens abrem em **Review** como uma nova digitalização.

Se houver páginas abertas que ainda não foram salvas, o app pergunta antes de substituí-las.

## Ler, editar e copiar o texto

1. Depois do reconhecimento, **Result** mostra a página em cima e o texto embaixo.
2. Toque em uma linha de texto para ver onde ela está na página. Toque em uma palavra na página para ir até a linha dela.
3. As linhas das quais o app não tem certeza ficam destacadas, assim você sabe o que conferir.
4. Toque em **Edit** para corrigir o texto, em **Copy** para copiá-lo ou em **Share** para enviá-lo.
5. Toque em **Save** para guardar a digitalização na sua lista.

![Tela Result: a página em cima, o texto reconhecido embaixo, com Edit, Copy, Share e Save](shots/03-result.png)

Para copiar e compartilhar o texto em parágrafos, em vez de linhas soltas, ative a opção de parágrafos em Settings. Copy e Share passam a unir as linhas de cada parágrafo. O arquivo de texto, o PDF e o texto salvo não mudam.

## Encontrar uma digitalização pelo texto

1. Em **Scans**, toque em **Search text in your scans**.
2. Digite uma palavra. Todas as digitalizações que a contêm aparecem na lista, com o trecho encontrado em negrito.
3. Toque em um resultado para abrir a digitalização naquele trecho.

![A busca pela palavra "lighting" encontra a digitalização que a contém](shots/04-search.png)

Para ver só as digitalizações com uma etiqueta, toque nela abaixo do campo de busca. A busca passa a olhar apenas dentro dessas digitalizações. Toque na etiqueta de novo para ver todas.

## Encontrar texto dentro de uma digitalização

1. Abra uma digitalização, toque em **⋯** e escolha **Find in scan**.
2. Digite uma palavra. A barra de busca mostra quantas ocorrências existem.
3. Use os botões de próxima e anterior para pular de uma ocorrência para outra, em todas as páginas. Cada ocorrência fica destacada na página.
4. Feche a barra de busca quando terminar.

![Find in scan: a barra de busca com o número de ocorrências e um trecho destacado na página](shots/07-find.png)

## Compartilhar ou exportar

1. Abra uma digitalização e toque no botão de compartilhar.
2. Escolha um formato:
   - **PDF**: as imagens das páginas com o texto pesquisável por trás.
   - **Text file**: texto simples (.txt).
   - **Page image**: salve na galeria ou envie.
3. Escolha o app para o qual quer enviar.

![Folha de compartilhar ou exportar com PDF, Text file e Page image](shots/05-share.png)

Você também pode incluir um link para o app ao compartilhar. Isso é opcional.

## Trabalhar com várias digitalizações de uma vez

1. Em **Scans**, selecione as digitalizações que quiser. Elas são usadas na ordem em que você as seleciona.
2. Toque em **Export** e escolha **PDF**, **Text file** ou **Page images**. Duas ou mais digitalizações vão para um único PDF ou arquivo de texto.
3. Ou toque em **⋯** e escolha **Combine into one scan**. Depois escolha **Keep the originals** ou **Delete the originals**.
4. Ou toque em **Recognize text again**, escolha um idioma de texto e confirme. Qualquer texto que você tenha editado será substituído.

Com uma digitalização selecionada, essas ações são gratuitas. Com duas ou mais, exigem o Premium.

## Reordenar ou excluir páginas

1. Abra uma digitalização, toque em **⋯** e escolha **Edit pages**.
2. Mova uma página para mais cedo ou mais tarde na lista.
3. Toque em **Delete** em uma página para removê-la. A última página não pode ser excluída; exclua a digitalização.
4. Toque em **Save**. Se você excluiu páginas, o app pergunta uma vez antes de salvar.

Cada página mantém o seu texto, então a busca continua encontrando.

![Edit pages: miniaturas das páginas com os botões de mover e Delete](shots/08-edit-pages.png)

## Renomear, etiquetar e excluir

1. Abra uma digitalização e toque em **⋯**.
2. Escolha **Rename** para mudar o título ou **Edit tags** para adicionar etiquetas separadas por vírgulas.
3. Escolha **Recognize text again** para ler as páginas de novo em outro idioma de texto. Qualquer texto que você tenha editado será substituído.
4. Escolha **Delete scan** para remover a digitalização do seu celular.

## Fazer backup e restaurar suas digitalizações

1. Em **Scans**, toque no ícone de configurações no canto superior direito.
2. Em **Storage**, toque em **Back up scans**. Todas as suas digitalizações são reunidas em um único arquivo.
3. Escolha onde salvar ou para onde enviar o arquivo. Ele não é criptografado, então guarde-o em um lugar seguro.
4. Em um celular novo, toque em **Restore from backup** e escolha o arquivo. O app pergunta antes de substituir todas as digitalizações do celular pelas que estão no backup.

## Bloquear o app e mudar as configurações

1. Em **Scans**, toque no ícone de configurações no canto superior direito.
2. Ative **App lock** para exigir sua impressão digital, seu rosto ou o bloqueio de tela antes de abrir as digitalizações.
3. Em **Text language (OCR)**, escolha a escrita dos seus documentos. **Latin** cobre português, inglês, espanhol, francês, alemão, indonésio e mais. Chinês, japonês e coreano também são gratuitos, assim como hindi e outros textos em devanágari no Android. O app sugere a que o idioma do seu celular usa.
4. Toque em **App language** para usar o app em um idioma diferente do celular.
5. Escolha a **Image quality** (Balanced ou Full) e o **Theme** (System, Light ou Dark).
6. Toque em **How to use** para abrir este guia passo a passo.
7. Toque em **More apps from us** para ver outros apps do mesmo desenvolvedor.

![Configurações: Premium, App lock, Text language (OCR) e Image quality](shots/06-settings.png)

## Premium

O Premium é um pagamento único, não uma assinatura. Abra **Settings** e toque em **See Premium**. Ele oferece:

- Sem anúncios.
- Reunir várias digitalizações em um só PDF ou arquivo de texto.
- Combinar várias digitalizações em uma só.
- Importação de PDFs maiores: até 50 páginas em vez de 20.
- Importação de até 10 PDFs de uma vez.
- Envio das imagens das páginas de várias digitalizações de uma vez.
- Leitura de várias digitalizações de novo, de uma vez, em um só idioma de texto.

Se você já comprou o Premium, toque em **Restore purchase** na tela do Premium.

## Perguntas

**Funciona offline?**
Sim. Digitalização, reconhecimento de texto, busca e exportação rodam no seu celular.

**Onde ficam as minhas digitalizações?**
Somente no seu aparelho. Se você desinstalar o app, as digitalizações são removidas junto. Por isso, toque antes em **Back up scans** em Settings para guardá-las.

**O texto veio com erros. O que posso fazer?**
Tire a foto de novo com boa luz e a página bem plana, teste o filtro **Magic** ou **B&W** e confira se **Text language (OCR)** corresponde ao documento. Você também pode corrigir palavras soltas com **Edit**.

**Ele lê letra de mão?**
Ele foi feito para texto impresso. A letra de mão costuma ser lida errado.

**Quais idiomas ele consegue ler?**
Texto impresso em idiomas de alfabeto latino, chinês, japonês e coreano, além de hindi e outros textos em devanágari no Android. Todos são gratuitos.

## Privacidade

Seus documentos nunca são enviados. A versão gratuita mostra anúncios do Google AdMob. Leia a [política de privacidade](https://kitvarastudio.github.io/privacy/ocrscanner.html) completa.
