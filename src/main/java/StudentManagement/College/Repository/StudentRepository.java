package StudentManagement.College.Repository;

import StudentManagement.College.Entity.StudentEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface StudentRepository extends JpaRepository<StudentEntity,Integer> {
    Optional<StudentEntity> findById( int id);
}
