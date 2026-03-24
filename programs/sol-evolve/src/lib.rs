use anchor_lang::prelude::*;

declare_id!("3Fi1qAoifsmsFkH9ddKc4PTN7T73HS12N44hytAxg7Gt");

#[program]
pub mod sol_evolve {
    use super::*;

    // Instrucción 1: El usuario compra/mintea el ticket
    pub fn comprar_ticket(ctx: Context<ComprarTicket>) -> Result<()> {
        let ticket = &mut ctx.accounts.ticket;
        ticket.owner = *ctx.accounts.comprador.key;
        ticket.asistio = false; // Por defecto, aún no asiste al evento
        msg!("¡Ticket comprado por la wallet: {}!", ticket.owner);
        Ok(())
    }

    // Instrucción 2: Se escanea el ticket en el evento
    pub fn escanear_ticket(ctx: Context<EscanearTicket>) -> Result<()> {
        let ticket = &mut ctx.accounts.ticket;
        ticket.asistio = true; // Cambiamos el estado
        msg!("¡Asistencia confirmada! El NFT ahora evolucionará a color.");
        Ok(())
    }
}

// --- ESTRUCTURAS DE DATOS ---

#[derive(Accounts)]
pub struct ComprarTicket<'info> {
    #[account(init, payer = comprador, space = 8 + 32 + 1)]
    pub ticket: Account<'info, Ticket>,
    #[account(mut)]
    pub comprador: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct EscanearTicket<'info> {
    #[account(mut, has_one = owner)]
    pub ticket: Account<'info, Ticket>,
    pub owner: Signer<'info>,
}

// Así es como se ve un "Ticket" guardado en la blockchain de Solana
#[account]
pub struct Ticket {
    pub owner: Pubkey,
    pub asistio: bool,
}
