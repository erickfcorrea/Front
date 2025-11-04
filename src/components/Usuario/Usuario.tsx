import './Usuario.css';
import React, { useState, type ChangeEvent, type MouseEvent } from 'react';
import type { UsuarioData } from '../../interfaces/UsuarioData';
import { UsuarioAPI } from '../../services/MercadoFacilAPI';

const Usuario = () => {
  const [usuarioData, setUsuarioData] = useState<UsuarioData>({
    name: '',
    email: '',
    password: '',
    role: '',
    addresses: [],
    observedShares: []
  });

  const handleCadastroPage = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setUsuarioData({
      ...usuarioData, // ✅ usa o estado, não o tipo
      [name]: value
    });
  };

  const handleSubmit = async (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault(); // ✅ com "event", não "Event"

    const payload: UsuarioData = {
      ...usuarioData, // ✅ reaproveita todos os campos já digitados
      addresses: [
        {
          street: "rua dos alfas",
          number: "2052",
          complement: "mansão",
          district: "distrito dos moggadores",
          city: "Alfa city",
          state: "Santa Catarina",
          country: "Brasil",
          zipCode: "08850500",
          neighborhood: "perto da estátua do super moggador"
        }
      ]
    };

    try {
      const response = await UsuarioAPI(payload);
      if (response.data && response.status === 200) {
        alert("Cadastro realizado com sucesso!");
        sessionStorage.setItem('token', response.data.token);
      } else {
        alert("Erro no cadastro!");
      }
    } catch (e: any) {
      console.error("Erro no cadastro:", e.message, payload);
    }
  };

  return (
    <div className="usuario-container">
      <div className="UsuarioForm">
        <form className="usuario-form-inline">
          <input
            name="name"
            type="text"
            placeholder="Digite seu nome"
            value={usuarioData.name}
            onChange={handleCadastroPage}
          />

          <input
            name="email"
            type="text"
            placeholder="E-mail"
            value={usuarioData.email}
            onChange={handleCadastroPage}
          />

          <input
            type="password"
            name="password"
            placeholder="Senha"
            value={usuarioData.password}
            onChange={handleCadastroPage}
          />

          <input
            type="text"
            name="role"
            placeholder="Função"
            value={usuarioData.role}
            onChange={handleCadastroPage}
          />

          <input
            type="text"
            name="observedShares"
            placeholder="Ações Observadas"
            value={usuarioData.observedShares}
            onChange={handleCadastroPage}
          />

          <button className="submit-button" onClick={handleSubmit}>
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
};

export default Usuario;
