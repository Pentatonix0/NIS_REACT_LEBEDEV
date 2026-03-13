enum Gender {
  MALE = "MALE",
  FEMALE = "FEMALE"
}

interface Person {
  name: string;
  age: number;
  hobbies: string[];
  gender: Gender;
}

function formatPersonInfo(person: Person): string {
  const genderLabel = person.gender === Gender.MALE ? "Мужской" : "Женский";
  const hobbiesText = person.hobbies.length > 0 ? person.hobbies.join(", ") : "нет увлечений";

  return `${person.name}, ${person.age} лет, любит: ${hobbiesText}. Пол: ${genderLabel}.`;
}

const person: Person = {
  name: "Денис",
  age: 25,
  hobbies: ["чтение", "спорт"],
  gender: Gender.MALE
};

console.log(formatPersonInfo(person));
