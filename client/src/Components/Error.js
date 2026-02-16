import { useSelector } from "react-redux"
import Alert from 'react-bootstrap/Alert';

const Error = () => {
    const error=useSelector(state=>state.ErrorReducer)
  return (
    <div>
      {
        error.map((el,i,t)=> <Alert variant="danger">
          {el.msg}
        </Alert>)
      }
    </div>
  )
}

export default Error
