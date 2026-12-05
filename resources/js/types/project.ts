export type ProjectStatus =
    | 'planning'
    | 'active'
    | 'on_hold'
    | 'completed'
    | 'cancelled';
export type ProjectType = 'scrum' | 'kanban' | 'work_management';
export type TaskPriority = 'urgent' | 'high' | 'medium' | 'low' | 'none';
export type TaskType = 'epic' | 'story' | 'task' | 'bug' | 'subtask';
export type SprintStatus = 'planning' | 'active' | 'completed';

export interface User {
    id: number;
    name: string;
    email?: string;
    avatar: string | null;
}

export interface Label {
    id: number;
    name: string;
    color: string;
}

export interface TaskStatus {
    id: number;
    name: string;
    color: string;
    category: 'todo' | 'in_progress' | 'done' | 'cancelled';
    sort_order: number;
}

export interface Epic {
    id: number;
    project_id: number;
    name: string;
    color: string;
    status: string;
}

export interface Sprint {
    id: number;
    project_id: number;
    name: string;
    status: SprintStatus;
    start_date: string | null;
    end_date: string | null;
}

export interface TaskComment {
    id: number;
    task_id: number;
    user_id: number;
    user: User;
    content: string;
    created_at: string;
    updated_at?: string;
}

export interface TimeEntry {
    id: number;
    task_id: number;
    user_id: number;
    user?: User;
    started_at: string;
    stopped_at: string | null;
    duration: number | null;
    description: string | null;
    created_at?: string;
}

export interface Task {
    id: number;
    identifier: string;
    project_id: number;
    project?: Project;
    status_id: number | null;
    status: TaskStatus | null;
    epic_id: number | null;
    epic: Epic | null;
    sprint_id: number | null;
    parent_id: number | null;
    assignee_id: number | null;
    assignee: User | null;
    reporter_id: number;
    reporter?: User | null;
    title: string;
    description: string | null;
    type: TaskType;
    priority: TaskPriority;
    story_points: number | null;
    estimate_hours: number | null;
    due_date: string | null;
    rank: string | null;
    labels: Label[];
    subtasks_count: number;
    subtasks?: Task[];
    comments?: TaskComment[];
    time_entries?: TimeEntry[];
    created_at: string;
    updated_at: string;
}

export interface ProjectMember {
    id: number;
    user_id?: number;
    user: User;
    role: 'owner' | 'manager' | 'contributor' | 'viewer';
}

export interface Project {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    type: ProjectType;
    status: ProjectStatus;
    color: string;
    start_date: string | null;
    due_date: string | null;
    progress: number;
    is_private: boolean;
    owner: User;
    members: ProjectMember[];
    statuses: TaskStatus[];
    epics: Epic[];
    sprints: Sprint[];
    tasks_count?: number;
}
