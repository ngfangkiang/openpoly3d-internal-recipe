// Asset: siege_training_dummy | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center
// Weighted cross-timber siege quintain dummy with recoil hinge, counterweight arm, buckler target & kettle-helm.

export const meta = {
  id: 'siege_training_dummy',
  name: 'Siege Training Dummy',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'combat_target', 'kinetic_recoil', 'customizable_colorway'],
  sceneTags: ['dungeon', 'medieval', 'siege', 'training', 'dummy', 'combat', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front chest target mount for shields, crests, or strike impact VFX',
    slot_2: 'Right crossbar weapon mount for practice blades or melee props',
    top_stack: 'Crown of dummy head for swappable helmets, hats, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'iron_garrison',
      options: ['iron_garrison', 'royal_tourney', 'ashen_siege']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dummyHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.55,
      max: 2.15,
      step: 0.05
    },
    hasArmorAndShield: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hitRecoil: {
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
      label: 'Iron Garrison Dummy',
      values: { colorway: 'iron_garrison', accentColor: '', dummyHeight: 1.85, hasArmorAndShield: true, hitRecoil: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Recruit Straw Post',
      values: { colorway: 'ashen_siege', accentColor: '', dummyHeight: 1.55, hasArmorAndShield: false, hitRecoil: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Tourney Quintain',
      values: { colorway: 'royal_tourney', accentColor: '', dummyHeight: 2.15, hasArmorAndShield: true, hitRecoil: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Target',
      values: { colorway: 'ashen_siege', accentColor: '#FF9E2C', dummyHeight: 1.90, hasArmorAndShield: true, hitRecoil: 0.2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Recoiling Burlap Dummy',
      values: { colorway: 'royal_tourney', accentColor: '#00E5FF', dummyHeight: 2.00, hasArmorAndShield: false, hitRecoil: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'medieval_weapon_rack',
    'archery_straw_target',
    'ironbound_siege_crate',
    'wall_mounted_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeLatheProfile,
    makeCurvedPatch, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['iron_garrison', 'royal_tourney', 'ashen_siege'], 'iron_garrison');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dummyHeight = clamp(options.dummyHeight, 1.55, 2.15, 1.85);
  const hasArmorAndShield = options.hasArmorAndShield !== undefined ? Boolean(options.hasArmorAndShield) : true;
  const hitRecoil = clamp(options.hitRecoil, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, dummyHeight, hasArmorAndShield, hitRecoil, nightMode, scale: scaleVal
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
    iron_garrison: {
      wood: '#8A5C36', woodDark: '#5E3C20', burlap: '#CBB187', rope: '#A68858',
      leather: '#5A3A22', iron: '#3E4652', steel: '#8B97A6', brass: '#D4A24C',
      paint: '#B8343E', accent: '#FF9E2C'
    },
    royal_tourney: {
      wood: '#9C6B3F', woodDark: '#6B4524', burlap: '#D8C29C', rope: '#B59662',
      leather: '#6A3F23', iron: '#363E4A', steel: '#A8B5C4', brass: '#E3B448',
      paint: '#2F6FD6', accent: '#00E5FF'
    },
    ashen_siege: {
      wood: '#694932', woodDark: '#473020', burlap: '#B49E7A', rope: '#8E7550',
      leather: '#4A3122', iron: '#2F353F', steel: '#727D8B', brass: '#C48D3C',
      paint: '#8F2D36', accent: '#FF6B2B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.iron_garrison;
  const glowHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const totalH = dummyHeight * S;
  const hRatio = dummyHeight / 1.85;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
  const beamLen = 0.92 * S;
  const beamW = 0.14 * S;
  const beamH = 0.105 * S;
  const cleatH = 0.028 * S;
  const hubH = 0.18 * S;
  const hingeY = cleatH + beamH + hubH * 0.78;
  const postLen = totalH - hingeY - 0.14 * S;
  const rPost = 0.056 * S;
  const torsoBotY = postLen * 0.24;
  const torsoH = 0.62 * S * hRatio;
  const torsoMidY = torsoBotY + torsoH * 0.52;
  const torsoTopY = torsoBotY + torsoH;
  const rTorso = 0.225 * S;
  const armY = torsoBotY + torsoH * 0.76;
  const armHalfSpan = 0.56 * S;
  const rArm = 0.042 * S;
  const headCenterY = torsoTopY + 0.175 * S;
  const rHead = 0.155 * S;
  const rShield = 0.255 * S;
  const rBag = 0.115 * S;
  const rRivet = 0.013 * S;

  const L = strictLayout({
    S, totalH, hRatio, smoothVal, beamLen, beamW, beamH, cleatH, hubH, hingeY,
    postLen, rPost, torsoBotY, torsoH, torsoMidY, torsoTopY, rTorso,
    armY, armHalfSpan, rArm, headCenterY, rHead, rShield, rBag, rRivet
  });

  const matWood = makeMat('mat_dummy_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_dummy_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matBurlap = makeMat('mat_dummy_burlap', 'cloth_accent', {
    color: pal.burlap, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket'
  });
  const matRope = makeMat('mat_dummy_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_dummy_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.66, metalness: 0.04, microKind: 'leather'
  });
  const matIron = makeMat('mat_dummy_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88
  });
  const matSteel = makeMat('mat_dummy_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_dummy_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matPaint = makeMat('mat_dummy_paint', 'secondary_trim', {
    color: pal.paint, roughness: 0.56, metalness: 0.06
  });
  const matGlass = makeMat('mat_dummy_glass', 'glass_clear', {
    color: '#D8ECFA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matEmissive = makeMat('mat_dummy_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.iron_garrison;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_dummy_wood) matByName.mat_dummy_wood.color.set(p.wood);
    if (matByName.mat_dummy_wood_dark) matByName.mat_dummy_wood_dark.color.set(p.woodDark);
    if (matByName.mat_dummy_burlap) matByName.mat_dummy_burlap.color.set(p.burlap);
    if (matByName.mat_dummy_rope) matByName.mat_dummy_rope.color.set(p.rope);
    if (matByName.mat_dummy_leather) matByName.mat_dummy_leather.color.set(p.leather);
    if (matByName.mat_dummy_iron) matByName.mat_dummy_iron.color.set(p.iron);
    if (matByName.mat_dummy_steel) matByName.mat_dummy_steel.color.set(p.steel);
    if (matByName.mat_dummy_brass) matByName.mat_dummy_brass.color.set(p.brass);
    if (matByName.mat_dummy_paint) matByName.mat_dummy_paint.color.set(p.paint);
    if (matByName.mat_dummy_glow) {
      matByName.mat_dummy_glow.color.set(gHex);
      setDayEmissive(matByName.mat_dummy_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_dummy_glow, gHex, 1.45);
    }
  });

  const baseGroup = markNamedPart(K.makeGroup('dummy_base_plinth'));
  animGroup.add(baseGroup);

  const beamXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamLen, L.beamH, L.beamW, 0.018 * S, {
    segments: 2, smoothness: L.smoothVal, taper: 0.94
  }));
  const beamX = markNamedPart(makeMesh('base_beam_x', beamXGeo, matWood));
  beamX.position.set(0, L.cleatH + L.beamH * 0.5, 0);
  baseGroup.add(beamX);
  beamXGeo.dispose();

  const beamZGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW * 0.92, L.beamH - 0.008 * S, L.beamLen, 0.018 * S, {
    segments: 2, smoothness: L.smoothVal, taper: 0.94
  }));
  const beamZ = markNamedPart(makeMesh('base_beam_z', beamZGeo, matWoodDark));
  beamZ.position.set(0, L.cleatH + (L.beamH - 0.008 * S) * 0.5, 0);
  baseGroup.add(beamZ);
  beamZGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW + 0.024 * S, L.cleatH + 0.024 * S, 0.12 * S, 0.010 * S, 2, L.smoothVal));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const cleatDirs = [
    ['l', L.beamLen * 0.5 - 0.06 * S, 0, Math.PI * 0.5],
    ['r', -(L.beamLen * 0.5 - 0.06 * S), 0, Math.PI * 0.5],
    ['f', 0, L.beamLen * 0.5 - 0.06 * S, 0],
    ['b', 0, -(L.beamLen * 0.5 - 0.06 * S), 0]
  ];
  for (const [tag, cx, cz, ry] of cleatDirs) {
    const cleat = makeMesh(`base_cleat_${tag}`, cleatGeo, matIron);
    cleat.position.set(cx, (L.cleatH + 0.024 * S) * 0.5, cz);
    cleat.rotation.y = ry;
    baseGroup.add(cleat);

    const bolt = makeMesh(`base_bolt_${tag}`, rivetGeo, matBrass);
    bolt.position.set(cx * 0.88, L.cleatH + L.beamH + 0.004 * S, cz * 0.88);
    baseGroup.add(bolt);
  }
  cleatGeo.dispose();

  const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.145 * S, 0],
    [0.145 * S, 0.035 * S],
    [0.115 * S, 0.065 * S],
    [0.105 * S, L.hubH * 0.82],
    [0.122 * S, L.hubH * 0.92],
    [0.095 * S, L.hubH],
    [0, L.hubH]
  ], 14, null, 38));
  const hubMesh = markNamedPart(makeMesh('base_iron_socket', hubGeo, matIron));
  hubMesh.position.set(0, L.cleatH + L.beamH - 0.012 * S, 0);
  baseGroup.add(hubMesh);
  hubGeo.dispose();

  const strutTargets = [
    ['l', L.beamLen * 0.38, 0],
    ['r', -L.beamLen * 0.38, 0],
    ['f', 0, L.beamLen * 0.38],
    ['b', 0, -L.beamLen * 0.38]
  ];
  for (const [tag, sx, sz] of strutTargets) {
    makeStrutBetween(
      `base_brace_${tag}`,
      [sx, L.cleatH + L.beamH * 0.65, sz],
      [sx * 0.24, L.cleatH + L.beamH + L.hubH * 0.72, sz * 0.24],
      [0.026 * S, 0.022 * S],
      matWoodDark,
      { embed: 0.016 * S, radialSeg: 8, parent: baseGroup }
    );
  }

  const ballastGeo = makeSmoothBlob(0.11 * S, {
    wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.6, scaleX: 1.25, scaleY: 0.68, scaleZ: 0.92, seed: 19
  });
  const ballastMesh = makeMesh('base_rear_ballast', ballastGeo, matLeather);
  ballastMesh.position.set(0, L.cleatH + L.beamH + 0.055 * S, -L.beamLen * 0.32);
  ballastMesh.rotation.y = 0.14;
  baseGroup.add(ballastMesh);
  ballastGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, 0], {
    role: 'recoil_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-38, 16] },
    defaultOpenRatio: hitRecoil
  }));
  const recoilOffset = makeOffsetGroup(leverPivot, 'recoil_offset', { rot: [-hitRecoil * 0.46, 0, 0] });

  const coilGeo = new THREE.TorusGeometry(0.088 * S, 0.014 * S, 8, 16);
  for (let i = 0; i < 3; i++) {
    const coil = makeMesh(`recoil_spring_coil_${i + 1}`, coilGeo, matSteel);
    coil.rotation.x = Math.PI * 0.5;
    coil.position.set(0, 0.018 * S + i * 0.032 * S, 0);
    recoilOffset.add(coil);
  }
  coilGeo.dispose();

  const postGeo = makeLatheProfile([
    [0, -0.02 * S],
    [L.rPost * 1.12, -0.02 * S],
    [L.rPost * 1.06, L.postLen * 0.25],
    [L.rPost, L.postLen * 0.72],
    [L.rPost * 0.86, L.postLen],
    [0, L.postLen]
  ], 12, null, 45);
  const postMesh = markNamedPart(makeMesh('dummy_center_post', postGeo, matWood));
  recoilOffset.add(postMesh);
  postGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPost * 1.32, 0],
    [L.rPost * 1.32, 0.048 * S],
    [L.rPost * 1.18, 0.056 * S],
    [0, 0.056 * S]
  ], 12, null, 38));
  const lowerCollar = makeMesh('post_lower_collar', collarGeo, matIron);
  lowerCollar.position.set(0, L.torsoBotY - 0.035 * S, 0);
  recoilOffset.add(lowerCollar);
  collarGeo.dispose();

  const torsoProfile = [
    [0, 0],
    [L.rTorso * 0.48, 0.015 * S],
    [L.rTorso * 0.78, L.torsoH * 0.14],
    [L.rTorso * 0.88, L.torsoH * 0.34],
    [L.rTorso * 1.02, L.torsoH * 0.68],
    [L.rTorso * 0.96, L.torsoH * 0.86],
    [L.rTorso * 0.62, L.torsoH * 0.96],
    [L.rPost * 1.18, L.torsoH],
    [0, L.torsoH]
  ];
  const torsoGeo = makeLatheProfile(torsoProfile, 18, [1.06, 1.0, 0.86], 48);
  const torsoMesh = markNamedPart(makeMesh('dummy_burlap_torso', torsoGeo, matBurlap));
  torsoMesh.position.set(0, L.torsoBotY, 0);
  recoilOffset.add(torsoMesh);
  torsoGeo.dispose();

  const ropeWrapGeo = wrapRibbonOnSurface(
    (y, t) => L.rTorso * (0.86 + 0.12 * Math.sin(t * Math.PI)) * 1.01,
    L.torsoBotY + L.torsoH * 0.18,
    L.torsoBotY + L.torsoH * 0.44,
    { turns: 2.5, samples: 40, thickness: 0.014 * S, width: 0.026 * S, embed: 0.004 * S, profile: 'round' }
  );
  const ropeWrap = markNamedPart(makeMesh('torso_rope_binding', ropeWrapGeo, matRope));
  recoilOffset.add(ropeWrap);
  ropeWrapGeo.dispose();

  const strawTuftGeo = makeSmoothBlob(0.055 * S, {
    wSeg: 8, hSeg: 6, amp: 0.18, freq: 4.0, scaleX: 1.4, scaleY: 0.55, scaleZ: 1.1, seed: 31
  });
  for (const [ti, tx, tz, rotY] of [[1, -0.10, 0.08, 0.4], [2, 0.11, 0.06, -0.5], [3, -0.02, -0.11, 1.2]]) {
    const tuft = makeMesh(`torso_straw_tuft_${ti}`, strawTuftGeo, matRope);
    tuft.position.set(tx * S, L.torsoBotY + 0.02 * S, tz * S);
    tuft.rotation.set(0.18, rotY, 0.12 * (ti - 2));
    recoilOffset.add(tuft);
  }
  strawTuftGeo.dispose();

  const crossBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armHalfSpan * 2, L.rArm * 1.95, L.rArm * 1.95, 0.014 * S, {
    segments: 2, smoothness: L.smoothVal
  }));
  const crossBar = markNamedPart(makeMesh('dummy_crossbar', crossBarGeo, matWood));
  crossBar.position.set(0, L.armY, 0);
  recoilOffset.add(crossBar);
  crossBarGeo.dispose();

  const armCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.rArm * 2.35, L.rArm * 2.35, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`crossbar_cap_${sx > 0 ? 'l' : 'r'}`, armCapGeo, matIron);
    cap.position.set(sx * (L.armHalfSpan - 0.018 * S), L.armY, 0);
    recoilOffset.add(cap);
  }
  armCapGeo.dispose();

  const headGeo = makeLatheProfile([
    [0, -L.rHead * 0.85],
    [L.rHead * 0.55, -L.rHead * 0.78],
    [L.rHead * 0.96, -L.rHead * 0.25],
    [L.rHead * 1.0, L.rHead * 0.22],
    [L.rHead * 0.78, L.rHead * 0.78],
    [L.rHead * 0.35, L.rHead * 1.02],
    [0, L.rHead * 1.06]
  ], 16, [0.96, 1.04, 0.94], 48);
  const headMesh = markNamedPart(makeMesh('dummy_sack_head', headGeo, matBurlap));
  headMesh.position.set(0, L.headCenterY, 0);
  recoilOffset.add(headMesh);
  headGeo.dispose();

  const neckRope = makeMesh('head_neck_rope', new THREE.TorusGeometry(L.rHead * 0.56, 0.018 * S, 8, 16), matRope);
  neckRope.rotation.x = Math.PI * 0.5;
  neckRope.position.set(0, L.torsoTopY + 0.032 * S, 0);
  recoilOffset.add(neckRope);

  const matFaceDecal = makeCanvasDecal('mat_dummy_face_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B2818';
    ctx2d.lineWidth = 10;
    ctx2d.lineCap = 'round';
    for (const ex of [w * 0.30, w * 0.70]) {
      ctx2d.beginPath();
      ctx2d.moveTo(ex - 20, h * 0.36 - 20);
      ctx2d.lineTo(ex + 20, h * 0.36 + 20);
      ctx2d.moveTo(ex + 20, h * 0.36 - 20);
      ctx2d.lineTo(ex - 20, h * 0.36 + 20);
      ctx2d.stroke();
    }
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.28, h * 0.72);
    ctx2d.quadraticCurveTo(w * 0.50, h * 0.78, w * 0.72, h * 0.70);
    ctx2d.stroke();
    for (let sx = 0.34; sx <= 0.66; sx += 0.08) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * sx, h * 0.66);
      ctx2d.lineTo(w * sx, h * 0.78);
      ctx2d.stroke();
    }
  }, { width: 256, height: 256, roughness: 0.84, metalness: 0.02, clipCircle: true });
  mountSurfaceDecal('dummy_face_stitches', headMesh, matFaceDecal, [L.rHead * 1.15, L.rHead * 1.15], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: recoilOffset
  });

  const swingPivot = markNamedPart(mountPivotAtLocal('swing_arm_pivot', recoilOffset, [-L.armHalfSpan + 0.04 * S, L.armY - L.rArm * 0.9, 0], {
    role: 'counterweight_pendulum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-65, 65], z: [-45, 45] }
  }));
  const swingOffset = makeOffsetGroup(swingPivot, 'swing_arm_offset', { rot: [hitRecoil * 0.58, 0, -hitRecoil * 0.24] });

  const chainDrop = 0.34 * S;
  makeStrutBetween('counterweight_chain', [0, 0.01 * S, 0], [0, -chainDrop, 0], 0.014 * S, matIron, {
    embed: 0.014 * S, radialSeg: 8, parent: swingOffset
  });
  const bagGeo = makeSmoothBlob(L.rBag, {
    wSeg: 12, hSeg: 10, amp: 0.09, freq: 2.8, scaleX: 0.95, scaleY: 1.28, scaleZ: 0.95, seed: 47
  });
  const bagMesh = markNamedPart(makeMesh('counterweight_sandbag', bagGeo, matLeather));
  bagMesh.position.set(0, -chainDrop - L.rBag * 0.95, 0);
  swingOffset.add(bagMesh);
  bagGeo.dispose();

  const bagBand = makeMesh('counterweight_iron_band', new THREE.TorusGeometry(L.rBag * 0.82, 0.013 * S, 8, 14), matIron);
  bagBand.rotation.x = Math.PI * 0.5;
  bagBand.position.set(0, -chainDrop - L.rBag * 0.55, 0);
  swingOffset.add(bagBand);

  const matTargetDecal = makeCanvasDecal('mat_dummy_target_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.47;
    const rings = [
      [rMax, '#D8C5A0'],
      [rMax * 0.76, pal.paint],
      [rMax * 0.52, '#F2E6CE'],
      [rMax * 0.28, pal.paint],
      [rMax * 0.11, '#E3B448']
    ];
    for (const [rad, col] of rings) {
      ctx2d.fillStyle = col;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#3B2818';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.96, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.62, metalness: 0.05, clipCircle: true });

  if (hasArmorAndShield) {
    const cuirassGeo = bakeConvexEdgeHighlight(makeCurvedPatch(L.rTorso * 1.72, L.torsoH * 0.56, 0.026 * S, 1.35, 0.45, {
      segX: 12, segY: 8, oval: 0.25
    }));
    const cuirass = markNamedPart(makeMesh('dummy_steel_cuirass', cuirassGeo, matSteel));
    cuirass.position.set(0, L.torsoMidY + 0.04 * S, L.rTorso * 0.88);
    recoilOffset.add(cuirass);
    cuirassGeo.dispose();

    const backPlateGeo = bakeConvexEdgeHighlight(makeCurvedPatch(L.rTorso * 1.56, L.torsoH * 0.48, 0.022 * S, 1.25, 0.35, {
      segX: 10, segY: 6, oval: 0.22
    }));
    const backPlate = makeMesh('dummy_back_plate', backPlateGeo, matIron);
    backPlate.position.set(0, L.torsoMidY + 0.03 * S, -L.rTorso * 0.84);
    backPlate.rotation.y = Math.PI;
    recoilOffset.add(backPlate);
    backPlateGeo.dispose();

    const pauldronGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.24 * S, 0.22 * S, 0.024 * S, 1.85, 1.45, {
      segX: 10, segY: 8, oval: 0.35
    }));
    const pauldronL = markNamedPart(makeMesh('dummy_pauldron_l', pauldronGeo, matSteel));
    pauldronL.position.set(L.rTorso * 1.12, L.armY + 0.035 * S, 0);
    pauldronL.rotation.set(0, Math.PI * 0.5, -0.32);
    recoilOffset.add(pauldronL);
    pauldronGeo.dispose();

    const chestGem = makeMesh('dummy_strike_rune', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0))), matEmissive, false);
    chestGem.position.set(0, L.torsoMidY + 0.05 * S, L.rTorso * 0.96);
    recoilOffset.add(chestGem);

    const shieldGroup = markNamedPart(K.makeGroup('dummy_buckler_shield'));
    shieldGroup.position.set(L.armHalfSpan - 0.08 * S, L.armY - 0.02 * S, L.rArm * 1.65);
    shieldGroup.rotation.y = 0.16;
    recoilOffset.add(shieldGroup);

    const shieldBodyGeo = makeLatheProfile([
      [0, -0.018 * S],
      [L.rShield * 0.94, -0.014 * S],
      [L.rShield, 0.0],
      [L.rShield * 0.94, 0.022 * S],
      [L.rShield * 0.45, 0.038 * S],
      [0, 0.044 * S]
    ], 20, null, 40);
    const shieldBody = makeMesh('shield_wood_face', shieldBodyGeo, matWoodDark);
    shieldBody.rotation.x = Math.PI * 0.5;
    shieldGroup.add(shieldBody);
    shieldBodyGeo.dispose();

    const shieldRim = makeMesh('shield_iron_rim', new THREE.TorusGeometry(L.rShield * 0.96, 0.022 * S, 8, 22), matIron);
    shieldRim.position.set(0, 0, 0.008 * S);
    shieldGroup.add(shieldRim);

    const shieldBoss = makeMesh('shield_brass_boss', new THREE.SphereGeometry(0.048 * S, 10, 8), matBrass);
    shieldBoss.scale.set(1.0, 1.0, 0.65);
    shieldBoss.position.set(0, 0, 0.036 * S);
    shieldGroup.add(shieldBoss);

    for (let rIdx = 0; rIdx < 6; rIdx++) {
      const ang = (rIdx / 6) * Math.PI * 2;
      const stud = makeMesh(`shield_rivet_${rIdx + 1}`, rivetGeo, matBrass);
      stud.position.set(Math.cos(ang) * L.rShield * 0.95, Math.sin(ang) * L.rShield * 0.95, 0.024 * S);
      shieldGroup.add(stud);
    }

    mountSurfaceDecal('shield_target_decal', shieldBody, matTargetDecal, [L.rShield * 1.68, L.rShield * 1.68], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: shieldGroup
    });

    const helmGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.015 * S],
      [L.rHead * 1.06, 0.015 * S],
      [L.rHead * 1.48, -0.025 * S],
      [L.rHead * 1.48, 0.002 * S],
      [L.rHead * 1.12, 0.045 * S],
      [L.rHead * 1.02, 0.135 * S],
      [L.rHead * 0.62, 0.215 * S],
      [0.022 * S, 0.245 * S],
      [0, 0.245 * S]
    ], 18, null, 38));
    const helmMesh = markNamedPart(makeMesh('dummy_kettle_helm', helmGeo, matSteel));
    helmMesh.position.set(0, L.headCenterY + L.rHead * 0.24, 0);
    helmMesh.rotation.set(-0.08, 0.12, 0.06);
    recoilOffset.add(helmMesh);
    helmGeo.dispose();

    const lanternY = L.armY + 0.04 * S;
    const lanternZ = -L.rTorso * 1.18;
    makeStrutBetween('rear_lantern_arm', [0, lanternY + 0.05 * S, -L.rTorso * 0.65], [0, lanternY + 0.05 * S, lanternZ], 0.014 * S, matIron, {
      embed: 0.014 * S, radialSeg: 8, parent: recoilOffset
    });
    const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.072 * S, 0], [0.052 * S, 0.045 * S], [0, 0.055 * S]
    ], 8, null, 35));
    const lanternCap = makeMesh('rear_lantern_cap', lanternCapGeo, matIron);
    lanternCap.position.set(0, lanternY + 0.005 * S, lanternZ);
    recoilOffset.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternGlassGeo = makeRoundedBox(0.082 * S, 0.115 * S, 0.082 * S, 0.014 * S, 1, 2.6);
    const lanternGlass = makeMesh('rear_lantern_glass', lanternGlassGeo, matGlass, false);
    lanternGlass.position.set(0, lanternY - 0.052 * S, lanternZ);
    recoilOffset.add(lanternGlass);
    lanternGlassGeo.dispose();

    const lanternCore = makeMesh('rear_lantern_core', makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)), matEmissive, false);
    lanternCore.position.set(0, lanternY - 0.052 * S, lanternZ);
    recoilOffset.add(lanternCore);

    const lanternBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.022 * S, 0.095 * S, 0.008 * S, 1, 2.8));
    const lanternBase = makeMesh('rear_lantern_base', lanternBaseGeo, matIron);
    lanternBase.position.set(0, lanternY - 0.116 * S, lanternZ);
    recoilOffset.add(lanternBase);
    lanternBaseGeo.dispose();
  } else {
    mountSurfaceDecal('torso_bullseye_decal', torsoMesh, matTargetDecal, [L.rTorso * 1.42, L.rTorso * 1.42], {
      face: '+z',
      shape: 'circle',
      offsetUV: [0, 0.04 * S],
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: recoilOffset
    });

    const crownKnotGeo = makeSmoothBlob(0.068 * S, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.05, scaleY: 0.82, scaleZ: 1.05, seed: 63
    });
    const crownKnot = markNamedPart(makeMesh('head_straw_crown', crownKnotGeo, matRope));
    crownKnot.position.set(0, L.headCenterY + L.rHead * 1.02, 0);
    recoilOffset.add(crownKnot);
    crownKnotGeo.dispose();

    const rearTagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, 0.022 * S, 0.008 * S, 1, 2.8));
    const rearTag = makeMesh('rear_iron_tag', rearTagGeo, matIron);
    rearTag.position.set(0, L.torsoMidY + 0.05 * S, -L.rTorso * 0.88);
    recoilOffset.add(rearTag);
    rearTagGeo.dispose();

    const rearStud = makeMesh('rear_rune_stud', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0))), matEmissive, false);
    rearStud.position.set(0, L.torsoMidY + 0.05 * S, -L.rTorso * 0.94);
    recoilOffset.add(rearStud);
  }

  rivetGeo.dispose();

  addSocket('slot_1', recoilOffset, [0, L.torsoMidY + 0.04 * S, L.rTorso * 0.98], [0, 0, 0], {
    accepts: ['shield', 'vfx_impact', 'vfx_status']
  });
  addSocket('slot_2', recoilOffset, [-L.armHalfSpan, L.armY, 0], [0, 0, Math.PI * 0.5], {
    accepts: ['weapon_melee', 'prop_small']
  });
  addSocket('top_stack', recoilOffset, [0, L.headCenterY + L.rHead * (hasArmorAndShield ? 1.55 : 1.15), 0], [0, 0, 0], {
    accepts: ['hat', 'helmet', 'prop_small']
  });

  addAutoCollider(baseGroup, {
    name: 'col_dummy_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(recoilOffset, {
    name: 'col_dummy_torso',
    type: 'capsule',
    parentNode: recoilOffset,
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