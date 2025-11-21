## Prisma v7 CLI vs. generated client PostgreSQL connection strings

This is a minimal example of the difference in connection strings required for TLS connections by the Prisma v7 CLI client and the generated client which uses `@prisma/adapter-pg`.

### Usage

```
npm install
npx prisma generate
npx prisma migrate reset -f
npx prisma db seed
```

### CLI client

When the connection string in `prisma.config.js` uses `sslaccept=strict`...

- using `sslcert=/path/to/root.crt` succeeds
- using `sslrootcert=/path/to/root.crt` fails unless `root.crt` is added to the operating system trusted CAs:
  ```
  Error: P1011: Error opening a TLS connection: error:0A000086:SSL routines:tls_post_process_server_certificate:certificate verify failed:../ssl/statem/statem_clnt.c:2123: (unable to get local issuer certificate)
  ```

Test command: `npx prisma migrate reset -f`

### Generated client

When the connection string in `src/db/prisma-client.ts` uses `sslaccept=strict`...

- using `sslcert=/path/to/root.crt` always fails (even when `root.crt` is added to the operating system trusted CAs):
  ```
  Error opening a TLS connection: unable to verify the first certificate
  ```
- using `sslrootcert=/path/to/root.crt` succeeds

Test command: `npx prisma db seed`

### Add certificate to OS trusted CAs

Debian 13

```sh
sudo cp prisma/localhost-root.crt /usr/local/share/ca-certificates/
sudo update-ca-certificates
```
