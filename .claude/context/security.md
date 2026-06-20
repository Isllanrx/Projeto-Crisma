# Invariantes de Segurança (Padrão 2026)

## Regras
1. **Sanitização de Consultas (SQL):** Toda query ao banco de dados deve ser 100% parametrizada. Concatenar strings ou usar interpolação (f-string/template literals) direto na query é proibido.
2. **Gestão de Segredos:** Tokens, Chaves de API e senhas não podem vazar no build. Proibido o uso de `NEXT_PUBLIC_*` para qualquer dado sensível. `os.environ` ou `process.env` sensíveis nunca devem ser logados.
3. **Uploads Seguros:** A validação de MIME type é obrigatória e deve ocorrer no lado do servidor via whitelist estática (ex: apenas `image/png`, `image/jpeg`). Confiança baseada em extensão de arquivo é proibida.
4. **Proteção contra Abuso:** Implementação obrigatória de Rate Limiting em rotas críticas e de autenticação.
5. **Tratamento de Erros:** Erros devem ser capturados e registrados com contexto (Sentry/Datadog), sem exposição de stack traces (caminhos de diretório local ou nomes de variáveis sensíveis) para o cliente. Não suprimir erros silenciosamente (`catch(e) {}`).
