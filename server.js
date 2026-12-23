if (!process.env.APP_SECRET) throw new Error('APP_SECRET is not set');
require('node:http')
  .createServer((request, response) => {
    response.setHeader('content-type', 'text/html');
    response.end('<!doctype html><title>Ready</title><h1>Hello there</h1>');
  })
  .listen(Number(process.env.PORT));
