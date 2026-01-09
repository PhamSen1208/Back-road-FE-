const SocialLink = ({herf, icon, itemClass}) => {
  return (
    <li>
        <a href={herf} target="_blank" className={itemClass} rel="noreferrer noopener">
            <i className={icon}></i>
        </a>
    </li>
  )
}
export default SocialLink