import '../styles/addNewProductModal.css';
import Chair from '../assets/armchair.png';
import Light from '../assets/light.png';
import Textile from '../assets/textile.png';
import Decor from '../assets/decor.png';
import Plant from '../assets/plant.png';
import Art from '../assets/art.png';
import Other from '../assets/other.png';
import { useState } from 'react';

export default function AddNewProductModal({
  setNewProductModalIsOpen,
  handleCreateProduct,
}) {
  const [productCategoryIsOpen, setProductCategoryIsOpen] = useState(false);
  const [categoryTypeImg, setCategoryTypeImg] = useState(Chair);
  const [newProductFormData, setNewProductFormData] = useState({
    name: '',
    brand: '',
    category: 'Furniture',
    price: 0,
    img_url: '',
    quantity: 1,
    link: '',
  });

  function handleSubmit(e) {
    e.preventDefault();
    handleCreateProduct(newProductFormData);
  }

  return (
    <div id="newProduct-modal-box">
      <div id="newProduct-modal-context">
        <div id="newProduct-modal-context-header">
          <p id="newProduct-modal-context-header-h">New Item</p>
          <button
            id="newProduct-modal-context-header-closeBtn"
            type="button"
            onClick={() => setNewProductModalIsOpen(false)}
          >
            X
          </button>
        </div>
        <div>
          <form onSubmit={handleSubmit}>
            <label htmlFor="imgUrl-input" className="newProduct-p">
              Image URL <span className="must-star">*</span>
            </label>
            <input
              type="text"
              id="imgUrl-input"
              className="product-input"
              name="image"
              placeholder="https://example.com/image.jpg"
              value={newProductFormData.img_url}
              onChange={(e) =>
                setNewProductFormData((prev) => ({
                  ...prev,
                  img_url: e.target.value,
                }))
              }
            />
            <label htmlFor="productName-input" className="newProduct-p">
              Product name <span className="must-star">*</span>
            </label>
            <input
              type="text"
              id="productName-input"
              className="product-input"
              name="name"
              placeholder="E.g. Lounge Chair"
              value={newProductFormData.name}
              onChange={(e) =>
                setNewProductFormData((prev) => ({
                  ...prev,
                  name: e.target.value,
                }))
              }
            />
            <label htmlFor="productCategory-input" className="newProduct-p">
              Product category <span className="must-star">*</span>
            </label>
            <div id="productCategory-input-box">
              <div
                id="productCategory-input-type"
                onClick={() => setProductCategoryIsOpen(!productCategoryIsOpen)}
              >
                {' '}
                <img
                  className="category-img"
                  src={categoryTypeImg}
                  alt="categoryType-image"
                />
                {newProductFormData.category}
                <p id="newProduct-arrow">&nbsp; &#11167;</p>
              </div>
            </div>
            {productCategoryIsOpen && (
              <ul id="productCategory-input">
                <li
                  value="furniture"
                  className="productCategory-option"
                  onClick={() => {
                    (setNewProductFormData((prev) => ({
                      ...prev,
                      category: 'Furniture',
                    })),
                      setCategoryTypeImg(Chair));
                  }}
                >
                  <img
                    className="category-img"
                    src={Chair}
                    alt="Furniture_image"
                  />
                  Furniture
                </li>
                <li
                  value="lighting"
                  className="productCategory-option"
                  onClick={() => {
                    (setNewProductFormData((prev) => ({
                      ...prev,
                      category: 'Lighting',
                    })),
                      setCategoryTypeImg(Light));
                  }}
                >
                  <img
                    className="category-img"
                    src={Light}
                    alt="lighting_image"
                  />
                  Lighting
                </li>
                <li
                  value="textiles"
                  className="productCategory-option"
                  onClick={() => {
                    (setNewProductFormData((prev) => ({
                      ...prev,
                      category: 'Textiles',
                    })),
                      setCategoryTypeImg(Textile));
                  }}
                >
                  <img
                    className="category-img"
                    src={Textile}
                    alt="textile_image"
                  />
                  Textiles
                </li>
                <li
                  value="decor"
                  className="productCategory-option"
                  onClick={() => {
                    (setNewProductFormData((prev) => ({
                      ...prev,
                      category: 'Decor',
                    })),
                      setCategoryTypeImg(Decor));
                  }}
                >
                  <img className="category-img" src={Decor} alt="decor_image" />
                  Decor
                </li>
                <li
                  value="plants"
                  className="productCategory-option"
                  onClick={() => {
                    (setNewProductFormData((prev) => ({
                      ...prev,
                      category: 'Plants',
                    })),
                      setCategoryTypeImg(Plant));
                  }}
                >
                  <img className="category-img" src={Plant} alt="plant_image" />
                  Plants
                </li>
                <li
                  value="art"
                  className="productCategory-option"
                  onClick={() => {
                    (setNewProductFormData((prev) => ({
                      ...prev,
                      category: 'Art',
                    })),
                      setCategoryTypeImg(Art));
                  }}
                >
                  <img className="category-img" src={Art} alt="art_image" />
                  Art
                </li>
                <li
                  value="other"
                  className="productCategory-option"
                  onClick={() => {
                    (setNewProductFormData((prev) => ({
                      ...prev,
                      category: 'Other',
                    })),
                      setCategoryTypeImg(Other));
                  }}
                >
                  <img className="category-img" src={Other} alt="other_image" />
                  Other
                </li>
              </ul>
            )}
            <div id="newProduct-inpet-columns">
              <div>
                <label className="newProduct-p" htmlFor="price-input">
                  Price <span className="must-star">*</span>
                </label>
                <input
                  type="text"
                  value={newProductFormData.price}
                  className="product-input"
                  id="price-input"
                  onChange={(e) =>
                    setNewProductFormData((prev) => ({
                      ...prev,
                      price: e.target.value,
                    }))
                  }
                />
              </div>
              <div>
                <label className="newProduct-p" htmlFor="quantity-input">
                  Quantity <span className="must-star">*</span>
                </label>
                <input
                  id="quantity-input"
                  type="number"
                  min={1}
                  step={1}
                  className="product-input"
                  value={newProductFormData.quantity}
                  onChange={(e) =>
                    setNewProductFormData((prev) => ({
                      ...prev,
                      quantity: e.target.value,
                    }))
                  }
                />
              </div>
            </div>
            <div id="newProduct-inpet-columns">
              <div>
                <label className="newProduct-p" htmlFor="price-input">
                  Store/Brand <span className="must-star">*</span>
                </label>
                <input
                  type="text"
                  placeholder="E.g. IKEA"
                  value={newProductFormData.brand}
                  className="product-input"
                  id="brand-input"
                  onChange={(e) =>
                    setNewProductFormData((prev) => ({
                      ...prev,
                      brand: e.target.value,
                    }))
                  }
                />
              </div>
              <div>
                <label className="newProduct-p" htmlFor="link-input">
                  Product link <span className="must-star">*</span>
                </label>
                <input
                  id="link-input"
                  placeholder="https//:example.com"
                  type="text"
                  className="product-input"
                  value={newProductFormData.link}
                  onChange={(e) =>
                    setNewProductFormData((prev) => ({
                      ...prev,
                      link: e.target.value,
                    }))
                  }
                />
              </div>
            </div>
            <button type="submit" id="addItem-btn">
              Add Item
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
