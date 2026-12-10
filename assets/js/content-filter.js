(function () {
  var bars = document.querySelectorAll('[data-filter-bar]');

  function titleCase(value) {
    return value.replace(/\w\S*/g, function (word) {
      return word.charAt(0).toUpperCase() + word.slice(1);
    });
  }

  Array.prototype.forEach.call(bars, function (bar) {
    var container = bar.parentElement;
    var list = container && container.querySelector('.content-list');
    if (!list) {
      return;
    }

    var items = Array.prototype.slice.call(list.querySelectorAll('.content-list-item'));
    var labels = {};

    items.forEach(function (item) {
      var raw = item.getAttribute('data-categories') || '';
      raw.split('|').forEach(function (category) {
        var value = category.trim();
        if (!value) {
          return;
        }
        var key = value.toLowerCase();
        if (!labels[key]) {
          labels[key] = value;
        }
      });
    });

    var keys = Object.keys(labels).sort();
    if (!keys.length) {
      return;
    }

    var buttons = [];

    function makeButton(key, label) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'filter-button';
      button.setAttribute('aria-pressed', 'false');
      button.textContent = label;
      button.addEventListener('click', function () {
        applyFilter(key, button);
      });
      bar.appendChild(button);
      buttons.push(button);
      return button;
    }

    function applyFilter(key, activeButton) {
      buttons.forEach(function (button) {
        button.setAttribute('aria-pressed', String(button === activeButton));
      });

      items.forEach(function (item) {
        var raw = item.getAttribute('data-categories') || '';
        var matches = key === '' || raw.toLowerCase().split('|').some(function (category) {
          return category.trim() === key;
        });
        item.hidden = !matches;
      });
    }

    var allButton = makeButton('', 'All');
    keys.forEach(function (key) {
      makeButton(key, titleCase(labels[key]));
    });

    applyFilter('', allButton);
    bar.hidden = false;
  });
}());
