# concessionaria-owasp

Comandos usados:

pelo PowerShell:

```
winget install OpenJS.NodeJS.LTS
```

Pelo CMD:

```
npm init -y
```
```
npm install
```
```
node servidor.js
```

Criar tunelamento para consultar o projeto no SecurityHeaders (abrir mais uma aba do CMD enquanto o servidor estiver rodando)

```
ssh -o ServerAliveInterval=30 -o ServerAliveCountMax=3 -R 80:localhost:3000 nokey@localhost.run
```