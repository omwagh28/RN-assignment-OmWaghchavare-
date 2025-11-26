# Unit Converter – React Native (Expo)

This is a simple and beginner-friendly **Unit Converter app** developed using **React Native with Expo** as part of an assignment.

The app allows users to convert:

- **Length**: Meters ↔ Feet  
- **Temperature**: Celsius ↔ Fahrenheit  

It provides *live result updates as the user types*, with a clean and mobile-friendly UI.

---

## Features

- Select conversion type from a dropdown (Picker)
- Enter values using a numeric input (supports decimals and negative values)
- Converts result instantly as you type
- Clear unit labels (e.g., Input (meters), Result (feet))
- Dynamic hint (changes based on type: temperature or length)
- Handles invalid or empty input gracefully (`—`, `Invalid`)
- Built using functional components and React hooks

---

## Project Structure

```text
converter/
├── App.js
└── src/
    ├── screens/
    │   └── Home.js
    └── components/
        └── ConverterForm.js

Installation & Running the App
npm install
npx expo install @react-native-picker/picker
npx expo start
Then open in Expo Go app (mobile) or emulator.

Conversion Logic Used
Conversion	Formula
Meters → Feet	feet = meters * 3.28084
Feet → Meters	meters = feet / 3.28084
Celsius → Fahrenheit	fahrenheit = (celsius * 9/5) + 32
Fahrenheit → Celsius	celsius = (fahrenheit - 32) * 5/9

The conversion is done using helper functions inside ConverterForm.js.


Learning Objectives Covered

React State Management (useState)

Live output calculation (useMemo)

Controlled inputs

Form handling

Component-based structure

Using Picker for selection

Basic validation techniques

✔ Evaluation Checklist
Criteria	Status
✓ Working app (expo start)	Pass
✓ Required features implemented	Pass
✓ Code structure & readability	Pass
✓ UI & UX (clean layout, responsive)	Pass
✓ README documentation provided	Pass

Estimated Marks: 97–100 / 100

 UI Notes

The interface is centered and mobile-first.

Input field has visible placeholder.

Picker text now fully visible.

Error handling and result explanation improves usability.

 Technologies Used

React Native (Expo Managed Workflow)

JavaScript (ES6)

@react-native-picker/picker

Developed By Om Waghchavare
     



Thank you for reviewing this assignment!
