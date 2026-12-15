package StudentManagement.College.Controller;


import StudentManagement.College.DTO.StudentDto;
import StudentManagement.College.Service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin // to connect frontend url to backend
@RequestMapping("/api") //
public class StudentController {

    @Autowired
    private StudentService studentService;
    @PostMapping("/register")
    public String RegisterLogic(@RequestBody StudentDto studentDto){
        return studentService.RegisterLogic(studentDto);
    }

}
