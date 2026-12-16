package StudentManagement.College.Controller;


import StudentManagement.College.DTO.Studentdto;
import StudentManagement.College.Service.Studentservice;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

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
}
