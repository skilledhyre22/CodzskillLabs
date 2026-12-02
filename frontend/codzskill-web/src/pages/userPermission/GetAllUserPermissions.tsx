import { useEffect, useState } from "react"
import type { UserPermissionResponse } from "../../shared/types"
import { deleteUserPermission, getAllUserPermissions } from "../../shared/services/userPermissionService"
import { toast } from "react-toastify"
import { useNavigate } from "react-router-dom"

const GetAllUserPermissions = () => {
    const [userPermissions,SetUserPermissions]=useState<UserPermissionResponse[]>([])
    const navigate=useNavigate();
    const fetchAllUserPermissions=async()=>{
        const response=await getAllUserPermissions();
        if(response.isSuccess){
            SetUserPermissions(response.data)
        }
        else{
            toast.error(response.problemDetails?.title)
        }
    }
    const DeleteUserPermission=async(id:string)=>{
        const response=await deleteUserPermission(id as string)
        if(response.isSuccess){
            toast.success(response.message)
        }
        else{
            toast.error(response.problemDetails?.title)
        }
    }
    
    useEffect(()=>{
     fetchAllUserPermissions()
    },[])

  return (
    <div>
      <tr>
        {
            userPermissions.map((userpermission)=>{
                return <tr>
                    {userpermission.id}
                    {userpermission.userName}
                    {userpermission.permissionName}
                    {userpermission.isGranted}
                    <button onClick={()=>navigate("/update-user-permission/"+userpermission.id)}>Edit-Permission</button>
                    <button onClick={()=>DeleteUserPermission(userpermission.id)}>Delete-Permission</button>
                </tr>
            })
        }
      </tr>
    </div>
  )
}

export default GetAllUserPermissions
