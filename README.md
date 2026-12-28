# Factory rehearsal

A disposable project for rehearsing [Software Factory](https://github.com/thorsten-reitz/software-factory) releases on a staging server. The road data is synthetic and nothing here runs in production.

```sh
npm ci
npm test
node cli.js length 0,0 3,4
```

Each command is one file in `src/commands`. See [the rehearsal issues](docs/rehearsal/README.md) for what to submit and when.
