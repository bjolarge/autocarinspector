#This is a restful services created to manage autochek's vehicle valuation and financing system designed using Nestjs and Typeorm.
To run the app:
After your successful cloning, run this command npm install - this command download
all the project dependency seamlessly
connect the app to your db of choice - most preferably a document db in this project
I used sqlite (in memory)
Note: I delibrately checked the db to github because this is a test exercise and it
would save the evaluator time to start coupling in DB
Data is already populated no need for seeding 
The swagger docs is clear enough
To start the app run npm run start:dev
This app has swagger implemented - run the app e.g http://localhost:3000/api
You can either test the app out on swagger or test the working app on postman or any
client of your choice
To run test use npm run test:watch
