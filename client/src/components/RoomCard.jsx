import { useState } from 'react';
import '../styles/roomCard.css';
import livingRoomImg from '../assets/living_room.png';
import bedroomImg from '../assets/bedroom.png';
import kitchenImg from '../assets/kitchen.png';
import bathroomImg from '../assets/bathroom.png';
import officeImg from '../assets/home_office.png';
import balconyImg from '../assets/balcony.png';
import closetImg from '../assets/closet.png';
import diningRoomImg from '../assets/dining_room.png';
import entrywayImg from '../assets/entryway.png';
import kidsRoomImg from '../assets/kids_room.png';
import laundaryImg from '../assets/laundary_room.png';
import storageImg from '../assets/storage_room.png';

const roomTypesImg = {
  livingRoom: livingRoomImg,
  bedroom: bedroomImg,
  kitchen: kitchenImg,
  bathroom: bathroomImg,
  office: officeImg,
  balcony: balconyImg,
  closet: closetImg,
  diningRoom: diningRoomImg,
  entryway: entrywayImg,
  kidsRoom: kidsRoomImg,
  laundary: laundaryImg,
  storage: storageImg,
};

export default function RoomCard({
  roomName,
  itemsCount,
  budget,
  roomType,
  onClick,
  onRename,
  onDelete,
  onRestore,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const roomImg = roomTypesImg[roomType] || livingRoomImg;

  // stopPropagation so the dots don't trigger the card's onClick
  const handleToggle = (e) => {
    e.stopPropagation();
    setMenuOpen((open) => !open);
  };

  return (
    <div id="roomCard-box" onClick={onClick}>
      <div>
        <img src={roomImg} id="roomCard-img" />
      </div>
      <div id="roomCard-text">
        <p id="roomCard-h">{roomName}</p>
        <div id="roomCard-p-box">
          <p className="roomCard-p">{itemsCount} items</p>
          <p className="roomCard-p">&nbsp;&nbsp;•&nbsp;&nbsp;</p>
          <p className="roomCard-p">₪{budget}</p>
        </div>
      </div>
      <div className="roomCard-menu">
        <button
          type="button"
          className="roomCard-menu-btn"
          onClick={handleToggle}
        >
          •••
        </button>
        {menuOpen && (
          <ul className="roomCard-menu-list">
            {onRestore ? (
              <>
                <li
                  onClick={(e) => {
                    e.stopPropagation();
                    setMenuOpen(false);
                    onRestore();
                  }}
                >
                  Restore
                </li>
                <li
                  onClick={(e) => {
                    e.stopPropagation();
                    setMenuOpen(false);
                    onDelete();
                  }}
                >
                  Delete
                </li>
              </>
            ) : (
              <>
                <li
                  onClick={(e) => {
                    e.stopPropagation();
                    setMenuOpen(false);
                    onRename();
                  }}
                >
                  Rename
                </li>
                <li
                  onClick={(e) => {
                    e.stopPropagation();
                    setMenuOpen(false);
                    onDelete();
                  }}
                >
                  Delete
                </li>
              </>
            )}
          </ul>
        )}
      </div>
    </div>
  );
}
