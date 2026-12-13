//import * from yup means export everything from yup library.
//yup library is for validaiton.
import * as yup from "yup";
//we should to create object for all the validation that we will specify it.
/*beacuse to tell yup where to navigate in the form inputs,
If we clearly write object and then we write validation 
for each input in our form then the validation of yup works
without it it will not work*/ 
export const userSchemaValidation = yup.object().shape({
name:yup.string().required("Must input name"),
email:yup.string().email("Must be an email")
.required("Email is required"),
password:yup.string().min(4).max(20)
.required("Password is required"),
confirmPassword:yup.string().
oneOf([yup.ref("password"), null], "Password don't Match")
.required("Confirm Password is required"),
});