# hiit-workout-app

> HIIT Workout Generator

## Build Setup

Requires a current Node 22, 24 or 26 (see `engines` in `package.json`).

Content comes from DatoCMS. Put these in a `.env` file for local work, and in
the Netlify environment variables for deploys:

```
DATOCMS_GRAPHQL=https://graphql.datocms.com/
DATOCMS_TOKEN=your-read-only-token
```

``` bash
# install dependencies
$ npm install

# serve with hot reload at localhost:3000
$ npm run dev

# generate the static site into dist/
$ npm run generate

# run tests and the linter
$ npm test
$ npm run lint
```

For detailed explanation on how things work, check out [Nuxt.js docs](https://nuxt.com).
