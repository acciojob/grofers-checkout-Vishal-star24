const getSumBtn = document.createElement("button");
getSumBtn.append("Get Total Price");
document.body.appendChild(getSumBtn);

const getSum = () => {
//Add your code here
	const table = document.querySelector("table");
	if (table.querySelector(".total-row")) {
        return;
    }
	const row = document.createElement("tr");
	row.className = "total-row";
	
	const cell1 = document.createElement("td");
	const cell2 = document.createElement("td");

	const price = document.querySelectorAll(".price");
	let sum = 0;
	price.forEach((price) => {
		sum += Number(price.innerText);
	});

	cell1.innerText = "Total";
	cell2.innerText = sum;

	row.appendChild(cell1);
	row.appendChild(cell2);

	const tbody = table.tBodies[0];
    tbody.appendChild(row);
};

getSumBtn.addEventListener("click", getSum);

