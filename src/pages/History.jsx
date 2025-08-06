import React, { useEffect, useState } from 'react'
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';
import { deleteResumeApi, getAllApi } from '../server/allApi';
import { MdDeleteForever } from "react-icons/md";

function History() {
  const [getData, setGetData] = useState([])
 

  const getResume = async () => {

    try {
      const result = await getAllApi()
      console.log(result);
      setGetData(result.data)

    } catch (error) {
      console.log(error);


    }



  }
 
    console.log(getData);



  useEffect(() => {
    getResume()
  }, [])

  const handleDelete = async(id)=>{
console.log(id);
try {
  const resulr = await deleteResumeApi(id)
  console.log(resulr);
  getResume()
  
} catch (error) {
  console.log(error);
  
  
}
  }

  

  return (
    <>
      <div className='py-3'>
        <h1 className='text-center '>Resume Downloaded history</h1>
        <div className='d-flex justify-content-end me-5'>
          <Link to={"/"}> <button className='btn btn-primary'>Back</button></Link>

        </div>
        
<div className="row  mt-3">

{
  getData?.length > 0 ? 
 ( getData?.map((items)=>(
          <div className="col-md-3 mb-3"><Card style={{ width: '100%' }}>
             
              <Card.Body>
                <div className='d-flex justify-content-between'>
                  <Card.Title>{items?.name}</Card.Title>
                  <span className='btn ' onClick={()=>handleDelete(items?.id)}><MdDeleteForever /></span>
                </div>
                <Card.Subtitle className="mb-2 text-muted">{items?.jobTitle}</Card.Subtitle>
                <Card.Title>{items?.courseName}</Card.Title>
                <Card.Subtitle className="mb-2 text-muted">{items?.college} |{items?.university} | 2025</Card.Subtitle>

              </Card.Body>
            </Card>
        </div>))): "no resume added"
}


      </div>      

          




      </div>

    </>

  )
}

export default History