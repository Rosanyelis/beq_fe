import { ID } from '../../../../_metronic/helpers'
import { deleteRoleRepository } from '../../../../infraestructure/repositories/security/RoleRepository'

export const deleteRole = async (userId: ID): Promise<void> => {
  try {
    await deleteRoleRepository(userId)
  } catch (error) {
    console.error('Error al eliminar rol:', error)
  }
}
