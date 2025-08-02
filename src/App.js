import { unstable_batchedUpdates } from 'react-dom';
import './index.css'
import { useState } from 'react';


function App() {




    return (
        <div>
            <TextExpander
                expandedButtonText='Show more'
                CollapsButtontext='show less'
            >
                ✔ Video provides a powerful way to help you prove your point you can paste

                . When you click Online Video, in the embed code for the video you want to add. You can also type a keyword to search online for the video that best fits your document  To make your document look professionally produced, Word provides header. footer, cover page, and text box designs that complement each other. For example you can add a matching cover page, header, and sidebar.Click Insert and then choose the elements you want from the different galleries.

            </TextExpander>

            <TextExpander
                collapsNumWord={20}
                expandedButtonText='Show text'
                CollapsButtontext='collaps text'
                buttonColor='#ff6622'

            >
                ⭐ Video provides a powerful way to help you prove your point. When you click Online Video, you can paste in the embed code for
                "the video you want to add. You can also type a keyword to search online for the video that best fits your document. To make your document look professionally produced, Word provides header,footer, cover page, and text box designs that complement each other. For example,you can add a matching cover page, header, and sidebar. Click Insert and then choose the elements you want from the different galleries.

            </TextExpander>

            <TextExpander
                expandedButtonText='Show more'
                CollapsButtontext='show less'
                Expanded={true}

            >

                '❤ Themes and styles also help keep your document coordinated.When you click Design and
                choose a new Theme,the pictures, charts, column, and then click the plus sign. Themes and styles also help keep your document




            </TextExpander>
        </div>
    )
}


function TextExpander({ children,
    collapsNumWord = 15,
    expandedButtonText,
    CollapsButtontext,
    buttonColor = 'blue',
    Expanded = false,

}) {

    const [showMore, setShowMore] = useState(Expanded);
    const expanded = showMore ? children : children.split('').slice(0, collapsNumWord).join('') + '...';
    const property = {
        background: 'none',
        border: 'none',
        marginLeft: '6px',
        cursor: 'pointer',
        color: buttonColor,


    }








    return (
        <div >
            <span >
                {expanded}
            </span>
            <button style={property} onClick={() => setShowMore(!showMore)}> {showMore ? CollapsButtontext : expandedButtonText} </button>


        </div>
    )
}

export default App;



