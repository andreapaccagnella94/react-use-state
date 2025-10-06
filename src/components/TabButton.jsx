export default function TabButton({ index, currentTab, title, onPress }) {

    return (

        <button className={`btn btn-${index == currentTab ? 'primary' : 'light'} mx-3`} onClick={onPress} >
            {title}
        </button>
    )
}