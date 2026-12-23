if(!process.env.GL_DOWNLOAD_URL)throw Error("Defina GL_DOWNLOAD_URL com o link HTTPS público do instalador no painel da Vercel.")
process.argv[2]=process.env.GL_DOWNLOAD_URL
await import('./publicar.mjs')
