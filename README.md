# Create mini frontend framework

## use this project

req: node >= 22.12.0 and pnpm v11

start step by step:

```shell

git clone https://github.com/WuMingDao/create-frontend-framework.git
cd create-frontend-framework

pnpm i
pnpm dev # or pnpm test
```

## template enginee

```JavaScript

    function div(strings, ...agrs) {
        console.log(strings, agrs)
    }

    const firstName = "wu"
    const lastestName = "dao"

    div`Hello ${firstName} ${lastestName} World!`

    // output: ["Hello", "", "", "World", "!"] ["wu", "dao"]

```

https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals#tagged_templates

vaillna JavaScript

## Virtual DOM
