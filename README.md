# Word Frequency Counter 📊

A command-line interface (CLI) tool built with Node.js that processes text files, counts word frequencies, and outputs the results to a specified directory. Developed as part of a study project with Alura.
---
## ✨ Features

* **File Reading**: Efficiently reads `.txt` files from your local system.
* **Word Analysis**: Identifies and counts occurrences of repeated words.
* **Styled Output**: Uses colors in the terminal for better readability.
* **Flexible Export**: Allows you to define where the results should be saved.

## 🛠️ Technologies Used

* [Node.js](https://nodejs.org/) - JavaScript runtime environment.
* [Commander.js](https://www.npmjs.com/package/commander) - The complete solution for Node.js command-line interfaces.
* [Chalk](https://www.npmjs.com/package/chalk) - Terminal string styling.

## 📦 Installation

1. **Clone the repository**:
   ```bash
   git clone [https://github.com/your-username/your-repository-name.git](https://github.com/your-username/your-repository-name.git)

2. **Navigate to the project folder**:
    ```bash
    cd your-repository-name

3. **Install dependencies**:
    npm install

## 🚀 Usage

You can run the tool by providing the path to the text file and the destination folder for the results.

* Commands & Options
Option         Alias         Description
--text         `-t`          Required. The path to the source `.txt` file you want to analyze.
--destination  `-d`          Required. The directory path where the result will be saved.

* Execution Example:
`node src/cli.js -t files/texto-web.txt -d result`

## 📁 Project Structure

src/cli.js: The main entry point that handles user input and logic flow.

files/: A directory to store your input text files.

result/: A output directory of your choice for the analysis reports.
---
## 📧 Contact

If you have any questions, suggestions, or feedback about the project, you can find me here:

* **GitHub:** [VitorTFraga](https://github.com/VitorTFraga) 
* **LinkedIn:** [LinkedIn](https://www.linkedin.com/in/vitor-táboas-fraga-002651212/)

Note: This is a study project developed for educational purposes during a Alura course.