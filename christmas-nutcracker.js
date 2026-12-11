// Asset: christmas_nutcracker | Pack: holiday | OpenPoly3D V1.0 Recipe
// Cozy artisan turned-wood Christmas Nutcracker with working rear lever & hinged jaw mechanism.
export const meta = {
  id: 'christmas_nutcracker',
  name: 'Christmas Nutcracker',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_lever', 'holiday_decor', 'customizable_colorway'],
  sceneTags: ['holiday', 'christmas', 'nutcracker', 'toy_soldier', 'wood', 'festive', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the hinged nutcracker jaw cavity for a walnut or glowing holiday charm',
    top_stack: 'Top center of the shako hat crown for a holiday star or small ornament',
    slot_1: 'Right hand grip mount for a candy-cane scepter, toy saber, or lantern'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_crimson',
      options: ['royal_crimson', 'frost_regiment', 'pine_guard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hatHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.24,
      max: 0.48,
      step: 0.02
    },
    hasScepter: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Crimson Guard',
      values: { colorway: 'royal_crimson', accentColor: '', hatHeight: 0.34, hasScepter: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pine Soldier',
      values: { colorway: 'pine_guard', accentColor: '', hatHeight: 0.24, hasScepter: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Ceremonial Nutcracker',
      values: { colorway: 'royal_crimson', accentColor: '', hatHeight: 0.46, hasScepter: true, openAmount: 0.6, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Frosted Lantern Guard',
      values: { colorway: 'frost_regiment', accentColor: '#FF9E2C', hatHeight: 0.36, hasScepter: true, openAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Shako Sentry',
      values: { colorway: 'pine_guard', accentColor: '#00E5FF', hatHeight: 0.42, hasScepter: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'holiday_gift_box',
    'festive_christmas_tree',
    'wooden_toy_train',
    'christmas_wreath_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeRecessedPanel, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, buildStylizedEye, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_crimson', 'frost_regiment', 'pine_guard'], 'royal_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hatHeight = clamp(options.hatHeight, 0.24, 0.48, 0.34);
  const hasScepter = options.hasScepter !== undefined ? Boolean(options.hasScepter) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, hatHeight, hasScepter, openAmount, nightMode, scale: scaleVal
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
    royal_crimson: {
      tunic: '#C93B4B', trim: '#D8A848', dark: '#2A2F38', fleece: '#FFF6E5',
      wood: '#8B5A32', skin: '#F4C6A8', berry: '#D63848', holly: '#2E6F40',
      eye: '#2F6FD6', gem: '#FF9E2C'
    },
    frost_regiment: {
      tunic: '#2F6FD6', trim: '#DCE6F2', dark: '#243044', fleece: '#F4F8FC',
      wood: '#6E4E37', skin: '#F4C6A8', berry: '#E05263', holly: '#3B8C5A',
      eye: '#1D4E89', gem: '#00E5FF'
    },
    pine_guard: {
      tunic: '#2E6F40', trim: '#D8A848', dark: '#3A2820', fleece: '#FFF4DF',
      wood: '#8B5A32', skin: '#F2C09E', berry: '#C93B4B', holly: '#1F522E',
      eye: '#5A3A22', gem: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_crimson;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const rPlinth = 0.24 * S;
  const plinthH = 0.095 * S;
  const bootH = 0.23 * S;
  const legH = 0.16 * S;
  const legOffsetX = 0.072 * S;
  const torsoBotY = plinthH + bootH + legH - 0.022 * S;
  const torsoH = 0.37 * S;
  const torsoW = 0.295 * S;
  const torsoD = 0.225 * S;
  const torsoTopY = torsoBotY + torsoH;
  const collarH = 0.044 * S;
  const headBotY = torsoTopY + collarH - 0.014 * S;
  const headH = 0.245 * S;
  const headW = 0.23 * S;
  const headD = 0.215 * S;
  const headCenterY = headBotY + headH * 0.5;
  const headTopY = headBotY + headH;
  const jawHingeY = headBotY + 0.058 * S;
  const hatBotY = headTopY - 0.022 * S;
  const hatH = hatHeight * S;
  const hatTopY = hatBotY + hatH;
  const rHatBase = 0.128 * S;
  const rHatTop = 0.152 * S;
  const rEye = 0.024 * S;
  const rScepterShaft = 0.015 * S;
  const scepterX = -0.225 * S;
  const scepterZ = 0.075 * S;
  const scepterTopY = headTopY + 0.12 * S;

  const L = strictLayout({
    S, rPlinth, plinthH, bootH, legH, legOffsetX,
    torsoBotY, torsoH, torsoW, torsoD, torsoTopY,
    collarH, headBotY, headH, headW, headD, headCenterY, headTopY,
    jawHingeY, hatBotY, hatH, hatTopY, rHatBase, rHatTop,
    rEye, rScepterShaft, scepterX, scepterZ, scepterTopY, hasScepter
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_nutcracker_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matTunic = makeMat('mat_nutcracker_tunic', 'primary_surface', {
    color: pal.tunic, roughness: 0.44, metalness: 0.04, clearcoat: 0.16, clearcoatRoughness: 0.35
  });
  const matTrim = makeMat('mat_nutcracker_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_nutcracker_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.36, metalness: 0.08, clearcoat: 0.22, clearcoatRoughness: 0.28
  });
  const matFleece = makeMat('mat_nutcracker_fleece', 'cloth_accent', {
    color: pal.fleece, roughness: 0.88, metalness: 0.01, microTexture: true, microKind: 'cloth_fold'
  });
  const matSkin = makeMat('mat_nutcracker_skin', 'organic_skin', {
    color: pal.skin, roughness: 0.46, metalness: 0.02
  });
  const matBerry = makeMat('mat_nutcracker_berry', 'cloth_accent', {
    color: pal.berry, roughness: 0.42, metalness: 0.04
  });
  const matHolly = makeMat('mat_nutcracker_holly', 'cloth_accent', {
    color: pal.holly, roughness: 0.56, metalness: 0.02
  });
  const matMouth = makeMat('mat_nutcracker_mouth', 'secondary_trim', {
    color: '#2B1818', roughness: 0.84, metalness: 0.0
  });
  const matGem = makeMat('mat_nutcracker_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.40 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_nutcracker_wood) matByName.mat_nutcracker_wood.color.set(p.wood);
    if (matByName.mat_nutcracker_tunic) matByName.mat_nutcracker_tunic.color.set(p.tunic);
    if (matByName.mat_nutcracker_trim) matByName.mat_nutcracker_trim.color.set(p.trim);
    if (matByName.mat_nutcracker_dark) matByName.mat_nutcracker_dark.color.set(p.dark);
    if (matByName.mat_nutcracker_fleece) matByName.mat_nutcracker_fleece.color.set(p.fleece);
    if (matByName.mat_nutcracker_skin) matByName.mat_nutcracker_skin.color.set(p.skin);
    if (matByName.mat_nutcracker_berry) matByName.mat_nutcracker_berry.color.set(p.berry);
    if (matByName.mat_nutcracker_holly) matByName.mat_nutcracker_holly.color.set(p.holly);
    if (matByName.mat_nutcracker_gem) {
      matByName.mat_nutcracker_gem.color.set(gHex);
      setDayEmissive(matByName.mat_nutcracker_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_nutcracker_gem, gHex, 1.40);
    }
  });

  // 1. Turned wooden plinth base + brass trim + engraved nameplate
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, 0.022 * S],
    [L.rPlinth * 0.93, 0.036 * S],
    [L.rPlinth * 0.95, 0.056 * S],
    [L.rPlinth * 0.86, 0.072 * S],
    [L.rPlinth * 0.88, 0.088 * S],
    [L.rPlinth * 0.84, L.plinthH],
    [0, L.plinthH]
  ], lodSeg(24, 16), null, 38);
  const plinthMesh = markNamedPart(makeMesh('nutcracker_plinth', plinthGeo, matWood));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthRingGeo = new THREE.TorusGeometry(L.rPlinth * 0.93, 0.009 * S, 8, lodSeg(24, 16));
  const plinthRing = makeMesh('plinth_brass_ring', plinthRingGeo, matTrim);
  plinthRing.rotation.x = Math.PI * 0.5;
  plinthRing.position.set(0, 0.056 * S, 0);
  animGroup.add(plinthRing);
  plinthRingGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.046 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('plinth_nameplate', plaqueGeo, matTrim));
  plaqueMesh.position.set(0, 0.046 * S, L.rPlinth * 0.92);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_nutcracker_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2312';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF2C2';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NOEL 1872', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('plinth_plaque_text', plaqueMesh, matPlaqueDecal, [0.125 * S, 0.036 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Boots & trousers
  const bootShaftGeo = makeLatheProfile([
    [0, 0],
    [0.054 * S, 0],
    [0.052 * S, L.bootH * 0.45],
    [0.056 * S, L.bootH * 0.88],
    [0.062 * S, L.bootH],
    [0, L.bootH]
  ], lodSeg(16, 12), null, 40);
  const bootToeGeo = makeRoundedBox(0.104 * S, 0.068 * S, 0.145 * S, 0.026 * S, 2, 2.3);
  const bootCuffGeo = new THREE.TorusGeometry(0.059 * S, 0.011 * S, 8, lodSeg(16, 10));
  const trouserGeo = makeLatheProfile([
    [0, 0],
    [0.050 * S, 0],
    [0.056 * S, L.legH],
    [0, L.legH]
  ], lodSeg(14, 10), null, 40);

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const bx = sx * L.legOffsetX;
    const bootShaft = markNamedPart(makeMesh(`nutcracker_boot_${side}`, bootShaftGeo, matDark));
    bootShaft.position.set(bx, L.plinthH - 0.010 * S, -0.008 * S);
    animGroup.add(bootShaft);

    const bootToe = makeMesh(`boot_toe_${side}`, bootToeGeo, matDark);
    bootToe.position.set(bx, L.plinthH + 0.026 * S, 0.038 * S);
    animGroup.add(bootToe);

    const bootCuff = makeMesh(`boot_cuff_${side}`, bootCuffGeo, matTrim);
    bootCuff.rotation.x = Math.PI * 0.5;
    bootCuff.position.set(bx, L.plinthH + L.bootH - 0.012 * S, -0.008 * S);
    animGroup.add(bootCuff);

    const trouser = makeMesh(`nutcracker_leg_${side}`, trouserGeo, matFleece);
    trouser.position.set(bx, L.plinthH + L.bootH - 0.022 * S, -0.008 * S);
    animGroup.add(trouser);
  }
  bootShaftGeo.dispose(); bootToeGeo.dispose(); bootCuffGeo.dispose(); trouserGeo.dispose();

  // 3. Tapered ceremonial tunic torso, peplum, belt & chest frog braids
  const peplumGeo = makeRoundedBox(L.torsoW * 1.06, 0.115 * S, L.torsoD * 1.08, 0.028 * S, {
    segments: 2, smoothness: smooth, taper: 0.90
  });
  const peplumMesh = markNamedPart(makeMesh('nutcracker_peplum', peplumGeo, matTunic));
  peplumMesh.position.set(0, L.torsoBotY + 0.036 * S, 0);
  animGroup.add(peplumMesh);
  peplumGeo.dispose();

  const peplumTrimGeo = makeRoundedBox(L.torsoW * 1.09, 0.024 * S, L.torsoD * 1.11, 0.008 * S, 1, 2.8);
  const peplumTrim = makeMesh('peplum_gold_trim', peplumTrimGeo, matTrim);
  peplumTrim.position.set(0, L.torsoBotY - 0.006 * S, 0);
  animGroup.add(peplumTrim);
  peplumTrimGeo.dispose();

  const torsoGeo = makeRoundedBox(L.torsoW, L.torsoH, L.torsoD, 0.044 * S, {
    segments: 2, smoothness: smooth, taper: 1.12
  });
  const torsoMesh = markNamedPart(makeMesh('nutcracker_torso', torsoGeo, matTunic));
  torsoMesh.position.set(0, L.torsoBotY + L.torsoH * 0.5, 0);
  animGroup.add(torsoMesh);
  torsoGeo.dispose();

  const beltY = L.torsoBotY + 0.105 * S;
  const beltGeo = makeRoundedBox(L.torsoW * 1.07, 0.056 * S, L.torsoD * 1.09, 0.014 * S, 1, 2.8);
  const beltMesh = markNamedPart(makeMesh('nutcracker_belt', beltGeo, matDark));
  beltMesh.position.set(0, beltY, 0);
  animGroup.add(beltMesh);
  beltGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.046 * S, 0.038 * S], [0.046 * S, 0.038 * S], [0.046 * S, -0.038 * S], [-0.046 * S, -0.038 * S]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const buckleMesh = markNamedPart(makeMesh('belt_buckle', buckleGeo, matTrim));
  buckleMesh.position.set(0, beltY, L.torsoD * 0.56);
  animGroup.add(buckleMesh);
  buckleGeo.dispose();

  const beltGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const beltGem = makeMesh('belt_buckle_gem', beltGemGeo, matGem, false);
  beltGem.position.set(0, beltY, L.torsoD * 0.56 + 0.018 * S);
  animGroup.add(beltGem);
  beltGemGeo.dispose();

  // Chest frog braids + brass buttons
  const braidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.016 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const buttonGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let i = 0; i < 3; i++) {
    const by = L.torsoBotY + (0.195 + i * 0.062) * S;
    const zFront = L.torsoD * (0.515 + i * 0.014);
    const braid = makeMesh(`chest_braid_${i + 1}`, braidGeo, matTrim);
    braid.position.set(0, by, zFront);
    animGroup.add(braid);

    for (const sx of [-1, 1]) {
      const btn = makeMesh(`chest_button_${i + 1}_${sx > 0 ? 'l' : 'r'}`, buttonGeo, matTrim);
      btn.position.set(sx * 0.082 * S, by, zFront + 0.008 * S);
      animGroup.add(btn);
    }
  }
  braidGeo.dispose();

  // Back coat-tail pleats + recessed rear lever housing (back_34 detail)
  const backHousingGeo = makeRecessedPanel(0.095 * S, 0.20 * S, 0.044 * S, 0.022 * S, 0.026 * S, 0.008 * S, { face: '-z' });
  const backHousing = markNamedPart(makeMesh('lever_back_housing', backHousingGeo, matDark));
  backHousing.position.set(0, L.torsoBotY + L.torsoH * 0.68, -L.torsoD * 0.52);
  animGroup.add(backHousing);
  backHousingGeo.dispose();

  const pleatGeo = makeRoundedBox(0.022 * S, 0.095 * S, 0.018 * S, 0.006 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const pleat = makeMesh(`back_pleat_${sx > 0 ? 'l' : 'r'}`, pleatGeo, matTrim);
    pleat.position.set(sx * 0.056 * S, L.torsoBotY + 0.042 * S, -L.torsoD * 0.54);
    animGroup.add(pleat);
    const backBtn = makeMesh(`back_button_${sx > 0 ? 'l' : 'r'}`, buttonGeo, matTrim);
    backBtn.position.set(sx * 0.056 * S, beltY, -L.torsoD * 0.56);
    animGroup.add(backBtn);
  }
  pleatGeo.dispose(); buttonGeo.dispose();

  // Diagonal officer sash (macro asymmetry when hasScepter)
  if (L.hasScepter) {
    const sashGeo = makeTaperedTube([
      [0.125 * S, L.torsoTopY - 0.01 * S, 0.06 * S],
      [0.04 * S, L.torsoBotY + 0.24 * S, L.torsoD * 0.565],
      [-0.125 * S, beltY + 0.02 * S, 0.06 * S],
      [-0.148 * S, beltY + 0.01 * S, -0.04 * S],
      [-0.02 * S, L.torsoBotY + 0.25 * S, -L.torsoD * 0.565],
      [0.125 * S, L.torsoTopY - 0.01 * S, -0.04 * S]
    ], 0.018 * S, 24, 8, { profile: 'strap', aspect: 0.45, closed: true });
    const sashMesh = markNamedPart(makeMesh('officer_shoulder_sash', sashGeo, matTrim));
    animGroup.add(sashMesh);
    sashGeo.dispose();
  }

  // 4. Epaulettes, arms & optional ceremonial scepter
  const epGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.036 * S, 0.115 * S, 0.014 * S, 1, 2.6));
  const armUpperGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.042 * S, 0.15 * S], [0.048 * S, 0.27 * S], [0, 0.27 * S]
  ], lodSeg(14, 10), null, 40);
  const cuffGeo = new THREE.TorusGeometry(0.048 * S, 0.012 * S, 8, lodSeg(14, 10));
  const handGeo = makeRoundedBox(0.068 * S, 0.072 * S, 0.068 * S, 0.026 * S, 2, 2.2);

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const ep = markNamedPart(makeMesh(`epaulette_${side}`, epGeo, matTrim));
    ep.position.set(sx * (L.torsoW * 0.56), L.torsoTopY - 0.018 * S, 0);
    ep.rotation.z = -sx * 0.16;
    animGroup.add(ep);

    const armPivotY = L.torsoTopY - 0.048 * S;
    const armX = sx * (L.torsoW * 0.5 + 0.044 * S);
    const armGroup = new THREE.Group();
    armGroup.name = `arm_${side}_assembly`;
    armGroup.position.set(armX, armPivotY, 0);
    if (side === 'r' && L.hasScepter) {
      armGroup.rotation.set(-0.36, 0, -0.08);
    } else {
      armGroup.rotation.set(0, 0, sx * 0.06);
    }
    animGroup.add(armGroup);

    const armMesh = markNamedPart(makeMesh(`nutcracker_arm_${side}`, armUpperGeo, matTunic));
    armMesh.position.set(0, -0.265 * S, 0);
    armGroup.add(armMesh);

    const cuff = makeMesh(`arm_cuff_${side}`, cuffGeo, matFleece);
    cuff.rotation.x = Math.PI * 0.5;
    cuff.position.set(0, -0.255 * S, 0);
    armGroup.add(cuff);

    const hand = makeMesh(`nutcracker_hand_${side}`, handGeo, matSkin);
    hand.position.set(0, -0.295 * S, 0.008 * S);
    armGroup.add(hand);
  }
  epGeo.dispose(); armUpperGeo.dispose(); cuffGeo.dispose(); handGeo.dispose();

  if (L.hasScepter) {
    const shaftLen = L.scepterTopY - L.plinthH;
    const shaftGeo = makeLatheProfile([
      [0, 0],
      [L.rScepterShaft * 1.45, 0],
      [L.rScepterShaft * 1.35, 0.032 * S],
      [L.rScepterShaft, 0.055 * S],
      [L.rScepterShaft, shaftLen - 0.06 * S],
      [L.rScepterShaft * 1.85, shaftLen - 0.03 * S],
      [L.rScepterShaft * 1.65, shaftLen],
      [0, shaftLen]
    ], lodSeg(14, 10), null, 38);
    const scepterShaft = markNamedPart(makeMesh('ceremonial_scepter_shaft', shaftGeo, matFleece));
    scepterShaft.position.set(L.scepterX, L.plinthH - 0.006 * S, L.scepterZ);
    animGroup.add(scepterShaft);
    shaftGeo.dispose();

    const stripeGeo = wrapRibbonOnSurface(L.rScepterShaft, L.plinthH + 0.055 * S, L.scepterTopY - 0.065 * S, {
      turns: 4.5, samples: 38, thickness: 0.004 * S, width: 0.015 * S, embed: 0.001 * S, profile: 'strap'
    });
    const stripeMesh = makeMesh('scepter_candy_ribbon', stripeGeo, matBerry);
    stripeMesh.position.set(L.scepterX, 0, L.scepterZ);
    animGroup.add(stripeMesh);
    stripeGeo.dispose();

    const crownRingGeo = new THREE.TorusGeometry(0.044 * S, 0.008 * S, 8, lodSeg(16, 12));
    for (let r = 0; r < 2; r++) {
      const cRing = makeMesh(`scepter_finial_ring_${r + 1}`, crownRingGeo, matTrim);
      cRing.position.set(L.scepterX, L.scepterTopY + 0.042 * S, L.scepterZ);
      cRing.rotation.y = r * Math.PI * 0.5;
      animGroup.add(cRing);
    }
    crownRingGeo.dispose();

    const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)));
    const finialGem = markNamedPart(makeMesh('scepter_finial_gem', finialGemGeo, matGem, false));
    finialGem.position.set(L.scepterX, L.scepterTopY + 0.042 * S, L.scepterZ);
    animGroup.add(finialGem);
    finialGemGeo.dispose();
  }

  // 5. High military collar, upper head, facial features & hair
  const collarGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.098 * S, L.collarH], [0, L.collarH]
  ], lodSeg(18, 12), null, 40);
  const collarMesh = makeMesh('nutcracker_collar', collarGeo, matTunic);
  collarMesh.position.set(0, L.torsoTopY - 0.012 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const upperHeadGeo = makeRoundedBox(L.headW, L.headH * 0.78, L.headD, 0.052 * S, 2, 2.3);
  const upperHead = markNamedPart(makeMesh('nutcracker_head', upperHeadGeo, matSkin));
  upperHead.position.set(0, L.headBotY + L.headH * 0.61, 0);
  animGroup.add(upperHead);
  upperHeadGeo.dispose();

  // Dark mouth recess interior + upper teeth row
  const mouthBackGeo = makeRoundedBox(0.112 * S, 0.072 * S, 0.085 * S, 0.012 * S, 1, 2.6);
  const mouthBack = makeMesh('mouth_cavity_back', mouthBackGeo, matMouth);
  mouthBack.position.set(0, L.jawHingeY + 0.012 * S, L.headD * 0.25);
  animGroup.add(mouthBack);
  mouthBackGeo.dispose();

  const upperTeethGeo = makeRoundedBox(0.094 * S, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.6);
  const upperTeeth = makeMesh('upper_teeth_bar', upperTeethGeo, matFleece);
  upperTeeth.position.set(0, L.jawHingeY + 0.036 * S, L.headD * 0.45);
  animGroup.add(upperTeeth);
  upperTeethGeo.dispose();

  // Handlebar mustache, nose, eyes, brows & rosy cheeks
  const noseGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.018 * S, 0.026 * S], [0.009 * S, 0.042 * S], [0, 0.046 * S]
  ], 12, null, 35);
  const noseMesh = makeMesh('nutcracker_nose', noseGeo, matSkin);
  noseMesh.rotation.x = Math.PI * 0.46;
  noseMesh.position.set(0, L.headCenterY + 0.012 * S, L.headD * 0.47);
  animGroup.add(noseMesh);
  noseGeo.dispose();

  const cheekGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
  const browGeo = makeRoundedBox(0.056 * S, 0.016 * S, 0.022 * S, 0.006 * S, 1, 2.6);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const mustacheGeo = makeTaperedTube([
      [0, L.jawHingeY + 0.048 * S, L.headD * 0.50],
      [sx * 0.052 * S, L.jawHingeY + 0.044 * S, L.headD * 0.525],
      [sx * 0.105 * S, L.jawHingeY + 0.054 * S, L.headD * 0.48],
      [sx * 0.132 * S, L.jawHingeY + 0.074 * S, L.headD * 0.42]
    ], [0.017 * S, 0.022 * S, 0.014 * S, 0.005 * S], 12, 8);
    const mustache = markNamedPart(makeMesh(`mustache_${side}`, mustacheGeo, matFleece));
    animGroup.add(mustache);
    mustacheGeo.dispose();

    const eye = buildStylizedEye(`nutcracker_eye_${side}`, {
      radius: L.rEye,
      irisColor: pal.eye,
      pupilShape: 'round',
      highlightStyle: 'anime_dual',
      showLash: false,
      showEyelid: true,
      skinMat: matSkin
    });
    eye.group.position.set(sx * 0.048 * S, L.headCenterY + 0.042 * S, L.headD * 0.465);
    eye.group.rotation.y = sx * 0.16;
    animGroup.add(eye.group);

    const brow = makeMesh(`eyebrow_${side}`, browGeo, matFleece);
    brow.position.set(sx * 0.049 * S, L.headCenterY + 0.074 * S, L.headD * 0.49);
    brow.rotation.set(0, sx * 0.16, -sx * 0.18);
    animGroup.add(brow);

    const cheek = makeMesh(`rosy_cheek_${side}`, cheekGeo, matBerry);
    cheek.scale.set(1.15, 0.85, 0.45);
    cheek.position.set(sx * 0.072 * S, L.headCenterY + 0.004 * S, L.headD * 0.455);
    animGroup.add(cheek);
  }
  cheekGeo.dispose(); browGeo.dispose();

  // Fluffy white side & rear hair puffs (back_34 polish)
  const hairSideGeo = makeSmoothBlob(0.052 * S, {
    wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.2, scaleX: 0.72, scaleY: 1.48, scaleZ: 1.05, seed: 11
  });
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const hairSide = makeMesh(`hair_tuft_${side}`, hairSideGeo, matFleece);
    hairSide.position.set(sx * (L.headW * 0.50), L.headCenterY + 0.015 * S, -0.012 * S);
    animGroup.add(hairSide);
  }
  hairSideGeo.dispose();

  const hairBackGeo = makeSmoothBlob(0.088 * S, {
    wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.0, scaleX: 1.24, scaleY: 1.15, scaleZ: 0.65, seed: 19
  });
  const hairBack = markNamedPart(makeMesh('hair_back_curls', hairBackGeo, matFleece));
  hairBack.position.set(0, L.headCenterY + 0.018 * S, -L.headD * 0.44);
  animGroup.add(hairBack);
  hairBackGeo.dispose();

  // 6. Articulated Hinge Mechanism: Rear Lever (`lever_pivot`) & Front Jaw (`jaw_pivot`)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.jawHingeY - 0.015 * S, -L.torsoD * 0.48], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-38, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', {
    rot: [-openAmount * 0.58, 0, 0]
  });

  const leverBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.24 * S, 0.036 * S, 0.008 * S, 1, 2.8));
  const leverBar = markNamedPart(makeMesh('nutcracker_lever_arm', leverBarGeo, matWood));
  leverBar.position.set(0, -0.105 * S, -0.028 * S);
  leverBar.rotation.x = -0.22;
  leverOffset.add(leverBar);
  leverBarGeo.dispose();

  const leverKnobGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.032 * S, 0.024 * S], [0.026 * S, 0.048 * S], [0, 0.056 * S]
  ], 12, null, 35);
  const leverKnob = makeMesh('lever_brass_knob', leverKnobGeo, matTrim);
  leverKnob.rotation.x = -Math.PI * 0.58;
  leverKnob.position.set(0, -0.215 * S, -0.058 * S);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  const jawPivot = markNamedPart(mountPivotAtLocal('jaw_pivot', animGroup, [0, L.jawHingeY, 0.018 * S], {
    role: 'jaw_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 34] },
    defaultOpenRatio: openAmount
  }));
  const jawOffset = makeOffsetGroup(jawPivot, 'jaw_open_offset', {
    rot: [openAmount * 0.48, 0, 0]
  });

  const lowerJawGeo = makeRoundedBox(0.118 * S, 0.056 * S, 0.115 * S, 0.016 * S, 1, 2.5);
  const lowerJaw = markNamedPart(makeMesh('nutcracker_lower_jaw', lowerJawGeo, matSkin));
  lowerJaw.position.set(0, -0.024 * S, 0.045 * S);
  jawOffset.add(lowerJaw);
  lowerJawGeo.dispose();

  const lowerTeethGeo = makeRoundedBox(0.090 * S, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.6);
  const lowerTeeth = makeMesh('lower_teeth_bar', lowerTeethGeo, matFleece);
  lowerTeeth.position.set(0, 0.006 * S, 0.088 * S);
  jawOffset.add(lowerTeeth);
  lowerTeethGeo.dispose();

  const beardGeo = makeBeveledExtrude([
    [-0.064 * S, 0.015 * S],
    [0.064 * S, 0.015 * S],
    [0.056 * S, -0.095 * S],
    [0.028 * S, -0.175 * S],
    [0, -0.205 * S],
    [-0.028 * S, -0.175 * S],
    [-0.056 * S, -0.095 * S]
  ], 0.036 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 });
  const beardMesh = markNamedPart(makeMesh('nutcracker_beard', beardGeo, matFleece));
  beardMesh.position.set(0, -0.022 * S, 0.102 * S);
  jawOffset.add(beardMesh);
  beardGeo.dispose();

  // 7. Tall Ceremonial Shako Hat, Visor, Royal Medallion Decal & Holly Sprig
  const hatGeo = makeLatheProfile([
    [0, 0],
    [L.rHatBase, 0],
    [L.rHatBase * 1.02, 0.045 * S],
    [L.rHatTop * 0.96, L.hatH * 0.65],
    [L.rHatTop, L.hatH * 0.92],
    [L.rHatTop * 0.92, L.hatH],
    [0, L.hatH]
  ], lodSeg(24, 16), null, 38);
  const hatMesh = markNamedPart(makeMesh('nutcracker_shako_hat', hatGeo, matDark));
  hatMesh.position.set(0, L.hatBotY, 0);
  animGroup.add(hatMesh);
  hatGeo.dispose();

  const hatBandGeo = new THREE.TorusGeometry(L.rHatBase * 1.03, 0.013 * S, 8, lodSeg(24, 16));
  const hatBand = makeMesh('hat_gold_band', hatBandGeo, matTrim);
  hatBand.rotation.x = Math.PI * 0.5;
  hatBand.position.set(0, L.hatBotY + 0.026 * S, 0);
  animGroup.add(hatBand);
  hatBandGeo.dispose();

  const hatTopTrimGeo = new THREE.TorusGeometry(L.rHatTop * 0.99, 0.011 * S, 8, lodSeg(24, 16));
  const hatTopTrim = makeMesh('hat_top_gold_ring', hatTopTrimGeo, matTrim);
  hatTopTrim.rotation.x = Math.PI * 0.5;
  hatTopTrim.position.set(0, L.hatBotY + L.hatH * 0.92, 0);
  animGroup.add(hatTopTrim);
  hatTopTrimGeo.dispose();

  const visorGeo = makeBeveledExtrude([
    [-0.115 * S, 0],
    [0.115 * S, 0],
    [0.095 * S, 0.068 * S],
    [0, 0.095 * S],
    [-0.095 * S, 0.068 * S]
  ], 0.018 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 1 });
  const visorMesh = markNamedPart(makeMesh('hat_front_visor', visorGeo, matDark));
  visorMesh.position.set(0, L.hatBotY + 0.006 * S, L.rHatBase * 0.62);
  visorMesh.rotation.x = 0.22;
  animGroup.add(visorMesh);
  visorGeo.dispose();

  // Front circular brass medallion + circular crest decal + glowing star gem
  const rMedal = 0.054 * S;
  const medalGeo = makeLatheProfile([
    [0, 0], [rMedal, 0], [rMedal, 0.016 * S], [rMedal * 0.88, 0.022 * S], [0, 0.022 * S]
  ], lodSeg(18, 12), null, 38);
  const medalMesh = markNamedPart(makeMesh('hat_crest_medallion', medalGeo, matTrim));
  medalMesh.rotation.x = Math.PI * 0.5;
  medalMesh.position.set(0, L.hatBotY + L.hatH * 0.48, L.rHatBase * 1.02);
  animGroup.add(medalMesh);
  medalGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_hat_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#8F1D2C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2C14E';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF2C2';
    ctx2d.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? w * 0.30 : w * 0.13;
      const a = (i * Math.PI) / 5 - Math.PI * 0.5;
      const px = w * 0.5 + Math.cos(a) * r;
      const py = h * 0.5 + Math.sin(a) * r;
      if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, { size: 128, clipCircle: true, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('hat_crest_emblem', medalMesh, matCrestDecal, [rMedal * 1.65, rMedal * 1.65], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const hatGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
  const hatGem = makeMesh('hat_crest_gem', hatGemGeo, matGem, false);
  hatGem.position.set(0, L.hatBotY + L.hatH * 0.48, L.rHatBase * 1.02 + 0.028 * S);
  animGroup.add(hatGem);
  hatGemGeo.dispose();

  // Top-down crown pom-pom plume & asymmetric holly sprig on left hatband
  const plumeGeo = makeSmoothBlob(0.048 * S, {
    wSeg: 12, hSeg: 10, amp: 0.09, freq: 3.4, scaleX: 1.0, scaleY: 1.12, scaleZ: 1.0, seed: 29
  });
  const plumeMesh = markNamedPart(makeMesh('hat_top_plume', plumeGeo, matFleece));
  plumeMesh.position.set(0, L.hatTopY + 0.036 * S, 0);
  animGroup.add(plumeMesh);
  plumeGeo.dispose();

  const leafGeo = makeBeveledExtrude([
    [0, 0], [0.022 * S, 0.018 * S], [0.016 * S, 0.044 * S],
    [0, 0.068 * S], [-0.016 * S, 0.044 * S], [-0.022 * S, 0.018 * S]
  ], 0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 });
  const berryGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const [idx, rotZ] of [[1, 0.48], [2, -0.32]]) {
    const leaf = makeMesh(`hat_holly_leaf_${idx}`, leafGeo, matHolly);
    leaf.position.set(L.rHatBase * 0.88, L.hatBotY + 0.035 * S, L.rHatBase * 0.52);
    leaf.rotation.set(0.18, 0.88, rotZ);
    animGroup.add(leaf);
  }
  for (const [bIdx, bx, by, bz] of [[1, 0, 0, 0.010], [2, 0.012, 0.010, 0.004], [3, -0.010, 0.012, 0.006]]) {
    const berry = makeMesh(`hat_holly_berry_${bIdx}`, berryGeo, matBerry);
    berry.position.set(L.rHatBase * 0.90 + bx * S, L.hatBotY + 0.036 * S + by * S, L.rHatBase * 0.56 + bz * S);
    animGroup.add(berry);
  }
  leafGeo.dispose(); berryGeo.dispose();

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', jawOffset, [0, 0.016 * S, 0.072 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.hatTopY + 0.082 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.scepterX, L.torsoBotY + 0.095 * S, L.scepterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_nutcracker_body',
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