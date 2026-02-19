import React, { useState } from 'react';
import {NavLink} from "react-router-dom"

function Contact() {

    const maxChars = 300;
    const [studentName, setStudentName] = useState('');
    const [email, setEmail] = useState('');
    const [date, setDate] = useState(new Date().toLocaleDateString());
    const [message, setMessage] = useState('');

    const [studentNameError, setStudentNameError] = useState(false);
    const [emailError, setEmailError] = useState(false);
    const [messageError, setMessageError] = useState(false);

    const [submitted, setSubmitted] = useState(false);

    const charCount = message.length;

    const handleSubmit = (event) => {
        event.preventDefault();
        let valid = true;
        if(!studentName.trim()){
            setStudentNameError(true);
            valid = false;
        }
        else{
            setStudentNameError(false);
        }

        if(!email.trim()){
            setEmailError(true);
            valid = false;
        }
        else{
            setEmailError(false)
        }

        if(!message.length){
            setMessageError(true);
            valid = false;
        }
        else{
            setMessageError(false);
        }

        if(!valid){
            setSubmitted(false);
            return;
        }
        setSubmitted(true);
    }

    return (
        <div className='container'>
            <br/>
            <h2>Contact</h2>
            <NavLink
                to='/'
                end
            > &larr; Back to Home</NavLink>
            <form onSubmit={handleSubmit}>
                <div className="form-group mt-1">
                    <label htmlFor="StudentName">Student Name: </label>
                    <input type="text"
                           className={studentNameError ? "form-control border-danger" : "form-control"}
                           placeholder="Your full name"
                           value={studentName}
                           onChange={(e) => setStudentName(e.target.value)}/>
                    {studentNameError &&
                        <small id="nameError" className="form-text text-danger">Name is required.</small>}
                </div>
                <div className="form-group mt-1">
                    <label htmlFor="email">Email: </label>
                    <input
                        type='text'
                        placeholder="someone@website.com"
                        className={emailError ? "form-control border-danger" : "form-control"}
                        id="email"
                        onChange={(e) => setEmail(e.target.value)}/>
                    {emailError && <small id="emailHelp" className="form-text text-danger">Email is required.</small>}
                </div>
                <div className="form-group mt-1">
                    <label htmlFor="Date">Date: </label>
                    <input
                        type="text"
                        value={date}
                        readOnly={true}
                        className="form-control"
                        id="Date"/>
                </div>
                <div className="form-group mt-1">
                    <label htmlFor="Message">Message: </label>
                    <textarea rows='3'
                              id="Message"
                              placeholder="Leave a message for us!"
                              value={message}
                              className={messageError ? "form-control border-danger" : "form-control"}
                              onChange={(e) => {
                                  const value = e.target.value;
                                  if(value.length <= maxChars){
                                      setMessage(value);
                                      setMessageError(false);
                              }}}/>
                    {messageError && <div className='form-text text-danger text-sm'> Message is required</div>}
                    {charCount > maxChars && <div className='form-text text-danger text-sm'> Message too long</div>}
                    <small id='charCount' className='form-text text-muted'>{charCount} / {maxChars} characters</small>
                </div>
                < br/>
                <button type="submit" className="btn btn-primary">Submit Contact Info</button>
            </form>
            {submitted && (
                <div className='container container-md bg-success mt-1'>
                    <h3>Submission Summary</h3>
                    <div><b>Name: </b>{studentName}</div>
                    <div><b>Email: </b>{email}</div>
                    <div><b>Date: </b>{date}</div>
                    <div><b>Message: </b>{message}</div>
                </div>
            )}
        </div>
    );
}

export default Contact;
