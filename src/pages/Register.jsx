import { NavLink } from "react-router"

const Register = () => {

    return (
        <>
            <main className="contenido-principal contenedor ">
                <h3 className="text-center">Registro</h3>
                <form className="formulario">

                    <fieldset>

                        <legend>Ingresa tus datos</legend>

                        <div className="campo">
                            <label >Nombre: </label>
                            <input type="text" placeholder="Tu Nombre" required />
                        </div>

                        <div className="campo">
                            <label >E-mail:</label>
                            <input type="email" placeholder="Tu Email" />
                        </div>

                        <div className="campo">
                            <label >Contraseña:</label>
                            <input type="password" placeholder="Tu Contraseña" />
                        </div>


                    </fieldset>

                    <input className="btn" type="submit" value="Enviar" ></input>
                </form>
                <NavLink to="/login" className="enlace">Si ya tienes cuenta, puedes iniciar sesión aquí</NavLink>
            </main>
        </>
    )
}

export default Register