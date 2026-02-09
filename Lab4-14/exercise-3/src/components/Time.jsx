function Time() {
    let date = new Date().toLocaleString() + ""
    console.log(date)
    let data = date.split(',')[1]
    return(
        <h2>
            {data}
        </h2>
    );
}

export default Time;