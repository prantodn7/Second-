
import Contact from './Component/Contact'
import Cover from './Component/Cover'
import Footer from './Component/Footer'
import Getstart from './Component/Getstart'

import Residen from './Component/Residen'
import Value from './Component/Value'

function App() {


  return (
    <>
      <div >
        <Cover></Cover>
        <div className='max-w-7xl mx-auto'>
          <Residen></Residen>
          <Value></Value>
          <Contact></Contact>
          <Getstart></Getstart>
          <Footer></Footer>
        </div>
      </div>
    </>
  )
}

export default App
