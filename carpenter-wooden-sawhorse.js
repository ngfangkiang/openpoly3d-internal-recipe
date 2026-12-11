// Asset: carpenter_wooden_sawhorse | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-Chibi A-Frame Carpenter Sawhorse with Steel Gussets, Lower Tool Tray, Clamped Lumber & Side Brass Lantern
export const meta = {
  id: 'carpenter_wooden_sawhorse',
  name: 'Carpenter Wooden Sawhorse',
  pack: 'crafting_resource',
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
  affordances: ['placeable_floor', 'crafting_station', 'surface_mount', 'customizable_colorway'],
  sceneTags: ['carpenter', 'sawhorse', 'woodworking', 'workshop', 'crafting', 'timber', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of sawhorse beam for lumber planks, toolboxes, or small props',
    slot_1: 'Lower tool tray center for hand tools, mallets, or supply crates',
    slot_2: 'Right beam utility hook for hanging hand saws, squares, or work lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_pine',
      options: ['warm_pine', 'aged_oak', 'workshop_cedar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    beamLength: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.80,
      max: 1.35,
      step: 0.05
    },
    hasLowerShelf: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWorkpiece: {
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
      label: 'Warm Pine Workshop Hero',
      values: { colorway: 'warm_pine', accentColor: '', beamLength: 1.05, hasLowerShelf: true, hasWorkpiece: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Trestle',
      values: { colorway: 'aged_oak', accentColor: '', beamLength: 0.80, hasLowerShelf: false, hasWorkpiece: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cedar Timber Horse',
      values: { colorway: 'workshop_cedar', accentColor: '', beamLength: 1.35, hasLowerShelf: true, hasWorkpiece: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late Shift Lantern Horse',
      values: { colorway: 'aged_oak', accentColor: '#FF9E2C', beamLength: 1.10, hasLowerShelf: true, hasWorkpiece: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Tray Trestle',
      values: { colorway: 'workshop_cedar', accentColor: '#00E5FF', beamLength: 1.20, hasLowerShelf: true, hasWorkpiece: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'carpenter_workbench_table',
    'wooden_tool_caddy',
    'stacked_lumber_bundle',
    'iron_hand_saw_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_pine', 'aged_oak', 'workshop_cedar'], 'warm_pine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const beamLength = clamp(options.beamLength, 0.80, 1.35, 1.05);
  const hasLowerShelf = options.hasLowerShelf !== undefined ? Boolean(options.hasLowerShelf) : true;
  const hasWorkpiece = options.hasWorkpiece !== undefined ? Boolean(options.hasWorkpiece) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, beamLength, hasLowerShelf, hasWorkpiece, nightMode, scale: scaleVal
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
    warm_pine:      { wood: '#B6814C', woodLight: '#D4A56A', woodDark: '#784E2B', iron: '#3A414A', brass: '#D4A24C', steel: '#B8C4D0', glow: '#FF9E2C' },
    aged_oak:       { wood: '#8B5E36', woodLight: '#AE7E50', woodDark: '#593920', iron: '#323842', brass: '#C79440', steel: '#9FAAB6', glow: '#FF9E2C' },
    workshop_cedar: { wood: '#9E5838', woodLight: '#C57F56', woodDark: '#64341F', iron: '#3E434B', brass: '#DFAA4E', steel: '#B4C0CC', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_pine;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.55, 2.38);
  const beamL = beamLength * S;
  const beamH = 0.112 * S;
  const beamD = 0.122 * S;
  const capH = 0.024 * S;
  const totalH = 0.76 * S;
  const beamCenterY = totalH - beamH * 0.5;
  const beamBotY = totalH - beamH;
  const beamTopY = totalH;
  const legW = 0.068 * S;
  const legThick = 0.052 * S;
  const legFootH = 0.026 * S;
  const legTopX = beamL * 0.35;
  const legBotX = beamL * 0.43;
  const legTopZ = beamD * 0.24;
  const legBotZ = 0.285 * S;
  const legTopY = beamBotY + 0.024 * S;
  const legBotY = legFootH * 0.74;
  const shelfY = 0.275 * S;
  const tShelf = (shelfY - legBotY) / (legTopY - legBotY);
  const xAtShelf = legBotX + (legTopX - legBotX) * tShelf;
  const zAtShelf = legBotZ + (legTopZ - legBotZ) * tShelf;
  const tGusset = (beamBotY - 0.11 * S - legBotY) / (legTopY - legBotY);
  const xAtGusset = legBotX + (legTopX - legBotX) * tGusset;
  const zAtGusset = legBotZ + (legTopZ - legBotZ) * tGusset;

  const L = strictLayout({
    S, smooth, beamL, beamH, beamD, capH, totalH, beamCenterY, beamBotY, beamTopY,
    legW, legThick, legFootH, legTopX, legBotX, legTopZ, legBotZ, legTopY, legBotY,
    shelfY, xAtShelf, zAtShelf, xAtGusset, zAtGusset
  });

  const matWood = makeMat('mat_sawhorse_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodLight = makeMat('mat_sawhorse_wood_light', 'wood_natural', {
    color: pal.woodLight, roughness: 0.70, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_sawhorse_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_sawhorse_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_sawhorse_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_sawhorse_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_pine;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sawhorse_wood) matByName.mat_sawhorse_wood.color.set(p.wood);
    if (matByName.mat_sawhorse_wood_light) matByName.mat_sawhorse_wood_light.color.set(p.woodLight);
    if (matByName.mat_sawhorse_wood_dark) matByName.mat_sawhorse_wood_dark.color.set(p.woodDark);
    if (matByName.mat_sawhorse_iron) matByName.mat_sawhorse_iron.color.set(p.iron);
    if (matByName.mat_sawhorse_brass) matByName.mat_sawhorse_brass.color.set(p.brass);
    if (matByName.mat_sawhorse_steel) matByName.mat_sawhorse_steel.color.set(p.steel);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.16);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.55);
    }
  });

  const coreNodes = [];

  // Primary: Top Timber Beam + Sacrificial Cap Strip + End Steel Bands
  const beamGeo = makeRoundedBox(L.beamL, L.beamH, L.beamD, 0.014 * S, 2, L.smooth);
  const beamMesh = markNamedPart(makeMesh('sawhorse_top_beam', beamGeo, matWood));
  beamMesh.position.set(0, L.beamCenterY, 0);
  animGroup.add(beamMesh);
  coreNodes.push(beamMesh);
  beamGeo.dispose();

  const capGeo = makeRoundedBox(L.beamL - 0.024 * S, L.capH, L.beamD - 0.016 * S, 0.007 * S, 2, L.smooth);
  const capMesh = markNamedPart(makeMesh('sawhorse_sacrificial_cap', capGeo, matWoodLight));
  capMesh.position.set(0, L.beamTopY + L.capH * 0.5 - 0.003 * S, 0);
  animGroup.add(capMesh);
  coreNodes.push(capMesh);
  capGeo.dispose();

  const endBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.beamH + 0.014 * S, L.beamD + 0.016 * S, 0.008 * S, 1, 2.8));
  const rBolt = 0.011 * S;
  const boltGeo = new THREE.SphereGeometry(rBolt, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const band = makeMesh(`beam_end_band_${tag}`, endBandGeo, matIron);
    band.position.set(sx * (L.beamL * 0.5 - 0.028 * S), L.beamCenterY, 0);
    animGroup.add(band);
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`beam_end_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.beamL * 0.5 - 0.028 * S), L.beamCenterY, sz * (L.beamD * 0.5 + 0.010 * S));
      animGroup.add(bolt);
    }
  }
  endBandGeo.dispose();

  // Front Ruler Stencil & Rear Workshop Stamp Decals
  const matRulerDecal = makeCanvasDecal('mat_beam_ruler_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E8C574';
    for (let i = 0; i <= 24; i++) {
      const tx = 28 + (i / 24) * (w - 56);
      const tickH = i % 4 === 0 ? 34 : (i % 2 === 0 ? 22 : 14);
      ctx2d.fillRect(tx - 1.5, 10, 3, tickH);
    }
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MASTER CARPENTER · NO. 04', w * 0.5, h * 0.68, w - 48);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.18 });
  mountSurfaceDecal('beam_front_ruler', beamMesh, matRulerDecal, [Math.min(0.46 * S, L.beamL * 0.48), L.beamH * 0.68], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearStamp = makeCanvasDecal('mat_beam_rear_stamp', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2E1E12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C99642';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E8C574';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GUILD TIMBER', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 64, roughness: 0.48, metalness: 0.12 });
  mountSurfaceDecal('beam_rear_stamp', beamMesh, matRearStamp, [0.28 * S, L.beamH * 0.58], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Primary: 4 Splayed A-Frame Timber Legs + Anti-Slip Iron Foot Shoes
  const dxLeg = L.legTopX - L.legBotX;
  const dyLeg = L.legTopY - L.legBotY;
  const dzLeg = L.legTopZ - L.legBotZ;
  const legLen = Math.hypot(dxLeg, dyLeg, dzLeg);
  const legGeo = makeRoundedBox(L.legW, legLen, L.legThick, 0.011 * S, 2, L.smooth);
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW + 0.020 * S, L.legFootH, L.legThick + 0.026 * S, 0.008 * S, 1, 2.6));
  const upVec = new THREE.Vector3(0, 1, 0);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pBot = new THREE.Vector3(sx * L.legBotX, L.legBotY, sz * L.legBotZ);
      const pTop = new THREE.Vector3(sx * L.legTopX, L.legTopY, sz * L.legTopZ);
      const dir = new THREE.Vector3().subVectors(pTop, pBot).normalize();
      const mid = new THREE.Vector3().addVectors(pBot, pTop).multiplyScalar(0.5);

      const leg = markNamedPart(makeMesh(`sawhorse_leg_${tag}`, legGeo, matWood));
      leg.position.copy(mid);
      leg.quaternion.setFromUnitVectors(upVec, dir);
      animGroup.add(leg);
      coreNodes.push(leg);

      const shoe = makeMesh(`sawhorse_foot_${tag}`, shoeGeo, matIron);
      shoe.position.set(sx * L.legBotX, L.legFootH * 0.5, sz * L.legBotZ);
      animGroup.add(shoe);
      coreNodes.push(shoe);
    }
  }
  legGeo.dispose();
  shoeGeo.dispose();

  // Secondary: Upper Steel Saddle Brackets, Triangular Wood Gussets, End Crossbars & Longitudinal Stretcher
  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW + 0.036 * S, L.beamH + 0.034 * S, L.beamD + 0.024 * S, 0.010 * S, 1, 2.8));
  const gussetPts = [
    [-L.zAtGusset - 0.012 * S, -0.055 * S],
    [L.zAtGusset + 0.012 * S, -0.055 * S],
    [L.beamD * 0.42, 0.058 * S],
    [-L.beamD * 0.42, 0.058 * S]
  ];
  const gussetGeo = makeBeveledExtrude(gussetPts, 0.032 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 });
  const endBarGeo = makeRoundedBox(0.044 * S, 0.056 * S, L.zAtShelf * 2 + 0.022 * S, 0.009 * S, 2, L.smooth);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const saddle = markNamedPart(makeMesh(`gusset_saddle_${tag}`, saddleGeo, matIron));
    saddle.position.set(sx * L.legTopX, L.beamCenterY - 0.010 * S, 0);
    animGroup.add(saddle);

    for (const sz of [-1, 1]) {
      for (const bIdx of [-1, 1]) {
        const bolt = makeMesh(`saddle_bolt_${tag}_${sz > 0 ? 'f' : 'b'}_${bIdx > 0 ? 'a' : 'b'}`, boltGeo, matBrass);
        bolt.position.set(sx * L.legTopX + bIdx * 0.024 * S, L.beamCenterY - 0.012 * S, sz * (L.beamD * 0.5 + 0.015 * S));
        animGroup.add(bolt);
      }
      const crossBolt = makeMesh(`crossbar_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      crossBolt.position.set(sx * (L.xAtShelf + L.legW * 0.5 + 0.004 * S), L.shelfY, sz * L.zAtShelf);
      animGroup.add(crossBolt);
    }

    const gusset = makeMesh(`wood_gusset_${tag}`, gussetGeo, matWoodDark);
    gusset.position.set(sx * (L.xAtGusset - 0.012 * S), L.beamBotY - 0.052 * S, 0);
    animGroup.add(gusset);

    const endBar = markNamedPart(makeMesh(`end_crossbar_${tag}`, endBarGeo, matWoodDark));
    endBar.position.set(sx * L.xAtShelf, L.shelfY, 0);
    animGroup.add(endBar);
  }
  saddleGeo.dispose();
  gussetGeo.dispose();
  endBarGeo.dispose();

  const stretcherGeo = makeRoundedBox(L.xAtShelf * 2 + 0.014 * S, 0.044 * S, 0.050 * S, 0.008 * S, 2, L.smooth);
  const stretcher = markNamedPart(makeMesh('lower_stretcher_rail', stretcherGeo, matWoodDark));
  stretcher.position.set(0, L.shelfY - 0.012 * S, 0);
  animGroup.add(stretcher);
  stretcherGeo.dispose();

  // Tertiary Asymmetric Focal: Side Forged Iron J-Hook + Hanging Brass Workshop Lantern (Night Mode)
  const hookBaseX = L.beamL * 0.5 - 0.012 * S;
  const hookPts = [
    [hookBaseX, L.beamCenterY + 0.010 * S, 0],
    [hookBaseX + 0.052 * S, L.beamCenterY + 0.006 * S, 0],
    [hookBaseX + 0.068 * S, L.beamCenterY - 0.022 * S, 0],
    [hookBaseX + 0.060 * S, L.beamCenterY - 0.048 * S, 0],
    [hookBaseX + 0.042 * S, L.beamCenterY - 0.038 * S, 0]
  ];
  const hookGeo = makeTaperedTube(hookPts, 0.009 * S, 12, 8);
  const hookMesh = markNamedPart(makeMesh('side_utility_hook', hookGeo, matIron));
  animGroup.add(hookMesh);
  hookGeo.dispose();

  const lanternX = hookBaseX + 0.058 * S;
  const bailTopY = L.beamCenterY - 0.044 * S;
  const bailGeo = new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 8, 14);
  const bailMesh = makeMesh('lantern_bail_ring', bailGeo, matIron);
  bailMesh.position.set(lanternX, bailTopY - 0.018 * S, 0);
  animGroup.add(bailMesh);
  bailGeo.dispose();

  const lanternGroup = new THREE.Group();
  lanternGroup.name = 'workshop_lantern_group';
  lanternGroup.position.set(lanternX, bailTopY - 0.145 * S, 0);
  animGroup.add(lanternGroup);

  const rLantern = 0.052 * S;
  const lanternBaseGeo = makeLatheProfile([
    [0, 0], [rLantern * 0.92, 0], [rLantern, 0.018 * S], [rLantern * 0.86, 0.042 * S], [0, 0.042 * S]
  ], 14);
  const lanternBase = markNamedPart(makeMesh('lantern_brass_base', lanternBaseGeo, matBrass));
  lanternGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternCapGeo = makeLatheProfile([
    [0, 0.105 * S], [rLantern * 0.96, 0.105 * S], [rLantern * 0.62, 0.132 * S], [rLantern * 0.28, 0.144 * S], [0, 0.144 * S]
  ], 14);
  const lanternCap = makeMesh('lantern_brass_cap', lanternCapGeo, matBrass);
  lanternGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternGlobeGeo = makeLatheProfile([
    [0, 0.038 * S], [rLantern * 0.72, 0.038 * S], [rLantern * 0.82, 0.072 * S], [rLantern * 0.72, 0.108 * S], [0, 0.108 * S]
  ], 14);
  const lanternGlobe = makeMesh('lantern_glass_globe', lanternGlobeGeo, matGlass, false);
  lanternGroup.add(lanternGlobe);
  lanternGlobeGeo.dispose();

  const lanternCoreGeo = new THREE.OctahedronGeometry(0.022 * S, 1);
  const lanternCore = markNamedPart(makeMesh('lantern_filament_core', lanternCoreGeo, matLanternCore, false));
  lanternCore.position.set(0, 0.072 * S, 0);
  lanternGroup.add(lanternCore);
  lanternCoreGeo.dispose();

  // Structure Knob 1: Slatted Lower Tool Shelf + Wooden Mallet + Offcut Blocks + Oil Can
  if (hasLowerShelf) {
    const trayLen = L.xAtShelf * 2 - 0.026 * S;
    const trayTopY = L.shelfY + 0.040 * S;
    const slatGeo = makeRoundedBox(trayLen, 0.020 * S, 0.078 * S, 0.005 * S, 2, L.smooth);
    for (const [sIdx, szOff] of [[1, -0.092 * S], [2, 0], [3, 0.092 * S]]) {
      const slat = makeMesh(`shelf_slat_${sIdx}`, slatGeo, matWoodLight);
      slat.position.set(0, L.shelfY + 0.030 * S, szOff);
      animGroup.add(slat);
    }
    slatGeo.dispose();

    const lipGeo = makeRoundedBox(trayLen - 0.010 * S, 0.034 * S, 0.018 * S, 0.005 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
      const lip = makeMesh(`shelf_lip_${sz > 0 ? 'f' : 'b'}`, lipGeo, matWoodDark);
      lip.position.set(0, L.shelfY + 0.044 * S, sz * 0.142 * S);
      animGroup.add(lip);
    }
    lipGeo.dispose();

    // Wooden Carpenter's Mallet resting on shelf
    const malletGroup = new THREE.Group();
    malletGroup.name = 'carpenter_mallet_group';
    malletGroup.position.set(-L.xAtShelf * 0.42, trayTopY + 0.032 * S, 0.015 * S);
    malletGroup.rotation.y = 0.24 + (rand() - 0.5) * 0.08;
    animGroup.add(malletGroup);

    const malletHeadGeo = makeRoundedBox(0.086 * S, 0.068 * S, 0.132 * S, 0.010 * S, 2, L.smooth);
    const malletHead = markNamedPart(makeMesh('mallet_head', malletHeadGeo, matWoodDark));
    malletGroup.add(malletHead);
    malletHeadGeo.dispose();

    const malletBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.074 * S, 0.028 * S, 0.006 * S, 1, 2.8));
    const malletBand = makeMesh('mallet_brass_band', malletBandGeo, matBrass);
    malletGroup.add(malletBand);
    malletBandGeo.dispose();

    const malletHandleGeo = makeRoundedBox(0.24 * S, 0.026 * S, 0.030 * S, 0.007 * S, 2, L.smooth);
    const malletHandle = makeMesh('mallet_handle', malletHandleGeo, matWoodLight);
    malletHandle.position.set(0.145 * S, 0, 0);
    malletGroup.add(malletHandle);
    malletHandleGeo.dispose();

    // Stacked Timber Offcut Blocks
    const blockGeo = makeRoundedBox(0.145 * S, 0.042 * S, 0.088 * S, 0.007 * S, 2, L.smooth);
    const block1 = makeMesh('offcut_block_1', blockGeo, matWood);
    block1.position.set(L.xAtShelf * 0.42, trayTopY + 0.019 * S, -0.020 * S);
    block1.rotation.y = -0.14 + (rand() - 0.5) * 0.06;
    animGroup.add(block1);

    const block2 = makeMesh('offcut_block_2', blockGeo, matWoodLight);
    block2.position.set(L.xAtShelf * 0.40, trayTopY + 0.058 * S, -0.012 * S);
    block2.rotation.y = 0.18 + (rand() - 0.5) * 0.06;
    animGroup.add(block2);
    blockGeo.dispose();

    // Brass Oil Can on shelf
    const rOilCan = 0.036 * S;
    const oilCanGeo = makeLatheProfile([
      [0, 0], [rOilCan, 0], [rOilCan * 0.96, 0.045 * S], [rOilCan * 0.42, 0.068 * S],
      [rOilCan * 0.18, 0.125 * S], [0, 0.125 * S]
    ], 14);
    const oilCan = markNamedPart(makeMesh('brass_oil_can', oilCanGeo, matBrass));
    oilCan.position.set(L.xAtShelf * 0.06, trayTopY - 0.002 * S, -0.045 * S);
    animGroup.add(oilCan);
    oilCanGeo.dispose();
  }

  // Structure Knob 2: Clamped Lumber Workpiece with Kerf Notch + Cast-Iron C-Clamp + Try-Square
  if (hasWorkpiece) {
    const plankY = L.beamTopY + L.capH + 0.017 * S;
    const plankPts = [
      [-0.36 * S, -0.088 * S],
      [0.24 * S, -0.088 * S],
      [0.26 * S, -0.022 * S],
      [0.29 * S, -0.088 * S],
      [0.36 * S, -0.088 * S],
      [0.36 * S, 0.088 * S],
      [-0.36 * S, 0.088 * S]
    ];
    const plankGeo = makeBeveledExtrude(plankPts, 0.036 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1 });
    const plankMesh = markNamedPart(makeMesh('clamped_timber_plank', plankGeo, matWoodLight));
    plankMesh.position.set(-0.08 * S, plankY, 0.012 * S);
    plankMesh.rotation.y = -0.10;
    animGroup.add(plankMesh);
    plankGeo.dispose();

    // Heavy Cast-Iron C-Clamp securing plank to top beam
    const clampGroup = new THREE.Group();
    clampGroup.name = 'iron_c_clamp_group';
    clampGroup.position.set(-0.18 * S, L.beamTopY, 0);
    animGroup.add(clampGroup);

    const cFramePts = [
      [-0.085 * S, 0.082 * S],
      [0.018 * S, 0.082 * S],
      [0.018 * S, 0.052 * S],
      [-0.052 * S, 0.052 * S],
      [-0.052 * S, -0.132 * S],
      [0.018 * S, -0.132 * S],
      [0.018 * S, -0.162 * S],
      [-0.085 * S, -0.162 * S]
    ];
    const cFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cFramePts, 0.032 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }));
    const cFrame = markNamedPart(makeMesh('c_clamp_frame', cFrameGeo, matIron));
    cFrame.position.set(0, 0, -0.025 * S);
    clampGroup.add(cFrame);
    cFrameGeo.dispose();

    const rScrew = 0.010 * S;
    const screwGeo = makeLatheProfile([
      [0, -0.055 * S], [rScrew, -0.055 * S], [rScrew, 0.068 * S], [rScrew * 1.45, 0.068 * S],
      [rScrew * 1.45, 0.088 * S], [0, 0.088 * S]
    ], 10);
    const screwMesh = makeMesh('c_clamp_screw', screwGeo, matBrass);
    screwMesh.position.set(0, -0.155 * S, 0.008 * S);
    clampGroup.add(screwMesh);
    screwGeo.dispose();

    const tBarGeo = makeRoundedBox(0.11 * S, 0.015 * S, 0.015 * S, 0.005 * S, 1, 2.4);
    const tBar = makeMesh('c_clamp_t_handle', tBarGeo, matSteel);
    tBar.position.set(0, -0.205 * S, 0.008 * S);
    clampGroup.add(tBar);
    tBarGeo.dispose();

    // Carpenter's Brass-Riveted Try-Square resting on right side of top beam
    const sqGroup = new THREE.Group();
    sqGroup.name = 'try_square_group';
    sqGroup.position.set(L.beamL * 0.34, L.beamTopY + L.capH + 0.009 * S, -0.005 * S);
    sqGroup.rotation.y = 0.28;
    animGroup.add(sqGroup);

    const sqStockGeo = makeRoundedBox(0.034 * S, 0.020 * S, 0.135 * S, 0.005 * S, 1, 2.5);
    const sqStock = markNamedPart(makeMesh('try_square_stock', sqStockGeo, matWoodDark));
    sqGroup.add(sqStock);
    sqStockGeo.dispose();

    const sqBladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.185 * S, 0.008 * S, 0.036 * S, 0.002 * S, 1, 2.4));
    const sqBlade = makeMesh('try_square_blade', sqBladeGeo, matSteel);
    sqBlade.position.set(-0.088 * S, 0, -0.044 * S);
    sqGroup.add(sqBlade);
    sqBladeGeo.dispose();
  }

  boltGeo.dispose();

  // Strongly-Bound Sockets
  addSocket('top_stack', animGroup, [0, L.beamTopY + L.capH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_1', animGroup, [0, L.shelfY + 0.048 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_2', animGroup, [L.beamL * 0.5 + 0.056 * S, L.beamCenterY - 0.042 * S, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['tool', 'prop_small']
  });

  // Analytical Colliders
  addAutoCollider(coreNodes, {
    name: 'col_sawhorse_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(beamMesh, {
    name: 'col_sawhorse_beam',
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