import {useState} from 'react'
import reactLogo from './assets/react.svg'
import './App.css'
import Card from './components/card'

function App() {
  const [count, setCount] = useState(0)
  
  let myObj = {
    username : "Virat Kohli",
    age : 38
  }

  let myArr = ["Virat", "Rohit", "Dhoni", "Jadeja"]

  return (
    <>
      {/* JSX uses className instead of class */}
      <h1 className="bg-green-500 text-white p-4 rounded-lg">
        Tailwind Test
      </h1>

      {/* <div className="flex flex-col items-center p-7 rounded-2xl">
        <div>
          <img
            className="size-48 shadow-xl rounded-md object-cover"
            src="https://images.pexels.com/photos/12993550/pexels-photo-12993550.jpeg"
            alt="Mountains near the beach"
          />
        </div>

        <div className="flex flex-col items-center mt-4">
          <span className="font-bold">Class Warfare</span>
          <span>The Anti-Patterns</span>

          <span className="flex gap-2">
            <span>No. 4</span>
            <span>·</span>
            <span>2025</span>
          </span>
        </div>
      </div> */}

      {/* <div className="w-60 flex flex-col rounded-xl bg-black text-white min-h-[19rem]">
        <div>
          <img
            src="https://cdn.vox-cdn.com/thumbor/ZkmdkuJUTLgJh96_FWQ5zweGGxo=/1400x1400/filters:format(jpeg)/cdn.vox-cdn.com/uploads/chorus_asset/file/23084330/bored_ape_nft_accidental_.jpg"
            alt="test"
            className="object-cover object-center rounded-t-xl"
          />
        </div>

        <div className="flex flex-col py-3 px-3 pb-10">
          <div className="flex justify-between">
            <h1 className="font-bold">Bored ape nft accidental</h1>
            <h1>Price</h1>
          </div>

          <div className="flex justify-between">
            <p>#345</p>
            <p>0.01</p>
          </div>
        </div>
      </div> */}

      <Card college = "UIT" someObj = {myObj} someArr = {myArr}/>
      
    </>

  )
}

export default App