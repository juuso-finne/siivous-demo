const apiQuery = ({apiUrl, token, method, body}) => {
    return new Promise((resolve, reject) => {

    const options = {headers: {}}

    const bodyJson = JSON.stringify(body)

    if (token){
      options.headers['Authorization'] = `BEARER ${token}`
    }

    if (body){
      options.headers['Content-Type'] = 'application/json'
      options.body = bodyJson
    }

    options.method = method

    fetch(apiUrl, options)
    .then(response => {
        if (response.ok) {
            return response.json();
        } else {
            return response.json().then(result => {
                const message = result.message ? result.message : 'Network or server error'
                throw new Error(message)
            });
        }
    })
    .then(data => {
        resolve(data)
    })

    .catch(error => {
        reject(error);
    })

  })
}

export default apiQuery