- npm init -y
- npm i -D typescript 
- npx tsc --init. //tsconfig.json
- tsconfig -> rootDir, outDir,  
- schema -> interface
- req,res -> Request, Response from 
- remove "type":"module" from package.json
- the tsconfig.json file 
```
{
  "compilerOptions": {
    "rootDir": "./src",
    "outDir": "./dist",
    
    "module": "commonjs",
    "moduleResolution": "node",
    "target": "ES2022",
    "ignoreDeprecations": "6.0",

    "sourceMap": true,
    "declaration": true,
    "declarationMap": true,
    "strict": true,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "resolveJsonModule": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"],
  
}
```
