# KinOcr

## Instructions

Your Kin recruiting contact should have sent you a set of instructions for this test.

## How to use this boilerplate

We are a Typescript-first shop and value your understanding of TS/JS over Angular. If you have never used Angular before, you can find the framework documentation here: https://angular.dev/overview.

All of our applications are using the modern versions of Angular, so feel free to use [standalone components](https://angular.dev/essentials/components) and the [new control flow syntax](https://blog.angular.io/meet-angulars-new-control-flow-a02c6eee7843) to make it feel more like React, Vue or Svelt if that's what you are used to.

Feel free to remove routing or upgrade any of the dependencies if you need to.

Please use the `./sample.csv` file as input into your application.

## Running this boilerplate

The app will default to running on localhost:4200.

To run the app, enter the command ```npm start``` in the terminal. 

To run tests, enter the command ```npm test```.

## Testing

Several tests were created with the Jasmine testing suite along with Karma that runs the tests in a headless browser. There are also several manual tests were created with sample files in the `/samples` folder. This includes a file over 2 MB, a txt file, a file with values less than 9 characters and a file with letters, and one that has multiple lines and additional commas.

## Sections

I didn't feel there was enough to this to restructure by features as each of the components were really their own feature and then I had a folder for an angular service (the API connection) and my utilities.

I tried to keep the components focused on look and layout and not so much the logic. The logic is mostly in the utilities (`/utils` folder) and they are designed to be tested independently of each other, so `checksum-validator.ts` doesn't even know a csv file exists, it just does its job.

The process the app uses is in the following order:

### validateCsvFile()

After the user selects a file then it needs to be validated. This is located in `/utils/file-validation.ts`. This is the initial step that validates whether the file is less than 2 MB and it checks whether it is a csv file or not. The tests tested for the file type being csv and the files being 1 MB, 2 MB, and 1 byte over 2 MB. Only if it passes validation it moves on to parse the text, otherwise it gives an error.

### parseCsvText

The replace covers any sort of carriage returns (\r - for older macs), newLine/line break (\n -mac/linux), and a combination of the both for Windows. Then it splits the string into an array and removes any spacing before or after each value and the filter removes any empty strings caused by a double comma or a trailing comma in the file.

### policyNumbers

This is an Angular signal that is set in `app.component.ts`. Most of the data is managed in AppComponent and passed to whatever component needs it. I felt that was a much easier flow for this simple application. If this had more moving parts to it I would have made a separate Store either custom or using NgRx.

### isValidPolicyNumber

The checksum calculator is held in `calculatePolicyNumberChecksum` and is basically a loop that takes the reversed order of the policy number and multiplies by the position (+1 since position starts at 0) it is in the loop. Then `isValidPolicyNumber` is determined if the value is divisible by 11 or not.

### policyRecords

This is a computed array of objects that evaluates the policyNumbers array with `isValidPolicyNumberFormat` and determines if each value is valid against the checksum calculation (`isValidPolicyNumber`). Since it is computed from `policyNumber`, it updates automatically when a new set of policy numbers gets uploaded.

The policy number also has to pass `isValidPolicyNumberFormat`, which requires the value to be exactly 9 digits with no non-number characters. I arrived at this assumption because in the sample data there weren't any examples that used non integers and even the examples with less than 9 characters uses leading zeroes.

If either condition fails then the policy number is marked as false; the same as if it failed `isValidPolicyNumber`. This was a deliberate scope decision because to add a notation or possibly highlighting with css I would have to add logic into the `policy-table` component or add another `isFormatValid` property to each object in `policyRecords`. I would also have to break up `isValidPolicyNumberFormat` to two seperate RegEx functions to check for numbers only and string length seperately.

### PolicyTableComponent

I tried to keep my components as void of logic as I could and let AppComponent handle logic. This just looped through the array of objects in `policyRecords` and printed it on the screen. I went with CSS grid instead of a traditional table. My concern was I would need to reformat the data if the table columns crunched down too much at a 320px viewport I could change columns, spacing, and background colors to fit it, but it ended up looking alright. `Subgrid` was used on the rows to ensure column widths are consistent.

### PolicySubmitComponent

After a csv file is loaded a "Submit policy numbers" button appears to upload the policyRecords array to the API. The API will either return `next` (success) or `error`. If the API post is successful then it returns the ID. Since it's just sample data with already 100 values you always get back `101` in the success banner. To get the array to fail, either turn off your network or go to `services/policy-api-service.ts` and change `https://jsonplaceholder.typicode.com/posts` into anything else, such as `https://jsonplaceholder.typicode.com/something` and it will fail and give you a warning. You can also find the unit test passing in `services/policy-api.service.spec.ts`.

## Accessibility Notes

Since the table uses CSS Grid instead of the html `table` element, I gave it proper ARIA roles (`table`, `row`, `cell`) to preserve the semantics a screen reader would normally get for free.

To prevent redundancy with the file name in the `csv-upload` component, I found a solution that kept the value there for keyboard accessibility but visually hid the button. I then styled the label to look like a button.

## Styling

The SCSS followed BEM standards. I based that on the job application requesting that.

## Use of AI

When starting out with the first user story I was fairly unfamiliar with Angular so I got some suggestions and tips for best practices for this type of project.

I was unfamiliar with Signals in Angular so Claude Code helped me work through it and understand it; particularly `policyNumbers` and `policyRecords` and `computed` values

Some of the unit tests were a struggle as I couldn't get them to pass, this included:
- `utils/file-validation.spec.ts` as I was not familiar with this particular testing tool and how to test file names and sizes. Its solution was to create a fuction called `createFile()` and I worked with that.
- I struggled similarly with `csv-upload/csv-upload.component.spec.ts` and the `fileSelectEvent()` function helped with that, as well as understanding `beforeEach`.
- Another unit test I struggled with was `services/policy-api.service.spec.ts` as I was unfamiliar with how to simulate the API. I have studied these testing tools and I understand them better.
- Lastly, I struggled with `policy-submit/policy-submit.component.spec.ts` simulating a submission to test effect and mocking a csv upload.

I understand this is a lot of tests I utilized AI for but I felt better about having solid test coverage by getting some help than having insufficient test coverage.

I was struggling a bit with getting information to display in the table and AI helped with that.

With all that, I am a firm believer that whatever I post in a code review I fully understand and am prepared to defend it before I post the PR.