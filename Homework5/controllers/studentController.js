const Student = require('../models/studentModel')
const sea = require("node:sea");

//Helper functions
function errorCheck(fname, lname, major, gpa){
    const errors = {}
    if(!fname || !fname.trim())
        errors.fname = "Field is required";
    if(!lname || !fname.trim())
        errors.lname = "Field is required";
    if(major && major.length > 20)
        errors.major = "Major must be less than 20 characters";
    if(gpa){
        const numGpa = Number(gpa);
        if(numGpa > 5 || numGpa < 0){
            errors.gpa = "GPA must be between 0 and 5";
        }
    }
    return errors;
}

function scrub({ FirstName, LastName, Major, GPA }) {
    return {
        FirstName: String(FirstName ?? '').trim(),
        LastName: String(LastName ?? '').trim(),
        Major: String(Major ?? '').trim(),
        GPA: Number(GPA).toPrecision(2) || null
    };
}
//--------------------------------------------------
//Route commands

exports.listAllStudents = async (req, res, next) => {
    try{
        const search = req.query.q;
        let studentData = await Student.findAll()
        if(search)
            studentData = await Student.findAll({q: search})
        res.status(200).render('home', {
            title: 'Students',
            students: studentData
        })
    }
    catch (error) {
        console.error(error);
        next(error);
    }
}

exports.getNewStudentForm = (req, res) => {
    res.status(200).render('studentForm',{
        title: "Add Student",
        mode: "create",
        student: {FirstName: '', LastName: '', Major: '', GPA: ''},
        action: '/students?_method=POST',
        submitLabel: 'Add Student',
    });
};

exports.getEditStudentForm = async (req, res, next) => {
    try{
        const id = Number(req.params.id);
        if(!Number.isInteger(id) || id <= 0)
            return res.status(400).send("Invalid ID");

        const student = await Student.findById(id);
        if(!student)
            return res.status(404).send("Student not found");

        res.status(200).render('studentForm',{
            title: `Edit Student #${id}`,
            mode: "edit",
            student,
            action: `/students/${id}?_method=PUT`,
            submitLabel: 'Edit Student',
        });
    }
    catch(error){
        next(error);
    }
};

exports.getStudent = async (req, res, next) => {
    try{
        const id = Number(req.params.id);
        if(!Number.isInteger(id) || id <= 0)
            return res.status(400).send('Invalid ID');

        const studentObj = await Student.findById(id);
        if(!studentObj)
            return res.status(404).send('Student Not Found');

        res.render('student', {title: "Student", student: studentObj});
    }
    catch(error){
        next(error);
    }
};

exports.createStudent = async (req, res, next) => {
    try {
        const { FirstName, LastName, Major, GPA } = scrub(req.body);
        const errors = errorCheck(FirstName, LastName, Major, GPA);
        if(Object.keys(errors).length > 0){
            return res.status(400).render('studentForm', {
                title: "Add Student",
                errors,
                student: {FirstName, LastName, Major, GPA},
                submitLabel: 'Add Student',
            })
        }
        // const vars = {FirstName, LastName, Major, GPA};
        const id = await Student.create({FirstName, LastName, Major, GPA});
        res.redirect(`/students/${id}`);
    }
    catch (error) {
        next(error);
    }
}

exports.updateStudent = async (req, res, next) => {
    try{
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0)
            return res.status(400).send('Invalid id');

        const {FirstName, LastName, Major, GPA} = scrub(req.body);
        const updatedStudent = await Student.updateById(id, {FirstName, LastName, Major, GPA});
        if(!updatedStudent)
            return res.status(404).send("Student not found");
        res.redirect(`/students/${id}`);
    }
    catch(error){
        next(error);
    }
};

exports.destroyStudent = async(req, res, next) => {
    try{
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0)
            return res.status(400).send('Invalid id');

        const deleted = await Student.deleteById(id);
        if(!deleted)
            return res.status(404).send("Student not found");
        res.redirect('/');
    }
    catch(error){
        next(error);
    }
};
