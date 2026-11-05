# Digital Get Down

This project displays Austin Animal Center adoption totals by breed. The Flask
API reads the included CSV and sorts the results with either merge sort or quick
sort; the Angular app renders those results as animal cards.

## Run the application

1. Install the Flask dependency and start the backend from the repository root:

   ```powershell
   python -m pip install -r requirements.txt
   python app.py
   ```

2. In a second terminal, start Angular:

   ```powershell
   cd my-angular-app
   npm install
   npm start
   ```

3. Open `http://localhost:4200`. The Angular development server proxies `/api`
   requests to Flask on port 5000.

The sort buttons call `GET /api/breeds?sort=merge` and
`GET /api/breeds?sort=quick`. Search filters the returned breed cards.
