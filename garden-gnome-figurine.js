// Asset: garden_gnome_figurine | Pack: holiday | OpenPoly3D V1.0 Recipe
// Vinyl-chibi ceramic garden gnome figurine with bent pointed hat, sculpted beard, optional brass lantern & toadstools.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'garden_gnome_figurine',
  name: 'Garden Gnome Figurine',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'decorative_figurine', 'ambient_lantern', 'customizable_colorway'],
  sceneTags: ['garden', 'gnome', 'figurine', 'ceramic', 'lantern', 'cozy', 'yard', 'holiday'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    lantern_fx: 'Glowing garden lantern core anchor for firefly or warm aura VFX',
    plinth_prop_slot: 'Side garden plinth perch for tiny yard pickups or miniature props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_red',
      options: ['classic_red', 'forest_moss', 'royal_cobalt']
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
      max: 0.44,
      step: 0.02
    },
    hasLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasToadstools: {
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
      min: 0.65,
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Red Lantern Gnome',
      values: { colorway: 'classic_red', accentColor: '', hatHeight: 0.34, hasLantern: true, hasToadstools: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Moss Gardener',
      values: { colorway: 'forest_moss', accentColor: '', hatHeight: 0.24, hasLantern: false, hasToadstools: false, nightMode: false, scale: 0.70 }
    },
    grand_max: {
      label: 'Grand Cobalt Lawn Guardian',
      values: { colorway: 'royal_cobalt', accentColor: '', hatHeight: 0.44, hasLantern: true, hasToadstools: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Twilight Lantern Gnome',
      values: { colorway: 'classic_red', accentColor: '#FF9E2C', hatHeight: 0.36, hasLantern: true, hasToadstools: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall-Cap Trowel Gnome',
      values: { colorway: 'forest_moss', accentColor: '#00E5FF', hatHeight: 0.40, hasLantern: false, hasToadstools: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'garden_stepping_stone',
    'ceramic_toadstool_cluster',
    'brass_garden_lantern',
    'wooden_birdhouse_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
    makeVinylHead, evalVinylHeadPoint, buildStylizedEye, makeGroundFoliageClump,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_red', 'forest_moss', 'royal_cobalt'], 'classic_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hatHeight = clamp(options.hatHeight, 0.24, 0.44, 0.34);
  const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
  const hasToadstools = options.hasToadstools !== undefined ? Boolean(options.hasToadstools) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.65, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, hatHeight, hasLantern, hasToadstools, nightMode, scale: scaleVal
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
    classic_red:  { hat: '#C93B4B', tunic: '#2F6FD6', trim: '#D4A24C', leather: '#5A3A22', toad: '#D9434E', glow: '#FF9E2C', eye: '#3B6E8C' },
    forest_moss:  { hat: '#3B8C5A', tunic: '#7A5434', trim: '#C89E52', leather: '#4B321E', toad: '#E07A38', glow: '#FFE066', eye: '#4D7A4A' },
    royal_cobalt: { hat: '#2F6FD6', tunic: '#8E3B58', trim: '#E0B85A', leather: '#3F2D24', toad: '#C94A6A', glow: '#00E5FF', eye: '#4B5FA8' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rPlinth = 0.24 * S;
  const plinthH = 0.074 * S;
  const turfH = 0.024 * S;
  const plinthTopY = plinthH + turfH * 0.55;
  const footSpacingX = 0.082 * S;
  const bootH = 0.092 * S;
  const tunicBotY = plinthTopY + 0.062 * S;
  const tunicH = 0.255 * S;
  const rTunicBot = 0.162 * S;
  const rTunicTop = 0.124 * S;
  const beltY = tunicBotY + tunicH * 0.42;
  const headH = 0.215 * S;
  const headCenterY = tunicBotY + tunicH + headH * 0.34;
  const hatBaseY = headCenterY + headH * 0.13;
  const hatH = hatHeight * S;
  const shoulderY = tunicBotY + tunicH * 0.84;
  const shoulderX = 0.126 * S;
  const lanternX = -0.225 * S;
  const lanternY = tunicBotY + tunicH * 0.60;
  const lanternZ = 0.155 * S;
  const L = strictLayout({
    S, rPlinth, plinthH, turfH, plinthTopY, footSpacingX, bootH,
    tunicBotY, tunicH, rTunicBot, rTunicTop, beltY, headH, headCenterY,
    hatBaseY, hatH, shoulderY, shoulderX, lanternX, lanternY, lanternZ
  });

  const matHat = makeMat('mat_gnome_hat', 'primary_surface', {
    color: pal.hat, roughness: 0.42, metalness: 0.04, clearcoat: 0.35, clearcoatRoughness: 0.28,
    aoMode: 'warm', weathering: roleProfile.weatheringPreset
  });
  const matTunic = makeMat('mat_gnome_tunic', 'cloth_accent', {
    color: pal.tunic, roughness: 0.68, metalness: 0.02, microTexture: true, microKind: 'cloth_fold',
    aoMode: 'warm'
  });
  const matBeard = makeMat('mat_gnome_beard', 'secondary_trim', {
    color: '#F5EFE4', roughness: 0.78, metalness: 0.02, aoMode: 'warm'
  });
  const matSkin = makeMat('mat_gnome_skin', 'organic_skin', {
    color: '#F4C6A8', roughness: 0.46, metalness: 0.02, aoMode: 'warm'
  });
  const matBlush = makeMat('mat_gnome_blush', 'organic_skin', {
    color: '#F08B7D', roughness: 0.48, metalness: 0.02, aoMode: 'warm'
  });
  const matLeather = makeMat('mat_gnome_leather', 'wood_natural', {
    color: pal.leather, roughness: 0.72, metalness: 0.04, microTexture: true, microKind: 'leather',
    aoMode: 'warm'
  });
  const matSole = makeMat('mat_gnome_sole', 'wood_natural', {
    color: '#342419', roughness: 0.84, metalness: 0.02
  });
  const matBrass = makeMat('mat_gnome_brass', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_gnome_iron', 'metal_hardware', {
    color: '#3A414A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matStone = makeMat('mat_gnome_stone', 'stone_mineral', {
    color: '#7A828E', roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matGrass = makeMat('mat_gnome_grass', 'stone_mineral', {
    color: '#56A846', roughness: 0.84, metalness: 0.02, aoMode: 'warm'
  });
  const matToadCap = makeMat('mat_gnome_toad_cap', 'primary_surface', {
    color: pal.toad, roughness: 0.44, metalness: 0.03, clearcoat: 0.30, clearcoatRoughness: 0.30
  });
  const matDaisy = makeMat('mat_gnome_daisy', 'secondary_trim', {
    color: '#FFF6E5', roughness: 0.52, metalness: 0.02
  });
  const matGlass = makeMat('mat_gnome_glass', 'glass_clear', {
    color: '#A8DCF4', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matLanternCore = makeMat('mat_gnome_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_gnome_hat) matByName.mat_gnome_hat.color.set(p.hat);
    if (matByName.mat_gnome_tunic) matByName.mat_gnome_tunic.color.set(p.tunic);
    if (matByName.mat_gnome_leather) matByName.mat_gnome_leather.color.set(p.leather);
    if (matByName.mat_gnome_brass) matByName.mat_gnome_brass.color.set(p.trim);
    if (matByName.mat_gnome_toad_cap) matByName.mat_gnome_toad_cap.color.set(p.toad);
    if (matByName.mat_gnome_lantern_core) {
      matByName.mat_gnome_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_gnome_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_gnome_lantern_core, gHex, 1.65);
    }
  });

  // 1. Mossy Garden Stone Plinth & Turf Cap
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth * 1.02, 0],
    [L.rPlinth * 1.02, L.plinthH * 0.28],
    [L.rPlinth * 0.96, L.plinthH * 0.36],
    [L.rPlinth * 0.94, L.plinthH * 0.86],
    [L.rPlinth * 0.88, L.plinthH],
    [0, L.plinthH]
  ], lodSeg(18, 12));
  const plinthMesh = markNamedPart(makeMesh('plinth_stone', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const turfGeo = makeSmoothBlob(L.rPlinth * 0.88, {
    wSeg: lodSeg(16, 10), hSeg: lodSeg(10, 6), amp: 0.045, freq: 3.2,
    scaleX: 1.0, scaleY: 0.14, scaleZ: 1.0, seed: 11
  });
  const turfMesh = markNamedPart(makeMesh('plinth_turf', turfGeo, matGrass));
  turfMesh.position.set(0, L.plinthH + L.turfH * 0.18, 0);
  animGroup.add(turfMesh);
  turfGeo.dispose();

  const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.026 * S, 0)));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + 0.42;
    if (Math.abs(Math.sin(ang)) < 0.32 && Math.cos(ang) > 0.7) continue;
    const peb = makeMesh(`plinth_pebble_${i + 1}`, pebbleGeo, matStone);
    const pr = L.rPlinth * (0.83 + rand() * 0.06);
    peb.position.set(Math.sin(ang) * pr, L.plinthH + 0.008 * S, Math.cos(ang) * pr);
    peb.scale.set(1.15, 0.58, 0.95);
    peb.rotation.set((rand() - 0.5) * 0.2, ang, (rand() - 0.5) * 0.2);
    animGroup.add(peb);
  }
  pebbleGeo.dispose();

  // Front Engraved Garden Plaque
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.046 * S, 0.024 * S, 0.006 * S, 2, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('plinth_plaque', plaqueGeo, matStone));
  plaqueMesh.position.set(0, L.plinthH * 0.52, L.rPlinth * 0.93);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#5E6570';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WELCOME', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 96, roughness: 0.62, metalness: 0.08 });
  mountSurfaceDecal('plinth_plaque_text', plaqueMesh, matPlaqueDecal, [0.118 * S, 0.036 * S], {
    face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // 2. Chunky Gnome Boots
  const soleGeo = makeRoundedBox(0.088 * S, 0.026 * S, 0.136 * S, 0.010 * S, 2, 2.4);
  const bootUpperGeo = makeRoundedBox(0.080 * S, L.bootH * 0.78, 0.112 * S, 0.022 * S, 2, 2.3);
  const toeGeo = makeSmoothBlob(0.042 * S, { wSeg: 12, hSeg: 8, amp: 0.02, scaleX: 0.96, scaleY: 0.78, scaleZ: 1.12, seed: 3 });
  const bootBuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.022 * S, 0.010 * S, 0.004 * S, 1, 2.8));

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const bootGrp = new THREE.Group();
    bootGrp.name = `boot_group_${side}`;
    bootGrp.position.set(sx * L.footSpacingX, L.plinthTopY - 0.008 * S, 0.022 * S);
    bootGrp.rotation.y = sx * 0.22;

    const sole = makeMesh(`boot_sole_${side}`, soleGeo, matSole);
    sole.position.set(0, 0.013 * S, 0.006 * S);
    bootGrp.add(sole);

    const upper = markNamedPart(makeMesh(`boot_upper_${side}`, bootUpperGeo, matLeather));
    upper.position.set(0, 0.018 * S + L.bootH * 0.39, -0.004 * S);
    bootGrp.add(upper);

    const toe = makeMesh(`boot_toe_${side}`, toeGeo, matLeather);
    toe.position.set(0, 0.044 * S, 0.046 * S);
    bootGrp.add(toe);

    const bBuckle = makeMesh(`boot_buckle_${side}`, bootBuckleGeo, matBrass);
    bBuckle.position.set(0, 0.056 * S, 0.056 * S);
    bootGrp.add(bBuckle);

    animGroup.add(bootGrp);
  }
  soleGeo.dispose(); bootUpperGeo.dispose(); toeGeo.dispose(); bootBuckleGeo.dispose();

  // 3. Plump Bell-Shaped Gnome Tunic, Belt & Rear Pouch
  const tunicGeo = makeLatheProfile([
    [0, 0],
    [L.rTunicBot * 0.92, 0],
    [L.rTunicBot, L.tunicH * 0.08],
    [L.rTunicBot * 0.96, L.tunicH * 0.28],
    [L.rTunicBot * 0.88, L.tunicH * 0.45],
    [L.rTunicBot * 0.91, L.tunicH * 0.68],
    [L.rTunicTop * 1.04, L.tunicH * 0.88],
    [L.rTunicTop * 0.84, L.tunicH],
    [0, L.tunicH]
  ], lodSeg(20, 14), [1.0, 1.0, 0.92]);
  const tunicMesh = markNamedPart(makeMesh('gnome_tunic', tunicGeo, matTunic));
  tunicMesh.position.set(0, L.tunicBotY, 0);
  animGroup.add(tunicMesh);
  tunicGeo.dispose();

  const hemTrimGeo = new THREE.TorusGeometry(L.rTunicBot * 0.98, 0.014 * S, 10, lodSeg(24, 14));
  const hemTrim = makeMesh('gnome_tunic_hem', hemTrimGeo, matBrass);
  hemTrim.rotation.x = Math.PI * 0.5;
  hemTrim.scale.set(1.0, 0.92, 1.0);
  hemTrim.position.set(0, L.tunicBotY + 0.016 * S, 0);
  animGroup.add(hemTrim);
  hemTrimGeo.dispose();

  const collarGeo = new THREE.TorusGeometry(L.rTunicTop * 0.84, 0.020 * S, 10, lodSeg(20, 12));
  const collarMesh = makeMesh('gnome_collar', collarGeo, matBeard);
  collarMesh.rotation.x = Math.PI * 0.5;
  collarMesh.scale.set(1.0, 0.94, 1.0);
  collarMesh.position.set(0, L.tunicBotY + L.tunicH - 0.006 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const rBelt = L.rTunicBot * 0.895;
  const beltGeo = new THREE.TorusGeometry(rBelt, 0.022 * S, 10, lodSeg(24, 14));
  const beltMesh = markNamedPart(makeMesh('gnome_belt', beltGeo, matLeather));
  beltMesh.rotation.x = Math.PI * 0.5;
  beltMesh.scale.set(1.0, 0.92, 1.15);
  beltMesh.position.set(0, L.beltY, 0);
  animGroup.add(beltMesh);
  beltGeo.dispose();

  const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.022 * S, 0.007 * S, 2, 2.6));
  const buckleFrame = markNamedPart(makeMesh('gnome_belt_buckle', buckleFrameGeo, matBrass));
  buckleFrame.position.set(0, L.beltY, rBelt * 0.92 + 0.014 * S);
  animGroup.add(buckleFrame);
  buckleFrameGeo.dispose();

  const buckleCenterGeo = makeRoundedBox(0.036 * S, 0.030 * S, 0.018 * S, 0.004 * S, 1, 2.5);
  const buckleCenter = makeMesh('gnome_belt_buckle_inlay', buckleCenterGeo, matLeather);
  buckleCenter.position.set(0, L.beltY, rBelt * 0.92 + 0.018 * S);
  animGroup.add(buckleCenter);
  buckleCenterGeo.dispose();

  // Back-3/4 Polish: Asymmetric Rear Belt Pouch + Brass Clasp + Rear Tunic Seam Buttons
  const pouchGeo = makeRoundedBox(0.072 * S, 0.074 * S, 0.044 * S, 0.016 * S, 2, 2.2);
  const pouchMesh = markNamedPart(makeMesh('gnome_back_pouch', pouchGeo, matLeather));
  pouchMesh.position.set(0.078 * S, L.beltY - 0.024 * S, -(rBelt * 0.82 + 0.014 * S));
  pouchMesh.rotation.y = -0.45;
  animGroup.add(pouchMesh);
  pouchGeo.dispose();

  const pouchClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  const pouchClasp = makeMesh('gnome_pouch_clasp', pouchClaspGeo, matBrass);
  pouchClasp.position.set(0.088 * S, L.beltY - 0.018 * S, -(rBelt * 0.82 + 0.034 * S));
  pouchClasp.rotation.y = -0.45;
  animGroup.add(pouchClasp);
  pouchClaspGeo.dispose();

  const btnGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (let bi = 0; bi < 2; bi++) {
    const btn = makeMesh(`gnome_back_button_${bi + 1}`, btnGeo, matBrass);
    btn.position.set(-0.045 * S + bi * 0.090 * S, L.beltY, -(rBelt * 0.92 + 0.012 * S));
    animGroup.add(btn);
  }
  btnGeo.dispose();

  // 4. Vinyl Head, Rosy Nose, Eyes, Ears, Bushy Brows & Layered Beard
  const headGeo = makeVinylHead(L.headH, lodSeg(24, 16));
  const headMesh = markNamedPart(makeMesh('gnome_head', headGeo, matSkin));
  headMesh.position.set(0, L.headCenterY, 0);
  animGroup.add(headMesh);
  headGeo.dispose();

  const rEye = 0.020 * S;
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const eyePt = evalVinylHeadPoint(L.headH, sx * 26, 4, 0.002 * S);
    const eyeRes = buildStylizedEye(`gnome_eye_${side}`, {
      radius: rEye,
      irisColor: pal.eye,
      scleraColor: '#FFFDF8',
      pupilShape: 'round',
      highlightStyle: 'anime_dual',
      showLash: false,
      showEyelid: true,
      eyelidColor: '#E5B293',
      skinMat: matSkin
    });
    eyeRes.group.position.set(eyePt[0], L.headCenterY + eyePt[1], eyePt[2]);
    eyeRes.group.rotation.y = sx * 0.34;
    animGroup.add(eyeRes.group);

    // Bushy white eyebrow
    const browPts = [
      [sx * 0.016 * S, L.headCenterY + eyePt[1] + 0.028 * S, eyePt[2] + 0.010 * S],
      [sx * 0.042 * S, L.headCenterY + eyePt[1] + 0.036 * S, eyePt[2] + 0.008 * S],
      [sx * 0.068 * S, L.headCenterY + eyePt[1] + 0.024 * S, eyePt[2] - 0.008 * S]
    ];
    const browGeo = makeTaperedTube(browPts, [0.011 * S, 0.013 * S, 0.007 * S], 8, 8, { capEnds: true });
    const browMesh = makeMesh(`gnome_brow_${side}`, browGeo, matBeard);
    animGroup.add(browMesh);
    browGeo.dispose();

    // Rosy cheek blush
    const cheekPt = evalVinylHeadPoint(L.headH, sx * 42, -13, 0.003 * S);
    const cheekGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
    const cheek = makeMesh(`gnome_cheek_${side}`, cheekGeo, matBlush);
    cheek.scale.set(1.2, 0.72, 0.45);
    cheek.position.set(cheekPt[0], L.headCenterY + cheekPt[1], cheekPt[2]);
    cheek.rotation.y = sx * 0.68;
    animGroup.add(cheek);
    cheekGeo.dispose();

    // Rounded vinyl ear peeking under hat rim
    const earPt = evalVinylHeadPoint(L.headH, sx * 88, -2, 0.004 * S);
    const earGeo = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.62, scaleY: 1.05, scaleZ: 0.85, seed: 5 });
    const ear = makeMesh(`gnome_ear_${side}`, earGeo, matSkin);
    ear.position.set(earPt[0], L.headCenterY + earPt[1], earPt[2]);
    animGroup.add(ear);
    earGeo.dispose();
  }

  // Iconic bulbous rosy gnome nose
  const nosePt = evalVinylHeadPoint(L.headH, 0, -8, 0.018 * S);
  const noseGeo = makeSmoothBlob(0.034 * S, {
    wSeg: 14, hSeg: 10, amp: 0.025, scaleX: 1.15, scaleY: 0.86, scaleZ: 0.96, seed: 9
  });
  const noseMesh = markNamedPart(makeMesh('gnome_nose', noseGeo, matBlush));
  noseMesh.position.set(nosePt[0], L.headCenterY + nosePt[1], nosePt[2]);
  animGroup.add(noseMesh);
  noseGeo.dispose();

  // Lush Layered Gnome Beard + Curled Handlebar Mustache
  const beardMainPts = [
    [0, L.headCenterY - 0.028 * S, 0.072 * S],
    [0, L.headCenterY - 0.115 * S, 0.132 * S],
    [0, L.headCenterY - 0.215 * S, 0.146 * S],
    [0.008 * S, L.headCenterY - 0.295 * S, 0.128 * S]
  ];
  const beardMainGeo = makeTaperedTube(beardMainPts, [0.076 * S, 0.088 * S, 0.064 * S, 0.018 * S], 12, lodSeg(14, 10), {
    profile: 'round', aspect: 0.68, normalHint: [0, 0, 1], capEnds: true
  });
  const beardMain = markNamedPart(makeMesh('gnome_beard_main', beardMainGeo, matBeard));
  animGroup.add(beardMain);
  beardMainGeo.dispose();

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const whiskerPts = [
      [sx * 0.062 * S, L.headCenterY - 0.022 * S, 0.056 * S],
      [sx * 0.082 * S, L.headCenterY - 0.105 * S, 0.102 * S],
      [sx * 0.064 * S, L.headCenterY - 0.195 * S, 0.114 * S],
      [sx * 0.042 * S, L.headCenterY - 0.245 * S, 0.104 * S]
    ];
    const whiskerGeo = makeTaperedTube(whiskerPts, [0.044 * S, 0.048 * S, 0.036 * S, 0.014 * S], 10, 10, { capEnds: true });
    const whisker = makeMesh(`gnome_beard_side_${side}`, whiskerGeo, matBeard);
    animGroup.add(whisker);
    whiskerGeo.dispose();

    const stachePts = [
      [sx * 0.008 * S, L.headCenterY - 0.032 * S, 0.106 * S],
      [sx * 0.052 * S, L.headCenterY - 0.038 * S, 0.118 * S],
      [sx * 0.094 * S, L.headCenterY - 0.048 * S, 0.098 * S],
      [sx * 0.112 * S, L.headCenterY - 0.026 * S, 0.080 * S]
    ];
    const stacheGeo = makeTaperedTube(stachePts, [0.022 * S, 0.025 * S, 0.018 * S, 0.008 * S], 10, 10, { capEnds: true });
    const stache = markNamedPart(makeMesh(`gnome_mustache_${side}`, stacheGeo, matBeard));
    animGroup.add(stache);
    stacheGeo.dispose();
  }

  // Back hair curl under hat rim (back-3/4 detail)
  const backHairGeo = makeSmoothBlob(0.088 * S, {
    wSeg: 12, hSeg: 8, amp: 0.06, freq: 3.5, scaleX: 1.18, scaleY: 0.62, scaleZ: 0.72, seed: 19
  });
  const backHair = makeMesh('gnome_back_hair', backHairGeo, matBeard);
  backHair.position.set(0, L.headCenterY - 0.018 * S, -0.062 * S);
  animGroup.add(backHair);
  backHairGeo.dispose();

  // 5. Iconic Bent Pointed Gnome Hat + Hatband + Asymmetric Brim Daisy
  const hatBrimGeo = makeLatheProfile([
    [0, 0],
    [0.128 * S, 0],
    [0.136 * S, 0.018 * S],
    [0.132 * S, 0.044 * S],
    [0.116 * S, 0.058 * S],
    [0, 0.058 * S]
  ], lodSeg(22, 14), [1.0, 1.0, 1.04]);
  const hatBrim = markNamedPart(makeMesh('gnome_hat_brim', hatBrimGeo, matHat));
  hatBrim.position.set(0, L.hatBaseY, -0.008 * S);
  hatBrim.rotation.x = -0.10;
  animGroup.add(hatBrim);
  hatBrimGeo.dispose();

  const hatPts = [
    [0, L.hatBaseY + 0.022 * S, -0.010 * S],
    [0.010 * S, L.hatBaseY + L.hatH * 0.34, -0.026 * S],
    [0.042 * S, L.hatBaseY + L.hatH * 0.68, -0.048 * S],
    [0.095 * S, L.hatBaseY + L.hatH * 0.94, -0.068 * S],
    [0.122 * S, L.hatBaseY + L.hatH * 0.88, -0.074 * S]
  ];
  const hatConeGeo = makeTaperedTube(hatPts, [0.124 * S, 0.092 * S, 0.056 * S, 0.024 * S, 0.008 * S], lodSeg(16, 10), lodSeg(18, 12), {
    capEnds: true
  });
  const hatCone = markNamedPart(makeMesh('gnome_hat_cone', hatConeGeo, matHat));
  animGroup.add(hatCone);
  hatConeGeo.dispose();

  const hatBandGeo = new THREE.TorusGeometry(0.125 * S, 0.012 * S, 8, lodSeg(22, 14));
  const hatBand = makeMesh('gnome_hat_band', hatBandGeo, matBrass);
  hatBand.rotation.x = Math.PI * 0.5 - 0.10;
  hatBand.scale.set(1.0, 1.03, 1.0);
  hatBand.position.set(0, L.hatBaseY + 0.032 * S, -0.010 * S);
  animGroup.add(hatBand);
  hatBandGeo.dispose();

  // Asymmetric ceramic daisy & leaf sprig on left hat brim
  const daisyCenter = makeMesh('hat_daisy_center', new THREE.SphereGeometry(0.014 * S, 8, 6), matBrass);
  daisyCenter.position.set(0.118 * S, L.hatBaseY + 0.044 * S, 0.042 * S);
  animGroup.add(daisyCenter);

  const petalGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let pi = 0; pi < 5; pi++) {
    const pa = (pi / 5) * Math.PI * 2;
    const petal = makeMesh(`hat_daisy_petal_${pi + 1}`, petalGeo, matDaisy);
    petal.scale.set(0.65, 1.15, 0.55);
    petal.position.set(
      0.124 * S + Math.cos(pa) * 0.006 * S,
      L.hatBaseY + 0.044 * S + Math.sin(pa) * 0.018 * S,
      0.042 * S + Math.cos(pa) * 0.016 * S
    );
    animGroup.add(petal);
  }
  petalGeo.dispose();

  // 6. Arms, Mittens & Optional Hanging Brass Garden Lantern
  const leftArmPts = [
    [L.shoulderX, L.shoulderY, 0.006 * S],
    [L.shoulderX + 0.056 * S, L.shoulderY - 0.068 * S, 0.028 * S],
    [L.shoulderX + 0.028 * S, L.beltY + 0.012 * S, 0.095 * S]
  ];
  const leftArmGeo = makeTaperedTube(leftArmPts, [0.042 * S, 0.036 * S, 0.032 * S], 10, 10, { capEnds: true });
  const leftArm = markNamedPart(makeMesh('gnome_arm_l', leftArmGeo, matTunic));
  animGroup.add(leftArm);
  leftArmGeo.dispose();

  const mittenGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.92, scaleY: 0.85, scaleZ: 1.15, seed: 13 });
  const mittenL = markNamedPart(makeMesh('gnome_mitten_l', mittenGeo, matSkin));
  mittenL.position.set(L.shoulderX + 0.024 * S, L.beltY + 0.008 * S, 0.114 * S);
  animGroup.add(mittenL);

  if (hasLantern) {
    const rightArmPts = [
      [-L.shoulderX, L.shoulderY, 0.006 * S],
      [-L.shoulderX - 0.064 * S, L.shoulderY - 0.036 * S, 0.064 * S],
      [L.lanternX + 0.018 * S, L.lanternY + 0.088 * S, L.lanternZ - 0.022 * S]
    ];
    const rightArmGeo = makeTaperedTube(rightArmPts, [0.042 * S, 0.036 * S, 0.032 * S], 10, 10, { capEnds: true });
    const rightArm = markNamedPart(makeMesh('gnome_arm_r', rightArmGeo, matTunic));
    animGroup.add(rightArm);
    rightArmGeo.dispose();

    const mittenR = markNamedPart(makeMesh('gnome_mitten_r', mittenGeo, matSkin));
    mittenR.position.set(L.lanternX + 0.014 * S, L.lanternY + 0.090 * S, L.lanternZ - 0.006 * S);
    animGroup.add(mittenR);

    // Brass Lantern Handle Ring & Hook
    const hookRing = makeMesh('lantern_ring', new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 14), matBrass);
    hookRing.position.set(L.lanternX, L.lanternY + 0.072 * S, L.lanternZ);
    animGroup.add(hookRing);

    const lanternCapGeo = makeLatheProfile([
      [0, 0],
      [0.058 * S, 0],
      [0.052 * S, 0.018 * S],
      [0.024 * S, 0.046 * S],
      [0.012 * S, 0.054 * S],
      [0, 0.054 * S]
    ], 12);
    const lanternCap = markNamedPart(makeMesh('lantern_cap', lanternCapGeo, matBrass));
    lanternCap.position.set(L.lanternX, L.lanternY + 0.016 * S, L.lanternZ);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternBaseGeo = makeLatheProfile([
      [0, 0],
      [0.048 * S, 0],
      [0.056 * S, 0.014 * S],
      [0.052 * S, 0.026 * S],
      [0, 0.026 * S]
    ], 12);
    const lanternBase = markNamedPart(makeMesh('lantern_base', lanternBaseGeo, matBrass));
    lanternBase.position.set(L.lanternX, L.lanternY - 0.096 * S, L.lanternZ);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    // 4 Corner Brass Struts bridging cap & base
    for (let si = 0; si < 4; si++) {
      const sa = (si / 4) * Math.PI * 2 + Math.PI * 0.25;
      const rPost = 0.044 * S;
      const px = L.lanternX + Math.cos(sa) * rPost;
      const pz = L.lanternZ + Math.sin(sa) * rPost;
      makeStrutBetween(
        `lantern_strut_${si + 1}`,
        [px, L.lanternY - 0.076 * S, pz],
        [px, L.lanternY + 0.022 * S, pz],
        0.0055 * S, matBrass, { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const lanternGlass = makeMesh('lantern_glass', new THREE.CylinderGeometry(0.038 * S, 0.036 * S, 0.094 * S, 12), matGlass, false);
    lanternGlass.position.set(L.lanternX, L.lanternY - 0.026 * S, L.lanternZ);
    animGroup.add(lanternGlass);

    const flameGeo = makeLatheProfile([
      [0, 0],
      [0.014 * S, 0.008 * S],
      [0.018 * S, 0.024 * S],
      [0.011 * S, 0.044 * S],
      [0, 0.058 * S]
    ], 10);
    const lanternCore = markNamedPart(makeMesh('lantern_core', flameGeo, matLanternCore, false));
    lanternCore.position.set(L.lanternX, L.lanternY - 0.062 * S, L.lanternZ);
    animGroup.add(lanternCore);
    flameGeo.dispose();
  } else {
    // Relaxed right arm holding miniature garden trowel
    const rightArmPts = [
      [-L.shoulderX, L.shoulderY, 0.006 * S],
      [-L.shoulderX - 0.058 * S, L.shoulderY - 0.064 * S, 0.032 * S],
      [-L.shoulderX - 0.034 * S, L.beltY + 0.008 * S, 0.096 * S]
    ];
    const rightArmGeo = makeTaperedTube(rightArmPts, [0.042 * S, 0.036 * S, 0.032 * S], 10, 10, { capEnds: true });
    const rightArm = markNamedPart(makeMesh('gnome_arm_r', rightArmGeo, matTunic));
    animGroup.add(rightArm);
    rightArmGeo.dispose();

    const mittenR = markNamedPart(makeMesh('gnome_mitten_r', mittenGeo, matSkin));
    mittenR.position.set(-L.shoulderX - 0.030 * S, L.beltY + 0.004 * S, 0.114 * S);
    animGroup.add(mittenR);

    const handleGeo = makeRoundedBox(0.020 * S, 0.096 * S, 0.020 * S, 0.008 * S, 2, 2.4);
    const trowelHandle = markNamedPart(makeMesh('trowel_handle', handleGeo, matLeather));
    trowelHandle.position.set(-L.shoulderX - 0.032 * S, L.beltY + 0.008 * S, 0.126 * S);
    trowelHandle.rotation.z = 0.25;
    animGroup.add(trowelHandle);
    handleGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.088 * S, 0.012 * S, 0.005 * S, 2, 2.5, 0.62));
    const trowelBlade = markNamedPart(makeMesh('trowel_blade', bladeGeo, matIron));
    trowelBlade.position.set(-L.shoulderX - 0.052 * S, L.beltY + 0.086 * S, 0.126 * S);
    trowelBlade.rotation.z = 0.25;
    animGroup.add(trowelBlade);
    bladeGeo.dispose();
  }
  mittenGeo.dispose();

  // 7. Optional Storybook Garden Toadstools & Turf Clumps
  if (hasToadstools) {
    const toadConfigs = [
      { id: '1', x: 0.168 * S, z: 0.082 * S, h: 0.088 * S, rCap: 0.046 * S, tiltX: 0.08, tiltZ: -0.12 },
      { id: '2', x: -0.145 * S, z: -0.105 * S, h: 0.062 * S, rCap: 0.034 * S, tiltX: -0.06, tiltZ: 0.10 }
    ];
    const spotGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    for (const tc of toadConfigs) {
      const tGrp = new THREE.Group();
      tGrp.name = `toadstool_${tc.id}`;
      tGrp.position.set(tc.x, L.plinthTopY - 0.010 * S, tc.z);
      tGrp.rotation.set(tc.tiltX, rand() * Math.PI, tc.tiltZ);

      const stemGeo = makeLatheProfile([
        [0, 0],
        [tc.rCap * 0.36, 0],
        [tc.rCap * 0.28, tc.h * 0.55],
        [tc.rCap * 0.24, tc.h],
        [0, tc.h]
      ], 10);
      const stem = makeMesh(`toadstool_stem_${tc.id}`, stemGeo, matBeard);
      tGrp.add(stem);
      stemGeo.dispose();

      const capGeo = makeLatheProfile([
        [0, 0],
        [tc.rCap * 0.96, 0],
        [tc.rCap, tc.rCap * 0.24],
        [tc.rCap * 0.78, tc.rCap * 0.62],
        [tc.rCap * 0.36, tc.rCap * 0.86],
        [0, tc.rCap * 0.92]
      ], 14);
      const cap = markNamedPart(makeMesh(`toadstool_cap_${tc.id}`, capGeo, matToadCap));
      cap.position.set(0, tc.h - 0.008 * S, 0);
      tGrp.add(cap);
      capGeo.dispose();

      for (let si = 0; si < 4; si++) {
        const sa = (si / 4) * Math.PI * 2 + 0.3;
        const spot = makeMesh(`toadstool_spot_${tc.id}_${si + 1}`, spotGeo, matDaisy);
        spot.position.set(
          Math.cos(sa) * tc.rCap * 0.66,
          tc.h + tc.rCap * 0.42,
          Math.sin(sa) * tc.rCap * 0.66
        );
        tGrp.add(spot);
      }
      animGroup.add(tGrp);
    }
    spotGeo.dispose();

    for (const [ti, tx, tz] of [[1, 0.145 * S, -0.092 * S], [2, -0.158 * S, 0.068 * S]]) {
      const tuft = makeGroundFoliageClump(`plinth_grass_tuft_${ti}`, matGrass, {
        blades: 5, width: 0.018 * S, height: 0.056 * S, tiltDeg: 24, shadow: true
      });
      tuft.position.set(tx, L.plinthTopY - 0.006 * S, tz);
      animGroup.add(tuft);
    }
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('lantern_fx', animGroup, [L.lanternX, L.lanternY - 0.026 * S, L.lanternZ], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('plinth_prop_slot', animGroup, [0.165 * S, L.plinthTopY, 0.082 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_gnome_figurine',
    type: 'capsule',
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