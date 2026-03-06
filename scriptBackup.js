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
	return array.length ? calcSum(array) / array.length : 0;
}

function calcMedian(array)
{
	if (!array.length) return 0;

	const sorted = array.map(s => s.testScore).sort((a, b) => a - b);
	const mid = Math.floor(sorted.length / 2);
	return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
}

function calcMode(array)
{
	/*if (!array.length) return 0;
    const freq = {};
    array.forEach(s => freq[s.testScore] = (freq[s.testScore] || 0) + 1);
    let mode = array[0].testScore, maxCount = 0;
    for (let score in freq) {
        if (freq[score] > maxCount) {
            maxCount = freq[score];
            mode = Number(score);
        }
    }
    return mode;*/

		if (!array || array.length === 0) return "";

    const frequencyMap = {};
    let maxFreq = 0;

    // Count frequencies
    array.forEach(num => {
        frequencyMap[num] = (frequencyMap[num] || 0) + 1;
        if (frequencyMap[num] > maxFreq) {
            maxFreq = frequencyMap[num];
        }
    });

    // Collect numbers with max frequency
    const modes = [];
    for (const num in frequencyMap) {
        if (frequencyMap[num] === maxFreq) {
            modes.push(Number(num)); 
        }
    }

    // If ALL values only appear once → no mode logically, but
    // still return all values separated by space per requirement
    return modes.join(" ");
}

function calcStdDev(array)
{
	return Math.sqrt(calcVariance(array));
}

function calcSum(array)
{
	return array.reduce((total, student) => total + student.testScore, 0);
}

function calcVariance(array)
{
	if (!array.length) return 0;
    const mean = calcMean(array);
    return array.reduce((sum, s) => sum + Math.pow(s.testScore - mean, 2), 0) / array.length;
}

function findMax(array)
{
	/*return array.length ? Math.max(...array.map(s => s.testScore)) : 0;*/

	let max = array[0].testScore; // Start with first student's score

    for (let i = 1; i < array.length; i++) {
        if (array[i].testScore > max) {
            max = array[i].testScore;
        }
    }
    return max;
}

function findMin(array)
{
	/*return array.length ? Math.min(...array.map(s => s.testScore)) : 0;*/

	let min = array[0].testScore; // Start with first student's score

    for (let i = 1; i < array.length; i++) {
        if (array[i].testScore < min) {
            min = array[i].testScore;
        }
    }
    return min;
}

function performSearch() {
	const type = document.getElementById("searchType").selectedIndex;
    const condition = document.getElementById("searchCondition").selectedIndex;
    const searchString = document.getElementById("searchString").value.trim();

    // Error handling
    if (type === 0) {
        alert("Please select a Search Type.");
        return;
    }
    if (condition === 0) {
        alert("Please select a Search Condition.");
        return;
    }
    if (searchString === "") {
        alert("Please enter a Search String.");
        return;
    }

    clearDataTable();

    const table = document.getElementById("dataTable"); // modify if needed

    let results = [];

    Student.array.forEach(student => {
        let fieldValue = "";
        let numericCompare = false;

        switch (type) {
            case 1: fieldValue = student.number; break;
            case 2: fieldValue = student.firstName; break;
            case 3: fieldValue = student.lastName; break;
            case 4: fieldValue = student.state; break;
            case 5: fieldValue = student.major; break;
            case 6: fieldValue = student.testScore; numericCompare = true; break;
            case 7: fieldValue = student.testDate; break;
        }

        const search = searchString.toLowerCase();

        if (!numericCompare) {
            fieldValue = fieldValue.toString().toLowerCase();

            if (condition === 1 && fieldValue === search) results.push(student); // Exact Match
            if (condition === 2 && fieldValue.includes(search)) results.push(student); // Contains
        } else {
            const numField = Number(fieldValue);
            const numSearch = Number(searchString);

            if (condition === 3 && numField === numSearch) results.push(student); // Equal To
            if (condition === 4 && numField < numSearch) results.push(student); // Less Than
            if (condition === 5 && numField > numSearch) results.push(student); // Greater Than
        }
    });

    results.forEach(student => insertRow(table, student));
}

function performStatistics()
{
	const array = Student.array
	const scores = array.map(s => s.testScore);
    document.getElementById("max").value = findMax(array).toFixed(2);
    document.getElementById("min").value = findMin(array).toFixed(2);
    document.getElementById("sum").value = calcSum(array).toFixed(2);
    document.getElementById("mean").value = calcMean(array).toFixed(2);
    document.getElementById("median").value = calcMedian(array).toFixed(2);
    document.getElementById("mode").value = calcMode(scores);
    document.getElementById("variance").value = calcVariance(array).toFixed(2);
    document.getElementById("stdDev").value = calcStdDev(array).toFixed(2);
}

function sortArray(sortType, ascending = true) {
	// Check if the array exists and has elements
	if (!Student.array || Student.array.length === 0) return;

	Student.array.sort((x, y) => {
			let xValue, yValue;

			switch(sortType) {
					case SortType.NUMBER:
						xValue = x.number.toLowerCase();
						yValue = y.number.toLowerCase();
							break;
					case SortType.FIRST_NAME:
						xValue = x.firstName.toLowerCase();
						yValue = y.firstName.toLowerCase();
							break;
					case SortType.LAST_AND_FIRST_NAME:
						xValue = (x.lastName + x.firstName).toLowerCase();
						yValue = (y.lastName + y.firstName).toLowerCase();
							break;
					case SortType.STATE:
						xValue = x.state.toLowerCase();
						yValue = y.state.toLowerCase();
							break;
					case SortType.MAJOR:
						xValue = x.major.toLowerCase();
						yValue = y.major.toLowerCase();
							break;
					case SortType.TEST_SCORE:
						xValue = x.testScore;
						yValue = y.testScore;
							break;
					case SortType.TEST_DATE:
						xValue = new Date(x.testDate);
						yValue = new Date(y.testDate);
							break;
					default:
							return 0;
			}

			if (xValue < yValue) return ascending ? -1 : 1;
			if (xValue > yValue) return ascending ? 1 : -1;
			return 0;
	});
}

function updateCondition() {
	const type = document.getElementById("searchType").selectedIndex;
  const condition = document.getElementById("searchCondition");

    // Reset all first
    for (let i = 1; i < condition.options.length; i++) {
        condition.options[i].disabled = false;
    }

    // If NOT Test Score → disable numeric options
    if (type !== 6) {
        condition.options[3].disabled = true; // Equal To
        condition.options[4].disabled = true; // Less Than
        condition.options[5].disabled = true; // Greater Than
    }
    // If Test Score → disable string match conditions
    else {
        condition.options[1].disabled = true; // Exact Match
        condition.options[2].disabled = true; // Contains
    }

    // Reset to "Select Condition"
    condition.selectedIndex = 0;
}