import TabButton from "./TabButton"
import TabCard from "./TabCard"

export default function TabList({ list, currentTab, handleClick }) {

    console.log(list, currentTab);

    return (
        <div className="tabs">
            {list.map((item, index) =>

                <TabButton key={item.id} title={item.title} index={index} currentTab={currentTab} onPress={() => handleClick(index)} />

            )}
            {
                currentTab === null ? <p>Click a tab</p> :

                    <TabCard title={list[currentTab].title} description={list[currentTab].description} />

            }
        </div>
    )
}