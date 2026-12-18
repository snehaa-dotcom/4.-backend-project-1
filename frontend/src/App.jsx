import {BrowserRouter as Router, Routes , Route} from 'react-router-dom'
import Createpost from './pages/createpost'
import Feed from './pages/feed'

const App = () =>{
  return (
   <Router>
    <Routes>
      <Route path='/create-post' element={<Createpost/>} />
       <Route path='/feed' element={<Feed/>} />
      
    </Routes>
   </Router>
  )
}
export default App

