<?php

class Usuario {

    private $conn;
    private $table = "usuario";

    public $Nombre;
    public $email;
    public $Teléfono;
    public $Contraseña;
    public $Rol;
    public $id_categoria;


    public function __construct($db) {
        $this->conn = $db;
    }
    //registro
    public function registrar() {
        $query = "INSERT INTO $this->table 
                  (Nombre, Email, Telefono, Contraseña, Rol)
                  VALUES (:nombre, :email, :telefono, :contraseña, :rol, :id_categoria)";

        $stmt = $this->conn->prepare($query);

        $stmt->bindParam(':nombre', $this->Nombre);
        $stmt->bindParam(':email', $this->Email);
        $stmt->bindParam(':telefono', $this->Telefono);
        $stmt->bindParam(':contraseña', $this->Contraseña);
        $stmt->bindParam(':rol', $this->Rol);
        $stmt->bindParam(':id_categoria', $this->id_categoria);


        return $stmt->execute();
    }
}