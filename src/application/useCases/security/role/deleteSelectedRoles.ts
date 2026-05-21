import { ID } from '../../../../_metronic/helpers'
import { deleteSelectedRolesRepository } from '../../../../infraestructure/repositories/security/RoleRepository'

export const deleteSelectedRoles = async (
  userIds: Array<ID>
): Promise<void> => {
  try {
    await deleteSelectedRolesRepository(userIds)
  } catch (error) {
    console.error('Error al eliminar roles seleccionados:', error)
  }
}
