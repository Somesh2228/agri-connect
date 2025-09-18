# Agri-Connect Database Schema

## Overview
This document outlines the database schema for the Agri-Connect agricultural marketplace platform.

## Tables

### 1. Users
```sql
CREATE TABLE users (
  id VARCHAR(36) PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  user_type ENUM('farmer', 'quality_checker', 'buyer') NOT NULL,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  phone VARCHAR(15),
  address TEXT,
  city VARCHAR(100),
  state VARCHAR(100),
  country VARCHAR(100) DEFAULT 'India',
  postal_code VARCHAR(10),
  profile_image_url VARCHAR(500),
  email_verified BOOLEAN DEFAULT FALSE,
  is_active BOOLEAN DEFAULT TRUE,
  preferred_language ENUM('en', 'hi', 'mr') DEFAULT 'en',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### 2. Farmers (Extended user profile)
```sql
CREATE TABLE farmers (
  id VARCHAR(36) PRIMARY KEY,
  user_id VARCHAR(36) NOT NULL,
  farm_name VARCHAR(200),
  farm_size DECIMAL(8,2), -- in acres
  farming_experience INT, -- years
  specialization TEXT, -- types of crops grown
  bio TEXT,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### 3. Quality Checkers (Extended user profile)
```sql
CREATE TABLE quality_checkers (
  id VARCHAR(36) PRIMARY KEY,
  user_id VARCHAR(36) NOT NULL,
  certification_details TEXT,
  experience_years INT,
  specialization TEXT, -- crop types they specialize in
  bio TEXT,
  rating DECIMAL(2,1) DEFAULT 0.0,
  total_evaluations INT DEFAULT 0,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### 4. Buyers (Extended user profile)
```sql
CREATE TABLE buyers (
  id VARCHAR(36) PRIMARY KEY,
  user_id VARCHAR(36) NOT NULL,
  company_name VARCHAR(200),
  business_type ENUM('wholesaler', 'retailer', 'processor', 'exporter', 'individual'),
  business_license VARCHAR(100),
  preferred_crops TEXT,
  bio TEXT,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### 5. Crops
```sql
CREATE TABLE crops (
  id VARCHAR(36) PRIMARY KEY,
  farmer_id VARCHAR(36) NOT NULL,
  crop_name VARCHAR(100) NOT NULL,
  variety VARCHAR(100),
  quantity DECIMAL(10,2) NOT NULL, -- in kg/tonnes
  unit ENUM('kg', 'tonnes', 'quintals') DEFAULT 'kg',
  price_per_unit DECIMAL(10,2),
  harvest_date DATE,
  expected_available_date DATE,
  description TEXT,
  location_city VARCHAR(100),
  location_state VARCHAR(100),
  quality_grade ENUM('A', 'B', 'C', 'pending', 'not_graded') DEFAULT 'not_graded',
  quality_checker_id VARCHAR(36) NULL,
  quality_check_date TIMESTAMP NULL,
  quality_notes TEXT,
  is_available BOOLEAN DEFAULT TRUE,
  is_organic BOOLEAN DEFAULT FALSE,
  status ENUM('draft', 'published', 'sold', 'expired') DEFAULT 'draft',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (farmer_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (quality_checker_id) REFERENCES users(id) ON DELETE SET NULL
);
```

### 6. Crop Images
```sql
CREATE TABLE crop_images (
  id VARCHAR(36) PRIMARY KEY,
  crop_id VARCHAR(36) NOT NULL,
  image_url VARCHAR(500) NOT NULL,
  alt_text VARCHAR(200),
  is_primary BOOLEAN DEFAULT FALSE,
  uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (crop_id) REFERENCES crops(id) ON DELETE CASCADE
);
```

### 7. Disease Identification Posts
```sql
CREATE TABLE disease_posts (
  id VARCHAR(36) PRIMARY KEY,
  farmer_id VARCHAR(36) NOT NULL,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  crop_affected VARCHAR(100),
  symptoms TEXT,
  location_city VARCHAR(100),
  location_state VARCHAR(100),
  status ENUM('open', 'solved', 'closed') DEFAULT 'open',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (farmer_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### 8. Disease Post Images
```sql
CREATE TABLE disease_images (
  id VARCHAR(36) PRIMARY KEY,
  disease_post_id VARCHAR(36) NOT NULL,
  image_url VARCHAR(500) NOT NULL,
  alt_text VARCHAR(200),
  uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (disease_post_id) REFERENCES disease_posts(id) ON DELETE CASCADE
);
```

### 9. Disease Solutions/Suggestions
```sql
CREATE TABLE disease_solutions (
  id VARCHAR(36) PRIMARY KEY,
  disease_post_id VARCHAR(36) NOT NULL,
  farmer_id VARCHAR(36) NOT NULL, -- farmer providing solution
  solution_text TEXT NOT NULL,
  is_verified BOOLEAN DEFAULT FALSE, -- can be verified by experts
  upvotes INT DEFAULT 0,
  downvotes INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (disease_post_id) REFERENCES disease_posts(id) ON DELETE CASCADE,
  FOREIGN KEY (farmer_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### 10. Solution Votes
```sql
CREATE TABLE solution_votes (
  id VARCHAR(36) PRIMARY KEY,
  solution_id VARCHAR(36) NOT NULL,
  user_id VARCHAR(36) NOT NULL,
  vote_type ENUM('upvote', 'downvote') NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (solution_id) REFERENCES disease_solutions(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE KEY unique_user_solution_vote (solution_id, user_id)
);
```

### 11. Conversations (Buyer-Farmer Communication)
```sql
CREATE TABLE conversations (
  id VARCHAR(36) PRIMARY KEY,
  buyer_id VARCHAR(36) NOT NULL,
  farmer_id VARCHAR(36) NOT NULL,
  crop_id VARCHAR(36) NULL, -- crop this conversation is about
  subject VARCHAR(200),
  status ENUM('active', 'closed') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (buyer_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (farmer_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (crop_id) REFERENCES crops(id) ON DELETE SET NULL
);
```

### 12. Messages
```sql
CREATE TABLE messages (
  id VARCHAR(36) PRIMARY KEY,
  conversation_id VARCHAR(36) NOT NULL,
  sender_id VARCHAR(36) NOT NULL,
  message_text TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (conversation_id) REFERENCES conversations(id) ON DELETE CASCADE,
  FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### 13. Notifications
```sql
CREATE TABLE notifications (
  id VARCHAR(36) PRIMARY KEY,
  user_id VARCHAR(36) NOT NULL,
  title VARCHAR(200) NOT NULL,
  message TEXT NOT NULL,
  type ENUM('new_crop', 'quality_update', 'new_message', 'disease_solution', 'general') NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  related_id VARCHAR(36) NULL, -- ID of related object (crop, message, etc.)
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

## Indexes for Performance

```sql
-- User-related indexes
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_type ON users(user_type);
CREATE INDEX idx_users_active ON users(is_active);

-- Crop-related indexes
CREATE INDEX idx_crops_farmer ON crops(farmer_id);
CREATE INDEX idx_crops_status ON crops(status);
CREATE INDEX idx_crops_available ON crops(is_available);
CREATE INDEX idx_crops_quality ON crops(quality_grade);
CREATE INDEX idx_crops_location ON crops(location_city, location_state);
CREATE INDEX idx_crops_harvest_date ON crops(harvest_date);

-- Disease post indexes
CREATE INDEX idx_disease_farmer ON disease_posts(farmer_id);
CREATE INDEX idx_disease_status ON disease_posts(status);
CREATE INDEX idx_disease_created ON disease_posts(created_at);

-- Communication indexes
CREATE INDEX idx_conversations_buyer ON conversations(buyer_id);
CREATE INDEX idx_conversations_farmer ON conversations(farmer_id);
CREATE INDEX idx_messages_conversation ON messages(conversation_id);
CREATE INDEX idx_messages_unread ON messages(is_read);

-- Notification indexes
CREATE INDEX idx_notifications_user ON notifications(user_id);
CREATE INDEX idx_notifications_unread ON notifications(is_read);
```

## Sample Data Relationships

1. **User Registration Flow**: User → Farmer/QualityChecker/Buyer profile
2. **Crop Listing Flow**: Farmer → Crop → Crop Images → Quality Check
3. **Disease Help Flow**: Farmer → Disease Post → Disease Images → Solutions → Votes
4. **Communication Flow**: Buyer → Conversation with Farmer → Messages
5. **Notification Flow**: System events → Notifications to relevant users