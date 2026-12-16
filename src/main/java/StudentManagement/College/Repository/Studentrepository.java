package StudentManagement.College.Repository;

import StudentManagement.College.Entity.Studententity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;


@Repository
public interface Studentrepository extends JpaRepository<Studententity,Integer> {
}
