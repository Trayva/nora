import { useEffect, useState } from "react";
import { MdCheck, MdImage, MdTrendingUp, MdTrendingDown, MdArrowForward } from "react-icons/md";
import api from "../../../api/axios";
import Drawer from "../../../components/Drawer";
import { RoyaltyIcon } from "./RoyaltyBadge";
import { num } from "./useFranchisePlan";
import { useAppState } from "../../../contexts/StateContext";
import useCurrencyDisplay from "../../../hooks/useCurrencyDisplay";

const label = { fontSize: "0.68rem", fontWeight: 800, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 0.4 };

function Stat({ k, v, color, big }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <span style={label}>{k}</span>
      <strong style={{ fontSize: big ? "1.35rem" : "0.9rem", color: color || "var(--text-heading)" }}>{v}</strong>
    </div>
  );
}

function BreakRow({ k, v, color, bold, sign }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.82rem", padding: "4px 0" }}>
      <span style={{ color: "var(--text-body)" }}>{k}</span>
      <span style={{ color: color || "var(--text-heading)", fontWeight: bold ? 800 : 600 }}>
        {sign}
        {v}
      </span>
    </div>
  );
}

// Projection of monthly income and profit across all selected menus (Analysis view only).
export default function ProfitProjectionDrawer({
  isOpen,
  onClose,
  menus = [],
  selectedMenuIds,
  onToggleMenu,
  onToggleAll,
  stateId,
  loadingCosts = false,
  outletCurrency = null,
  currency: propCurrency,
  fmt: propFmt,
  plan,
  royaltyPercent,
  externalCostMap,
  onProceed,
}) {
  const { selectedState } = useAppState();
  const effectiveCurrency = selectedState?.currency || propCurrency || "NGN";
  const { format: appFmt, isRateLoading } = useCurrencyDisplay(effectiveCurrency);
  const fmt = propFmt || appFmt;
  const currency = effectiveCurrency;

  const handleProceed = () => {
    if (onProceed) {
      onProceed();
    } else {
      onClose();
    }
  };

  const [internalCostMap, setInternalCostMap] = useState({});
  const [internalSelectedIds, setInternalSelectedIds] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (selectedMenuIds == null) {
      setInternalSelectedIds(menus.map((m) => m.id));
    }
  }, [menus, selectedMenuIds]);

  const activeIds = selectedMenuIds ?? internalSelectedIds;
  const isSelected = (id) => activeIds.includes(id);

  const handleToggle = (id) => {
    if (onToggleMenu) {
      onToggleMenu(id);
    } else {
      setInternalSelectedIds((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      );
    }
  };

  const allSelected = menus.length > 0 && menus.every((m) => isSelected(m.id));

  const handleToggleAll = () => {
    if (onToggleAll) {
      onToggleAll();
    } else {
      setInternalSelectedIds(allSelected ? [] : menus.map((m) => m.id));
    }
  };

  const activeCount = menus.filter((m) => isSelected(m.id)).length;

  const costMap = externalCostMap || internalCostMap;
  const idsKey = menus.map((m) => m.id).join(",");

  useEffect(() => {
    if (!isOpen || menus.length === 0 || externalCostMap) return;
    let cancelled = false;
    setLoading(true);
    Promise.all(
      menus.map(async (m) => {
        try {
          const res = await api.get(`/library/calculation/menu/${m.id}/calc`, { params: { stateId, useAverage: true } });
          return [m.id, res.data.data?.cost ?? null];
        } catch {
          return [m.id, null];
        }
      })
    ).then((entries) => {
      if (cancelled) return;
      setInternalCostMap(Object.fromEntries(entries));
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [isOpen, idsKey, stateId, externalCostMap]);

  const {
    monthlyBills = 0,
    monthlyOrders = 0,
    operationalPerOrder = 0,
    dailyTarget = 50,
    getMargin = () => 100,
    setMargin = () => { },
    applyMarginToAll = () => { },
  } = plan || {};

  const royaltyRate = num(royaltyPercent) / 100;
  const ordersPerMenu = activeCount > 0 ? monthlyOrders / activeCount : 0; // target split across active menus

  const rows = menus.map((m) => {
    const checked = isSelected(m.id);
    const cost = costMap[m.id];
    const rawMargin = getMargin(m.id);
    const margin = num(rawMargin);
    if (cost == null || operationalPerOrder == null) return { menu: m, margin, rawMargin, checked, missing: true };
    const baseCost = num(cost);
    const finalCost = baseCost + operationalPerOrder;
    const price = finalCost + (margin / 100) * finalCost;
    const royalty = price * royaltyRate;
    const profitPerSale = price - finalCost - royalty;
    const itemOrders = checked ? ordersPerMenu : 0;
    return {
      menu: m,
      checked,
      margin,
      rawMargin,
      cost: baseCost,
      finalCost,
      totalCost: finalCost,
      price,
      royalty,
      profitPerSale,
      orders: itemOrders,
      revenue: price * itemOrders,
      totalCostMonthly: finalCost * itemOrders,
      royaltyMonthly: royalty * itemOrders,
      profitMonthly: profitPerSale * itemOrders,
    };
  });

  const ok = rows.filter((r) => !r.missing && r.checked);
  const sum = (key) => ok.reduce((s, r) => s + r[key], 0);
  const revenue = sum("revenue");
  const totalCostMonthly = sum("totalCostMonthly");
  const royaltyMonthly = sum("royaltyMonthly");
  const profit = sum("profitMonthly");
  const operationalMonthly = (operationalPerOrder || 0) * ordersPerMenu * ok.length;
  const productCostMonthly = Math.max(0, totalCostMonthly - operationalMonthly);
  const profitable = profit >= 0 && activeCount > 0;
  const profitMarginPct = revenue > 0 ? (profit / revenue) * 100 : 0;

  const isBillsRateLoading = (plan?.bills || []).some(
    (b) => b.amount == null || (b.fromCurrency && isRateLoading(b.fromCurrency))
  );
  const isOutletRateLoading = outletCurrency ? isRateLoading(outletCurrency) : false;
  const isMissingActiveCosts = activeCount > 0 && ok.length === 0;
  const isCurrencyLoading =
    loading ||
    loadingCosts ||
    isBillsRateLoading ||
    isOutletRateLoading ||
    isRateLoading(currency) ||
    plan?.monthlyBills === null ||
    plan?.operationalPerOrder === null ||
    isMissingActiveCosts;

  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title="Break-Even & Profit Projection"
      description={`${activeCount} of ${menus.length} menu item${menus.length === 1 ? "" : "s"} included`}
      width={560}
    >
      <style>{`
        .ppd-hero-right {
          text-align: right;
        }
        .ppd-profit-val {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 4px;
        }
        @media (max-width: 640px) {
          .ppd-hero-right {
            text-align: left !important;
            width: 100%;
          }
          .ppd-profit-val {
            justify-content: flex-start !important;
          }
        }
      `}</style>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {/* Hero summary */}
        <div
          style={{
            borderRadius: 18,
            padding: 18,
            color: "var(--text-heading)",
            border: `1px solid ${isCurrencyLoading ? "var(--border)" : profitable ? "rgba(34,197,94,0.35)" : activeCount === 0 ? "var(--border)" : "rgba(239,68,68,0.35)"}`,
            background: isCurrencyLoading
              ? "var(--bg-hover)"
              : profitable
                ? "linear-gradient(135deg, rgba(34,197,94,0.14), rgba(203,108,220,0.10))"
                : activeCount === 0
                  ? "var(--bg-hover)"
                  : "linear-gradient(135deg, rgba(239,68,68,0.14), rgba(203,108,220,0.08))",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, flexWrap: "wrap" }}>
            <Stat k="Projected monthly income" v={loading || isCurrencyLoading ? "-" : fmt(revenue, currency)} big />
            <div className="ppd-hero-right">
              <span style={label}>Net profit / month</span>
              <div className="ppd-profit-val" style={{ color: isCurrencyLoading ? "var(--text-muted)" : profitable ? "#16a34a" : activeCount === 0 ? "var(--text-muted)" : "#ef4444" }}>
                {!isCurrencyLoading && (profitable ? <MdTrendingUp size={20} /> : <MdTrendingDown size={20} />)}
                <strong style={{ fontSize: "1.35rem" }}>{loading || isCurrencyLoading ? "-" : fmt(profit, currency)}</strong>
              </div>
              <span style={{ fontSize: "0.7rem", color: "var(--text-muted)", display: "block" }}>{isCurrencyLoading ? "-" : `${profitMarginPct.toFixed(1)}%`} profit margin</span>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginTop: 16, paddingTop: 14, borderTop: "1px dashed var(--border)" }}>
            <Stat k="Daily income" v={loading || isCurrencyLoading ? "-" : fmt(revenue / 30, currency)} />
            <Stat k="Daily profit" v={loading || isCurrencyLoading ? "-" : fmt(profit / 30, currency)} color={profitable ? "#16a34a" : activeCount === 0 ? "var(--text-muted)" : "#ef4444"} />
            <Stat k="Orders / month" v={activeCount > 0 ? monthlyOrders.toLocaleString() : "0"} />
          </div>
        </div>

        {activeCount === 0 && (
          <div
            style={{
              padding: "10px 14px",
              borderRadius: 10,
              background: "rgba(239,68,68,0.08)",
              border: "1px solid rgba(239,68,68,0.25)",
              color: "#ef4444",
              fontSize: "0.78rem",
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 8,
            }}
          >
            <span>No menus selected. Select at least one menu to view projections.</span>
            <button
              type="button"
              onClick={handleToggleAll}
              style={{
                background: "#ef4444",
                color: "#fff",
                border: "none",
                borderRadius: 6,
                padding: "3px 9px",
                fontSize: "0.72rem",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Select all
            </button>
          </div>
        )}

        {/* Breakdown Card */}
        <div style={{ border: "1px solid var(--border)", borderRadius: 14, padding: "12px 16px", background: "var(--bg-card)" }}>
          <span style={label}>Monthly Financial Breakdown</span>
          <div style={{ marginTop: 6 }}>
            <BreakRow k="Sales Income (Gross)" v={loading || isCurrencyLoading ? "-" : fmt(revenue, currency)} bold />
            <BreakRow k="Product Costs" v={loading || isCurrencyLoading ? "-" : fmt(productCostMonthly, currency)} sign={loading || isCurrencyLoading ? "" : "− "} color="#ef4444" />
            <BreakRow k={`Operational Costs`} v={loading || isCurrencyLoading ? "-" : fmt(operationalMonthly, currency)} sign={loading || isCurrencyLoading ? "" : "− "} color="#ef4444" />
            <BreakRow k={`Brand Royalty (${num(royaltyPercent)}%)`} v={loading || isCurrencyLoading ? "-" : fmt(royaltyMonthly, currency)} sign={loading || isCurrencyLoading ? "" : "− "} color="#ef4444" />
            <div style={{ borderTop: "1px solid var(--border)", marginTop: 6, paddingTop: 6 }}>
              <BreakRow k="Net Projected Profit" v={loading || isCurrencyLoading ? "-" : fmt(profit, currency)} bold color={profitable ? "#16a34a" : activeCount === 0 ? "var(--text-muted)" : "#ef4444"} />
            </div>
          </div>
        </div>

        {/* Operating Parameters Summary (Read-Only) */}
        <div style={{ border: "1px solid var(--border)", borderRadius: 14, background: "var(--bg-card)", padding: "12px 16px" }}>
          <span style={label}>Operating Parameters</span>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 10, marginTop: 8 }}>
            <div style={{ background: "var(--bg-hover)", padding: "8px 10px", borderRadius: 8 }}>
              <span style={{ fontSize: "0.68rem", color: "var(--text-muted)", display: "block" }}>Daily Target</span>
              <strong style={{ fontSize: "0.86rem", color: "var(--text-heading)" }}>{dailyTarget} orders / day</strong>
              <span style={{ fontSize: "0.64rem", color: "var(--text-muted)", display: "block" }}>
                (~{Math.round(ordersPerMenu).toLocaleString()}/active item/mo)
              </span>
            </div>
            <div style={{ background: "var(--bg-hover)", padding: "8px 10px", borderRadius: 8 }}>
              <span style={{ fontSize: "0.68rem", color: "var(--text-muted)", display: "block" }}>Total Monthly Bills</span>
              <strong style={{ fontSize: "0.86rem", color: "var(--text-heading)" }}>{isCurrencyLoading ? "-" : fmt(monthlyBills, currency)}</strong>
            </div>
            <div style={{ background: "var(--bg-hover)", padding: "8px 10px", borderRadius: 8 }}>
              <span style={{ fontSize: "0.68rem", color: "var(--text-muted)", display: "block" }}>Operational Cost / Order</span>
              <strong style={{ fontSize: "0.86rem", color: "var(--text-heading)" }}>{isCurrencyLoading ? "-" : fmt(operationalPerOrder, currency)}</strong>
            </div>
          </div>
        </div>

        {/* Per-menu breakdown cards with interactive markup editor */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={label}>Per Menu Financial Analysis</span>
              <span style={{ fontSize: "0.72rem", color: "var(--text-muted)", fontWeight: 700 }}>
                ({activeCount} of {menus.length} active)
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
              {menus.length > 0 && (
                <button
                  type="button"
                  onClick={handleToggleAll}
                  style={{
                    background: "var(--bg-hover)",
                    border: "1px solid var(--border)",
                    borderRadius: 6,
                    color: "var(--accent)",
                    fontSize: "0.68rem",
                    fontWeight: 700,
                    cursor: "pointer",
                    padding: "3px 8px",
                  }}
                >
                  {allSelected ? "Unselect all" : "Select all"}
                </button>
              )}
              {menus.length > 1 && (
                <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  <span style={{ fontSize: "0.68rem", color: "var(--text-muted)" }}>Set all:</span>
                  {[50, 100, 150, 200, 250].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => applyMarginToAll(preset)}
                      style={{
                        fontSize: "0.64rem",
                        fontWeight: 700,
                        padding: "2px 7px",
                        borderRadius: 6,
                        border: "1px solid var(--border)",
                        background: "var(--bg-hover)",
                        color: "var(--text-body)",
                        cursor: "pointer",
                        transition: "all 0.15s ease",
                      }}
                      title={`Set all menu markups to ${preset}%`}
                    >
                      {preset}%
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {loading && ok.length === 0 && <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>Calculating costs…</div>}

          {rows.map((r) => {
            const isChecked = r.checked;
            return (
              <div
                key={r.menu.id}
                style={{
                  border: `1.5px solid ${isChecked ? "var(--border)" : "rgba(0,0,0,0.08)"}`,
                  borderRadius: 14,
                  background: isChecked ? "var(--bg-card)" : "rgba(0,0,0,0.02)",
                  padding: 12,
                  opacity: isChecked ? 1 : 0.6,
                  transition: "all 0.15s ease",
                }}
              >
                <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 10, position: "relative" }}>
                  {/* Checkbox button */}
                  <button
                    type="button"
                    aria-label={isChecked ? `Unselect ${r.menu.name}` : `Select ${r.menu.name}`}
                    onClick={() => handleToggle(r.menu.id)}
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: 6,
                      border: `2px solid ${isChecked ? "var(--accent)" : "var(--border)"}`,
                      background: isChecked ? "var(--accent)" : "var(--bg-card)",
                      color: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      padding: 0,
                      flexShrink: 0,
                      transition: "all 0.15s ease",
                      position: "absolute",
                      top: 0,
                      left: 0
                    }}
                  >
                    {isChecked && <MdCheck size={14} />}
                  </button>

                  <div
                    onClick={() => handleToggle(r.menu.id)}
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 8,
                      overflow: "hidden",
                      background: "var(--bg-hover)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--text-muted)",
                      flexShrink: 0,
                      cursor: "pointer",
                    }}
                  >
                    {r.menu.image ? (
                      <img src={r.menu.image} alt={r.menu.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    ) : (
                      <MdImage size={20} />
                    )}
                  </div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <strong
                        onClick={() => handleToggle(r.menu.id)}
                        style={{
                          fontSize: "0.88rem",
                          color: "var(--text-heading)",
                          display: "block",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                          cursor: "pointer",
                        }}
                      >
                        {r.menu.name}
                      </strong>
                      {!isChecked && (
                        <span
                          style={{
                            fontSize: "0.62rem",
                            fontWeight: 700,
                            textTransform: "uppercase",
                            padding: "1px 6px",
                            borderRadius: 4,
                            background: "var(--bg-hover)",
                            color: "var(--text-muted)",
                            border: "1px solid var(--border)",
                            letterSpacing: "0.03em",
                            flexShrink: 0,
                          }}
                        >
                          Excluded
                        </span>
                      )}
                    </div>
                    <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", display: "flex", flexWrap: "wrap", gap: 6, marginTop: 2 }}>
                      <span>Total Cost: <strong style={{ color: "var(--text-heading)" }}>{!r.missing && !isCurrencyLoading ? fmt(r.finalCost, currency) : "-"}</strong></span>
                      {/* {isChecked && !r.missing && (
                        <>
                          <span>•</span>
                          <span>Est: <strong style={{ color: "var(--text-heading)" }}>~{Math.round(r.orders).toLocaleString()} orders/mo</strong></span>
                        </>
                      )} */}
                    </div>
                  </div>

                  {!r.missing && (
                    <div style={{ textAlign: "right", flexShrink: 0 }}>
                      <strong style={{ color: isChecked ? "var(--accent)" : "var(--text-muted)", fontSize: "1.05rem", fontWeight: 800 }}>
                        {isCurrencyLoading ? "-" : fmt(r.price.toFixed(2), currency)}
                      </strong>
                      <span style={{ display: "block", fontSize: "0.62rem", color: "var(--text-muted)", fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.3 }}>
                        Selling Price
                      </span>
                    </div>
                  )}
                </div>

                {/* Interactive Markup Editor for this Menu */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                    padding: "8px 10px",
                    borderRadius: 10,
                    background: "var(--bg-hover)",
                    marginBottom: 10,
                    border: "1px solid var(--border)",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ fontSize: "0.7rem", fontWeight: 800, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 0.3 }}>
                        Markup
                      </span>
                      <div
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          background: "var(--bg-card)",
                          border: "1px solid var(--border)",
                          borderRadius: 7,
                          overflow: "hidden",
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => setMargin(r.menu.id, Math.max(0, r.margin - 5))}
                          style={{
                            border: "none",
                            background: "transparent",
                            padding: "2px 7px",
                            cursor: "pointer",
                            color: "var(--text-heading)",
                            fontSize: "0.9rem",
                            fontWeight: 700,
                            lineHeight: 1,
                          }}
                          title="Decrease markup by 5%"
                        >
                          −
                        </button>
                        <input
                          type="number"
                          min={0}
                          max={1000}
                          value={r.margin}
                          onChange={(e) => {
                            const val = Math.max(0, Math.min(1000, Number(e.target.value) || 0));
                            setMargin(r.menu.id, val);
                          }}
                          style={{
                            width: 44,
                            border: "none",
                            background: "transparent",
                            textAlign: "center",
                            fontSize: "0.82rem",
                            fontWeight: 800,
                            color: "var(--accent)",
                            outline: "none",
                            padding: 0,
                          }}
                        />
                        <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", paddingRight: 6 }}>%</span>
                        <button
                          type="button"
                          onClick={() => setMargin(r.menu.id, Math.min(1000, r.margin + 5))}
                          style={{
                            border: "none",
                            background: "transparent",
                            padding: "2px 7px",
                            cursor: "pointer",
                            color: "var(--text-heading)",
                            fontSize: "0.9rem",
                            fontWeight: 700,
                            lineHeight: 1,
                          }}
                          title="Increase markup by 5%"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Preset Quick Chips */}
                    <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                      {[50, 100, 150, 200, 250].map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setMargin(r.menu.id, preset)}
                          style={{
                            border: r.margin === preset ? "1px solid var(--accent)" : "1px solid var(--border)",
                            background: r.margin === preset ? "var(--accent)" : "var(--bg-card)",
                            color: r.margin === preset ? "#fff" : "var(--text-body)",
                            borderRadius: 6,
                            fontSize: "0.64rem",
                            fontWeight: 700,
                            padding: "2px 6px",
                            cursor: "pointer",
                            transition: "all 0.12s ease",
                          }}
                        >
                          {preset}%
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Range Slider */}
                  {/* <input
                    type="range"
                    min={0}
                    max={200}
                    step={5}
                    value={Math.min(200, r.margin)}
                    onChange={(e) => setMargin(r.menu.id, Number(e.target.value))}
                    style={{
                      width: "100%",
                      height: 4,
                      borderRadius: 2,
                      accentColor: "var(--accent)",
                      cursor: "pointer",
                      margin: "2px 0 0 0",
                    }}
                    aria-label={`Markup for ${r.menu.name}`}
                  /> */}
                </div>
                {/* 
              {r.missing ? (
                <div style={{ fontSize: "0.76rem", color: "var(--text-muted)" }}>Cost unavailable for this location — excluded from totals.</div>
              ) : (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(105px, 1fr))", gap: 10, paddingTop: 8, borderTop: "1px solid var(--border)" }}>
                  <Stat k="Final Cost" v={fmt(r.finalCost, currency)} />
                  <Stat k="Selling Price" v={fmt(r.price, currency)} color="var(--accent)" />
                  <Stat
                    k={
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 3 }}>
                        <RoyaltyIcon size={11} /> Royalty
                      </span>
                    }
                    v={fmt(r.royalty, currency)}
                  />
                  <Stat k="Profit / Sale" v={fmt(r.profitPerSale, currency)} color={r.profitPerSale >= 0 ? "#16a34a" : "#ef4444"} />
                  <Stat k="Monthly Profit" v={fmt(r.profitMonthly, currency)} color={r.profitMonthly >= 0 ? "#16a34a" : "#ef4444"} />
                  <Stat k="Monthly Income" v={fmt(r.revenue, currency)} />
                </div>
              )} */}
              </div>
            );
          })}
        </div>

        {/* ── Bottom Actions: Close & Review & Sign (like in BrandExpandedConfig) ── */}
        <div
          style={{
            position: "sticky",
            bottom: -20,
            marginLeft: -24,
            marginRight: -24,
            marginBottom: -20,
            padding: "14px 24px",
            background: "var(--bg-card)",
            borderTop: "1px solid var(--border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            boxShadow: "0 -4px 20px rgba(0,0,0,0.06)",
            zIndex: 20,
          }}
        >
          <button
            type="button"
            onClick={onClose}
            className="app_btn app_btn_cancel"
            style={{
              height: 42,
              padding: "0 18px",
              fontSize: "0.82rem",
              fontWeight: 700,
              flex: "0 0 auto",
            }}
          >
            Close
          </button>

          <button
            type="button"
            onClick={handleProceed}
            disabled={activeCount === 0}
            className="app_btn app_btn_confirm"
            style={{
              height: 42,
              padding: "0 22px",
              fontSize: "0.82rem",
              fontWeight: 800,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              flex: 1,
            }}
          >
            Review &amp; Sign <MdArrowForward size={16} />
          </button>
        </div>
      </div>
    </Drawer>
  );
}
