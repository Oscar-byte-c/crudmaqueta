import { NavLink } from "react-router";

const Login = () => {

    return (
        <>
            <main className="contenido-principal contenedor ">
                <h3 className="text-center">Inicio de sesión</h3>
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


                    </fieldset>

                    <input className="btn" type="submit" value="Enviar"  ></input>
                </form>
                <NavLink to="/registro" className="enlace">Si no tienes cuenta, puedes registrarte aquí</NavLink>
                <NavLink to="/" className="enlace">Regresar al inicio</NavLink>
            </main>

        </>
    )
}

export default Login

