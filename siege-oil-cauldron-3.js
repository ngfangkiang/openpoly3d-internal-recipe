// Asset: siege_oil_cauldron | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Boiling-oil rampart siege cauldron with trunnion tilt lever, coal brazier, and optional reserve cask.
export const meta = {
  id: 'siege_oil_cauldron',
  name: 'Siege Oil Cauldron',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.92,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap_trigger', 'tilting_cauldron', 'customizable_colorway'],
  sceneTags: ['siege', 'cauldron', 'oil', 'trap', 'medieval', 'brazier', 'fortress'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of boiling oil basin for bubble, steam, or arcane brew VFX',
    top_stack: 'Cauldron upper rim anchor for small props or flame accents',
    vfx_muzzle: 'Front pouring spout lip for boiling oil stream and splash VFX',
    brazier_fx: 'Glowing coal bed center beneath cauldron for fire and ember VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'castle_iron',
      options: ['castle_iron', 'crimson_bastion', 'alchemical_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.96,
      max: 1.36,
      step: 0.04
    },
    hasSideCask: {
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
      label: 'Castle Rampart Cauldron',
      values: { colorway: 'castle_iron', accentColor: '', frameWidth: 1.12, hasSideCask: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Wall Vat',
      values: { colorway: 'castle_iron', accentColor: '', frameWidth: 0.96, hasSideCask: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Crimson Siege Vat',
      values: { colorway: 'crimson_bastion', accentColor: '', frameWidth: 1.32, hasSideCask: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Boiling Vat',
      values: { colorway: 'alchemical_bronze', accentColor: '#FF6B1A', frameWidth: 1.16, hasSideCask: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Alchemical Pour Vat',
      values: { colorway: 'alchemical_bronze', accentColor: '#00E5FF', frameWidth: 1.24, hasSideCask: false, openAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'castle_brazier_stand',
    'wooden_pitch_barrel',
    'fortress_arrow_rack',
    'iron_gatehouse_winch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeLatheProfile,
    makeBeveledExtrude, makeCogPoints, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['castle_iron', 'crimson_bastion', 'alchemical_bronze'], 'castle_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameWidth = clamp(options.frameWidth, 0.96, 1.36, 1.12);
  const hasSideCask = options.hasSideCask !== undefined ? Boolean(options.hasSideCask) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameWidth, hasSideCask, openAmount, nightMode, scale: scaleVal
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
    castle_iron:       { iron: '#383E48', brass: '#C99642', wood: '#7C512E', stone: '#767E8A', leather: '#A93226', oil: '#26180E', ember: '#FF8C24' },
    crimson_bastion:   { iron: '#33363F', brass: '#DFA646', wood: '#663B22', stone: '#686D76', leather: '#C93B4B', oil: '#2C160C', ember: '#FF5E1A' },
    alchemical_bronze: { iron: '#4A4338', brass: '#D6A856', wood: '#5C4330', stone: '#6A7578', leather: '#2E7D6B', oil: '#172924', ember: '#2FE6A6' }
  };
  const pal = PALETTES[colorway] || PALETTES.castle_iron;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const frameW = frameWidth * S;
  const standHalfW = frameW * 0.5;
  const standHalfD = 0.36 * S;
  const plinthH = 0.12 * S;
  const rPlinth = 0.37 * S;
  const rBrazier = 0.27 * S;
  const brazierH = 0.23 * S;
  const trunnionY = 0.88 * S;
  const rCauldron = 0.31 * S;
  const cauldronBot = -0.30 * S;
  const cauldronTop = 0.20 * S;
  const rAxle = 0.032 * S;
  const rRatchet = 0.115 * S;
  const rCask = 0.185 * S;
  const caskH = 0.46 * S;
  const caskX = -(standHalfW + rCask + 0.085 * S);
  const L = strictLayout({
    S, frameW, standHalfW, standHalfD, plinthH, rPlinth, rBrazier, brazierH,
    trunnionY, rCauldron, cauldronBot, cauldronTop, rAxle, rRatchet, rCask, caskH, caskX,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matStone = makeMat('mat_siege_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02
  });
  const matWood = makeMat('mat_siege_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03
  });
  const matLeather = makeMat('mat_siege_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.66, metalness: 0.04, microKind: 'leather'
  });
  const matIron = makeMat('mat_siege_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_siege_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matOil = makeMat('mat_siege_oil', 'secondary_trim', {
    color: pal.oil, roughness: 0.10, metalness: 0.14,
    emissive: emberHex, emissiveIntensity: nightMode ? 0.65 : 0.10,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.10,
    nightEmissive: emberHex, nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_siege_ember', 'emissive_core', {
    color: emberHex, roughness: 0.44, metalness: 0.04,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.35,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.castle_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_siege_stone) matByName.mat_siege_stone.color.set(p.stone);
    if (matByName.mat_siege_wood) matByName.mat_siege_wood.color.set(p.wood);
    if (matByName.mat_siege_leather) matByName.mat_siege_leather.color.set(p.leather);
    if (matByName.mat_siege_iron) matByName.mat_siege_iron.color.set(p.iron);
    if (matByName.mat_siege_brass) matByName.mat_siege_brass.color.set(p.brass);
    if (matByName.mat_siege_oil) {
      matByName.mat_siege_oil.color.set(p.oil);
      setDayEmissive(matByName.mat_siege_oil, eHex, 0.10);
      setNightEmissive(matByName.mat_siege_oil, eHex, 0.65);
    }
    if (matByName.mat_siege_ember) {
      matByName.mat_siege_ember.color.set(eHex);
      setDayEmissive(matByName.mat_siege_ember, eHex, 0.35);
      setNightEmissive(matByName.mat_siege_ember, eHex, 1.45);
    }
  });

  // --- 1. Stone Hearth Plinth & Coal Brazier ---
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth * 1.04, 0],
    [L.rPlinth, L.plinthH * 0.72],
    [L.rPlinth * 0.90, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('hearth_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.plinthH * 0.86, 0.11 * S, 0.014 * S, 1, L.smoothness));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const curb = makeMesh(`hearth_curb_${i + 1}`, curbGeo, matIron);
    curb.position.set(Math.cos(ang) * (L.rPlinth * 0.92), L.plinthH * 0.43, Math.sin(ang) * (L.rPlinth * 0.92));
    curb.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(curb);
  }
  curbGeo.dispose();

  const brazierGeo = makeLatheProfile([
    [0, 0],
    [L.rBrazier * 0.62, 0],
    [L.rBrazier * 0.82, L.brazierH * 0.35],
    [L.rBrazier, L.brazierH * 0.88],
    [L.rBrazier * 1.06, L.brazierH],
    [L.rBrazier * 0.88, L.brazierH],
    [L.rBrazier * 0.78, L.brazierH * 0.52],
    [0, L.brazierH * 0.48]
  ], 16);
  const brazierMesh = markNamedPart(makeMesh('coal_brazier_bowl', brazierGeo, matIron));
  brazierMesh.position.set(0, L.plinthH - 0.01 * S, 0);
  animGroup.add(brazierMesh);
  brazierGeo.dispose();

  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const pA = [Math.cos(ang) * L.rBrazier * 0.78, L.plinthH + 0.01 * S, Math.sin(ang) * L.rBrazier * 0.78];
    const pB = [Math.cos(ang) * L.rBrazier * 1.02, L.plinthH + L.brazierH - 0.02 * S, Math.sin(ang) * L.rBrazier * 1.02];
    makeStrutBetween(`brazier_rib_${i + 1}`, pA, pB, 0.016 * S, matBrass, { embed: 0.01 * S, radialSeg: 6, parent: animGroup });
  }

  const coalMoundGeo = makeSmoothBlob(L.rBrazier * 0.76, {
    wSeg: 12, hSeg: 8, amp: 0.14, freq: 3.6, scaleX: 1.0, scaleY: 0.36, scaleZ: 1.0, seed: 11
  });
  const coalMound = markNamedPart(makeMesh('brazier_ember_bed', coalMoundGeo, matEmber, false));
  coalMound.position.set(0, L.plinthH + L.brazierH * 0.74, 0);
  animGroup.add(coalMound);
  coalMoundGeo.dispose();

  const emberChunkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
  const emberCoords = [
    [-0.10, 0.03, 0.06], [0.11, 0.02, 0.04], [0.02, 0.05, -0.09],
    [-0.06, 0.04, -0.07], [0.07, 0.04, -0.02], [-0.01, 0.06, 0.05]
  ];
  for (const [idx, [ex, ey, ez]] of emberCoords.entries()) {
    const chunk = makeMesh(`ember_chunk_${idx + 1}`, emberChunkGeo, matEmber, false);
    chunk.position.set(ex * S, L.plinthH + L.brazierH * 0.78 + ey * S, ez * S);
    chunk.rotation.set(rand() * 2.2, rand() * 2.2, rand() * 2.2);
    animGroup.add(chunk);
  }
  emberChunkGeo.dispose();

  for (const [idx, ang] of [0.35, 2.35, 4.35].entries()) {
    const logGeo = makeTaperedTube([
      [Math.cos(ang) * -0.17 * S, 0, Math.sin(ang) * -0.17 * S],
      [0, 0.025 * S, 0],
      [Math.cos(ang) * 0.18 * S, 0.045 * S, Math.sin(ang) * 0.18 * S]
    ], [0.026 * S, 0.030 * S, 0.022 * S], 8, 7);
    const logMesh = makeMesh(`brazier_log_${idx + 1}`, logGeo, matWood);
    logMesh.position.set(0, L.plinthH + L.brazierH * 0.84, 0);
    animGroup.add(logMesh);
    logGeo.dispose();
  }

  // --- 2. Twin A-Frame Timber & Iron Trunnion Stanchions ---
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.08 * S, 0.15 * S, 0.014 * S, 1, L.smoothness));
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.10 * S, -0.06 * S], [0.10 * S, -0.06 * S], [0.07 * S, 0.09 * S], [-0.07 * S, 0.09 * S]],
    0.09 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.13 * S, 0.13 * S, 0.016 * S, 1, L.smoothness));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const xPost = sx * L.standHalfW;
    const apexY = L.trunnionY - 0.03 * S;

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const shoe = makeMesh(`frame_shoe_${sideTag}_${zTag}`, shoeGeo, matIron);
      shoe.position.set(xPost, 0.04 * S, sz * L.standHalfD);
      animGroup.add(shoe);

      makeStrutBetween(
        `frame_leg_${sideTag}_${zTag}`,
        [xPost, 0.04 * S, sz * L.standHalfD],
        [xPost, apexY, sz * 0.045 * S],
        [0.044 * S, 0.038 * S],
        matWood,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
      );
    }

    makeStrutBetween(
      `frame_tie_${sideTag}`,
      [xPost, 0.30 * S, -L.standHalfD * 0.72],
      [xPost, 0.30 * S, L.standHalfD * 0.72],
      0.032 * S,
      matWood,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );

    const gusset = markNamedPart(makeMesh(`frame_gusset_${sideTag}`, gussetGeo, matIron));
    gusset.position.set(xPost, apexY - 0.03 * S, 0);
    animGroup.add(gusset);

    const yoke = markNamedPart(makeMesh(`trunnion_yoke_${sideTag}`, yokeGeo, matBrass));
    yoke.position.set(xPost, L.trunnionY, 0);
    animGroup.add(yoke);

    for (const sz of [-1, 1]) {
      const riv = makeMesh(`yoke_rivet_${sideTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(xPost + sx * 0.046 * S, apexY - 0.04 * S, sz * 0.055 * S);
      animGroup.add(riv);
    }
  }
  shoeGeo.dispose(); gussetGeo.dispose(); yokeGeo.dispose();

  // Rear stabilizer beam & riveted rampart plaque (back-3/4 focal detail)
  const rearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.06 * S, 0.14 * S, 0.055 * S, 0.012 * S, 1, L.smoothness));
  const rearBar = markNamedPart(makeMesh('rear_shield_beam', rearBarGeo, matWood));
  rearBar.position.set(0, 0.30 * S, -L.standHalfD * 0.76);
  animGroup.add(rearBar);
  rearBarGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.17 * S, 0.026 * S, 0.008 * S, 1, L.smoothness));
  const plaqueMesh = markNamedPart(makeMesh('rear_hazard_plaque', plaqueGeo, matIron));
  plaqueMesh.position.set(0, 0.31 * S, -L.standHalfD * 0.76 - 0.032 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_siege_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1F16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 22);
    ctx2d.quadraticCurveTo(w * 0.62, 62, w * 0.5, 86);
    ctx2d.quadraticCurveTo(w * 0.38, 62, w * 0.5, 22);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOILING OIL', w * 0.5, h - 28, w - 36);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18 });
  mountSurfaceDecal('rear_plaque_decal', plaqueMesh, matHazardDecal, [0.33 * S, 0.14 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Ratchet pawl mounted on left A-frame post
  const pawlGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.095 * S, 0.036 * S, 0.006 * S, 1, L.smoothness));
  const pawlMesh = makeMesh('ratchet_pawl', pawlGeo, matBrass);
  pawlMesh.position.set(L.standHalfW + 0.068 * S, L.trunnionY - L.rRatchet - 0.015 * S, 0.035 * S);
  pawlMesh.rotation.x = -0.35;
  animGroup.add(pawlMesh);
  pawlGeo.dispose();

  // --- 3. Articulated Tilting Cauldron & Lever (`lever_pivot`) ---
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.trunnionY, 0], {
    role: 'cauldron_tilt_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 65] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_tilt_offset', { rot: [openAmount * 1.05, 0, 0] });

  // Trunnion axle shaft spanning through both yokes and cauldron bosses
  const axleGeo = makeLatheProfile([
    [0, -(L.standHalfW + 0.08 * S)],
    [L.rAxle, -(L.standHalfW + 0.08 * S)],
    [L.rAxle, L.standHalfW + 0.14 * S],
    [0, L.standHalfW + 0.14 * S]
  ], 12);
  const axleMesh = markNamedPart(makeMesh('trunnion_axle', axleGeo, matIron));
  axleMesh.rotation.z = -Math.PI * 0.5;
  leverOffset.add(axleMesh);
  axleGeo.dispose();

  // Watertight thick-walled hollow cast-iron cauldron
  const cauldronGeo = makeLatheProfile([
    [0, L.cauldronBot],
    [L.rCauldron * 0.58, L.cauldronBot + 0.02 * S],
    [L.rCauldron * 0.92, L.cauldronBot + 0.10 * S],
    [L.rCauldron, -0.05 * S],
    [L.rCauldron * 0.92, 0.10 * S],
    [L.rCauldron * 0.88, 0.14 * S],
    [L.rCauldron * 1.03, 0.175 * S],
    [L.rCauldron * 1.04, L.cauldronTop],
    [L.rCauldron * 0.87, L.cauldronTop],
    [L.rCauldron * 0.82, 0.12 * S],
    [L.rCauldron * 0.78, 0.05 * S],
    [0, 0.05 * S]
  ], 22);
  const cauldronMesh = markNamedPart(makeMesh('cauldron_body', cauldronGeo, matIron));
  leverOffset.add(cauldronMesh);
  cauldronGeo.dispose();

  // Twin reinforcing belly bands + chunky rivets
  for (const [bIdx, by, br] of [[1, -0.09 * S, L.rCauldron * 1.015], [2, 0.06 * S, L.rCauldron * 0.965]]) {
    const bandMesh = makeMesh(`cauldron_band_${bIdx}`, new THREE.TorusGeometry(br, 0.015 * S, 8, 22), matBrass);
    bandMesh.rotation.x = Math.PI * 0.5;
    bandMesh.position.set(0, by, 0);
    leverOffset.add(bandMesh);

    for (let ri = 0; ri < 8; ri++) {
      const ang = (ri / 8) * Math.PI * 2 + (bIdx === 1 ? 0 : Math.PI / 8);
      const rv = makeMesh(`cauldron_rivet_${bIdx}_${ri + 1}`, rivetGeo, matBrass);
      rv.position.set(Math.cos(ang) * (br + 0.012 * S), by, Math.sin(ang) * (br + 0.012 * S));
      leverOffset.add(rv);
    }
  }
  rivetGeo.dispose();

  // Cast-iron trunnion bosses on cauldron flanks
  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.11 * S, 0.11 * S, 0.016 * S, 1, L.smoothness));
  for (const sx of [-1, 1]) {
    const boss = makeMesh(`trunnion_boss_${sx > 0 ? 'l' : 'r'}`, bossGeo, matBrass);
    boss.position.set(sx * (L.rCauldron * 0.96), 0, 0);
    leverOffset.add(boss);
  }
  bossGeo.dispose();

  // Front pouring spout chute (+Z)
  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.085 * S, 0.04 * S], [-0.065 * S, -0.035 * S], [0.065 * S, -0.035 * S], [0.085 * S, 0.04 * S],
    [0.055 * S, 0.04 * S], [0.042 * S, -0.012 * S], [-0.042 * S, -0.012 * S], [-0.055 * S, 0.04 * S]
  ], 0.16 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const spoutMesh = markNamedPart(makeMesh('cauldron_spout', spoutGeo, matIron));
  spoutMesh.position.set(0, L.cauldronTop - 0.025 * S, L.rCauldron * 0.94);
  spoutMesh.rotation.x = 0.22;
  leverOffset.add(spoutMesh);
  spoutGeo.dispose();

  // Glossy boiling oil basin & bubbles
  const oilGeo = makeSmoothBlob(L.rCauldron * 0.83, {
    wSeg: 14, hSeg: 8, amp: 0.04, freq: 4.0, scaleX: 1.0, scaleY: 0.13, scaleZ: 1.0, seed: 23
  });
  const oilMesh = markNamedPart(makeMesh('boiling_oil_surface', oilGeo, matOil, false));
  oilMesh.position.set(0, 0.132 * S, 0);
  leverOffset.add(oilMesh);
  oilGeo.dispose();

  const bubbleGeo = new THREE.SphereGeometry(0.026 * S, 8, 6);
  const bubbleCoords = [
    [-0.09, 0.01, 0.08, 1.15], [0.11, 0.008, 0.05, 0.90], [0.02, 0.012, -0.10, 1.25],
    [-0.07, 0.009, -0.06, 0.80], [0.06, 0.01, 0.12, 0.95], [-0.01, 0.014, 0.01, 1.30]
  ];
  for (const [bi, [bx, by, bz, bScale]] of bubbleCoords.entries()) {
    const bub = makeMesh(`oil_bubble_${bi + 1}`, bubbleGeo, matOil, false);
    bub.position.set(bx * S, 0.138 * S + by * S, bz * S);
    bub.scale.set(bScale, bScale * 0.65, bScale);
    leverOffset.add(bub);
  }
  bubbleGeo.dispose();

  // Ratchet gear + long forged pouring lever on left (+X) trunnion
  const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(12, L.rRatchet, L.rRatchet * 0.76, 0.46),
    0.030 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }
  ));
  const ratchetMesh = markNamedPart(makeMesh('tilt_ratchet_gear', ratchetGeo, matIron));
  ratchetMesh.position.set(L.standHalfW + 0.068 * S, 0, 0);
  leverOffset.add(ratchetMesh);
  ratchetGeo.dispose();

  const leverArmGeo = makeTaperedTube([
    [L.standHalfW + 0.115 * S, 0, 0],
    [L.standHalfW + 0.135 * S, 0.14 * S, -0.22 * S],
    [L.standHalfW + 0.135 * S, 0.24 * S, -0.44 * S]
  ], [0.024 * S, 0.020 * S, 0.018 * S], 10, 8);
  const leverArm = markNamedPart(makeMesh('tilt_lever_arm', leverArmGeo, matIron));
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, -0.095 * S],
    [0.024 * S, -0.095 * S],
    [0.030 * S, 0],
    [0.024 * S, 0.095 * S],
    [0, 0.095 * S]
  ], 10);
  const leverGrip = markNamedPart(makeMesh('tilt_lever_grip', gripGeo, matLeather));
  leverGrip.position.set(L.standHalfW + 0.135 * S, 0.24 * S, -0.44 * S);
  leverGrip.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  const pommelGeo = new THREE.SphereGeometry(0.026 * S, 8, 6);
  const leverPommel = makeMesh('tilt_lever_pommel', pommelGeo, matBrass);
  leverPommel.position.set(L.standHalfW + 0.23 * S, 0.24 * S, -0.44 * S);
  leverOffset.add(leverPommel);
  pommelGeo.dispose();

  // --- 4. Optional Reserve Oil Cask & Pouring Ladle (`hasSideCask`) ---
  let caskMesh = null;
  if (hasSideCask) {
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rCask * 1.9, 0.055 * S, L.rCask * 1.9, 0.010 * S, 1, L.smoothness));
    const cradle = makeMesh('oil_cask_cradle', cradleGeo, matWood);
    cradle.position.set(L.caskX, 0.0275 * S, 0.04 * S);
    animGroup.add(cradle);
    cradleGeo.dispose();

    const caskGeo = makeLatheProfile([
      [0, 0],
      [L.rCask * 0.84, 0],
      [L.rCask, L.caskH * 0.35],
      [L.rCask, L.caskH * 0.65],
      [L.rCask * 0.84, L.caskH],
      [L.rCask * 0.74, L.caskH],
      [L.rCask * 0.72, L.caskH - 0.03 * S],
      [0, L.caskH - 0.03 * S]
    ], 16);
    caskMesh = markNamedPart(makeMesh('reserve_oil_cask', caskGeo, matWood));
    caskMesh.position.set(L.caskX, 0.045 * S, 0.04 * S);
    animGroup.add(caskMesh);
    caskGeo.dispose();

    for (const [hIdx, hy, hr] of [[1, 0.09, 0.90], [2, 0.23, 1.01], [3, 0.37, 0.90]]) {
      const hoop = makeMesh(`cask_hoop_${hIdx}`, new THREE.TorusGeometry(L.rCask * hr, 0.011 * S, 6, 16), matBrass);
      hoop.rotation.x = Math.PI * 0.5;
      hoop.position.set(L.caskX, 0.045 * S + hy * S, 0.04 * S);
      animGroup.add(hoop);
    }

    const bungGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.042 * S, 0.052 * S, 0.010 * S, 1, L.smoothness));
    const bung = makeMesh('cask_bung', bungGeo, matLeather);
    bung.position.set(L.caskX + 0.04 * S, 0.045 * S + L.caskH - 0.01 * S, 0.06 * S);
    animGroup.add(bung);
    bungGeo.dispose();

    // Forged pouring ladle hooked onto the right (-X) A-frame leg
    makeStrutBetween(
      'oil_ladle_handle',
      [-L.standHalfW - 0.055 * S, 0.66 * S, 0.06 * S],
      [-L.standHalfW - 0.095 * S, 0.20 * S, 0.12 * S],
      0.012 * S,
      matIron,
      { embed: 0.01 * S, radialSeg: 6, parent: animGroup }
    );
    const ladleCupGeo = makeLatheProfile([
      [0, 0], [0.055 * S, 0.015 * S], [0.065 * S, 0.055 * S], [0.052 * S, 0.055 * S], [0.042 * S, 0.02 * S], [0, 0.015 * S]
    ], 12);
    const ladleCup = makeMesh('oil_ladle_cup', ladleCupGeo, matIron);
    ladleCup.position.set(-L.standHalfW - 0.095 * S, 0.16 * S, 0.12 * S);
    animGroup.add(ladleCup);
    ladleCupGeo.dispose();
  }

  // --- 5. Sockets & Analytical Colliders ---
  addSocket('interior_socket', leverOffset, [0, 0.145 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', leverOffset, [0, L.cauldronTop + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_muzzle', leverOffset, [0, L.cauldronTop - 0.02 * S, L.rCauldron + 0.14 * S], [0, 0, 0], {
    accepts: ['vfx_trail', 'vfx_breath', 'vfx_status']
  });
  addSocket('brazier_fx', animGroup, [0, L.plinthH + L.brazierH * 0.90, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider([plinthMesh, brazierMesh, rearBar], {
    name: 'col_hearth_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(cauldronMesh, {
    name: 'col_cauldron_vat',
    type: 'sphere',
    parentNode: leverOffset,
    layer: 'mechanism'
  });
  if (caskMesh) {
    addAutoCollider(caskMesh, {
      name: 'col_reserve_cask',
      type: 'capsule',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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