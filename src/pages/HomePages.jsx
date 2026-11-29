import Hero from "../componentes/Hero"
import HomeCards from "../componentes/HomeCards"
import JobListing from "../componentes/JobListing"
import ViewAllJobs from "../componentes/ViewAllJobs"

const HomePages = () => {
  return (
    <>
        <Hero />
        <HomeCards />
        <JobListing isHome={true}/>
        <ViewAllJobs />
    </>
  )
}

export default HomePages