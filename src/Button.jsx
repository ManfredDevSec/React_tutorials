

// function Button() {

//     const styles = {
//         backgroundColor: "hsl(200, 100%, 50%)",
//         color: "white",
//         padding: "10px 20px",
//         borderRadius: "5px",
//         border: "none",
//         cursor: "pointer",
//     }

//     return(<button style={styles}>Click Me</button>);
// }

function Button() {

    let count = 0;

    const handleClick = (e) => e.target.textContent = "OUCH";
    return(
        <button onClick={(e) => handleClick(e)}>Click Me</button>
    )
}

export default Button