-- ============================================================
-- SEED: view_routes_interface + role_module_view_interface
-- Generado desde PrivateRoutes.tsx
-- ============================================================

SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE role_module_view_interface;
TRUNCATE TABLE view_routes_interface;
SET FOREIGN_KEY_CHECKS = 1;

-- ============================================================
-- view_routes_interface
-- ============================================================

INSERT INTO view_routes_interface
  (id, name, route, description, base, icon, parent_id, position, status, show_in_menu, level, created_date)
VALUES

-- ── NIVEL 0: Secciones raíz ─────────────────────────────────
(1,  'Inicio',            '/inicio',              'Página de inicio',              'inicio',    'bi bi-house',             6, 1, 1, 1, 0, NOW()),
(2,  'Perfil',            '/perfil',              'Perfil del usuario',             'perfil',    'bi bi-person',            6, 2, 1, 0, 0, NOW()),
(3,  'Seguridad',         '/seguridad',           'Módulo de seguridad',            'seguridad', 'bi bi-shield-lock',       6, 3, 1, 1, 0, NOW()),
(4,  'Admin',             '/admin',               'Módulo administrativo',          'admin',     'bi bi-gear',              6, 4, 1, 1, 0, NOW()),
(5,  'Finanzas',          '/admin/finanzas',      'Módulo de finanzas',             'admin',     'bi bi-cash-stack',        6, 5, 1, 1, 0, NOW()),
(6,  'Reportes',          '/admin/reportes',      'Módulo de reportes',             'admin',     'bi bi-bar-chart',         6, 6, 1, 1, 0, NOW()),

-- ── NIVEL 1: Seguridad ──────────────────────────────────────
(7,  'Usuarios',          '/seguridad/usuarios',          'Gestión de usuarios',    'seguridad', 'bi bi-people',            6, 1, 1, 1, 1, NOW()),
(8,  'Roles',             '/seguridad/roles',             'Gestión de roles',       'seguridad', 'bi bi-person-badge',      6, 2, 1, 1, 1, NOW()),
(9,  'Perfiles',          '/seguridad/perfiles',          'Gestión de perfiles',    'seguridad', 'bi bi-person-lines-fill', 6, 3, 1, 1, 1, NOW()),

-- ── NIVEL 1: Admin ──────────────────────────────────────────
(10, 'Clientes',          '/admin/clientes',              'Gestión de clientes',          'admin', 'bi bi-person-check',      6, 1, 1, 1, 1, NOW()),
(11, 'Servicios',         '/admin/servicios',             'Gestión de servicios',         'admin', 'bi bi-tools',             6, 2, 1, 1, 1, NOW()),
(12, 'Hojas de Servicio', '/admin/hojas-servicio',        'Gestión de hojas de servicio', 'admin', 'bi bi-file-earmark-text', 6, 3, 1, 1, 1, NOW()),
(13, 'Equipos',           '/admin/equipos',               'Gestión de equipos',           'admin', 'bi bi-cpu',               6, 4, 1, 1, 1, NOW()),
(14, 'Productos',         '/admin/productos',             'Gestión de productos',         'admin', 'bi bi-box',               6, 5, 1, 1, 1, NOW()),
(15, 'Inventarios',       '/admin/inventarios',           'Gestión de inventarios',       'admin', 'bi bi-archive',           6, 6, 1, 1, 1, NOW()),
(16, 'Proveedores',       '/admin/proveedores',           'Gestión de proveedores',       'admin', 'bi bi-truck',             6, 7, 1, 1, 1, NOW()),
(17, 'Variables Unifere', '/admin/variables-unifere',     'Variables unificadas',         'admin', 'bi bi-sliders',           6, 8, 1, 1, 1, NOW()),
(18, 'Chat',              '/admin/chat',                  'Chat interno',                 'admin', 'bi bi-chat-dots',         6, 9, 0, 0, 1, NOW()),

-- ── NIVEL 1: Finanzas ───────────────────────────────────────
(19, 'Transacciones',     '/admin/finanzas/transacciones','Gestión de transacciones',     'admin', 'bi bi-arrow-left-right',  6, 1, 1, 1, 1, NOW()),
(20, 'Fondos',            '/admin/finanzas/fondos',       'Gestión de fondos',            'admin', 'bi bi-wallet2',           6, 2, 1, 1, 1, NOW()),
(21, 'Deudas',            '/admin/finanzas/deudas',       'Gestión de deudas',            'admin', 'bi bi-exclamation-circle',6, 3, 1, 1, 1, NOW()),

-- ── NIVEL 1: Reportes ───────────────────────────────────────
(22, 'Reporte Financiero','/admin/reportes/financiero',   'Reporte financiero',           'admin', 'bi bi-graph-up',          6, 1, 1, 1, 1, NOW()),
(23, 'Reporte Ventas',    '/admin/reportes/ventas',       'Reporte de ventas',            'admin', 'bi bi-graph-up-arrow',    6, 2, 1, 1, 1, NOW()),
(24, 'Top Productos',     '/admin/reportes/productos',    'Productos más vendidos',       'admin', 'bi bi-box-seam',          6, 3, 1, 1, 1, NOW()),
(25, 'Top Servicios',     '/admin/reportes/servicios',    'Servicios más solicitados',    'admin', 'bi bi-wrench',            6, 4, 1, 1, 1, NOW()),
(26, 'Top Clientes',      '/admin/reportes/clientes',     'Clientes frecuentes',          'admin', 'bi bi-people-fill',       6, 5, 1, 1, 1, NOW()),
(27, 'Reporte Inventario','/admin/reportes/inventario',   'Reporte de inventario',        'admin', 'bi bi-clipboard-data',    6, 6, 1, 1, 1, NOW()),

-- ── NIVEL 2: Sub-rutas CRUD (show_in_menu = 0) ──────────────

-- Seguridad / Usuarios
(28, 'Nuevo Usuario',      '/seguridad/usuarios/nuevo-usuario',              'Crear usuario',      'seguridad', NULL, 6, 1, 1, 0, 2, NOW()),
(29, 'Editar Usuario',     '/seguridad/usuarios/editar/:id',                 'Editar usuario',     'seguridad', NULL, 6, 2, 1, 0, 2, NOW()),

-- Seguridad / Roles
(30, 'Nuevo Rol',          '/seguridad/roles/nuevo-rol',                     'Crear rol',          'seguridad', NULL, 6, 1, 1, 0, 2, NOW()),
(31, 'Editar Rol',         '/seguridad/roles/editar/:id',                    'Editar rol',         'seguridad', NULL, 6, 2, 1, 0, 2, NOW()),

-- Seguridad / Perfiles
(32, 'Nuevo Perfil',       '/seguridad/perfiles/nuevo-perfil',               'Crear perfil',       'seguridad', NULL, 6, 1, 1, 0, 2, NOW()),
(33, 'Editar Perfil',      '/seguridad/perfiles/editar/:id',                 'Editar perfil',      'seguridad', NULL, 6, 2, 1, 0, 2, NOW()),

-- Admin / Clientes
(34, 'Nuevo Cliente',      '/admin/clientes/nuevo-cliente',                  'Crear cliente',      'admin',     NULL, 6, 1, 1, 0, 2, NOW()),
(35, 'Editar Cliente',     '/admin/clientes/editar/:id',                     'Editar cliente',     'admin',     NULL, 6, 2, 1, 0, 2, NOW()),

-- Admin / Servicios
(36, 'Nuevo Servicio',     '/admin/servicios/nuevo-servicio',                'Crear servicio',     'admin',     NULL, 6, 1, 1, 0, 2, NOW()),
(37, 'Editar Servicio',    '/admin/servicios/editar/:id',                    'Editar servicio',    'admin',     NULL, 6, 2, 1, 0, 2, NOW()),

-- Admin / Hojas de Servicio
(38, 'Nueva Hoja',         '/admin/hojas-servicio/nueva',                    'Crear hoja',         'admin',     NULL, 6, 1, 1, 0, 2, NOW()),
(39, 'Editar Hoja',        '/admin/hojas-servicio/editar/:id',               'Editar hoja',        'admin',     NULL, 6, 2, 1, 0, 2, NOW()),

-- Admin / Equipos
(40, 'Nuevo Equipo',       '/admin/equipos/nuevo-equipo',                    'Crear equipo',       'admin',     NULL, 6, 1, 1, 0, 2, NOW()),
(41, 'Editar Equipo',      '/admin/equipos/editar/:id',                      'Editar equipo',      'admin',     NULL, 6, 2, 1, 0, 2, NOW()),

-- Admin / Productos
(42, 'Nuevo Producto',     '/admin/productos/nuevo-producto',                'Crear producto',     'admin',     NULL, 6, 1, 1, 0, 2, NOW()),
(43, 'Editar Producto',    '/admin/productos/editar/:id',                    'Editar producto',    'admin',     NULL, 6, 2, 1, 0, 2, NOW()),

-- Admin / Inventarios
(44, 'Nuevo Inventario',   '/admin/inventarios/nuevo-inventario',            'Crear inventario',   'admin',     NULL, 6, 1, 1, 0, 2, NOW()),
(45, 'Editar Inventario',  '/admin/inventarios/editar/:id',                  'Editar inventario',  'admin',     NULL, 6, 2, 1, 0, 2, NOW()),

-- Admin / Proveedores
(46, 'Nuevo Proveedor',    '/admin/proveedores/nuevo-proveedor',             'Crear proveedor',    'admin',     NULL, 6, 1, 1, 0, 2, NOW()),
(47, 'Editar Proveedor',   '/admin/proveedores/editar/:id',                  'Editar proveedor',   'admin',     NULL, 6, 2, 1, 0, 2, NOW()),

-- Admin / Variables Unifere
(48, 'Nueva Variable',     '/admin/variables-unifere/nuevo-variable-unifere','Crear variable',     'admin',     NULL, 6, 1, 1, 0, 2, NOW()),
(49, 'Editar Variable',    '/admin/variables-unifere/editar/:id',            'Editar variable',    'admin',     NULL, 6, 2, 1, 0, 2, NOW()),

-- Finanzas / Transacciones
(50, 'Nueva Transacción',  '/admin/finanzas/transacciones/nueva-transaccion','Crear transacción',  'admin',     NULL, 6, 1, 1, 0, 2, NOW()),
(51, 'Editar Transacción', '/admin/finanzas/transacciones/editar/:id',       'Editar transacción', 'admin',     NULL, 6, 2, 1, 0, 2, NOW()),

-- Finanzas / Fondos
(52, 'Nuevo Fondo',        '/admin/finanzas/fondos/nuevo-fondo',             'Crear fondo',        'admin',     NULL, 6, 1, 1, 0, 2, NOW()),
(53, 'Editar Fondo',       '/admin/finanzas/fondos/editar/:id',              'Editar fondo',       'admin',     NULL, 6, 2, 1, 0, 2, NOW()),

-- Finanzas / Deudas
(54, 'Nueva Deuda',        '/admin/finanzas/deudas/nueva-deuda',             'Crear deuda',        'admin',     NULL, 6, 1, 1, 0, 2, NOW()),
(55, 'Editar Deuda',       '/admin/finanzas/deudas/editar/:id',              'Editar deuda',       'admin',     NULL, 6, 2, 1, 0, 2, NOW());


-- ============================================================
-- role_module_view_interface
-- Ajusta role_id según los roles de tu BD:
--   1 = Administrador (acceso total)
--   2 = Supervisor    (sin seguridad)
--   3 = Operario      (solo admin operativo)
-- ============================================================

-- Rol 1: Administrador — acceso completo
INSERT INTO role_module_view_interface (role_id, module_view_routes_id) VALUES
(1,1),(1,2),(1,3),(1,4),(1,5),(1,6),(1,7),(1,8),(1,9),(1,10),
(1,11),(1,12),(1,13),(1,14),(1,15),(1,16),(1,17),(1,18),(1,19),(1,20),
(1,21),(1,22),(1,23),(1,24),(1,25),(1,26),(1,27),(1,28),(1,29),(1,30),
(1,31),(1,32),(1,33),(1,34),(1,35),(1,36),(1,37),(1,38),(1,39),(1,40),
(1,41),(1,42),(1,43),(1,44),(1,45),(1,46),(1,47),(1,48),(1,49),(1,50),
(1,51),(1,52),(1,53),(1,54),(1,55);

-- Rol 2: Supervisor — sin módulo Seguridad (ids 3,7,8,9,28,29,30,31,32,33)
INSERT INTO role_module_view_interface (role_id, module_view_routes_id) VALUES
(2,1),(2,2),(2,4),(2,5),(2,6),(2,10),(2,11),(2,12),(2,13),(2,14),
(2,15),(2,16),(2,17),(2,19),(2,20),(2,21),(2,22),(2,23),(2,24),(2,25),
(2,26),(2,27),(2,34),(2,35),(2,36),(2,37),(2,38),(2,39),(2,40),(2,41),
(2,42),(2,43),(2,44),(2,45),(2,46),(2,47),(2,48),(2,49),(2,50),(2,51),
(2,52),(2,53),(2,54),(2,55);

-- Rol 3: Operario — solo módulos operativos (sin seguridad, sin finanzas, sin reportes)
INSERT INTO role_module_view_interface (role_id, module_view_routes_id) VALUES
(3,1),(3,2),(3,10),(3,11),(3,12),(3,13),(3,14),(3,15),(3,16),
(3,34),(3,35),(3,36),(3,37),(3,38),(3,39),(3,40),(3,41),(3,42),
(3,43),(3,44),(3,45),(3,46),(3,47);
