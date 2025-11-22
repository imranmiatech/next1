//enum

// set of fixed string leteral ek sattei rakhe

//type userRoles = 'Admin' | "Editor" | "virwer";

enum userRoles {
    Admin = 'Admin',
    Editor = 'Editor',
    Viewer = 'Viewer'
}

const canEdit = (role: userRoles) => {
    if(role === userRoles.Admin || role === userRoles.Editor) {
        return true;
    } else return false;
}

const isEditPermissable = canEdit(userRoles.Admin);
console.log(isEditPermissable);