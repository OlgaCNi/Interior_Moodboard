import '../styles/projectBoardPage.css';
import { Link, useParams } from 'react-router-dom';
import MoodHomeBtn from '../components/buttons/MoodHomeBtn';
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';
import { getOneProject, getAllProjects } from '../services/projectService.js';
import Chair from '../assets/armchair.png';
import Light from '../assets/light.png';
import Textile from '../assets/textile.png';
import Decor from '../assets/decor.png';
import Plant from '../assets/plant.png';
import Art from '../assets/art.png';
import Other from '../assets/other.png';
import All from '../assets/all.png';
import LinkImg from '../assets/link-45deg.svg';
import {
  deleteProduct,
  getAllProducts,
  createNewProduct,
  updateProduct,
} from '../services/productService.js';
import AddNewProductModal from '../components/AddNewProductModal.jsx';
import ItemModal from '../components/ItemModal.jsx';
import {
  getAllMoodboardItems,
  createMoodboardItem,
  updateMoodboardItem,
  removeMoodboardItem,
} from '../services/moodboardService.js';
import { Rnd } from 'react-rnd';
import html2canvas from 'html2canvas';
import { useRef } from 'react';

export default function ProjectBoardPage() {
  const [headerMenuIsOPen, setHeaderMenuIsOPen] = useState(false);
  const [roomTypeIsOpen, setRoomTypeIsOpen] = useState(false);
  const { logout, user, token } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams();
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [products, setProducts] = useState([]);
  const [projects, setProjects] = useState([]);
  const [newProductModalIsOpen, setNewProductModalIsOpen] = useState(false);
  const [itemModalIsOpen, setItemModalIsOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState({});
  const [moodboardItems, setMoodboardItems] = useState([]);
  const [selectedMoodboardItemId, setSelectedMoodboardItemId] = useState(null);
  const canvasRef = useRef(null);

  const selectedItem = moodboardItems.find(
    (item) => item.id === selectedMoodboardItemId
  );
  const selectedProductCount = moodboardItems.filter(
    (item) => item.product_id === selectedProduct.id
  ).length;
  const filteredProducts =
    selectedCategory === 'all'
      ? products
      : products.filter(
          (product) => product.category.toLowerCase() === selectedCategory
        );

  const totalBudget = moodboardItems.reduce((sum, item) => {
    const product = products.find((product) => product.id === item.product_id);
    return product ? sum + Number(product.price) : sum;
  }, 0);

  function handleLogout() {
    logout();
    navigate('/home');
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const project = await getOneProject(id, token);
        const projects = await getAllProjects(token);
        setSelectedProject(project);
        setProjects(projects);
      } catch (error) {
        console.error(
          error.response?.data?.error || 'Failed to load the project'
        );
      }
    };
    fetchData();
  }, [token, id]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const products = await getAllProducts(id, token);
        setProducts(products);
      } catch (error) {
        console.error(
          error.response?.data?.error || 'Failed to load the products'
        );
      }
    };
    fetchData();
  }, [id, token]);

  function handleNavigate(projectId) {
    navigate(`/projects/${projectId}`);
    setRoomTypeIsOpen(false);
  }

  async function handleCreateProduct({
    name,
    brand,
    category,
    price,
    img_url,
    quantity,
    link,
  }) {
    try {
      const newProduct = await createNewProduct(
        id,
        {
          name,
          brand,
          category,
          price,
          img_url,
          quantity,
          link,
        },
        token
      );
      setProducts((prev) => [...prev, newProduct]);
      setNewProductModalIsOpen(false);
    } catch (error) {
      console.error(error.response?.data?.error || 'Failed to create product');
    }
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const items = await getAllMoodboardItems(id, token);
        setMoodboardItems(items);
      } catch (error) {
        console.error(
          error.response?.data?.error || 'Failed to load the items'
        );
      }
    };
    fetchData();
  }, [id, token]);

  async function handleSaveProduct(formData) {
    try {
      const updated = await updateProduct(selectedProduct.id, formData, token);
      setProducts((prev) =>
        prev.map((p) => (p.id === updated.id ? updated : p))
      );
      setSelectedProduct(updated);
      setItemModalIsOpen(false);
    } catch (error) {
      console.error(error.response?.data?.error || 'Failed to update item');
    }
  }

  async function handleDeleteProduct(productId) {
    try {
      const deleted = await deleteProduct(productId, token);
      setProducts((prev) => prev.filter((p) => p.id !== deleted.id));
      setSelectedProduct({});
      setSelectedMoodboardItemId(null);
      setMoodboardItems((prev) =>
        prev.filter((item) => item.product_id !== deleted.id)
      );
      setItemModalIsOpen(false);
    } catch (error) {
      console.error(error.response?.data?.error || 'Failed to delete item');
    }
  }

  async function handleAddToBoard(productId) {
    try {
      const newItem = await createMoodboardItem(id, productId, token);
      setMoodboardItems((prev) => [...prev, newItem]);
      setSelectedMoodboardItemId(newItem.id);
    } catch (error) {
      console.error(error.response?.data?.error || 'Failed to create item');
    }
  }

  async function handleDragStop(itemId, x, y) {
    try {
      setMoodboardItems((prev) =>
        prev.map((item) =>
          item.id === itemId ? { ...item, x_position: x, y_position: y } : item
        )
      );
      await updateMoodboardItem(
        itemId,
        { x_position: x, y_position: y },
        token
      );
    } catch (error) {
      console.error(error.response?.data?.error || 'Failed to update item');
    }
  }

  async function removeItem(itemId) {
    try {
      const removed = await removeMoodboardItem(itemId, token);
      setMoodboardItems((prev) =>
        prev.filter((item) => item.id !== removed.id)
      );
      if (itemId === selectedMoodboardItemId) setSelectedMoodboardItemId(null);
    } catch (error) {
      console.error(error.response?.data?.error || 'Failed to remove item');
    }
  }

  function handleRemoveSelected() {
    if (selectedMoodboardItemId) removeItem(selectedMoodboardItemId);
  }

  function handleDecreaseQuantity() {
    const items = moodboardItems.filter(
      (item) => item.product_id === selectedProduct.id
    );
    const last = items[items.length - 1];
    if (last) removeItem(last.id);
  }

  async function handleResizeStop(itemId, width, height, position) {
    try {
      const newWidth = parseInt(width);
      const newHeight = parseInt(height);

      setMoodboardItems((prev) =>
        prev.map((item) =>
          item.id === itemId
            ? {
                ...item,
                width: newWidth,
                height: newHeight,
                x_position: position.x,
                y_position: position.y,
              }
            : item
        )
      );

      await updateMoodboardItem(
        itemId,
        {
          width: newWidth,
          height: newHeight,
          x_position: position.x,
          y_position: position.y,
        },
        token
      );
    } catch (error) {
      console.error(error.response?.data?.error || 'Failed to resize item');
    }
  }

  async function handleLayerChange(direction) {
    try {
      const delta = direction === 'up' ? 1 : -1;
      const newZIndex = selectedItem.z_index + delta;

      if (newZIndex < 0) {
        return;
      }

      setMoodboardItems((prev) =>
        prev.map((item) =>
          item.id === selectedMoodboardItemId
            ? { ...item, z_index: newZIndex }
            : item
        )
      );

      await updateMoodboardItem(
        selectedMoodboardItemId,
        { z_index: newZIndex },
        token
      );
    } catch (error) {
      console.error(error.response?.data?.error || 'Failed to update layer');
    }
  }

  async function handleSaveAsImage() {
    try {
      const canvasElement = await html2canvas(canvasRef.current, {
        useCORS: true,
      });
      const image = canvasElement.toDataURL('image/png');

      const link = document.createElement('a');
      link.href = image;
      link.download = `${selectedProject?.name || 'moodboard'}.png`;
      link.click();
    } catch (error) {
      console.error('Failed to save image:', error);
    }
  }

  return (
    <>
      <div id="projectBoardPage-box">
        <header id="projectBoardPage-header-box">
          <div id="projectBoardPage-header-home-btn">
            <MoodHomeBtn />
          </div>
          <div id="projectBoardPage-header-back-box">
            <Link id="header-back-btn" to="/myprojects">
              ← My Projects
            </Link>
          </div>
          <div id="projectBoardPage-header-roomType-box">
            <div
              id="projectBoardPage-header-roomType"
              onClick={() => setRoomTypeIsOpen(!roomTypeIsOpen)}
            >
              {selectedProject?.name}
              <p id="arrow">&nbsp; &#11167;</p>
            </div>
            {roomTypeIsOpen && (
              <ul id="roomName-box">
                {projects.map((project) => (
                  <li
                    key={project.id}
                    id="roomName-option"
                    onClick={() => handleNavigate(project.id)}
                  >
                    {project.name}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div id="projectBoardPage-header-btns">
            {/* <button type="button" className="arrow-btn1">
              &#8630;
            </button>
            <button type="button" className="arrow-btn2">
              &#8631;
            </button> */}
            <button type="button" id="save-btn" onClick={handleSaveAsImage}>
              Save
            </button>
            <div id="headerMenu">
              <button
                id="headerMenu-btn"
                type="button"
                onClick={() => setHeaderMenuIsOPen(!headerMenuIsOPen)}
              >
                {user?.name} &#11167;
              </button>
              {headerMenuIsOPen && (
                <div id="headerMenu-dropdown">
                  <button
                    type="button"
                    className="headerMenu-dropdown-btn"
                    onClick={handleLogout}
                  >
                    Log out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>
        <div id="projectBoardPage-content">
          <aside id="projectBoardPage-sidebar-box">
            <div
              className="projectBoardPage-sidebar-column"
              id="projectBoardPage-sidebar-category"
            >
              <p className="projectBoardPage-sidebar-h">CATEGORY</p>
              <nav>
                <ul>
                  <li>
                    <button
                      type="button"
                      className="categoty"
                      onClick={() => setSelectedCategory('all')}
                    >
                      <img className="category-img" src={All} alt="all_image" />
                      All
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      className="categoty"
                      onClick={() => setSelectedCategory('furniture')}
                    >
                      <img
                        className="category-img"
                        src={Chair}
                        alt="Furniture_image"
                      />
                      Furniture
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      className="categoty"
                      onClick={() => setSelectedCategory('lighting')}
                    >
                      <img
                        className="category-img"
                        src={Light}
                        alt="lighting_image"
                      />
                      Lighting
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      className="categoty"
                      onClick={() => setSelectedCategory('textiles')}
                    >
                      <img
                        className="category-img"
                        src={Textile}
                        alt="textile_image"
                      />
                      Textiles
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      className="categoty"
                      onClick={() => setSelectedCategory('decor')}
                    >
                      <img
                        className="category-img"
                        src={Decor}
                        alt="decor_image"
                      />
                      Decor
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      className="categoty"
                      onClick={() => setSelectedCategory('plants')}
                    >
                      <img
                        className="category-img"
                        src={Plant}
                        alt="plant_image"
                      />
                      Plants
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      className="categoty"
                      onClick={() => setSelectedCategory('art')}
                    >
                      <img className="category-img" src={Art} alt="art_image" />
                      Art
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      className="categoty"
                      onClick={() => setSelectedCategory('other')}
                    >
                      <img
                        className="category-img"
                        src={Other}
                        alt="other_image"
                      />
                      Other
                    </button>
                  </li>
                </ul>
              </nav>
            </div>
            <div
              className="projectBoardPage-sidebar-column"
              id="projectBoardPage-sidebar-item"
            >
              <p className="projectBoardPage-sidebar-h">
                MY PRODUCTS ({products.length})
              </p>
              <div id="projectBoardPage-sidebar-items-btn-box">
                <div className="projectBoardPage-sidebar-items-box">
                  {filteredProducts.map((product) => {
                    const count = moodboardItems.filter(
                      (item) => item.product_id === product.id
                    ).length;
                    return (
                      <div
                        key={product.id}
                        className="product-box"
                        onClick={() => {
                          setSelectedProduct(product);
                          setSelectedMoodboardItemId(null);
                        }}
                      >
                        <div
                          className="projectBoardPage-sidebar-items-box-img"
                          onClick={(e) => {
                            (e.stopPropagation(),
                              setSelectedProduct(product),
                              handleAddToBoard(product.id));
                          }}
                        >
                          <img
                            src={product.img_no_bg || product.img_url}
                            alt="product_image"
                            className="product-img"
                          />
                        </div>
                        <div
                          onClick={() => setItemModalIsOpen(true)}
                          id="projectBoardPage-sidebar-items-box-text"
                        >
                          <p className="product-name">
                            {product.name}, {count}
                          </p>
                          <p className="product-brand">{product.brand}</p>
                          <p className="product-price">₪ {product.price}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div id="projectBoardPage-sidebar-btn-box">
                  <button
                    id="projectBoardPage-sidebar-addItem-btn"
                    type="button"
                    onClick={() => setNewProductModalIsOpen(true)}
                  >
                    + Add Product
                  </button>
                </div>
              </div>
            </div>
          </aside>
          <div id="projectBoardPage-canvas-box" ref={canvasRef}>
            {moodboardItems.map((item) => {
              const product = products.find((p) => p.id === item.product_id);
              if (!product) {
                return null;
              }

              return (
                <Rnd
                  bounds="parent"
                  key={item.id}
                  position={{ x: item.x_position, y: item.y_position }}
                  size={{ width: item.width, height: item.height }}
                  style={{ zIndex: item.z_index }}
                  onClick={() => {
                    (setSelectedProduct(product),
                      setSelectedMoodboardItemId(item.id));
                  }}
                  onDragStop={(e, d) => handleDragStop(item.id, d.x, d.y)}
                  onResizeStop={(e, direction, ref, delta, position) => {
                    handleResizeStop(
                      item.id,
                      ref.style.width,
                      ref.style.height,
                      position
                    );
                  }}
                >
                  <img
                    draggable={false}
                    src={product.img_no_bg || product.img_url}
                    alt="item_image"
                    style={{ width: '100%', height: '100%' }}
                  />
                </Rnd>
              );
            })}
          </div>
          <aside id="projectBoardPage-rightSidebar-box">
            {selectedProduct.name ? (
              <div className="projectBoardPage-rightSidebar-column">
                <div>
                  <p className="projectBoardPage-rightSidebar-h">
                    {selectedProduct.name}
                  </p>
                </div>
                <div id="projectBoardPage-rightSidebar-img-box">
                  <img
                    src={selectedProduct.img_no_bg || selectedProduct.img_url}
                    alt="selected-product-image"
                    id="projectBoardPage-rightSidebar-img"
                  />
                </div>
                <div className="projectBoardPage-rightSidebar-input1">
                  <p className="projectBoardPage-rightSidebar-p">Quantity</p>
                  <div id="projectBoardPage-rightSidebar-input-number">
                    <button
                      type="button"
                      className="projectBoardPage-rightSidebar-input-number-btn projectBoardPage-rightSidebar-input-number-btn1"
                      onClick={handleDecreaseQuantity}
                      disabled={selectedProductCount === 0}
                    >
                      -
                    </button>
                    <input
                      type="text"
                      id="projectBoardPage-rightSidebar-input-number-field"
                      value={selectedProductCount}
                      readOnly
                    />
                    <button
                      type="button"
                      className="projectBoardPage-rightSidebar-input-number-btn projectBoardPage-rightSidebar-input-number-btn2"
                      onClick={() => handleAddToBoard(selectedProduct.id)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="projectBoardPage-rightSidebar-input2">
                  <p className="projectBoardPage-rightSidebar-p">Size</p>
                  <div className="input-size-box">
                    <div className="input-size">
                      <span className="input-size-prefix">
                        W&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;cm
                      </span>
                      <input
                        type="text"
                        name="width"
                        className="input-size-field"
                        value={selectedItem?.width ?? ''}
                        readOnly
                      />
                    </div>
                    <div className="input-size">
                      <span className="input-size-prefix">
                        H&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;cm
                      </span>
                      <input
                        type="text"
                        name="width"
                        className="input-size-field"
                        value={selectedItem?.height ?? ''}
                        readOnly
                      />
                    </div>
                  </div>
                </div>
                <div className="projectBoardPage-rightSidebar-input2">
                  <p className="projectBoardPage-rightSidebar-p">Position</p>
                  <div className="input-size-box">
                    <div className="input-size">
                      <span className="input-size-prefix">
                        X&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;px
                      </span>
                      <input
                        type="text"
                        name="width"
                        className="input-size-field"
                        value={selectedItem?.x_position ?? ''}
                        readOnly
                      />
                    </div>
                    <div className="input-size">
                      <span className="input-size-prefix">
                        Y&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;px
                      </span>
                      <input
                        type="text"
                        name="width"
                        className="input-size-field"
                        value={selectedItem?.y_position ?? ''}
                        readOnly
                      />
                    </div>
                  </div>
                </div>
                <div className="projectBoardPage-rightSidebar-input1">
                  <p className="projectBoardPage-rightSidebar-p">Layer</p>
                  <div id="projectBoardPage-rightSidebar-input-arrow">
                    <button
                      type="button"
                      className="projectBoardPage-rightSidebar-input-number-btn projectBoardPage-rightSidebar-input-arrow-btn1"
                      onClick={() => handleLayerChange('up')}
                      disabled={!selectedItem}
                    >
                      &#8593;
                    </button>
                    <button
                      type="button"
                      className="projectBoardPage-rightSidebar-input-number-btn projectBoardPage-rightSidebar-input-arrow-btn2"
                      onClick={() => handleLayerChange('down')}
                      disabled={!selectedItem}
                    >
                      &#8595;
                    </button>
                  </div>
                </div>
                <div id="projectBoardPage-rightSidebar-price-box">
                  <p className="projectBoardPage-rightSidebar-p">Price</p>
                  <p className="projectBoardPage-rightSidebar-h2">
                    &#8362;{selectedProduct.price}
                  </p>
                </div>
                <div id="projectBoardPage-rightSidebar-link-box">
                  <div id="projectBoardPage-rightSidebar-link-p">
                    Open product link
                  </div>
                  <a
                    id="projectBoardPage-rightSidebar-link-btn"
                    href={selectedProduct.link}
                    target="_blank"
                    rel="noopener"
                  >
                    <img
                      src={LinkImg}
                      alt="link-image"
                      id="projectBoardPage-rightSidebar-link-img"
                    />
                  </a>
                </div>
                <div>
                  <button
                    type="button"
                    id="projectBoardPage-rightSidebar-remove-btn"
                    onClick={handleRemoveSelected}
                    disabled={!selectedMoodboardItemId}
                  >
                    {' '}
                    <div id="projectBoardPage-rightSidebar-remove-btn-img"></div>
                    Remove from board
                  </button>
                </div>
              </div>
            ) : (
              <div className="projectBoardPage-rightSidebar-column">
                Choose a product
              </div>
            )}
          </aside>
        </div>
        <div id="projectBoardPage-total-box">
          <div id="projectBoardPage-total-items">
            {moodboardItems.length} items
          </div>
          <div id="projectBoardPage-total-price">
            <p className="projectBoardPage-total-price-p">TOTAL</p>
            <p className="projectBoardPage-total-price-p">₪ {totalBudget}</p>
          </div>
        </div>
      </div>
      {newProductModalIsOpen && (
        <AddNewProductModal
          setNewProductModalIsOpen={setNewProductModalIsOpen}
          handleCreateProduct={handleCreateProduct}
        />
      )}
      {itemModalIsOpen && (
        <ItemModal
          setItemModalIsOpen={setItemModalIsOpen}
          selectedProduct={selectedProduct}
          onSave={handleSaveProduct}
          onDelete={handleDeleteProduct}
        />
      )}
    </>
  );
}
