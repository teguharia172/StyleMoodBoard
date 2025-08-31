# StyleMoodBoard

StyleMoodBoard is an AI-powered tool that analyzes images and generates design palettes and style recommendations using the Google Vision API and OpenAI. This project aims to assist designers and creatives in generating mood boards that reflect their desired aesthetics.

## Features

- Image analysis using Google Vision API to extract colors and textures.
- Generation of design palettes and style recommendations using OpenAI.
- User-friendly interface for uploading images and receiving design suggestions.

## Project Structure

```
StyleMoodBoard
├── src
│   ├── app.ts                  # Entry point of the application
│   ├── services
│   │   ├── googleVision.ts     # Functions for Google Vision API interaction
│   │   └── openAI.ts           # Functions for OpenAI interaction
│   ├── controllers
│   │   └── moodboardController.ts # Handles mood board generation requests
│   ├── routes
│   │   └── index.ts            # Sets up application routes
│   └── types
│       └── index.ts            # Defines data structures used in the application
├── package.json                 # npm configuration file
├── tsconfig.json                # TypeScript configuration file
└── README.md                    # Project documentation
```

## Installation

1. Clone the repository:
   ```
   git clone https://github.com/yourusername/StyleMoodBoard.git
   ```
2. Navigate to the project directory:
   ```
   cd StyleMoodBoard
   ```
3. Install the dependencies:
   ```
   npm install
   ```

## Usage

1. Start the application:
   ```
   npm start
   ```
2. Access the application in your browser at `http://localhost:3000`.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.