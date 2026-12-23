# GL AI • Vercel Hobby
Este pacote contém o site, sem o instalador.
1. Publique GL-AI-0.14.0-Setup.exe no GitHub Releases ou Vercel Blob e copie o link HTTPS direto.
2. Extraia o ZIP e envie o conteúdo para um repositório Git. Importe a pasta raiz na Vercel com o preset Other.
3. Em Environment Variables adicione GL_DOWNLOAD_URL com o link público do EXE e clique em Deploy. O build exige essa variável para evitar links quebrados.
4. Confira se os dois botões baixam a versão correta. Para mudar o link, altere a variável e faça outro deploy.

Para visualizar localmente, coloque o EXE ao lado de public/index.html e abra esse HTML. Não envie o EXE para o repositório.
