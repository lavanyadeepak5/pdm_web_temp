import React from 'react';
import type { MetroTile, SubLink } from '../../types';

interface MetroTileComponentProps {
  tile: MetroTile;
  onClick?: () => void;
}

const MetroTileComponent: React.FC<MetroTileComponentProps> = ({ tile, onClick }) => {
  const [showSubLinks, setShowSubLinks] = React.useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => {
          onClick?.();
          if (tile.subLinks) setShowSubLinks(!showSubLinks);
        }}
        className="w-full h-40 bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-lg shadow-lg p-6 flex flex-col justify-between transition-all hover:shadow-xl cursor-pointer transform hover:scale-105"
      >
        <div>
          <div className="text-4xl mb-2">{tile.icon}</div>
          <h3 className="text-lg font-bold text-left">{tile.title}</h3>
        </div>
        <div>
          <p className="text-sm text-left opacity-90">{tile.description}</p>
          {tile.count !== undefined && (
            <p className="text-2xl font-bold mt-2">{tile.count}</p>
          )}
        </div>
      </button>

      {/* Sub-links Dropdown */}
      {tile.subLinks && showSubLinks && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
          {tile.subLinks.map((link: SubLink, index: number) => (
            <a
              key={index}
              href={link.path}
              className="block px-4 py-3 text-gray-700 hover:bg-gray-100 first:rounded-t-lg last:rounded-b-lg flex items-center gap-2"
            >
              {link.icon && <span className="text-lg">{link.icon}</span>}
              {link.title}
            </a>
          ))}
        </div>
      )}
    </div>
  );
};

export default MetroTileComponent;
