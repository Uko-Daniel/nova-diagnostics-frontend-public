// pages/Home.js
import React from "react";
import "../styles/home.css";
import Hero from "../components/Hero";
import HomeCard from "../components/HomeCard";


const person_search = <svg width="47" height="42" viewBox="0 0 47 42" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M19.281 18.5119C16.7542 18.5119 14.5911 17.6122 12.7917 15.8128C10.9923 14.0134 10.0926 11.8504 10.0926 9.32357C10.0926 6.79678 10.9923 4.6337 12.7917 2.83432C14.5911 1.03494 16.7542 0.135254 19.281 0.135254C21.8078 0.135254 23.9709 1.03494 25.7703 2.83432C27.5697 4.6337 28.4694 6.79678 28.4694 9.32357C28.4694 11.8504 27.5697 14.0134 25.7703 15.8128C23.9709 17.6122 21.8078 18.5119 19.281 18.5119ZM19.281 13.9177C20.5444 13.9177 21.6263 13.4675 22.5268 12.567C23.4257 11.6681 23.8752 10.587 23.8752 9.32357C23.8752 8.06018 23.4257 6.97902 22.5268 6.08009C21.6263 5.17964 20.5444 4.72941 19.281 4.72941C18.0176 4.72941 16.9364 5.17964 16.0375 6.08009C15.137 6.97902 14.6868 8.06018 14.6868 9.32357C14.6868 10.587 15.137 11.6681 16.0375 12.567C16.9364 13.4675 18.0176 13.9177 19.281 13.9177ZM44.7789 44.9283L37.4281 37.5776C36.6241 38.0371 35.7627 38.4199 34.8439 38.7262C33.925 39.0325 32.9488 39.1856 31.9151 39.1856C29.0437 39.1856 26.6026 38.181 24.5919 36.1718C22.5827 34.1611 21.5781 31.7201 21.5781 28.8487C21.5781 25.9774 22.5827 23.5364 24.5919 21.5257C26.6026 19.5165 29.0437 18.5119 31.9151 18.5119C34.7865 18.5119 37.2275 19.5165 39.2383 21.5257C41.2475 23.5364 42.2521 25.9774 42.2521 28.8487C42.2521 29.8824 42.0989 30.8587 41.7926 31.7775C41.4863 32.6964 41.1035 33.5578 40.6441 34.3617L47.9948 41.7124L44.7789 44.9283ZM31.9151 34.5914C33.523 34.5914 34.8822 34.0363 35.9924 32.9261C37.1027 31.8158 37.6578 30.4567 37.6578 28.8487C37.6578 27.2408 37.1027 25.8817 35.9924 24.7714C34.8822 23.6612 33.523 23.106 31.9151 23.106C30.3071 23.106 28.948 23.6612 27.8377 24.7714C26.7274 25.8817 26.1723 27.2408 26.1723 28.8487C26.1723 30.4567 26.7274 31.8158 27.8377 32.9261C28.948 34.0363 30.3071 34.5914 31.9151 34.5914ZM0.904144 36.8885V30.5141C0.904144 29.2125 1.22957 28.0065 1.88041 26.8962C2.53126 25.786 3.43096 24.9437 4.57951 24.3694C6.53205 23.374 8.73345 22.5318 11.1837 21.8427C13.6339 21.1535 16.3522 20.809 19.3384 20.809C18.879 21.4981 18.487 22.2347 18.1623 23.0188C17.8361 23.8044 17.5773 24.6183 17.3859 25.4606C15.0888 25.652 13.0405 26.044 11.2411 26.6367C9.44172 27.2308 7.92946 27.8533 6.70434 28.5042C6.32149 28.6956 6.02516 28.9728 5.81536 29.3357C5.60402 29.7002 5.49836 30.093 5.49836 30.5141V32.2944H17.3859C17.5773 33.1366 17.8361 33.9406 18.1623 34.7063C18.487 35.472 18.879 36.1994 19.3384 36.8885H0.904144Z" fill="white"/>
</svg>


const Home = () => {
  return (
    <div className="body">
      <Hero>
      </Hero>
      <section className="p-6">
        <div className="ourService">
        <h1 className=" font-bold mb-4 text-center">Our Services</h1>
        <h6 className="mb-4 text-center">Efficient and precise handling of molecular laboratory tests (DNA/RNA) and diagnostics.<br></br>
Accurate and reliable results regarding Haematology, Microbiology and others.<br></br>
Providing accurate and detailed interpretations of medical imaging studies.</h6>
        </div>
        <div id="cardSection" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Replace with dynamic categories later */}
          <div id="homecard1"><HomeCard buttonPath={"/book-test"} title="Book a test" description="Schedule a test at the convenience of your home"/></div>
          <div id="homecard2"><HomeCard icon = {person_search} buttonPath= {""} title="Speak With A Doctor" description="Easily browse our affiliated specialists and choose the right one for your needs"
          buttonClass={"buttonClass"}/></div>
          <div id="homecard3"><HomeCard title="Our Free Services" description="Explore the free services we offer to help you stay healthy"/></div>
        </div>
      </section>

      {/*<section className="p-6 doctors">
        <div className="ourSpecialists">
        <h1 className=" font-bold mb-4 text-center">Choose Your Specialist Doctor</h1>
        <h6 className="mb-4 text-center">Explore our panel of trusted specialists across various fields.
        <br></br>Select a doctor to learn more about their expertise and schedule your consultation
         <strong>TODAY</strong>.</h6>
        </div>
        <div id="cardSection2" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Replace with dynamic categories later }
          <div><DoctorCard name = "Dr. Amelia Thorton, MD" portrait={Doctor1}/></div>
          <div><DoctorCard name = "Dr. Priya Choudhary, MD" portrait={Doctor2} specialty={"Oncologist"}
          description={"Dr. Choudhary combines precision medicine with innovative therapies, such as immunotheraoy and gene therapy. She advocates for holistic care, addressing both physical and emotional challenges faced by cancer patients."}/></div>
          <div><DoctorCard name = "Dr. Rafael Morales, MD" portrait={Doctor3} specialty={"Cardiologist"}
          description={"Dr. Morales is an expert in non-invasive diagnostics and interventional cardiology. He has led multiple studies on the prevention of heart disease in younger populations. His empathetic approach ensures patients are actively involved in managing their health."}/></div>
          <div><DoctorCard name = "Dr. Markus Fischer, MD" portrait={Doctor4} specialty={"Orthopedic Surgeon"}
          description={"Known for his meticulous surgical techniques, Dr. Fischer has helped hundreds of athletes and patients regain mobility. He incorporates the latest advancements in minimally invasive surgery and robotic-assisted procedures."}/></div>
          <div><DoctorCard name = "Dr. Aisha Bello, MD" portrait={Doctor5} specialty={"Pediatrician"}
          description={"Dr. Bello is a leading advocate for preventive healthcare in children. She has extensive experience in managing chronic illnesses like asthma and diabetes in kids. Her friendly demeanor creates a nurturing environment for her young patients."}/></div>
          <div><DoctorCard name = "Dr. Ethan Patel, MD" portrait={Doctor6} specialty={"Dermatologist"}
          description={"Dr. Patel excels in aesthetic dermatology and laser treatments, offering personalized plans to enhance skin health. He is widely published on the topic of skin aging and pigmentation disorders."}/></div>
        </div>
      </section>*/}
    </div>
  );
};

export default Home;