import { useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  CalendarX,
  EllipsisVertical,
  Pencil,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { EmptyState } from "@/components/compartilhados/empty-state";
import { cn } from "@/lib/utils";
import { AcoesLinha } from "./acoes-linha";
import type { SessaoAgenda } from "./dados-sessoes";

const COLUNAS = [
  { id: "estado", titulo: "Status", largura: 150 },
  { id: "inicio", titulo: "Início", largura: 264 },
  { id: "nome", titulo: "Nome", largura: 264 },
  { id: "visivel", titulo: "Visível após", largura: 264 },
  { id: "acoes", titulo: "Ações", largura: 350 },
] as const;

type IdColuna = (typeof COLUNAS)[number]["id"];
const modelo = COLUNAS.map((c) => `${c.largura}px`).join(" ");

function chave(s: SessaoAgenda, id: IdColuna): string {
  if (id === "estado") return s.estado;
  if (id === "inicio") return `${s.data}${s.hora}`;
  if (id === "nome") return s.atividade;
  if (id === "visivel") return s.visivelApos ?? "";
  return s.rotuloAcao;
}

/** Grade de sessões: cabeçalho 48, linhas 42, 5 colunas, rolagem vertical interna (578px) e horizontal no celular. */
export function GradeSessoes({ linhas }: { linhas: SessaoAgenda[] }) {
  const [ordem, setOrdem] = useState<{ id: IdColuna; asc: boolean } | null>(
    null,
  );
  const ordenadas = useMemo(() => {
    if (!ordem) return linhas;
    return [...linhas].sort((a, b) => {
      const x = chave(a, ordem.id);
      const y = chave(b, ordem.id);
      return (x < y ? -1 : x > y ? 1 : 0) * (ordem.asc ? 1 : -1);
    });
  }, [linhas, ordem]);

  return (
    <div className="overflow-hidden rounded-2xl border bg-card pt-4">
    <div
      role="treegrid"
      aria-label="Sessões"
      className="max-h-[578px] overflow-auto"
    >
      <div className="w-max min-w-full">
        <div
          role="row"
          className="sticky top-0 z-1 grid h-12 items-center bg-muted"
          style={{ gridTemplateColumns: modelo }}
        >
          {COLUNAS.map((c) => (
            <div
              key={c.id}
              role="columnheader"
              aria-sort={
                ordem?.id === c.id
                  ? ordem.asc
                    ? "ascending"
                    : "descending"
                  : "none"
              }
              className="flex h-full items-center justify-between border-r px-4 text-sm font-medium last:border-r-0"
            >
              <span className="flex items-center gap-1">
                {c.titulo}
                {ordem?.id === c.id &&
                  (ordem.asc ? (
                    <ArrowUp className="size-3" />
                  ) : (
                    <ArrowDown className="size-3" />
                  ))}
              </span>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    aria-label={`Menu da coluna ${c.titulo}`}
                    className="flex size-4 items-center justify-center rounded-full text-muted-foreground hover:bg-background"
                  >
                    <EllipsisVertical className="size-4" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem
                    onSelect={() => setOrdem({ id: c.id, asc: true })}
                  >
                    Ordenar crescente
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onSelect={() => setOrdem({ id: c.id, asc: false })}
                  >
                    Ordenar decrescente
                  </DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => setOrdem(null)}>
                    Limpar ordenação
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ))}
        </div>
        {ordenadas.length === 0 && (
          <EmptyState icone={CalendarX} texto="Nenhuma sessão no período" />
        )}
        {ordenadas.map((s) => (
          <div
            key={s.id}
            role="row"
            className="grid h-[42px] items-center border-t text-xs hover:bg-accent/50"
            style={{ gridTemplateColumns: modelo }}
          >
            <div
              role="gridcell"
              className={cn(
                "flex items-center gap-4 px-4",
                !s.ativa && "opacity-40",
              )}
            >
              <span className="size-1.5 shrink-0 rounded-full bg-muted-foreground" />
              <span className="min-w-0">
                <span className="block truncate leading-5 font-medium">
                  {s.estado}
                </span>
                <span className="block w-[110px] truncate leading-5 text-muted-foreground">
                  {s.descricao}
                </span>
              </span>
            </div>
            <div
              role="gridcell"
              className={cn("px-4", !s.ativa && "opacity-40")}
            >
              <span className="block leading-5">
                {s.dia}. {s.data} - {s.hora}
              </span>
              <span className="flex items-center gap-1 leading-5 text-muted-foreground">
                <Avatar className="size-[15px]">
                  <AvatarFallback className="text-[8px]">
                    {s.instrutor.slice(-1)}
                  </AvatarFallback>
                </Avatar>
                {s.instrutor}
              </span>
            </div>
            <div
              role="gridcell"
              className={cn("px-4", !s.ativa && "opacity-40")}
            >
              <span className="block truncate leading-5 font-medium">
                {s.atividade}
              </span>
              <span className="flex items-center justify-between gap-2 leading-5 text-muted-foreground">
                <span className="truncate">{s.sala}</span>
                <span className="shrink-0">
                  • {s.reservas}/{s.capacidade}
                </span>
              </span>
            </div>
            <div
              role="gridcell"
              className={cn(
                "flex items-center gap-2 px-4",
                !s.ativa && "opacity-40",
              )}
            >
              <span>{s.visivelApos ?? "-"}</span>
              <button
                type="button"
                disabled={!s.ativa}
                aria-label="Editar visibilidade"
                className="text-muted-foreground hover:text-foreground disabled:pointer-events-none"
              >
                <Pencil className="size-[15px]" />
              </button>
            </div>
            <div role="gridcell">
              <AcoesLinha sessao={s} />
            </div>
          </div>
        ))}
      </div>
    </div>
    </div>
  );
}
