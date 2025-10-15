import React from 'react'
import { Link } from 'react-router-dom'

function LandingPage() {
  return (
    <>
      <section style={{ width: "100%", overflowX: "hidden", height: "450px", backgroundImage: "url('https://img.freepik.com/free-photo/startup-hr-worker-identifying-right-candidates-job-opening-reviewing-resume_482257-125564.jpg?semt=ais_incoming&w=740&q=80')", backgroundAttachment: "fixed", backgroundSize: "cover" }}>
        <div className="row pt-5">
          <div className="col-12 col-md-4"></div>
          <div className="col-12 col-md-4 border py-5 rounded my-5 text-center" style={{ backgroundColor: "white" }}>
            <h2>Designed to get hired.</h2>
            <h4>Your skills, your story, your next job — all in one.</h4>
            <Link to={"/resume"}><button className='btn btn-primary'>Make Your Resume</button></Link>
          </div>
          <div className="col-12 col-md-4"></div>
        </div>
      </section>

      {/* Tools */}
      <section>
        <h1 className='text-center p-5'>Tools</h1>
        <div className="row align-items-center">
          <div className="col-12 col-md-6 px-5">
            <h4>Resume</h4>
            <p> Create unlimited new resumes and easily edit them afterwards.</p>
            <h4>Cover Letters</h4>
            <p>Easily write professional cover letters.</p>
            <h4>Jobs</h4>
            <p>Automatically receive new and relevant job postings.</p>
            <h4>Applications</h4>
            <p>Effortlessly manage and track your job applications in an organized manner.</p>
          </div>
          <div className="col-12 col-md-6">
            <img src="https://cdn-images.zety.com/images/zety/landings/builder/resume-builder-jumbotron-image@3x.png" alt="tools-img" className='w-50 ms-5' />
          </div>
        </div>
      </section>

      {/*  */}
      <section style={{ width: "100%", overflowX: "hidden", height: "450px", backgroundImage: "url('https://www.icu.ac.jp/en/assets/img/academics/ph_gs_ma_01.jpg')", backgroundAttachment: "fixed", backgroundSize: "cover" }}>

      </section>

      {/*  */}

      <section className='p-5'>
        <h1 className='text-center'>Testimony</h1>
        <div className='row align-items-center'>
          <div className="col-12 col-md-6 p-5">
            <h1>Trusted by professionals worldwide.</h1>
            <p> At LiveCareer, we don't just help you create résumés — we help you land the job. Whether you're a seasoned professional or just starting out, our tools are designed to get results.</p>

            <p> In fact, users who used LiveCareer reported getting hired an average of 48 days faster.</p>

            <p>Join thousands of job-seekers who’ve fast-tracked their careers with a résumé that truly stands out.</p>

          </div>
          <div className="col-12 col-md-6 ">
            <div className="row mb-2 mt-5">
              <div className="col-3">
                <img className='w-100' src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png" alt="" />
              </div>
              <div className="col-3">
                <img className='w-100' src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png" alt="" />
              </div>
              <div className="col-3">
                <img className='w-100' src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png" alt="" />
              </div>
              <div className="col-3">
                <img className='w-100' src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid3.png" alt="" />
              </div>
            </div>
            <div className="row mb-2">
              <div className="col-3">
                <img className='w-100' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRErnUXTTuBu-u9jafBd-ESyMwCxe0IP5ZXJw&s" alt="" />
              </div>
              <div className="col-3">
                <img className='w-100' src="https://cms-assets.tutsplus.com/uploads/users/810/profiles/19338/profileImage/profile-square-extra-small.png" alt="" />
              </div>
              <div className="col-3">
                <img className='w-100' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7MIK6s--5K3qB5E9AZ2uYAeIiBLJ9tTyRgPpl2V5V0CtKluyaa2TpINXGn4nqhWZ1Cco&usqp=CAU" alt="" />
              </div>
              <div className="col-3">
                <img className='w-100' src="https://cdn.prod.website-files.com/5acbade025bf414429d95430/67999bca9a73ea34f5a4516a_1693491685456.webp" alt="" />
              </div>
            </div>
            <div className="row">
              <div className="col-3">
                <img className='w-100' src="https://assets.mobileworldlive.com/wp-content/uploads/2015/10/16130048/Dorsey-iamge.png" alt="" />
              </div>
              <div className="col-3">
                <img className='w-100' src="https://www.unsw.edu.au/content/dam/images/medicine-health/population-health/headshots/2022-07-med-pop-health/2022-08-tewodros-profile.cropimg.width=335.crop=square.jpg" alt="" />
              </div>
              <div className="col-3">
                <img className='w-100' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStBOpXLRdkrhmgAspWARrNLpz2wRwNDR9Il3INDG2Sipyr7r8CEaeeW9uZop7t5FFVSO8&usqp=CAU" alt="" />
              </div>
              <div className="col-3">
                <img className='w-100' src="https://img.freepik.com/premium-photo/user-profile-png-professional-businesswoman-sticker-transparent-background_53876-1048904.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
              </div>
            </div>
          </div>

        </div>
      </section>


    </>
  )
}

export default LandingPage