

// enum userRoles {
//     Admin = 'Admin',
//     Editor = 'Editor',
//     Viewer = 'Viewer'
// }
const UserRoles = {
    Admin :'ADMIN',
    Editor : 'EDITOR',
    Viewer : 'VIEWER',
} as const;


// need
// typeof operator
// keyof operator


// const user = {
// id: 22,
// name: "Imran"
// }

// type user {
// id: number,
// name: string
// }


// typeof userRoles {
// Admin :'Admin',
// Editor : 'Editor',
// Viewer : 'Viewer',
// }

// keyof typeof userRoles
// 'Admin' | 'Editor' |  'viewer'







//userRoles.Admin = " as like "
const CanEdit = (role: (typeof UserRoles)[keyof typeof UserRoles]) => {
    if(role === UserRoles.Admin || role === UserRoles.Editor) {
        return true;
    } else return false;
}

const isEditPermissabled = CanEdit(UserRoles.Admin);
console.log(isEditPermissabled);