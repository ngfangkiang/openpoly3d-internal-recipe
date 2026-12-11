// Asset: nautical_chart_scroll | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Blueprint: Unrolled maritime parchment chart with turned oak rollers, brass finials,
// 512px compass-rose sea map, pocket compass, wax seal, optional dividers & telescoping spyglass.

export const meta = {
  id: 'nautical_chart_scroll',
  name: 'Nautical Chart Scroll',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table_or_floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_table', 'placeable_floor', 'inspectable_map', 'customizable_colorway'],
  sceneTags: ['nautical', 'maritime', 'chart', 'scroll', 'map', 'pirate', 'fishing', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 30, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the unrolled nautical chart for placing candles, tokens, or small props',
    slot_1: 'Front-left chart corner for mounting a quest marker or glowing status sigil'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_parchment',
      options: ['aged_parchment', 'royal_navy', 'cursed_abyss']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scrollWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.66,
      max: 1.14,
      step: 0.06
    },
    hasNavigationTools: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSpyglass: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Captain Chart Scroll',
      values: {
        colorway: 'aged_parchment',
        accentColor: '',
        scrollWidth: 0.88,
        hasNavigationTools: true,
        hasSpyglass: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Pocket Chart',
      values: {
        colorway: 'aged_parchment',
        accentColor: '',
        scrollWidth: 0.66,
        hasNavigationTools: false,
        hasSpyglass: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Admiral Admiralty Chart',
      values: {
        colorway: 'royal_navy',
        accentColor: '',
        scrollWidth: 1.14,
        hasNavigationTools: true,
        hasSpyglass: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Moonlit Ghost Chart',
      values: {
        colorway: 'cursed_abyss',
        accentColor: '#00E5FF',
        scrollWidth: 0.90,
        hasNavigationTools: true,
        hasSpyglass: false,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Lookout Spyglass Chart',
      values: {
        colorway: 'royal_navy',
        accentColor: '#FF9E2C',
        scrollWidth: 1.02,
        hasNavigationTools: false,
        hasSpyglass: true,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'brass_ships_compass',
    'captains_logbook_open',
    'ships_brass_lantern',
    'wooden_rum_keg'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_parchment', 'royal_navy', 'cursed_abyss'], 'aged_parchment');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const scrollWidth = clamp(options.scrollWidth, 0.66, 1.14, 0.88);
  const hasNavigationTools = options.hasNavigationTools !== undefined ? Boolean(options.hasNavigationTools) : true;
  const hasSpyglass = options.hasSpyglass !== undefined ? Boolean(options.hasSpyglass) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, scrollWidth, hasNavigationTools, hasSpyglass, nightMode, scale: scaleVal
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
    aged_parchment: {
      parchment: '#EBD9B4',
      rollInner: '#D4BC8E',
      wood: '#7A4C2A',
      brass: '#D4A24C',
      steel: '#4B5563',
      leather: '#5A3620',
      wax: '#B8323A',
      ribbon: '#C93B4B',
      gem: '#FF9E2C',
      mapSea: '#E5CFA2',
      mapLand: '#C2AD7D',
      mapInk: '#3D2B1A',
      mapRoute: '#A93226'
    },
    royal_navy: {
      parchment: '#F1E6CE',
      rollInner: '#D9C8A6',
      wood: '#5C3A21',
      brass: '#E0B24C',
      steel: '#3C4654',
      leather: '#283B57',
      wax: '#234C8E',
      ribbon: '#2F6FD6',
      gem: '#38BDF8',
      mapSea: '#DDE7EC',
      mapLand: '#B6C7A3',
      mapInk: '#1D2D44',
      mapRoute: '#C93B4B'
    },
    cursed_abyss: {
      parchment: '#C7CBB8',
      rollInner: '#9FA898',
      wood: '#3D3530',
      brass: '#9E9368',
      steel: '#2E363F',
      leather: '#2D3A3A',
      wax: '#2A6F73',
      ribbon: '#1F5D63',
      gem: '#00E5FF',
      mapSea: '#AEB8AC',
      mapLand: '#7D8E7E',
      mapInk: '#1E2929',
      mapRoute: '#00B8D4'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_parchment;
  const gemHex = resolveHex(accentColor, pal.gem);
  const waxHex = resolveHex(accentColor, pal.wax);

  const S = scaleVal;
  const sheetW = scrollWidth * S;
  const sheetHalfW = sheetW * 0.5;
  const sheetD = 0.58 * S;
  const sheetHalfD = sheetD * 0.5;
  const sheetThick = 0.020 * S;
  const sheetBottomY = 0.004 * S;
  const sheetTopY = sheetBottomY + sheetThick;
  const sheetCenterY = sheetBottomY + sheetThick * 0.5;

  const rRoll = 0.044 * S;
  const rollX = sheetHalfW + rRoll * 0.56;
  const rollLen = sheetD + 0.014 * S;
  const rRod = 0.015 * S;
  const rodHalfLen = sheetHalfD + 0.052 * S;
  const rFinial = 0.024 * S;

  const rCompass = 0.064 * S;
  const compassH = 0.030 * S;
  const compassX = sheetHalfW * 0.58;
  const compassZ = sheetHalfD * 0.46;

  const rWax = 0.040 * S;
  const waxX = -sheetHalfW * 0.62;
  const waxZ = sheetHalfD * 0.54;

  const rSpyMax = 0.032 * S;
  const spyLen = Math.min(sheetW * 0.72, 0.54 * S);
  const spyZ = -(sheetHalfD + rSpyMax + 0.042 * S);
  const spyCenterY = rSpyMax + 0.014 * S;

  const L = strictLayout({
    S, sheetW, sheetHalfW, sheetD, sheetHalfD, sheetThick, sheetBottomY, sheetTopY, sheetCenterY,
    rRoll, rollX, rollLen, rRod, rodHalfLen, rFinial,
    rCompass, compassH, compassX, compassZ,
    rWax, waxX, waxZ,
    rSpyMax, spyLen, spyZ, spyCenterY,
    hasNavigationTools, hasSpyglass
  });

  const matParchment = makeMat('mat_chart_parchment', 'primary_surface', {
    color: pal.parchment,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.22,
    weathering: roleProfile.weatheringPreset
  });
  const matRollInner = makeMat('mat_chart_roll_inner', 'secondary_trim', {
    color: pal.rollInner,
    roughness: 0.88,
    metalness: 0.0
  });
  const matWood = makeMat('mat_roller_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_nautical_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_nautical_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matLeather = makeMat('mat_nautical_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.68,
    metalness: 0.04,
    microTexture: true,
    microKind: 'leather'
  });
  const matWax = makeMat('mat_wax_seal', 'cloth_accent', {
    color: waxHex,
    roughness: 0.36,
    metalness: 0.06
  });
  const matRibbon = makeMat('mat_seal_ribbon', 'cloth_accent', {
    color: pal.ribbon,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_optic_glass', 'glass_clear', {
    color: '#A7E3F7',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGem = makeMat('mat_beacon_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_parchment;
    const gHex = rHex(applied.accentColor, p.gem);
    const wHex = rHex(applied.accentColor, p.wax);
    if (matByName.mat_chart_parchment) matByName.mat_chart_parchment.color.set(p.parchment);
    if (matByName.mat_chart_roll_inner) matByName.mat_chart_roll_inner.color.set(p.rollInner);
    if (matByName.mat_roller_wood) matByName.mat_roller_wood.color.set(p.wood);
    if (matByName.mat_nautical_brass) matByName.mat_nautical_brass.color.set(p.brass);
    if (matByName.mat_nautical_steel) matByName.mat_nautical_steel.color.set(p.steel);
    if (matByName.mat_nautical_leather) matByName.mat_nautical_leather.color.set(p.leather);
    if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(wHex);
    if (matByName.mat_seal_ribbon) matByName.mat_seal_ribbon.color.set(p.ribbon);
    if (matByName.mat_beacon_gem) {
      matByName.mat_beacon_gem.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_gem, gHex, 0.20);
      setNightEmissive(matByName.mat_beacon_gem, gHex, 1.45);
    }
  });

  // ---- Primary: Unrolled Parchment Sheet & Rolled Scroll Ends ----
  const sheetGeo = makeRoundedBox(L.sheetW, L.sheetThick, L.sheetD, 0.007 * S, {
    segments: 2,
    smoothness: 2.35
  });
  const sheetMesh = markNamedPart(makeMesh('scroll_parchment_sheet', sheetGeo, matParchment));
  sheetMesh.position.set(0, L.sheetCenterY, 0);
  animGroup.add(sheetMesh);
  sheetGeo.dispose();

  const rollHalf = L.rollLen * 0.5;
  const rollGeo = makeLatheProfile([
    [0, -rollHalf],
    [L.rRoll * 0.94, -rollHalf],
    [L.rRoll, -rollHalf + 0.012 * S],
    [L.rRoll * 0.985, 0],
    [L.rRoll, rollHalf - 0.012 * S],
    [L.rRoll * 0.94, rollHalf],
    [0, rollHalf]
  ], lodSeg(20, 12));

  const spiralRingGeo = new THREE.TorusGeometry(L.rRoll * 0.62, 0.0045 * S, 6, lodSeg(16, 10));
  const rodGeo = makeLatheProfile([
    [0, -L.rodHalfLen],
    [L.rRod, -L.rodHalfLen],
    [L.rRod, L.rodHalfLen],
    [0, L.rodHalfLen]
  ], lodSeg(14, 10));

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rRod * 1.15, 0],
    [L.rFinial * 0.92, 0.008 * S],
    [L.rRod * 0.96, 0.016 * S],
    [L.rFinial, 0.030 * S],
    [L.rFinial * 0.72, 0.044 * S],
    [L.rRod * 0.45, 0.052 * S],
    [0, 0.056 * S]
  ], lodSeg(16, 10)));

  const rollBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.013 * S],
    [L.rRoll + 0.005 * S, -0.013 * S],
    [L.rRoll + 0.008 * S, -0.006 * S],
    [L.rRoll + 0.008 * S, 0.006 * S],
    [L.rRoll + 0.005 * S, 0.013 * S],
    [0, 0.013 * S]
  ], lodSeg(18, 10)));

  const curlLipGeo = makeRoundedBox(0.034 * S, 0.014 * S, L.sheetD * 0.96, 0.005 * S, {
    segments: 1,
    smoothness: 2.3
  });

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const rollMesh = markNamedPart(makeMesh(`scroll_roll_${sideTag}`, rollGeo, matParchment));
    rollMesh.rotation.x = Math.PI * 0.5;
    rollMesh.position.set(sx * L.rollX, L.rRoll, 0);
    animGroup.add(rollMesh);

    const rodMesh = markNamedPart(makeMesh(`roller_rod_${sideTag}`, rodGeo, matWood));
    rodMesh.rotation.x = Math.PI * 0.5;
    rodMesh.position.set(sx * L.rollX, L.rRoll, 0);
    animGroup.add(rodMesh);

    const curlLip = makeMesh(`scroll_curl_lip_${sideTag}`, curlLipGeo, matRollInner);
    curlLip.position.set(sx * (L.sheetHalfW - 0.006 * S), L.sheetTopY + 0.004 * S, 0);
    curlLip.rotation.z = sx * 0.34;
    animGroup.add(curlLip);

    for (const [endTag, sz] of [['f', 1], ['b', -1]]) {
      const finial = makeMesh(`roller_finial_${sideTag}_${endTag}`, finialGeo, matBrass);
      finial.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      finial.position.set(sx * L.rollX, L.rRoll, sz * (L.rodHalfLen - 0.004 * S));
      animGroup.add(finial);

      const spiral = makeMesh(`scroll_spiral_${sideTag}_${endTag}`, spiralRingGeo, matRollInner);
      spiral.position.set(sx * L.rollX, L.rRoll, sz * (rollHalf + 0.002 * S));
      animGroup.add(spiral);

      const band = makeMesh(`scroll_brass_band_${sideTag}_${endTag}`, rollBandGeo, matBrass);
      band.rotation.x = Math.PI * 0.5;
      band.position.set(sx * L.rollX, L.rRoll, sz * (L.sheetHalfD * 0.68));
      animGroup.add(band);
    }
  }
  rollGeo.dispose();
  spiralRingGeo.dispose();
  rodGeo.dispose();
  finialGeo.dispose();
  rollBandGeo.dispose();
  curlLipGeo.dispose();

  // Asymmetric leather tie-strap wrapped around right roll
  const tiePts = [];
  const tieSteps = 14;
  for (let i = 0; i < tieSteps; i++) {
    const a = (i / tieSteps) * Math.PI * 2;
    const rx = -L.rollX + Math.cos(a) * (L.rRoll + 0.007 * S);
    const ry = L.rRoll + Math.sin(a) * (L.rRoll + 0.007 * S);
    tiePts.push([rx, ry, -0.025 * S + Math.sin(a) * 0.008 * S]);
  }
  const tieStrapGeo = makeTaperedTube(tiePts, 0.007 * S, 20, 6, { closed: true, profile: 'strap', aspect: 2.1 });
  const tieStrap = markNamedPart(makeMesh('scroll_leather_tie', tieStrapGeo, matLeather));
  animGroup.add(tieStrap);
  tieStrapGeo.dispose();

  // ---- Hero 512x384 Nautical Chart Surface Decal ----
  const matChartDecal = makeCanvasDecal('mat_nautical_chart_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.mapSea;
    ctx2d.fillRect(0, 0, w, h);

    // Subtle aged parchment vignette
    const grad = ctx2d.createRadialGradient(w * 0.5, h * 0.5, h * 0.18, w * 0.5, h * 0.5, w * 0.62);
    grad.addColorStop(0, 'rgba(255,250,235,0.16)');
    grad.addColorStop(1, 'rgba(72,48,22,0.22)');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    // Outer double graduation border
    ctx2d.strokeStyle = pal.mapInk;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);

    // Alternating degree ticks along border
    ctx2d.fillStyle = pal.mapInk;
    for (let x = 26; x < w - 32; x += 28) {
      if (Math.floor(x / 28) % 2 === 0) {
        ctx2d.fillRect(x, 16, 14, 10);
        ctx2d.fillRect(x, h - 26, 14, 10);
      }
    }
    for (let y = 26; y < h - 32; y += 26) {
      if (Math.floor(y / 26) % 2 === 0) {
        ctx2d.fillRect(16, y, 10, 13);
        ctx2d.fillRect(w - 26, y, 10, 13);
      }
    }

    // Rhumb lines radiating from compass center
    const cx = w * 0.34;
    const cy = h * 0.52;
    ctx2d.save();
    ctx2d.strokeStyle = 'rgba(61,43,26,0.24)';
    ctx2d.lineWidth = 1.2;
    for (let i = 0; i < 16; i++) {
      const ang = (i / 16) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(ang) * w * 0.72, cy + Math.sin(ang) * w * 0.72);
      ctx2d.stroke();
    }
    ctx2d.restore();

    // Stylized archipelago islands
    const drawIsland = (pts) => {
      ctx2d.beginPath();
      pts.forEach(([px, py], idx) => (idx === 0 ? ctx2d.moveTo(px, py) : ctx2d.lineTo(px, py)));
      ctx2d.closePath();
      ctx2d.fillStyle = pal.mapLand;
      ctx2d.fill();
      ctx2d.strokeStyle = pal.mapInk;
      ctx2d.lineWidth = 2.5;
      ctx2d.stroke();
    };
    drawIsland([[w * 0.58, h * 0.24], [w * 0.72, h * 0.20], [w * 0.80, h * 0.30], [w * 0.76, h * 0.44], [w * 0.64, h * 0.46], [w * 0.55, h * 0.36]]);
    drawIsland([[w * 0.14, h * 0.22], [w * 0.24, h * 0.18], [w * 0.28, h * 0.30], [w * 0.20, h * 0.38], [w * 0.12, h * 0.32]]);
    drawIsland([[w * 0.46, h * 0.68], [w * 0.58, h * 0.66], [w * 0.62, h * 0.78], [w * 0.50, h * 0.82], [w * 0.43, h * 0.76]]);

    // Mountain chevrons on main island
    ctx2d.strokeStyle = pal.mapInk;
    ctx2d.lineWidth = 2;
    for (const [mx, my] of [[w * 0.66, h * 0.30], [w * 0.71, h * 0.34], [w * 0.63, h * 0.36]]) {
      ctx2d.beginPath();
      ctx2d.moveTo(mx - 9, my + 6);
      ctx2d.lineTo(mx, my - 7);
      ctx2d.lineTo(mx + 9, my + 6);
      ctx2d.stroke();
    }

    // Dashed sea voyage route
    ctx2d.save();
    ctx2d.strokeStyle = pal.mapRoute;
    ctx2d.lineWidth = 4;
    ctx2d.setLineDash([10, 7]);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.24, h * 0.32);
    ctx2d.bezierCurveTo(w * 0.36, h * 0.44, w * 0.48, h * 0.58, w * 0.67, h * 0.38);
    ctx2d.stroke();
    ctx2d.restore();

    // Red X treasure cove marker
    const tx = w * 0.69;
    const ty = h * 0.37;
    ctx2d.strokeStyle = pal.mapRoute;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(tx - 10, ty - 10);
    ctx2d.lineTo(tx + 10, ty + 10);
    ctx2d.moveTo(tx + 10, ty - 10);
    ctx2d.lineTo(tx - 10, ty + 10);
    ctx2d.stroke();

    // Central maritime compass rose
    ctx2d.save();
    ctx2d.translate(cx - 56, cy - 56);
    drawCivilizationMotif(ctx2d, 112, 112, 'maritime_compass', {
      primaryColor: pal.mapInk,
      accentColor: pal.mapRoute,
      transparentBg: true
    });
    ctx2d.restore();

    // Cartouche title banner (upper-right safe margin)
    ctx2d.fillStyle = pal.parchment;
    ctx2d.fillRect(w * 0.64, h * 0.74, w * 0.26, h * 0.14);
    ctx2d.strokeStyle = pal.mapInk;
    ctx2d.lineWidth = 2.5;
    ctx2d.strokeRect(w * 0.64, h * 0.74, w * 0.26, h * 0.14);
    ctx2d.fillStyle = pal.mapInk;
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MARE VERDE', w * 0.77, h * 0.81, w * 0.22);
  }, { width: 512, height: 384, roughness: 0.84, metalness: 0.0 });

  mountSurfaceDecal('chart_map_decal', sheetMesh, matChartDecal, [L.sheetW * 0.90, L.sheetD * 0.88], {
    face: '+y',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // ---- Secondary: Brass Navigator's Pocket Compass (Front-Right Corner) ----
  const compassCaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCompass * 0.92, 0],
    [L.rCompass, 0.008 * S],
    [L.rCompass, L.compassH * 0.78],
    [L.rCompass * 0.90, L.compassH],
    [0, L.compassH]
  ], lodSeg(22, 14)));
  const compassBody = markNamedPart(makeMesh('brass_pocket_compass', compassCaseGeo, matBrass));
  compassBody.position.set(L.compassX, L.sheetTopY - 0.002 * S, L.compassZ);
  animGroup.add(compassBody);
  compassCaseGeo.dispose();

  const compassBezelGeo = new THREE.TorusGeometry(L.rCompass * 0.88, 0.007 * S, 8, lodSeg(20, 12));
  const compassBezel = makeMesh('compass_bezel_ring', compassBezelGeo, matBrass);
  compassBezel.rotation.x = Math.PI * 0.5;
  compassBezel.position.set(L.compassX, L.sheetTopY + L.compassH - 0.001 * S, L.compassZ);
  animGroup.add(compassBezel);
  compassBezelGeo.dispose();

  const compassBailGeo = new THREE.TorusGeometry(0.017 * S, 0.0045 * S, 6, 12);
  const compassBail = makeMesh('compass_bail_loop', compassBailGeo, matBrass);
  compassBail.rotation.x = Math.PI * 0.5;
  compassBail.position.set(L.compassX, L.sheetTopY + L.compassH * 0.48, L.compassZ - L.rCompass - 0.012 * S);
  animGroup.add(compassBail);
  compassBailGeo.dispose();

  const matCompassDial = makeCanvasDecal('mat_compass_dial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F1E1';
    ctx2d.fillRect(0, 0, w, h);
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      primaryColor: '#1F2937',
      accentColor: '#C93B4B',
      transparentBg: true
    });
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('N', w * 0.5, h * 0.16, w * 0.25);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.08 });

  const dialDiam = L.rCompass * 1.60;
  mountSurfaceDecal('compass_dial_face', compassBody, matCompassDial, [dialDiam, dialDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const compassGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)));
  const compassGem = markNamedPart(makeMesh('compass_center_gem', compassGemGeo, matGem, false));
  compassGem.position.set(L.compassX, L.sheetTopY + L.compassH + 0.006 * S, L.compassZ);
  animGroup.add(compassGem);
  compassGemGeo.dispose();

  const compassGlassGeo = makeLatheProfile([
    [0, 0],
    [L.rCompass * 0.84, 0],
    [L.rCompass * 0.72, 0.008 * S],
    [L.rCompass * 0.36, 0.013 * S],
    [0, 0.014 * S]
  ], lodSeg(18, 10));
  const compassGlass = makeMesh('compass_glass_dome', compassGlassGeo, matGlass, false);
  compassGlass.position.set(L.compassX, L.sheetTopY + L.compassH + 0.001 * S, L.compassZ);
  animGroup.add(compassGlass);
  compassGlassGeo.dispose();

  // ---- Secondary: Embossed Wax Seal & Ribbons (Front-Left Corner) ----
  const ribbonPts = [
    [-0.014 * S, 0],
    [0.014 * S, 0],
    [0.016 * S, 0.088 * S],
    [0, 0.072 * S],
    [-0.016 * S, 0.088 * S]
  ];
  const ribbonGeo = makeBeveledExtrude(ribbonPts, 0.004 * S, 0.0015 * S, {
    axis: 'y',
    cornerRadius: 0.002 * S,
    bevelSegments: 1
  });
  const ribbon1 = makeMesh('wax_seal_ribbon_a', ribbonGeo, matRibbon);
  ribbon1.position.set(L.waxX, L.sheetTopY + 0.003 * S, L.waxZ);
  ribbon1.rotation.y = 0.55;
  animGroup.add(ribbon1);

  const ribbon2 = makeMesh('wax_seal_ribbon_b', ribbonGeo, matRibbon);
  ribbon2.position.set(L.waxX, L.sheetTopY + 0.007 * S, L.waxZ);
  ribbon2.rotation.y = 1.08;
  animGroup.add(ribbon2);
  ribbonGeo.dispose();

  const waxGeo = makeLatheProfile([
    [0, 0],
    [L.rWax, 0],
    [L.rWax * 1.04, 0.007 * S],
    [L.rWax * 0.92, 0.014 * S],
    [L.rWax * 0.74, 0.011 * S],
    [L.rWax * 0.55, 0.015 * S],
    [0, 0.016 * S]
  ], lodSeg(18, 12));
  const waxSeal = markNamedPart(makeMesh('nautical_wax_seal', waxGeo, matWax));
  waxSeal.position.set(L.waxX, L.sheetTopY + 0.005 * S, L.waxZ);
  animGroup.add(waxSeal);
  waxGeo.dispose();

  // ---- Structure Toggle 1: Brass Drafting Dividers & Waypoint Pins ----
  if (L.hasNavigationTools) {
    const divX = -L.sheetHalfW * 0.44;
    const divZ = -L.sheetHalfD * 0.36;
    const divY = L.sheetTopY + 0.011 * S;

    const hingeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.007 * S],
      [0.018 * S, -0.007 * S],
      [0.020 * S, 0],
      [0.018 * S, 0.007 * S],
      [0, 0.007 * S]
    ], lodSeg(14, 10)));
    const divHinge = markNamedPart(makeMesh('drafting_dividers_hinge', hingeGeo, matBrass));
    divHinge.position.set(divX, divY, divZ);
    animGroup.add(divHinge);
    hingeGeo.dispose();

    const legMidA = [divX + 0.12 * S, divY - 0.002 * S, divZ + 0.055 * S];
    const legTipA = [divX + 0.165 * S, L.sheetTopY + 0.003 * S, divZ + 0.075 * S];
    const legMidB = [divX + 0.095 * S, divY - 0.002 * S, divZ + 0.125 * S];
    const legTipB = [divX + 0.132 * S, L.sheetTopY + 0.003 * S, divZ + 0.165 * S];

    makeStrutBetween('dividers_leg_a', [divX, divY, divZ], legMidA, [0.007 * S, 0.005 * S], matBrass, {
      embed: 0.006 * S, radialSeg: 8, parent: animGroup
    });
    makeStrutBetween('dividers_tip_a', legMidA, legTipA, [0.0045 * S, 0.0018 * S], matSteel, {
      embed: 0.004 * S, radialSeg: 8, parent: animGroup
    });
    makeStrutBetween('dividers_leg_b', [divX, divY, divZ], legMidB, [0.007 * S, 0.005 * S], matBrass, {
      embed: 0.006 * S, radialSeg: 8, parent: animGroup
    });
    makeStrutBetween('dividers_tip_b', legMidB, legTipB, [0.0045 * S, 0.0018 * S], matSteel, {
      embed: 0.004 * S, radialSeg: 8, parent: animGroup
    });

    // 2 Chart Waypoint Pins planted into harbor & island coordinates
    const pinStemGeo = makeLatheProfile([
      [0, 0],
      [0.003 * S, 0],
      [0.0045 * S, 0.018 * S],
      [0.011 * S, 0.024 * S],
      [0.008 * S, 0.032 * S],
      [0, 0.034 * S]
    ], lodSeg(12, 8));
    const pinGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));

    for (const [pIdx, px, pz] of [
      [1, L.sheetW * 0.17, -L.sheetD * 0.11],
      [2, -L.sheetW * 0.24, -L.sheetD * 0.16]
    ]) {
      const pinStem = makeMesh(`waypoint_pin_stem_${pIdx}`, pinStemGeo, matBrass);
      pinStem.position.set(px, L.sheetTopY - 0.003 * S, pz);
      animGroup.add(pinStem);

      const pinGem = markNamedPart(makeMesh(`waypoint_pin_gem_${pIdx}`, pinGemGeo, matGem, false));
      pinGem.position.set(px, L.sheetTopY + 0.038 * S, pz);
      animGroup.add(pinGem);
    }
    pinStemGeo.dispose();
    pinGemGeo.dispose();
  }

  // ---- Structure Toggle 2: Collapsible Brass & Leather Spyglass Behind Scroll ----
  if (L.hasSpyglass) {
    const spyHalf = L.spyLen * 0.5;
    const spyTubeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -spyHalf],
      [L.rSpyMax * 0.56, -spyHalf],
      [L.rSpyMax * 0.62, -spyHalf + 0.018 * S],
      [L.rSpyMax * 0.54, -spyHalf + 0.024 * S],
      [L.rSpyMax * 0.54, -spyHalf * 0.34],
      [L.rSpyMax * 0.74, -spyHalf * 0.30],
      [L.rSpyMax * 0.74, spyHalf * 0.18],
      [L.rSpyMax * 0.92, spyHalf * 0.22],
      [L.rSpyMax * 0.92, spyHalf - 0.026 * S],
      [L.rSpyMax * 1.04, spyHalf - 0.018 * S],
      [L.rSpyMax * 1.04, spyHalf],
      [0, spyHalf]
    ], lodSeg(18, 12)));
    const spyMesh = markNamedPart(makeMesh('brass_spyglass_body', spyTubeGeo, matBrass));
    spyMesh.rotation.z = -Math.PI * 0.5;
    spyMesh.position.set(0, L.spyCenterY, L.spyZ);
    animGroup.add(spyMesh);
    spyTubeGeo.dispose();

    const gripGeo = makeLatheProfile([
      [0, spyHalf * 0.24],
      [L.rSpyMax * 0.96, spyHalf * 0.24],
      [L.rSpyMax * 0.96, spyHalf - 0.030 * S],
      [0, spyHalf - 0.030 * S]
    ], lodSeg(16, 10));
    const spyGrip = markNamedPart(makeMesh('spyglass_leather_grip', gripGeo, matLeather));
    spyGrip.rotation.z = -Math.PI * 0.5;
    spyGrip.position.set(0, L.spyCenterY, L.spyZ);
    animGroup.add(spyGrip);
    gripGeo.dispose();

    const lensGeo = makeLatheProfile([
      [0, 0],
      [L.rSpyMax * 0.86, 0],
      [L.rSpyMax * 0.55, 0.006 * S],
      [0, 0.008 * S]
    ], lodSeg(16, 10));
    const spyLens = makeMesh('spyglass_objective_lens', lensGeo, matGlass, false);
    spyLens.rotation.z = -Math.PI * 0.5;
    spyLens.position.set(spyHalf + 0.001 * S, L.spyCenterY, L.spyZ);
    animGroup.add(spyLens);
    lensGeo.dispose();

    const chockGeo = makeRoundedBox(0.034 * S, 0.026 * S, L.rSpyMax * 2.1, 0.006 * S, {
      segments: 1,
      smoothness: 2.4
    });
    for (const [cIdx, cx] of [[1, -spyHalf * 0.45], [2, spyHalf * 0.48]]) {
      const chock = makeMesh(`spyglass_wood_cradle_${cIdx}`, chockGeo, matWood);
      chock.position.set(cx, 0.013 * S, L.spyZ);
      animGroup.add(chock);
    }
    chockGeo.dispose();
  }

  // ---- Sockets & Colliders ----
  addSocket('top_stack', animGroup, [0, L.sheetTopY + 0.003 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.waxX, L.sheetTopY + 0.020 * S, L.waxZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_nautical_chart_scroll',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}