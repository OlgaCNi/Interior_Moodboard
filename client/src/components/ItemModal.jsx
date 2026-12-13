import '../styles/itemModal.css';
import { useState } from 'react';
import Chair from '../assets/armchair.png';
import Light from '../assets/light.png';
import Textile from '../assets/textile.png';
import Decor from '../assets/decor.png';
import Plant from '../assets/plant.png';
import Art from '../assets/art.png';
import Other from '../assets/other.png';

export default function ItemModal({
  setItemModalIsOpen,
  selectedProduct,
  onSave,
  onDelete,
}) {
  const [productCategoryIsOpen, setProductCategoryIsOpen] = useState(false);
  const [categoryTypeImg, setCategoryTypeImg] = useState(Chair);
  const [productFormData, setProductFormData] = useState({
    name: selectedProduct.name,
    brand: selectedProduct.brand,
    category: selectedProduct.category,
    price: selectedProduct.price,
    img_url: selectedProduct.img_url,
    quantity: selectedProduct.quantity,
    link: selectedProduct.link,
  });

  function handleSubmit(e) {
    e.preventDefault();
    onSave({ ...productFormData, price: Number(productFormData.price) });
  }

  return (
    <div id="item-modal-box">
      <div id="item-modal-context">
        <div id="item-modal-context-header">
          <p id="item-modal-context-header-h">Edit Item</p>
          <button
            id="item-modal-context-header-closeBtn"
            type="button"
            onClick={() => setItemModalIsOpen(false)}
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
              value={productFormData.img_url}
              onChange={(e) =>
                setProductFormData((prev) => ({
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
              value={productFormData.name}
              onChange={(e) =>
                setProductFormData((prev) => ({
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
                {productFormData.category}
                <p id="item-arrow">&nbsp; &#11167;</p>
              </div>
            </div>
            {productCategoryIsOpen && (
              <ul id="productCategory-input">
                <li
                  value="furniture"
                  className="productCategory-option"
                  onClick={() => {
                    (setProductFormData((prev) => ({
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
                    (setProductFormData((prev) => ({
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
                    (setProductFormData((prev) => ({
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
                    (setProductFormData((prev) => ({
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
                    (setProductFormData((prev) => ({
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
                    (setProductFormData((prev) => ({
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
                    (setProductFormData((prev) => ({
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
            <div id="item-inpet-columns">
              <div>
                <label className="item-p" htmlFor="price-input">
                  Price <span className="must-star">*</span>
                </label>
                <input
                  type="text"
                  value={productFormData.price}
                  className="product-input"
                  id="price-input"
                  onChange={(e) => {
                    const value = e.target.value;
                    if (/^\d*\.?\d*$/.test(value)) {
                      setProductFormData((prev) => ({
                        ...prev,
                        price: value,
                      }));
                    }
                  }}
                />
              </div>
              <div>
                <label className="item-p" htmlFor="quantity-input">
                  Quantity <span className="must-star">*</span>
                </label>
                <input
                  id="quantity-input"
                  type="number"
                  min={1}
                  step={1}
                  className="product-input"
                  value={productFormData.quantity}
                  onChange={(e) =>
                    setProductFormData((prev) => ({
                      ...prev,
                      quantity: Number(e.target.value),
                    }))
                  }
                />
              </div>
            </div>
            <div id="item-inpet-columns">
              <div>
                <label className="item-p" htmlFor="brand-input">
                  Store/Brand <span className="must-star">*</span>
                </label>
                <input
                  type="text"
                  placeholder="E.g. IKEA"
                  value={productFormData.brand}
                  className="product-input"
                  id="brand-input"
                  onChange={(e) =>
                    setProductFormData((prev) => ({
                      ...prev,
                      brand: e.target.value,
                    }))
                  }
                />
              </div>
              <div>
                <label className="item-p" htmlFor="link-input">
                  Product link <span className="must-star">*</span>
                </label>
                <input
                  id="link-input"
                  placeholder="https://example.com"
                  type="text"
                  className="product-input"
                  value={productFormData.link}
                  onChange={(e) =>
                    setProductFormData((prev) => ({
                      ...prev,
                      link: e.target.value,
                    }))
                  }
                />
              </div>
            </div>
            <div id="itemModal-btns">
              <button
                type="button"
                id="deleteItem-btn"
                onClick={() => onDelete(selectedProduct.id)}
              >
                Delete Item
              </button>
              <button type="submit" id="saveItem-btn">
                Save Item
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
