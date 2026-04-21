// GET THE REFERENCES
const container = document.getElementById('main-content');
const links = document.querySelectorAll('.ajax-link');
let url = './partials/home.html'; // Default starting page

// CREATE THE FUNCTION THAT WILL LOAD THE REQUESTED PARTIAL
const loadContent = (urlFeed) => {
    /*
    IMPORTANT NOTES:
    loadContent RUNS EVERY TIME A LINK IS CLICKED.
    REQUIRES THE INPUT OF THE href ATTRIBUTE.
    */
    
    // RUN THE fetch()
    fetch(urlFeed)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.text(); // Parse the HTML text
        })
        .then(data => {
            // Inject the retrieved HTML into the main container
            container.innerHTML = data;
        })
        .catch(error => {
            container.innerHTML = '<h2>Error loading content.</h2>';
            console.error('Error fetching partial:', error);
        });
};

// CALL loadContent WITH THE CURRENT VALUE OF url (loads home page on initial visit)
loadContent(url);

// CREATE THE FUNCTION THAT WILL SELECT A PARTIAL:
const selectContent = (event) => {
    // PREVENT DEFAULT BEHAVIOUR OF A LINK TAG
    event.preventDefault();
    
    // GET THE VALUE OF href ATTRIBUTE OF THE CLICKED LINK
    const targetUrl = event.currentTarget.getAttribute('href');
    
    // CALL THE FUNCTION loadContent PROVIDING THE href VALUE
    loadContent(targetUrl);
};

// REGISTER links FOR CLICK EVENT WITH selectContent AS EVENT HANDLER!
links.forEach(link => {
    link.addEventListener('click', selectContent);
});