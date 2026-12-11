// Asset: arena_relic_plinth | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: static_diorama | Role: Arcane Dungeon / Arena Objective Plinth
// Features: Stepped octagonal dais, tapered runic shaft with 4 recessed niches, hollow altar cradle, optional levitating relic core & corner braziers

export const meta = {
  id: 'arena_relic_plinth',
  name: 'Arena Relic Plinth',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'gameplay_objective', 'relic_pedestal', 'customizable_colorway'],
  sceneTags: ['arena', 'relic', 'plinth', 'pedestal', 'trigger', 'fantasy', 'objective'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top altar cradle center for placing custom relics, trophies, or pickup items',
    interior_socket: 'Energy core focal center above the plinth for status VFX or floating pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_gold',
      options: ['obsidian_gold', 'marble_sanctum', 'basalt_ember']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.25,
      min: 0.90,
      max: 1.65,
      step: 0.05
    },
    hasRelicOrb: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCornerBraziers: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Arena Plinth',
      values: { colorway: 'obsidian_gold', accentColor: '', plinthHeight: 1.25, hasRelicOrb: true, hasCornerBraziers: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Empty Sanctum Pedestal',
      values: { colorway: 'marble_sanctum', accentColor: '', plinthHeight: 0.90, hasRelicOrb: false, hasCornerBraziers: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Basalt Monolith',
      values: { colorway: 'basalt_ember', accentColor: '', plinthHeight: 1.65, hasRelicOrb: true, hasCornerBraziers: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Night Plinth',
      values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', plinthHeight: 1.30, hasRelicOrb: true, hasCornerBraziers: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Sanctum Spire',
      values: { colorway: 'marble_sanctum', accentColor: '#FF9E2C', plinthHeight: 1.40, hasRelicOrb: true, hasCornerBraziers: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arena_capture_banner',
    'arcane_healing_shrine',
    'dungeon_brazier_stand',
    'runic_teleport_pad'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_gold', 'marble_sanctum', 'basalt_ember'], 'obsidian_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthHeight = clamp(options.plinthHeight, 0.90, 1.65, 1.25);
  const hasRelicOrb = options.hasRelicOrb !== undefined ? Boolean(options.hasRelicOrb) : true;
  const hasCornerBraziers = options.hasCornerBraziers !== undefined ? Boolean(options.hasCornerBraziers) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, plinthHeight, hasRelicOrb, hasCornerBraziers, nightMode, scale: scaleVal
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
    obsidian_gold:  { stone: '#464C58', stoneTrim: '#6A7282', brass: '#D4A24C', iron: '#2F3540', cloth: '#8E2E3E', gem: '#00E5FF' },
    marble_sanctum: { stone: '#D6D2C8', stoneTrim: '#A4A096', brass: '#CFA046', iron: '#4B525E', cloth: '#2F5E9E', gem: '#38BDF8' },
    basalt_ember:   { stone: '#3B383E', stoneTrim: '#5B5358', brass: '#C6823E', iron: '#2A282D', cloth: '#9E3228', gem: '#FF7A29' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_gold;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const totalH = plinthHeight * S;
  const hBase1 = 0.11 * S;
  const hBase2 = 0.10 * S;
  const rBase1 = 0.64 * S;
  const rBase2 = 0.49 * S;
  const daisTopY = hBase1 + hBase2;

  const capNeckH = 0.10 * S;
  const capH = 0.14 * S;
  const shaftH = Math.max(0.42 * S, totalH - daisTopY - capNeckH - capH);
  const shaftW = 0.44 * S;
  const shaftMidY = daisTopY + shaftH * 0.5;
  const capNeckY = daisTopY + shaftH + capNeckH * 0.5;
  const capTopY = daisTopY + shaftH + capNeckH + capH;
  const capW = 0.58 * S;
  const capNeckW = 0.42 * S;
  const relicCenterY = capTopY + 0.30 * S;

  const L = strictLayout({
    S, totalH, hBase1, hBase2, rBase1, rBase2, daisTopY,
    shaftH, shaftW, shaftMidY, capNeckH, capNeckW, capNeckY,
    capH, capW, capTopY, relicCenterY, hasRelicOrb, hasCornerBraziers
  });

  const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matStoneTrim = makeMat('mat_plinth_trim_stone', 'secondary_trim', {
    color: pal.stoneTrim,
    roughness: 0.82,
    metalness: 0.04,
    microKind: 'stone'
  });
  const matBrass = makeMat('mat_plinth_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_plinth_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matCloth = makeMat('mat_plinth_sash', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'cloth_fold',
    side: THREE.DoubleSide
  });
  const matGem = makeMat('mat_plinth_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.10,
    metalness: 0.16,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_plinth_glass', 'glass_clear', {
    color: '#A8E6FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_gold;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
    if (matByName.mat_plinth_trim_stone) matByName.mat_plinth_trim_stone.color.set(p.stoneTrim);
    if (matByName.mat_plinth_brass) matByName.mat_plinth_brass.color.set(p.brass);
    if (matByName.mat_plinth_iron) matByName.mat_plinth_iron.color.set(p.iron);
    if (matByName.mat_plinth_sash) matByName.mat_plinth_sash.color.set(p.cloth);
    if (matByName.mat_plinth_gem) {
      matByName.mat_plinth_gem.color.set(gHex);
      setDayEmissive(matByName.mat_plinth_gem, gHex, 0.28);
      setNightEmissive(matByName.mat_plinth_gem, gHex, 1.55);
    }
  });

  const makeOctPts = (r) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      pts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    return pts;
  };

  // 1. Stepped Octagonal Dais Base
  const base1Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPts(L.rBase1), L.hBase1, 0.016 * S, {
    axis: 'y', cornerRadius: 0.025 * S, bevelSegments: 2
  }));
  const base1Mesh = markNamedPart(makeMesh('plinth_dais_lower', base1Geo, matStone));
  base1Mesh.position.set(0, L.hBase1 * 0.5, 0);
  animGroup.add(base1Mesh);
  base1Geo.dispose();

  const base2Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPts(L.rBase2), L.hBase2, 0.014 * S, {
    axis: 'y', cornerRadius: 0.020 * S, bevelSegments: 2
  }));
  const base2Mesh = markNamedPart(makeMesh('plinth_dais_upper', base2Geo, matStoneTrim));
  base2Mesh.position.set(0, L.hBase1 + L.hBase2 * 0.5, 0);
  animGroup.add(base2Mesh);
  base2Geo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rBase2 * 0.72, 0],
    [L.rBase2 * 0.72, 0.024 * S],
    [L.rBase2 * 0.64, 0.044 * S],
    [0, 0.044 * S]
  ], 16);
  const collarMesh = markNamedPart(makeMesh('plinth_base_collar', collarGeo, matBrass));
  collarMesh.position.set(0, L.daisTopY - 0.008 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 4 Diagonal Stone Buttresses anchoring shaft into dais
  const buttressPts = [
    [-0.08 * S, 0],
    [0.14 * S, 0],
    [0.11 * S, 0.06 * S],
    [0.02 * S, 0.24 * S],
    [-0.08 * S, 0.24 * S]
  ];
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.092 * S, 0.010 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1
  }));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const bMesh = makeMesh(`plinth_buttress_${i + 1}`, buttressGeo, matStoneTrim);
    const dist = L.shaftW * 0.44;
    bMesh.position.set(Math.sin(ang) * dist, L.daisTopY - 0.012 * S, Math.cos(ang) * dist);
    bMesh.rotation.y = ang;
    animGroup.add(bMesh);
  }
  buttressGeo.dispose();

  // 2. Tapered Central Column Shaft + 4 Recessed Runic Niches
  const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH + 0.03 * S, L.shaftW, 0.036 * S, {
    segments: 2, smoothness: 2.35, taper: 0.86, taperAnchor: 'bottom'
  }));
  const shaftMesh = markNamedPart(makeMesh('plinth_shaft', shaftGeo, matStone));
  shaftMesh.position.set(0, L.shaftMidY, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const nicheW = L.shaftW * 0.56;
  const nicheH = L.shaftH * 0.68;
  const nicheD = 0.068 * S;
  const nicheDist = L.shaftW * 0.5 - 0.004 * S;
  const runeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, nicheH * 0.72, 0.022 * S, 0.006 * S, 1, 2.8));

  const nicheFaces = [
    { tag: 'f', upAxis: '+z', pos: [0, L.shaftMidY, nicheDist], size: [nicheW, nicheH, nicheD], runePos: [0, L.shaftMidY, nicheDist + 0.018 * S], rotY: 0 },
    { tag: 'b', upAxis: '-z', pos: [0, L.shaftMidY, -nicheDist], size: [nicheW, nicheH, nicheD], runePos: [0, L.shaftMidY, -nicheDist - 0.018 * S], rotY: 0 },
    { tag: 'l', upAxis: '+x', pos: [nicheDist, L.shaftMidY, 0], size: [nicheD, nicheH, nicheW], runePos: [nicheDist + 0.018 * S, L.shaftMidY, 0], rotY: Math.PI / 2 },
    { tag: 'r', upAxis: '-x', pos: [-nicheDist, L.shaftMidY, 0], size: [nicheD, nicheH, nicheW], runePos: [-nicheDist - 0.018 * S, L.shaftMidY, 0], rotY: Math.PI / 2 }
  ];

  for (const nf of nicheFaces) {
    const nGeo = makeRecessedPanel(nf.size[0], nf.size[1], nf.size[2], 0.032 * S, 0.020 * S, 0.008 * S, { upAxis: nf.upAxis });
    const nMesh = makeMesh(`shaft_niche_${nf.tag}`, nGeo, matStoneTrim);
    nMesh.position.set(nf.pos[0], nf.pos[1], nf.pos[2]);
    animGroup.add(nMesh);
    nGeo.dispose();

    const rBar = makeMesh(`shaft_rune_${nf.tag}`, runeBarGeo, matGem, false);
    rBar.position.set(nf.runePos[0], nf.runePos[1], nf.runePos[2]);
    rBar.rotation.y = nf.rotY;
    animGroup.add(rBar);
  }
  runeBarGeo.dispose();

  // Asymmetric Ceremonial Banner Sash draped on front-left shaft edge
  const sashGeo = makeSubdividedSheet(0.11 * S, L.shaftH * 0.56, 0.012 * S, {
    segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.78,
    curveZ: 0.022 * S, pleatAmp: 0.006 * S, pleatCount: 2, centered: false
  });
  const sashMesh = markNamedPart(makeMesh('plinth_hero_sash', sashGeo, matCloth));
  sashMesh.receiveShadow = false;
  sashMesh.position.set(L.shaftW * 0.28, L.daisTopY + L.shaftH - 0.02 * S, L.shaftW * 0.45 + 0.012 * S);
  sashMesh.rotation.y = 0.24;
  animGroup.add(sashMesh);
  sashGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.026 * S, 0.026 * S, 0.006 * S, 1, 3.0));
  const claspMesh = makeMesh('plinth_sash_clasp', claspGeo, matBrass);
  claspMesh.position.set(L.shaftW * 0.28, L.daisTopY + L.shaftH - 0.015 * S, L.shaftW * 0.45 + 0.016 * S);
  claspMesh.rotation.y = 0.24;
  animGroup.add(claspMesh);
  claspGeo.dispose();

  // 3. Flared Capital Neck & Hollow Recessed Altar Deck
  const neckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capNeckW, L.capNeckH + 0.02 * S, L.capNeckW, 0.022 * S, {
    segments: 2, smoothness: 2.4, taper: 1.24, taperAnchor: 'bottom'
  }));
  const neckMesh = markNamedPart(makeMesh('plinth_capital_neck', neckGeo, matStoneTrim));
  neckMesh.position.set(0, L.capNeckY, 0);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const deckGeo = makeRecessedPanel(L.capW, L.capH, L.capW, 0.072 * S, 0.052 * S, 0.018 * S, { upAxis: '+y' });
  const deckMesh = markNamedPart(makeMesh('plinth_capital_deck', deckGeo, matStone));
  deckMesh.position.set(0, L.capTopY - L.capH * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // Front & Rear Frieze Crest Decals on Capital Deck
  const matFriezeDecal = makeCanvasDecal('mat_plinth_frieze_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B35';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA RELIC', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.25 });

  mountSurfaceDecal('plinth_front_frieze', deckMesh, matFriezeDecal, [L.capW * 0.56, L.capH * 0.52], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('plinth_rear_frieze', deckMesh, matFriezeDecal, [L.capW * 0.56, L.capH * 0.52], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Circular Rune Basin Decal on Top Cradle Floor (for top_down polish)
  const matTopRune = makeCanvasDecal('mat_plinth_top_rune', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.44;
    ctx2d.fillStyle = '#1E232C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 10, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = gemHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.62, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rOuter * 0.32, cy + Math.sin(a) * rOuter * 0.32);
      ctx2d.lineTo(cx + Math.cos(a) * rOuter * 0.84, cy + Math.sin(a) * rOuter * 0.84);
      ctx2d.stroke();
    }
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.25, metalness: 0.2,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });
  mountSurfaceDecal('plinth_top_rune_seal', deckMesh, matTopRune, [L.capW * 0.64, L.capW * 0.64], {
    face: '+y', shape: 'circle', insideRecess: true, recessDepth: 0.052 * S, surfaceOffset: 0.004 * S, parent: animGroup
  });

  // Brass Inner Bezel Ring inside Altar Basin
  const rBezel = L.capW * 0.35;
  const bezelMesh = makeMesh('plinth_cradle_bezel', new THREE.TorusGeometry(rBezel, 0.015 * S, 8, 24), matBrass);
  bezelMesh.rotation.x = Math.PI / 2;
  bezelMesh.position.set(0, L.capTopY - 0.046 * S, 0);
  animGroup.add(bezelMesh);

  // 4 Capital Corner Brass Brackets, Domed Rivets & Curved Containment Claws
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, L.capH + 0.012 * S, 0.075 * S, 0.012 * S, 1, 3.0));
  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const clawPts = [
    [0, -0.025 * S, 0],
    [0, 0.065 * S, 0.022 * S],
    [0, 0.165 * S, 0.058 * S],
    [0, 0.235 * S, 0.028 * S]
  ];
  const clawGeo = makeTaperedTube(clawPts, [0.028 * S, 0.024 * S, 0.018 * S, 0.009 * S], 10, 6, {
    profile: 'd_trim', normalHint: [0, 0, 1]
  });

  for (let i = 0; i < 4; i++) {
    const sx = i < 2 ? 1 : -1;
    const sz = i % 2 === 0 ? 1 : -1;
    const cOff = L.capW * 0.5 - 0.022 * S;

    const br = makeMesh(`plinth_cap_bracket_${i + 1}`, bracketGeo, matBrass);
    br.position.set(sx * cOff, L.capTopY - L.capH * 0.5, sz * cOff);
    animGroup.add(br);

    const rv = makeMesh(`plinth_cap_rivet_${i + 1}`, rivetGeo, matIron);
    rv.position.set(sx * (cOff + 0.028 * S), L.capTopY - L.capH * 0.5, sz * (cOff + 0.028 * S));
    animGroup.add(rv);

    const claw = makeMesh(`plinth_cradle_claw_${i + 1}`, clawGeo, matIron);
    const clawDist = L.capW * 0.36;
    claw.position.set(sx * clawDist, L.capTopY - 0.010 * S, sz * clawDist);
    claw.rotation.y = Math.atan2(-sx, -sz);
    animGroup.add(claw);
  }
  bracketGeo.dispose();
  rivetGeo.dispose();
  clawGeo.dispose();

  // 4. Optional Structure: Levitating Relic Crystal Core & Orbiting Gyro Ring
  if (L.hasRelicOrb) {
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.relicCenterY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.035 * S, bobHz: 0.75 }
    }));

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.115 * S, 0)));
    crystalGeo.scale(0.85, 1.48, 0.85);
    const crystalMesh = markNamedPart(makeMesh('relic_core_crystal', crystalGeo, matGem, false));
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);
    crystalGeo.dispose();

    const rGyro = 0.165 * S;
    const gyroRing = makeMesh('relic_gyro_band', new THREE.TorusGeometry(rGyro, 0.012 * S, 8, 28), matBrass, false);
    gyroRing.rotation.set(0.38, 0, 0.28);
    gyroRing.userData.allowFloat = true;
    corePivot.add(gyroRing);

    const rOuterRing = 0.205 * S;
    const outerRing = makeMesh('relic_outer_ring', new THREE.TorusGeometry(rOuterRing, 0.008 * S, 8, 28), matIron, false);
    outerRing.rotation.set(-0.48, 0.4, -0.22);
    outerRing.userData.allowFloat = true;
    corePivot.add(outerRing);

    const rOrb = 0.152 * S;
    const glassOrb = makeMesh('relic_glass_orb', new THREE.SphereGeometry(rOrb, 16, 12), matGlass, false);
    glassOrb.userData.allowFloat = true;
    corePivot.add(glassOrb);

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    shardGeo.scale(0.65, 1.6, 0.65);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const sh = makeMesh(`relic_orbit_shard_${i + 1}`, shardGeo, matBrass, false);
      sh.position.set(Math.cos(a) * (rOuterRing + 0.025 * S), Math.sin(i * 1.5) * 0.035 * S, Math.sin(a) * (rOuterRing + 0.025 * S));
      sh.rotation.set(0.25, a, 0.35);
      sh.userData.allowFloat = true;
      corePivot.add(sh);
    }
    shardGeo.dispose();
  }

  // 5. Optional Structure: 4 Corner Arena Braziers on Dais Tier 1
  if (L.hasCornerBraziers) {
    const brazierH = 0.26 * S;
    const stemGeo = makeLatheProfile([
      [0, 0],
      [0.056 * S, 0],
      [0.048 * S, 0.025 * S],
      [0.028 * S, 0.075 * S],
      [0.022 * S, 0.155 * S],
      [0.042 * S, 0.185 * S],
      [0.078 * S, 0.235 * S],
      [0.068 * S, brazierH],
      [0, brazierH - 0.022 * S]
    ], 12);
    const bowlTrimGeo = new THREE.TorusGeometry(0.074 * S, 0.010 * S, 6, 14);
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));

    const rBrazier = L.rBase1 * 0.78;
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const bx = Math.cos(ang) * rBrazier;
      const bz = Math.sin(ang) * rBrazier;
      const tilt = (rand() - 0.5) * 0.035;

      const stem = makeMesh(`arena_brazier_stand_${i + 1}`, stemGeo, matIron);
      stem.position.set(bx, L.hBase1 - 0.015 * S, bz);
      stem.rotation.z = tilt;
      animGroup.add(stem);

      const trim = makeMesh(`arena_brazier_rim_${i + 1}`, bowlTrimGeo, matBrass);
      trim.rotation.x = Math.PI / 2;
      trim.position.set(bx, L.hBase1 + brazierH - 0.022 * S, bz);
      animGroup.add(trim);

      const ember = makeMesh(`arena_brazier_ember_${i + 1}`, emberGeo, matGem, false);
      ember.position.set(bx, L.hBase1 + brazierH - 0.008 * S, bz);
      ember.rotation.set(0.3 * i, 0.6 * i, 0.2);
      animGroup.add(ember);

      makeStrutBetween(
        `arena_brazier_brace_${i + 1}`,
        [bx * 0.86, L.hBase1 + 0.06 * S, bz * 0.86],
        [bx * 0.68, L.daisTopY - 0.02 * S, bz * 0.68],
        0.012 * S,
        matIron,
        { embed: 0.018 * S, parent: animGroup }
      );
    }
    stemGeo.dispose();
    bowlTrimGeo.dispose();
    emberGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.capTopY - 0.048 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.relicCenterY, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider([base1Mesh, base2Mesh], {
    name: 'col_plinth_dais',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([shaftMesh, neckMesh, deckMesh], {
    name: 'col_plinth_column',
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