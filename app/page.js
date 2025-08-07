import Navbar from "./component/Navbar"
import HomeSection from "./component/HomeSection"
import AboutSection from "./component/AboutSection"
import SkillSection from "./component/SkillSection"
import EducationSection from "./component/EducationSection"
import ExperienceSection from "./component/ExperienceSection"
import ContactSection from "./component/ContactSection"
import Footer from "./component/Footer"
export default function HomePage() {
  return (
    <div>
      <Navbar />
      <HomeSection/>
      <AboutSection/>
      <SkillSection/>
      <EducationSection/>
      <ExperienceSection/>
      <ContactSection/>
      <Footer/>
    </div>
  )
}
