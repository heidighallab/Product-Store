var productNameInput = document.getElementById("productName");
var productPriceInput = document.getElementById("productPrice");
var productCategoryInput = document.getElementById("productCategory");
var productDescriptionInput = document.getElementById("productDescription");
var productImageInput = document.getElementById("productImage");
var defaultOptionElement = document.getElementById("defaultOption");
var containerElement = document.getElementById("containerElement");

var productsList = [];

if(localStorage.getItem("SatProductsList") != null)
{
  productsList = JSON.parse(localStorage.getItem("SatProductsList"))
  display(productsList)
}

function addProduct() {
  var product = {
    productName: productNameInput.value,
    productPrice: productPriceInput.value,
    productCategory: productCategoryInput.value,
    productDescription: productDescriptionInput.value,
    productImage: productImageInput.files[0].name,
  };

  productsList.push(product);

  localStorage.setItem("SatProductsList" , JSON.stringify(productsList))

  resetAllInputs();

  display();
}

function resetAllInputs() {
  productNameInput.value = null;
  productPriceInput.value = null;
  defaultOptionElement.selected = true;
  productDescriptionInput.value = null;
  productImageInput.value = null;
}

function display(targetList) {
  var productStr = ``;
  for (var i = 0; i < targetList.length; i++) {
    productStr += ` <div class="col">
                        <div class="item border shadow-sm p-2">
                            <div class="product-img-container mb-2">
                                <img class="w-100 h-100 object-fit-contain" src="./images/${targetList[i].productImage}" alt="">
                            </div>
                            <h3 class="fs-5">${targetList[i].productName}</h3>
                            <p class="text-secondary">${targetList[i].productDescription}</p>
                            <p><span class="fw-semibold">Category:</span> ${targetList[i].productCategory}</p>
                            <div class="d-flex justify-content-between">
                                <p class="fw-semibold">${targetList[i].productPrice} EGP</p>
                                <div>
                                    <i onclick="deleteProduct(${i})" class="fa-solid fa-trash-can fs-5 text-danger"></i>
                                    <i class="fa-solid fa-pen-to-square fs-5 text-success"></i>
                                </div>
                            </div>
                        </div>
                    </div>`;
  }

  containerElement.innerHTML = productStr;
}

function deleteProduct(deletedIndex)
{
  productsList.splice(deletedIndex , 1)

  localStorage.setItem("SatProductsList" , JSON.stringify(productsList))

  display()
}

function searchByProductName(searchValue)
{
  var filteredProductsList = []

  for(var i=0; i<productsList.length; i++)
  {
    if(productsList[i].productName.toLowerCase().includes(searchValue.toLowerCase()))
    {
      filteredProductsList.push(productsList[i])
    }
  }

  display(filteredProductsList)
}