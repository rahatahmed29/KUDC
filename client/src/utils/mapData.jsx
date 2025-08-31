import Card from "../components/Card"

export const mapData=(data,variant)=>{
    return data.map((item,index)=>(
        <Card key={index}
        Img={item.Img} Title= {item.Title} S_Description={item.S_Description
            
        }
        variant={variant} />)
    )
}