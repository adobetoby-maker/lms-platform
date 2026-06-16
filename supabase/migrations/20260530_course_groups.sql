-- Course groups: bundle multiple courses, assign to learners with publish + due dates

CREATE TABLE course_groups (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name        text NOT NULL,
  description text,
  publish_at  timestamptz,           -- null = publish immediately
  due_at      timestamptz,           -- compliance due date
  notify_email text,                 -- person to notify for missing compliance
  notify_name  text,
  created_at  timestamptz NOT NULL DEFAULT now()
);

-- Courses in a group
CREATE TABLE course_group_courses (
  group_id   uuid REFERENCES course_groups(id) ON DELETE CASCADE,
  course_id  integer REFERENCES courses(id) ON DELETE CASCADE,
  PRIMARY KEY (group_id, course_id)
);

-- Learners assigned to a group (generates enrollments on publish)
CREATE TABLE course_group_members (
  group_id   uuid REFERENCES course_groups(id) ON DELETE CASCADE,
  user_email text NOT NULL,          -- email used for invite if user doesn't exist yet
  user_id    uuid REFERENCES profiles(id) ON DELETE SET NULL,
  enrolled   boolean DEFAULT false,  -- true once enrollments have been created
  PRIMARY KEY (group_id, user_email)
);

-- RLS: admins only
ALTER TABLE course_groups         ENABLE ROW LEVEL SECURITY;
ALTER TABLE course_group_courses  ENABLE ROW LEVEL SECURITY;
ALTER TABLE course_group_members  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "admins_all_groups"   ON course_groups        FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = true)
);
CREATE POLICY "admins_all_gcourses" ON course_group_courses FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = true)
);
CREATE POLICY "admins_all_gmembers" ON course_group_members FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND is_admin = true)
);
