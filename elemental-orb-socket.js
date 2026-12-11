// Asset: elemental_orb_socket | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Role: Arcane dungeon puzzle pedestal & articulated elemental orb receptacle (hinge_mechanism)

export const meta = {
  id: 'elemental_orb_socket',
  name: 'Elemental Orb Socket',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'puzzle_trigger', 'socket_receptacle', 'customizable_colorway'],
  sceneTags: ['dungeon', 'puzzle', 'trigger', 'elemental', 'orb', 'pedestal', 'arcane', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the recessed chalice cradle for docking elemental orbs or arcane relics',
    top_stack: 'Upper apex above the elemental socket cradle for floating status VFX or quest markers',
    slot_1: 'Front-left plinth sconce pad for ritual candles, vials, or small talismans'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcane_obsidian',
      options: ['arcane_obsidian', 'ember_basalt', 'frost_alabaster', 'verdant_moss']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.80,
      max: 1.35,
      step: 0.05
    },
    hasElementalOrb: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Arcane Obsidian Socket',
      values: { colorway: 'arcane_obsidian', accentColor: '', pedestalHeight: 1.05, hasElementalOrb: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Empty Mossy Receptacle',
      values: { colorway: 'verdant_moss', accentColor: '', pedestalHeight: 0.80, hasElementalOrb: false, openAmount: 0.8, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Ember Sanctum',
      values: { colorway: 'ember_basalt', accentColor: '', pedestalHeight: 1.35, hasElementalOrb: true, openAmount: 0.2, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Charged Frost Beacon',
      values: { colorway: 'frost_alabaster', accentColor: '#00E5FF', pedestalHeight: 1.10, hasElementalOrb: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Unloaded Altar',
      values: { colorway: 'ember_basalt', accentColor: '#FF9E2C', pedestalHeight: 1.20, hasElementalOrb: false, openAmount: 1.0, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'fire_elemental_orb',
    'frost_elemental_orb',
    'arcane_rune_door',
    'dungeon_floor_pressure_plate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcane_obsidian', 'ember_basalt', 'frost_alabaster', 'verdant_moss'], 'arcane_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalHeight = clamp(options.pedestalHeight, 0.80, 1.35, 1.05);
  const hasElementalOrb = options.hasElementalOrb !== undefined ? Boolean(options.hasElementalOrb) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pedestalHeight, hasElementalOrb, openAmount, nightMode, scale: scaleVal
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
    arcane_obsidian: { stone: '#545B68', slate: '#393F4B', bronze: '#D4A24C', iron: '#343A45', velvet: '#4B285C', glass: '#8FD3F4', glow: '#00E5FF' },
    ember_basalt:    { stone: '#4E4746', slate: '#363030', bronze: '#DDA347', iron: '#2F2A2C', velvet: '#5E2424', glass: '#FFB870', glow: '#FF7A24' },
    frost_alabaster: { stone: '#98A4B3', slate: '#677485', bronze: '#C8B07E', iron: '#445060', velvet: '#274368', glass: '#AEE8FF', glow: '#38E8FF' },
    verdant_moss:    { stone: '#687368', slate: '#47524A', bronze: '#C79B4B', iron: '#3A423C', velvet: '#264E3A', glass: '#8FF5B8', glow: '#34E87A' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcane_obsidian;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const pedH = pedestalHeight * S;
  const plinthH = 0.14 * S;
  const stepH = 0.075 * S;
  const rBase = 0.36 * S;
  const rBaseTop = 0.315 * S;
  const rStepBot = 0.275 * S;
  const rStepTop = 0.245 * S;
  const shaftBotY = plinthH + stepH - 0.018 * S;
  const capitalH = 0.085 * S;
  const basinH = 0.155 * S;
  const shaftTopY = pedH - capitalH - basinH + 0.032 * S;
  const shaftH = Math.max(0.24 * S, shaftTopY - shaftBotY);
  const capitalBotY = shaftBotY + shaftH - 0.016 * S;
  const basinBotY = capitalBotY + capitalH - 0.016 * S;
  const basinTopY = basinBotY + basinH;
  const rBasinOuter = 0.275 * S;
  const rBasinInner = 0.205 * S;
  const bowlFloorY = basinBotY + 0.052 * S;
  const rOrb = 0.142 * S;
  const rCore = 0.076 * S;
  const orbCenterY = bowlFloorY + rOrb + 0.024 * S;
  const rClawMount = rBasinOuter - 0.026 * S;
  const leverX = 0.128 * S;
  const leverY = shaftBotY + shaftH * 0.54;
  const leverZ = 0.186 * S;
  const sconceX = -0.235 * S;
  const sconceZ = 0.235 * S;
  const sconceTopY = plinthH + 0.078 * S;

  const L = strictLayout({
    S, pedH, plinthH, stepH, rBase, rBaseTop, rStepBot, rStepTop,
    shaftBotY, shaftTopY, shaftH, capitalH, capitalBotY,
    basinH, basinBotY, basinTopY, rBasinOuter, rBasinInner, bowlFloorY,
    rOrb, rCore, orbCenterY, rClawMount,
    leverX, leverY, leverZ, sconceX, sconceZ, sconceTopY
  });

  const matStone = makeMat('mat_socket_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matSlate = makeMat('mat_socket_slate', 'secondary_trim', {
    color: pal.slate,
    roughness: 0.78,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone'
  });
  const matBronze = makeMat('mat_socket_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_socket_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.85
  });
  const matVelvet = makeMat('mat_socket_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_orb_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide,
    transparentLayer: 'outer'
  });
  const matGlow = makeMat('mat_rune_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.16,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.36,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.36,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matRuneDecal = makeCanvasDecal('mat_socket_rune_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.44;
    ctx2d.fillStyle = '#252B36';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 8, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.68, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rOuter * 0.56);
    ctx2d.lineTo(cx + rOuter * 0.38, cy);
    ctx2d.lineTo(cx, cy + rOuter * 0.56);
    ctx2d.lineTo(cx - rOuter * 0.38, cy);
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.16, 0, Math.PI * 2);
    ctx2d.fill();

    for (let k = 0; k < 4; k++) {
      const a = k * Math.PI * 0.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rOuter * 0.72, cy + Math.sin(a) * rOuter * 0.72);
      ctx2d.lineTo(cx + Math.cos(a) * rOuter * 0.90, cy + Math.sin(a) * rOuter * 0.90);
      ctx2d.stroke();
    }
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.28,
    metalness: 0.22,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.26,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcane_obsidian;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_socket_stone) matByName.mat_socket_stone.color.set(p.stone);
    if (matByName.mat_socket_slate) matByName.mat_socket_slate.color.set(p.slate);
    if (matByName.mat_socket_bronze) matByName.mat_socket_bronze.color.set(p.bronze);
    if (matByName.mat_socket_iron) matByName.mat_socket_iron.color.set(p.iron);
    if (matByName.mat_socket_velvet) matByName.mat_socket_velvet.color.set(p.velvet);
    if (matByName.mat_orb_glass) matByName.mat_orb_glass.color.set(p.glass);
    if (matByName.mat_rune_glow) {
      matByName.mat_rune_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rune_glow, gHex, 0.36);
      setNightEmissive(matByName.mat_rune_glow, gHex, 1.65);
    }
    if (matByName.mat_socket_rune_decal) {
      setDayEmissive(matByName.mat_socket_rune_decal, gHex, 0.26);
      setNightEmissive(matByName.mat_socket_rune_decal, gHex, 1.35);
    }
  });

  // ---- Primary Pedestal Architecture ----
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0], [L.rBase, 0], [L.rBase, L.plinthH * 0.44],
    [L.rBaseTop, L.plinthH], [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('socket_plinth_base', plinthGeo, matSlate));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const stepGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0], [L.rStepBot, 0], [L.rStepBot, L.stepH * 0.48],
    [L.rStepTop, L.stepH], [0, L.stepH]
  ], 8)));
  const stepMesh = markNamedPart(makeMesh('socket_plinth_step', stepGeo, matStone));
  stepMesh.position.y = L.plinthH - 0.012 * S;
  stepMesh.rotation.y = Math.PI / 8;
  animGroup.add(stepMesh);
  stepGeo.dispose();

  const shaftGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0], [0.212 * S, 0], [0.172 * S, L.shaftH * 0.24],
    [0.164 * S, L.shaftH * 0.56], [0.194 * S, L.shaftH], [0, L.shaftH]
  ], 8)));
  const shaftMesh = markNamedPart(makeMesh('socket_column_shaft', shaftGeo, matStone));
  shaftMesh.position.y = L.shaftBotY;
  shaftMesh.rotation.y = Math.PI / 8;
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const capitalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0], [0.205 * S, 0], [0.285 * S, L.capitalH * 0.62],
    [0.272 * S, L.capitalH], [0, L.capitalH]
  ], 8)));
  const capitalMesh = markNamedPart(makeMesh('socket_capital_collar', capitalGeo, matSlate));
  capitalMesh.position.y = L.capitalBotY;
  capitalMesh.rotation.y = Math.PI / 8;
  animGroup.add(capitalMesh);
  capitalGeo.dispose();

  const basinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.188 * S, 0], [0.252 * S, 0.052 * S],
    [L.rBasinOuter, L.basinH * 0.84], [L.rBasinOuter - 0.014 * S, L.basinH],
    [L.rBasinInner + 0.012 * S, L.basinH], [L.rBasinInner, L.basinH * 0.78],
    [0.105 * S, 0.068 * S], [0, 0.052 * S]
  ], 16));
  const basinMesh = markNamedPart(makeMesh('socket_chalice_basin', basinGeo, matStone));
  basinMesh.position.y = L.basinBotY;
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const cushionGeo = new THREE.TorusGeometry(0.118 * S, 0.022 * S, 10, 20);
  const cushionMesh = markNamedPart(makeMesh('socket_cradle_cushion', cushionGeo, matVelvet));
  cushionMesh.rotation.x = Math.PI / 2;
  cushionMesh.position.y = L.bowlFloorY + 0.012 * S;
  animGroup.add(cushionMesh);
  cushionGeo.dispose();

  const rimRingGeo = new THREE.TorusGeometry(L.rBasinOuter - 0.016 * S, 0.020 * S, 10, 24);
  const rimRingMesh = markNamedPart(makeMesh('socket_rim_collar', rimRingGeo, matBronze));
  rimRingMesh.rotation.x = Math.PI / 2;
  rimRingMesh.position.y = L.basinTopY - 0.008 * S;
  animGroup.add(rimRingMesh);
  rimRingGeo.dispose();

  // ---- Secondary Buttresses, Conduits, Rune Nodes & Rivets ----
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0], [0.145 * S, 0], [0.132 * S, 0.068 * S], [0.058 * S, 0.25 * S], [0, 0.28 * S]
  ], 0.058 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.088 * S, 0.026 * S, 0.008 * S, 1, 2.8));
  const runeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (let i = 0; i < 4; i++) {
    const diagAng = (i + 0.5) * Math.PI * 0.5;
    const buttress = makeMesh(`socket_buttress_${i + 1}`, buttressGeo, matIron);
    buttress.position.set(
      Math.sin(diagAng) * 0.148 * S,
      L.plinthH * 0.72,
      Math.cos(diagAng) * 0.148 * S
    );
    buttress.rotation.y = diagAng;
    animGroup.add(buttress);

    const cardAng = i * Math.PI * 0.5;
    const sx = Math.sin(cardAng);
    const sz = Math.cos(cardAng);

    makeStrutBetween(
      `socket_conduit_${i + 1}`,
      [sx * 0.238 * S, L.plinthH + 0.02 * S, sz * 0.238 * S],
      [sx * 0.228 * S, L.capitalBotY + 0.045 * S, sz * 0.228 * S],
      [0.013 * S, 0.011 * S],
      matBronze,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );

    const bezel = makeMesh(`socket_rune_bezel_${i + 1}`, bezelGeo, matBronze);
    bezel.position.set(sx * 0.258 * S, L.plinthH + L.stepH * 0.55, sz * 0.258 * S);
    bezel.rotation.y = cardAng;
    animGroup.add(bezel);

    const runeGem = makeMesh(`socket_rune_gem_${i + 1}`, runeGemGeo, matGlow, false);
    runeGem.position.set(sx * 0.272 * S, L.plinthH + L.stepH * 0.55, sz * 0.272 * S);
    runeGem.rotation.y = cardAng;
    animGroup.add(runeGem);
  }

  for (let r = 0; r < 8; r++) {
    const rAng = r * (Math.PI / 4);
    const rivet = makeMesh(`socket_rim_rivet_${r + 1}`, rivetGeo, matBronze);
    rivet.position.set(
      Math.sin(rAng) * (L.rBasinOuter - 0.002 * S),
      L.basinTopY - 0.006 * S,
      Math.cos(rAng) * (L.rBasinOuter - 0.002 * S)
    );
    animGroup.add(rivet);
  }
  buttressGeo.dispose();
  bezelGeo.dispose();
  runeGemGeo.dispose();
  rivetGeo.dispose();

  // ---- Front Recessed Rune Plaque + Decal ----
  const plaqueGeo = makeRecessedPanel(0.155 * S, 0.165 * S, 0.034 * S, 0.020 * S, 0.012 * S, 0.006 * S, { face: '+z' });
  const plaqueMesh = markNamedPart(makeMesh('socket_front_plaque', plaqueGeo, matBronze));
  plaqueMesh.position.set(-0.042 * S, L.shaftBotY + L.shaftH * 0.48, 0.174 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  mountSurfaceDecal('socket_front_rune_decal', plaqueMesh, matRuneDecal, [0.104 * S, 0.104 * S], {
    face: '+z',
    shape: 'circle',
    insideRecess: true,
    recessDepth: 0.012 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // ---- Back-3/4 Arcane Power Manifold Detail ----
  const manifoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.18 * S, 0.056 * S, 0.012 * S, 1, 2.8));
  const manifoldMesh = markNamedPart(makeMesh('socket_back_manifold', manifoldGeo, matIron));
  manifoldMesh.position.set(0, L.shaftBotY + L.shaftH * 0.48, -0.178 * S);
  animGroup.add(manifoldMesh);
  manifoldGeo.dispose();

  for (const side of [-1, 1]) {
    makeStrutBetween(
      `socket_back_cable_${side > 0 ? 'l' : 'r'}`,
      [side * 0.046 * S, L.shaftBotY + L.shaftH * 0.36, -0.195 * S],
      [side * 0.088 * S, L.plinthH + 0.032 * S, -0.258 * S],
      0.011 * S,
      matBronze,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // ---- Asymmetric Front-Left Plinth Sconce (slot_1 host) ----
  const sconceGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.054 * S, 0], [0.046 * S, 0.042 * S], [0.062 * S, 0.072 * S],
    [0.052 * S, 0.078 * S], [0, 0.078 * S]
  ], 10));
  const sconceMesh = markNamedPart(makeMesh('socket_side_sconce', sconceGeo, matBronze));
  sconceMesh.position.set(L.sconceX, L.plinthH - 0.012 * S, L.sconceZ);
  animGroup.add(sconceMesh);
  sconceGeo.dispose();

  // ---- Articulated Release Lever (hinge_mechanism baseline) ----
  const leverHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.092 * S, 0.042 * S, 0.010 * S, 1, 2.8));
  const leverHousing = markNamedPart(makeMesh('socket_lever_housing', leverHousingGeo, matIron));
  leverHousing.position.set(L.leverX, L.leverY, L.leverZ - 0.012 * S);
  animGroup.add(leverHousing);
  leverHousingGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX, L.leverY, L.leverZ], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [(openAmount - 0.5) * 0.85, 0, 0] });

  makeStrutBetween(
    'lever_arm_shaft',
    [0, 0, -0.008 * S],
    [0, 0.022 * S, 0.105 * S],
    [0.010 * S, 0.008 * S],
    matBronze,
    { embed: 0.010 * S, radialSeg: 8, parent: leverOffset }
  );
  const leverKnobGeo = new THREE.SphereGeometry(0.022 * S, 12, 10);
  const leverKnob = markNamedPart(makeMesh('lever_grip_knob', leverKnobGeo, matGlow, false));
  leverKnob.position.set(0, 0.024 * S, 0.110 * S);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // ---- 4 Articulated Bronze Containment Claws ----
  const clawTubeGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    [
      [0, -0.018 * S, 0],
      [0, 0.068 * S, 0.018 * S],
      [0, 0.165 * S, -0.024 * S],
      [0, 0.238 * S, -0.072 * S]
    ],
    [0.024 * S, 0.020 * S, 0.014 * S, 0.006 * S],
    14,
    8,
    { profile: 'd_trim', normalHint: [0, 0, 1], capEnds: true }
  ));
  const knuckleGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.044 * S, 10);

  for (let i = 0; i < 4; i++) {
    const ang = (i + 0.5) * Math.PI * 0.5;
    const clawPivot = markNamedPart(mountPivotAtLocal(
      `claw_${i + 1}_pivot`,
      animGroup,
      [Math.sin(ang) * L.rClawMount, L.basinTopY - 0.012 * S, Math.cos(ang) * L.rClawMount],
      {
        role: 'retaining_claw',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [0, 42] },
        defaultOpenRatio: openAmount
      }
    ));
    const clawAlign = makeOffsetGroup(clawPivot, `claw_${i + 1}_align`, { rot: [0, ang, 0] });
    const clawFlare = makeOffsetGroup(clawAlign, `claw_${i + 1}_open_offset`, { rot: [openAmount * 0.52, 0, 0] });

    const knuckle = makeMesh(`socket_claw_knuckle_${i + 1}`, knuckleGeo, matIron);
    knuckle.rotation.z = Math.PI / 2;
    clawAlign.add(knuckle);

    const clawMesh = makeMesh(`socket_claw_prong_${i + 1}`, clawTubeGeo, matBronze);
    clawFlare.add(clawMesh);
  }
  clawTubeGeo.dispose();
  knuckleGeo.dispose();

  // ---- Energy Core Pivot & Optional Elemental Orb ----
  const emitterGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const emitterMesh = markNamedPart(makeMesh('socket_bowl_emitter', emitterGeo, matGlow, false));
  emitterMesh.position.set(0, L.bowlFloorY + 0.016 * S, 0);
  emitterMesh.scale.set(1.2, 0.55, 1.2);
  animGroup.add(emitterMesh);
  emitterGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.orbCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.024, bobHz: 0.8 }
  }));
  const coreOffset = makeOffsetGroup(corePivot, 'core_float_offset', { pos: [0, openAmount * 0.045 * S, 0] });

  if (hasElementalOrb) {
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 0)));
    const coreMesh = markNamedPart(makeMesh('orb_inner_core', coreGeo, matGlow, false));
    coreMesh.userData.allowFloat = true;
    coreOffset.add(coreMesh);
    coreGeo.dispose();

    const shellGeo = new THREE.SphereGeometry(L.rOrb, 22, 16);
    const shellMesh = markNamedPart(makeMesh('orb_glass_shell', shellGeo, matGlass, false));
    shellMesh.userData.allowFloat = true;
    coreOffset.add(shellMesh);
    shellGeo.dispose();

    const bandGeo = new THREE.TorusGeometry(L.rOrb + 0.014 * S, 0.008 * S, 8, 28);
    const bandMesh = markNamedPart(makeMesh('orb_astrolabe_band', bandGeo, matBronze, false));
    bandMesh.rotation.set(Math.PI * 0.42, 0.25, 0.18);
    bandMesh.userData.allowFloat = true;
    coreOffset.add(bandMesh);
    bandGeo.dispose();
  }

  // ---- Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.orbCenterY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.basinTopY + 0.25 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.sconceX, L.sconceTopY, L.sconceZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, stepMesh, shaftMesh, capitalMesh, basinMesh], {
    name: 'col_socket_pedestal',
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