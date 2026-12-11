// Asset: iron_torture_maiden | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
export const meta = {
  id: 'iron_torture_maiden',
  name: 'Iron Torture Maiden',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_trap', 'customizable_colorway'],
  sceneTags: ['dungeon', 'iron_maiden', 'medieval', 'gothic', 'trap', 'prop', 'cabinet'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the hollow iron maiden chamber for relics, artifacts, or status VFX',
    top_stack: 'Atop the gothic crown finial plinth for candles, ravens, or small dungeon props',
    slot_1: 'Front plinth step for lanterns, chains, or small dungeon pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'oxidized_bronze', 'obsidian_crypt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.05,
      min: 1.75,
      max: 2.35,
      step: 0.05
    },
    spikeDensity: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 0,
      max: 3,
      step: 1
    },
    hasSideChains: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Forged Iron Maiden',
      values: { colorway: 'forged_iron', accentColor: '', cabinetHeight: 2.05, spikeDensity: 2, hasSideChains: true, openAmount: 0.35, nightMode: false }
    },
    compact_min: {
      label: 'Sealed Bronze Reliquary',
      values: { colorway: 'oxidized_bronze', accentColor: '', cabinetHeight: 1.75, spikeDensity: 0, hasSideChains: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Obsidian Chamber',
      values: { colorway: 'obsidian_crypt', accentColor: '#FF3B6B', cabinetHeight: 2.35, spikeDensity: 3, hasSideChains: true, openAmount: 0.75, nightMode: false }
    },
    night_or_state: {
      label: 'Cursed Crypt Maiden',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', cabinetHeight: 2.10, spikeDensity: 2, hasSideChains: true, openAmount: 0.55, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Bronze Relic Case',
      values: { colorway: 'oxidized_bronze', accentColor: '#FF9E2C', cabinetHeight: 1.95, spikeDensity: 1, hasSideChains: false, openAmount: 0.85, nightMode: false }
    }
  },
  relatedAssets: [
    'dungeon_hanging_cage',
    'dungeon_wall_shackles',
    'dungeon_iron_brazier',
    'dungeon_stone_altar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'oxidized_bronze', 'obsidian_crypt'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetHeight = clamp(options.cabinetHeight, 1.75, 2.35, 2.05);
  const spikeDensity = clampInt(options.spikeDensity, 0, 3, 2);
  const hasSideChains = options.hasSideChains !== undefined ? Boolean(options.hasSideChains) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, cabinetHeight, spikeDensity, hasSideChains, openAmount, nightMode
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
    forged_iron:     { iron: '#3A414A', trim: '#8E99A8', spike: '#C0CCD8', wood: '#6E4726', stone: '#68707C', rune: '#FF9E2C' },
    oxidized_bronze: { iron: '#4B5852', trim: '#C89B4B', spike: '#D4B475', wood: '#7A4F2C', stone: '#73766E', rune: '#FF9E2C' },
    obsidian_crypt:  { iron: '#2A2D38', trim: '#6D768E', spike: '#B8C4D6', wood: '#4D352B', stone: '#4E5260', rune: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = cabinetHeight / 2.05;
  const footH = 0.055 * S;
  const plinthW = 0.88 * S;
  const plinthD = 0.72 * S;
  const plinthH = 0.125 * S;
  const plinthTopY = footH + plinthH;
  const bodyW = 0.72 * S;
  const bodyH = 1.32 * S;
  const rearD = 0.28 * S;
  const doorD = 0.22 * S;
  const doorHingeZ = 0.02 * S;
  const rearCenterZ = doorHingeZ - rearD * 0.5;
  const doorLeafW = bodyW * 0.5 - 0.006 * S;
  const doorLeafH = bodyH - 0.016 * S;
  const shoulderH = 0.14 * S;
  const shoulderTopY = plinthTopY + bodyH + shoulderH;
  const headW = 0.40 * S;
  const headH = 0.33 * S;
  const headD = 0.34 * S;
  const crownTopY = shoulderTopY + headH;
  const L = strictLayout({
    S, footH, plinthW, plinthD, plinthH, plinthTopY,
    bodyW, bodyH, rearD, doorD, doorHingeZ, rearCenterZ,
    doorLeafW, doorLeafH, shoulderH, shoulderTopY,
    headW, headH, headD, crownTopY, spikeDensity, hasSideChains
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const weatherVal = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');

  const matIron = makeMat('mat_maiden_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.38, metalness: 0.54, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal', weathering: weatherVal
  });
  const matTrim = makeMat('mat_maiden_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', weathering: weatherVal
  });
  const matSpike = makeMat('mat_maiden_spike', 'metal_hardware', {
    color: pal.spike, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_maiden_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: weatherVal
  });
  const matStone = makeMat('mat_maiden_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: weatherVal
  });
  const matRune = makeMat('mat_maiden_rune', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.16,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_maiden_iron) matByName.mat_maiden_iron.color.set(p.iron);
    if (matByName.mat_maiden_trim) matByName.mat_maiden_trim.color.set(p.trim);
    if (matByName.mat_maiden_spike) matByName.mat_maiden_spike.color.set(p.spike);
    if (matByName.mat_maiden_wood) matByName.mat_maiden_wood.color.set(p.wood);
    if (matByName.mat_maiden_stone) matByName.mat_maiden_stone.color.set(p.stone);
    if (matByName.mat_maiden_rune) {
      matByName.mat_maiden_rune.color.set(rColor);
      setDayEmissive(matByName.mat_maiden_rune, rColor, 0.16);
      setNightEmissive(matByName.mat_maiden_rune, rColor, 1.45);
    }
  });

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.footH, 0.14 * S, 0.014 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`maiden_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.09 * S), L.footH * 0.5, sz * (L.plinthD * 0.5 - 0.09 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, 2, smoothVal, 0.94));
  const plinthMesh = markNamedPart(makeMesh('maiden_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.07 * S, 0.032 * S, L.plinthD - 0.07 * S, 0.010 * S, 2, 2.5));
  const plinthTrim = makeMesh('maiden_plinth_collar', plinthTrimGeo, matIron);
  plinthTrim.position.set(0, L.plinthTopY + 0.008 * S, 0);
  animGroup.add(plinthTrim);
  plinthTrimGeo.dispose();

  const rearChamberGeo = makeRecessedPanel(
    L.bodyW, L.bodyH, L.rearD, 0.068 * S, L.rearD * 0.76, 0.018 * S, { upAxis: '+z' }
  );
  const rearChamber = markNamedPart(makeMesh('maiden_rear_chamber', rearChamberGeo, matIron));
  rearChamber.position.set(0, L.plinthTopY + L.bodyH * 0.5, L.rearCenterZ);
  animGroup.add(rearChamber);
  rearChamberGeo.dispose();

  const backPlankW = L.bodyW - 0.16 * S;
  const backPlankH = L.bodyH - 0.15 * S;
  const backPlankD = 0.024 * S;
  const backPlankGeo = makeRoundedBox(backPlankW, backPlankH, backPlankD, 0.008 * S, 1, 2.5);
  const backPlank = markNamedPart(makeMesh('maiden_inner_wood_lining', backPlankGeo, matWood));
  backPlank.position.set(0, L.plinthTopY + L.bodyH * 0.5, L.doorHingeZ - L.rearD * 0.76 + backPlankD * 0.5 + 0.008 * S);
  animGroup.add(backPlank);
  backPlankGeo.dispose();

  const floorBoardGeo = makeRoundedBox(backPlankW - 0.01 * S, 0.022 * S, L.rearD * 0.68, 0.006 * S, 1, 2.4);
  const floorBoard = makeMesh('maiden_inner_floor', floorBoardGeo, matWood);
  floorBoard.position.set(0, L.plinthTopY + 0.078 * S, L.doorHingeZ - L.rearD * 0.36);
  animGroup.add(floorBoard);
  floorBoardGeo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.bodyH - 0.06 * S, 0.072 * S, 0.012 * S, 2, 2.4, 0.88));
  for (const sx of [-1, 1]) {
    const buttress = makeMesh(`maiden_side_buttress_${sx > 0 ? 'l' : 'r'}`, buttressGeo, matTrim);
    buttress.position.set(sx * (L.bodyW * 0.5 + 0.012 * S), L.plinthTopY + L.bodyH * 0.5, L.rearCenterZ - 0.03 * S);
    animGroup.add(buttress);
  }
  buttressGeo.dispose();

  const backStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.036 * S, 0.054 * S, 0.028 * S, 0.008 * S, 1, 2.6));
  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const strapFracs = [0.16, 0.50, 0.84];
  for (const [si, fy] of strapFracs.entries()) {
    const sy = L.plinthTopY + L.bodyH * fy;
    const strap = makeMesh(`maiden_back_strap_${si + 1}`, backStrapGeo, matTrim);
    strap.position.set(0, sy, L.doorHingeZ - L.rearD - 0.006 * S);
    animGroup.add(strap);
    for (const rx of [-0.30, -0.15, 0.15, 0.30]) {
      const rv = makeMesh(`maiden_back_rivet_${si + 1}_${rx > 0 ? 'l' : 'r'}_${Math.round(Math.abs(rx) * 100)}`, rivetGeo, matSpike);
      rv.position.set(rx * S, sy, L.doorHingeZ - L.rearD - 0.020 * S);
      animGroup.add(rv);
    }
  }
  backStrapGeo.dispose();

  const backSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.bodyH - 0.08 * S, 0.036 * S, 0.010 * S, 1, 2.5));
  const backSpine = makeMesh('maiden_back_spine', backSpineGeo, matTrim);
  backSpine.position.set(0, L.plinthTopY + L.bodyH * 0.5, L.doorHingeZ - L.rearD - 0.002 * S);
  animGroup.add(backSpine);
  backSpineGeo.dispose();

  const matSigilDecal = makeCanvasDecal('mat_maiden_sigil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#252830';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#C89B4B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E6C27A';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.lineTo(w * 0.72, h * 0.5);
    ctx2d.lineTo(w * 0.5, h * 0.84);
    ctx2d.lineTo(w * 0.28, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6C27A';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('XIII', w * 0.5, h * 0.5, w * 0.45);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.35 });

  mountSurfaceDecal('maiden_back_sigil', rearChamber, matSigilDecal, [0.22 * S, 0.22 * S], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, 0.18 * S],
    surfaceOffset: 0.024 * S,
    parent: animGroup
  });

  const shoulderGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    L.bodyW + 0.02 * S, L.headW + 0.14 * S, L.shoulderH, L.rearD + 0.04 * S, L.headD, 0.04 * S, { hollow: false }
  ));
  const shoulderMesh = markNamedPart(makeMesh('maiden_shoulder_collar', shoulderGeo, matIron));
  shoulderMesh.position.set(0, L.plinthTopY + L.bodyH + L.shoulderH * 0.5 - 0.008 * S, L.rearCenterZ + 0.01 * S);
  animGroup.add(shoulderMesh);
  shoulderGeo.dispose();

  const collarBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.052 * S, 0.044 * S, L.rearD + 0.072 * S, 0.012 * S, 2, 2.5));
  const collarBand = makeMesh('maiden_shoulder_rim', collarBandGeo, matTrim);
  collarBand.position.set(0, L.plinthTopY + L.bodyH + 0.012 * S, L.rearCenterZ + 0.01 * S);
  animGroup.add(collarBand);
  collarBandGeo.dispose();

  const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.068 * S, 2, 2.25, 0.88));
  const headMesh = markNamedPart(makeMesh('maiden_head_dome', headGeo, matIron));
  headMesh.position.set(0, L.shoulderTopY + L.headH * 0.46, L.rearCenterZ + 0.03 * S);
  animGroup.add(headMesh);
  headGeo.dispose();

  const maskGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.125 * S, 0.115 * S], [0.125 * S, 0.115 * S],
      [0.145 * S, 0.02 * S], [0.115 * S, -0.095 * S],
      [0, -0.145 * S], [-0.115 * S, -0.095 * S], [-0.145 * S, 0.02 * S]
    ],
    0.042 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.020 * S, bevelSegments: 2 }
  ));
  const faceMask = markNamedPart(makeMesh('maiden_face_mask', maskGeo, matTrim));
  faceMask.position.set(0, L.shoulderTopY + L.headH * 0.45, L.rearCenterZ + 0.03 * S + L.headD * 0.5 - 0.008 * S);
  animGroup.add(faceMask);
  maskGeo.dispose();

  const faceFrontZ = L.rearCenterZ + 0.03 * S + L.headD * 0.5 + 0.028 * S;
  const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.026 * S, 0.030 * S, 0.008 * S, 1, 2.5));
  const brow = makeMesh('maiden_mask_brow', browGeo, matIron);
  brow.position.set(0, L.shoulderTopY + L.headH * 0.58, faceFrontZ);
  animGroup.add(brow);
  browGeo.dispose();

  const noseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.088 * S, 0.034 * S, 0.008 * S, 1, 2.4, 0.72));
  const nose = makeMesh('maiden_mask_nose', noseGeo, matTrim);
  nose.position.set(0, L.shoulderTopY + L.headH * 0.45, faceFrontZ + 0.008 * S);
  animGroup.add(nose);
  noseGeo.dispose();

  const eyeSlitGeo = makeRoundedBox(0.056 * S, 0.018 * S, 0.016 * S, 0.005 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const eye = makeMesh(`maiden_eye_slit_${sx > 0 ? 'l' : 'r'}`, eyeSlitGeo, matRune, false);
    eye.position.set(sx * 0.058 * S, L.shoulderTopY + L.headH * 0.52, faceFrontZ + 0.004 * S);
    animGroup.add(eye);
  }
  eyeSlitGeo.dispose();

  const diademGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.17 * S, -0.02 * S], [-0.12 * S, 0.06 * S], [-0.05 * S, 0.02 * S],
      [0, 0.11 * S], [0.05 * S, 0.02 * S], [0.12 * S, 0.06 * S], [0.17 * S, -0.02 * S]
    ],
    0.030 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const diadem = markNamedPart(makeMesh('maiden_crown_diadem', diademGeo, matTrim));
  diadem.position.set(0, L.shoulderTopY + L.headH * 0.84, L.rearCenterZ + 0.03 * S + L.headD * 0.34);
  animGroup.add(diadem);
  diademGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal(
    'core_pivot', animGroup,
    [0, L.shoulderTopY + L.headH * 0.88, L.rearCenterZ + 0.03 * S + L.headD * 0.38 + 0.024 * S],
    { role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] } }
  ));
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const crownGem = makeMesh('maiden_crown_gem', gemGeo, matRune, false);
  corePivot.add(crownGem);
  gemGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.088 * S, 0], [0.078 * S, 0.032 * S], [0.042 * S, 0.058 * S],
    [0.054 * S, 0.085 * S], [0.022 * S, 0.135 * S], [0, 0.175 * S]
  ], 12));
  const finial = markNamedPart(makeMesh('maiden_crown_finial', finialGeo, matTrim));
  finial.position.set(0, L.crownTopY - 0.028 * S, L.rearCenterZ + 0.03 * S);
  animGroup.add(finial);
  finialGeo.dispose();

  const rSpike = 0.017 * S;
  const spikeLen = 0.115 * S;
  const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(rSpike, spikeLen, 6)));
  spikeGeo.rotateX(Math.PI * 0.5);
  const spikeBaseGeo = new THREE.CylinderGeometry(rSpike * 1.45, rSpike * 1.65, 0.014 * S, 8);
  spikeBaseGeo.rotateX(Math.PI * 0.5);

  if (L.spikeDensity > 0) {
    const rowCounts = [0, 3, 5, 7][L.spikeDensity];
    const backSpikeZ = L.doorHingeZ - L.rearD * 0.76 + backPlankD + 0.008 * S;
    for (let r = 0; r < rowCounts; r++) {
      const fy = 0.14 + (r / Math.max(1, rowCounts - 1)) * 0.72;
      const sy = L.plinthTopY + L.bodyH * fy;
      const xOffsets = r % 2 === 0 ? [-0.14 * S, 0, 0.14 * S] : [-0.085 * S, 0.085 * S];
      for (const [ci, sxPos] of xOffsets.entries()) {
        const sp = makeMesh(`maiden_rear_spike_${r + 1}_${ci + 1}`, spikeGeo, matSpike);
        sp.position.set(sxPos, sy, backSpikeZ + spikeLen * 0.5 - 0.006 * S);
        animGroup.add(sp);
        const sb = makeMesh(`maiden_rear_spike_base_${r + 1}_${ci + 1}`, spikeBaseGeo, matTrim);
        sb.position.set(sxPos, sy, backSpikeZ + 0.004 * S);
        animGroup.add(sb);
      }
    }
  }

  const rHinge = 0.022 * S;
  const hingeKnuckleGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.086 * S, 10);
  const doorGeo = makeRecessedPanel(
    L.doorLeafW, L.doorLeafH, L.doorD, 0.050 * S, L.doorD * 0.68, 0.016 * S, { upAxis: '-z' }
  );
  const doorStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorLeafW + 0.012 * S, 0.048 * S, 0.024 * S, 0.007 * S, 1, 2.6));
  const doorSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.doorLeafH - 0.06 * S, 0.024 * S, 0.007 * S, 1, 2.6));
  const doorWoodGeo = makeRoundedBox(L.doorLeafW - 0.12 * S, L.doorLeafH - 0.13 * S, 0.020 * S, 0.006 * S, 1, 2.4);
  const handleRingGeo = new THREE.TorusGeometry(0.048 * S, 0.011 * S, 8, 14);
  const openRad = openAmount * 1.75;

  const doorPivots = {};
  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const hingeX = sgn * (L.bodyW * 0.5);
    const pivotName = `door_${side}_pivot`;
    const limitsY = side === 'l' ? [0, 115] : [-115, 0];

    const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [hingeX, L.plinthTopY + 0.008 * S, L.doorHingeZ], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: limitsY },
      defaultOpenRatio: openAmount
    }));
    doorPivots[side] = doorPivot;

    const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_offset`, { rot: [0, sgn * openRad, 0] });

    for (const [hi, hyFrac] of [0.16, 0.50, 0.84].entries()) {
      const knuckle = makeMesh(`maiden_hinge_${side}_${hi + 1}`, hingeKnuckleGeo, matTrim);
      knuckle.position.set(hingeX + sgn * 0.008 * S, L.plinthTopY + L.bodyH * hyFrac, L.doorHingeZ + 0.004 * S);
      animGroup.add(knuckle);
    }

    const leafCenterX = -sgn * (L.doorLeafW * 0.5 + 0.003 * S);
    const leafCenterY = L.doorLeafH * 0.5;
    const leafCenterZ = L.doorD * 0.5;

    const doorMesh = markNamedPart(makeMesh(`maiden_door_${side}`, doorGeo, matIron));
    doorMesh.position.set(leafCenterX, leafCenterY, leafCenterZ);
    doorOffset.add(doorMesh);

    const doorWood = makeMesh(`maiden_door_wood_${side}`, doorWoodGeo, matWood);
    doorWood.position.set(leafCenterX, leafCenterY, L.doorD * 0.68 - 0.016 * S);
    doorOffset.add(doorWood);

    const doorSpine = makeMesh(`maiden_door_spine_${side}`, doorSpineGeo, matTrim);
    doorSpine.position.set(leafCenterX, leafCenterY, L.doorD + 0.004 * S);
    doorOffset.add(doorSpine);

    for (const [si, fy] of strapFracs.entries()) {
      const sy = L.doorLeafH * fy;
      const dStrap = makeMesh(`maiden_door_strap_${side}_${si + 1}`, doorStrapGeo, matTrim);
      dStrap.position.set(leafCenterX, sy, L.doorD + 0.006 * S);
      doorOffset.add(dStrap);
      for (const rxOff of [-0.11 * S, 0.11 * S]) {
        const drv = makeMesh(`maiden_door_rivet_${side}_${si + 1}_${rxOff > 0 ? 'a' : 'b'}`, rivetGeo, matSpike);
        drv.position.set(leafCenterX + rxOff, sy, L.doorD + 0.018 * S);
        doorOffset.add(drv);
      }
    }

    const handleMountX = leafCenterX - sgn * (L.doorLeafW * 0.24);
    const handleRing = makeMesh(`maiden_door_handle_${side}`, handleRingGeo, matTrim);
    handleRing.position.set(handleMountX, L.doorLeafH * 0.56, L.doorD + 0.024 * S);
    doorOffset.add(handleRing);

    const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.082 * S, 0.026 * S, 0.008 * S, 1, 2.5));
    const hasp = makeMesh(`maiden_door_clasp_${side}`, haspGeo, matTrim);
    hasp.position.set(-sgn * (L.doorLeafW - 0.024 * S), L.doorLeafH * 0.42, L.doorD + 0.012 * S);
    doorOffset.add(hasp);
    haspGeo.dispose();

    if (L.spikeDensity > 0) {
      const doorRows = [0, 2, 4, 6][L.spikeDensity];
      const innerFaceZ = L.doorD * 0.68 - 0.024 * S;
      for (let r = 0; r < doorRows; r++) {
        const fy = 0.18 + (r / Math.max(1, doorRows - 1)) * 0.64;
        const sy = L.doorLeafH * fy;
        const sp = makeMesh(`maiden_door_spike_${side}_${r + 1}`, spikeGeo, matSpike);
        sp.rotation.y = Math.PI;
        sp.position.set(leafCenterX, sy, innerFaceZ - spikeLen * 0.5 + 0.006 * S);
        doorOffset.add(sp);
        const sb = makeMesh(`maiden_door_spike_base_${side}_${r + 1}`, spikeBaseGeo, matTrim);
        sb.position.set(leafCenterX, sy, innerFaceZ - 0.004 * S);
        doorOffset.add(sb);
      }
    }
  }

  hingeKnuckleGeo.dispose(); doorGeo.dispose(); doorStrapGeo.dispose();
  doorSpineGeo.dispose(); doorWoodGeo.dispose(); handleRingGeo.dispose();
  spikeGeo.dispose(); spikeBaseGeo.dispose(); rivetGeo.dispose();

  if (L.hasSideChains) {
    const rChain = 0.024 * S;
    const linkGeo = new THREE.TorusGeometry(rChain, 0.0075 * S, 6, 12);
    const cuffGeo = new THREE.TorusGeometry(0.056 * S, 0.014 * S, 8, 14);
    const anchorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.072 * S, 0.072 * S, 0.008 * S, 1, 2.5));

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const anchorX = sx * (L.bodyW * 0.5 + 0.038 * S);
      const anchorY = L.plinthTopY + L.bodyH * 0.68;
      const anchorZ = L.rearCenterZ - 0.03 * S;

      const anchor = makeMesh(`maiden_chain_anchor_${sideTag}`, anchorGeo, matIron);
      anchor.position.set(anchorX, anchorY, anchorZ);
      animGroup.add(anchor);

      const linkCount = 6;
      const stepY = 0.036 * S;
      for (let li = 0; li < linkCount; li++) {
        const link = makeMesh(`maiden_chain_link_${sideTag}_${li + 1}`, linkGeo, matTrim);
        link.position.set(anchorX + sx * 0.016 * S, anchorY - 0.026 * S - li * stepY, anchorZ);
        link.rotation.y = li % 2 === 0 ? 0 : Math.PI * 0.5;
        animGroup.add(link);
      }

      const cuff = markNamedPart(makeMesh(`maiden_shackle_cuff_${sideTag}`, cuffGeo, matIron));
      cuff.position.set(anchorX + sx * 0.016 * S, anchorY - 0.026 * S - linkCount * stepY - 0.032 * S, anchorZ);
      cuff.rotation.y = Math.PI * 0.5;
      animGroup.add(cuff);
    }

    const padlockBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.105 * S, 0.044 * S, 0.012 * S, 2, 2.5));
    const padlockBody = markNamedPart(makeMesh('maiden_plinth_padlock', padlockBodyGeo, matTrim));
    padlockBody.position.set(-L.plinthW * 0.30, L.plinthTopY + 0.046 * S, L.plinthD * 0.32);
    padlockBody.rotation.set(Math.PI * 0.38, 0.35, 0.12);
    animGroup.add(padlockBody);
    padlockBodyGeo.dispose();

    const shackleArchGeo = new THREE.TorusGeometry(0.030 * S, 0.009 * S, 8, 14, Math.PI);
    const shackleArch = makeMesh('maiden_padlock_arch', shackleArchGeo, matSpike);
    shackleArch.position.set(0, 0.052 * S, 0);
    padlockBody.add(shackleArch);
    shackleArchGeo.dispose();

    linkGeo.dispose(); cuffGeo.dispose(); anchorGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.plinthTopY + L.bodyH * 0.44, L.rearCenterZ + 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.crownTopY + 0.145 * S, L.rearCenterZ + 0.03 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.plinthW * 0.24, L.plinthTopY + 0.024 * S, L.plinthD * 0.34], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, rearChamber, shoulderMesh], {
    name: 'col_maiden_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([headMesh, finial], {
    name: 'col_maiden_head',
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