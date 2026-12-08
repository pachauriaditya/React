import React from 'react'

// function Card(props) { // we can pass props as an argument to the Card component to access the data passed from the parent component (App.jsx)

// function Card(college = "Default College", someObj = {}, someArr = []) { // we can also destructure the props object to access the data directly and we can also give default values


function Card(college, someObj, someArr) { // we can also destructure the props object to access the data directly
    
   // console.log("props", props); // This will log the props passed to the Card component
    
   //console.log(props.college); we can access the props using dot notation 
   

    return (

        <div className="w-60 flex flex-col rounded-xl bg-black text-white min-h-[19rem]">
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
      </div>

    )
}

export default Card
