
const loadURLs = () => {
  const stored = localStorage.getItem("urls");
  return stored ? JSON.parse(stored) : [];
};


const saveURLs = (urls) => {
  localStorage.setItem("urls", JSON.stringify(urls));
};

export const saveURL = (longUrl, customCode, expiryMinutes) => {
  let urls = loadURLs();


  let code = customCode || Math.random().toString(36).substring(2, 8);

 
  if (urls.find((u) => u.code === code)) {
    return { success: false, error: "Shortcode already taken" };
  }


  const expiry = Date.now() + (expiryMinutes ? expiryMinutes * 60000 : 30 * 60000);

  const newUrl = {
    code,
    longUrl,
    created: Date.now(),
    expiry,
    clicks: [],
  };

  urls.push(newUrl);
  saveURLs(urls);

  return { success: true, code };
};


export const getAllURLs = () => {
  let urls = loadURLs();
 
  urls = urls.filter((url) => url.expiry > Date.now());
  saveURLs(urls);
  return urls;
};


export const getURLByCode = (code) => {
  let urls = getAllURLs();
  return urls.find((url) => url.code === code);
};


export const addClick = (code) => {
  let urls = loadURLs();
  const index = urls.findIndex((u) => u.code === code);

  if (index !== -1) {
    urls[index].clicks.push({
      timestamp: Date.now(),
    });
    saveURLs(urls);
  }
};
