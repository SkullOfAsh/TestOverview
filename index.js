window.onload = function () {
    document.getElementById('button1').addEventListener('click', function() {
        showAddSubject() 
        addSubject()
    })
    
    document.getElementById('button2').addEventListener('click', function() {
        showViewSubjects()
        showSubjects()
    })
}

document.getElementById('back').addEventListener('click', function(event) {
    document.getElementById('name').value = ''
    document.getElementById('numberSmallTests').value = ''
    document.getElementById('numberBigTests').value = ''
    const saveText = document.getElementById('saveText')
    if (saveText.style.display="block") {
        saveText.style.display="none"
    }
    event.preventDefault()  //prevent formular of being sent
    showMainMenu()
});

document.getElementById('backView').addEventListener('click', function(event) {
    event.preventDefault()
    showMainMenu()
});

//PART: everything for adding the subjects
function showAddSubject() {
    document.getElementById('addSubject').style.display = "block"
    document.getElementById('mainMenu').style.display = "none"
}

function showMainMenu() {
    document.getElementById('addSubject').style.display = "none"
    document.getElementById('viewSubjects').style.display = "none"
    document.getElementById('mainMenu').style.display = "block"

}


function addSubject() {
    //prevent new loading by adding ID and preventDefault
    document.getElementById('subjectForm').onsubmit = function(event) {
        event.preventDefault()

        //.value for right value
        let subjectName = document.getElementById('name').value
        let subjectSmall = document.getElementById('numberSmallTests').value
        let subjectBig = document.getElementById('numberBigTests').value
        let subject = {
            name: subjectName,
            smallTests: subjectSmall,
            writtenSmall: 0,
            bigTests: subjectBig,
            writtenBig: 0,
        }

        let subjects = JSON.parse(localStorage.getItem('subjects')) || []
        if(subjectName != '' && subjectSmall !='' && subjectBig != ''){
            if(subjectSmall <=20 && subjectSmall >=0 && subjectBig <=20 && subjectBig >=0){
                subjects.push(subject)
                localStorage.setItem('subjects', JSON.stringify(subjects))
                console.log('Your subjects: ' + subject) //TODO: falsch ausgegeben
                document.getElementById('name').value = ''
                document.getElementById('numberSmallTests').value = ''
                document.getElementById('numberBigTests').value = ''
                document.getElementById('saveText').style.display = "block"
                setTimeout(() => {
                    document.getElementById('saveText').style.display = "none"
                }, 1500);
            }else{
                document.getElementById('popup').style.visibility = "visible"
                setTimeout(() => {
                    document.getElementById('popup').style.visibility = "hidden"
                }, 2000); 
            }
        }else{
            document.getElementById('popupEmpty').style.visibility = "visible"
                setTimeout(() => {
                    document.getElementById('popupEmpty').style.visibility = "hidden"
                }, 2000); 
        }
    }
}

//add event listener  if DOM was loaded completely


//PART: everything for showing the subjects

function showViewSubjects() {
    document.getElementById('viewSubjects').style.display = "block"
    document.getElementById('mainMenu').style.display = "none"
}

function showSubjects() {
    const amountTotal = document.getElementById('amountTotal')
    const subjects = JSON.parse(localStorage.getItem('subjects')) || []
    console.log(subjects)
    
    //amountTotal.innerHTML=''
    
    let subjWrittenBig = 0
    let subjWrittenSmall = 0
    let subjBigTests = 0
    let subjSmallTests = 0
    subjects.forEach((subj) => {
        subjWrittenBig+=subj.writtenBig
        subjWrittenSmall+=subj.writtenSmall
        subjBigTests+=Number(subj.bigTests)
        subjSmallTests+=Number(subj.smallTests)
        console.log(subjWrittenBig, subjWrittenSmall, subjBigTests, subjSmallTests);
        
    })

    amountTotal.innerHTML ="Alle Fächer Gesamt: " 
    + (Number(subjWrittenBig) + Number(subjWrittenSmall)) 
    + "/" + (Number(subjBigTests) + Number(subjSmallTests)) //Number to convert array into number

    const subjectContainer = document.getElementById('subject-container')
    subjectContainer.innerHTML = '' // clears container to avoid duplicates

    
    subjects.forEach((subj, index) => {
        const li = document.createElement('li');
        li.id = `subject-${index}`  // Add unique ID to the list item
        //subj is an object and not a string -> more specific with name, tests, aso. and not just =subj
        //textContent would be just for text, inner html is also for html elements
        li.innerHTML = `
        <span>Fach: </span>
        <span class="subject-name">${subj.name}</span>,
        <span> Kurztest: ${subj.writtenSmall}/</span>
        <span class="subject-small">${subj.smallTests}</span>
        <button class="small-increase-btn" onclick="increaseSmallTest(${index})">+</button>
        <button class="small-decrease-btn" onclick="decreaseSmallTest(${index})">-</button> | 
        <span>Schulaufgabe: ${subj.writtenBig}/</span> 
        <span class="subject-big">${subj.bigTests}</span>
        <button class="big-increase-btn" onclick="increaseBigTest(${index})">+</button>
        <button class="big-decrease-btn" onclick="decreaseBigTest(${index})">-</button> |
        <span class="subject-general">Gesamt: ${Number(subj.writtenBig) + Number(subj.writtenSmall)}/${Number(subj.bigTests) + Number(subj.smallTests)} </span>
        <button class="edit-btn" onclick="editSubject(${index})">Bearbeiten</button>
        <button class="remove-btn" onclick="removeSubject(${index})">❌</button>
        `;

        subjectContainer.appendChild(li)
    });
}


//PART: functions in showSubjects

//index defines which subject I wanna edit
function increaseSmallTest(index) {
    // Get the subjects array from localStorage
    //[] avoids a crash and I need this to convert the String into an array
    let subjects = JSON.parse(localStorage.getItem('subjects')) || []
    
    // Check if the index is valid
    if (subjects[index]) {
        // Increment the writtenSmall count, but only if it doesn't exceed the total smallTests
        if (subjects[index].writtenSmall < subjects[index].smallTests) {
            subjects[index].writtenSmall += 1
        } //TODO: in electron I need to build a popup
        // Save the updated array back to localStorage
        localStorage.setItem('subjects', JSON.stringify(subjects))

        // Update the displayed subjects
        showSubjects()
    } else {
        console.error('Invalid subject index for smallTests.')
    }
}


function decreaseSmallTest(index) {
    let subjects = JSON.parse(localStorage.getItem('subjects')) || []
    if (subjects[index]) {
        if (subjects[index].writtenSmall > 0) {
            subjects[index].writtenSmall -= 1
        }//TODO: in electron I need to build a popup
    localStorage.setItem('subjects', JSON.stringify(subjects))
    showSubjects()
    }else {
        console.error('Invalid subject index for smallTests.')
    }
}

function increaseBigTest(index) {
    let subjects = JSON.parse(localStorage.getItem('subjects')) || []
    if (subjects[index]) {
        if (subjects[index].writtenBig < subjects[index].bigTests) {
            subjects[index].writtenBig +=1
        }//TODO: in electron I need to build a popup
        localStorage.setItem('subjects', JSON.stringify(subjects))
        showSubjects()
    }else{
        console.error('Invalid subject index for bigTests.')
    }
}

function decreaseBigTest(index) {
    let subjects = JSON.parse(localStorage.getItem('subjects')) || []
    if (subjects[index]) {
        if(subjects[index].writtenBig > 0){
            subjects[index].writtenBig -= 1
        }
        localStorage.setItem('subjects', JSON.stringify(subjects))
        showSubjects()
    }else{
        console.error('Invalid subject index for bigTests.')
    }
}

function removeSubject(index) {
    let subjects = JSON.parse(localStorage.getItem('subjects')) || []
    if (subjects[index]) {
        //removeItem would remove subjects completely, clear would delete every Item, so subjects, and others that don't exist in this code
        //position and how many I wanna remove 
        subjects.splice(index, 1)  // remove the subject on positon
        localStorage.setItem('subjects', JSON.stringify(subjects))
        showSubjects()
    }else{
        console.error('Invalid subject index');
        
    }
}

function editSubject(index) {
    let subjects = JSON.parse(localStorage.getItem('subjects')) || [];
    if (subjects[index]) {

        let smallIncrease = document.getElementsByClassName('small-increase-btn');
        for (let i = 0; i < smallIncrease.length; i++) {
            smallIncrease[i].style.visibility = "hidden";
        }
        let smallDecrease = document.getElementsByClassName('small-decrease-btn');
        for (let i = 0; i < smallDecrease.length; i++) {
            smallDecrease[i].style.visibility = "hidden";
        }
        let bigIncrease = document.getElementsByClassName('big-increase-btn');
        for (let i = 0; i < bigIncrease.length; i++) {
            bigIncrease[i].style.visibility = "hidden";
        }
        let bigDecrease = document.getElementsByClassName('big-decrease-btn');
        for (let i = 0; i < bigDecrease.length; i++) {
            bigDecrease[i].style.visibility = "hidden";
        }

        const li = document.getElementById(`subject-${index}`)
        //change name of subject
        // Find the name element within the li
        const nameElement = li.querySelector('.subject-name')

        const input = document.createElement('input')
        input.type = 'text'
        input.value = subjects[index].name
        input.id = `edit-name-${index}`

        // Replace the current name with the input field
        nameElement.innerHTML=''
        nameElement.appendChild(input)

        //change Number small tests
        const smallElement = li.querySelector('.subject-small')

        const smallInput = document.createElement('input')
        smallInput.type = 'number'
        smallInput.min=0
        smallInput.max=20
        smallInput.value = subjects[index].smallTests
        smallInput.id = `edit-small-${index}`

        smallElement.innerHTML=''
        smallElement.appendChild(smallInput)

        //change Number big tests
        const bigElement = li.querySelector('.subject-big')

        const bigInput = document.createElement('input')
        bigInput.type = 'number'
        bigInput.min=0
        bigInput.max=20
        bigInput.value = subjects[index].bigTests
        bigInput.id = `edit-big-${index}` 

        bigElement.innerHTML=''
        bigElement.appendChild(bigInput)

        //replace edit with save button
        const saveButton=document.createElement('button')
        saveButton.id= `save-edit-${index}`
        saveButton.innerHTML='Speichern'
        saveButton.onclick = function() {
            const newName = document.getElementById(`edit-name-${index}`).value
            const newSmall = document.getElementById(`edit-small-${index}`).value
            const newBig = document.getElementById(`edit-big-${index}`).value
            if (newName.trim() && newSmall && newBig) {
                if(newSmall <=20 && newSmall >=0 && newBig <=20 && newBig >=0){
                    subjects[index].name=newName
                    subjects[index].smallTests=newSmall
                    subjects[index].bigTests=newBig
                    localStorage.setItem('subjects', JSON.stringify(subjects))
                    showSubjects()
                }else{
                    document.getElementById('popup').style.visibility = "visible"
                    setTimeout(() => {
                        document.getElementById('popup').style.visibility = "hidden"
                    }, 2000); 
                }
            }else{
                document.getElementById('popupEmpty').style.visibility = "visible"
                    setTimeout(() => {
                        document.getElementById('popupEmpty').style.visibility = "hidden"
                    }, 2000); 
            }
        }
        li.querySelector('.edit-btn').replaceWith(saveButton)
    }
}

//TODO: bei bearbeitung minus möglich und unendlicher Wert


