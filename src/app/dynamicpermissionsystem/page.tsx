

export default function DynamicPermissionSystem() {

    const user = {
        role: "editor",
        permissions: ["create", "edit"]
    };

    const buttons = [
        {
            label: "Create",
            permission: "create"
        },
        {
            label: "Delete",
            permission: "delete"
        },
        {
            label: "Edit",
            permission: "edit"
        }
    ];

    return (
        <div className="">

        </div>
    )
}