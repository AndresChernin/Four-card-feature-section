function CardComponent({title,description,className,picture})
{
  return(
    <div className={`card-part ${className}`}>
        <p className={`title-settings`}>{title}</p>
        <p className={`description-settings`}>{description}</p>
        <div className="img-placement">
        <img src={picture} alt="" className={`img-settings`}/>
        </div>
    </div>
  )
}