-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create vineyards table
CREATE TABLE vineyards (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  area DECIMAL(10,2) NOT NULL,
  variety TEXT NOT NULL,
  age INTEGER NOT NULL,
  location JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create activities table
CREATE TABLE activities (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  vineyard_id UUID REFERENCES vineyards(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  type TEXT NOT NULL,
  status TEXT DEFAULT 'pending',
  date DATE NOT NULL,
  assigned_to UUID,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create quality_tests table
CREATE TABLE quality_tests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  vineyard_id UUID REFERENCES vineyards(id) ON DELETE CASCADE,
  ph DECIMAL(4,2) NOT NULL,
  sugar DECIMAL(5,2) NOT NULL,
  acidity DECIMAL(5,2) NOT NULL,
  test_date DATE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create production_batches table
CREATE TABLE production_batches (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  batch_number TEXT UNIQUE NOT NULL,
  vineyard_id UUID REFERENCES vineyards(id) ON DELETE CASCADE,
  volume DECIMAL(10,2) NOT NULL,
  status TEXT DEFAULT 'fermenting',
  start_date DATE NOT NULL,
  end_date DATE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create staff table
CREATE TABLE staff (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create iot_sensors table
CREATE TABLE iot_sensors (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  vineyard_id UUID REFERENCES vineyards(id) ON DELETE CASCADE,
  sensor_type TEXT NOT NULL,
  value DECIMAL(10,2) NOT NULL,
  unit TEXT NOT NULL,
  timestamp TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_activities_vineyard ON activities(vineyard_id);
CREATE INDEX idx_activities_date ON activities(date);
CREATE INDEX idx_quality_tests_vineyard ON quality_tests(vineyard_id);
CREATE INDEX idx_production_batches_vineyard ON production_batches(vineyard_id);
CREATE INDEX idx_iot_sensors_vineyard ON iot_sensors(vineyard_id);
CREATE INDEX idx_iot_sensors_timestamp ON iot_sensors(timestamp);

-- Enable Row Level Security
ALTER TABLE vineyards ENABLE ROW LEVEL SECURITY;
ALTER TABLE activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE quality_tests ENABLE ROW LEVEL SECURITY;
ALTER TABLE production_batches ENABLE ROW LEVEL SECURITY;
ALTER TABLE staff ENABLE ROW LEVEL SECURITY;
ALTER TABLE iot_sensors ENABLE ROW LEVEL SECURITY;

-- Create policies (allow all for authenticated users for now)
CREATE POLICY "Allow all for authenticated users" ON vineyards
  FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Allow all for authenticated users" ON activities
  FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Allow all for authenticated users" ON quality_tests
  FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Allow all for authenticated users" ON production_batches
  FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Allow all for authenticated users" ON staff
  FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Allow all for authenticated users" ON iot_sensors
  FOR ALL USING (auth.role() = 'authenticated');
