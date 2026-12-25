import React from 'react'
import {useState} from 'react'

const App = () => {
  const [value, setvalue] = useState('');
function submit(e){
  e.preventDefault()
  console.log(value)
  setvalue('')
}
  return (
    <>
    <form onSubmit={(e)=> submit(e)}
     className='bg-white text-black p-10 h-100 m-10 rounded-lg'>
      <input value={value} onChange={(e)=> setvalue(e.target.value)}
      className='p-9 m-4 bg-pink-800 text-3xl rounded-lg mr-150 border-9 text-white' placeholder='Enter anything You want' type='text'></input>
   <button className='bg-purple-800 p-5 text-white ml-7 -mt-4 rounded-lg border-2 border-white' type='submit'>Submit</button>
    </form>
    </>
  )
}

export default App




// counter

// import React from 'react'
// import {useState} from 'react'

// const App = () => {
//   const [counter, setcounter] = useState(1)
//   return (
//     <div class='text-3xl p-20'><h1>Counter Game</h1>
//     <h2>Value is : {counter}</h2>
//     <p>You can increment or decrement it</p>
//     <button class='bg-white text-black border-2 border-black p-2 mr-3' onClick={()=> setcounter(counter+1)}>Increment</button>
//     <button class='bg-white text-black border-5  border-red-300 p-2' onClick={()=> setcounter(counter-1)}>Decrement</button>
//    {counter>20 && alert('number is too high')}
//    {counter<0 && alert('number is too low')}
//     </div>
//   )
// }

// export default App

