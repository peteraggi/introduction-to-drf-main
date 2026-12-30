// Fills in the star and fork counts of the GitHub link in the header.
// If GitHub can't be reached, the counts stay empty and the link still works.
(function () {
  var repo = "peteraggi/introduction-to-drf-main";

  function formatCount(n) {
    return n >= 1000 ? (n / 1000).toFixed(1).replace(/\.0$/, "") + "k" : String(n);
  }

  fetch("https://api.github.com/repos/" + repo, { headers: { Accept: "application/vnd.github+json" } })
    .then(function (response) {
      if (!response.ok) throw new Error("GitHub returned " + response.status);
      return response.json();
    })
    .then(function (data) {
      var stars = document.querySelector('[data-github-stat="stars"]');
      var forks = document.querySelector('[data-github-stat="forks"]');
      if (stars) stars.textContent = formatCount(data.stargazers_count);
      if (forks) forks.textContent = formatCount(data.forks_count);
    })
    .catch(function () {
      /* Leave the counts blank if the request fails. */
    });
})();
