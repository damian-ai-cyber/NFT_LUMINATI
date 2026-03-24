import * as web3 from "@solana/web3.js";
import * as anchor from "@coral-xyz/anchor";
import * as anchor from "@coral-xyz/anchor";
import type { SolEvolve } from "../target/types/sol_evolve";

// Configure the client to use the local cluster
anchor.setProvider(anchor.AnchorProvider.env());

const program = anchor.workspace.SolEvolve as anchor.Program<SolEvolve>;


async function main() {
  console.log("🚀 Iniciando SolEvolve...");

  // 1. Generamos una dirección única para este nuevo ticket
  const ticketKeypair = anchor.web3.Keypair.generate();

  console.log("\n🎟️ Paso 1: Comprando el Ticket (NFT en Blanco y Negro)...");
  const txCompra = await program.methods
    .comprarTicket()
    .accounts({
      ticket: ticketKeypair.publicKey,
      comprador: program.provider.publicKey,
      systemProgram: anchor.web3.SystemProgram.programId,
    })
    .signers([ticketKeypair])
    .rpc();

  console.log(`✅ ¡Ticket comprado con éxito!`);
  console.log(`🔗 Hash de la transacción: https://explorer.solana.com/tx/${txCompra}?cluster=devnet`);

  // Leemos el estado actual en la blockchain
  let estadoTicket = await program.account.ticket.fetch(ticketKeypair.publicKey);
  console.log(`📊 Estado de asistencia: ${estadoTicket.asistio ? "Asistió" : "No ha asistido"}`);

  console.log("\n📲 Paso 2: El usuario llega al evento y escanean su QR...");
  const txEscaneo = await program.methods
    .escanearTicket()
    .accounts({
      ticket: ticketKeypair.publicKey,
      owner: program.provider.publicKey,
    })
    .rpc();

  console.log(`✅ ¡Ticket escaneado en la puerta!`);
  console.log(`🔗 Hash de la transacción: https://explorer.solana.com/tx/${txEscaneo}?cluster=devnet`);

  // Leemos el estado nuevamente para comprobar el cambio
  estadoTicket = await program.account.ticket.fetch(ticketKeypair.publicKey);
  console.log(`📊 Nuevo estado de asistencia: ${estadoTicket.asistio ? "Asistió" : "No ha asistido"}`);
  
  console.log("\n🎨 ¡Señal enviada al Backend! Actualizando los metadatos del NFT a TODO COLOR...");
}

main();|