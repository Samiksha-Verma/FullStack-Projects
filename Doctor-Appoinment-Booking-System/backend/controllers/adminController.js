

//api for adding doctor
const addDoctor = async (req, res) =>{
    console.log("hii")
    try {
     const {name, email, password, speciality, degree, experience, about, fees, address } = req.body;
     console.log("hii")

     const imageFile = req.file;

    }catch (err){
     console.log(err)

    }
}

export {addDoctor}