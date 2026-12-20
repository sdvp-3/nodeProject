export const filterAndPath = (data,localType,localName)=>{
  data = data.filter(land=>{
    return land[localType].toLowerCase().includes(localName.toLowerCase())
  })

  return data
}