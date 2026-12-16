package StudentManagement.College.Service;


import StudentManagement.College.DTO.Studentdto;
import StudentManagement.College.Entity.Studententity;
import StudentManagement.College.Repository.Studentrepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class Studentservice {

    @Autowired
    private Studentrepository repository;

    public String RegisterLogic(Studentdto dto){
        Studententity register = new Studententity();

        register.setId(dto.getId());
        register.setName(dto.getName());
        register.setDepartment(dto.getDepartment());
        register.setPassword(dto.getPassword());

        repository.save(register);
        return "Student Registered Successfully";
    }

    public List<Studententity> getAllStudents(){
        return repository.findAll();
    }

    public List<Studententity> getStudentById(){
        return repository.findAllById();
    }

}
