import { useEffect, useState } from "react"
import useUser from "../Shared/getUser/GetUser"
import axios from "axios"
import toast from "react-hot-toast"

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000"

const RoleManagement = () => {
  const user = useUser()
  const [roles, setRoles] = useState([])
  const [loading, setLoading] = useState(false)
  const [selectedRole, setSelectedRole] = useState(null)

  const availablePermissions = [
    { id: "dashboard", name: "Dashboard" },
    { id: "products.view", name: "Products - View" },
    { id: "products.add", name: "Products - Add" },
    { id: "products.edit", name: "Products - Edit" },
    { id: "products.category", name: "Products - Category" },
    { id: "sale.pos", name: "POS Sale" },
    { id: "sale.view", name: "Sale List" },
    { id: "people.view", name: "People List" },
  ]

  const fetchRoles = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem("token")
      const response = await axios.get(
        `${API_URL}/api/roles/getAll`,
        { headers: { Authorization: `Bearer ${token}` } }
      )
      if (response.data.roles) {
        setRoles(response.data.roles)
        if (!selectedRole && response.data.roles.length > 0) {
          setSelectedRole(response.data.roles[0])
        }
      }
    } catch (error) {
      toast.error("Failed to fetch roles")
    } finally {
      setLoading(false)
    }
  }


  useEffect(() => {
    if (user && user.role === "admin") {
      fetchRoles() 
    }
  }, [user])

  const handlePermissionToggle = (permissionId) => {
    if (!selectedRole) return
    const updatedPermissions = selectedRole.permissions.includes(permissionId)
      ? selectedRole.permissions.filter((p) => p !== permissionId)
      : [...selectedRole.permissions, permissionId]
    const updatedRole = { ...selectedRole, permissions: updatedPermissions }
    setRoles(roles.map((r) => (r.name === updatedRole.name ? updatedRole : r)))
    setSelectedRole(updatedRole)
  }

  const handleSavePermissions = async () => {
    if (!selectedRole) return
    try {
      setLoading(true)
      const token = localStorage.getItem("token")
      await axios.put(
        `${API_URL}/api/roles/update/${selectedRole.name}`,
        { permissions: selectedRole.permissions },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      toast.success(`Permissions updated for ${selectedRole.name}`)
      await updateUsersWithRole(selectedRole.name, selectedRole.permissions)
      fetchRoles()
    } catch (error) {
      toast.error("Failed to update permissions")
    } finally {
      setLoading(false)
    }
  }
}
