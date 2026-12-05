user = {
    name : 'Zamara',
    age : 67,
    city : 'Copenhague'
}
const Name = document.getElementById('name');
const Age = document.getElementById('age');
const City = document.getElementById('city');
const {name} = user;
const {age} = user;
const {city} = user;
Name.innerHTML = 'Name:' + name;
Age.innerHTML = 'Age:' + age;
City.innerHTML = 'City:' + city;