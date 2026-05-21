import React from 'react'
import { SidebarMenuItem } from './SidebarMenuItem'
import { SidebarMenuItemWithSub } from './SidebarMenuItemWithSub'
import { useMenuItems } from '../../../../../presentation/hooks/shared/useMenuItems'

export interface RouteItem {
  Id: number
  Name: string
  Route: string
  Icon: string
  ParentId: number | null
  OrderIndex: number
  Level: number
  ShowInMenu: boolean
  Children: RouteItem[]
}

const SidebarMenuMain: React.FC = () => {
  const { data: routes = [], isLoading, isError } = useMenuItems()

  if (isLoading || routes.length === 0) {
    return null
  }

  if (isError) {
    return <p>Error al cargar las rutas</p>
  }

  return (
    <nav>
      {routes
        .filter((route: RouteItem) => route.Level === 0)
        .sort((a: RouteItem, b: RouteItem) => a.OrderIndex - b.OrderIndex)
        .map((route: RouteItem) =>
          route.Children.length > 0 ? (
            <SidebarMenuItemWithSub
              key={route.Id}
              to={route.Route}
              title={route.Name}
              icon={route.Icon}
            >
              {route.Children.filter((child: RouteItem) => child.ShowInMenu == true).sort(
                (a: RouteItem, b: RouteItem) => a.OrderIndex - b.OrderIndex
              ).map((child: RouteItem) => (
                <SidebarMenuItem
                  key={child.Id}
                  to={child.Route}
                  title={child.Name}
                  icon={child.Icon}
                />
              ))}
            </SidebarMenuItemWithSub>
          ) : (
            <SidebarMenuItem
              key={route.Id}
              to={route.Route}
              title={route.Name}
              icon={route.Icon}
            />
          )
        )}
    </nav>
  )
}

export { SidebarMenuMain }

