export default function TabCard({ title, description }) {

    return (

        <div className="card mt-5">
            <div className="card-body">
                <h2>{title}</h2>
                <p>
                    {description}
                </p>
            </div>
        </div>

    )
}