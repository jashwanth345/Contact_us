# Contact_us
# Contact Us Web Application

A modern and responsive **Contact Us Web Application** built using **Spring Boot, Spring Data JPA, MySQL, HTML, CSS, and JavaScript**. The application allows users to submit their contact details and messages, which are stored in a MySQL database and can be retrieved through REST APIs.

---

## 🚀 Features

- Modern and responsive Contact Us page
- User-friendly interface with form validation
- Submit Name, Email, and Message
- Store form data in MySQL database
- REST API integration using Spring Boot
- Display success message after submission
- Retrieve all contact details in JSON format

---

## 🛠️ Tech Stack

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Java
- Spring Boot
- Spring Data JPA

### Database
- MySQL

### Tools
- Spring Tool Suite (STS)
- Maven
- Git & GitHub
- Postman

---

## 📂 Project Structure

```text
contact-us-web-application
│
├── src/main/java/com/example/contactapp
│   ├── Contact.java
│   ├── ContactRepository.java
│   ├── ContactService.java
│   ├── ContactController.java
│   └── ContactAppApplication.java
│
├── src/main/resources
│   ├── application.properties
│   └── static
│       ├── index.html
│       ├── style.css
│       └── script.js
│
└── pom.xml
```

---

## ⚙️ Database Setup

```sql
CREATE DATABASE contactdb;

USE contactdb;

CREATE TABLE contacts(
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100),
    message TEXT
);
```

---

## ⚙️ Application Properties

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/contactdb
spring.datasource.username=root
spring.datasource.password=your_password

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true

server.port=8080
```

---

## 🔄 Application Flow

1. User enters Name, Email, and Message.
2. JavaScript sends form data to Spring Boot using a POST request.
3. Spring Boot Controller receives the request.
4. Service layer processes the data.
5. Spring Data JPA stores the data in MySQL.
6. User receives a success message.
7. All stored contacts can be fetched using a REST API.

**Frontend ➜ Backend ➜ Database ➜ API Response**

---

## 🌐 REST APIs

### Save Contact

```http
POST /contacts
```

#### Request Body

```json
{
  "name": "Valluru Jashwanth",
  "email": "jashwanth@gmail.com",
  "message": "Built a Contact Us Web Application using Spring Boot & MySQL"
}
```

---

### Get All Contacts

```http
GET /contacts
```

#### Response

```json
[
  {
    "id": 1,
    "name": "Valluru Jashwanth",
    "email": "jashwanth@gmail.com",
    "message": "Built a Contact Us Web Application using Spring Boot & MySQL"
  }
]
```

---

## 📸 Project Screenshots

- Contact Us Page
- Success Message Page
- MySQL Database Records
- JSON API Response

---

## 🎯 Learning Outcomes

- Developed a responsive frontend using HTML, CSS, and JavaScript.
- Built REST APIs using Spring Boot.
- Implemented database operations using Spring Data JPA.
- Integrated MySQL with Spring Boot applications.
- Understood the complete Full Stack Development workflow.

---

## 👨‍💻 Author

**Valluru Jashwanth**

Aspiring Java Full Stack Developer passionate about building scalable web applications and continuously learning new technologies.

🔗 LinkedIn: www.linkedin.com/in/valluru-jashwanth-204845286

⭐ If you found this project useful, feel free to star the repository and share your feedback!
