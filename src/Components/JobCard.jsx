import React from 'react'
import { Link } from 'react-router-dom';

export default function JobCard(props) {
    let { job } = props;
    return (
        <>
            <div className="jobCard">
                <img className='pb-3' src={job.company_logo} alt={job.company_name} />
                <div className="card-body">
                    <h3 className='h5 pb-2'>{job.title.split(' ').slice(0, 3).join(' ')}</h3>
                    <h6 className='mb-0'><strong>company name:</strong>{job.company_name.split(' ').slice(0, 2).join(' ')}</h6>
                    <p className='mb-0'><strong>Type:</strong> {job.job_type || 'N/A'}</p>
                    <p className='mb-0'> <strong>Location:</strong> {job.candidate_required_location.split(' ').slice(0, 4).join(' ')}</p>

                    <button className="btn mt-4">
                        <Link to={`/job/${job.id}`}>VIEW DETAILS</Link>
                    </button>
                </div>
            </div>

        </>
    )
}

