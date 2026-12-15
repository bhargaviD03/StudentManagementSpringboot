package StudentManagement.College.Service;

import StudentManagement.College.DTO.StudentDto;
import StudentManagement.College.Entity.StudentEntity;
import StudentManagement.College.Repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class StudentService {
    @Autowired
    private StudentRepository studentRepository;

    public String RegisterLogic(StudentDto studentDto) {
        StudentEntity savedata = new StudentEntity(studentDto.getId(), studentDto.getName(), studentDto.getAge(), studentDto.getEmail(), studentDto.getDepartment());

        studentRepository.save(savedata);
        return "Data Stored Successfully";

    }
}
