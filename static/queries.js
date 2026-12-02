(async function () {
  const params = new URLSearchParams(location.search);
  const id = params.get("p") || params.get("page_id") || params.get("attachment_id");
  const query = params.get("s");
  if (!id && query === null) return;
  const main = document.querySelector("main");
  async function read(name) {
    const response = await fetch("/static/" + name + ".json");
    if (!response.ok) throw new Error("Missing index");
    return response.json();
  }
  try {
    if (id) {
      const target = (await read("post-ids"))[id];
      if (typeof target === "string" && target.startsWith("/") && !target.startsWith("//")) {
        location.replace(target + location.hash);
        return;
      }
    }
    if (query === null) return;
    const pages = await read("search");
    const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const heading = document.createElement("h1");
    heading.textContent = query.trim() ? "Search results for “" + query.trim() + "”" : "All posts and pages";
    document.title = heading.textContent + " – Matt Goldspink";
    const list = document.createElement("ul");
    const entries = Object.entries(pages).filter(([, page]) =>
      terms.every(term => (page.title + " " + page.text).toLowerCase().includes(term)));
    for (const [path, page] of entries) {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = path;
      link.textContent = page.title;
      item.append(link);
      list.append(item);
    }
    main.replaceChildren(heading, list);
    if (!entries.length) main.append(document.createTextNode("No matching posts or pages."));
    for (const field of document.querySelectorAll('input[name="s"]')) field.value = query;
  } catch {
    const note = document.createElement("p");
    note.textContent = "Search is unavailable. Browse the posts below.";
    main.prepend(note);
  }
})();
