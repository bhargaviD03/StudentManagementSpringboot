package StudentManagement.College.Entity;


import jakarta.persistence.*;

@Entity
@Table(name="Students")
public class Studententity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int serialno;
    private String id;
    private String name;
    private String department;
    private String password;

    public Studententity() {
    }

    public Studententity(int serialno, String id, String name, String department, String password) {
        this.serialno = serialno;
        this.id = id;
        this.name = name;
        this.department = department;
        this.password = password;
    }

    public int getSerialno() {
        return serialno;
    }

    public void setSerialno(int serialno) {
        this.serialno = serialno;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }
}
