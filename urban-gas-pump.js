// Asset: urban_gas_pump | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Urban fuel dispenser with dual-sided backlit price meters, articulated nozzle lever, catenary rubber hose, and optional illuminated topper.
// Rig: hinge_mechanism (lever_pivot) | Alignment: bottom-only | PBR: vinyl_chibi urban prop

export const meta = {
  id: 'urban_gas_pump',
  name: 'Urban Gas Pump',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'interactive_trigger', 'refuel_station', 'customizable_colorway'],
  sceneTags: ['urban', 'city', 'gas_pump', 'fuel_dispenser', 'street', 'prop', 'retro_tech', 'station'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the pump roof or topper lightbox for stacking beacons or small props',
    slot_1: 'Articulated fuel nozzle grip anchor on the right holster lever',
    interior_socket: 'Front card-reader and keypad bay for interaction prompts or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_red',
      options: ['metro_red', 'eco_teal', 'amber_retro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pumpHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.05,
      min: 1.70,
      max: 2.40,
      step: 0.05
    },
    hasTopSign: {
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
      min: 0.75,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Red Dispenser',
      values: { colorway: 'metro_red', accentColor: '', pumpHeight: 2.05, hasTopSign: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Retro Pump',
      values: { colorway: 'amber_retro', accentColor: '', pumpHeight: 1.70, hasTopSign: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Eco Station Pump',
      values: { colorway: 'eco_teal', accentColor: '', pumpHeight: 2.40, hasTopSign: true, openAmount: 0.5, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Midnight Illuminated Pump',
      values: { colorway: 'metro_red', accentColor: '#00E5FF', pumpHeight: 2.10, hasTopSign: true, openAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'No-Topper Express Pump',
      values: { colorway: 'eco_teal', accentColor: '#FF9E2C', pumpHeight: 1.90, hasTopSign: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'urban_trash_bin',
    'street_parking_meter',
    'traffic_safety_bollard',
    'station_air_compressor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_red', 'eco_teal', 'amber_retro'], 'metro_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pumpHeight = clamp(options.pumpHeight, 1.70, 2.40, 2.05);
  const hasTopSign = options.hasTopSign !== undefined ? Boolean(options.hasTopSign) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, pumpHeight, hasTopSign, openAmount, nightMode, scale: scaleVal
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
    metro_red:   { body: '#C93B4B', trim: '#EEF2F6', chrome: '#B8C4D0', dark: '#353C46', rubber: '#262B33', hazard: '#F2B83B', concrete: '#868E99', glow: '#00E5FF', brand: 'METRO FUEL' },
    eco_teal:    { body: '#2B8A7E', trim: '#F4F7F5', chrome: '#C0CCD6', dark: '#2E3A40', rubber: '#252B30', hazard: '#E8B738', concrete: '#828B92', glow: '#38F2A0', brand: 'ECO DRIVE' },
    amber_retro: { body: '#D47A2A', trim: '#FFF4E0', chrome: '#C8B89A', dark: '#3D352E', rubber: '#2B2622', hazard: '#C93B4B', concrete: '#8C857B', glow: '#FF9E2C', brand: 'ROUTE 66' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = pumpHeight * S;
  const plinthW = 1.08 * S;
  const plinthH = 0.14 * S;
  const plinthD = 0.76 * S;

  const skirtW = 0.80 * S;
  const skirtH = 0.09 * S;
  const skirtD = 0.54 * S;

  const bodyW = 0.74 * S;
  const bodyD = 0.48 * S;
  const roofH = 0.10 * S;
  const colW = 0.075 * S;
  const colD = bodyD + 0.036 * S;

  const mainShellH = totalH - plinthH - skirtH - roofH;
  const lowerH = mainShellH * 0.52;
  const upperH = mainShellH * 0.48;

  const skirtY = plinthH + skirtH * 0.5;
  const lowerY = plinthH + skirtH + lowerH * 0.5;
  const upperY = plinthH + skirtH + lowerH + upperH * 0.5;
  const roofY = plinthH + skirtH + lowerH + upperH + roofH * 0.5;
  const roofTopY = plinthH + skirtH + lowerH + upperH + roofH;

  const signW = bodyW + colW * 1.4;
  const signH = 0.28 * S;
  const signD = 0.14 * S;
  const signStanchionH = 0.10 * S;
  const signCenterY = roofTopY + signStanchionH + signH * 0.5;
  const topSignTopY = roofTopY + signStanchionH + signH;

  const colOffsetX = bodyW * 0.5 + colW * 0.42;
  const holsterX = colOffsetX + colW * 0.5 + 0.028 * S;
  const holsterY = plinthH + skirtH + lowerH * 0.86;
  const leverPivotX = holsterX + 0.036 * S;
  const leverPivotY = holsterY - 0.12 * S;
  const leverPivotZ = 0.02 * S;

  const rBollard = 0.024 * S;
  const rHose = 0.020 * S;
  const rGauge = 0.068 * S;
  const rRivet = 0.011 * S;
  const rSpout = 0.014 * S;

  const L = strictLayout({
    S, totalH, plinthW, plinthH, plinthD,
    skirtW, skirtH, skirtD, bodyW, bodyD, roofH, colW, colD,
    mainShellH, lowerH, upperH, skirtY, lowerY, upperY, roofY, roofTopY,
    signW, signH, signD, signStanchionH, signCenterY, topSignTopY,
    colOffsetX, holsterX, holsterY, leverPivotX, leverPivotY, leverPivotZ,
    rBollard, rHose, rGauge, rRivet, rSpout,
    hasTopSign
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matConcrete = makeMat('mat_pump_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matBody = makeMat('mat_pump_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.08, microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_pump_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.46, metalness: 0.05
  });
  const matChrome = makeMat('mat_pump_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_pump_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82
  });
  const matRubber = makeMat('mat_pump_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matHazard = makeMat('mat_pump_hazard', 'cloth_accent', {
    color: pal.hazard, roughness: 0.44, metalness: 0.06
  });
  const matGlass = makeMat('mat_pump_glass', 'glass_clear', {
    color: '#AEE2F8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_pump_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matBtn87 = makeMat('mat_pump_btn_87', 'cloth_accent', { color: '#E8B738', roughness: 0.34, metalness: 0.05 });
  const matBtn91 = makeMat('mat_pump_btn_91', 'cloth_accent', { color: '#3B8C5A', roughness: 0.34, metalness: 0.05 });
  const matBtn95 = makeMat('mat_pump_btn_95', 'cloth_accent', { color: '#2F6FD6', roughness: 0.34, metalness: 0.05 });

  const matMeterDecal = makeCanvasDecal('mat_pump_meter_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#334252';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#1C2632';
    ctx2d.fillRect(24, 24, w - 48, 86);
    ctx2d.fillRect(24, 124, w - 48, 72);

    ctx2d.fillStyle = '#8FA4B8';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('TOTAL SALE', 36, 52, 160);
    ctx2d.fillText('LITERS', 36, 152, 140);

    ctx2d.fillStyle = '#4FFFB0';
    ctx2d.font = 'bold 54px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('$42.80', w - 38, 94, 250);

    ctx2d.fillStyle = '#FFD166';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.fillText('24.50 L', w - 38, 182, 230);

    ctx2d.fillStyle = '#9BB0C4';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('UNLEADED  •  $1.75 / L  •  SELF SERVE', w * 0.5, h - 22, w - 48);
  }, {
    width: 512, height: 256, roughness: 0.24, metalness: 0.05, transparent: false,
    emissive: '#4FFFB0', emissiveIntensity: nightMode ? 0.85 : 0.20,
    dayEmissive: '#4FFFB0', dayEmissiveIntensity: 0.20,
    nightEmissive: '#4FFFB0', nightEmissiveIntensity: 0.85
  });

  const matHazardDecal = makeCanvasDecal('mat_pump_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E2228';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E2228';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('NO SMOKING', w * 0.5, 54, w - 36);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('STOP ENGINE BEFORE FUELING', w * 0.5, 92, w - 36);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.04 });

  const matGaugeDecal = makeCanvasDecal('mat_pump_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#F6F2E8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2B313A';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();

    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
      ctx2d.strokeStyle = i >= 6 ? '#C93B4B' : '#2B313A';
      ctx2d.lineWidth = i % 2 === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.68, cy + Math.sin(a) * rad * 0.68);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.52, cy - rad * 0.36);
    ctx2d.stroke();

    ctx2d.fillStyle = '#2B313A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PSI', cx, cy + rad * 0.54, rad * 0.9);
  }, { width: 256, height: 256, roughness: 0.28, metalness: 0.05, clipCircle: true });

  const matTopSignDecal = makeCanvasDecal('mat_pump_topsign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#18202B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText(pal.brand, w * 0.5, 74, w - 44);
    ctx2d.fillStyle = '#FFD166';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('OPEN 24H  •  SUPER 95', w * 0.5, 110, w - 44);
  }, {
    width: 512, height: 128, roughness: 0.24, metalness: 0.04, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.72 : 0.12,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.12,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.72
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pump_body) matByName.mat_pump_body.color.set(p.body);
    if (matByName.mat_pump_trim) matByName.mat_pump_trim.color.set(p.trim);
    if (matByName.mat_pump_chrome) matByName.mat_pump_chrome.color.set(p.chrome);
    if (matByName.mat_pump_dark) matByName.mat_pump_dark.color.set(p.dark);
    if (matByName.mat_pump_rubber) matByName.mat_pump_rubber.color.set(p.rubber);
    if (matByName.mat_pump_hazard) matByName.mat_pump_hazard.color.set(p.hazard);
    if (matByName.mat_pump_concrete) matByName.mat_pump_concrete.color.set(p.concrete);
    if (matByName.mat_pump_glow) {
      matByName.mat_pump_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pump_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_pump_glow, gHex, 1.45);
    }
    if (matByName.mat_pump_meter_decal) {
      setDayEmissive(matByName.mat_pump_meter_decal, '#4FFFB0', 0.20);
      setNightEmissive(matByName.mat_pump_meter_decal, '#4FFFB0', 0.85);
    }
    if (matByName.mat_pump_topsign_decal) {
      setDayEmissive(matByName.mat_pump_topsign_decal, '#FFFFFF', 0.12);
      setNightEmissive(matByName.mat_pump_topsign_decal, '#FFFFFF', 0.72);
    }
  });

  // 1. Concrete Island Plinth & Base Skirt
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, { segments: 2, smoothness: smoothVal, taper: 0.96 }));
  const plinthMesh = markNamedPart(makeMesh('pump_concrete_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skirtW, L.skirtH, L.skirtD, 0.018 * S, { segments: 2, smoothness: smoothVal }));
  const skirtMesh = markNamedPart(makeMesh('pump_base_skirt', skirtGeo, matDark));
  skirtMesh.position.set(0, L.skirtY, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(L.rRivet * 1.15, L.rRivet * 1.15, 0.018 * S, 8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`pump_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
      bolt.position.set(sx * (L.skirtW * 0.5 + 0.038 * S), L.plinthH + 0.008 * S, sz * (L.skirtD * 0.5 + 0.028 * S));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // Twin yellow safety crash-guard U-bars flanking the plinth
  for (const sx of [-1, 1]) {
    const gx = sx * (L.plinthW * 0.5 - 0.055 * S);
    const gzSpan = L.plinthD * 0.34;
    const gTopY = L.plinthH + 0.24 * S;
    const guardPts = [
      [gx, L.plinthH - 0.02 * S, -gzSpan],
      [gx, gTopY - 0.05 * S, -gzSpan],
      [gx, gTopY, -gzSpan * 0.65],
      [gx, gTopY, gzSpan * 0.65],
      [gx, gTopY - 0.05 * S, gzSpan],
      [gx, L.plinthH - 0.02 * S, gzSpan]
    ];
    const guardGeo = makeTaperedTube(guardPts, L.rBollard, 18, 10, { capEnds: true });
    const guardMesh = markNamedPart(makeMesh(`pump_crash_guard_${sx > 0 ? 'l' : 'r'}`, guardGeo, matHazard));
    animGroup.add(guardMesh);
    guardGeo.dispose();
  }

  // 2. Lower Cabinet, Upper Meter Head & Twin Chrome Side Columns
  const lowerGeo = makeRoundedBox(L.bodyW, L.lowerH, L.bodyD, 0.026 * S, { segments: 2, smoothness: smoothVal, taper: 0.985 });
  const lowerMesh = markNamedPart(makeMesh('pump_lower_cabinet', lowerGeo, matBody));
  lowerMesh.position.set(0, L.lowerY, 0);
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  const upperGeo = makeRoundedBox(L.bodyW - 0.016 * S, L.upperH, L.bodyD - 0.012 * S, 0.024 * S, { segments: 2, smoothness: smoothVal });
  const upperMesh = markNamedPart(makeMesh('pump_upper_head', upperGeo, matTrim));
  upperMesh.position.set(0, L.upperY, 0);
  animGroup.add(upperMesh);
  upperGeo.dispose();

  const waistBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.018 * S, 0.032 * S, L.bodyD + 0.018 * S, 0.008 * S, { segments: 1, smoothness: 2.5 }));
  const waistBand = makeMesh('pump_waist_trim', waistBandGeo, matDark);
  waistBand.position.set(0, L.plinthH + L.skirtH + L.lowerH, 0);
  animGroup.add(waistBand);
  waistBandGeo.dispose();

  const colH = L.lowerH + L.upperH + 0.018 * S;
  const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, colH, L.colD, 0.018 * S, { segments: 2, smoothness: smoothVal }));
  for (const sx of [-1, 1]) {
    const col = markNamedPart(makeMesh(`pump_side_column_${sx > 0 ? 'l' : 'r'}`, colGeo, matChrome));
    col.position.set(sx * L.colOffsetX, L.plinthH + L.skirtH + colH * 0.5, 0);
    animGroup.add(col);
  }
  colGeo.dispose();

  // 3. Sculpted Roof Canopy & Localized Accent LED Strip
  const roofGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + L.colW * 2.1, L.roofH, L.colD + 0.045 * S, 0.024 * S, { segments: 2, smoothness: smoothVal, taper: 0.93 }));
  const roofMesh = markNamedPart(makeMesh('pump_roof_cap', roofGeo, matBody));
  roofMesh.position.set(0, L.roofY, 0);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const roofGlowGeo = makeRoundedBox(L.bodyW + L.colW * 1.75, 0.018 * S, L.colD + 0.056 * S, 0.006 * S, { segments: 1, smoothness: 2.4 });
  const roofGlow = makeMesh('pump_roof_accent_led', roofGlowGeo, matGlow, false);
  roofGlow.position.set(0, L.roofY - L.roofH * 0.24, 0);
  animGroup.add(roofGlow);
  roofGlowGeo.dispose();

  // Top-down mechanical vent hatch on roof cap
  const topHatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.46, 0.022 * S, L.bodyD * 0.44, 0.008 * S, { segments: 1, smoothness: 2.4 }));
  const topHatch = makeMesh('pump_roof_service_hatch', topHatchGeo, matDark);
  topHatch.position.set(0, L.roofTopY + 0.006 * S, 0);
  animGroup.add(topHatch);
  topHatchGeo.dispose();

  // 4. Dual-Sided Recessed Price Displays, Glass Panes & Service Panels (Front + Back 4-View Polish)
  const meterW = L.bodyW * 0.78;
  const meterH = L.upperH * 0.46;
  const meterD = 0.048 * S;
  const meterCenterY = L.upperY + L.upperH * 0.16;
  const meterOuterZ = (L.bodyD - 0.012 * S) * 0.5;

  const meterFrameFGeo = makeRecessedPanel(meterW, meterH, meterD, 0.026 * S, 0.024 * S, 0.008 * S, { face: '+z' });
  const meterFrameF = markNamedPart(makeMesh('pump_meter_bezel_front', meterFrameFGeo, matDark));
  meterFrameF.position.set(0, meterCenterY, meterOuterZ + meterD * 0.5 - 0.010 * S);
  animGroup.add(meterFrameF);
  meterFrameFGeo.dispose();

  const meterFrameBGeo = makeRecessedPanel(meterW, meterH, meterD, 0.026 * S, 0.024 * S, 0.008 * S, { face: '-z' });
  const meterFrameB = markNamedPart(makeMesh('pump_meter_bezel_back', meterFrameBGeo, matDark));
  meterFrameB.position.set(0, meterCenterY, -(meterOuterZ + meterD * 0.5 - 0.010 * S));
  animGroup.add(meterFrameB);
  meterFrameBGeo.dispose();

  const screenW = meterW - 0.064 * S;
  const screenH = meterH - 0.064 * S;
  const screenBackGeo = makeRoundedBox(screenW, screenH, 0.012 * S, 0.004 * S, { segments: 1, smoothness: 2.2 });
  const glassPaneGeo = makeRoundedBox(screenW + 0.006 * S, screenH + 0.006 * S, 0.006 * S, 0.002 * S, { segments: 1, smoothness: 2.2 });

  for (const sz of [1, -1]) {
    const tag = sz > 0 ? 'front' : 'back';
    const screenBack = makeMesh(`pump_meter_screen_${tag}`, screenBackGeo, matDark, false);
    screenBack.position.set(0, meterCenterY, sz * (meterOuterZ + 0.012 * S));
    animGroup.add(screenBack);

    mountSurfaceDecal(`pump_meter_decal_${tag}`, screenBack, matMeterDecal, [screenW * 0.96, screenH * 0.96], {
      face: sz > 0 ? '+z' : '-z',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    const glassPane = makeMesh(`pump_meter_glass_${tag}`, glassPaneGeo, matGlass, false);
    glassPane.position.set(0, meterCenterY, sz * (meterOuterZ + 0.028 * S));
    animGroup.add(glassPane);
  }
  screenBackGeo.dispose();
  glassPaneGeo.dispose();

  // Front Fuel Grade Selector Buttons + Card Reader Terminal
  const btnBarY = L.upperY - L.upperH * 0.22;
  const btnPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.78, 0.14 * S, 0.032 * S, 0.010 * S, { segments: 1, smoothness: 2.4 }));
  const btnPlate = markNamedPart(makeMesh('pump_selector_plate', btnPlateGeo, matDark));
  btnPlate.position.set(0, btnBarY, meterOuterZ + 0.010 * S);
  animGroup.add(btnPlate);
  btnPlateGeo.dispose();

  const gradeBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.082 * S, 0.026 * S, 0.010 * S, { segments: 1, smoothness: 2.4 }));
  const gradeEntries = [
    ['87', -0.16 * S, matBtn87],
    ['91', -0.04 * S, matBtn91],
    ['95', 0.08 * S, matBtn95]
  ];
  for (const [label, bx, bMat] of gradeEntries) {
    const btn = makeMesh(`pump_grade_btn_${label}`, gradeBtnGeo, bMat);
    btn.position.set(bx, btnBarY, meterOuterZ + 0.024 * S);
    animGroup.add(btn);
  }
  gradeBtnGeo.dispose();

  const readerGeo = makeRecessedPanel(0.11 * S, 0.105 * S, 0.034 * S, 0.014 * S, 0.014 * S, 0.005 * S, { face: '+z' });
  const readerMesh = markNamedPart(makeMesh('pump_card_reader', readerGeo, matChrome));
  readerMesh.position.set(0.21 * S, btnBarY, meterOuterZ + 0.016 * S);
  animGroup.add(readerMesh);
  readerGeo.dispose();

  const readerLedGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const readerLed = makeMesh('pump_card_led', readerLedGeo, matGlow, false);
  readerLed.position.set(0.21 * S, btnBarY + 0.042 * S, meterOuterZ + 0.032 * S);
  animGroup.add(readerLed);
  readerLedGeo.dispose();

  // Lower Front & Back Service Doors + Rear Louvers + Front Hazard Decal
  const doorW = L.bodyW * 0.76;
  const doorH = L.lowerH * 0.74;
  const doorD = 0.032 * S;
  const lowerOuterZ = L.bodyD * 0.5;

  const doorFGeo = makeRecessedPanel(doorW, doorH, doorD, 0.024 * S, 0.012 * S, 0.006 * S, { face: '+z' });
  const doorF = markNamedPart(makeMesh('pump_service_panel_front', doorFGeo, matBody));
  doorF.position.set(0, L.lowerY, lowerOuterZ + doorD * 0.5 - 0.008 * S);
  animGroup.add(doorF);
  doorFGeo.dispose();

  mountSurfaceDecal('pump_hazard_sign_front', lowerMesh, matHazardDecal, [0.28 * S, 0.14 * S], {
    face: '+z',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.020 * S,
    parent: animGroup
  });

  const doorBGeo = makeRecessedPanel(doorW, doorH, doorD, 0.024 * S, 0.012 * S, 0.006 * S, { face: '-z' });
  const doorB = markNamedPart(makeMesh('pump_service_panel_back', doorBGeo, matBody));
  doorB.position.set(0, L.lowerY, -(lowerOuterZ + doorD * 0.5 - 0.008 * S));
  animGroup.add(doorB);
  doorBGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW * 0.64, 0.018 * S, 0.016 * S, 0.004 * S, { segments: 1, smoothness: 2.2 }));
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`pump_rear_louver_${i + 1}`, louverGeo, matDark);
    louver.position.set(0, L.lowerY - 0.14 * S + i * 0.055 * S, -(lowerOuterZ + 0.020 * S));
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // 5. Right-Side (+X) Nozzle Holster, Articulated Nozzle Lever (lever_pivot) & Catenary Fuel Hose
  const holsterGeo = makeRecessedPanel(0.085 * S, 0.34 * S, 0.19 * S, 0.024 * S, 0.042 * S, 0.008 * S, { upAxis: '+x' });
  const holsterMesh = markNamedPart(makeMesh('pump_nozzle_holster', holsterGeo, matDark));
  holsterMesh.position.set(L.holsterX, L.holsterY, 0);
  animGroup.add(holsterMesh);
  holsterGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverPivotX, L.leverPivotY, L.leverPivotZ], {
    role: 'nozzle_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-55, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [0, 0, -openAmount * 0.85] });

  const nozzleBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.165 * S, 0.088 * S, 0.016 * S, { segments: 2, smoothness: smoothVal }));
  const nozzleBody = markNamedPart(makeMesh('pump_nozzle_body', nozzleBodyGeo, matBody));
  nozzleBody.position.set(0.024 * S, 0.115 * S, 0);
  leverOffset.add(nozzleBody);
  nozzleBodyGeo.dispose();

  const nozzleBootGeo = makeRoundedBox(0.066 * S, 0.105 * S, 0.096 * S, 0.016 * S, { segments: 2, smoothness: smoothVal });
  const nozzleBoot = makeMesh('pump_nozzle_grip_boot', nozzleBootGeo, matRubber);
  nozzleBoot.position.set(0.024 * S, 0.085 * S, 0);
  leverOffset.add(nozzleBoot);
  nozzleBootGeo.dispose();

  const guardPts = [
    [0.048 * S, 0.045 * S, 0],
    [0.098 * S, 0.055 * S, 0],
    [0.105 * S, 0.135 * S, 0],
    [0.048 * S, 0.155 * S, 0]
  ];
  const triggerGuardGeo = makeTaperedTube(guardPts, 0.008 * S, 12, 8, { capEnds: true });
  const triggerGuard = makeMesh('pump_nozzle_guard', triggerGuardGeo, matChrome);
  leverOffset.add(triggerGuard);
  triggerGuardGeo.dispose();

  const spoutGeo = makeLatheProfile([
    [0, 0], [L.rSpout * 1.45, 0], [L.rSpout * 1.45, 0.025 * S],
    [L.rSpout, 0.045 * S], [L.rSpout * 0.92, 0.185 * S], [0, 0.195 * S]
  ], 12);
  const spoutMesh = markNamedPart(makeMesh('pump_nozzle_spout', spoutGeo, matChrome));
  spoutMesh.position.set(0.018 * S, 0.185 * S, 0);
  spoutMesh.rotation.z = 0.24;
  leverOffset.add(spoutMesh);
  spoutGeo.dispose();

  // Upper swivel coupling + flexible catenary rubber fuel hose on +X side
  const swivelY = L.upperY + L.upperH * 0.24;
  const swivelX = L.colOffsetX + L.colW * 0.5;
  const swivelGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.036 * S, 0.026 * S],
    [0.026 * S, 0.032 * S], [0.026 * S, 0.068 * S], [0, 0.072 * S]
  ], 12);
  const swivelMesh = markNamedPart(makeMesh('pump_hose_swivel', swivelGeo, matChrome));
  swivelMesh.position.set(swivelX - 0.010 * S, swivelY, -0.04 * S);
  swivelMesh.rotation.z = -Math.PI * 0.5;
  animGroup.add(swivelMesh);
  swivelGeo.dispose();

  const hosePts = [
    [swivelX + 0.045 * S, swivelY, -0.04 * S],
    [swivelX + 0.175 * S, swivelY - 0.18 * S, -0.06 * S],
    [swivelX + 0.235 * S, L.lowerY + 0.04 * S, -0.04 * S],
    [swivelX + 0.215 * S, L.plinthH + L.skirtH + 0.18 * S, 0.01 * S],
    [L.leverPivotX + 0.075 * S, L.leverPivotY - 0.14 * S, 0.02 * S],
    [L.leverPivotX + 0.022 * S, L.leverPivotY + 0.02 * S, L.leverPivotZ]
  ];
  const hoseGeo = makeTaperedTube(hosePts, L.rHose, 26, 10, { capEnds: true });
  const hoseMesh = markNamedPart(makeMesh('pump_fuel_hose', hoseGeo, matRubber));
  animGroup.add(hoseMesh);
  hoseGeo.dispose();

  // 6. Left-Side (-X) Asymmetric Details: Pressure Gauge Dial + Emergency Shutoff Valve
  const gaugeX = -(L.colOffsetX + L.colW * 0.5);
  const gaugeY = L.upperY - L.upperH * 0.05;
  const gaugeBezelGeo = makeLatheProfile([
    [0, 0], [L.rGauge, 0], [L.rGauge, 0.034 * S],
    [L.rGauge * 0.86, 0.042 * S], [0, 0.042 * S]
  ], 18);
  const gaugeBezel = markNamedPart(makeMesh('pump_pressure_gauge', gaugeBezelGeo, matChrome));
  gaugeBezel.position.set(gaugeX + 0.008 * S, gaugeY, 0);
  gaugeBezel.rotation.z = Math.PI * 0.5;
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  mountSurfaceDecal('pump_pressure_gauge_dial', gaugeBezel, matGaugeDecal, [L.rGauge * 1.66, L.rGauge * 1.66], {
    face: '-x',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const valveY = L.lowerY + 0.10 * S;
  const valveHubGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.030 * S, 0.045 * S], [0, 0.048 * S]
  ], 10);
  const valveHub = makeMesh('pump_shutoff_valve_hub', valveHubGeo, matDark);
  valveHub.position.set(gaugeX + 0.010 * S, valveY, 0.05 * S);
  valveHub.rotation.z = Math.PI * 0.5;
  animGroup.add(valveHub);
  valveHubGeo.dispose();

  const valveHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.125 * S, 0.028 * S, 0.007 * S, { segments: 1, smoothness: 2.3 }));
  const valveHandle = markNamedPart(makeMesh('pump_shutoff_handle', valveHandleGeo, matHazard));
  valveHandle.position.set(gaugeX - 0.038 * S, valveY + 0.035 * S, 0.05 * S);
  animGroup.add(valveHandle);
  valveHandleGeo.dispose();

  // 7. Optional Illuminated Overhead Topper Sign (hasTopSign)
  if (L.hasTopSign) {
    for (const sx of [-1, 1]) {
      const px = sx * (L.signW * 0.34);
      makeStrutBetween(
        `pump_topsign_stanchion_${sx > 0 ? 'l' : 'r'}`,
        [px, L.roofTopY - 0.015 * S, 0],
        [px, L.signCenterY - L.signH * 0.5 + 0.02 * S, 0],
        0.022 * S,
        matChrome,
        { radialSeg: 10, parent: animGroup }
      );
    }

    const signBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.024 * S, { segments: 2, smoothness: smoothVal }));
    const signBox = markNamedPart(makeMesh('pump_topsign_box', signBoxGeo, matDark));
    signBox.position.set(0, L.signCenterY, 0);
    animGroup.add(signBox);
    signBoxGeo.dispose();

    for (const sz of [1, -1]) {
      mountSurfaceDecal(`pump_topsign_decal_${sz > 0 ? 'front' : 'back'}`, signBox, matTopSignDecal, [L.signW * 0.88, L.signH * 0.78], {
        face: sz > 0 ? '+z' : '-z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
      });
    }
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.hasTopSign ? L.topSignTopY : L.roofTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', leverOffset, [0.045 * S, 0.115 * S, 0], [0, 0, 0], {
    accepts: ['tool', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0.21 * S, btnBarY, meterOuterZ + 0.042 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_gas_pump_body',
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