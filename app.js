let employees = [];

const emlployeeFrom = document.querySelector('#employeeForm');
const empName =document.querySelector('#empName');
const empSalary =document.querySelector('#empSalary');
employeeForm.addEventListener('submit', (e)=> {
    e.preventDefault();

    const namevalue = empName.value;
    const salaryvalue = empSalary.value;

//tao nhan vien moi
    const  newemployee={
        id: Date.now(),
        name: namevalue,
        salary: Number(salaryvalue) // chuyen sang kieu so
    };
employees.push(newemployee);

// nhap from nguoi dung nhan tiep
emlployeefrom.reset();
empName.focus();
render();
});

//// phan thuw 2
const render = () =>{
    const employeelist= document.querySelector('#employeelist');

if (employeelist.length == 0){
employeelist.innerHTML ='<li class="employee-item" style="color: gray; font-style: italic;">Chưa có dữ liệu nhân sự...</li>';
return;
}

employeelist.innerHTML =  employees.map(emp => `
<li class="employee-item">
<span>$ {emp.name} -${Number(emp.salary).toDateString()}vnd</span>
<button> class ="delete-btn" onclick="deleteEmployee($emp.id})"> xoa</buton>
</li>
`).join('');
};

/// phan 3
const searchInput = document.querySelector('#searchInput');

searchinput.addEventListener('input',(e) =>{
 //
const keyword =e.target.value.toLowerCase();

const  filteredEmployees = employees.filter(emp => emp.name.toLowerCase().includes(keyword)
);
render()(filteredEmployees);
});


const total = data.reduce((sum ,emp)=>  sum + Number(emp.salary),0);
totalsalaryEl.innerText =total.toLocaleString() ;