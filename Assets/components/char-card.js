const CharCard = {
    props: {
        name: {
            type: String,
            required: true
        },
        img: {
            type: String,
            default: ''
        },
        url: {
            type: String,
            default: ''
        }
    },
    template: `
        <div class="okami-card">
            <div class="okami-card-inner">
                <div class="okami-card-img-wrap">
                    <img
                        loading="lazy"
                        decoding="async"
                        referrerpolicy="no-referrer"
                        :src="img"
                        :alt="name"
                        :class="url ? 'okami-card-img' : 'okami-card-img disabled'"
                    >
                </div>
                <div class="okami-card-body">
                    <h3 class="okami-card-name">{{ name }}</h3>
                    <a v-if="url" :href="url" class="okami-card-btn">Ver Loja</a>
                    <button v-else disabled class="okami-card-btn-disabled">Em Breve</button>
                </div>
            </div>
        </div>
    `
};
