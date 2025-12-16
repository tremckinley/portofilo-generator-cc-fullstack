const inquirer = require('inquirer');
const fs = require('fs');


function buildPage(responses) {
    let pageText =`# ${responses.name} \n`
    pageText += `**Location:** ${responses.location} \n`
    pageText += "\n"
    pageText += `## Short Bio \n`
    pageText += responses.bio + "\n"
    pageText += "\n"
    pageText += "## Connect \n"
    pageText += `* **LinkedIn:** [${responses.linkedin}](${responses.linkedin}) \n`
    pageText += `* **GitHub:** [${responses.github}](${responses.github})`


    return pageText
}




inquirer
    .prompt([
        {
            type: 'input',
            name: 'name',
            message: 'Enter your whole name'
        },
                {
            type: 'input',
            name: 'location',
            message: 'where are you? (City, State)'
        },
                {
            type: 'input',
            name: 'bio',
            message: 'tell me about yourself:'
        },
                {
            type: 'input',
            name: 'linkedin',
            message: 'what is your linkedin profile URL?'
        },
        {
            type: 'input',
            name: 'github',
            message: 'what is your github username?'
        }
    ])
    .then((answers) => {
        console.log(answers)
        fs.writeFile('portfolio.md', buildPage(answers), err => {
            if(err) {
                console.log('There was an error. ' + err)
            }
            else {
                console.log('file created successfully!')
            }
        })
    })



