// Asset: retail_atm_machine | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Standing Retail ATM Kiosk with recessed CRT/LCD display bay, tactile PIN deck,
// sliding cash dispenser tray (prismatic_slide), and outward-swinging rear vault service door.

export const meta = {
  id: 'retail_atm_machine',
  name: 'Retail ATM Machine',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'interactive_kiosk',
    'openable_vault',
    'cash_dispenser',
    'customizable_colorway'
  ],
  sceneTags: ['atm', 'kiosk', 'bank', 'retail', 'fintech', 'machine', 'terminal', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the ATM kiosk for stacking security cameras, signage, or small props',
    interior_socket: 'Inside the sliding cash dispenser tray for banknote stacks or pickup items',
    slot_1: 'Front keypad counter shelf for cards, wallets, or mobile phones'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'civic_blue',
      options: ['civic_blue', 'emerald_vault', 'crimson_express']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kioskHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.62,
      min: 1.44,
      max: 1.84,
      step: 0.04
    },
    hasTopSignage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Civic Blue ATM',
      values: {
        colorway: 'civic_blue',
        accentColor: '',
        kioskHeight: 1.62,
        hasTopSignage: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Lobby Terminal',
      values: {
        colorway: 'emerald_vault',
        accentColor: '',
        kioskHeight: 1.44,
        hasTopSignage: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.90
      }
    },
    grand_max: {
      label: 'Grand Service Kiosk',
      values: {
        colorway: 'crimson_express',
        accentColor: '',
        kioskHeight: 1.84,
        hasTopSignage: true,
        openAmount: 0.85,
        nightMode: false,
        scale: 1.10
      }
    },
    night_or_state: {
      label: '24H Night Glow ATM',
      values: {
        colorway: 'civic_blue',
        accentColor: '#00E5FF',
        kioskHeight: 1.66,
        hasTopSignage: true,
        openAmount: 0.5,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Minimalist Express ATM',
      values: {
        colorway: 'emerald_vault',
        accentColor: '#3FB950',
        kioskHeight: 1.56,
        hasTopSignage: false,
        openAmount: 0.3,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'retail_checkout_counter',
    'shopping_basket_stack',
    'security_bollard_post',
    'digital_menu_kiosk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['civic_blue', 'emerald_vault', 'crimson_express'], 'civic_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kioskHeight = clamp(options.kioskHeight, 1.44, 1.84, 1.62);
  const hasTopSignage = options.hasTopSignage !== undefined ? Boolean(options.hasTopSignage) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, kioskHeight, hasTopSignage, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    civic_blue: {
      body: '#2C5AA0',
      shell: '#E8EEF5',
      trim: '#2B323D',
      steel: '#B8C4D0',
      glow: '#00E5FF',
      card: '#FF9E2C',
      bill: '#4EA864'
    },
    emerald_vault: {
      body: '#246B54',
      shell: '#EDF2EE',
      trim: '#262E2C',
      steel: '#BCC7C4',
      glow: '#3FB950',
      card: '#D4A24C',
      bill: '#5CB874'
    },
    crimson_express: {
      body: '#A93242',
      shell: '#F4EFEA',
      trim: '#2C282C',
      steel: '#C2C8D0',
      glow: '#FF9E2C',
      card: '#2F6FD6',
      bill: '#4EA864'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.civic_blue;
  const glowHex = resolveHex(accentColor, pal.glow);

  const totalH = kioskHeight * S;
  const plinthH = 0.075 * S;
  const baseW = 0.68 * S;
  const baseD = 0.66 * S;
  const lowerH = totalH * 0.48;
  const deckY = plinthH + lowerH;
  const upperH = totalH - deckY;
  const upperD = 0.54 * S;
  const upperZ = -0.055 * S;
  const deckProtrudeZ = baseD * 0.5 + 0.095 * S;
  const cashBayW = 0.30 * S;
  const cashBayH = 0.125 * S;
  const cashBayY = deckY - 0.145 * S;
  const cashStroke = 0.15 * S;
  const rearDoorW = baseW * 0.72;
  const rearDoorH = lowerH * 0.78;
  const rearDoorCenterY = plinthH + lowerH * 0.48;
  const topperH = 0.21 * S;
  const smooth = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, totalH, plinthH, baseW, baseD, lowerH, deckY, upperH, upperD, upperZ,
    deckProtrudeZ, cashBayW, cashBayH, cashBayY, cashStroke,
    rearDoorW, rearDoorH, rearDoorCenterY, topperH, smooth, hasTopSignage
  });

  const matBody = makeMat('mat_atm_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.14, microKind: 'panel_lines'
  });
  const matShell = makeMat('mat_atm_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.46, metalness: 0.06
  });
  const matTrim = makeMat('mat_atm_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_atm_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_atm_dark_metal', 'metal_hardware', {
    color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGlass = makeMat('mat_atm_glass', 'glass_clear', {
    color: '#A8DCFA', roughness: 0.09, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matPaper = makeMat('mat_atm_paper', 'cloth_accent', {
    color: '#F7F4EC', roughness: 0.86, metalness: 0.0
  });
  const matBill = makeMat('mat_atm_bill', 'cloth_accent', {
    color: pal.bill, roughness: 0.84, metalness: 0.0
  });
  const matCard = makeMat('mat_atm_card', 'secondary_trim', {
    color: pal.card, roughness: 0.36, metalness: 0.22
  });
  const matBtnRed = makeMat('mat_atm_btn_red', 'secondary_trim', {
    color: '#D64545', roughness: 0.48, metalness: 0.04
  });
  const matBtnAmber = makeMat('mat_atm_btn_amber', 'secondary_trim', {
    color: '#E5A93B', roughness: 0.48, metalness: 0.04
  });
  const matBtnGreen = makeMat('mat_atm_btn_green', 'secondary_trim', {
    color: '#3B9E5A', roughness: 0.48, metalness: 0.04
  });
  const matGlow = makeMat('mat_atm_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_atm_screen_ui', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#0C254A');
    grad.addColorStop(1, '#16467A');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#071730';
    ctx2d.fillRect(0, 0, w, 66);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(0, 62, w, 4);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('METRO BANK · ATM', 22, 42, w - 140);

    ctx2d.fillStyle = '#7CEEFF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('24H ONLINE', w - 20, 40, 120);

    ctx2d.fillStyle = '#E6F4FF';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SELECT TRANSACTION', w * 0.5, 108, w - 48);

    const leftLabels = ['WITHDRAW', 'FAST CASH', 'BALANCE', 'RECEIPT'];
    const rightLabels = ['DEPOSIT', 'TRANSFER', 'PIN CHANGE', 'EXIT'];
    ctx2d.font = 'bold 18px sans-serif';
    for (let i = 0; i < 4; i++) {
      const by = 132 + i * 56;
      ctx2d.fillStyle = '#1D5E9E';
      ctx2d.fillRect(18, by, 198, 42);
      ctx2d.strokeStyle = '#6BD8FF';
      ctx2d.lineWidth = 2;
      ctx2d.strokeRect(18, by, 198, 42);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.textAlign = 'left';
      ctx2d.fillText(leftLabels[i], 30, by + 27, 174);

      ctx2d.fillStyle = i === 3 ? '#8E2B38' : '#1D5E9E';
      ctx2d.fillRect(w - 216, by, 198, 42);
      ctx2d.strokeStyle = i === 3 ? '#FF8A80' : '#6BD8FF';
      ctx2d.strokeRect(w - 216, by, 198, 42);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.textAlign = 'right';
      ctx2d.fillText(rightLabels[i], w - 30, by + 27, 174);
    }
  }, {
    width: 512, height: 384, roughness: 0.16, metalness: 0.05, transparent: false,
    dayEmissive: '#3C88C8', dayEmissiveIntensity: 0.35,
    nightEmissive: '#6EC8FF', nightEmissiveIntensity: 1.25
  });

  const matSignDecal = makeCanvasDecal('mat_atm_top_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D264B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 76px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ATM', w * 0.36, h * 0.68, w * 0.56);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('24H CASH', w * 0.76, h * 0.62, w * 0.36);
  }, {
    width: 512, height: 144, roughness: 0.22, metalness: 0.06, transparent: false,
    dayEmissive: '#3878B8', dayEmissiveIntensity: 0.28,
    nightEmissive: '#58C8FF', nightEmissiveIntensity: 1.30
  });

  const matNfcDecal = makeCanvasDecal('mat_atm_nfc_icon', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1F2630';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6BD8FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    for (let i = 1; i <= 3; i++) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.42, h * 0.5, i * 16, -0.7, 0.7);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TAP', w * 0.5, h - 18, w - 24);
  }, { width: 128, height: 128, roughness: 0.28, metalness: 0.10, transparent: false });

  const matVaultWarn = makeCanvasDecal('mat_atm_vault_warn', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A303A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A93B';
    ctx2d.fillRect(8, 8, w - 16, 36);
    ctx2d.fillStyle = '#1B2028';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('AUTHORIZED SERVICE', w * 0.5, 32, w - 28);
    ctx2d.fillStyle = '#DCE4EE';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('DUAL-LOCK VAULT', w * 0.5, 76, w - 28);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.12, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.civic_blue;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_atm_body) matByName.mat_atm_body.color.set(p.body);
    if (matByName.mat_atm_shell) matByName.mat_atm_shell.color.set(p.shell);
    if (matByName.mat_atm_trim) matByName.mat_atm_trim.color.set(p.trim);
    if (matByName.mat_atm_steel) matByName.mat_atm_steel.color.set(p.steel);
    if (matByName.mat_atm_card) matByName.mat_atm_card.color.set(p.card);
    if (matByName.mat_atm_bill) matByName.mat_atm_bill.color.set(p.bill);
    if (matByName.mat_atm_glow) {
      matByName.mat_atm_glow.color.set(g);
      setDayEmissive(matByName.mat_atm_glow, g, 0.28);
      setNightEmissive(matByName.mat_atm_glow, g, 1.45);
    }
    if (matByName.mat_atm_screen_ui) {
      setDayEmissive(matByName.mat_atm_screen_ui, '#3C88C8', 0.35);
      setNightEmissive(matByName.mat_atm_screen_ui, g, 1.25);
    }
    if (matByName.mat_atm_top_sign) {
      setDayEmissive(matByName.mat_atm_top_sign, '#3878B8', 0.28);
      setNightEmissive(matByName.mat_atm_top_sign, g, 1.30);
    }
  });

  // --- 1. Grounded Plinth & Leveling Feet ---
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.94, L.plinthH, L.baseD * 0.92, 0.016 * S, 2, L.smooth));
  const plinthMesh = markNamedPart(makeMesh('atm_plinth_base', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.032 * S, 0.016 * S], [0, 0.016 * S]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`atm_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDarkMetal);
      foot.position.set(sx * (L.baseW * 0.42), 0, sz * (L.baseD * 0.40));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // --- 2. Lower Armored Vault Body & Recessed Rear Service Bay ---
  const lowerBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.lowerH, L.baseD, 0.024 * S, 2, L.smooth));
  const lowerBody = markNamedPart(makeMesh('atm_lower_vault', lowerBodyGeo, matBody));
  lowerBody.position.set(0, L.plinthH + L.lowerH * 0.5, 0);
  animGroup.add(lowerBody);
  lowerBodyGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.lowerH * 0.88, 0.044 * S, 0.010 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`atm_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matTrim);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.008 * S), L.plinthH + L.lowerH * 0.5, sz * (L.baseD * 0.5 - 0.008 * S));
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  // Front decorative vault fascia panel & lower kick strip
  const frontSafeFascia = makeMesh(
    'atm_front_safe_fascia',
    makeRecessedPanel(L.baseW * 0.82, L.lowerH * 0.48, 0.036 * S, 0.032 * S, 0.020 * S, 0.008 * S, { upAxis: '+z' }),
    matShell
  );
  frontSafeFascia.position.set(0, L.plinthH + L.lowerH * 0.30, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(frontSafeFascia);

  const frontStatusStrip = makeMesh(
    'atm_front_accent_strip',
    makeRoundedBox(L.baseW * 0.72, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.5),
    matGlow,
    false
  );
  frontStatusStrip.position.set(0, L.plinthH + L.lowerH * 0.57, L.baseD * 0.5 + 0.010 * S);
  animGroup.add(frontStatusStrip);

  // --- 3. Front Cash Dispenser Bay + Prismatic Sliding Cash Tray ---
  const cashBezel = markNamedPart(makeMesh(
    'atm_cash_bay_bezel',
    makeRecessedPanel(L.cashBayW + 0.06 * S, L.cashBayH + 0.045 * S, 0.11 * S, 0.028 * S, 0.088 * S, 0.010 * S, { upAxis: '+z' }),
    matTrim
  ));
  cashBezel.position.set(0, L.cashBayY, L.baseD * 0.5 - 0.010 * S);
  animGroup.add(cashBezel);

  const cashLed = makeMesh(
    'atm_cash_bay_led',
    makeRoundedBox(L.cashBayW * 0.86, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5),
    matGlow,
    false
  );
  cashLed.position.set(0, L.cashBayY + L.cashBayH * 0.5 + 0.014 * S, L.baseD * 0.5 + 0.042 * S);
  animGroup.add(cashLed);

  const drawerCashPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [0, L.cashBayY - 0.012 * S, L.baseD * 0.5 + 0.012 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.cashStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerCashOffset = makeOffsetGroup(drawerCashPivot, 'drawer_cash_offset', { pos: [0, 0, openAmount * L.cashStroke] });

  const cashTray = markNamedPart(makeMesh(
    'atm_cash_tray',
    makeRecessedPanel(L.cashBayW * 0.90, 0.042 * S, 0.18 * S, 0.016 * S, 0.028 * S, 0.005 * S, { upAxis: '+y' }),
    matSteel
  ));
  cashTray.position.set(0, 0, -0.055 * S);
  const cashLip = makeMesh(
    'atm_cash_tray_lip',
    bakeConvexEdgeHighlight(makeRoundedBox(L.cashBayW * 0.94, 0.046 * S, 0.020 * S, 0.006 * S, 1, 2.6)),
    matDarkMetal
  );
  cashLip.position.set(0, 0.002 * S, 0.036 * S);
  drawerCashOffset.add(cashTray, cashLip);

  // Crisp banknote stack nestled inside the sliding cash tray
  for (let bi = 0; bi < 3; bi++) {
    const bill = makeMesh(
      `atm_banknote_${bi + 1}`,
      makeRoundedBox(0.155 * S, 0.006 * S, 0.075 * S, 0.002 * S, 1, 2.4),
      matBill
    );
    bill.position.set((bi - 1) * 0.006 * S, 0.006 * S + bi * 0.007 * S, -0.010 * S);
    bill.rotation.y = (bi - 1) * 0.04;
    drawerCashOffset.add(bill);
  }
  const billBand = makeMesh(
    'atm_banknote_band',
    makeRoundedBox(0.032 * S, 0.026 * S, 0.079 * S, 0.003 * S, 1, 2.4),
    matPaper
  );
  billBand.position.set(0, 0.013 * S, -0.010 * S);
  drawerCashOffset.add(billBand);

  // --- 4. Rear -Z Vault Service Alcove & Outward-Swinging Service Door ---
  const rearAlcove = markNamedPart(makeMesh(
    'atm_rear_vault_alcove',
    makeRecessedPanel(L.rearDoorW + 0.04 * S, L.rearDoorH + 0.04 * S, 0.12 * S, 0.024 * S, 0.095 * S, 0.008 * S, { upAxis: '-z' }),
    matDarkMetal
  ));
  rearAlcove.position.set(0, L.rearDoorCenterY, -L.baseD * 0.5 + 0.035 * S);
  animGroup.add(rearAlcove);

  // Interior cash cassettes visible when the rear service door swings open
  for (let ci = 0; ci < 2; ci++) {
    const cassette = makeMesh(
      `atm_vault_cassette_${ci + 1}`,
      bakeConvexEdgeHighlight(makeRoundedBox(L.rearDoorW * 0.72, L.rearDoorH * 0.28, 0.075 * S, 0.008 * S, 1, 2.5)),
      ci === 0 ? matSteel : matBody
    );
    cassette.position.set(0, L.rearDoorCenterY + (ci === 0 ? 0.11 * S : -0.11 * S), -L.baseD * 0.5 + 0.050 * S);
    animGroup.add(cassette);
  }

  // Rear door hinged at -X on the -Z face; +Y rotation swings free edge (+X) cleanly outward toward -Z
  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [
    -L.rearDoorW * 0.5,
    L.rearDoorCenterY,
    -L.baseD * 0.5 - 0.018 * S
  ], {
    role: 'service_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 105] },
    defaultOpenRatio: openAmount
  }));
  const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, openAmount * 1.48, 0] });

  const rearDoorPanel = markNamedPart(makeMesh(
    'atm_rear_service_door',
    bakeConvexEdgeHighlight(makeRoundedBox(L.rearDoorW, L.rearDoorH, 0.028 * S, 0.010 * S, 2, L.smooth)),
    matShell
  ));
  rearDoorPanel.position.set(L.rearDoorW * 0.5, 0, -0.008 * S);
  doorROffset.add(rearDoorPanel);

  const rearHandle = makeMesh(
    'atm_rear_door_handle',
    bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.13 * S, 0.032 * S, 0.008 * S, 1, 2.6)),
    matSteel
  );
  rearHandle.position.set(L.rearDoorW - 0.055 * S, 0, -0.030 * S);
  const rearLockCyl = makeMesh(
    'atm_rear_lock_cylinder',
    makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.020 * S], [0, 0.020 * S]], 10),
    matDarkMetal
  );
  rearLockCyl.rotation.x = -Math.PI * 0.5;
  rearLockCyl.position.set(L.rearDoorW - 0.055 * S, 0.11 * S, -0.020 * S);
  doorROffset.add(rearHandle, rearLockCyl);

  mountSurfaceDecal('atm_rear_warning_decal', rearDoorPanel, matVaultWarn, [0.24 * S, 0.09 * S], {
    face: '-z',
    offsetUV: [0, 0.13 * S],
    surfaceOffset: 0.0045 * S,
    parent: doorROffset
  });

  // --- 5. Ergonomic Angled Keypad Shelf & Tactile PIN Console ---
  const deckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-L.baseD * 0.48, 0],
    [L.deckProtrudeZ, 0],
    [L.deckProtrudeZ, 0.055 * S],
    [L.baseD * 0.5 - 0.04 * S, 0.125 * S],
    [-L.baseD * 0.48, 0.125 * S]
  ], L.baseW + 0.024 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }));
  const deckMesh = markNamedPart(makeMesh('atm_keypad_deck', deckGeo, matTrim));
  deckMesh.position.set(0, L.deckY - 0.010 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const keypadBase = markNamedPart(makeMesh(
    'atm_keypad_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.020 * S, 0.19 * S, 0.008 * S, 2, 2.5)),
    matSteel
  ));
  keypadBase.position.set(-0.04 * S, L.deckY + 0.088 * S, L.baseD * 0.5 - 0.015 * S);
  keypadBase.rotation.x = 0.24;
  animGroup.add(keypadBase);

  // Tactile PIN keys (3x4 numeric pad + 3 color-coded function keys)
  const keyGeo = makeRoundedBox(0.030 * S, 0.014 * S, 0.028 * S, 0.004 * S, 1, 2.4);
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 3; c++) {
      const kMesh = makeMesh(`atm_key_${r}_${c}`, keyGeo, matDarkMetal);
      kMesh.position.set(
        -0.082 * S + c * 0.038 * S,
        0.014 * S,
        -0.055 * S + r * 0.036 * S
      );
      keypadBase.add(kMesh);
    }
  }
  const fnKeyGeo = makeRoundedBox(0.042 * S, 0.014 * S, 0.028 * S, 0.004 * S, 1, 2.4);
  const fnMats = [matBtnRed, matBtnAmber, matBtnGreen];
  for (let fi = 0; fi < 3; fi++) {
    const fk = makeMesh(`atm_fn_key_${fi + 1}`, fnKeyGeo, fnMats[fi]);
    fk.position.set(0.056 * S, 0.014 * S, -0.048 * S + fi * 0.042 * S);
    keypadBase.add(fk);
  }
  keyGeo.dispose();
  fnKeyGeo.dispose();

  // Privacy PIN shield hood arching over keypad
  const pinHoodL = makeMesh('atm_pin_hood_l', makeRoundedBox(0.014 * S, 0.075 * S, 0.17 * S, 0.005 * S, 1, 2.5), matTrim);
  pinHoodL.position.set(0.115 * S, 0.040 * S, -0.01 * S);
  const pinHoodR = makeMesh('atm_pin_hood_r', makeRoundedBox(0.014 * S, 0.075 * S, 0.17 * S, 0.005 * S, 1, 2.5), matTrim);
  pinHoodR.position.set(-0.115 * S, 0.040 * S, -0.01 * S);
  keypadBase.add(pinHoodL, pinHoodR);

  // NFC Contactless Tap Pad on right side of deck
  const nfcPad = markNamedPart(makeMesh(
    'atm_nfc_pad',
    bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.018 * S, 0.115 * S, 0.006 * S, 1, 2.5)),
    matDarkMetal
  ));
  nfcPad.position.set(0.195 * S, L.deckY + 0.088 * S, L.baseD * 0.5 - 0.015 * S);
  nfcPad.rotation.x = 0.24;
  animGroup.add(nfcPad);
  mountSurfaceDecal('atm_nfc_decal', nfcPad, matNfcDecal, [0.095 * S, 0.095 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: nfcPad
  });

  // --- 6. Upper Display Head, Recessed Monitor Bay & Hardware Strip ---
  const upperBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.upperH, L.upperD, 0.026 * S, 2, L.smooth));
  const upperBody = markNamedPart(makeMesh('atm_upper_head', upperBodyGeo, matBody));
  upperBody.position.set(0, L.deckY + L.upperH * 0.5 + 0.04 * S, L.upperZ);
  animGroup.add(upperBody);
  upperBodyGeo.dispose();

  const upperFrontZ = L.upperZ + L.upperD * 0.5;
  const screenCenterY = L.deckY + L.upperH * 0.56 + 0.04 * S;
  const screenW = 0.34 * S;
  const screenH = 0.26 * S;
  const screenX = -0.085 * S;

  const monitorBay = markNamedPart(makeMesh(
    'atm_monitor_bay',
    makeRecessedPanel(screenW + 0.085 * S, screenH + 0.075 * S, 0.075 * S, 0.036 * S, 0.048 * S, 0.012 * S, { upAxis: '+z' }),
    matTrim
  ));
  monitorBay.position.set(screenX, screenCenterY, upperFrontZ - 0.005 * S);
  animGroup.add(monitorBay);

  const screenBackPlate = markNamedPart(makeMesh(
    'atm_screen_backing',
    makeRoundedBox(screenW, screenH, 0.016 * S, 0.004 * S, 1, 2.5),
    matDarkMetal
  ));
  screenBackPlate.position.set(screenX, screenCenterY, upperFrontZ - 0.006 * S);
  animGroup.add(screenBackPlate);

  mountSurfaceDecal('atm_screen_display', screenBackPlate, matScreenDecal, [screenW * 0.96, screenH * 0.96], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const screenGlass = makeMesh(
    'atm_screen_glass',
    makeRoundedBox(screenW + 0.008 * S, screenH + 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.5),
    matGlass,
    false
  );
  screenGlass.position.set(screenX, screenCenterY, upperFrontZ + 0.014 * S);
  animGroup.add(screenGlass);

  // Side soft-keys flanking the display bezel
  const softKeyGeo = makeRoundedBox(0.022 * S, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (let si = 0; si < 4; si++) {
      const sk = makeMesh(`atm_softkey_${sx > 0 ? 'l' : 'r'}_${si + 1}`, softKeyGeo, matSteel);
      sk.position.set(
        screenX + sx * (screenW * 0.5 + 0.022 * S),
        screenCenterY + (1.5 - si) * 0.046 * S,
        upperFrontZ + 0.032 * S
      );
      animGroup.add(sk);
    }
  }
  softKeyGeo.dispose();

  // Right-side EMV Card Reader & Receipt Printer Module
  const slotColX = 0.215 * S;
  const cardModule = markNamedPart(makeMesh(
    'atm_card_reader_housing',
    bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.11 * S, 0.045 * S, 0.010 * S, 2, 2.5)),
    matShell
  ));
  cardModule.position.set(slotColX, screenCenterY - 0.055 * S, upperFrontZ + 0.014 * S);
  animGroup.add(cardModule);

  const cardSlotCollar = makeMesh(
    'atm_card_slot_collar',
    makeRoundedBox(0.095 * S, 0.028 * S, 0.024 * S, 0.006 * S, 1, 2.5),
    matGlow,
    false
  );
  cardSlotCollar.position.set(slotColX, screenCenterY - 0.055 * S, upperFrontZ + 0.036 * S);
  animGroup.add(cardSlotCollar);

  const bankCard = markNamedPart(makeMesh(
    'atm_inserted_card',
    makeRoundedBox(0.068 * S, 0.006 * S, 0.064 * S, 0.002 * S, 1, 2.4),
    matCard
  ));
  bankCard.position.set(slotColX, screenCenterY - 0.055 * S, upperFrontZ + 0.062 * S);
  animGroup.add(bankCard);

  const receiptModule = markNamedPart(makeMesh(
    'atm_receipt_printer',
    bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.095 * S, 0.042 * S, 0.010 * S, 2, 2.5)),
    matShell
  ));
  receiptModule.position.set(slotColX, screenCenterY + 0.082 * S, upperFrontZ + 0.012 * S);
  animGroup.add(receiptModule);

  const receiptSlot = makeMesh(
    'atm_receipt_slot',
    makeRoundedBox(0.088 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.5),
    matTrim
  );
  receiptSlot.position.set(slotColX, screenCenterY + 0.082 * S, upperFrontZ + 0.032 * S);
  const receiptPaper = makeMesh(
    'atm_receipt_slip',
    makeRoundedBox(0.064 * S, 0.005 * S, 0.058 * S, 0.002 * S, 1, 2.4),
    matPaper
  );
  receiptPaper.position.set(slotColX, screenCenterY + 0.072 * S, upperFrontZ + 0.054 * S);
  receiptPaper.rotation.x = 0.28;
  animGroup.add(receiptSlot, receiptPaper);

  // --- 7. Back 3/4 Upper Louvered Vent Grille & Conduit Channel ---
  const rearUpperZ = L.upperZ - L.upperD * 0.5;
  const ventFrame = markNamedPart(makeMesh(
    'atm_rear_vent_frame',
    makeRecessedPanel(L.baseW * 0.68, L.upperH * 0.34, 0.036 * S, 0.024 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' }),
    matTrim
  ));
  ventFrame.position.set(0, screenCenterY + 0.04 * S, rearUpperZ - 0.006 * S);
  animGroup.add(ventFrame);

  const louverGeo = makeRoundedBox(L.baseW * 0.58, 0.016 * S, 0.024 * S, 0.004 * S, 1, 2.4);
  for (let li = 0; li < 5; li++) {
    const louver = makeMesh(`atm_rear_louver_${li + 1}`, louverGeo, matDarkMetal);
    louver.position.set(0, screenCenterY + 0.04 * S + (2 - li) * 0.036 * S, rearUpperZ - 0.014 * S);
    louver.rotation.x = 0.35;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  makeStrutBetween(
    'atm_rear_conduit_pipe',
    [L.baseW * 0.36, L.plinthH + 0.08 * S, -L.baseD * 0.5 + 0.01 * S],
    [L.baseW * 0.36, screenCenterY - 0.08 * S, rearUpperZ + 0.01 * S],
    0.016 * S,
    matDarkMetal,
    { parent: animGroup, embed: 0.015 * S }
  );

  // --- 8. Top Crown & Optional Illuminated Marquee + Privacy Visors + Security Cam ---
  const crownTopY = L.deckY + L.upperH + 0.04 * S;
  const roofCap = markNamedPart(makeMesh(
    'atm_roof_cap',
    bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.02 * S, 0.044 * S, L.upperD + 0.02 * S, 0.014 * S, 2, L.smooth)),
    matShell
  ));
  roofCap.position.set(0, crownTopY + 0.012 * S, L.upperZ);
  animGroup.add(roofCap);

  let topSocketY = crownTopY + 0.034 * S;

  if (L.hasTopSignage) {
    const topperBox = markNamedPart(makeMesh(
      'atm_top_sign_box',
      bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.94, L.topperH, L.upperD * 0.64, 0.020 * S, 2, L.smooth)),
      matBody
    ));
    mountOnBounds(topperBox, roofCap, '+y', 0.008 * S, [0, 0, 0.04 * S], animGroup);

    mountSurfaceDecal('atm_top_sign_front', topperBox, matSignDecal, [L.baseW * 0.84, L.topperH * 0.72], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('atm_top_sign_rear', topperBox, matSignDecal, [L.baseW * 0.84, L.topperH * 0.72], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Side privacy blinders framing the upper head
    const visorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, 0],
      [0.14 * S, 0.04 * S],
      [0.14 * S, L.upperH * 0.74],
      [0, L.upperH * 0.82]
    ], 0.024 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1 }));
    for (const sx of [-1, 1]) {
      const visor = makeMesh(`atm_privacy_visor_${sx > 0 ? 'l' : 'r'}`, visorGeo, matBody);
      visor.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.deckY + 0.12 * S, upperFrontZ - 0.02 * S);
      animGroup.add(visor);
    }
    visorGeo.dispose();

    // Asymmetric corner dome security camera on top-left
    const camMount = makeMesh(
      'atm_cam_mount',
      makeLatheProfile([[0, 0], [0.048 * S, 0], [0.042 * S, 0.024 * S], [0, 0.024 * S]], 10),
      matTrim
    );
    camMount.position.set(L.baseW * 0.34, crownTopY + L.topperH + 0.022 * S, L.upperZ + 0.06 * S);
    const rCam = 0.036 * S;
    const camDome = markNamedPart(makeMesh('atm_security_dome', new THREE.SphereGeometry(rCam, 12, 8), matDarkMetal));
    camDome.position.set(L.baseW * 0.34, crownTopY + L.topperH + 0.046 * S, L.upperZ + 0.06 * S);
    const camLed = makeMesh('atm_cam_led', new THREE.SphereGeometry(0.008 * S, 8, 6), matGlow, false);
    camLed.position.set(L.baseW * 0.34, crownTopY + L.topperH + 0.052 * S, L.upperZ + 0.06 * S + rCam * 0.88);
    animGroup.add(camMount, camDome, camLed);

    topSocketY = crownTopY + L.topperH + 0.026 * S;
  }

  // --- 9. Sockets & Analytical Colliders ---
  addSocket('top_stack', animGroup, [0, topSocketY, L.upperZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', drawerCashOffset, [0, 0.022 * S, -0.010 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0.195 * S, L.deckY + 0.105 * S, L.baseD * 0.5 - 0.015 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_atm_kiosk',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}