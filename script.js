const { createApp } = Vue;

createApp({
data() {
    return {
        superheros: [],
        isChecked: false,
        isLoading: true,
        error: null,
        searchQuery: ''
    }
},
    computed: {
        filteredSuperheros() {
        let result = this.superheros.slice();

        if (this.searchQuery) {
            const q = this.searchQuery.toLowerCase();
            result = result.filter(hero => hero.name.toLowerCase().includes(q));
        }
        // Tri alphabétique par nom
        result.sort((a, b) => a.name.localeCompare(b.name, 'fr'));
    return result;
    }
},
    methods: {
        resetSearch() {
        this.searchQuery = '';
    },
    openDetail(id) {
        // navigation vers detail.html en passant l'id en query string
        window.location.href = `detail.html?id=${id}`;
    }
},
    mounted() {
    // charger la navbar
    fetch('navbar.html')
        .then(r => r.text())
            .then(html => {
                document.getElementById('navbar-placeholder').innerHTML = html;
            })
            .catch(() => {
    });


    axios.get('https://cdn.jsdelivr.net/gh/rtomczak/superhero-api@0.3.0/api/all.json')
        .then(response => {
            this.superheros = response.data;
            this.isLoading = false;
            })
            .catch(error => {
                this.error = "Impossible de charger les super-héros. Veuillez réessayer plus tard.";
                this.isLoading = false;
                console.error('Erreur:', error);
            });
}}).mount('#app');