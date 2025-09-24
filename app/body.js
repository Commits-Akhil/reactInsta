"use client";

export default function Body({metaData}){
    return(
        <div style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            backgroundColor: "#fafafa",
            minHeight: "100vh",
            padding: "20px 0"
        }}>
            {metaData.map((ele, index)=>(
                <div key={index} style={{
                    backgroundColor: "white",
                    border: "1px solid #dbdbdb",
                    borderRadius: "8px",
                    marginBottom: "20px",
                    maxWidth: "470px",
                    width: "100%"
                }}>
                    {/* Header with profile picture and username */}
                    <div style={{
                        display: "flex",
                        alignItems: "center",
                        padding: "14px 16px",
                        borderBottom: "1px solid #efefef"
                    }}> 
                        <div style={{
                            height: "32px",
                            width: "32px",
                            borderRadius: "50%",
                            backgroundColor: ele.pfcolor || "#ccc",
                            marginRight: "12px",
                            border: "2px solid #fff",
                            boxShadow: "0 0 0 1px #dbdbdb"
                        }}></div>
                        <div style={{
                            fontWeight: "600",
                            fontSize: "14px",
                            color: "#262626"
                        }}>{ele.usrname}</div>
                    </div>

                    {/* Post image */}
                    <div style={{
                        width: "100%",
                        aspectRatio: "1/1",
                        overflow: "hidden"
                    }}>
                        <img 
                            src={ele.imgurl} 
                            style={{
                                
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                                display: "block"
                            }} 
                            alt="Post"
                        />
                    </div>

                    {/* Action buttons */}
                    <div style={{
                        padding: "8px 16px 16px",
                        borderTop: "1px solid #efefef"
                    }}>
                        <div style={{
                            display: "flex",
                            gap: "16px",
                            marginBottom: "12px"
                        }}>
                            <button style={{
                                background: "none",
                                border: "none",
                                cursor: "pointer",
                                padding: "8px",
                                fontSize: "14px",
                                fontWeight: "600",
                                color: "#262626",
                                display: "flex",
                                alignItems: "center"
                            }}>
                                <span style={{marginRight: "6px"}}>♡</span>
                                Like
                            </button>
                            <button style={{
                                background: "none",
                                border: "none",
                                cursor: "pointer",
                                padding: "8px",
                                fontSize: "14px",
                                fontWeight: "600",
                                color: "#262626",
                                display: "flex",
                                alignItems: "center"
                            }}>
                                <span style={{marginRight: "6px"}}>💬</span>
                                Comment
                            </button>
                            <button style={{
                                background: "none",
                                border: "none",
                                cursor: "pointer",
                                padding: "8px",
                                fontSize: "14px",
                                fontWeight: "600",
                                color: "#262626",
                                marginLeft: "auto",
                                display: "flex",
                                alignItems: "center"
                            }}>
                                <span>🔖</span>
                            </button>
                        </div>
                        
                        {/* Likes count */}
                        <div style={{
                            fontSize: "14px",
                            fontWeight: "600",
                            color: "#262626",
                            marginBottom: "8px"
                        }}>
                            127 likes
                        </div>
                        
                        {/* Caption */}
                        <div style={{
                            fontSize: "14px",
                            color: "#262626",
                            lineHeight: "18px"
                        }}>
                            <span style={{fontWeight: "600", marginRight: "4px"}}>{ele.usrname}</span>
                            Beautiful shot! 📸 #photography #nature
                        </div>
                        
                        {/* View comments */}
                        <div style={{
                            fontSize: "14px",
                            color: "#8e8e8e",
                            marginTop: "8px",
                            cursor: "pointer"
                        }}>
                            View all 23 comments
                        </div>
                        
                        {/* Time stamp */}
                        <div style={{
                            fontSize: "10px",
                            color: "#8e8e8e",
                            marginTop: "8px",
                            textTransform: "uppercase"
                        }}>
                            2 hours ago
                        </div>
                    </div>
                </div>                   
            ))}
        </div>
    )
}
