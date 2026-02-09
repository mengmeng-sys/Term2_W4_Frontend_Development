
import Footer from './components/footer'
import Header from './components/Header'
import Main from './components/Main';
import './App.css'
function App(){
  return (
    <> 
     <div className='flex flex-col gap-10'>
        <Header/>
        <Main/>
        <Footer/>
     </div>
    </>
  );
}
export default App;