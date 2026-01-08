Fliplet.Widget.instance({
  name: 'empty',
  data: {},
  render: {
    class: 'empty',
    template: '<div></div>',
    ready: async function() {
      
    }
  },
  views: [
    {
      name: 'content',
      displayName: 'Empty content',
      placeholder: '<div class="well text-center" aria-live="polite">Add components</div>'
    }
  ]
});
