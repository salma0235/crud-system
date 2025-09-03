
var siteName = document.getElementById("bookmarkName");
 var siteURL = document.getElementById("bookmarkURL");
var tableContent = document.getElementById("tableContent");
var closeBtn = document.getElementById("closeBtn");
var boxModal = document.querySelector(".box");


var bookmarkList = [];


if (localStorage.getItem("bookmarksList")) {
  bookmarkList = JSON.parse(localStorage.getItem("bookmarksList"));
  displayBookmark();
}


function addBookmark() {
  if (namecheck() && urlcheck()) {
    var bookmark = {
      name: siteName.value.trim(),
      url: siteURL.value.trim()
    };

    bookmarkList.push(bookmark);
    localStorage.setItem("bookmarksList", JSON.stringify(bookmarkList));
    displayBookmark();
    clearForm();
  } else {
    boxModal.classList.remove("d-none");
  }
}
function displayBookmark() {
  var content = "";

  for (var i = 0; i < bookmarkList.length; i++) {
    content += `
      <tr>
        <td>${i + 1}</td>
        <td>${bookmarkList[i].name}</td>
        <td>
          <a href="${bookmarkList[i].url}" target="_blank">
            <button class="btn btn-outline-success btn-sm">
              <i class="fa-solid fa-eye pe-1"></i> Visit
            </button>
          </a>
        </td>
        <td>
          <button onclick="deleteBookmark(${i})" class="btn btn-outline-danger btn-sm">
            <i class="fa-solid fa-trash-can"></i> Delete
          </button>
        </td>
      </tr>
    `;
  }

  tableContent.innerHTML = content;
}


function deleteBookmark(index) {
  bookmarkList.splice(index, 1);
  localStorage.setItem("bookmarksList", JSON.stringify(bookmarkList));
  displayBookmark();
}

function clearForm() {
  siteName.value = "";
  siteURL.value = "";
  siteName.classList.remove("is-valid", "is-invalid");
  siteURL.classList.remove("is-valid", "is-invalid");
}


function namecheck() {
  var regex = /^[\w\s]{3,}$/;
  if (regex.test(siteName.value.trim())) {
    siteName.classList.add("is-valid");
    siteName.classList.remove("is-invalid");
    return true;
  } else {
    siteName.classList.add("is-invalid");
    siteName.classList.remove("is-valid");
    return false;
  }
}

function urlcheck() {
  var regex = /^(https?:\/\/)?([\w\-]+\.)+[\w]{2,}(\/.*)?$/;
  if (regex.test(siteURL.value.trim())) {
    siteURL.classList.add("is-valid");
    siteURL.classList.remove("is-invalid");
    return true;
  } else {
    siteURL.classList.add("is-invalid");
    siteURL.classList.remove("is-valid");
    return false;
  }
}


function warning() {
  boxModal.classList.add("d-none");
}