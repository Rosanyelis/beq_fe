import { MenuItem } from './MenuItem'
import { MenuInnerWithSub } from './MenuInnerWithSub'
import { RouteItem } from '../../sidebar/sidebar-menu/SidebarMenuMain'
import { useMenuItems } from '../../../../../presentation/hooks/shared/useMenuItems'

export function MenuInner() {
  const { data: routes = [], isLoading, isError } = useMenuItems()

  if (isLoading || routes.length === 0) {
    return null
  }

  if (isError) {
    return <p>Error al cargar las rutas</p>
  }
console.log(routes,"routes1");

  return (
    <>
      {routes
        .filter((route: RouteItem) => route.Level === 0)
        .sort((a: RouteItem, b: RouteItem) => a.OrderIndex - b.OrderIndex)
        .map((route: RouteItem) =>
          route.Children.length > 0 ? (
            <MenuInnerWithSub
              key={route.Id}
              title={route.Name}
              to={route.Route}
              menuPlacement="bottom-start"
              menuTrigger="click"
            >
              {route.Children.sort(
                (a: RouteItem, b: RouteItem) => a.OrderIndex - b.OrderIndex
              ).map((child: RouteItem) => (
                <MenuItem
                  key={child.Id}
                  title={child.Name}
                  to={child.Route}
                  icon={child.Icon}
                />
              ))}
            </MenuInnerWithSub>
          ) : (
            <MenuItem key={route.Id} title={route.Name} to={route.Route} />
          )
        )}
    </>
  )
}
