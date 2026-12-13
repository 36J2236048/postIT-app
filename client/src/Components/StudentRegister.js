const StudentRegister=()=>
{
    <Form>
    <FormGroup>
    <Label for="exampleStudentID">
      Student ID
    </Label>
    <Input
      id="studentID"
      name="studentID"
      placeholder="Enter Student ID... "
      type="text"
    />
  </FormGroup>

   <FormGroup>
    <Label for="exampleStudentName">
      Student Name
    </Label>
    <Input
      id="studentName"
      name="studentName"
      placeholder="Enter Student Name... "
      type="text"
    />
  </FormGroup>
  
  <FormGroup>
    <Label for="exampleEmail">
      Email
    </Label>
    <Input
      id="exampleEmail"
      name="email"
      placeholder="Enter yuor Email... "
      type="email"
    />
  </FormGroup>

  <FormGroup>
    <Label for="examplePassword">
      Password
    </Label>
    <Input
      id="examplePassword"
      name="password"
      placeholder="Enter your password... "
      type="password"
    />
  </FormGroup>
 
  <FormGroup>
    <Label for="exampleDate">
      Date Of Birth
    </Label>
    <Input
      id="exampleDate"
      name="date"
      placeholder="Enter your date of birth... "
      type="date"
    />
  </FormGroup>

  <label>Gender</label>
   <FormGroup check>
        <Input
          name="radio2"
          type="radio"
        />
        <Label check>
         Male
        </Label>
      </FormGroup>

      <FormGroup check>
        <Input
          name="radio2"
          type="radio"
        />
        <Label check>
         Female
        </Label>
      </FormGroup>

      <FormGroup>

    <Label for="examplephonenumber">
      Phone Number
    </Label>
    <Input
      id="phoneNumber"
      name="phoneNumber"
      placeholder="Enter Phone Number... "
      type="text"
    />
  </FormGroup>
  
</Form>

/* 
validation for the form:

import * as yup from 'yup';

const validationSchema = yup.object({
  // 1. Date of Birth Required and must not be a future date
  dateOfBirth: yup
    .date()
    .required('Date of Birth Required')
    .max(new Date(), 'Date of Birth must not be a future date'),

  // 2. Gender Required
  gender: yup
    .string()
    .required('Gender Required'),

  // 3. Phone Number Required and must contain exactly 8 digits
  phoneNumber: yup
    .string()
    .required('Phone Number Required')
    .matches(/^\d{8}$/, 'Phone Number must contain exactly 8 digits')
});
*/

}
export default StudentRegister;