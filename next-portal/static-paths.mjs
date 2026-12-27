import {parse} from '@babel/parser';

// Pre-render public shell URLs only. Never enumerate customer IDs or tokens.
export function staticPaths(source){
  const paths=new Set();
  function visit(node,parent=''){
    if(node.type==='JSXElement' && node.openingElement.name.name==='Route'){
      const attr=node.openingElement.attributes.find(a=>a.name?.name==='path');
      if(attr){
        const path=attr.value.expression.value;
        if(typeof path!=='string')throw Error('Nonliteral route');
        if(path.includes(':') || path==='*')return;
        parent=(path.startsWith('/')?path:parent+'/'+path).replace(/\/\*$/,'');
        if(!/^\/[a-zA-Z0-9/_-]*$/.test(parent))throw Error('Unexpected path '+parent);
        paths.add(parent);
      }
    }
    for(const child of node.children||[])visit(child,parent);
  }
  const tree=parse(source,{sourceType:'module',plugins:['jsx']});
  const body=tree.program.body.find(n=>n.type==='ExportDefaultDeclaration').declaration.body.body;
  visit(body.find(n=>n.type==='ReturnStatement').argument);
  if(!paths.has('/') || !paths.has('/login'))throw Error('Missing public entry');
  return [...paths].sort();
}
