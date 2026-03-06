// !!! DO NOT MODIFY THE ENUM OF SEARCH TYPES !!!
const SortType = Object.freeze({ NUMBER: 0,FIRST_NAME: 1,LAST_AND_FIRST_NAME: 2,STATE: 3,MAJOR: 4,TEST_SCORE: 5,TEST_DATE: 6 });

// !!! DO NOT MODIFY THE STUDENT CLASS !!!
class Student {
	static array = [];
	constructor(number, firstName, lastName, state, major, testScore, testDate) {
		this.firstName = firstName;
		this.lastName = lastName;
		this.major = major;
		this.number = number;
		this.state = state;
		this.testDate = testDate;		
		this.testScore = parseInt(testScore);
	}
}

// !!! DO NOT MODIFY THE EVENT LISTENER FUNCTIONS !!!
document.getElementById("ArrowDown0").addEventListener("click", (event) => { sortArray(SortType.NUMBER, true); displayDataTable(); });
document.getElementById("ArrowDown1").addEventListener("click", (event) => { sortArray(SortType.FIRST_NAME, true); displayDataTable(); });
document.getElementById("ArrowDown2").addEventListener("click", (event) => { sortArray(SortType.LAST_AND_FIRST_NAME, true); displayDataTable(); });
document.getElementById("ArrowDown3").addEventListener("click", (event) => { sortArray(SortType.STATE, true); displayDataTable(); });
document.getElementById("ArrowDown4").addEventListener("click", (event) => { sortArray(SortType.MAJOR, true); displayDataTable(); });
document.getElementById("ArrowDown5").addEventListener("click", (event) => { sortArray(SortType.TEST_SCORE, true); displayDataTable(); });
document.getElementById("ArrowDown6").addEventListener("click", (event) => { sortArray(SortType.TEST_DATE, true); displayDataTable(); });
document.getElementById("ArrowUp0").addEventListener("click", (event) => { sortArray(SortType.NUMBER, false); displayDataTable(); });
document.getElementById("ArrowUp1").addEventListener("click", (event) => { sortArray(SortType.FIRST_NAME, false); displayDataTable(); });
document.getElementById("ArrowUp2").addEventListener("click", (event) => { sortArray(SortType.LAST_AND_FIRST_NAME, false); displayDataTable(); });
document.getElementById("ArrowUp3").addEventListener("click", (event) => { sortArray(SortType.STATE, false); displayDataTable(); });
document.getElementById("ArrowUp4").addEventListener("click", (event) => { sortArray(SortType.MAJOR, false); displayDataTable(); });
document.getElementById("ArrowUp5").addEventListener("click", (event) => { sortArray(SortType.TEST_SCORE, false); displayDataTable(); });
document.getElementById("ArrowUp6").addEventListener("click", (event) => { sortArray(SortType.TEST_DATE, false); displayDataTable(); });

document.getElementById("fileButton").addEventListener("click", (event) => { document.getElementById("inputFile").click(); });
document.getElementById("inputFile").addEventListener("change", (event) => { readInputFile(event.target.files[0]); });

document.getElementById("searchButton").addEventListener("click", (event) => { performSearch(); });
document.getElementById("searchType").addEventListener("change", (event) => { updateCondition(); });
document.getElementById("statisticsButton").addEventListener("click", (event) => { performStatistics(); });

// !!! DO NOT MODIFY THE clearDataTable() FUNCTION !!!
function clearDataTable() {
	let table = document.getElementById("dataTable");
	
	while(table.rows.length > 1) {
		table.deleteRow(-1);
	}
}

// !!! DO NOT MODIFY THE displayDataTable() FUNCTION !!!
function displayDataTable() {
	let table = document.getElementById("dataTable");
	
	clearDataTable();
	Student.array.forEach((student) => {
		insertRow(table, student);
	});
}

// !!! DO NOT MODIFY THE insertRow() FUNCTION !!!
function insertRow(table, student) {
	let row = table.insertRow(-1);

	(row.insertCell(-1)).innerHTML = student.number;
	(row.insertCell(-1)).innerHTML = student.firstName;
	(row.insertCell(-1)).innerHTML = student.lastName;
	(row.insertCell(-1)).innerHTML = student.state;
	(row.insertCell(-1)).innerHTML = student.major;
	(row.insertCell(-1)).innerHTML = student.testScore;
	(row.insertCell(-1)).innerHTML = student.testDate;
	row.cells[0].classList.add('center');
	row.cells[1].classList.add('left');
	row.cells[2].classList.add('left');
	row.cells[3].classList.add('center');
	row.cells[4].classList.add('center');
	row.cells[5].classList.add('center');
	row.cells[6].classList.add('center');
}

// !!! DO NOT MODIFY THE loadStudentData() FUNCTION !!!
function loadStudentData(content) {
	Student.array = []; // Create an empty array
	const records = content.split("\r\n"); // Break the file content into individual records
	
	records.forEach((record) => { // Take each record
		const values = record.split(','); // Break the record into individual values
		// Create a new student using the record values and add the student object to the array
		Student.array.push(new Student(...values));
	});
}

// !!! DO NOT MODIFY THE readInputFile() FUNCTION !!!
function readInputFile(file) {
	const reader = new FileReader();
	let contents;
	reader.addEventListener("load", () => {
		loadStudentData(reader.result);
		displayDataTable();
		resetForm();
	});

	reader.readAsText(file);
}

// !!! DO NOT MODIFY THE enableForm() FUNCTION !!!
function resetForm() {
	let elements = document.querySelectorAll("*");
	
	elements.forEach(element => {
		element.disabled = false;
	});
	
	elements = document.querySelectorAll("input[type='text']");
	elements.forEach(element => {
		element.value = "";
	});
	
	elements = document.querySelectorAll("select");
	elements.forEach(element => {
		element.selectedIndex = 0;
	});
}

/************************************************************************
 *                                                                      *
 * DO NOT MODIFY ANY OF THE JAVASCRIPT CODE PROVIDED ABOVE THIS MESSAGE *
 *                                                                      *
 ************************************************************************/ 

function calcMean(array)
{

}

function calcMedian(array)
{

}

function calcMode(array)
{

}

function calcStdDev(array)
{

}

function calcSum(array)
{

}

function calcVariance(array)
{

}

function findMax(array)
{

}

function findMin(array)
{

}

function performSearch() {

}

function performStatistics()
{

}

function sortArray(sortType, ascending = true) {

}

function updateCondition() {
	
}