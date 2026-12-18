# Ojas Clinic OPD (React + Django REST)
Use a new folder and database (do not copy over the earlier version).

Terminal 1, backend:

    python -m venv venv
    venv\Scripts\activate        (Linux/Mac: source venv/bin/activate)
    pip install -r requirements.txt
    python manage.py migrate
    python manage.py createsuperuser     (doctor's login)
    python manage.py runserver

Terminal 2, frontend (needs Node.js):

    cd frontend
    npm install
    npm run dev

Open http://localhost:5173. Tests: python manage.py test
MySQL: pip install mysqlclient and set MYSQL_DB, MYSQL_USER, MYSQL_PASSWORD.
