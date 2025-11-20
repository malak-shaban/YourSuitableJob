
import React, { useState, useEffect } from 'react';
import JobCard from '../Components/JobCard';
export default function AllJobs() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState('');
  /*-----------------------------------*/
  async function fetchJobs() {
    const res = await fetch('https://remotive.com/api/remote-jobs');
    const data = await res.json();
    setJobs(data.jobs);
  }
  /*---------------------*/
  async function searchJobs(value) {
    setSearch(value);
    if (value.trim() === '') {
      fetchJobs();
      return;
    }
    const res = await fetch(`https://remotive.com/api/remote-jobs?search=${value}`);
    const data = await res.json();
    setJobs(data.jobs);
  }
  useEffect(() => { fetchJobs(); }, []);
  /*------------------------*/
  return (
    <>
      <section className="allJobs py-5">
        <h2 className='title'>ALL <span>JOBS</span></h2>
        <div className="input">
          <input onChange={(e) => searchJobs(e.target.value)} type="text" placeholder="Search by name"
            value={search} className="searchInput" />
        </div>
        <div className="jobs">
          {
            jobs.slice(0, 28).map((ele) => (
              <JobCard key={ele.id} job={ele} />
            ))
          }
        </div>
      </section>
    </>
  )
}
