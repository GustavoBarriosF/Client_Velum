import { format, parseISO } from "date-fns";
import Swal from "sweetalert2";

function toNum(v) {
  if (v === "" || v === null || v === undefined) return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

export const copyToClipboard = ({ text, msg }) => {
  if (navigator.clipboard) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        Swal.fire({
          text: msg,
          icon: "success",
          showConfirmButton: false,
          timer: 1500,
          width: 300,
        });
      })
      .catch((err) => {
        console.error("Error al copiar el texto al portapapeles", err);
        Swal.fire({
          text: "Error al copiar el texto al portapapeles.",
          icon: "error",
          showConfirmButton: false,
          timer: 1500,
          width: 300,
        });
      });
  } else {
    // Fallback para navegadores que no soportan la API Clipboard
    const textArea = document.createElement("textarea");
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      document.execCommand("copy");
      Swal.fire({
        text: msg,
        icon: "success",
        showConfirmButton: false,
        timer: 1500,
        width: 300,
      });
    } catch (err) {
      console.error("Error al copiar el texto al portapapeles", err);
      Swal.fire({
        text: "Error al copiar el texto al portapapeles.",
        icon: "error",
        showConfirmButton: false,
        timer: 1500,
        width: 300,
      });
    }
    document.body.removeChild(textArea);
  }
};

export const countPositivesAndNegatives = (array) => {
  return array.reduce(
    (acc, obj) => {
      if (obj.profit > 0) {
        acc.positives += 1;
      } else if (obj.profit < 0) {
        acc.negatives += 1;
      }
      return acc;
    },
    { positives: 0, negatives: 0 },
  );
};

export const sumarSwapYCommission = (transacciones) => {
  // Inicializamos las sumas en 0
  let totalSwap = 0;
  let totalCommission = 0;

  // Recorremos todas las transacciones
  transacciones.forEach((transaccion) => {
    // Sumamos los valores de swap y commission
    totalSwap += transaccion.swap || 0; // Si no hay swap, sumamos 0
    totalCommission += transaccion.commission || 0; // Si no hay commission, sumamos 0
  });

  // Devolvemos el resultado como un objeto
  return {
    totalSwap: totalSwap,
    totalCommission: totalCommission,
  };
};

export const getProfitByDayData = (rowOperations) => {
  if (rowOperations && rowOperations.length > 0) {
    const profitByDay = rowOperations
      .filter((trade) => (trade?.symbol ?? "").trim() !== "")
      .reduce((acc, trade) => {
        const day = String(trade?.closeTime ?? "").split("T")[0];
        if (!day) return acc;

        if (!acc[day]) acc[day] = { date: day, totalProfit: 0 };

        acc[day].totalProfit += toNum(trade?.profit);
        return acc;
      }, {});

    const sortedProfitsByDay = Object.values(profitByDay).sort(
      (a, b) => new Date(a.date) - new Date(b.date),
    );

    const dataBalance = [];
    const labels = [];
    const colors = [];

    sortedProfitsByDay.forEach((d) => {
      dataBalance.push(d?.totalProfit.toFixed(2));
      labels.push(format(parseISO(d.date), "yyyy-MM-dd"));
      colors.push(toNum(d?.totalProfit) > 0 ? "blue" : "red");
    });

    return { dataBalance, labels, colors };
  }
};

export const getProfitByWeekData = (rowOperations) => {
  if (rowOperations && rowOperations.length > 0) {
    function getISOWeek(dateString) {
      const date = new Date(dateString);
      date.setHours(0, 0, 0, 0);

      date.setDate(date.getDate() + 3 - ((date.getDay() + 6) % 7));
      const week1 = new Date(date.getFullYear(), 0, 4);

      return (
        1 +
        Math.round(
          ((date - week1) / 86400000 - 3 + ((week1.getDay() + 6) % 7)) / 7,
        )
      );
    }

    const profitByWeek = rowOperations
      .filter((trade) => trade.symbol.trim() !== "") // Filtrar trades con campo symbol vacío
      .reduce((acc, trade) => {
        const year = new Date(trade.closeTime).getFullYear();
        const week = `${year}-W${getISOWeek(trade.closeTime.split("T")[0])}`;

        if (!acc[week]) {
          acc[week] = { week, totalProfit: 0 };
        }

        acc[week].totalProfit += trade.profit;
        return acc;
      }, {});

    const sortedProfitsByWeek = Object.values(profitByWeek).sort((a, b) =>
      a.week.localeCompare(b.week),
    ); // Ordenar por semana (año-semana)

    let dataBalance = [];
    let labels = [];
    let colors = [];
    sortedProfitsByWeek?.map((d) => {
      dataBalance.push(d.totalProfit.toFixed(2));
      labels.push(d.week);
      colors.push(d.totalProfit > 0 ? "blue" : "red");
    });
    return { dataBalance, labels, colors };
  }
};

export const getProfitByMonthData = (rowOperations) => {
  if (rowOperations && rowOperations.length > 0) {
    const profitByMonth = rowOperations
      .filter((trade) => trade.symbol.trim() !== "") // Filtrar trades con campo symbol vacío
      .reduce((acc, trade) => {
        const dateParts = trade.closeTime.split("T")[0].split("-");
        const year = dateParts[0];
        const month = dateParts[1];
        const monthKey = `${year}-${month}`;

        if (!acc[monthKey]) {
          acc[monthKey] = { month: monthKey, totalProfit: 0 };
        }

        acc[monthKey].totalProfit += trade.profit;
        return acc;
      }, {});

    const sortedProfitsByMonth = Object.values(profitByMonth).sort((a, b) =>
      a.month.localeCompare(b.month),
    ); // Ordenar por año-mes

    let dataBalance = [];
    let labels = [];
    let colors = [];
    sortedProfitsByMonth?.map((d) => {
      dataBalance.push(d.totalProfit.toFixed(2));
      labels.push(d.month);
      colors.push(d.totalProfit > 0 ? "blue" : "red");
    });
    return { dataBalance, labels, colors };
  }
};

export function validateEmail(email) {
  // Verifica si el email está vacío o contiene espacios
  if (!email || email.includes(" ")) {
    return { validEmail: false, error: "El correo no debe contener espacios." };
  }

  // Valida el formato básico de un correo electrónico
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return {
      validEmail: false,
      errorEmail: "Formato de correo electrónico inválido.",
    };
  }

  return { validEmail: true, errorEmail: null };
}

export function validateUsername(username) {
  if (typeof username !== "string") {
    throw new Error("El valor proporcionado no es un string.");
  }

  const regex = /^[a-zA-Z0-9]+$/;

  if (!regex.test(username)) {
    return {
      validUser: false,
      message:
        "El nombre de usuario solo puede contener letras y números, sin espacios ni caracteres especiales.",
    };
  }

  return {
    validUser: true,
    message: "El nombre de usuario es válido.",
  };
}

export const calculateUniqueDaysOperated = (operations) => {
  // Filtrar operations para excluir items con orderType === "Balance"
  const operationsFiltradas = operations.filter(
    (operation) => operation.orderType !== "Balance",
  );

  // Crear un Set para almacenar días únicos
  const uniqueDays = new Set();

  operationsFiltradas.forEach((operation) => {
    // Asegurarse de que openTime esté presente
    if (operation.openTime) {
      // SOLUCIÓN: Forzar interpretación UTC agregando 'Z' si no existe
      const utcOpenTime = operation.openTime.endsWith("Z")
        ? operation.openTime
        : operation.openTime + "Z";

      // Extraer la fecha en formato 'YYYY-MM-DD' usando UTC
      const date = new Date(utcOpenTime).toISOString().split("T")[0];
      uniqueDays.add(date);
    }
  });

  // Retornar la cantidad de días únicos
  return uniqueDays.size;
};

/**
 * Calcula métricas de reglas para todas las cuentas
 * Proporciona información útil pero NO lo suficientemente detallada para decisiones precisas
 */
export const calculateRulesMetrics = (
  closedOrders,
  dataAccount,
  accountDetails,
) => {
  // Validaciones de entrada
  if (!dataAccount || !closedOrders || !Array.isArray(closedOrders)) {
    return {
      objectiveProgress: {
        currentProfit: 0,
        targetProfit: 0,
        percentage: 0,
        isPositive: false,
        accomplished: false,
      },
      maxSimultaneousOrders: {
        compliant: true,
        maxAllowed: 0,
        currentMax: 0,
      },
      minimumOrderDuration: {
        compliant: true,
        minimumMinutes: 2,
        ordersChecked: 0,
        violationCount: 0,
      },
      tradingDaysProgress: {
        currentDays: 0,
        requiredDays: 0,
        percentage: 0,
        compliant: false,
      },
      symbolDiversification: [],
      tradingPatterns: {
        timeDistribution: { night: "0", morning: "0", evening: "0" },
      },
      riskIndicators: {
        dailyLossHealth: "healthy",
        drawdownHealth: "healthy",
        overallHealth: "healthy",
      },
      consistencyRules: {
        lotSizeConsistency: {
          compliant: true,
          status: "healthy",
          symbolsEvaluated: 0,
          hasViolations: false,
        },
        profitDistribution: {
          compliant: true,
          status: "healthy",
          top3Percentage: 0,
          bestDayPercentage: 0,
          hasViolations: false,
        },
        drawdownProfitRatio: {
          compliant: true,
          status: "healthy",
          ratio: 0,
          hasViolations: false,
        },
        temporalConsistency: {
          compliant: true,
          status: "healthy",
          positiveDays: 0,
          totalDays: 0,
          requiredPositiveDays: 0,
          hasViolations: false,
        },
        riskManagement: {
          compliant: true,
          status: "healthy",
          ratio: 0,
          maxRisk: 0,
          avgRisk: 0,
          losingTradesCount: 0,
          hasViolations: false,
        },
      },
    };
  }

  // Filtrar solo órdenes cerradas de trading real
  // Excluir: Balance, WITHDRAW, DEPOSIT y órdenes abiertas
  // Estas son las órdenes que se usan para calcular métricas
  const validOrders = closedOrders.filter(
    (order) =>
      order &&
      order.orderType !== "Balance" &&
      order.symbol !== "WITHDRAW" &&
      order.symbol !== "DEPOSIT" &&
      order.symbol !== "BALANCE" &&
      (order.status === "close" || !order.status), // Incluir si no tiene status o es "close"
  );

  // ============================================================
  // DETECCIÓN DE CICLOS (aplica a TODAS las fases)
  // Un ciclo se define como el período de operaciones entre
  // marcadores especiales: BALANCE (inicio), WITHDRAW o DEPOSIT (cortes)
  // Cada WITHDRAW o DEPOSIT reinicia las métricas como un nuevo ciclo.
  // ============================================================

  // Paso 1: Recopilar todas las transacciones especiales ordenadas cronológicamente
  const specialTransactions = closedOrders
    .filter(
      (order) =>
        order &&
        order.orderType === "Balance" &&
        (order.symbol === "BALANCE" ||
          order.symbol === "WITHDRAW" ||
          order.symbol === "DEPOSIT"),
    )
    .sort((a, b) => new Date(a.closeTime).getTime() - new Date(b.closeTime).getTime());

  // Paso 2: Encontrar la fecha del último corte (WITHDRAW o DEPOSIT)
  // Si no hay ningún corte, usar la fecha del BALANCE inicial (o el inicio de los tiempos)
  let cycleStartDate = 0; // Por defecto desde el inicio

  // Buscar el BALANCE inicial
  const balanceTransaction = specialTransactions.find(
    (t) => t.symbol === "BALANCE",
  );
  if (balanceTransaction) {
    cycleStartDate = new Date(balanceTransaction.closeTime).getTime();
  }

  // Buscar el último WITHDRAW o DEPOSIT (estos son los cortes de ciclo)
  const cutTransactions = specialTransactions.filter(
    (t) => t.symbol === "WITHDRAW" || t.symbol === "DEPOSIT",
  );

  if (cutTransactions.length > 0) {
    // El ciclo actual empieza después del último WITHDRAW/DEPOSIT
    const lastCut = cutTransactions[cutTransactions.length - 1];
    cycleStartDate = new Date(lastCut.closeTime).getTime();
  }

  // Paso 3: Filtrar validOrders para obtener solo las del ciclo actual
  // Solo órdenes cuyo closeTime sea POSTERIOR al último corte
  const currentCycleOrders = validOrders.filter((order) => {
    const orderCloseDate = new Date(order.closeTime).getTime();
    return orderCloseDate > cycleStartDate;
  });

  if (currentCycleOrders.length === 0) {
    return {
      objectiveProgress: {
        currentProfit: 0,
        targetProfit: 0,
        percentage: 0,
        isPositive: false,
        accomplished: false,
      },
      maxSimultaneousOrders: {
        compliant: true,
        maxAllowed: dataAccount?.maxorders || 0,
        currentMax: 0,
      },
      minimumOrderDuration: {
        compliant: true,
        minimumMinutes: 2,
        ordersChecked: 0,
        violationCount: 0,
      },
      tradingDaysProgress: {
        currentDays: 0,
        completedCycleDays: 0,
        requiredDays: dataAccount?.minimumtime || 0,
        percentage: 0,
        compliant: false,
      },
      symbolDiversification: [],
      tradingPatterns: {
        timeDistribution: { night: "0", morning: "0", evening: "0" },
      },
      riskIndicators: {
        dailyLossHealth: "healthy",
        drawdownHealth: "healthy",
        overallHealth: "healthy",
      },
      consistencyRules: {
        lotSizeConsistency: {
          compliant: true,
          status: "healthy",
          symbolsEvaluated: 0,
          hasViolations: false,
        },
        profitDistribution: {
          compliant: true,
          status: "healthy",
          top3Percentage: 0,
          bestDayPercentage: 0,
          hasViolations: false,
        },
        drawdownProfitRatio: {
          compliant: true,
          status: "healthy",
          ratio: 0,
          hasViolations: false,
        },
        temporalConsistency: {
          compliant: true,
          status: "healthy",
          positiveDays: 0,
          totalDays: 0,
          requiredPositiveDays: 0,
          hasViolations: false,
        },
        riskManagement: {
          compliant: true,
          status: "healthy",
          ratio: 0,
          maxRisk: 0,
          avgRisk: 0,
          losingTradesCount: 0,
          hasViolations: false,
        },
      },
    };
  }

  // 1. PROGRESO DEL OBJETIVO (Solo para fases 1 y 2)
  const currentProfit = accountDetails
    ? accountDetails.balance - dataAccount.capital
    : 0;
  const targetProfit = dataAccount.capital * dataAccount.objective;
  const objectivePercentage =
    targetProfit > 0 ? (currentProfit / targetProfit) * 100 : 0;
  const objectiveAccomplished = currentProfit >= targetProfit;

  // 2. ÓRDENES SIMULTÁNEAS MÁXIMAS
  // Solo cuenta órdenes del MISMO SÍMBOLO que estaban abiertas al mismo tiempo
  let maxSimultaneous = 0;

  // Agrupar órdenes por símbolo (solo ciclo actual)
  const ordersBySymbol = currentCycleOrders.reduce((acc, order) => {
    if (!acc[order.symbol]) {
      acc[order.symbol] = [];
    }
    acc[order.symbol].push({
      openTime: new Date(order.openTime).getTime(),
      closeTime: new Date(order.closeTime).getTime(),
      symbol: order.symbol,
    });
    return acc;
  }, {});

  // Para cada símbolo, encontrar el máximo de órdenes simultáneas
  Object.values(ordersBySymbol).forEach((symbolOrders) => {
    // Para cada orden, contar cuántas otras del mismo símbolo estaban abiertas al mismo tiempo
    symbolOrders.forEach((order) => {
      const simultaneousCount = symbolOrders.filter(
        (o) => o.openTime <= order.openTime && o.closeTime >= order.openTime,
      ).length;

      if (simultaneousCount > maxSimultaneous) {
        maxSimultaneous = simultaneousCount;
      }
    });
  });

  const maxOrdersCompliant =
    maxSimultaneous <= (dataAccount.maxorders || Infinity);

  // 3. DURACIÓN MÍNIMA DE ÓRDENES (2 minutos)
  // Regla: Máximo 2 órdenes pueden ser cerradas antes de los 2 minutos
  // Incumplimiento cuando hay más de 2 órdenes con duración < 2 minutos
  const minimumDurationMs = 2 * 60 * 1000; // 2 minutos en milisegundos
  let violationCount = 0;

  currentCycleOrders.forEach((order) => {
    const openTime = new Date(order.openTime).getTime();
    const closeTime = new Date(order.closeTime).getTime();
    const duration = closeTime - openTime;

    if (duration < minimumDurationMs) {
      violationCount++;
    }
  });

  const minimumDurationCompliant = violationCount <= 2;

  // 4. DÍAS DE OPERATIVA
  const uniqueDays = calculateUniqueDaysOperated(currentCycleOrders);
  const requiredDays = dataAccount.minimumtime || 0;
  const daysPercentage =
    requiredDays > 0 ? (uniqueDays / requiredDays) * 100 : 0;
  const daysCompliant = uniqueDays >= requiredDays;

  // 4.1 DÍAS CUMPLIDOS DEL CICLO (excluye el día de hoy - solo días pasados completados)
  // Se usa para la alerta de retiro: solo se habilita cuando hay X días CUMPLIDOS
  const todayUTC = new Date().toISOString().split("T")[0];
  const completedCycleDaysSet = new Set();
  currentCycleOrders.forEach((order) => {
    if (order.closeTime) {
      const dayKey = order.closeTime.split("T")[0];
      if (dayKey !== todayUTC) {
        completedCycleDaysSet.add(dayKey);
      }
    }
  });
  const completedCycleDays = completedCycleDaysSet.size;

  // 5. DIVERSIFICACIÓN DE SÍMBOLOS (agrupados, no detallados)
  const symbolCounts = currentCycleOrders.reduce((acc, order) => {
    const symbol = order.symbol;
    acc[symbol] = (acc[symbol] || 0) + 1;
    return acc;
  }, {});

  // Agrupar símbolos en categorías amplias
  const symbolCategories = Object.entries(symbolCounts)?.map(
    ([symbol, count]) => {
      let category = "Otros";
      if (symbol.includes("Boom")) category = "Boom Indices";
      else if (symbol.includes("Crash")) category = "Crash Indices";
      else if (symbol.includes("Volatility")) category = "Volatility Indices";
      else if (
        symbol.includes("USD") ||
        symbol.includes("EUR") ||
        symbol.includes("GBP")
      )
        category = "Forex";

      return { category, symbol, count };
    },
  );

  // Agrupar por categoría
  const categoryGroups = symbolCategories.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = { category: item.category, count: 0, percentage: 0 };
    }
    acc[item.category].count += item.count;
    return acc;
  }, {});

  const totalTrades = currentCycleOrders.length;
  const diversificationData = Object.values(categoryGroups)?.map((cat) => ({
    ...cat,
    percentage:
      totalTrades > 0
        ? ((Number(cat.count) / totalTrades) * 100).toFixed(0)
        : "0",
  }));

  // 6. PATRONES DE TRADING (distribución temporal)
  const timeDistribution = currentCycleOrders.reduce(
    (acc, order) => {
      const hour = new Date(order.closeTime).getUTCHours();
      if (hour >= 0 && hour < 8) acc.night++;
      else if (hour >= 8 && hour < 16) acc.morning++;
      else acc.evening++;
      return acc;
    },
    { night: 0, morning: 0, evening: 0 },
  );

  const timeDistributionPercentages =
    totalTrades > 0
      ? {
          night: ((Number(timeDistribution.night) / totalTrades) * 100).toFixed(
            0,
          ),
          morning: (
            (Number(timeDistribution.morning) / totalTrades) *
            100
          ).toFixed(0),
          evening: (
            (Number(timeDistribution.evening) / totalTrades) *
            100
          ).toFixed(0),
        }
      : { night: "0", morning: "0", evening: "0" };

  // 7. INDICADORES DE RIESGO (solo estados visuales)
  const profitByDay = currentCycleOrders.reduce((acc, order) => {
    const day = order.closeTime.split("T")[0];
    if (!acc[day]) acc[day] = 0;
    acc[day] += order.profit;
    return acc;
  }, {});

  const dailyProfits = Object.values(profitByDay);
  const maxDailyLoss = Math.min(...dailyProfits, 0);
  const dailyLossLimit = dataAccount.capital * dataAccount.dailyloss;

  const dailyLossUsage = Math.abs(maxDailyLoss) / dailyLossLimit;
  const dailyLossHealth =
    dailyLossUsage < 0.3
      ? "healthy"
      : dailyLossUsage < 0.6
        ? "caution"
        : "warning";

  // DrawDown aproximado
  let runningBalance = dataAccount.capital;
  let peak = runningBalance;
  let maxDrawdown = 0;

  currentCycleOrders
    .sort((a, b) => new Date(a.closeTime) - new Date(b.closeTime))
    .forEach((order) => {
      runningBalance += order.profit;
      if (runningBalance > peak) peak = runningBalance;
      const drawdown = peak - runningBalance;
      if (drawdown > maxDrawdown) maxDrawdown = drawdown;
    });

  const drawdownLimit = dataAccount.capital * dataAccount.maximumdrawdown;
  const drawdownUsage = maxDrawdown / drawdownLimit;
  const drawdownHealth =
    drawdownUsage < 0.3
      ? "healthy"
      : drawdownUsage < 0.6
        ? "caution"
        : "warning";

  const overallHealth =
    dailyLossHealth === "warning" || drawdownHealth === "warning"
      ? "warning"
      : dailyLossHealth === "caution" || drawdownHealth === "caution"
        ? "caution"
        : "healthy";

  // 8. REGLAS DE CONSISTENCIA (Solo para phase 3)
  let consistencyRules = {
    lotSizeConsistency: {
      compliant: true,
      status: "healthy",
      symbolsEvaluated: 0,
      hasViolations: false,
    },
    profitDistribution: {
      compliant: true,
      status: "healthy",
      top3Percentage: 0,
      bestDayPercentage: 0,
      hasViolations: false,
    },
    drawdownProfitRatio: {
      compliant: true,
      status: "healthy",
      ratio: 0,
      hasViolations: false,
    },
    temporalConsistency: {
      compliant: true,
      status: "healthy",
      positiveDays: 0,
      totalDays: 0,
      requiredPositiveDays: 0,
      hasViolations: false,
    },
    riskManagement: {
      compliant: true,
      status: "healthy",
      ratio: 0,
      maxRisk: 0,
      avgRisk: 0,
      losingTradesCount: 0,
      hasViolations: false,
    },
  };

  // Solo calcular reglas de consistencia para cuentas fondeadas (phase 3)
  if (dataAccount.phase === 3) {
    // Reutilizar currentCycleOrders (ya filtrado por ciclo arriba)
    // Filtrar adicionalmente solo órdenes BUY/SELL para las reglas de consistencia
    const currentPeriodOrders = currentCycleOrders.filter(
      (order) => order.dealType === "BUY" || order.dealType === "SELL",
    );

    // REGLA 1: CONSISTENCIA POR TAMAÑO DE POSICIÓN
    // El lotaje máximo por símbolo no puede exceder 3x el lotaje promedio
    const lotSizeBySymbol = currentPeriodOrders.reduce((acc, order) => {
      const symbol = order.symbol;
      if (!acc[symbol]) {
        acc[symbol] = [];
      }
      acc[symbol].push(order.lots || order.volume || 0);
      return acc;
    }, {});

    let hasLotSizeViolation = false;
    let maxRatioFound = 0;
    let symbolsEvaluatedCount = 0;

    Object.entries(lotSizeBySymbol).forEach(([symbol, lots]) => {
      // Contar TODOS los símbolos únicos
      symbolsEvaluatedCount++;

      // Solo evaluar ratio para símbolos con 3 o más operaciones
      if (lots.length >= 3) {
        const sum = lots.reduce((a, b) => a + b, 0);
        const avgLot = sum / lots.length;
        const maxLot = Math.max(...lots);
        const ratio = maxLot / avgLot;

        if (ratio > maxRatioFound) {
          maxRatioFound = ratio;
        }

        // Violación si ratio > 3.0x
        if (ratio > 3.0) {
          hasLotSizeViolation = true;
        }
      }
    });

    // Determinar estado basado en el ratio máximo encontrado
    let lotSizeStatus = "healthy";
    if (hasLotSizeViolation) {
      lotSizeStatus = "violation";
    } else if (maxRatioFound >= 2.5) {
      lotSizeStatus = "warning";
    }

    consistencyRules.lotSizeConsistency = {
      compliant: !hasLotSizeViolation,
      status: lotSizeStatus,
      symbolsEvaluated: symbolsEvaluatedCount,
      hasViolations: hasLotSizeViolation,
    };

    // REGLA 2: CONSISTENCIA EN DISTRIBUCIÓN DE GANANCIAS
    // El top 3 días no puede superar el 50% del total de ganancias
    // El mejor día no puede superar el 35% del total de ganancias

    // Calcular ganancias por día (solo período actual)
    const profitByDay = currentPeriodOrders.reduce((acc, order) => {
      const profit = parseFloat(order.profit) || 0;

      // CRÍTICO: Extraer fecha directamente del string SIN crear Date
      // para evitar problemas de zona horaria
      // closeTime viene como "2026-01-15T23:30:00" o "2026-01-15T23:30:00Z"
      const dayKey = order.closeTime.split("T")[0]; // YYYY-MM-DD

      if (!acc[dayKey]) {
        acc[dayKey] = 0;
      }
      acc[dayKey] += profit;

      return acc;
    }, {});

    // Filtrar solo días con ganancia positiva y ordenar descendente
    const profitableDays = Object.entries(profitByDay)
      .filter(([_, profit]) => profit > 0)
      ?.map(([day, profit]) => ({ day, profit }))
      .sort((a, b) => b.profit - a.profit);

    // IMPORTANTE: Calcular profit TOTAL del ciclo (incluyendo días negativos)
    // NO solo días positivos
    const totalProfitCycle = currentPeriodOrders.reduce((sum, order) => {
      return sum + (parseFloat(order.profit) || 0);
    }, 0);

    let top3Percentage = 0;
    let bestDayPercentage = 0;
    let hasProfitDistributionViolation = false;

    // Solo evaluar si hay profit total positivo y días rentables
    if (totalProfitCycle > 0 && profitableDays.length > 0) {
      // Mejor día
      const bestDayProfit = profitableDays[0].profit;
      bestDayPercentage = (bestDayProfit / totalProfitCycle) * 100;

      // Top 3 días
      const top3Days = profitableDays.slice(0, 3);
      const top3Profit = top3Days.reduce((sum, day) => sum + day.profit, 0);
      top3Percentage = (top3Profit / totalProfitCycle) * 100;

      // Verificar violaciones
      if (top3Percentage > 50) {
        hasProfitDistributionViolation = true;
      }

      if (bestDayPercentage > 35) {
        hasProfitDistributionViolation = true;
      }
    }

    // Determinar estado
    let profitDistStatus = "healthy";
    if (hasProfitDistributionViolation) {
      profitDistStatus = "violation";
    } else if (top3Percentage > 45 || bestDayPercentage > 30) {
      // Warning si está cerca de los límites
      profitDistStatus = "warning";
    }

    consistencyRules.profitDistribution = {
      compliant: !hasProfitDistributionViolation,
      status: profitDistStatus,
      top3Percentage: Math.round(top3Percentage * 10) / 10, // Redondear a 1 decimal
      bestDayPercentage: Math.round(bestDayPercentage * 10) / 10,
      hasViolations: hasProfitDistributionViolation,
    };

    // REGLA 3: RELACIÓN DRAWDOWN/PROFIT (SIMPLIFICADO)
    // El drawdown máximo no puede superar el 50% del profit total
    // Fórmula: (Drawdown Máximo / Profit Total) * 100 ≤ 50%

    // Filtrar solo órdenes BUY/SELL que tengan drawdownTracking
    const tradingOrdersWithTracking = currentPeriodOrders.filter(
      (order) =>
        (order.dealType === "BUY" || order.dealType === "SELL") &&
        order.drawdownTracking &&
        order.drawdownTracking?.maxNegative &&
        typeof order?.drawdownTracking?.maxNegative?.value === "number",
    );

    let maxDrawdownFound = 0;
    let hasDrawdownRatioViolation = false;
    let drawdownProfitRatioValue = 0;

    // Solo calcular si hay órdenes con tracking
    if (tradingOrdersWithTracking.length > 0) {
      // 1. Encontrar el MAYOR drawdown negativo de todas las órdenes
      tradingOrdersWithTracking.forEach((order) => {
        const maxNegativeValue = Math.abs(
          parseFloat(order?.drawdownTracking?.maxNegative?.value) || 0,
        );

        if (maxNegativeValue > maxDrawdownFound) {
          maxDrawdownFound = maxNegativeValue;
        }
      });

      // 2. Calcular profit TOTAL del ciclo (suma de TODAS las órdenes)
      const totalProfitCycle = currentPeriodOrders.reduce((sum, order) => {
        return sum + (parseFloat(order.profit) || 0);
      }, 0);

      // 3. Calcular ratio solo si hay profit positivo
      if (totalProfitCycle > 0) {
        drawdownProfitRatioValue = (maxDrawdownFound / totalProfitCycle) * 100;

        // Violación si ratio > 50%
        if (drawdownProfitRatioValue > 50) {
          hasDrawdownRatioViolation = true;
        }
      } else {
        drawdownProfitRatioValue = 0;
      }
    }

    // Determinar estado
    let drawdownRatioStatus = "healthy";
    if (hasDrawdownRatioViolation) {
      drawdownRatioStatus = "violation";
    } else if (drawdownProfitRatioValue > 40) {
      // Warning si está cerca del límite
      drawdownRatioStatus = "warning";
    }

    consistencyRules.drawdownProfitRatio = {
      compliant: !hasDrawdownRatioViolation,
      status: drawdownRatioStatus,
      ratio: Math.round(drawdownProfitRatioValue * 10) / 10, // Redondear a 1 decimal
      hasViolations: hasDrawdownRatioViolation,
    };

    // REGLA 4: CONSISTENCIA TEMPORAL
    // Verifica que el trader tenga capacidad de generar días positivos de forma regular
    // Requisito: Días Positivos ≥ MAX(5 días, 40% de días operados)

    // Calcular profit por día (solo período actual)
    const profitByDayTemporal = currentPeriodOrders.reduce((acc, order) => {
      const profit = parseFloat(order.profit) || 0;

      // CRÍTICO: Extraer fecha directamente del string SIN crear Date
      // Evita problemas de conversión de timezone (UTC-5 vs UTC-0)
      const dayKey = order.closeTime.split("T")[0]; // YYYY-MM-DD

      if (!acc[dayKey]) {
        acc[dayKey] = 0;
      }
      acc[dayKey] += profit;

      return acc;
    }, {});

    // Contar días operados y días positivos
    const totalDaysOperated = Object.keys(profitByDayTemporal).length;
    const positiveDaysCount = Object.values(profitByDayTemporal).filter(
      (profit) => profit > 0,
    ).length;

    // Calcular requisito dinámico
    const absoluteRequirement = 5; // Mínimo absoluto
    const relativeRequirement = Math.ceil(totalDaysOperated * 0.4); // 40% redondeado hacia arriba
    const requiredPositiveDays = Math.max(
      absoluteRequirement,
      relativeRequirement,
    );

    // Determinar si cumple
    const hasTemporalViolation = positiveDaysCount < requiredPositiveDays;

    // Determinar estado
    let temporalStatus = "healthy";
    if (hasTemporalViolation) {
      temporalStatus = "violation";
    } else if (positiveDaysCount === requiredPositiveDays) {
      // Warning si está exactamente en el límite
      temporalStatus = "warning";
    }

    consistencyRules.temporalConsistency = {
      compliant: !hasTemporalViolation,
      status: temporalStatus,
      positiveDays: positiveDaysCount,
      totalDays: totalDaysOperated,
      requiredPositiveDays: requiredPositiveDays,
      hasViolations: hasTemporalViolation,
    };

    // REGLA 5: GESTIÓN DE RIESGO
    // El drawdown más negativo no puede superar 3x el promedio de pérdidas
    // Fórmula: (Drawdown Máximo / Promedio de Pérdidas) ≤ 3.0

    // Filtrar solo órdenes BUY/SELL con profit negativo
    const losingTrades = currentPeriodOrders.filter((order) => {
      const isBuyOrSell = order.dealType === "BUY" || order.dealType === "SELL";
      const profit =
        parseFloat(order?.drawdownTracking?.maxNegative?.value) || 0;
      return isBuyOrSell && profit < 0;
    });

    let maxDrawdownNegative = 0;
    let avgRiskValue = 0;
    let riskRatioValue = 0;
    let hasRiskViolation = false;

    if (losingTrades.length > 0) {
      // 1. Sumar todas las pérdidas (profit negativo en valor absoluto)
      const totalLosses = losingTrades.reduce((sum, order) => {
        const loss = Math.abs(
          parseFloat(order?.drawdownTracking?.maxNegative?.value) || 0,
        );
        return sum + loss;
      }, 0);

      // 2. Calcular promedio de pérdidas
      avgRiskValue = totalLosses / losingTrades.length;

      // 3. Encontrar el drawdown más negativo de TODAS las órdenes (no solo perdedoras)
      currentPeriodOrders.forEach((order) => {
        if (
          order?.drawdownTracking &&
          order?.drawdownTracking?.maxNegative &&
          typeof order?.drawdownTracking?.maxNegative?.value === "number"
        ) {
          const maxNegativeValue = Math.abs(
            parseFloat(order?.drawdownTracking?.maxNegative?.value) || 0,
          );

          if (maxNegativeValue > maxDrawdownNegative) {
            maxDrawdownNegative = maxNegativeValue;
          }
        }
      });

      // 4. Calcular ratio
      if (avgRiskValue > 0) {
        riskRatioValue = maxDrawdownNegative / avgRiskValue;

        // Verificar violación (ratio > 3.0x)
        if (riskRatioValue > 3.0) {
          hasRiskViolation = true;
        }
      }
    }

    // Determinar estado
    let riskStatus = "healthy";
    if (hasRiskViolation) {
      riskStatus = "violation";
    } else if (riskRatioValue > 2.5) {
      // Warning si está cerca del límite
      riskStatus = "warning";
    }

    consistencyRules.riskManagement = {
      compliant: !hasRiskViolation,
      status: riskStatus,
      ratio: Math.round(riskRatioValue * 100) / 100, // Redondear a 2 decimales
      maxRisk: Math.round(maxDrawdownNegative * 100) / 100,
      avgRisk: Math.round(avgRiskValue * 100) / 100,
      losingTradesCount: losingTrades.length,
      hasViolations: hasRiskViolation,
    };
  }

  return {
    objectiveProgress: {
      currentProfit,
      targetProfit,
      percentage: Math.min(Math.max(objectivePercentage, 0), 200), // Cap entre 0-200%
      isPositive: currentProfit >= 0,
      accomplished: objectiveAccomplished,
    },
    maxSimultaneousOrders: {
      compliant: maxOrdersCompliant,
      maxAllowed: dataAccount.maxorders || 0,
      currentMax: maxSimultaneous,
    },
    minimumOrderDuration: {
      compliant: minimumDurationCompliant,
      minimumMinutes: 2,
      ordersChecked: currentCycleOrders.length,
      violationCount,
    },
    tradingDaysProgress: {
      currentDays: uniqueDays,
      completedCycleDays,
      requiredDays,
      percentage: Math.min(daysPercentage, 100),
      compliant: daysCompliant,
    },
    symbolDiversification: diversificationData,
    tradingPatterns: {
      timeDistribution: timeDistributionPercentages,
    },
    riskIndicators: {
      dailyLossHealth,
      drawdownHealth,
      overallHealth,
    },
    consistencyRules,
  };
};
