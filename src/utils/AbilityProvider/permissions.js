export const convertPermissionsToAbility = (permissions = []) => {
  const rules = []

  permissions.forEach(permission => {
    if (permission === 'manage.all' || permission === 'manage') {
      rules.push({ action: 'manage', subject: 'all' })

      return
    }

    const parts = permission.split('.')

    if (parts.length === 1) {
      rules.push({
        action: 'read',
        subject: parts[0]
      })
    } else {
      const lastPart = parts[parts.length - 1]
      const actionList = ['add', 'update', 'delete', 'edit', 'create']
      const action = actionList.includes(lastPart) ? parts.pop() : 'read'

      const subject = parts.join('.')

      rules.push({
        action,
        subject
      })
    }
  })

  return rules
}

export const testPermissions = [
  'dashboard',
  'dashboard.system',
  'master-data',
  'master-data.bank',
  'master-data.emergency',
  'user-management',
  'user-management.bidang',
  'user-management.bidang.add',
  'user-management.bidang.edit',
  'user-management.bidang.delete'
]
