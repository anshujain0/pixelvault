// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract PixelVault {
      
    //Contract owner
    address public owner;
    
    // Total photos uploaded across all users
    uint256 public totalPhotos;
    
    //Photo metadata structure
    struct Photo {
        string cid;           // IPFS content identifier
        string filename;      // Original filename for UX
        uint40 timestamp;     // Upload time 
        address owner;        // Photo owner
    }
    
    // Mapping: user address => array of their photo IDs
    mapping(address => uint256[]) private userPhotos;
    
    // Mapping: photo ID => Photo struct
    mapping(uint256 => Photo) private photos;
    
    // Mapping: photo ID => owner address
    mapping(uint256 => address) private photoOwners;
    
    //Emitted when a photo is uploaded
    event PhotoUploaded(
        uint256 indexed photoId,
        address indexed owner,
        string cid,
        string filename,
        uint40 timestamp
    );
    
    event OwnershipTransferred(address indexed previousOwner, address indexed newOwner);
    
    //Modifiers
    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this");
        _;
    }
    
    modifier onlyPhotoOwner(uint256 _photoId) {
        require(photoOwners[_photoId] == msg.sender, "Not photo owner");
        _;
    }
    
    // Constructor
    constructor() {
        owner = msg.sender;
    }
    
    //Upload a photo's metadata to the blockchain
    function uploadPhoto(
        string calldata _cid,
        string calldata _filename
    ) external returns (uint256) {
        require(bytes(_cid).length > 0, "CID cannot be empty");
        require(bytes(_filename).length > 0, "Filename cannot be empty");
        
        totalPhotos++;
        uint256 photoId = totalPhotos;
        
        // Create photo record
        photos[photoId] = Photo({
            cid: _cid,
            filename: _filename,
            timestamp: uint40(block.timestamp),
            owner: msg.sender
        });
        
        // Update ownership tracking
        photoOwners[photoId] = msg.sender;
        userPhotos[msg.sender].push(photoId);
        
        emit PhotoUploaded(
            photoId,
            msg.sender,
            _cid,
            _filename,
            uint40(block.timestamp)
        );
        
        return photoId;
    }
    
    //Get all photo IDs owned by a specific user
    function getUserPhotos(address _user) external view returns (uint256[] memory) {
        return userPhotos[_user];
    }
    
    //Get photo metadata by ID
    function getPhoto(uint256 _photoId) external view returns (Photo memory) {
        require(_photoId > 0 && _photoId <= totalPhotos, "Invalid photo ID");
        return photos[_photoId];
    }
    
    //Check if an address owns a specific photo
    function isPhotoOwner(uint256 _photoId, address _user) external view returns (bool) {
        return photoOwners[_photoId] == _user;
    }
    
    // Get total number of photos uploaded by a user
    function getUserPhotoCount(address _user) external view returns (uint256) {
        return userPhotos[_user].length;
    }
    
    //Transfer contract ownership (for upgrades/governance)
    function transferOwnership(address _newOwner) external onlyOwner {
        require(_newOwner != address(0), "Invalid address");
        address oldOwner = owner;
        owner = _newOwner;
        emit OwnershipTransferred(oldOwner, _newOwner);
    }
}