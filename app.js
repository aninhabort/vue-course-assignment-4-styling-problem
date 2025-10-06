const app = Vue.createApp({
  data() {
    return {
      userInput: '',
      isVisible: true,
      backgroundColor: ''
    }
  },
  computed: {
    isVisibleClass() {
      return this.isVisible ? 'visible' : 'hidden';
    }
  },
  methods: {
    backgroundColorStyle(color) {
      return { backgroundColor: color };
    },
    toggleParagraph() {
      this.isVisible = !this.isVisible;
    },
    // showColor(color) {
    //   if (color === 'user1') {
    //     return 'user1';
    //   } else if (color === 'user2') {
    //     return 'user2';
    //   }
    //   return '';
    // }
  }
});

app.mount('#assignment');