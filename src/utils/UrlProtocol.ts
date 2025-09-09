const getFullUrl = (shortUrl: string) => {
  if (shortUrl.startsWith('http://') || shortUrl.startsWith('https://')) {
    return shortUrl
  }
  return `http://${shortUrl}`
}