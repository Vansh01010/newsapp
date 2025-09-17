    import React from 'react'

    const NewsItem = (props) => {

        let {title,description, imageurl,newsUrl,author,date,source} = props;
            return (
                <div className='my-3'>
                    <div className="card">

                    <div style={{display:'flex',justifyContent:'flex-end', position:'absolute',right:'0'}}>

                        <span className='badge rounded-pill bg-danger'>
                            {source} 
                        </span>
                    </div> 
                    <img src={imageurl ? imageurl : "https://images.axios.com/Myb1i1LN5ghJAbIocZuYWr4FbPM=/0x0:4143x2330/1366x768/2025/08/22/1755860355585.jpeg"} className="card-img-top" alt="... " />
                            <div className="card-body">
                                <h5 className="card-title">{title}
                                </h5>
                                <p className="card-text">{description}</p>
                                <p className='card-text'><small className='text-muted'>By {!author?"Unknown": author} on {new Date(date).toGMTString()}</small></p>
                                <a rel="" href={newsUrl} className="btn btn-dark">Read More</a>
                            </div>
                    </div>
                </div>
            )
        
    }

    export default NewsItem