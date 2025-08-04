import { useState } from 'react'
import './App.css'
import axios from 'axios'
import * as XLSX from 'xlsx'

function App() {

  const [msg, setmsg] = useState("")
  const [status, setstatus] = useState(false)
  const [emailList, setemailList] = useState([])


  function handlemsg(event) {
    setmsg(event.target.value)
  }

  function handlefile(event) {

    const file = event.target.files[0]
    const reader = new FileReader()             //1.excel ahh read pann fileReader use pannanum and adhoda andha file endha format la read pannanum nu next step la sollanum

    reader.onload = function (event) {            //3.reader file ahh load panni vachikum adhu oru event ahh tharum
      const data = event.target.result
      // console.log(data)                   read pandramathei irukathu so readabale ahh mathanum

      const workbook = XLSX.read(data, { type: "binary" }) //4.readable ahh matha xlsx use panni data va read pannikalam
      // console.log(workbook)

      const sheetname = workbook.SheetNames[0]
      const worksheet = workbook.Sheets[sheetname]
      // console.log(worksheet)               // thani thaniya irukum adha ootuka iruka json formate use pannanum

      const emailList = XLSX.utils.sheet_to_json(worksheet, { header: "A" })  //5.json format la matha, adhula header la A mattum json ahh mathanum
      // console.log(emailList)                  // idhula oru aary kedaikum adhula na kudutha emails mattum show aagum
      const totalemail = emailList.map(function (item) { return item.A })
      console.log(totalemail)
      setemailList(totalemail)

    }

    reader.readAsBinaryString(file)           //2.


  }

  function send() {
    setstatus(true)
    axios.post("http://localhost:5000/sendmail", { msg:msg,emailList:emailList })
      .then(function (data) {
        if (data.data == true) {
          alert("Email send Successfully")
          setstatus(false)
        }
        else {
          alert("Email Failed")
        }
      }
      )
  }


  return (

    <>
      <div className='bg-[url("/images/mail3.jpg")] bg-cover bg-center bg-no-repeat fixed top-0 left-0 w-full h-full overflow-hidden'></div>

      <div className='absolute text-white text-center top-24 left-60'>
        <h1 className='text-3xl font-medium text-center text-black'>BulkMail</h1>
      </div>

      <div className='text-white text-center '>
        <h1 className='absolute font-medium text-center top-40 text-black'>We can help your business with sending multiple emails at once</h1>
      </div>

      <div className='text-white text-center absolute top-52 left-60'>
        <h1 className=' font-medium text-center top-48 text-black'>Drag and Drop</h1>
      </div>

      <div className='flex flex-col text-black px-5 py-3'>
        <textarea onChange={handlemsg} value={msg} className='absolute top-64 left-24 w-[30%] h-36 border border-black rounded-md py-3 px-3' placeholder='Enter the email text...'></textarea>
      </div>

      <div>
        <input type="file" onChange={handlefile} className=' absolute border-2 border-black border-dashed bottom-40 left-36 px-1 py-1' />
      </div>

      <p className='absolute bottom-24 text-2xl font-medium left-40'>Total Emails in the file: {emailList.length}</p>
      <button onClick={send} className='absolute bg-blue-950 px-2 py-2 text-white font-medium rounded-md w-fit bottom-11 left-64'>{status ? "Sending..." : "Send"}</button>
    </>
  )
}

export default App
