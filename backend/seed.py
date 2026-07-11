import random
import uuid
from app.core.database import engine, SessionLocal
from app.models.base import Base
from app.models import Department, Faculty, Subject, Room, Timetable

def seed_data():
    # Initialize Database Schema
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    # Clear existing data just in case
    db.query(Timetable).delete()
    db.query(Room).delete()
    db.query(Subject).delete()
    db.query(Faculty).delete()
    db.query(Department).delete()
    db.commit()

    # 1. Departments (2)
    dept1 = Department(department_id=str(uuid.uuid4()), department_name="Computer Science", department_code="CSE", hod_name="Dr. Alan Turing")
    dept2 = Department(department_id=str(uuid.uuid4()), department_name="Electronics", department_code="ECE", hod_name="Dr. Claude Shannon")
    db.add_all([dept1, dept2])
    db.commit()
    db.refresh(dept1)
    db.refresh(dept2)

    # 2. Subjects (8)
    subjects = [
        Subject(subject_id=str(uuid.uuid4()), subject_name=f"CS Subject {i}", subject_code=f"CS10{i}", department_id=dept1.department_id, semester=3, credits=3) for i in range(1, 5)
    ] + [
        Subject(subject_id=str(uuid.uuid4()), subject_name=f"ECE Subject {i}", subject_code=f"EC10{i}", department_id=dept2.department_id, semester=3, credits=3) for i in range(1, 5)
    ]
    db.add_all(subjects)
    db.commit()

    # 3. Faculty (10)
    faculty = [
        Faculty(faculty_id=str(uuid.uuid4()), faculty_name=f"CS Faculty {i}", email=f"csfac{i}@example.com", department_id=dept1.department_id, designation="Professor") for i in range(1, 6)
    ] + [
        Faculty(faculty_id=str(uuid.uuid4()), faculty_name=f"ECE Faculty {i}", email=f"ecefac{i}@example.com", department_id=dept2.department_id, designation="Professor") for i in range(1, 6)
    ]
    db.add_all(faculty)
    db.commit()

    # 4. Rooms (15)
    rooms = [
        Room(room_id=str(uuid.uuid4()), room_number=f"Room {i}", building="Main Block", room_type="Classroom", capacity=60) for i in range(101, 116)
    ]
    db.add_all(rooms)
    db.commit()

    # 5. Timetable (1 weekly, let's create a few schedule entries)
    days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]
    timetables = []
    
    # Just creating a generic weekly timetable mapped to first CS faculty, room, and subject
    fac = faculty[0]
    sub = subjects[0]
    rm = rooms[0]
    for day in days:
        t = Timetable(
            timetable_id=str(uuid.uuid4()),
            department_id=dept1.department_id,
            semester=3,
            section="A",
            subject_id=sub.subject_id,
            faculty_id=fac.faculty_id,
            room_id=rm.room_id,
            day=day,
            start_time="09:00",
            end_time="10:00",
            status="Active"
        )
        timetables.append(t)
    
    db.add_all(timetables)
    db.commit()

    print("Seed data successfully added!")
    db.close()

if __name__ == "__main__":
    seed_data()
