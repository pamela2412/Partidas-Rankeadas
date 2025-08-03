function jogador(victorias, derrotas) {
  let saldoranked = victorias - derrotas;
  let nivel;
  if (victorias < 10) {
    nivel = "Ferro";
  } else if (victorias >= 11 && victorias <= 20) {
    nivel = "Bronze";
  } else if (victorias >= 21 && victorias <= 50) {
    nivel = "Prata";
  } else if (victorias >= 51 && victorias <= 80) {
    nivel = "Ouro";
  } else if (victorias >= 81 && victorias <= 90) {
    nivel = "Diamante";
  } else if (victorias >= 91 && victorias <= 100) {
    nivel = "Lendario";
  } else if (victorias >= 101) {
    nivel = "Imortal";
  }

  console.log(
    `O Herói tem saldo de ${saldoranked} e está no nível de ${nivel}`
  );
}

jogador(75, 10);
