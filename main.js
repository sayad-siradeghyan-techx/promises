const withHeaderBtn = document.querySelector(".with-header-btn");
const withoutHeaderBtn = document.querySelector(".without-header-btn");
const loading = document.querySelector(".loading-heading");
const nameList = document.querySelector(".name-list");

async function fetchUsers(setHeader = true) {
  try {
    nameList.textContent = "";
    loading.textContent = "Loading...";
    console.log("Fetching users...");
    const options = {
      method: "GET",
      headers: setHeader ? { "x-api-key": "reqres-free-v1" } : {},
    };
    const response = await fetch(
      "https://reqres.in/api/users?delay=1",
      options
    );
    if (!setHeader || !response.ok) {
      throw new Error("Invalid response");
    }
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const users = await response.json();
    const userArray = users?.data;
    if (!userArray || userArray.length == 0) {
      throw new Error("No users found");
    }
    const fullNames = userArray.map(
      (user) => `${user["first_name"]} ${user["last_name"]}`
    );
    console.log(userArray);
    fullNames.forEach((name) => {
      const user = document.createElement("p");
      user.textContent = `${name}`;
      nameList.append(user);
    });
    console.log("Done.");
  } catch (error) {
    console.error(error);
    nameList.textContent = "";
    loading.textContent = "No users";
  } finally {
    await new Promise((resolve) => setTimeout(resolve, 100));
    if (loading.textContent === "Loading...") {
      loading.textContent = "";
    }
  }
}

withHeaderBtn.addEventListener("click", () => fetchUsers(true));
withoutHeaderBtn.addEventListener("click", () => fetchUsers(false));
