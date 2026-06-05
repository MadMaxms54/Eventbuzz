require("dotenv").config();

const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");
const QRCode = require("qrcode");

const app = express();

app.use(cors());
app.use(express.json());

/* ---------------- DATABASE ---------------- */

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",
  database: "muthu"
});

db.connect((err) => {
  if (err) {
    console.log("Database connection failed", err);
  } else {
    console.log("MySQL Connected");
  }
});

/* ---------------- JWT MIDDLEWARE ---------------- */

const verifyToken = (req, res, next) => {

  const header = req.headers["authorization"];

  if (!header) {
    return res.status(403).json({ message: "No token provided" });
  }

  const token = header.split(" ")[1];

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {

    if (err) {
      return res.status(401).json({ message: "Invalid token" });
    }

    req.user = decoded;
    next();

  });
};

/* ---------------- EMAIL CONFIG ---------------- */

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "shravaniproject311@gmail.com",
    pass: "eofg idzf cnyc tdtp"
  }
});

app.post("/create-admin", async (req,res)=>{

 const {name,email,password} = req.body

 const hash = await bcrypt.hash(password,10)

 db.query(
  "INSERT INTO users(full_name,email,password_hash,role) VALUES(?,?,?,?)",
  [name,email,hash,"admin"],
  (err)=>{
    if(err) return res.status(500).json(err)

    res.json({message:"Admin created"})
  }
 )

})

/* ---------------- REGISTER USER ---------------- */

app.post("/register", async (req, res) => {

  const { full_name, email, password, phone } = req.body;

  try {

    const hash = await bcrypt.hash(password, 10);

    db.query(
      "INSERT INTO users(full_name,email,password_hash,phone) VALUES(?,?,?,?)",
      [full_name, email, hash, phone],
      (err, result) => {

        if (err) {
          return res.status(500).json(err);
        }

        const mailOptions = {
          from: '"Event Buzz" <eventbuzzofficial@gmail.com>',
          to: email,
          subject: "Welcome to Event Buzz 🎉",
          html: `
            <h2>Hello ${full_name}</h2>
            <p>Welcome to <b>Event Buzz</b>!</p>
            <p>Your account has been successfully created.</p>
            <p>You can now explore and register for exciting college events.</p>
            <br/>
            <b>Regards</b><br/>
            Event Buzz Team
          `
        };

        transporter.sendMail(mailOptions);

        res.json({
          message: "User registered successfully. Welcome email sent!"
        });

      }
    );

  } catch (err) {
    res.status(500).json(err);
  }

});

/* ---------------- LOGIN USER ---------------- */

app.post("/login", (req, res) => {

  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email=?",
    [email],
    async (err, result) => {

      if (result.length === 0) {
        return res.status(401).json({ message: "User not found" });
      }

      const user = result[0];

      const valid = await bcrypt.compare(password, user.password_hash);

      if (!valid) {
        return res.status(401).json({ message: "Invalid password" });
      }

      const token = jwt.sign(
        {
          id: user.id,
          role: user.role
        },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
      );

      res.json({
        message: "Login successful",
        token,
        user
      });

    }
  );

});

/* ---------------- GET EVENTS ---------------- */

app.get("/events", (req, res) => {

  db.query("SELECT * FROM events", (err, result) => {

    if (err) return res.status(500).json(err);

    res.json(result);

  });

});

/* ---------------- GET SINGLE EVENT ---------------- */

app.get("/events/:id", (req, res) => {

  const eventId = req.params.id;

  db.query(
    "SELECT * FROM events WHERE id=?",
    [eventId],
    (err, result) => {

      if (err) return res.status(500).json(err);

      if (result.length === 0) {
        return res.status(404).json({ message: "Event not found" });
      }

      res.json(result[0]);

    }
  );

});

/* ---------------- CREATE EVENT (ADMIN) ---------------- */
app.post("/events", verifyToken, (req, res) => {

  const {
    title,
    description,
    date,
    deadline,
    location,
    entry_fee,
    category,
    guest,
    judge,
    capacity
  } = req.body;

  const sql = `
  INSERT INTO events
  (title, description, date, deadline, location, entry_fee, category, guest, judge, capacity)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  db.query(
    sql,
    [
      title,
      description,
      date,
      deadline || null,
      location || null,
      entry_fee || "Free",
      category || "Other",
      guest || null,
      judge || null,
      capacity || 100
    ],
    (err, result) => {

      if (err) {
        console.log("EVENT INSERT ERROR:", err);
        return res.status(500).json(err);
      }

      res.json({
        message: "Event created successfully",
        eventId: result.insertId
      });

    }
  );

});

/* ---------------- REGISTER FOR EVENT ---------------- */
app.post("/register-event", async (req, res) => {

  const { event_id, name, email, phone } = req.body;

  try {

    /* CHECK DUPLICATE REGISTRATION */

    db.query(
      "SELECT id FROM registrations WHERE event_id=? AND email=?",
      [event_id, email],
      (err, rows) => {

        if (rows.length > 0) {
          return res.status(400).json({
            message: "Already registered for this event"
          });
        }

        /* CHECK EVENT CAPACITY */

        db.query(
          "SELECT capacity,title FROM events WHERE id=?",
          [event_id],
          (err, eventResult) => {

            const capacity = eventResult[0].capacity;
            const eventTitle = eventResult[0].title;

            db.query(
              "SELECT COUNT(*) as total FROM registrations WHERE event_id=?",
              [event_id],
              async (err, countResult) => {

                if (countResult[0].total >= capacity) {
                  return res.status(400).json({
                    message: "Event is full"
                  });
                }

                /* GENERATE QR CODE */

                const qrText = `EVENT:${event_id}|NAME:${name}|EMAIL:${email}`;
                const qrBuffer = await QRCode.toBuffer(qrText);

                db.query(
                  `INSERT INTO registrations
                  (event_id,name,email,phone,qr_data)
                  VALUES (?,?,?,?,?)`,
                  [event_id, name, email, phone, qrBuffer],
                  async (err, result) => {

                    if (err) return res.status(500).json(err);

                    /* SEND EMAIL */

                    const mailOptions = {

                      from: "yourgmail@gmail.com",

                      to: email,

                      subject: `Registration Confirmed - ${eventTitle}`,

                      html: `
                        <h2>Event Registration Successful</h2>
                        <p>Hello ${name},</p>
                        <p>You have successfully registered for:</p>
                        <h3>${eventTitle}</h3>
                        <p>Please show the QR code below at the event entry.</p>
                      `,

                      attachments: [
                        {
                          filename: "event-qr.png",
                          content: qrBuffer
                        }
                      ]

                    };

                    transporter.sendMail(mailOptions, (error, info) => {

                      if (error) {
                        console.log("Email error:", error);
                      } else {
                        console.log("Email sent:", info.response);
                      }

                    });

                    res.json({
                      message: "Registration successful",
                      registrationId: result.insertId
                    });

                  }
                );

              }
            );

          }
        );

      }
    );

  } catch (error) {

    res.status(500).json({
      message: "QR generation failed"
    });

  }

});
/* ---------------- GET QR IMAGE ---------------- */

app.get("/registration-qr/:id", (req, res) => {

  const id = req.params.id;

  db.query(
    "SELECT qr_data FROM registrations WHERE id=?",
    [id],
    (err, result) => {

      if (err || result.length === 0) {
        return res.status(404).send("QR not found");
      }

      res.setHeader("Content-Type", "image/png");
      res.send(result[0].qr_data);

    }
  );

});

/* ---------------- VIEW PARTICIPANTS (ADMIN) ---------------- */

app.get("/participants/:eventId", verifyToken, (req, res) => {

  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Admin access only" });
  }

  const eventId = req.params.eventId;

  db.query(
    `SELECT id,name,email,phone,registered_at
     FROM registrations
     WHERE event_id=?
     ORDER BY registered_at DESC`,
    [eventId],
    (err, result) => {

      if (err) return res.status(500).json(err);

      res.json(result);

    }
  );

});

/* ---------------- CHECK REGISTRATION ---------------- */

app.get("/check-registration/:eventId", (req, res) => {

  const { eventId } = req.params;
  const { email } = req.query;

  if (!email) {
    return res.status(400).json({ message: "Email required" });
  }

  db.query(
    `SELECT id,name,email,phone,registered_at
     FROM registrations
     WHERE event_id=? AND email=?`,
    [eventId, email],
    (err, result) => {

      if (err) return res.status(500).json(err);

      if (result.length > 0) {
        return res.json({
          registered: true,
          registration: result[0]
        });
      }

      res.json({ registered: false });

    }
  );

});

/* ---------------- WITHDRAW REGISTRATION ---------------- */
app.delete("/withdraw-registration/:eventId", (req, res) => {

  const { eventId } = req.params;
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({
      message: "Email required"
    });
  }

  /* GET EVENT DETAILS FIRST */

  db.query(
    "SELECT title FROM events WHERE id=?",
    [eventId],
    (err, eventResult) => {

      if (err) return res.status(500).json(err);

      if (eventResult.length === 0) {
        return res.status(404).json({
          message: "Event not found"
        });
      }

      const eventTitle = eventResult[0].title;

      /* DELETE REGISTRATION */

      db.query(
        "DELETE FROM registrations WHERE event_id=? AND email=?",
        [eventId, email],
        (err, result) => {

          if (err) return res.status(500).json(err);

          if (result.affectedRows === 0) {
            return res.status(404).json({
              message: "No registration found"
            });
          }

          /* SEND WITHDRAW EMAIL */

          const mailOptions = {

            from: "yourgmail@gmail.com",

            to: email,

            subject: `Registration Withdrawn - ${eventTitle}`,

            html: `
              <h2>Registration Withdrawn</h2>
              <p>Your registration for the event <b>${eventTitle}</b> has been successfully withdrawn.</p>
              <p>If this was a mistake, you can register again from the events page.</p>
            `

          };

          transporter.sendMail(mailOptions, (error, info) => {

            if (error) {
              console.log("Email error:", error);
            } else {
              console.log("Withdraw email sent:", info.response);
            }

          });

          res.json({
            message: "Registration withdrawn successfully"
          });

        }
      );

    }
  );

});
/* ---------------- ANNOUNCEMENTS ---------------- */

app.get("/announcements", (req, res) => {

  db.query(
    "SELECT * FROM announcements WHERE is_active=1",
    (err, result) => {

      if (err) return res.status(500).json(err);

      res.json(result);

    }
  );

});


app.post("/events/:id/vote-best",verifyToken,(req,res)=>{

 const eventId = req.params.id
 const userId = req.user.id
 const {choice} = req.body

 if(!["guest","judge"].includes(choice))
  return res.status(400).json({message:"Invalid vote"})

 db.query(
  "SELECT * FROM event_votes WHERE user_id=? AND event_id=?",
  [userId,eventId],
  (err,rows)=>{

    if(rows.length===0){

      db.query(
       "INSERT INTO event_votes(user_id,event_id,choice) VALUES(?,?,?)",
       [userId,eventId,choice]
      )

      const column = choice==="guest"?"guest_votes":"judge_votes"

      db.query(
       `UPDATE events SET ${column}=${column}+1 WHERE id=?`,
       [eventId]
      )

    }

    else{

      const oldChoice = rows[0].choice

      if(oldChoice===choice)
       return res.json({message:"Vote already recorded"})

      db.query(
       "UPDATE event_votes SET choice=? WHERE user_id=? AND event_id=?",
       [choice,userId,eventId]
      )

      const oldCol = oldChoice==="guest"?"guest_votes":"judge_votes"
      const newCol = choice==="guest"?"guest_votes":"judge_votes"

      db.query(
       `UPDATE events 
       SET ${oldCol}=${oldCol}-1,
           ${newCol}=${newCol}+1
       WHERE id=?`,
       [eventId]
      )

    }

    db.query(
     "SELECT * FROM events WHERE id=?",
     [eventId],
     (err,result)=>{

       res.json(result[0])

     }
    )

  }
 )

})

app.get("/profile", verifyToken, (req, res) => {

  const userId = req.user.id;

  db.query(
    "SELECT * FROM users WHERE id = ?",
    [userId],
    (err, userResult) => {

      if (err) {
        console.log("User query error:", err);
        return res.status(500).json({ error: "User query failed" });
      }

      if (userResult.length === 0) {
        return res.status(404).json({ message: "User not found" });
      }

      const user = userResult[0];

      db.query(
        `SELECT 
          e.id,
          e.title,
          e.date,
          e.location
         FROM registrations r
         JOIN events e ON r.event_id = e.id
         WHERE r.email = ?`,
        [user.email],
        (err, events) => {

          if (err) {
            console.log("Events query error:", err);
            return res.status(500).json({ error: "Events query failed" });
          }

          res.json({
            user,
            events
          });

        }
      );

    }
  );

});


app.put("/profile", verifyToken, (req,res)=>{

 const userId = req.user.id;

 const {
  phone,
  student_id,
  college_name,
  department,
  year_of_study,
  bio,
  linkedin_url,
  github_url
 } = req.body;

 db.query(
  `UPDATE users SET
   phone=?,
   student_id=?,
   college_name=?,
   department=?,
   year_of_study=?,
   bio=?,
   linkedin_url=?,
   github_url=?
   WHERE id=?`,
  [
   phone,
   student_id,
   college_name,
   department,
   year_of_study,
   bio,
   linkedin_url,
   github_url,
   userId
  ],
  (err)=>{

    if(err) return res.status(500).json(err);

    db.query(
      "SELECT * FROM users WHERE id=?",
      [userId],
      (err,user)=>{

        res.json(user[0]);

      }
    );

  }
 );

});


/* ---------------- UPDATE EVENT (ADMIN) ---------------- */

app.put("/events/:id", verifyToken, (req, res) => {

  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Admin only" });
  }

  const eventId = req.params.id;

  const {
    title,
    description,
    date,
    deadline,
    location,
    entry_fee,
    category,
    guest,
    judge,
    capacity
  } = req.body;

  const sql = `
  UPDATE events SET
  title=?,
  description=?,
  date=?,
  deadline=?,
  location=?,
  entry_fee=?,
  category=?,
  guest=?,
  judge=?,
  capacity=?
  WHERE id=?`;

  db.query(
    sql,
    [
      title,
      description,
      date,
      deadline,
      location,
      entry_fee,
      category,
      guest,
      judge,
      capacity,
      eventId
    ],
    (err) => {

      if (err) return res.status(500).json(err);

      /* GET REGISTERED USERS */

      db.query(
        "SELECT email,name FROM registrations WHERE event_id=?",
        [eventId],
        (err, users) => {

          users.forEach((user) => {

            const mailOptions = {
              from: "eventbuzzofficial@gmail.com",
              to: user.email,
              subject: `Event Updated: ${title}`,
              html: `
              <h2>Hello ${user.name}</h2>
              <p>The event you registered for has been updated.</p>
              <h3>${title}</h3>
              <p><b>New Date:</b> ${date}</p>
              <p><b>Location:</b> ${location}</p>
              <p>Please check the event page for updated details.</p>
              `
            };

            transporter.sendMail(mailOptions);

          });

        }
      );

      res.json({ message: "Event updated and notifications sent" });

    }
  );

});


/* ---------------- DISABLE / ENABLE EVENT ---------------- */

/* ---------------- ENABLE / DISABLE EVENT ---------------- */

app.patch("/events/:id/status", verifyToken, (req, res) => {

  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Admin only" });
  }

  const eventId = req.params.id;
  const { is_active } = req.body;

  db.query(
    "UPDATE events SET is_active=? WHERE id=?",
    [is_active, eventId],
    (err) => {

      if (err) return res.status(500).json(err);

      /* GET EVENT + USERS */

      db.query(
        `SELECT r.email,r.name,e.title,e.date,e.location
         FROM registrations r
         JOIN events e ON r.event_id=e.id
         WHERE r.event_id=?`,
        [eventId],
        (err, users) => {

          if (err) return res.status(500).json(err);

          users.forEach((user) => {

            let subject = "";
            let html = "";

            if (is_active) {

              subject = `Event Reopened: ${user.title}`;

              html = `
                <h2>Hello ${user.name}</h2>
                <p>Good news!</p>
                <p>The event <b>${user.title}</b> has been <b>re-enabled</b>.</p>
                <p><b>Date:</b> ${user.date}</p>
                <p><b>Location:</b> ${user.location}</p>
                <p>The event will proceed as scheduled.</p>
                <p>We look forward to seeing you there!</p>
              `;

            } else {

              subject = `Event Temporarily Disabled: ${user.title}`;

              html = `
                <h2>Hello ${user.name}</h2>
                <p>The event <b>${user.title}</b> has been temporarily disabled.</p>
                <p>We will notify you once the event becomes active again.</p>
                <p>Thank you for your patience.</p>
              `;

            }

            const mailOptions = {
              from: "eventbuzzofficial@gmail.com",
              to: user.email,
              subject,
              html
            };

            transporter.sendMail(mailOptions, (error) => {
              if (error) console.log("Email error:", error);
            });

          });

          res.json({
            message: is_active
              ? "Event enabled and participants notified"
              : "Event disabled and participants notified"
          });

        }
      );

    }
  );

});


/* ---------------- DELETE EVENT (CANCEL EVENT) ---------------- */

app.delete("/events/:id", verifyToken, (req, res) => {

  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Admin only" });
  }

  const eventId = req.params.id;

  /* GET PARTICIPANTS FIRST */

  db.query(
    `SELECT r.email,r.name,e.title
     FROM registrations r
     JOIN events e ON r.event_id=e.id
     WHERE r.event_id=?`,
    [eventId],
    (err, users) => {

      const eventTitle = users.length ? users[0].title : "Event";

      /* SEND CANCEL EMAIL */

      users.forEach((user) => {

        const mailOptions = {
          from: "eventbuzzofficial@gmail.com",
          to: user.email,
          subject: `Event Cancelled: ${eventTitle}`,
          html: `
          <h2>Hello ${user.name}</h2>
          <p>We regret to inform you that the event:</p>
          <h3>${eventTitle}</h3>
          <p>has been <b>cancelled</b>.</p>
          <p>Thank you for your interest. Stay tuned for upcoming events.</p>
          `
        };

        transporter.sendMail(mailOptions);

      });

      /* DELETE EVENT */

      db.query(
        "DELETE FROM events WHERE id=?",
        [eventId],
        (err) => {

          if (err) return res.status(500).json(err);

          res.json({
            message: "Event deleted and participants notified"
          });

        }
      );

    }
  );

});

/* ---------------- SERVER ---------------- */

app.listen(process.env.PORT, () => {
  console.log("Server running on port " + process.env.PORT);
});