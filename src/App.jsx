import Navbar from './componentes/Navbar'
import Hero from './componentes/Hero'
import HomeCards from './componentes/HomeCards'
import JobListing from './componentes/JobListing'
import ViewAllJobs from './componentes/ViewAllJobs'

const App = () => {
  return (
    <>
      <Navbar />
      <Hero titulo={"Conviértete en un Desarrollador de React"} subtitulo={"Encuentra el trabajo de React que se ajuste a tus habilidades y necesidades"} />
      <HomeCards />
      <JobListing />
      <ViewAllJobs />
    </>
  )
}

export default App