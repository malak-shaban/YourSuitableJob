import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

export default function SingleJob() {
  const { id } = useParams();
  const [job, setJob] = useState(null);

  async function fetchJob() {
    const res = await fetch('https://remotive.com/api/remote-jobs');
    const data = await res.json();
    const foundJob = data.jobs.find((j) => j.id.toString() === id);
    setJob(foundJob);
  }

  useEffect(() => {
    fetchJob();
  }, []);

  if (!job) return <p>Loading...</p>;

  return (
    <>
      <div className="jobDetails my-5">
        <div className="right">
          <img src={job.company_logo} alt={job.company_name} />
        </div>

        <div className="left">
          <h1>{job.title}</h1>

          <div className="info">
            <p><strong>Company:</strong> {job.company_name}</p>
            <p><strong>Location:</strong> {job.candidate_required_location}</p>
            <p><strong>Type:</strong> {job.job_type || 'N/A'}</p>
            {job.salary && <p><strong>Salary:</strong> {job.salary}</p>}
            <p><strong>Category:</strong> {job.category}</p>
            <p><strong>Posted:</strong> {new Date(job.publication_date).toLocaleDateString()}</p>
          </div>

          <section className="description">
            <h2>Description:</h2>
            <div dangerouslySetInnerHTML={{ __html: job.description }} />
          </section>

          <div className="buttons">
            <a href={job.url} target="_blank">
              <button>Apply Now</button>
            </a>
            <button>
              <Link to="/AllJobs">Back to all jobs</Link>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
