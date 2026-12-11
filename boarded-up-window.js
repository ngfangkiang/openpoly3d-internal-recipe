// Asset: boarded_up_window | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Architectural boarded-up window barricade with stone surround, cracked sash glass, iron grille, staggered planks, and hinged storm shutters.
export const meta = {
  id: 'boarded_up_window',
  name: 'Boarded Up Window',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'destructible_barricade', 'interactive_shutters', 'customizable_colorway'],
  sceneTags: ['window', 'boarded', 'barricade', 'debris', 'abandoned', 'survival', 'destructible', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    window_sill: 'Outer stone window sill ledge for placing lanterns, bottles, or small survival props',
    interior_socket: 'Inside recessed window bay behind the barricade planks for ambient glow or peeking props',
    top_stack: 'Top center of stone lintel header for mounting vines, signage, or wall lights'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_timber',
      options: ['weathered_timber', 'quarantine_hazard', 'charred_manor']
    },
    windowWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.24,
      min: 0.95,
      max: 1.60,
      step: 0.05
    },
    plankCount: {
      type: 'integer',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasIronGrille: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.15,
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
      label: 'Weathered Timber Barricade',
      values: { colorway: 'weathered_timber', windowWidth: 1.24, plankCount: 5, hasIronGrille: true, openAmount: 0.15, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Narrow Charred Casement',
      values: { colorway: 'charred_manor', windowWidth: 0.95, plankCount: 3, hasIronGrille: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Quarantine Bulkhead',
      values: { colorway: 'quarantine_hazard', windowWidth: 1.60, plankCount: 7, hasIronGrille: true, openAmount: 0.45, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Eerie Night Safehouse',
      values: { colorway: 'quarantine_hazard', windowWidth: 1.30, plankCount: 6, hasIronGrille: true, openAmount: 0.30, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open-Shutter Ruin',
      values: { colorway: 'charred_manor', windowWidth: 1.45, plankCount: 4, hasIronGrille: false, openAmount: 0.70, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'barricaded_wooden_door',
    'shattered_brick_rubble_pile',
    'rusted_crowbar_crate',
    'hazard_quarantine_signpost'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_timber', 'quarantine_hazard', 'charred_manor'], 'weathered_timber');
  const windowWidth = clamp(options.windowWidth, 0.95, 1.60, 1.24);
  const plankCount = clampInt(options.plankCount, 3, 7, 5);
  const hasIronGrille = options.hasIronGrille !== undefined ? Boolean(options.hasIronGrille) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, windowWidth, plankCount, hasIronGrille, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    weathered_timber: {
      stone: '#7A828E', frame: '#5E4028', plank: '#9C6B3F', plankAlt: '#B68656',
      iron: '#3A414A', brass: '#C88A3B', glass: '#8FD3F4', glow: '#FF9E2C',
      decalBg: '#5C3C20', decalText: '#F2C94C'
    },
    quarantine_hazard: {
      stone: '#6B737E', frame: '#444C56', plank: '#B0854B', plankAlt: '#CFA254',
      iron: '#2E343C', brass: '#E2A632', glass: '#9AD9EC', glow: '#00E5FF',
      decalBg: '#2C3138', decalText: '#F5B82E'
    },
    charred_manor: {
      stone: '#585F6A', frame: '#3B2C24', plank: '#6B4932', plankAlt: '#845D40',
      iron: '#282D34', brass: '#B68542', glass: '#7CB0C6', glow: '#FF5A36',
      decalBg: '#2B201A', decalText: '#E89B48'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_timber;

  const S = scaleVal;
  const frameW = windowWidth * S;
  const frameH = 1.56 * S;
  const frameD = 0.20 * S;
  const casingThick = 0.115 * S;
  const recessDepth = 0.145 * S;
  const innerW = frameW - casingThick * 2;
  const innerH = frameH - casingThick * 2;
  const sillH = 0.088 * S;
  const sillW = frameW + 0.16 * S;
  const sillD = frameD + 0.085 * S;
  const lintelH = 0.125 * S;
  const lintelW = frameW + 0.14 * S;
  const lintelD = frameD + 0.055 * S;
  const baseY = sillH;
  const centerY = baseY + frameH * 0.5;
  const topY = baseY + frameH;
  const recessBackZ = frameD - recessDepth;
  const sashZ = recessBackZ + 0.048 * S;
  const glassZ = sashZ + 0.008 * S;
  const grilleZ = frameD - 0.026 * S;
  const plankThick = 0.032 * S;
  const plankZ1 = frameD + plankThick * 0.5 + 0.006 * S;
  const plankZ2 = plankZ1 + plankThick + 0.008 * S;
  const shutterW = Math.min(frameW * 0.44, 0.54 * S);
  const shutterH = frameH - 0.08 * S;
  const shutterD = 0.040 * S;
  const shutterHingeX = frameW * 0.5 + 0.032 * S;
  const shutterHingeZ = frameD - 0.028 * S;
  const rNail = 0.011 * S;
  const rPin = 0.012 * S;
  const rBar = 0.011 * S;

  const L = strictLayout({
    S, frameW, frameH, frameD, casingThick, recessDepth, innerW, innerH,
    sillH, sillW, sillD, lintelH, lintelW, lintelD, baseY, centerY, topY,
    recessBackZ, sashZ, glassZ, grilleZ, plankThick, plankZ1, plankZ2,
    shutterW, shutterH, shutterD, shutterHingeX, shutterHingeZ, rNail, rPin, rBar,
    plankCount, hasIronGrille: hasIronGrille ? 1 : 0, openAmount
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matStone = makeMat('mat_win_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matFrame = makeMat('mat_win_frame', 'wood_natural', {
    color: pal.frame, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matPlank = makeMat('mat_win_plank', 'wood_natural', {
    color: pal.plank, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matPlankAlt = makeMat('mat_win_plank_alt', 'wood_natural', {
    color: pal.plankAlt, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_win_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_win_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_win_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.14,
    transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_win_glow', 'emissive_core', {
    color: '#1C222B', roughness: 0.52, metalness: 0.04,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.04,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.04,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.45,
    nightUseAccent: false
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_timber;
    if (matByName.mat_win_stone) matByName.mat_win_stone.color.set(p.stone);
    if (matByName.mat_win_frame) matByName.mat_win_frame.color.set(p.frame);
    if (matByName.mat_win_plank) matByName.mat_win_plank.color.set(p.plank);
    if (matByName.mat_win_plank_alt) matByName.mat_win_plank_alt.color.set(p.plankAlt);
    if (matByName.mat_win_iron) matByName.mat_win_iron.color.set(p.iron);
    if (matByName.mat_win_brass) matByName.mat_win_brass.color.set(p.brass);
    if (matByName.mat_win_glass) matByName.mat_win_glass.color.set(p.glass);
    if (matByName.mat_win_glow) {
      setDayEmissive(matByName.mat_win_glow, p.glow, 0.04);
      setNightEmissive(matByName.mat_win_glow, p.glow, 1.45);
    }
  });

  // 1. Primary Architectural Stone Surround, Lintel, Keystone, Sill & Quoins
  const casingGeo = makeRecessedPanel(L.frameW, L.frameH, L.frameD, L.casingThick, L.recessDepth, 0.016 * S, { upAxis: '+z' });
  const casingMesh = markNamedPart(makeMesh('window_stone_casing', casingGeo, matStone));
  casingMesh.position.set(0, L.centerY, L.frameD * 0.5);
  animGroup.add(casingMesh);
  casingGeo.dispose();

  const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sillW, L.sillH, L.sillD, 0.016 * S, 2, smooth));
  const sillMesh = markNamedPart(makeMesh('window_stone_sill', sillGeo, matStone));
  sillMesh.position.set(0, L.sillH * 0.5, L.sillD * 0.5);
  animGroup.add(sillMesh);
  sillGeo.dispose();

  const corbelPts = [
    [-0.048 * S, 0.045 * S], [0.048 * S, 0.045 * S],
    [0.036 * S, -0.042 * S], [-0.036 * S, -0.042 * S]
  ];
  const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, L.sillD - 0.045 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  for (const [idx, sx] of [-1, 1].entries()) {
    const corbel = makeMesh(`window_sill_corbel_${idx === 0 ? 'l' : 'r'}`, corbelGeo, matStone);
    corbel.position.set(sx * (L.frameW * 0.36), -0.032 * S, (L.sillD - 0.045 * S) * 0.5 + 0.012 * S);
    animGroup.add(corbel);
  }
  corbelGeo.dispose();

  const lintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lintelW, L.lintelH, L.lintelD, 0.018 * S, 2, smooth));
  const lintelMesh = markNamedPart(makeMesh('window_stone_lintel', lintelGeo, matStone));
  lintelMesh.position.set(0, L.topY + L.lintelH * 0.5 - 0.006 * S, L.lintelD * 0.5);
  animGroup.add(lintelMesh);
  lintelGeo.dispose();

  const keyPts = [
    [-0.095 * S, 0.088 * S], [0.095 * S, 0.088 * S],
    [0.064 * S, -0.072 * S], [-0.064 * S, -0.072 * S]
  ];
  const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keyPts, L.lintelD + 0.022 * S, 0.010 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const keystoneMesh = markNamedPart(makeMesh('window_lintel_keystone', keystoneGeo, matStone));
  keystoneMesh.position.set(0, L.topY + L.lintelH * 0.52, (L.lintelD + 0.022 * S) * 0.5);
  animGroup.add(keystoneMesh);
  keystoneGeo.dispose();

  const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.145 * S, L.frameD - 0.028 * S, 0.012 * S, 2, smooth));
  for (const sx of [-1, 1]) {
    for (let qi = 0; qi < 3; qi++) {
      const qy = L.baseY + L.frameH * (0.20 + qi * 0.30);
      const q = makeMesh(`window_quoin_${sx < 0 ? 'l' : 'r'}_${qi + 1}`, quoinGeo, matStone);
      q.position.set(sx * (L.frameW * 0.5 + 0.022 * S), qy, L.frameD * 0.5 - 0.006 * S);
      animGroup.add(q);
    }
  }
  quoinGeo.dispose();

  // Rear wall-anchor flange & iron tie plates (back_34 detail)
  const backFlangeGeo = makeRoundedBox(L.frameW - 0.04 * S, L.frameH - 0.04 * S, 0.024 * S, 0.008 * S, 1, 2.4);
  const backFlange = makeMesh('window_back_flange', backFlangeGeo, matFrame);
  backFlange.position.set(0, L.centerY, 0.012 * S);
  animGroup.add(backFlange);
  backFlangeGeo.dispose();

  const anchorPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.055 * S, 0.018 * S, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const ap = makeMesh(`window_back_anchor_${sx < 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, anchorPlateGeo, matIron);
      ap.position.set(sx * (L.frameW * 0.36), L.centerY + sy * (L.frameH * 0.36), 0.009 * S);
      animGroup.add(ap);
    }
  }
  anchorPlateGeo.dispose();

  // 2. Interior Recessed Glow Panel, Timber Sash & Cracked Glass Shards
  const glowGeo = makeRoundedBox(L.innerW - 0.016 * S, L.innerH - 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.2);
  const glowMesh = markNamedPart(makeMesh('window_interior_glow', glowGeo, matGlow, false));
  glowMesh.position.set(0, L.centerY, L.recessBackZ + 0.012 * S);
  animGroup.add(glowMesh);
  glowGeo.dispose();

  const sashBarT = 0.042 * S;
  const sashBarD = 0.036 * S;
  const hSashGeo = makeRoundedBox(L.innerW - 0.008 * S, sashBarT, sashBarD, 0.006 * S, 1, 2.4);
  const vSashGeo = makeRoundedBox(sashBarT, L.innerH - 0.008 * S, sashBarD - 0.008 * S, 0.006 * S, 1, 2.4);
  for (const [si, sy] of [-1, 0, 1].entries()) {
    const bar = makeMesh(`window_sash_h_${si + 1}`, hSashGeo, matFrame);
    const yPos = sy === 0 ? L.centerY + 0.04 * S : L.centerY + sy * (L.innerH * 0.5 - sashBarT * 0.5);
    bar.position.set(0, yPos, L.sashZ);
    animGroup.add(bar);
  }
  for (const [si, sx] of [-1, 0, 1].entries()) {
    const bar = makeMesh(`window_sash_v_${si + 1}`, vSashGeo, matFrame);
    const xPos = sx === 0 ? 0 : sx * (L.innerW * 0.5 - sashBarT * 0.5);
    bar.position.set(xPos, L.centerY, L.sashZ - 0.008 * S);
    animGroup.add(bar);
  }
  hSashGeo.dispose();
  vSashGeo.dispose();

  const shardSpecs = [
    { name: 'glass_shard_tl', pts: [[-0.46, 0.46], [-0.04, 0.46], [-0.04, 0.16], [-0.24, 0.22], [-0.46, 0.08]] },
    { name: 'glass_shard_tr', pts: [[0.04, 0.46], [0.46, 0.46], [0.46, 0.12], [0.22, 0.28], [0.04, 0.20]] },
    { name: 'glass_shard_bl', pts: [[-0.46, -0.06], [-0.18, -0.14], [-0.04, -0.46], [-0.46, -0.46]] },
    { name: 'glass_shard_br', pts: [[0.04, -0.24], [0.26, -0.10], [0.46, -0.04], [0.46, -0.46], [0.04, -0.46]] }
  ];
  for (const sp of shardSpecs) {
    const pts = sp.pts.map(([ux, uy]) => [ux * (L.innerW - sashBarT * 1.4), uy * (L.innerH - sashBarT * 1.4)]);
    const sGeo = makeBeveledExtrude(pts, 0.008 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 });
    const sMesh = makeMesh(sp.name, sGeo, matGlass, false);
    sMesh.position.set(0, L.centerY, L.glassZ);
    animGroup.add(sMesh);
    sGeo.dispose();
  }

  // 3. Optional Forged Iron Security Grille (Structure Knob)
  if (hasIronGrille) {
    const barCount = L.frameW > 1.35 * S ? 4 : 3;
    const collarGeo = new THREE.CylinderGeometry(L.rBar * 1.65, L.rBar * 1.65, 0.024 * S, 8);
    for (let bi = 0; bi < barCount; bi++) {
      const frac = (bi + 1) / (barCount + 1) - 0.5;
      const bx = frac * (L.innerW - 0.08 * S);
      const barGeo = makeTaperedTube(
        [[bx, L.baseY + L.casingThick - 0.015 * S, L.grilleZ], [bx, L.topY - L.casingThick + 0.015 * S, L.grilleZ]],
        L.rBar, 6, 8
      );
      animGroup.add(makeMesh(`window_grille_bar_${bi + 1}`, barGeo, matIron));
      barGeo.dispose();

      for (const [ci, cy] of [L.baseY + L.casingThick + 0.008 * S, L.topY - L.casingThick - 0.008 * S].entries()) {
        const col = makeMesh(`window_grille_collar_${bi + 1}_${ci + 1}`, collarGeo, matIron);
        col.position.set(bx, cy, L.grilleZ);
        animGroup.add(col);
      }
    }
    collarGeo.dispose();

    const tieBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.02 * S, 0.028 * S, 0.018 * S, 0.005 * S, 1, 2.4));
    const tieBar = markNamedPart(makeMesh('window_grille_tiebar', tieBarGeo, matIron));
    tieBar.position.set(0, L.centerY - 0.06 * S, L.grilleZ + 0.012 * S);
    animGroup.add(tieBar);
    tieBarGeo.dispose();
  }

  // 4. Staggered Timber Barricade Planks, Diagonal Cross-Board, Nails & Warning Stencil
  const nailHeadGeo = new THREE.SphereGeometry(L.rNail, 6, 5);
  const nailStemGeo = new THREE.CylinderGeometry(L.rNail * 0.42, L.rNail * 0.36, 0.016 * S, 6);
  const horizCount = Math.max(2, plankCount - 1);
  const plankBandH = L.frameH * 0.82;
  const plankStartY = L.centerY - plankBandH * 0.5;

  for (let pi = 0; pi < horizCount; pi++) {
    const t = horizCount > 1 ? pi / (horizCount - 1) : 0.5;
    const py = plankStartY + t * plankBandH + (rand() - 0.5) * 0.035 * S;
    const pw = L.frameW + (0.04 + rand() * 0.14) * S;
    const ph = (0.145 + rand() * 0.038) * S;
    const tiltZ = (rand() - 0.5) * 0.11;
    const pMat = pi % 2 === 0 ? matPlank : matPlankAlt;
    const pGeo = bakeConvexEdgeHighlight(makeRoundedBox(pw, ph, L.plankThick, 0.009 * S, 2, smooth));
    const pMesh = markNamedPart(makeMesh(`barricade_plank_${pi + 1}`, pGeo, pMat));
    pMesh.position.set((rand() - 0.5) * 0.04 * S, py, L.plankZ1 + (pi % 2) * 0.004 * S);
    pMesh.rotation.z = tiltZ;
    animGroup.add(pMesh);
    pGeo.dispose();

    for (const sx of [-1, 1]) {
      const nx = pMesh.position.x + sx * (L.frameW * 0.5 - L.casingThick * 0.48);
      const ny = py + Math.sin(tiltZ) * sx * (L.frameW * 0.42);
      const nz = pMesh.position.z + L.plankThick * 0.5;
      const head = makeMesh(`plank_${pi + 1}_nail_${sx < 0 ? 'l' : 'r'}`, nailHeadGeo, matIron);
      head.position.set(nx, ny, nz + L.rNail * 0.35);
      head.scale.set(1.0, 1.0, 0.55);
      animGroup.add(head);
    }
  }

  // Hero Asymmetric Diagonal Cross-Plank (frontmost unobstructed host for warning decal)
  const diagLen = Math.hypot(L.frameW * 0.96, L.frameH * 0.62);
  const diagH = 0.175 * S;
  const diagAngle = 0.42;
  const diagGeo = bakeConvexEdgeHighlight(makeRoundedBox(diagLen, diagH, L.plankThick, 0.010 * S, 2, smooth));
  const diagPlank = markNamedPart(makeMesh('barricade_plank_diagonal', diagGeo, matPlankAlt));
  diagPlank.position.set(0.015 * S, L.centerY + 0.02 * S, L.plankZ2);
  diagPlank.rotation.z = diagAngle;
  animGroup.add(diagPlank);
  diagGeo.dispose();

  for (const [ni, sx] of [-1, 1].entries()) {
    const dist = diagLen * 0.42;
    const nx = diagPlank.position.x + sx * Math.cos(diagAngle) * dist;
    const ny = diagPlank.position.y + sx * Math.sin(diagAngle) * dist;
    const nz = L.plankZ2 + L.plankThick * 0.5;
    const head = makeMesh(`diag_nail_${ni + 1}`, nailHeadGeo, matBrass);
    head.position.set(nx, ny, nz + L.rNail * 0.45);
    head.scale.set(1.1, 1.1, 0.6);
    animGroup.add(head);

    const stem = makeMesh(`diag_nail_stem_${ni + 1}`, nailStemGeo, matIron);
    stem.rotation.x = Math.PI * 0.5;
    stem.position.set(nx, ny, nz);
    animGroup.add(stem);
  }
  nailHeadGeo.dispose();
  nailStemGeo.dispose();

  // Forged Iron Corner Reinforcing Straps on Casing
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.044 * S, 0.016 * S, 0.005 * S, 1, 2.5));
  for (const [si, sx, sy] of [[1, -1, 1], [2, 1, -1]]) {
    const strap = makeMesh(`casing_iron_strap_${si}`, strapGeo, matIron);
    strap.position.set(sx * (L.frameW * 0.5 - 0.065 * S), L.centerY + sy * (L.frameH * 0.5 - 0.045 * S), L.frameD + 0.006 * S);
    animGroup.add(strap);
  }
  strapGeo.dispose();

  // Warning Stencil Decal mounted directly on unobstructed diagonal plank front face
  const matStencil = makeCanvasDecal('mat_win_warning_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.decalText;
    for (let x = -h; x < w + h; x += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x - 10, h);
      ctx2d.lineTo(x - 28, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(28, 22, w - 56, h - 44);
    ctx2d.strokeStyle = pal.decalText;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(32, 26, w - 64, h - 52);
    ctx2d.fillStyle = pal.decalText;
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KEEP OUT', w * 0.5, h * 0.52, w - 92);
  }, { width: 512, height: 128, roughness: 0.72, metalness: 0.04 });

  mountSurfaceDecal('barricade_warning_stencil', diagPlank, matStencil, [0.56 * S, 0.125 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: diagPlank
  });

  // 5. Articulated Hinged Storm Shutters (Zeroed Rest Pose + Safe Outer +Z Sweep)
  const openAng = L.openAmount * 1.38;
  const stileW = 0.062 * S;
  const louverCount = 5;
  const louverW = L.shutterW - stileW * 1.75;
  const louverH = 0.056 * S;
  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.shutterH, L.shutterD, 0.008 * S, 1, smooth));
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shutterW - stileW * 1.2, stileW * 1.05, L.shutterD - 0.004 * S, 0.007 * S, 1, smooth));
  const louverGeo = makeRoundedBox(louverW, louverH, 0.016 * S, 0.004 * S, 1, 2.3);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.036 * S, 0.014 * S, 0.004 * S, 1, 2.5));
  const hingePinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.072 * S, 8);
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.068 * S, 0.022 * S, 0.006 * S, 1, 2.5));

  const shutterOffsets = [];
  for (const side of ['l', 'r']) {
    const dir = side === 'l' ? -1 : 1;
    const pivotName = `door_${side}_pivot`;
    const limitsY = side === 'l' ? [0, 85] : [-85, 0];
    const previewRotY = side === 'l' ? openAng : -openAng;

    const shutterPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [dir * L.shutterHingeX, L.centerY, L.shutterHingeZ], {
      role: 'shutter_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: limitsY },
      defaultOpenRatio: L.openAmount
    }));
    const shutterOffset = makeOffsetGroup(shutterPivot, `door_${side}_open_offset`, { rot: [0, previewRotY, 0] });
    shutterOffsets.push(shutterOffset);

    const innerStile = makeMesh(`shutter_${side}_stile_in`, stileGeo, matFrame);
    innerStile.position.set(dir * (stileW * 0.5 + 0.012 * S), 0, 0);
    shutterOffset.add(innerStile);

    const outerStile = makeMesh(`shutter_${side}_stile_out`, stileGeo, matFrame);
    outerStile.position.set(dir * (L.shutterW - stileW * 0.5 + 0.012 * S), 0, 0);
    shutterOffset.add(outerStile);

    for (const [ri, ry] of [L.shutterH * 0.5 - stileW * 0.52, 0, -L.shutterH * 0.5 + stileW * 0.52].entries()) {
      const rail = makeMesh(`shutter_${side}_rail_${ri + 1}`, railGeo, matFrame);
      rail.position.set(dir * (L.shutterW * 0.5 + 0.012 * S), ry, 0);
      shutterOffset.add(rail);
    }

    for (let li = 0; li < louverCount; li++) {
      const frac = (li + 0.5) / louverCount - 0.5;
      const ly = frac * (L.shutterH - stileW * 2.8);
      const luv = makeMesh(`shutter_${side}_louver_${li + 1}`, louverGeo, matPlank);
      luv.position.set(dir * (L.shutterW * 0.5 + 0.012 * S), ly, 0);
      luv.rotation.x = 0.36;
      if (side === 'r' && li === 0) luv.rotation.z = 0.065;
      shutterOffset.add(luv);
    }

    for (const [hi, hy] of [L.shutterH * 0.34, -L.shutterH * 0.34].entries()) {
      const pin = makeMesh(`shutter_${side}_hinge_pin_${hi + 1}`, hingePinGeo, matIron);
      pin.position.set(0, hy, 0);
      shutterOffset.add(pin);

      const strap = makeMesh(`shutter_${side}_hinge_strap_${hi + 1}`, hingeStrapGeo, matIron);
      strap.position.set(dir * 0.088 * S, hy, L.shutterD * 0.5 + 0.005 * S);
      shutterOffset.add(strap);
    }

    const latch = makeMesh(`shutter_${side}_latch`, latchGeo, matBrass);
    latch.position.set(dir * (L.shutterW - 0.025 * S), -0.02 * S, L.shutterD * 0.5 + 0.010 * S);
    shutterOffset.add(latch);
  }
  stileGeo.dispose();
  railGeo.dispose();
  louverGeo.dispose();
  hingeStrapGeo.dispose();
  hingePinGeo.dispose();
  latchGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('window_sill', animGroup, [0, L.sillH, L.sillD - 0.05 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.centerY, L.recessBackZ + 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topY + L.lintelH, L.lintelD * 0.55], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([casingMesh, sillMesh, lintelMesh, diagPlank], {
    name: 'col_window_barricade',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(shutterOffsets[0], {
    name: 'col_shutter_l',
    type: 'box',
    parentNode: shutterOffsets[0],
    layer: 'prop'
  });
  addAutoCollider(shutterOffsets[1], {
    name: 'col_shutter_r',
    type: 'box',
    parentNode: shutterOffsets[1],
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}