export const UserRolesEnum = {
    ADMIN: 'admin',
    PROJECT_ADMIN: 'project_admin',
    MEMBER: 'member'
}

export const AvailableUserRole = Object.values(UserRolesEnum)

export const TaskStatusEnum = {
    TODO: 'todo',
    DONE: 'done',
    IN_PROGRESS: 'in_progress',
    CLOSED: 'closed'
}

export const AvailableTaskStatus = Object.values(TaskStatusEnum)