// Asset: rts_weapon_rack | Pack: rts_base | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'rts_weapon_rack',
  name: 'RTS Tactical Weapon Rack',
  pack: 'rts_base',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'equippable_sockets', 'customizable_colorway', 'night_beacon'],
  sceneTags: ['rts', 'base', 'armory', 'weapon_rack', 'military', 'tactical', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front deck access point for infantry units or supply drops',
    roof_mount: 'Top canopy mount for tactical beacons, antennas, or status VFX',
    slot_1: 'Primary weapon bay slot 1 on the front rack',
    slot_2: 'Primary weapon bay slot 2 on the front rack',
    slot_3: 'Primary weapon bay slot 3 on the front rack',
    slot_4: 'Primary weapon bay slot 4 on the front rack',
    slot_5: 'Primary weapon bay slot 5 on the front rack'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vanguard_olive',
      options: ['vanguard_olive', 'cobalt_alliance', 'crimson_vanguard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.25,
      max: 2.05,
      step: 0.10
    },
    weaponCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 2,
      max: 5,
      step: 1
    },
    hasSideGear: {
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
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Vanguard Armory Rack',
      values: { colorway: 'vanguard_olive', accentColor: '', rackWidth: 1.65, weaponCount: 4, hasSideGear: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Rack',
      values: { colorway: 'cobalt_alliance', accentColor: '', rackWidth: 1.25, weaponCount: 2, hasSideGear: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Assault Armory',
      values: { colorway: 'crimson_vanguard', accentColor: '', rackWidth: 2.05, weaponCount: 5, hasSideGear: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Watch Depot',
      values: { colorway: 'cobalt_alliance', accentColor: '#00E5FF', rackWidth: 1.65, weaponCount: 3, hasSideGear: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Stripped Rack',
      values: { colorway: 'crimson_vanguard', accentColor: '#FF9E2C', rackWidth: 1.85, weaponCount: 4, hasSideGear: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'rts_barracks_tent',
    'rts_supply_crate',
    'rts_sandbag_bunker',
    'rts_watch_tower'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vanguard_olive', 'cobalt_alliance', 'crimson_vanguard'], 'vanguard_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 1.25, 2.05, 1.65);
  const weaponCount = clampInt(options.weaponCount, 2, 5, 4);
  const hasSideGear = options.hasSideGear !== undefined ? Boolean(options.hasSideGear) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, weaponCount, hasSideGear, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    vanguard_olive:  { armor: '#556B4E', frame: '#3A414A', stone: '#7A828E', brass: '#D4A24C', steel: '#B8C4D0', rubber: '#2E333B', glow: '#00E5FF' },
    cobalt_alliance: { armor: '#3D5B82', frame: '#343B44', stone: '#7E8691', brass: '#C8A858', steel: '#C2CEDB', rubber: '#2A3038', glow: '#00E5FF' },
    crimson_vanguard:{ armor: '#8E3A3E', frame: '#33373E', stone: '#686E78', brass: '#D8A24A', steel: '#B4BFC9', rubber: '#292C33', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.vanguard_olive;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = roleProfile.smoothness || 2.45;
  const plinthBaseH = 0.09 * S;
  const plinthDeckH = 0.06 * S;
  const plinthTopY = plinthBaseH + plinthDeckH - 0.008 * S;
  const extraSideW = hasSideGear ? 0.56 * S : 0.24 * S;
  const plinthW = rackWidth * S + extraSideW;
  const plinthD = 0.96 * S;
  const innerSpan = rackWidth * S - 0.16 * S;
  const pillarHalfX = innerSpan * 0.5 + 0.055 * S;
  const pillarH = 1.44 * S;
  const troughY = plinthTopY + 0.09 * S;
  const midBarY = plinthTopY + 0.78 * S;
  const headerY = plinthTopY + pillarH - 0.10 * S;
  const canopyTopY = plinthTopY + pillarH + 0.085 * S;

  const L = strictLayout({
    S, smooth, plinthBaseH, plinthDeckH, plinthTopY, plinthW, plinthD,
    innerSpan, pillarHalfX, pillarH, troughY, midBarY, headerY, canopyTopY,
    weaponCount, hasSideGear: hasSideGear ? 1 : 0
  });

  const matPlinth = makeMat('mat_rack_plinth', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.82, metalness: 0.02, microKind: 'rubber' });
  const matArmor = makeMat('mat_rack_armor', 'primary_surface', { color: pal.armor, roughness: 0.46, metalness: 0.14, microKind: 'panel_lines' });
  const matFrame = makeMat('mat_rack_frame', 'metal_hardware', { color: pal.frame, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
  const matSteel = makeMat('mat_rack_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vanguard_olive;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_plinth) matByName.mat_rack_plinth.color.set(p.stone);
    if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
    if (matByName.mat_rack_armor) matByName.mat_rack_armor.color.set(p.armor);
    if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
    if (matByName.mat_rack_steel) matByName.mat_rack_steel.color.set(p.steel);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_rack_glow) {
      matByName.mat_rack_glow.color.set(g);
      setDayEmissive(matByName.mat_rack_glow, g, 0.24);
      setNightEmissive(matByName.mat_rack_glow, g, 1.55);
    }
  });

  const plinthBaseGeo = makeRoundedBox(L.plinthW, L.plinthBaseH, L.plinthD, 0.032 * S, 2, L.smooth, 0.96);
  const plinthBase = markNamedPart(makeMesh('rack_plinth_base', plinthBaseGeo, matPlinth));
  plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.08 * S, L.plinthDeckH, L.plinthD - 0.08 * S, 0.022 * S, 2, L.smooth));
  const plinthDeck = markNamedPart(makeMesh('rack_plinth_deck', plinthDeckGeo, matFrame));
  plinthDeck.position.set(0, L.plinthBaseH + L.plinthDeckH * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthDeck);
  plinthDeckGeo.dispose();

  const deckMatGeo = makeRoundedBox(L.innerSpan + 0.04 * S, 0.018 * S, 0.44 * S, 0.008 * S, 1, 2.6);
  const deckMat = makeMesh('rack_rubber_mat', deckMatGeo, matRubber);
  deckMat.position.set(0, L.plinthTopY + 0.006 * S, 0.08 * S);
  animGroup.add(deckMat);
  deckMatGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.045 * S, 0.085 * S, 0.012 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cleat = makeMesh(`rack_cleat_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cleatGeo, matBrass);
      cleat.position.set(sx * (L.plinthW * 0.5 - 0.11 * S), L.plinthTopY + 0.012 * S, sz * (L.plinthD * 0.5 - 0.11 * S));
      animGroup.add(cleat);
    }
  }
  cleatGeo.dispose();

  const pillarPts = [
    [-0.30 * S, 0],
    [0.26 * S, 0],
    [0.24 * S, 0.15 * S],
    [0.14 * S, 0.24 * S],
    [0.05 * S, L.pillarH - 0.12 * S],
    [0.18 * S, L.pillarH],
    [-0.20 * S, L.pillarH],
    [-0.30 * S, 0.20 * S]
  ];
  const pillarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pillarPts, 0.095 * S, 0.016 * S, {
    axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.18 * S, 0.14 * S, 0.014 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pillar = markNamedPart(makeMesh(`rack_pillar_${tag}`, pillarGeo, matArmor));
    pillar.position.set(sgn * L.pillarHalfX, L.plinthTopY - 0.012 * S, 0);
    animGroup.add(pillar);

    const gusset = makeMesh(`rack_gusset_${tag}`, gussetGeo, matFrame);
    gusset.position.set(sgn * L.pillarHalfX, L.plinthTopY + 0.08 * S, 0.12 * S);
    animGroup.add(gusset);

    for (const [ri, ry, rz] of [[1, 0.22, 0.14], [2, L.pillarH - 0.16, 0.04]]) {
      const rv = makeMesh(`rack_rivet_${tag}_${ri}`, rivetGeo, matBrass);
      rv.position.set(sgn * (L.pillarHalfX + 0.052 * S), L.plinthTopY + ry * S, rz * S);
      animGroup.add(rv);
    }
  }
  pillarGeo.dispose(); gussetGeo.dispose(); rivetGeo.dispose();

  const troughGeo = makeRecessedPanel(L.innerSpan + 0.04 * S, 0.14 * S, 0.28 * S, 0.036 * S, 0.085 * S, 0.014 * S, { upAxis: '+y' });
  const trough = markNamedPart(makeMesh('rack_stock_trough', troughGeo, matFrame));
  trough.position.set(0, L.troughY, 0.11 * S);
  animGroup.add(trough);
  troughGeo.dispose();

  const midBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpan + 0.08 * S, 0.085 * S, 0.095 * S, 0.014 * S, 2, L.smooth));
  const midBar = markNamedPart(makeMesh('rack_mid_crossbar', midBarGeo, matFrame));
  midBar.position.set(0, L.midBarY, -0.02 * S);
  animGroup.add(midBar);
  midBarGeo.dispose();

  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpan + 0.16 * S, 0.21 * S, 0.24 * S, 0.022 * S, 2, L.smooth, 0.94));
  const header = markNamedPart(makeMesh('rack_header_beam', headerGeo, matArmor));
  header.position.set(0, L.headerY, 0.04 * S);
  animGroup.add(header);
  headerGeo.dispose();

  const canopyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpan + 0.30 * S, 0.085 * S, 0.62 * S, 0.024 * S, 2, L.smooth, 0.92));
  const canopy = markNamedPart(makeMesh('rack_canopy_roof', canopyGeo, matFrame));
  canopy.position.set(0, L.plinthTopY + L.pillarH + 0.036 * S, 0.02 * S);
  animGroup.add(canopy);
  canopyGeo.dispose();

  const lightBarGeo = makeRoundedBox(L.innerSpan * 0.72, 0.024 * S, 0.042 * S, 0.008 * S, 1, 2.6);
  const lightBar = markNamedPart(makeMesh('rack_underlight_bar', lightBarGeo, matGlow, false));
  lightBar.position.set(0, L.plinthTopY + L.pillarH - 0.012 * S, 0.22 * S);
  animGroup.add(lightBar);
  lightBarGeo.dispose();

  const backboardGeo = makeRecessedPanel(L.innerSpan + 0.02 * S, L.pillarH * 0.68, 0.095 * S, 0.065 * S, 0.042 * S, 0.014 * S, { upAxis: '-z' });
  const backboard = markNamedPart(makeMesh('rack_rear_backboard', backboardGeo, matArmor));
  backboard.position.set(0, L.plinthTopY + L.pillarH * 0.50, -0.15 * S);
  animGroup.add(backboard);
  backboardGeo.dispose();

  const xHalf = L.innerSpan * 0.44;
  const yBotBrace = L.plinthTopY + 0.18 * S;
  const yTopBrace = L.plinthTopY + L.pillarH * 0.84;
  makeStrutBetween('rack_rear_brace_a', [-xHalf, yBotBrace, -0.205 * S], [xHalf, yTopBrace, -0.205 * S], 0.022 * S, matFrame, { parent: animGroup, embed: 0.02 * S });
  makeStrutBetween('rack_rear_brace_b', [xHalf, yBotBrace, -0.218 * S], [-xHalf, yTopBrace, -0.218 * S], 0.022 * S, matFrame, { parent: animGroup, embed: 0.02 * S });

  const rearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.11 * S, 0.018 * S, 2, L.smooth));
  const rearBox = makeMesh('rack_rear_junction_box', rearBoxGeo, matFrame);
  rearBox.position.set(L.innerSpan * 0.26, L.plinthTopY + 0.28 * S, -0.23 * S);
  animGroup.add(rearBox);
  rearBoxGeo.dispose();

  const matHeaderSign = makeCanvasDecal('mat_rack_header_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D4A24C';
    for (let i = -2; i < 6; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(i * 36, 0);
      ctx2d.lineTo(i * 36 + 18, 0);
      ctx2d.lineTo(i * 36 - 6, h);
      ctx2d.lineTo(i * 36 - 24, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(92, 10, w - 184, h - 20);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(94, 12, w - 188, h - 24);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 38px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARMORY // R-04', w * 0.5, h * 0.52, w - 216);
  }, { width: 512, height: 128, roughness: 0.36, metalness: 0.18 });

  mountSurfaceDecal('rack_header_decal', header, matHeaderSign, [Math.min(0.86 * S, L.innerSpan * 0.72), 0.15 * S], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_rack_rear_stencil', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', {
      bgColor: pal.frame,
      primaryColor: pal.brass,
      accentColor: glowHex
    });
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.16 });

  mountSurfaceDecal('rack_rear_stencil', backboard, matRearDecal, [0.42 * S, 0.42 * S], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.042 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.046 * S, 0.095 * S, 0.010 * S, 1, 2.8));
  const stockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.26 * S, 0.105 * S, 0.014 * S, 2, 2.5, 0.88));
  const receiverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.36 * S, 0.115 * S, 0.014 * S, 2, 2.5));
  const magGeo = makeRoundedBox(0.042 * S, 0.14 * S, 0.068 * S, 0.008 * S, 1, 2.6);
  const opticGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.11 * S, 0.052 * S, 0.008 * S, 1, 2.8));
  const cellGeo = makeRoundedBox(0.022 * S, 0.062 * S, 0.022 * S, 0.005 * S, 1, 2.6);
  const rBarrel = 0.017 * S;
  const rMuzzle = 0.025 * S;
  const barrelGeo = makeLatheProfile([
    [0, 0],
    [rBarrel * 1.35, 0],
    [rBarrel * 1.35, 0.06 * S],
    [rBarrel, 0.08 * S],
    [rBarrel, 0.29 * S],
    [rMuzzle, 0.30 * S],
    [rMuzzle, 0.36 * S],
    [rBarrel * 0.72, 0.37 * S],
    [0, 0.37 * S]
  ], 10);

  const usableSpan = L.innerSpan - 0.18 * S;
  for (let i = 0; i < L.weaponCount; i++) {
    const t = L.weaponCount === 1 ? 0.5 : i / (L.weaponCount - 1);
    const wx = -usableSpan * 0.5 + t * usableSpan;
    const microTiltZ = (rand() - 0.5) * 0.045;

    const cradle = makeMesh(`rack_cradle_${i + 1}`, cradleGeo, matRubber);
    cradle.position.set(wx, L.midBarY, 0.042 * S);
    animGroup.add(cradle);

    const riflePivot = new THREE.Group();
    riflePivot.name = `rack_rifle_unit_${i + 1}`;
    riflePivot.position.set(wx, L.troughY + 0.012 * S, 0.115 * S);
    riflePivot.rotation.set(-0.125, 0, microTiltZ);
    animGroup.add(riflePivot);

    const stock = makeMesh(`rifle_stock_${i + 1}`, stockGeo, matRubber);
    stock.position.set(0, 0.12 * S, 0);
    riflePivot.add(stock);

    const receiver = makeMesh(`rifle_receiver_${i + 1}`, receiverGeo, matArmor);
    receiver.position.set(0, 0.40 * S, 0.01 * S);
    riflePivot.add(receiver);

    const mag = makeMesh(`rifle_mag_${i + 1}`, magGeo, matFrame);
    mag.position.set(0, 0.44 * S, 0.088 * S);
    mag.rotation.x = 0.24;
    riflePivot.add(mag);

    const optic = makeMesh(`rifle_optic_${i + 1}`, opticGeo, matSteel);
    optic.position.set(0, 0.42 * S, -0.065 * S);
    riflePivot.add(optic);

    const barrel = makeMesh(`rifle_barrel_${i + 1}`, barrelGeo, matSteel);
    barrel.position.set(0, 0.56 * S, 0.012 * S);
    riflePivot.add(barrel);

    const cell = makeMesh(`rifle_charge_cell_${i + 1}`, cellGeo, matGlow, false);
    cell.position.set(0.030 * S, 0.46 * S, 0.018 * S);
    riflePivot.add(cell);

    addSocket(`slot_${i + 1}`, animGroup, [wx, L.troughY + 0.42 * S, 0.12 * S], [0, 0, 0], {
      accepts: ['weapon_ranged', 'weapon_melee']
    });
  }
  cradleGeo.dispose(); stockGeo.dispose(); receiverGeo.dispose();
  magGeo.dispose(); opticGeo.dispose(); cellGeo.dispose(); barrelGeo.dispose();

  if (hasSideGear) {
    const crateW = 0.28 * S;
    const crateH = 0.24 * S;
    const crateD = 0.36 * S;
    const crateX = Math.min(L.pillarHalfX + 0.21 * S, L.plinthW * 0.5 - crateW * 0.5 - 0.03 * S);
    const crateGeo = bakeConvexEdgeHighlight(makeRoundedBox(crateW, crateH, crateD, 0.022 * S, 2, L.smooth, 0.96));
    const ammoCrate = markNamedPart(makeMesh('rack_side_ammo_crate', crateGeo, matArmor));
    ammoCrate.position.set(crateX, L.plinthTopY + crateH * 0.5 - 0.004 * S, 0.04 * S);
    ammoCrate.rotation.y = 0.08;
    animGroup.add(ammoCrate);
    crateGeo.dispose();

    const crateLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(crateW + 0.018 * S, 0.048 * S, crateD + 0.018 * S, 0.014 * S, 1, 2.8));
    const crateLid = makeMesh('rack_ammo_crate_lid', crateLidGeo, matFrame);
    crateLid.position.set(crateX, L.plinthTopY + crateH + 0.012 * S, 0.04 * S);
    crateLid.rotation.y = 0.08;
    animGroup.add(crateLid);
    crateLidGeo.dispose();

    const latchGeo = makeRoundedBox(0.065 * S, 0.055 * S, 0.024 * S, 0.006 * S, 1, 2.8);
    const latch = makeMesh('rack_ammo_crate_latch', latchGeo, matBrass);
    latch.position.set(crateX + 0.012 * S, L.plinthTopY + crateH - 0.018 * S, 0.04 * S + crateD * 0.5 + 0.008 * S);
    animGroup.add(latch);
    latchGeo.dispose();

    const shieldX = -(L.pillarHalfX + 0.115 * S);
    const shieldY = L.plinthTopY + 0.64 * S;
    const shieldPts = [
      [-0.17 * S, 0.32 * S],
      [0.17 * S, 0.32 * S],
      [0.21 * S, 0.14 * S],
      [0.16 * S, -0.26 * S],
      [0, -0.35 * S],
      [-0.16 * S, -0.26 * S],
      [-0.21 * S, 0.14 * S]
    ];
    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.046 * S, 0.012 * S, {
      axis: 'x', cornerRadius: 0.022 * S, bevelSegments: 2
    }));
    const sideShield = markNamedPart(makeMesh('rack_side_shield', shieldGeo, matFrame));
    sideShield.position.set(shieldX, shieldY, 0.02 * S);
    animGroup.add(sideShield);
    shieldGeo.dispose();

    const visorGeo = makeRoundedBox(0.028 * S, 0.075 * S, 0.18 * S, 0.008 * S, 1, 2.6);
    const shieldVisor = makeMesh('rack_shield_visor', visorGeo, matSteel);
    shieldVisor.position.set(shieldX - 0.022 * S, shieldY + 0.16 * S, 0.02 * S);
    animGroup.add(shieldVisor);
    visorGeo.dispose();

    for (const dy of [-0.14 * S, 0.14 * S]) {
      makeStrutBetween(`rack_shield_peg_${dy > 0 ? 'top' : 'bot'}`, [-L.pillarHalfX, shieldY + dy, 0.02 * S], [shieldX + 0.01 * S, shieldY + dy, 0.02 * S], 0.016 * S, matBrass, {
        parent: animGroup, embed: 0.022 * S
      });
    }

    const mastX = L.pillarHalfX - 0.04 * S;
    const mastZ = -0.14 * S;
    const mastBaseY = L.canopyTopY - 0.02 * S;
    makeStrutBetween('rack_beacon_mast', [mastX, mastBaseY, mastZ], [mastX, mastBaseY + 0.34 * S, mastZ], [0.024 * S, 0.014 * S], matSteel, {
      parent: animGroup, embedA: 0.03 * S, embedB: 0.01 * S
    });

    const rBeacon = 0.042 * S;
    const beaconGeo = makeLatheProfile([
      [0, 0],
      [rBeacon * 0.78, 0],
      [rBeacon, 0.035 * S],
      [rBeacon * 0.92, 0.095 * S],
      [rBeacon * 0.55, 0.12 * S],
      [0, 0.12 * S]
    ], 12);
    const beacon = markNamedPart(makeMesh('rack_beacon_lens', beaconGeo, matGlow, false));
    beacon.position.set(mastX, mastBaseY + 0.32 * S, mastZ);
    animGroup.add(beacon);
    beaconGeo.dispose();
  }

  addSocket('front_entry', animGroup, [0, L.plinthTopY, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, L.canopyTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_rts_weapon_rack',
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