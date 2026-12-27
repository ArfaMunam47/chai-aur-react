import React, { useEffect } from 'react'
import {useState} from 'react'
import Nav from './components/Nav.jsx'
import axios from 'axios'
import { BrowserRouter } from 'react-router-dom'
import {Route,Routes} from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Service from './pages/Service'
import Card from './components/Card'
import {useContext} from 'react'
import { dataContext } from './context/usercontext.jsx'
const App = () => {
 const name=useContext(dataContext)
 console.log(name)
  const [data, setdata] = useState([])

  const getData= async ()=>{
    const arfa= await axios.get('https://picsum.photos/v2/list?page=2&limit=100')
   setdata(arfa.data)
   console.log(arfa.data)
  }
  useEffect(() => {
    getData()
  }, []);
  
  return (

    <>
     <Nav/>
    <div className="div">
 <Routes>
  <Route path='/' element={<Home/>}/>
  <Route path='/About' element={<About/>}/>
  <Route path='/Service' element={<Service/>}/>
 </Routes>
     
    </div>
    <Card/>
   <div className='p-9'>
     <button onClick={getData} className='bg-amber-500 text-3xl mb-5 font-bold active:scale-75 text-amber-50 p-7 border-4 rounded-3xl'>Click Me, {name}</button>
      {data.map(function(elem,idx){
        return <div key={idx} className='w-full p-4 mb-3 bg-green-600 flex justify-between items-center'>
          <h2 className='text-3xl text-amber-50'>Height= {elem.height} </h2>
          <img className='w-40 h-40 border-amber-200 border-4 rounded-2xl 'src={elem.download_url}alt="" />
          <a href="/Service">Services</a>
        </div>
      })}
      </div>
    </>
  )
}

export default App




// import React from 'react'
// import Card from './components/Card.jsx'
// import One from './components/One.jsx'

// const App = () => {
//   const users= [
//     {
//       "id": 1,
//       "fullName": "Ali Ahmed",
//       "profession": "Frontend Developer",
//       "age": 24,
//       "email": "ali.ahmed@example.com",
//       "location": "Lahore, Pakistan",
//       "profilePictures": [
//         "https://i.pravatar.cc/300?img=11",
//         "https://i.pravatar.cc/300?img=12",
//         "https://i.pravatar.cc/300?img=13"
//       ]
//     },
//     {
//       "id": 2,
//       "fullName": "Sara Khan",
//       "profession": "UI/UX Designer",
//       "age": 26,
//       "email": "sara.khan@example.com",
//       "location": "Karachi, Pakistan",
//       "profilePictures": [
//         "https://i.pravatar.cc/300?img=44",
//         "https://i.pravatar.cc/300?img=45",
//         "https://i.pravatar.cc/300?img=46"
//       ]
//     },
//     {
//       "id": 3,
//       "fullName": "Usman Tariq",
//       "profession": "Software Engineer",
//       "age": 28,
//       "email": "usman.tariq@example.com",
//       "location": "Islamabad, Pakistan",
//       "profilePictures": [
//         "https://i.pravatar.cc/300?img=14",
//         "https://i.pravatar.cc/300?img=15",
//         "https://i.pravatar.cc/300?img=16"
//       ]
//     },
//     {
//       "id": 4,
//       "fullName": "Ayesha Malik",
//       "profession": "Graphic Designer",
//       "age": 23,
//       "email": "ayesha.malik@example.com",
//       "location": "Gujranwala, Pakistan",
//       "profilePictures": [
//         "https://i.pravatar.cc/300?img=47",
//         "https://i.pravatar.cc/300?img=48",
//         "https://i.pravatar.cc/300?img=49"
//       ]
//     },
//     {
//       "id": 5,
//       "fullName": "Hamza Farooq",
//       "profession": "Backend Developer",
//       "age": 27,
//       "email": "hamza.farooq@example.com",
//       "location": "Faisalabad, Pakistan",
//       "profilePictures": [
//         "https://i.pravatar.cc/300?img=17",
//         "https://i.pravatar.cc/300?img=18",
//         "https://i.pravatar.cc/300?img=19"
//       ]
//     },
//     {
//       "id": 6,
//       "fullName": "Maham Iqbal",
//       "profession": "Content Writer",
//       "age": 25,
//       "email": "maham.iqbal@example.com",
//       "location": "Multan, Pakistan",
//       "profilePictures": [
//         "https://i.pravatar.cc/300?img=50",
//         "https://i.pravatar.cc/300?img=51",
//         "https://i.pravatar.cc/300?img=52"
//       ]
//     },
//     {
//       "id": 7,
//       "fullName": "Bilal Hussain",
//       "profession": "Data Analyst",
//       "age": 29,
//       "email": "bilal.hussain@example.com",
//       "location": "Peshawar, Pakistan",
//       "profilePictures": [
//         "https://i.pravatar.cc/300?img=20",
//         "https://i.pravatar.cc/300?img=21",
//         "https://i.pravatar.cc/300?img=22"
//       ]
//     },
//     {
//       "id": 8,
//       "fullName": "Hira Shah",
//       "profession": "Digital Marketer",
//       "age": 22,
//       "email": "hira.shah@example.com",
//       "location": "Sialkot, Pakistan",
//       "profilePictures": [
//         "https://i.pravatar.cc/300?img=53",
//         "https://i.pravatar.cc/300?img=54",
//         "https://i.pravatar.cc/300?img=55"
//       ]
//     },
//     {
//       "id": 9,
//       "fullName": "Zain Raza",
//       "profession": "Mobile App Developer",
//       "age": 30,
//       "email": "zain.raza@example.com",
//       "location": "Rawalpindi, Pakistan",
//       "profilePictures": [
//         "https://i.pravatar.cc/300?img=23",
//         "https://i.pravatar.cc/300?img=24",
//         "https://i.pravatar.cc/300?img=25"
//       ]
//     },
//     {
//       "id": 10,
//       "fullName": "Noor Fatima",
//       "profession": "AI Engineer",
//       "age": 24,
//       "email": "noor.fatima@example.com",
//       "location": "Quetta, Pakistan",
//       "profilePictures": [
//         "https://i.pravatar.cc/300?img=56",
//         "https://i.pravatar.cc/300?img=57",
//         "https://i.pravatar.cc/300?img=58"
//       ]
//     }
//   ]

// // users.forEach(function(elem){
// //   console.log(elem)
// // })


// //   return (
// //     <>
// //     <One user='ayesha' />
// //     <div className='p-10'></div>
// //   { users.map(function(elem,idx){
// //     return <Card key={idx} name={elem.fullName} age={elem.age} profession={elem.profession} location={elem.location} photo={elem.profilePictures} />
// //    })}
// //    {/* <Card name="Arfa" age="21" city="Hafizabad" /> */}
// //     </>
// //   )
// // }


// // export default App

























// // import React from 'react'
// // import {useState} from 'react'

// // const App = () => {
// //   const [value, setvalue] = useState('');
// // function submit(e){
// //   e.preventDefault()
// //   console.log(value)
// //   setvalue('')
// // }
// //   return (
// //     <>
// //     <form onSubmit={(e)=> submit(e)}
// //      className='bg-white text-black p-10 h-100 m-10 rounded-lg'>
// //       <input value={value} onChange={(e)=> setvalue(e.target.value)}
// //       className='p-9 m-4 bg-pink-800 text-3xl rounded-lg mr-150 border-9 text-white' placeholder='Enter anything You want' type='text'></input>
// //    <button className='bg-purple-800 p-5 text-white ml-7 -mt-4 rounded-lg border-2 border-white' type='submit'>Submit</button>
// //     </form>
// //     </>
// //   )
// // }

// // export default App




// // counter

// // import React from 'react'
// // import {useState} from 'react'

// // const App = () => {
// //   const [counter, setcounter] = useState(1)
// //   return (
// //     <div class='text-3xl p-20'><h1>Counter Game</h1>
// //     <h2>Value is : {counter}</h2>
// //     <p>You can increment or decrement it</p>
// //     <button class='bg-white text-black border-2 border-black p-2 mr-3' onClick={()=> setcounter(counter+1)}>Increment</button>
// //     <button class='bg-white text-black border-5  border-red-300 p-2' onClick={()=> setcounter(counter-1)}>Decrement</button>
// //    {counter>20 && alert('number is too high')}
// //    {counter<0 && alert('number is too low')}
// //     </div>
// //   )
// // }

// // export default App

