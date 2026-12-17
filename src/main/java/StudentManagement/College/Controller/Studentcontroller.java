package StudentManagement.College.Controller;


import StudentManagement.College.DTO.Studentdto;
import StudentManagement.College.Entity.Studententity;
import StudentManagement.College.Service.Studentservice;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin
@RequestMapping("/api")
public class Studentcontroller {

    @Autowired
    private Studentservice service;
    @PostMapping("/register")
    public String postRegisterLogic(@RequestBody Studentdto dto){

        return service.RegisterLogic(dto);
    }

    @GetMapping("/all")
    public List<Studententity> AllStudents(){
        return service.getAllStudents();
    }

    @GetMapping("/id/{id}")
    public Studententity studentId(@PathVariable String id) {
        return service.getStudentById(id);
    }
        @PostMapping("/login")
        public String postLogin(@RequestBody Studentdto dto){
            return service.LoginLogic(dto);
        }
    }

