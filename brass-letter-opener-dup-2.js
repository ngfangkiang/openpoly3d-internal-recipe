// Asset: brass_letter_opener | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
// Sculpted Victorian brass letter opener with diamond blade, walnut-inlaid handle, optional filigree guard & collector stand.
// Rig: handheld_showcase (optional skinned pommel tassel) | Pivot: bottom-center (auto-bottom)

export const meta = {
  id: 'brass_letter_opener',
  name: 'Brass Letter Opener',
  pack: 'detective_mystery_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'desk_stationery', 'inspectable_clue', 'customizable_colorway'],
  sceneTags: ['detective', 'mystery', 'letter_opener', 'brass', 'stationery', 'desk_prop', 'victorian', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip balance point for player pickup or desk placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_brass',
      options: ['antique_brass', 'burnished_bronze', 'gilded_verdigris']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bladeLength: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.24,
      max: 0.38,
      step: 0.02
    },
    hasDisplayStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasOrnateGuard: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Victorian Brass Opener',
      values: { colorway: 'antique_brass', accentColor: '', bladeLength: 0.30, hasDisplayStand: true, hasOrnateGuard: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Desk Knife',
      values: { colorway: 'burnished_bronze', accentColor: '', bladeLength: 0.24, hasDisplayStand: false, hasOrnateGuard: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Master Archivist Opener',
      values: { colorway: 'gilded_verdigris', accentColor: '', bladeLength: 0.38, hasDisplayStand: true, hasOrnateGuard: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Luminous Clue Relic',
      values: { colorway: 'antique_brass', accentColor: '#FF9E2C', bladeLength: 0.32, hasDisplayStand: true, hasOrnateGuard: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unmounted Filigree Dagger',
      values: { colorway: 'gilded_verdigris', accentColor: '#00E5FF', bladeLength: 0.34, hasDisplayStand: false, hasOrnateGuard: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wax_sealed_envelope_stack',
    'brass_magnifying_glass',
    'victorian_inkwell_quill',
    'detective_desk_blotter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeGroup, makeBonePivot, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeDiamondBlade,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, makeSkinnedTube,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_brass', 'burnished_bronze', 'gilded_verdigris'], 'antique_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bladeLength = clamp(options.bladeLength, 0.24, 0.38, 0.30);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const hasOrnateGuard = options.hasOrnateGuard !== undefined ? Boolean(options.hasOrnateGuard) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bladeLength, hasDisplayStand, hasOrnateGuard, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: colorway === 'gilded_verdigris' ? 'epic' : 'rare'
  });

  const PALETTES = {
    antique_brass:    { brass: '#D4A24C', patina: '#9E7332', wood: '#5C3822', velvet: '#7A1F2B', tassel: '#B52B3B', gem: '#FF3B6B' },
    burnished_bronze: { brass: '#B87D4B', patina: '#7D512D', wood: '#4A2E1B', velvet: '#1F3A52', tassel: '#2F6FD6', gem: '#FF9E2C' },
    gilded_verdigris: { brass: '#E2B857', patina: '#5E8C7B', wood: '#3D2B24', velvet: '#1E4A3E', tassel: '#3B8C5A', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_brass;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const bladeLen = bladeLength * S;
  const handleLen = 0.155 * S;
  const pommelLen = 0.036 * S;
  const totalLen = pommelLen + handleLen + bladeLen;
  const bolsterX = -totalLen * 0.5 + pommelLen + handleLen;
  const rBolster = 0.022 * S;
  const rHandle = 0.017 * S;
  const rHandleMid = 0.020 * S;
  const rPommel = 0.021 * S;
  const bladeW = 0.036 * S;
  const bladeThick = 0.011 * S;
  const footH = 0.009 * S;
  const standBaseH = 0.026 * S;
  const cradleH = 0.064 * S;
  const standW = Math.max(0.28 * S, totalLen * 0.68);
  const standD = 0.115 * S;
  const openerY = hasDisplayStand ? (footH + standBaseH + cradleH) : (rBolster + 0.002 * S);
  const cradleLeftX = bolsterX - handleLen * 0.52;
  const cradleRightX = bolsterX + bladeLen * 0.34;

  const L = strictLayout({
    S, bladeLen, handleLen, pommelLen, totalLen, bolsterX,
    rBolster, rHandle, rHandleMid, rPommel, bladeW, bladeThick,
    footH, standBaseH, cradleH, standW, standD, openerY,
    cradleLeftX, cradleRightX, hasDisplayStand, hasOrnateGuard
  });

  const matBrass = makeMat('mat_opener_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
    weathering: roleProfile.weatheringPreset
  });
  const matPatina = makeMat('mat_opener_patina', 'secondary_trim', {
    color: pal.patina, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.84,
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_opener_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matVelvet = makeMat('mat_stand_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matTassel = makeMat('mat_opener_tassel', 'cloth_accent', {
    color: pal.tassel, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGem = makeMat('mat_opener_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.14,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.20,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matCrestDecal = makeCanvasDecal('mat_opener_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A3418';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(28, h * 0.5);
    ctx2d.lineTo(w - 28, h * 0.5);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF0C2';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('R · D', w * 0.5, h * 0.5, w - 48);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.35 });

  const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5D58A';
    ctx2d.font = 'bold 24px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BRASS OPENER · 1889', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 64, roughness: 0.28, metalness: 0.38 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_opener_brass) matByName.mat_opener_brass.color.set(p.brass);
    if (matByName.mat_opener_patina) matByName.mat_opener_patina.color.set(p.patina);
    if (matByName.mat_opener_wood) matByName.mat_opener_wood.color.set(p.wood);
    if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(p.velvet);
    if (matByName.mat_opener_tassel) matByName.mat_opener_tassel.color.set(p.tassel);
    if (matByName.mat_opener_gem) {
      matByName.mat_opener_gem.color.set(gHex);
      setDayEmissive(matByName.mat_opener_gem, gHex, 0.20);
      setNightEmissive(matByName.mat_opener_gem, gHex, 1.35);
    }
  });

  const openerGroup = makeGroup('letter_opener_assembly');
  openerGroup.position.set(0, L.openerY, 0);
  animGroup.add(openerGroup);

  // 1. Primary Sculpted Diamond Brass Blade (+X direction, wide face along Y, thickness along Z)
  const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.bladeLen, L.bladeW, L.bladeW * 0.84, L.bladeThick, 0.72));
  const bladeMesh = markNamedPart(makeMesh('opener_blade_main', bladeGeo, matBrass));
  bladeMesh.rotation.set(Math.PI * 0.5, 0, -Math.PI * 0.5);
  bladeMesh.position.set(L.bolsterX + 0.008 * S, 0, 0);
  openerGroup.add(bladeMesh);
  bladeGeo.dispose();

  // Twin engraved fuller spine ribs (front +Z and back -Z for 360-degree specular polish)
  for (const [sideTag, sz] of [['f', 1], ['b', -1]]) {
    const fullerPts = [
      [L.bolsterX + 0.032 * S, 0, sz * L.bladeThick * 0.42],
      [L.bolsterX + L.bladeLen * 0.42, 0, sz * L.bladeThick * 0.38],
      [L.bolsterX + L.bladeLen * 0.72, 0, sz * L.bladeThick * 0.22]
    ];
    const fullerGeo = makeTaperedTube(fullerPts, [0.0042 * S, 0.0034 * S, 0.0014 * S], 10, 6, { profile: 'd_trim' });
    openerGroup.add(makeMesh(`opener_blade_fuller_${sideTag}`, fullerGeo, matPatina));
    fullerGeo.dispose();
  }

  // Sculpted Ricasso Shoulder + Twin Crest Cartouche Plates
  const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.bladeW * 1.06, L.bladeThick * 1.48, 0.0035 * S, 2, 2.5));
  const ricassoMesh = markNamedPart(makeMesh('opener_blade_ricasso', ricassoGeo, matPatina));
  ricassoMesh.position.set(L.bolsterX + 0.018 * S, 0, 0);
  openerGroup.add(ricassoMesh);
  ricassoGeo.dispose();

  const cartoucheGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.022 * S, 0.005 * S, 0.002 * S, 1, 2.6));
  const cartoucheF = markNamedPart(makeMesh('opener_crest_cartouche_f', cartoucheGeo, matBrass));
  cartoucheF.position.set(L.bolsterX + 0.020 * S, 0, L.bladeThick * 0.74 + 0.0015 * S);
  openerGroup.add(cartoucheF);
  const cartoucheB = makeMesh('opener_crest_cartouche_b', cartoucheGeo, matBrass);
  cartoucheB.position.set(L.bolsterX + 0.020 * S, 0, -(L.bladeThick * 0.74 + 0.0015 * S));
  openerGroup.add(cartoucheB);
  cartoucheGeo.dispose();

  mountSurfaceDecal('opener_crest_engraving', cartoucheF, matCrestDecal, [0.024 * S, 0.014 * S], {
    face: '+z',
    surfaceOffset: 0.0022 * S,
    parent: openerGroup
  });

  // 2. Turned Brass Bolster Collar (watertight lathe rotated +Y -> +X)
  const bolsterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.018 * S],
    [L.rHandle * 0.96, -0.018 * S],
    [L.rBolster * 0.88, -0.010 * S],
    [L.rBolster, -0.002 * S],
    [L.rBolster * 1.04, 0.005 * S],
    [L.rBolster * 0.86, 0.012 * S],
    [0, 0.012 * S]
  ], 18));
  const bolsterMesh = markNamedPart(makeMesh('opener_bolster_collar', bolsterGeo, matBrass));
  bolsterMesh.rotation.z = -Math.PI * 0.5;
  bolsterMesh.position.set(L.bolsterX, 0, 0);
  openerGroup.add(bolsterMesh);
  bolsterGeo.dispose();

  // 3. Ergonomic Turned Walnut Handle Core (extends from bolsterX - handleLen to bolsterX)
  const handleGeo = makeLatheProfile([
    [0, 0],
    [L.rHandle * 0.88, 0],
    [L.rHandle * 0.96, L.handleLen * 0.16],
    [L.rHandleMid, L.handleLen * 0.48],
    [L.rHandle * 0.90, L.handleLen * 0.82],
    [L.rHandle * 0.94, L.handleLen],
    [0, L.handleLen]
  ], 18);
  const handleMesh = markNamedPart(makeMesh('opener_handle_core', handleGeo, matWood));
  handleMesh.rotation.z = -Math.PI * 0.5;
  handleMesh.position.set(L.bolsterX - L.handleLen, 0, 0);
  openerGroup.add(handleMesh);
  handleGeo.dispose();

  // Three Raised Brass Grip Bands around the Walnut Handle
  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.0045 * S],
    [L.rHandleMid * 1.09, -0.0045 * S],
    [L.rHandleMid * 1.14, 0],
    [L.rHandleMid * 1.09, 0.0045 * S],
    [0, 0.0045 * S]
  ], 18));
  for (const [bIdx, frac] of [[1, 0.22], [2, 0.50], [3, 0.78]]) {
    const band = makeMesh(`opener_handle_band_${bIdx}`, bandGeo, matBrass);
    band.rotation.z = -Math.PI * 0.5;
    band.position.set(L.bolsterX - L.handleLen * frac, 0, 0);
    openerGroup.add(band);
  }
  bandGeo.dispose();

  // Four Longitudinal Brass Inlay Flutes along the Handle (0°, 90°, 180°, 270°)
  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI * 0.5;
    const cy = Math.cos(ang);
    const cz = Math.sin(ang);
    const flutePts = [
      [L.bolsterX - L.handleLen * 0.88, cy * L.rHandle * 0.90, cz * L.rHandle * 0.90],
      [L.bolsterX - L.handleLen * 0.50, cy * L.rHandleMid * 0.98, cz * L.rHandleMid * 0.98],
      [L.bolsterX - L.handleLen * 0.14, cy * L.rHandle * 0.88, cz * L.rHandle * 0.88]
    ];
    const fluteGeo = makeTaperedTube(flutePts, [0.0028 * S, 0.0036 * S, 0.0028 * S], 10, 6, { profile: 'round' });
    openerGroup.add(makeMesh(`opener_handle_flute_${i + 1}`, fluteGeo, matPatina));
    fluteGeo.dispose();
  }

  // 4. Stepped Brass Pommel Ferrule, Faceted Crown & Glowing Cabochon Gem
  const pommelStartX = L.bolsterX - L.handleLen;
  const pommelCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.pommelLen * 0.72],
    [L.rPommel * 0.76, -L.pommelLen * 0.72],
    [L.rPommel, -L.pommelLen * 0.36],
    [L.rPommel * 0.92, -0.004 * S],
    [L.rHandle * 0.94, 0.004 * S],
    [0, 0.004 * S]
  ], 16));
  const pommelCap = markNamedPart(makeMesh('opener_pommel_cap', pommelCapGeo, matBrass));
  pommelCap.rotation.z = -Math.PI * 0.5;
  pommelCap.position.set(pommelStartX, 0, 0);
  openerGroup.add(pommelCap);
  pommelCapGeo.dispose();

  const pommelCrownGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -L.pommelLen],
    [L.rPommel * 0.56, -L.pommelLen],
    [L.rPommel * 0.82, -L.pommelLen * 0.70],
    [0, -L.pommelLen * 0.68]
  ], 8)));
  const pommelCrown = makeMesh('opener_pommel_crown', pommelCrownGeo, matPatina);
  pommelCrown.rotation.z = -Math.PI * 0.5;
  pommelCrown.position.set(pommelStartX, 0, 0);
  openerGroup.add(pommelCrown);
  pommelCrownGeo.dispose();

  const pommelGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  const pommelGem = markNamedPart(makeMesh('opener_pommel_gem', pommelGemGeo, matGem, false));
  pommelGem.position.set(pommelStartX - L.pommelLen - 0.004 * S, 0, 0);
  pommelGem.rotation.set(0.35, 0.40, 0.25);
  openerGroup.add(pommelGem);
  pommelGemGeo.dispose();

  // 5. Optional Structure Assembly A: Ornate Victorian Filigree Guard + Skinned Silk Tassel
  if (L.hasOrnateGuard) {
    const finialGeo = new THREE.SphereGeometry(0.0075 * S, 10, 8);
    for (const [gTag, sy] of [['top', 1], ['bot', -1]]) {
      const scrollPts = [
        [L.bolsterX, sy * L.rBolster * 0.78, 0],
        [L.bolsterX + 0.006 * S, sy * (L.rBolster + 0.016 * S), 0],
        [L.bolsterX + 0.020 * S, sy * (L.rBolster + 0.022 * S), 0],
        [L.bolsterX + 0.028 * S, sy * (L.rBolster + 0.012 * S), 0]
      ];
      const scrollGeo = makeTaperedTube(scrollPts, [0.0062 * S, 0.0052 * S, 0.0044 * S, 0.0032 * S], 12, 8, { profile: 'round' });
      openerGroup.add(markNamedPart(makeMesh(`opener_guard_wing_${gTag}`, scrollGeo, matBrass)));
      scrollGeo.dispose();

      const finial = makeMesh(`opener_guard_finial_${gTag}`, finialGeo, matPatina);
      finial.position.set(L.bolsterX + 0.028 * S, sy * (L.rBolster + 0.012 * S), 0);
      openerGroup.add(finial);
    }
    finialGeo.dispose();

    const medGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.007 * S, 0.004 * S, 2, 2.4));
    for (const [mTag, sz] of [['f', 1], ['b', -1]]) {
      const med = makeMesh(`opener_guard_medallion_${mTag}`, medGeo, matBrass);
      med.position.set(L.bolsterX, 0, sz * (L.rBolster * 0.94));
      openerGroup.add(med);
    }
    medGeo.dispose();

    const guardGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0065 * S, 0)));
    const guardGem = makeMesh('opener_guard_gem_f', guardGemGeo, matGem, false);
    guardGem.position.set(L.bolsterX, 0, L.rBolster * 0.94 + 0.0045 * S);
    openerGroup.add(guardGem);
    guardGemGeo.dispose();

    // Brass bail ring & skinned braided silk tassel (ground-safe in both standing and flat modes)
    const bailGeo = new THREE.TorusGeometry(0.009 * S, 0.0024 * S, 8, 14);
    const bailMesh = makeMesh('opener_tassel_bail', bailGeo, matBrass);
    bailMesh.position.set(pommelStartX - L.pommelLen * 0.85, -L.rPommel * 0.68, 0);
    openerGroup.add(bailMesh);
    bailGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot(
      'tassel_pivot',
      openerGroup,
      [pommelStartX - L.pommelLen * 0.85, -L.rPommel * 0.82, 0],
      { role: 'tassel_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 25], z: [-35, 35] } }
    ));

    const tasselPts = L.hasDisplayStand
      ? [[0, 0, 0], [-0.008 * S, -0.022 * S, 0.003 * S], [-0.015 * S, -0.044 * S, 0.006 * S], [-0.018 * S, -0.056 * S, 0.008 * S]]
      : [[0, 0, 0], [-0.018 * S, -0.003 * S, 0.012 * S], [-0.038 * S, -0.004 * S, 0.024 * S], [-0.052 * S, -0.004 * S, 0.030 * S]];
    makeSkinnedTube('opener_silk_tassel', tasselPts, [0.0040 * S, 0.0055 * S, 0.0085 * S, 0.0060 * S], matTassel, {
      boneCount: 3,
      bonePrefix: 'tassel',
      parent: tasselPivot,
      pinRoot: true,
      tubularSeg: 10,
      radialSeg: 8
    });
  }

  // 6. Optional Structure Assembly B: Collector's Walnut & Velvet Desk Display Stand
  if (L.hasDisplayStand) {
    const standGroup = makeGroup('display_stand_assembly');
    animGroup.add(standGroup);

    const plinthGeo = makeRoundedBox(L.standW, L.standBaseH, L.standD, 0.008 * S, 2, 2.5, 0.94);
    const plinthMesh = markNamedPart(makeMesh('stand_plinth_base', plinthGeo, matWood));
    plinthMesh.position.set(0, L.footH + L.standBaseH * 0.5, 0);
    standGroup.add(plinthMesh);
    plinthGeo.dispose();

    const trimRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW + 0.010 * S, 0.008 * S, L.standD + 0.010 * S, 0.003 * S, 1, 2.8));
    const trimRail = makeMesh('stand_brass_trim_rail', trimRailGeo, matBrass);
    trimRail.position.set(0, L.footH + 0.006 * S, 0);
    standGroup.add(trimRail);
    trimRailGeo.dispose();

    const velvetGeo = makeRoundedBox(L.standW - 0.032 * S, 0.008 * S, L.standD - 0.030 * S, 0.003 * S, 1, 2.2);
    const velvetMesh = markNamedPart(makeMesh('stand_velvet_inlay', velvetGeo, matVelvet));
    velvetMesh.position.set(0, L.footH + L.standBaseH + 0.002 * S, 0);
    standGroup.add(velvetMesh);
    velvetGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.014 * S, 0], [0.017 * S, L.footH * 0.55], [0.012 * S, L.footH + 0.003 * S], [0, L.footH + 0.003 * S]
    ], 12));
    for (const [fxTag, sx] of [['l', -1], ['r', 1]]) {
      for (const [fzTag, sz] of [['f', 1], ['b', -1]]) {
        const foot = makeMesh(`stand_foot_${fxTag}_${fzTag}`, footGeo, matBrass);
        foot.position.set(sx * (L.standW * 0.5 - 0.026 * S), 0, sz * (L.standD * 0.5 - 0.022 * S));
        standGroup.add(foot);
      }
    }
    footGeo.dispose();

    // Twin Turned Brass Cradle Pillars + U-Shaped Forks supporting Handle & Blade
    const pillarConfigs = [
      { tag: 'l', x: L.cradleLeftX, seatY: L.openerY - L.rHandleMid + 0.002 * S, forkHalfW: L.rHandleMid * 1.15 },
      { tag: 'r', x: L.cradleRightX, seatY: L.openerY - L.bladeW * 0.44 + 0.002 * S, forkHalfW: L.bladeThick * 1.15 }
    ];
    for (const cfg of pillarConfigs) {
      const baseTopY = L.footH + L.standBaseH;
      const pilH = Math.max(0.024 * S, cfg.seatY - baseTopY);
      const pilGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.004 * S],
        [0.019 * S, -0.004 * S],
        [0.016 * S, pilH * 0.18],
        [0.008 * S, pilH * 0.48],
        [0.011 * S, pilH * 0.72],
        [0.0075 * S, pilH],
        [0, pilH]
      ], 14));
      const pillar = markNamedPart(makeMesh(`stand_cradle_pillar_${cfg.tag}`, pilGeo, matBrass));
      pillar.position.set(cfg.x, baseTopY, 0);
      standGroup.add(pillar);
      pilGeo.dispose();

      const forkPts = [
        [cfg.x, cfg.seatY + 0.018 * S, -cfg.forkHalfW - 0.004 * S],
        [cfg.x, cfg.seatY + 0.004 * S, -cfg.forkHalfW * 0.78],
        [cfg.x, cfg.seatY - 0.001 * S, 0],
        [cfg.x, cfg.seatY + 0.004 * S, cfg.forkHalfW * 0.78],
        [cfg.x, cfg.seatY + 0.018 * S, cfg.forkHalfW + 0.004 * S]
      ];
      const forkGeo = makeTaperedTube(forkPts, 0.0042 * S, 12, 8, { profile: 'round' });
      standGroup.add(makeMesh(`stand_cradle_fork_${cfg.tag}`, forkGeo, matPatina));
      forkGeo.dispose();
    }

    // Front Collector Brass Nameplate mounted cleanly onto Plinth +Z face
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.020 * S, 0.007 * S, 0.002 * S, 1, 2.8));
    const plaqueMesh = markNamedPart(makeMesh('stand_nameplate', plaqueGeo, matBrass));
    mountOnBounds(plaqueMesh, plinthMesh, '+z', 0.003 * S, [0, 0.002 * S, 0], standGroup);
    plaqueGeo.dispose();

    mountSurfaceDecal('stand_nameplate_decal', plaqueMesh, matPlaqueDecal, [0.102 * S, 0.015 * S], {
      face: '+z',
      surfaceOffset: 0.0020 * S,
      parent: standGroup
    });
  }

  addSocket('pickup_center', animGroup, [L.bolsterX - L.handleLen * 0.35, L.openerY, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_letter_opener_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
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