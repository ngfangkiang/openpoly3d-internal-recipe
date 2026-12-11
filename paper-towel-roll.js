// Asset: paper_towel_roll | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Countertop paper towel roll with quilted embossed wrap, spiral ply top rings,
// cardboard core, trailing perforated sheet, and toggleable weighted dispenser stand.

export const meta = {
  id: 'paper_towel_roll',
  name: 'Paper Towel Roll',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.18,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'placeable_countertop', 'consumable_prop', 'customizable_colorway'],
  sceneTags: ['paper_towel', 'kitchen', 'household', 'dispenser', 'product', 'ecommerce', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating callout anchor above the paper towel roll for product tags or UI labels',
    top_stack: 'Top center of the finial or roll core for lightweight decorative caps'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nordic_walnut',
      options: ['nordic_walnut', 'brushed_steel', 'matte_charcoal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rollFullness: {
      type: 'number',
      group: 'proportion',
      default: 0.85,
      min: 0.35,
      max: 1.0,
      step: 0.05
    },
    hasHolderStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    sheetPullLength: {
      type: 'number',
      group: 'state',
      default: 0.55,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Nordic Walnut Dispenser',
      values: { colorway: 'nordic_walnut', accentColor: '', rollFullness: 0.85, hasHolderStand: true, sheetPullLength: 0.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Refill Roll',
      values: { colorway: 'brushed_steel', accentColor: '', rollFullness: 0.40, hasHolderStand: false, sheetPullLength: 0.20, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Jumbo Chef Dispenser',
      values: { colorway: 'matte_charcoal', accentColor: '', rollFullness: 1.0, hasHolderStand: true, sheetPullLength: 0.95, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Countertop Glow',
      values: { colorway: 'matte_charcoal', accentColor: '#00E5FF', rollFullness: 0.80, hasHolderStand: true, sheetPullLength: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unfurled Refill Roll',
      values: { colorway: 'brushed_steel', accentColor: '#FF9E2C', rollFullness: 0.70, hasHolderStand: false, sheetPullLength: 0.85, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ceramic_dish_soap_dispenser',
    'kitchen_sponge_caddy',
    'wooden_cutting_board_set',
    'stainless_electric_kettle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nordic_walnut', 'brushed_steel', 'matte_charcoal'], 'nordic_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rollFullness = clamp(options.rollFullness, 0.35, 1.0, 0.85);
  const hasHolderStand = options.hasHolderStand !== undefined ? Boolean(options.hasHolderStand) : true;
  const sheetPullLength = clamp(options.sheetPullLength, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rollFullness, hasHolderStand, sheetPullLength, nightMode, scale: S
  });

  const PALETTES = {
    nordic_walnut:  { paper: '#F7F2E8', core: '#B0855B', base: '#7E532E', metal: '#D4A24C', rubber: '#2B2F36', band: '#3B6E5C', glow: '#FF9E2C' },
    brushed_steel:  { paper: '#F5F7FA', core: '#A67C52', base: '#B8C4D0', metal: '#D0D8E2', rubber: '#262B33', band: '#2F6FD6', glow: '#00E5FF' },
    matte_charcoal: { paper: '#F4F1EA', core: '#9E744B', base: '#2E333B', metal: '#5C6573', rubber: '#1E2228', band: '#C93B4B', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.nordic_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const rCoreInner = 0.021 * S;
  const rCoreOuter = 0.0245 * S;
  const rRollMin = 0.036 * S;
  const rRollMax = 0.072 * S;
  const rRollOuter = rRollMin + (rRollMax - rRollMin) * rollFullness;
  const rBaseOuter = 0.088 * S;
  const rSpindle = 0.011 * S;
  const baseH = hasHolderStand ? 0.024 * S : 0;
  const rollSeatY = hasHolderStand ? 0.018 * S : 0;
  const rollH = 0.275 * S;
  const coreH = rollH + 0.005 * S;
  const spindleTopY = rollSeatY + coreH + 0.042 * S;
  const topAnchorY = hasHolderStand ? spindleTopY + 0.022 * S : rollSeatY + coreH + 0.012 * S;

  const L = strictLayout({
    S, rCoreInner, rCoreOuter, rRollMin, rRollMax, rRollOuter, rBaseOuter, rSpindle,
    baseH, rollSeatY, rollH, coreH, spindleTopY, topAnchorY,
    sheetPullLength, hasHolderStand
  });

  const matPaper = makeMat('mat_paper_towel', 'primary_surface', {
    color: pal.paper, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matCore = makeMat('mat_paper_core', 'secondary_trim', {
    color: pal.core, roughness: 0.84, metalness: 0.0, microKind: 'cork'
  });
  const matBase = makeMat('mat_stand_base', 'wood_natural', {
    color: pal.base, roughness: colorway === 'brushed_steel' ? 0.34 : 0.70, metalness: colorway === 'brushed_steel' ? 0.42 : 0.04
  });
  const matMetal = makeMat('mat_stand_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matBand = makeMat('mat_refill_band', 'cloth_accent', {
    color: pal.band, roughness: 0.52, metalness: 0.04, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_accent_led', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nordic_walnut;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_paper_towel) matByName.mat_paper_towel.color.set(p.paper);
    if (matByName.mat_paper_core) matByName.mat_paper_core.color.set(p.core);
    if (matByName.mat_stand_base) matByName.mat_stand_base.color.set(p.base);
    if (matByName.mat_stand_metal) matByName.mat_stand_metal.color.set(p.metal);
    if (matByName.mat_stand_rubber) matByName.mat_stand_rubber.color.set(p.rubber);
    if (matByName.mat_refill_band) matByName.mat_refill_band.color.set(p.band);
    if (matByName.mat_accent_led) {
      matByName.mat_accent_led.color.set(g);
      setDayEmissive(matByName.mat_accent_led, g, 0.18);
      setNightEmissive(matByName.mat_accent_led, g, 1.35);
    }
  });

  const rollPivot = markNamedPart(mountPivotAtLocal('roll_pivot', animGroup, [0, L.rollSeatY, 0], {
    role: 'roll_spin', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const coreGeo = makeLatheProfile([
    [L.rCoreOuter, 0],
    [L.rCoreOuter, L.coreH],
    [L.rCoreInner, L.coreH],
    [L.rCoreInner, 0],
    [L.rCoreOuter, 0]
  ], 24);
  const coreMesh = markNamedPart(makeMesh('paper_core_tube', coreGeo, matCore));
  rollPivot.add(coreMesh);
  coreGeo.dispose();

  const innerSeamGeo = new THREE.TorusGeometry(L.rCoreInner + 0.0006 * S, 0.0009 * S, 6, 18);
  for (let i = 0; i < 3; i++) {
    const seam = makeMesh(`paper_core_seam_${i + 1}`, innerSeamGeo, matRubber);
    seam.rotation.x = Math.PI * 0.5;
    seam.position.set(0, L.coreH * (0.28 + i * 0.24), 0);
    rollPivot.add(seam);
  }
  innerSeamGeo.dispose();

  const rollGeo = makeLatheProfile([
    [L.rCoreOuter + 0.0008 * S, 0],
    [L.rRollOuter - 0.0055 * S, 0],
    [L.rRollOuter, 0.007 * S],
    [L.rRollOuter + 0.0012 * S, L.rollH * 0.5],
    [L.rRollOuter, L.rollH - 0.007 * S],
    [L.rRollOuter - 0.0055 * S, L.rollH],
    [L.rCoreOuter + 0.0008 * S, L.rollH],
    [L.rCoreOuter + 0.0008 * S, 0]
  ], 32);
  const rollMesh = markNamedPart(makeMesh('paper_roll_body', rollGeo, matPaper));
  rollPivot.add(rollMesh);
  rollGeo.dispose();

  const plyCount = 6;
  for (let i = 0; i < plyCount; i++) {
    const t = (i + 1) / (plyCount + 1);
    const rPly = L.rCoreOuter + 0.003 * S + (L.rRollOuter - L.rCoreOuter - 0.009 * S) * t;
    const plyGeo = new THREE.TorusGeometry(rPly, 0.0011 * S, 6, 28);
    const topPly = makeMesh(`paper_top_ply_${i + 1}`, plyGeo, i % 2 === 0 ? matPaper : matCore);
    topPly.rotation.x = Math.PI * 0.5;
    topPly.position.set(0, L.rollH + 0.0005 * S, 0);
    rollPivot.add(topPly);
    if (i < 3) {
      const botPly = makeMesh(`paper_bot_ply_${i + 1}`, plyGeo, matPaper);
      botPly.rotation.x = Math.PI * 0.5;
      botPly.position.set(0, 0.0008 * S, 0);
      rollPivot.add(botPly);
    }
    plyGeo.dispose();
  }

  const perfColGeo = makeRoundedBox(0.0024 * S, L.rollH * 0.90, 0.0024 * S, 0.0008 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + 0.35;
    const perfLine = makeMesh(`paper_perf_ridge_${i + 1}`, perfColGeo, matPaper);
    perfLine.position.set(Math.sin(ang) * (L.rRollOuter + 0.0008 * S), L.rollH * 0.5, Math.cos(ang) * (L.rRollOuter + 0.0008 * S));
    perfLine.rotation.y = ang;
    rollPivot.add(perfLine);
  }
  perfColGeo.dispose();

  const peelAng = 0.32;
  const sheetSpan = (0.042 + 0.115 * L.sheetPullLength) * S;
  const sheetPts = [];
  const segCount = 7;
  const startX = Math.sin(peelAng) * (L.rRollOuter + 0.0018 * S);
  const startZ = Math.cos(peelAng) * (L.rRollOuter + 0.0018 * S);
  const tanX = Math.cos(peelAng);
  const tanZ = -Math.sin(peelAng);
  const radX = Math.sin(peelAng);
  const radZ = Math.cos(peelAng);
  for (let i = 0; i <= segCount; i++) {
    const u = i / segCount;
    const dist = u * sheetSpan;
    const outward = Math.pow(u, 1.35) * (0.016 + 0.022 * L.sheetPullLength) * S;
    const wave = Math.sin(u * Math.PI * 1.6) * 0.0045 * S;
    sheetPts.push([
      startX + tanX * dist + radX * (outward + wave),
      L.rollH * 0.5,
      startZ + tanZ * dist + radZ * (outward + wave)
    ]);
  }
  const halfSheetH = L.rollH * 0.472;
  const halfSheetT = 0.0018 * S;
  const sheetProfile = [
    [-halfSheetH, -halfSheetT],
    [halfSheetH, -halfSheetT],
    [halfSheetH, halfSheetT],
    [-halfSheetH, halfSheetT]
  ];
  const sheetStations = sheetPts.map((_, idx) => ({
    t: idx / segCount,
    profile: sheetProfile,
    scale: 1.0
  }));
  const sheetGeo = makeLoftSurface(sheetPts, sheetStations, {
    tubularSeg: 14, radialSeg: 4, normalHint: [0, 1, 0], binormalHint: [radX, 0, radZ], smoothCapNormals: false
  });
  const sheetMesh = markNamedPart(makeMesh('paper_trailing_sheet', sheetGeo, matPaper));
  rollPivot.add(sheetMesh);
  sheetGeo.dispose();

  const tickGeo = makeRoundedBox(0.0022 * S, 0.016 * S, 0.0036 * S, 0.0008 * S, 1, 2.4);
  for (let i = 0; i < 5; i++) {
    const ty = L.rollH * (0.14 + i * 0.18);
    const tick = makeMesh(`paper_tear_tick_${i + 1}`, tickGeo, matCore);
    tick.position.set(sheetPts[1][0], ty, sheetPts[1][2]);
    tick.rotation.y = peelAng + Math.PI * 0.5;
    rollPivot.add(tick);
  }
  tickGeo.dispose();

  const matQuiltDecal = makeCanvasDecal('mat_paper_quilt_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(176, 152, 126, 0.45)';
    ctx2d.lineWidth = 4;
    const step = 48;
    for (let x = -h; x < w + h; x += step) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + h, h);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(x + h, 0);
      ctx2d.lineTo(x, h);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = 'rgba(176, 152, 126, 0.55)';
    for (let y = 24; y < h; y += step) {
      for (let x = 24; x < w; x += step) {
        ctx2d.beginPath();
        ctx2d.arc(x, y, 4, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }
  }, { width: 256, height: 512, roughness: 0.90, metalness: 0.0 });
  mountSurfaceDecal('paper_roll_quilt_front', rollMesh, matQuiltDecal, [L.rRollOuter * 1.05, L.rollH * 0.78], {
    face: '+z', surfaceOffset: 0.0035 * S, conformToSurface: 'auto', parent: rollPivot
  });
  mountSurfaceDecal('paper_roll_quilt_back', rollMesh, matQuiltDecal, [L.rRollOuter * 1.05, L.rollH * 0.78], {
    face: '-z', surfaceOffset: 0.0035 * S, conformToSurface: 'auto', parent: rollPivot
  });

  if (hasHolderStand) {
    const padGeo = makeLatheProfile([
      [0, 0],
      [L.rBaseOuter - 0.006 * S, 0],
      [L.rBaseOuter - 0.003 * S, 0.004 * S],
      [0, 0.004 * S]
    ], 28);
    const padMesh = markNamedPart(makeMesh('stand_base_pad', padGeo, matRubber));
    animGroup.add(padMesh);
    padGeo.dispose();

    const footGeo = makeRoundedBox(0.022 * S, 0.005 * S, 0.016 * S, 0.002 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
      const fa = (i * Math.PI) * 0.5 + Math.PI * 0.25;
      const foot = makeMesh(`stand_rubber_foot_${i + 1}`, footGeo, matRubber);
      foot.position.set(Math.sin(fa) * (L.rBaseOuter - 0.018 * S), 0.0025 * S, Math.cos(fa) * (L.rBaseOuter - 0.018 * S));
      foot.rotation.y = fa;
      animGroup.add(foot);
    }
    footGeo.dispose();

    const plinthGeo = makeLatheProfile([
      [0, 0.0035 * S],
      [L.rBaseOuter - 0.002 * S, 0.0035 * S],
      [L.rBaseOuter, 0.009 * S],
      [L.rBaseOuter, L.baseH - 0.004 * S],
      [L.rBaseOuter - 0.005 * S, L.baseH],
      [L.rBaseOuter - 0.012 * S, L.baseH],
      [L.rBaseOuter - 0.015 * S, L.rollSeatY],
      [0, L.rollSeatY]
    ], 32);
    const plinthMesh = markNamedPart(makeMesh('stand_base_plinth', plinthGeo, matBase));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const rimGeo = new THREE.TorusGeometry(L.rBaseOuter - 0.001 * S, 0.0028 * S, 8, 32);
    const rimMesh = makeMesh('stand_base_rim_ring', rimGeo, matMetal);
    rimMesh.rotation.x = Math.PI * 0.5;
    rimMesh.position.set(0, L.baseH - 0.004 * S, 0);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    const ledGeo = new THREE.TorusGeometry(L.rBaseOuter - 0.002 * S, 0.0016 * S, 8, 32);
    const ledRing = makeMesh('stand_led_ring', ledGeo, matGlow, false);
    ledRing.rotation.x = Math.PI * 0.5;
    ledRing.position.set(0, 0.006 * S, 0);
    animGroup.add(ledRing);
    ledGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.014 * S, 0.010 * S, 0.003 * S, 2, roleProfile.smoothness));
    const plaqueMesh = markNamedPart(makeMesh('stand_brand_plaque', plaqueGeo, matMetal));
    mountOnBounds(plaqueMesh, plinthMesh, '+z', 0.005 * S, [0, -0.001 * S, 0], animGroup);
    plaqueGeo.dispose();

    const matBrandDecal = makeCanvasDecal('mat_stand_brand_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1C2026';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#F7F3EA';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PURE ROLL', w * 0.5, h * 0.52, w - 36);
    }, { width: 256, height: 96, roughness: 0.28, metalness: 0.35, transparent: false });
    mountSurfaceDecal('stand_brand_decal', plaqueMesh, matBrandDecal, [0.044 * S, 0.010 * S], {
      face: '+z', surfaceOffset: 0.0025 * S, parent: animGroup
    });

    const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.011 * S, 0.006 * S, 0.002 * S, 1, 2.5));
    const rearPlate = makeMesh('stand_rear_serial_plate', rearPlateGeo, matMetal);
    mountOnBounds(rearPlate, plinthMesh, '-z', 0.003 * S, [0, -0.001 * S, 0], animGroup);
    rearPlateGeo.dispose();

    const collarGeo = makeLatheProfile([
      [0, L.rollSeatY - 0.004 * S],
      [L.rCoreInner - 0.003 * S, L.rollSeatY - 0.004 * S],
      [L.rCoreInner - 0.003 * S, L.rollSeatY + 0.014 * S],
      [L.rSpindle + 0.002 * S, L.rollSeatY + 0.022 * S],
      [0, L.rollSeatY + 0.022 * S]
    ], 18);
    const collarMesh = makeMesh('stand_spindle_collar', collarGeo, matMetal);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const spindleGeo = makeLatheProfile([
      [0, L.rollSeatY - 0.006 * S],
      [L.rSpindle, L.rollSeatY - 0.006 * S],
      [L.rSpindle, L.spindleTopY - 0.018 * S],
      [L.rSpindle * 0.85, L.spindleTopY - 0.012 * S],
      [0, L.spindleTopY - 0.012 * S]
    ], 16);
    const spindleMesh = markNamedPart(makeMesh('stand_center_spindle', spindleGeo, matMetal));
    animGroup.add(spindleMesh);
    spindleGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, L.spindleTopY - 0.016 * S],
      [L.rSpindle * 1.15, L.spindleTopY - 0.016 * S],
      [L.rSpindle * 2.05, L.spindleTopY - 0.004 * S],
      [L.rSpindle * 2.10, L.spindleTopY + 0.006 * S],
      [L.rSpindle * 1.45, L.spindleTopY + 0.015 * S],
      [0, L.spindleTopY + 0.017 * S]
    ], 22);
    const finialMesh = markNamedPart(makeMesh('stand_top_finial', finialGeo, matBase));
    animGroup.add(finialMesh);
    finialGeo.dispose();

    const finialCapGeo = new THREE.TorusGeometry(L.rSpindle * 1.75, 0.0022 * S, 8, 22);
    const finialCap = makeMesh('stand_finial_accent_ring', finialCapGeo, matGlow, false);
    finialCap.rotation.x = Math.PI * 0.5;
    finialCap.position.set(0, L.spindleTopY + 0.002 * S, 0);
    animGroup.add(finialCap);
    finialCapGeo.dispose();

    const armAng = -0.82;
    const armPivotX = Math.sin(armAng) * (L.rBaseOuter - 0.010 * S);
    const armPivotZ = Math.cos(armAng) * (L.rBaseOuter - 0.010 * S);
    const tearArmPivot = markNamedPart(mountPivotAtLocal('tear_arm_pivot', animGroup, [armPivotX, L.baseH - 0.003 * S, armPivotZ], {
      role: 'tension_arm', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
      limitsDeg: { y: [-24, 28] }
    }));
    const armSweepOffset = (1.0 - rollFullness) * 0.22;
    const tearArmOff = makeOffsetGroup(tearArmPivot, 'tear_arm_offset', { rot: [0, armSweepOffset, 0] });

    const knuckleGeo = makeLatheProfile([
      [0, -0.008 * S],
      [0.009 * S, -0.008 * S],
      [0.009 * S, 0.012 * S],
      [0.006 * S, 0.015 * S],
      [0, 0.015 * S]
    ], 14);
    const knuckleMesh = makeMesh('tear_arm_knuckle', knuckleGeo, matMetal);
    tearArmOff.add(knuckleMesh);
    knuckleGeo.dispose();

    const inwardDist = Math.max(0.004 * S, (L.rBaseOuter - 0.010 * S) - (L.rRollOuter + 0.010 * S));
    const inDirX = -Math.sin(armAng);
    const inDirZ = -Math.cos(armAng);
    const armH = L.rollH * 0.78;
    const armCurve = [
      [0, 0.006 * S, 0],
      [inDirX * inwardDist * 0.45, 0.022 * S, inDirZ * inwardDist * 0.45],
      [inDirX * inwardDist, 0.055 * S, inDirZ * inwardDist],
      [inDirX * inwardDist, armH * 0.65, inDirZ * inwardDist],
      [inDirX * (inwardDist - 0.003 * S), armH, inDirZ * (inwardDist - 0.003 * S)]
    ];
    const armBarGeo = makeTaperedTube(armCurve, [0.0052 * S, 0.0046 * S, 0.0044 * S, 0.0042 * S, 0.0038 * S], 16, 10, { capEnds: true });
    const armBarMesh = markNamedPart(makeMesh('tear_arm_bar', armBarGeo, matMetal));
    tearArmOff.add(armBarMesh);
    armBarGeo.dispose();

    const armTipGeo = new THREE.SphereGeometry(0.0072 * S, 10, 8);
    const armTip = makeMesh('tear_arm_tip_knob', armTipGeo, matBase);
    armTip.position.set(armCurve[4][0], armCurve[4][1] + 0.003 * S, armCurve[4][2]);
    tearArmOff.add(armTip);
    armTipGeo.dispose();

    const gripPadGeo = makeRoundedBox(0.004 * S, armH * 0.52, 0.007 * S, 0.0015 * S, 1, 2.4);
    const gripPad = makeMesh('tear_arm_grip_pad', gripPadGeo, matRubber);
    gripPad.position.set(
      inDirX * (inwardDist + 0.0025 * S),
      armH * 0.54,
      inDirZ * (inwardDist + 0.0025 * S)
    );
    gripPad.rotation.y = armAng + Math.PI * 0.5;
    tearArmOff.add(gripPad);
    gripPadGeo.dispose();
  } else {
    const bandH = L.rollH * 0.30;
    const bandY0 = L.rollH * 0.35;
    const bandY1 = bandY0 + bandH;
    const rBandIn = L.rRollOuter + 0.0012 * S;
    const rBandOut = L.rRollOuter + 0.0032 * S;
    const bandGeo = makeLatheProfile([
      [rBandOut, bandY0],
      [rBandOut, bandY1],
      [rBandIn, bandY1],
      [rBandIn, bandY0],
      [rBandOut, bandY0]
    ], 32);
    const bandMesh = markNamedPart(makeMesh('paper_refill_band', bandGeo, matBand));
    rollPivot.add(bandMesh);
    bandGeo.dispose();

    const matRefillLabel = makeCanvasDecal('mat_refill_label_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF9F0';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.band;
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#252A34';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SOFT 2-PLY', w * 0.5, h * 0.42, w - 44);
      ctx2d.fillStyle = pal.band;
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('120 SHEETS', w * 0.5, h * 0.72, w - 44);
    }, { width: 320, height: 140, roughness: 0.45, metalness: 0.05, transparent: false });
    mountSurfaceDecal('paper_refill_label_front', bandMesh, matRefillLabel, [L.rRollOuter * 1.15, bandH * 0.74], {
      face: '+z', surfaceOffset: 0.0035 * S, conformToSurface: 'auto', parent: rollPivot
    });

    const sealGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    const sealDot = makeMesh('paper_refill_seal_dot', sealGeo, matGlow, false);
    sealDot.position.set(0, bandY1 - 0.008 * S, -rBandOut - 0.001 * S);
    rollPivot.add(sealDot);
    sealGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.topAnchorY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topAnchorY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_paper_towel_main',
    type: 'capsule',
    axis: 'y',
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