// var h1= document.createElement('h1')
// var h2= document.createElement('h2')
// h1.innerHTML='Hello React'
// h2.innerHTML='24-12-2026 WORK'
// console.log(h1)
// var root=document.querySelector('#root')
// root.appendChild(h1)
// root.appendChild(h)

var c=React.createElement('h1',null,'Hello react is not that tough')
var root=document.querySelector('#root')
var t=ReactDOM.createRoot(root)
t.render(c)


// old way so we'll not use it