// Asset: bakery_deck_oven | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Commercial multi-deck bakery oven with hinged viewing doors, sliding proofer tray, and optional exhaust hood.
export const meta = {
  id: 'bakery_deck_oven',
  name: 'Artisan Bakery Deck Oven',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'baking_station', 'customizable_colorway'],
  sceneTags: ['bakery', 'oven', 'kitchen', 'retail_shop', 'commercial', 'artisan', 'bread', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top center of oven crown or hood shelf for bread baskets, proofing bowls, or signage',
    interior_socket: 'Inside primary baking hearth deck for bread loaves, baking trays, or pastry sheets',
    slot_1: 'Inside pull-out lower proofer tray for dough pans or baking sheets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_brass',
      options: ['artisan_brass', 'bistro_enamel', 'industrial_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ovenWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.15,
      max: 1.80,
      step: 0.05
    },
    deckTiers: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasExhaustHood: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Double Deck',
      values: { colorway: 'artisan_brass', accentColor: '', ovenWidth: 1.45, deckTiers: 2, hasExhaustHood: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Single Deck',
      values: { colorway: 'industrial_steel', accentColor: '', ovenWidth: 1.15, deckTiers: 1, hasExhaustHood: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Triple Bakery Stack',
      values: { colorway: 'bistro_enamel', accentColor: '', ovenWidth: 1.80, deckTiers: 3, hasExhaustHood: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Pre-Dawn Baking Shift',
      values: { colorway: 'artisan_brass', accentColor: '#FF9E2C', ovenWidth: 1.50, deckTiers: 2, hasExhaustHood: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Hoodless Bistro Trio',
      values: { colorway: 'bistro_enamel', accentColor: '#00E5FF', ovenWidth: 1.40, deckTiers: 3, hasExhaustHood: false, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'bakery_pastry_display_case',
    'artisan_dough_mixer',
    'wooden_bread_cooling_rack',
    'bakery_checkout_counter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_brass', 'bistro_enamel', 'industrial_steel'], 'artisan_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ovenWidth = clamp(options.ovenWidth, 1.15, 1.80, 1.45);
  const deckTiers = clampInt(options.deckTiers, 1, 3, 2);
  const hasExhaustHood = options.hasExhaustHood !== undefined ? Boolean(options.hasExhaustHood) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, ovenWidth, deckTiers, hasExhaustHood, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    artisan_brass:    { body: '#3B424D', steel: '#C2CCD6', brass: '#D4A24C', iron: '#2A3038', wood: '#8B5A32', glow: '#FF9E2C' },
    bistro_enamel:    { body: '#A8323E', steel: '#D8DFE6', brass: '#E2B454', iron: '#2D3138', wood: '#6E4726', glow: '#FF8C2A' },
    industrial_steel: { body: '#6D7784', steel: '#B8C4D0', brass: '#9AA6B4', iron: '#2E343D', wood: '#5A3A22', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = 1.0;
  const ovenW = ovenWidth * S;
  const ovenD = 0.88 * S;
  const legH = 0.14 * S;
  const standH = 0.46 * S;
  const standTopY = legH + standH;
  const deckH = 0.34 * S;
  const decksTopY = standTopY + deckTiers * deckH;
  const crownH = 0.056 * S;
  const crownTopY = decksTopY + crownH;
  const hoodH = hasExhaustHood ? 0.30 * S : 0.0;
  const topSurfaceY = hasExhaustHood ? crownTopY + hoodH : crownTopY;

  const ctrlW = 0.25 * S;
  const chamberW = ovenW - ctrlW - 0.012 * S;
  const chamberCenterX = -ctrlW * 0.5 - 0.006 * S;
  const ctrlCenterX = ovenW * 0.5 - ctrlW * 0.5;
  const drawerW = ovenW - 0.12 * S;
  const drawerH = 0.105 * S;
  const drawerD = ovenD * 0.68;
  const drawerStroke = 0.28 * S;
  const rDial = 0.044 * S;
  const rKnob = 0.019 * S;
  const rFlue = 0.088 * S;

  const L = strictLayout({
    S, ovenW, ovenD, legH, standH, standTopY, deckH, decksTopY,
    crownH, crownTopY, hoodH, topSurfaceY,
    ctrlW, chamberW, chamberCenterX, ctrlCenterX,
    drawerW, drawerH, drawerD, drawerStroke,
    rDial, rKnob, rFlue, deckTiers, hasExhaustHood
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_oven_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.16, hdrMetalness: 0.32, microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_oven_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_oven_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_oven_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
  });
  const matStone = makeMat('mat_oven_stone', 'stone_mineral', {
    color: '#C7B89E', roughness: 0.90, metalness: 0.02, microKind: 'stone'
  });
  const matWood = makeMat('mat_oven_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matBread = makeMat('mat_oven_bread', 'organic_skin', {
    color: '#C9833C', roughness: 0.78, metalness: 0.02, microKind: 'cork'
  });
  const matRubber = makeMat('mat_oven_rubber', 'secondary_trim', {
    color: '#23262C', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_oven_glass', 'glass_clear', {
    color: '#B8D8E8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_oven_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_brass;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_oven_body) matByName.mat_oven_body.color.set(p.body);
    if (matByName.mat_oven_steel) matByName.mat_oven_steel.color.set(p.steel);
    if (matByName.mat_oven_brass) matByName.mat_oven_brass.color.set(p.brass);
    if (matByName.mat_oven_iron) matByName.mat_oven_iron.color.set(p.iron);
    if (matByName.mat_oven_wood) matByName.mat_oven_wood.color.set(p.wood);
    if (matByName.mat_oven_glow) {
      matByName.mat_oven_glow.color.set(g);
      setDayEmissive(matByName.mat_oven_glow, g, 0.35);
      setNightEmissive(matByName.mat_oven_glow, g, 1.55);
    }
  });

  const matDialDecal = makeCanvasDecal('mat_oven_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
    ctx2d.fillStyle = '#FAF3E3';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3B424D';
    ctx2d.lineWidth = 5;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, -0.35, 0.65);
    ctx2d.stroke();
    for (let t = 0; t <= 8; t++) {
      const a = Math.PI * 0.78 + (t / 8) * Math.PI * 1.44;
      ctx2d.strokeStyle = '#2A3038';
      ctx2d.lineWidth = t % 2 === 0 ? 4 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.66, cy + Math.sin(a) * r * 0.66);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.84, cy + Math.sin(a) * r * 0.84);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2A3038';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('230°C', cx, cy + r * 0.50, w * 0.58);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.52, cy - r * 0.30);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.08 });

  const matBrandDecal = makeCanvasDecal('mat_oven_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5E4B8';
    ctx2d.font = 'bold 42px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOULANGERIE · DECK', w * 0.5, h * 0.44, w - 48);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('ARTISAN HEARTH SERIES', w * 0.5, h * 0.74, w - 64);
  }, { width: 512, height: 128, roughness: 0.30, metalness: 0.24 });

  // 1. Heavy-duty leveling legs + lower proofer / sheet-pan stand
  const legGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.036 * S, 0.022 * S], [0.026 * S, 0.028 * S],
    [0.028 * S, L.legH + 0.018 * S], [0, L.legH + 0.018 * S]
  ], 12);
  const footPadGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.042 * S, 0.018 * S], [0.037 * S, 0.024 * S], [0, 0.024 * S]
  ], 12);
  const legOffX = L.ovenW * 0.5 - 0.085 * S;
  const legOffZ = L.ovenD * 0.5 - 0.085 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const leg = markNamedPart(makeMesh(`oven_leg_${tag}`, legGeo, matSteel));
      leg.position.set(sx * legOffX, 0, sz * legOffZ);
      const pad = makeMesh(`oven_foot_${tag}`, footPadGeo, matRubber);
      pad.position.set(sx * legOffX, 0, sz * legOffZ);
      animGroup.add(leg, pad);
    }
  }
  legGeo.dispose();
  footPadGeo.dispose();

  const standGeo = makeRecessedPanel(L.ovenW, L.standH, L.ovenD, 0.044 * S, L.ovenD * 0.74, 0.014 * S, { upAxis: '+z' });
  const standMesh = markNamedPart(makeMesh('oven_base_stand', standGeo, matBody));
  standMesh.position.set(0, L.legH + L.standH * 0.5, 0);
  animGroup.add(standMesh);
  standGeo.dispose();

  const shelfGeo = makeRoundedBox(L.ovenW - 0.11 * S, 0.022 * S, L.ovenD * 0.66, 0.006 * S, 1, 2.6);
  const shelfMesh = makeMesh('oven_pan_shelf', shelfGeo, matSteel);
  shelfMesh.position.set(0, L.legH + 0.16 * S, 0.04 * S);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  const sheetPanGeo = makeRecessedPanel(L.ovenW * 0.38, 0.024 * S, L.ovenD * 0.48, 0.014 * S, 0.016 * S, 0.004 * S, { upAxis: '+y' });
  for (const [pIdx, px, py] of [[1, -L.ovenW * 0.22, L.legH + 0.184 * S], [2, L.ovenW * 0.20, L.legH + 0.184 * S], [3, -L.ovenW * 0.22, L.legH + 0.214 * S]]) {
    const pan = makeMesh(`oven_sheet_pan_${pIdx}`, sheetPanGeo, matIron);
    pan.position.set(px, py, 0.05 * S);
    pan.rotation.y = (rand() - 0.5) * 0.05;
    animGroup.add(pan);
  }
  sheetPanGeo.dispose();

  // Pull-out lower proofer / crumb drawer (prismatic_slide)
  const drawerY = L.legH + L.standH - 0.095 * S;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_proofer_pivot', animGroup, [0, drawerY, L.ovenD * 0.5 - 0.018 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_proofer_offset', { pos: [0, 0, openAmount * L.drawerStroke * 0.65] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.72, 0.005 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('oven_proofer_tray', drawerBoxGeo, matSteel));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5 - 0.006 * S);
  drawerBoxGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.008 * S, 2, smoothVal));
  const drawerFront = makeMesh('oven_proofer_front', drawerFrontGeo, matSteel);
  drawerFront.position.set(0, 0, 0.012 * S);
  drawerFrontGeo.dispose();

  const drawerHandleGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.010 * S, 0.26 * S], [0, 0.26 * S]], 10);
  const drawerHandle = makeMesh('oven_proofer_handle', drawerHandleGeo, matBrass);
  drawerHandle.rotation.z = -Math.PI * 0.5;
  drawerHandle.position.set(-0.13 * S, 0, 0.044 * S);
  drawerHandleGeo.dispose();
  makeStrutBetween('oven_proofer_standoff_l', [-0.10 * S, 0, 0.018 * S], [-0.10 * S, 0, 0.044 * S], 0.007 * S, matBrass, { parent: drawerOff, embed: 0.006 * S });
  makeStrutBetween('oven_proofer_standoff_r', [0.10 * S, 0, 0.018 * S], [0.10 * S, 0, 0.044 * S], 0.007 * S, matBrass, { parent: drawerOff, embed: 0.006 * S });
  drawerOff.add(drawerBox, drawerFront, drawerHandle);

  // 2. Stacked Baking Deck Chambers + Control Columns + Hinged Viewing Doors
  const chamberGeo = makeRecessedPanel(L.chamberW, L.deckH - 0.008 * S, L.ovenD, 0.036 * S, L.ovenD * 0.68, 0.012 * S, { upAxis: '+z' });
  const ctrlGeo = makeRecessedPanel(L.ctrlW, L.deckH - 0.008 * S, L.ovenD - 0.012 * S, 0.022 * S, 0.024 * S, 0.010 * S, { upAxis: '+z' });
  const stoneGeo = makeRoundedBox(L.chamberW - 0.095 * S, 0.026 * S, L.ovenD * 0.58, 0.006 * S, 1, 2.6);
  const trayGeo = makeRoundedBox(L.chamberW - 0.16 * S, 0.010 * S, L.ovenD * 0.44, 0.004 * S, 1, 2.6);
  const dialBezelGeo = makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial * 1.04, 0.012 * S], [L.rDial * 0.94, 0.022 * S], [0, 0.022 * S]
  ], 16);
  const knobGeo = makeLatheProfile([
    [0, 0], [L.rKnob, 0], [L.rKnob * 0.96, 0.018 * S], [L.rKnob * 0.78, 0.024 * S], [0, 0.024 * S]
  ], 12);
  const ledGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.032 * S, 0.032 * S, 0.006 * S, 1, 2.8));

  const doorW = L.chamberW - 0.036 * S;
  const doorH = L.deckH - 0.052 * S;
  const doorT = 0.028 * S;
  const railH = 0.044 * S;
  const stileW = 0.054 * S;
  const winW = doorW - stileW * 2;
  const winH = doorH - railH * 2;

  const doorBotRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, railH, doorT, 0.008 * S, 2, smoothVal));
  const doorTopRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, railH, doorT, 0.008 * S, 2, smoothVal));
  const doorStileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, winH, doorT - 0.004 * S, 0.007 * S, 2, smoothVal));
  const doorGlassGeo = makeRoundedBox(winW + 0.008 * S, winH + 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.6);
  const doorHandleBarGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0], [0.014 * S, doorW * 0.72], [0, doorW * 0.72]
  ], 10);
  const loafGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.6, scaleX: 1.55, scaleY: 0.68, scaleZ: 0.95, seed: 14 });

  for (let i = 0; i < L.deckTiers; i++) {
    const idx = i + 1;
    const deckBotY = L.standTopY + i * L.deckH;
    const deckMidY = deckBotY + L.deckH * 0.5;

    const chamber = markNamedPart(makeMesh(`oven_chamber_deck_${idx}`, chamberGeo, matBody));
    chamber.position.set(L.chamberCenterX, deckMidY, 0);
    animGroup.add(chamber);

    const ctrl = markNamedPart(makeMesh(`oven_control_deck_${idx}`, ctrlGeo, matSteel));
    ctrl.position.set(L.ctrlCenterX, deckMidY, -0.006 * S);
    animGroup.add(ctrl);

    // Refractory hearth stone + baking tray + artisan sourdough loaves + radiant heating tubes
    const stone = makeMesh(`oven_hearth_stone_${idx}`, stoneGeo, matStone);
    stone.position.set(L.chamberCenterX, deckBotY + 0.048 * S, 0.04 * S);
    const tray = makeMesh(`oven_baking_tray_${idx}`, trayGeo, matIron);
    tray.position.set(L.chamberCenterX, deckBotY + 0.068 * S, 0.06 * S);
    animGroup.add(stone, tray);

    const loafCount = L.ovenW >= 1.55 ? 3 : 2;
    const loafSpan = L.chamberW * 0.56;
    for (let b = 0; b < loafCount; b++) {
      const frac = loafCount === 1 ? 0 : (b / (loafCount - 1) - 0.5);
      const loaf = makeMesh(`oven_loaf_d${idx}_${b + 1}`, loafGeo, matBread);
      loaf.position.set(L.chamberCenterX + frac * loafSpan, deckBotY + 0.112 * S, 0.06 * S + (rand() - 0.5) * 0.03 * S);
      loaf.rotation.set(0, (rand() - 0.5) * 0.16, 0);
      animGroup.add(loaf);
    }

    for (const [cIdx, cz] of [[1, -0.04 * S], [2, 0.14 * S]]) {
      makeStrutBetween(
        `oven_heat_coil_d${idx}_${cIdx}`,
        [L.chamberCenterX - L.chamberW * 0.36, deckBotY + L.deckH - 0.056 * S, cz],
        [L.chamberCenterX + L.chamberW * 0.36, deckBotY + L.deckH - 0.056 * S, cz],
        0.009 * S, matGlow, { parent: animGroup, embed: 0.01 * S, shadow: false }
      );
    }

    // Control column instruments: circular temperature dial + twin thermostat knobs + indicator LED
    const dialBezel = makeMesh(`oven_dial_bezel_${idx}`, dialBezelGeo, matBrass);
    dialBezel.rotation.x = Math.PI * 0.5;
    dialBezel.position.set(L.ctrlCenterX, deckMidY + 0.064 * S, L.ovenD * 0.5 - 0.032 * S);
    animGroup.add(dialBezel);

    mountSurfaceDecal(`oven_dial_face_${idx}`, dialBezel, matDialDecal, [L.rDial * 1.66, L.rDial * 1.66], {
      face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    for (const [kIdx, kx] of [[1, -0.046 * S], [2, 0.046 * S]]) {
      const knob = makeMesh(`oven_knob_d${idx}_${kIdx}`, knobGeo, matIron);
      knob.rotation.x = Math.PI * 0.5;
      knob.position.set(L.ctrlCenterX + kx, deckMidY - 0.064 * S, L.ovenD * 0.5 - 0.032 * S);
      animGroup.add(knob);
    }

    const led = makeMesh(`oven_status_led_${idx}`, ledGeo, matGlow, false);
    led.position.set(L.ctrlCenterX, deckMidY - 0.008 * S, L.ovenD * 0.5 - 0.022 * S);
    animGroup.add(led);

    // Bottom-hinged pull-down oven viewing door (opens forward around +X)
    const doorPivot = markNamedPart(mountPivotAtLocal(`door_deck_${idx}_pivot`, animGroup, [L.chamberCenterX, deckBotY + 0.026 * S, L.ovenD * 0.5 + 0.010 * S], {
      role: 'oven_door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 86] },
      defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, `door_deck_${idx}_offset`, { rot: [openAmount * 1.38, 0, 0] });

    const botRail = makeMesh(`oven_door_bot_${idx}`, doorBotRailGeo, matSteel);
    botRail.position.set(0, railH * 0.5, 0.010 * S);
    const topRail = makeMesh(`oven_door_top_${idx}`, doorTopRailGeo, matSteel);
    topRail.position.set(0, doorH - railH * 0.5, 0.010 * S);
    const stileL = makeMesh(`oven_door_stile_l_${idx}`, doorStileGeo, matSteel);
    stileL.position.set(doorW * 0.5 - stileW * 0.5, doorH * 0.5, 0.010 * S);
    const stileR = makeMesh(`oven_door_stile_r_${idx}`, doorStileGeo, matSteel);
    stileR.position.set(-doorW * 0.5 + stileW * 0.5, doorH * 0.5, 0.010 * S);
    const glassPane = makeMesh(`oven_door_glass_${idx}`, doorGlassGeo, matGlass, false);
    glassPane.position.set(0, doorH * 0.5, 0.008 * S);

    const handleBar = makeMesh(`oven_door_handle_${idx}`, doorHandleBarGeo, matWood);
    handleBar.rotation.z = -Math.PI * 0.5;
    handleBar.position.set(-doorW * 0.36, doorH - railH * 0.5, 0.062 * S);
    makeStrutBetween(`oven_door_standoff_l_${idx}`, [-doorW * 0.30, doorH - railH * 0.5, 0.020 * S], [-doorW * 0.30, doorH - railH * 0.5, 0.062 * S], 0.009 * S, matBrass, { parent: doorOff, embed: 0.008 * S });
    makeStrutBetween(`oven_door_standoff_r_${idx}`, [doorW * 0.30, doorH - railH * 0.5, 0.020 * S], [doorW * 0.30, doorH - railH * 0.5, 0.062 * S], 0.009 * S, matBrass, { parent: doorOff, embed: 0.008 * S });

    for (const sx of [-1, 1]) {
      const knuckle = makeMesh(`oven_hinge_d${idx}_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matBrass);
      knuckle.position.set(sx * (doorW * 0.44), 0.008 * S, -0.004 * S);
      doorOff.add(knuckle);
    }

    doorOff.add(botRail, topRail, stileL, stileR, glassPane, handleBar);
  }

  chamberGeo.dispose(); ctrlGeo.dispose(); stoneGeo.dispose(); trayGeo.dispose();
  dialBezelGeo.dispose(); knobGeo.dispose(); ledGeo.dispose(); hingeKnuckleGeo.dispose();
  doorBotRailGeo.dispose(); doorTopRailGeo.dispose(); doorStileGeo.dispose();
  doorGlassGeo.dispose(); doorHandleBarGeo.dispose(); loafGeo.dispose();

  // 3. Top Insulated Crown + Optional Commercial Exhaust Canopy Hood
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ovenW + 0.026 * S, L.crownH, L.ovenD + 0.026 * S, 0.014 * S, 2, smoothVal));
  const crownMesh = markNamedPart(makeMesh('oven_top_crown', crownGeo, matSteel));
  crownMesh.position.set(0, L.decksTopY + L.crownH * 0.5, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.095 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  if (L.hasExhaustHood) {
    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ovenW + 0.044 * S, L.hoodH, L.ovenD + 0.16 * S, 0.022 * S, 2, 2.4, 0.84));
    const hoodMesh = markNamedPart(makeMesh('oven_exhaust_hood', hoodGeo, matSteel));
    hoodMesh.position.set(0, L.crownTopY + L.hoodH * 0.5 - 0.008 * S, 0.068 * S);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const hoodBandGeo = makeRoundedBox(L.ovenW + 0.056 * S, 0.036 * S, L.ovenD + 0.172 * S, 0.010 * S, 1, 2.8);
    const hoodBand = makeMesh('oven_hood_brass_band', hoodBandGeo, matBrass);
    hoodBand.position.set(0, L.crownTopY + 0.022 * S, 0.068 * S);
    animGroup.add(hoodBand);
    hoodBandGeo.dispose();

    const hoodLightGeo = makeRoundedBox(L.chamberW * 0.72, 0.014 * S, 0.034 * S, 0.004 * S, 1, 2.6);
    const hoodLight = makeMesh('oven_hood_worklight', hoodLightGeo, matGlow, false);
    hoodLight.position.set(L.chamberCenterX, L.crownTopY + 0.004 * S, L.ovenD * 0.5 + 0.068 * S);
    animGroup.add(hoodLight);
    hoodLightGeo.dispose();

    const plaqueMesh = markNamedPart(makeMesh('oven_brand_plaque', plaqueGeo, matBrass));
    mountOnBounds(plaqueMesh, hoodMesh, '+z', 0.003 * S, [0, 0.01 * S, 0], animGroup);
    mountSurfaceDecal('oven_brand_decal', plaqueMesh, matBrandDecal, [0.42 * S, 0.078 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Asymmetric left-rear cylindrical flue chimney stack
    const flueGeo = makeLatheProfile([
      [0, 0], [L.rFlue * 1.24, 0], [L.rFlue * 1.24, 0.026 * S], [L.rFlue, 0.034 * S],
      [L.rFlue, 0.24 * S], [L.rFlue * 1.18, 0.246 * S], [L.rFlue * 1.18, 0.27 * S], [0, 0.27 * S]
    ], 16);
    const flue = markNamedPart(makeMesh('oven_exhaust_flue', flueGeo, matSteel));
    flue.position.set(-L.ovenW * 0.24, L.crownTopY + L.hoodH - 0.024 * S, -L.ovenD * 0.08);
    animGroup.add(flue);
    flueGeo.dispose();
  } else {
    // Hoodless alt silhouette: brass perimeter gallery rail + compact rear steam vent + crown plaque
    const railY = L.crownTopY + 0.062 * S;
    const rx = L.ovenW * 0.5 - 0.04 * S;
    const rz = L.ovenD * 0.5 - 0.04 * S;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        makeStrutBetween(`oven_rail_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [sx * rx, L.crownTopY - 0.006 * S, sz * rz], [sx * rx, railY, sz * rz], 0.009 * S, matBrass, { parent: animGroup, embed: 0.004 * S });
      }
      makeStrutBetween(`oven_rail_side_${sx > 0 ? 'l' : 'r'}`, [sx * rx, railY, -rz], [sx * rx, railY, rz], 0.008 * S, matBrass, { parent: animGroup, embed: 0.006 * S });
    }
    makeStrutBetween('oven_rail_back', [-rx, railY, -rz], [rx, railY, -rz], 0.008 * S, matBrass, { parent: animGroup, embed: 0.006 * S });

    const ventGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.056 * S, 0.085 * S], [0, 0.085 * S]], 14);
    const vent = makeMesh('oven_steam_vent', ventGeo, matSteel);
    vent.position.set(-L.ovenW * 0.24, L.crownTopY - 0.008 * S, -L.ovenD * 0.24);
    animGroup.add(vent);
    ventGeo.dispose();

    const smallPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.042 * S, 0.016 * S, 0.005 * S, 1, 2.8));
    const plaqueMesh = markNamedPart(makeMesh('oven_brand_plaque', smallPlaqueGeo, matBrass));
    mountOnBounds(plaqueMesh, crownMesh, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('oven_brand_decal', plaqueMesh, matBrandDecal, [0.33 * S, 0.036 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    smallPlaqueGeo.dispose();
  }
  plaqueGeo.dispose();

  // 4. Back 3/4 Service Detail: recessed rear hatch, cooling louvers, and copper/brass steam manifold
  const rearPanelH = L.deckTiers * L.deckH - 0.06 * S;
  const rearHatchGeo = makeRecessedPanel(L.ovenW * 0.62, rearPanelH, 0.032 * S, 0.028 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' });
  const rearHatch = markNamedPart(makeMesh('oven_rear_service_panel', rearHatchGeo, matSteel));
  rearHatch.rotation.y = Math.PI;
  rearHatch.position.set(-L.ovenW * 0.08, L.standTopY + L.deckTiers * L.deckH * 0.5, -L.ovenD * 0.5 - 0.006 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const louverGeo = makeRoundedBox(L.ovenW * 0.44, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.6);
  for (let lv = 0; lv < 4; lv++) {
    const louver = makeMesh(`oven_rear_louver_${lv + 1}`, louverGeo, matIron);
    louver.position.set(-L.ovenW * 0.08, L.standTopY + 0.10 * S + lv * 0.042 * S, -L.ovenD * 0.5 - 0.016 * S);
    louver.rotation.x = 0.28;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const pipeX = L.ovenW * 0.38;
  const pipeZ = -L.ovenD * 0.5 - 0.048 * S;
  const pipeGeo = makeTaperedTube([
    [pipeX, L.legH + 0.12 * S, pipeZ],
    [pipeX, L.decksTopY - 0.08 * S, pipeZ],
    [pipeX - 0.06 * S, L.decksTopY - 0.06 * S, -L.ovenD * 0.5 + 0.01 * S]
  ], 0.018 * S, 12, 10);
  const manifoldPipe = markNamedPart(makeMesh('oven_rear_steam_manifold', pipeGeo, matBrass));
  animGroup.add(manifoldPipe);
  pipeGeo.dispose();

  for (const [bIdx, by] of [[1, L.legH + 0.24 * S], [2, L.standTopY + 0.16 * S]]) {
    makeStrutBetween(`oven_pipe_clamp_${bIdx}`, [pipeX, by, -L.ovenD * 0.5 + 0.01 * S], [pipeX, by, pipeZ], 0.010 * S, matIron, { parent: animGroup, embed: 0.006 * S });
  }

  const valveWheel = makeMesh('oven_rear_valve_wheel', new THREE.TorusGeometry(0.036 * S, 0.008 * S, 8, 14), matBrass);
  valveWheel.position.set(pipeX, L.standTopY + 0.04 * S, pipeZ - 0.028 * S);
  animGroup.add(valveWheel);

  // 5. Standard Sockets & Analytical Collider
  addSocket('tabletop_center', animGroup, [0, L.topSurfaceY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [L.chamberCenterX, L.standTopY + 0.08 * S, 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', drawerOff, [0, 0.01 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_oven_body',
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