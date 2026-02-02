function Student() {
type StudentProps = {
    name: string;
    course: string;
    age: number;
}

const StudentProps = [
    {name: "Juan Dela Cruz", course: "BSIT", age: 19},
    {name: "Mara Syldeni Gadgad", course: "BSIT", age: 18}
]


    return (
        <>
            <ul>
                {StudentProps.map((StudentProps) => (<li>{StudentProps.name} - {StudentProps.course} - {StudentProps.age}</li>))}
            </ul>
        </>
    )
}

export default Student