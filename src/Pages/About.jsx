import React from 'react'

export default function About() {
    return (
        <>
            <div className="about py-5">
                <p className='title'>OUR US</p>
                <div className="aboutBody">
                    <div className="left">
                        <h3>Welcome to Job Finder – your trusted source for remote and on-site job listings across
                             various industries. Whether you're a fresh graduate or an experienced professional,
                              our platform is designed to connect you with the best job opportunities available.</h3>
                        <p className='h5'>Our mission is to make job hunting easy, fast, and accessible for everyone.
                         We gather high-quality job listings from trusted sources and present them in a user-friendly
                          interface.</p>
                        <button><a className="text-decoration-none" href="allJobs">VIEW OUR JOBS</a></button>
                    </div>
                    <div className="right">
                        <img src="OIP.jpg" alt="" />
                    </div>
                </div>
            </div>

        </>
    )
}
