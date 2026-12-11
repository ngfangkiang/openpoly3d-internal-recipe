// Asset: wing_chun_dummy | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Blueprint: Traditional Muk Yan Jong (Wing Chun Wooden Dummy) on mortise-and-tenon cross-slat stand
// Features: Recoil trunk_pivot, staggered 3-arm + bent-knee leg silhouette, removable leather striking pads, dojo crest decal & lantern

export const meta = {
  id: 'wing_chun_dummy',
  name: 'Wing Chun Wooden Dummy',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'martial_arts_training', 'impact_recoil', 'customizable_colorway'],
  sceneTags: ['wing_chun', 'muk_yan_jong', 'martial_arts', 'dojo', 'training', 'gym', 'fitness', 'wood', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.73 },
  socketDescriptions: {
    top_stack: 'Crown of the dummy trunk for training headgear, hats, or small props',
    slot_1: 'Rear upright towel and hand-wrap hanging peg'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ip_man_teak',
      options: ['ip_man_teak', 'ebony_dojo', 'bamboo_modern']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dummyHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.68,
      min: 1.52,
      max: 1.84,
      step: 0.04
    },
    hasStrikingPads: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    impactTilt: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.2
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ip Man Teak Dummy',
      values: { colorway: 'ip_man_teak', accentColor: '', dummyHeight: 1.68, hasStrikingPads: true, impactTilt: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bamboo Bare',
      values: { colorway: 'bamboo_modern', accentColor: '', dummyHeight: 1.52, hasStrikingPads: false, impactTilt: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Ebony Master',
      values: { colorway: 'ebony_dojo', accentColor: '', dummyHeight: 1.84, hasStrikingPads: true, impactTilt: 0.4, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Dojo Recoil',
      values: { colorway: 'ebony_dojo', accentColor: '#FF9E2C', dummyHeight: 1.72, hasStrikingPads: true, impactTilt: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Hardwood Classic',
      values: { colorway: 'ip_man_teak', accentColor: '#C93B4B', dummyHeight: 1.68, hasStrikingPads: false, impactTilt: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dojo_weapon_rack',
    'martial_arts_wall_bag',
    'wooden_training_bench',
    'bamboo_floor_mat'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ip_man_teak', 'ebony_dojo', 'bamboo_modern'], 'ip_man_teak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dummyHeight = clamp(options.dummyHeight, 1.52, 1.84, 1.68);
  const hasStrikingPads = options.hasStrikingPads !== undefined ? Boolean(options.hasStrikingPads) : true;
  const impactTilt = clamp(options.impactTilt, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, dummyHeight, hasStrikingPads, impactTilt, nightMode, scale: scaleVal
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
    ip_man_teak:   { trunk: '#9C6234', frame: '#6E4222', pad: '#8F2D2D', rubber: '#262A30', brass: '#D4A24C', iron: '#3A414A', glow: '#FF9E2C' },
    ebony_dojo:    { trunk: '#4C3629', frame: '#2E231D', pad: '#2B3540', rubber: '#1F2227', brass: '#E2B454', iron: '#2F3640', glow: '#FF9E2C' },
    bamboo_modern: { trunk: '#C89E63', frame: '#8E683B', pad: '#365848', rubber: '#2C3138', brass: '#B8C4D0', iron: '#434C57', glow: '#FFF2A6' }
  };
  const pal = PALETTES[colorway] || PALETTES.ip_man_teak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const dummyH = dummyHeight * S;
  const rubberH = 0.018 * S;
  const skidH = 0.072 * S;
  const skidW = 0.092 * S;
  const skidD = 0.88 * S;
  const frameHalfW = 0.43 * S;
  const trunkZ = -0.08 * S;
  const trunkBotY = 0.14 * S;
  const trunkH = dummyH - trunkBotY;
  const rTrunk = 0.106 * S;
  const postW = 0.078 * S;
  const postD = 0.084 * S;
  const postTopY = dummyH * 0.84;
  const slatHighY = dummyH * 0.72;
  const slatLowY = dummyH * 0.27;
  const armHighLY = dummyH * 0.785;
  const armHighRY = dummyH * 0.758;
  const armMidY = dummyH * 0.62;
  const armLen = 0.31 * S;
  const rArmBase = 0.031 * S;
  const rArmTip = 0.021 * S;
  const legMountY = dummyH * 0.37;
  const rRivet = 0.0085 * S;
  const rLantern = 0.044 * S;

  const L = strictLayout({
    S, dummyH, rubberH, skidH, skidW, skidD, frameHalfW, trunkZ,
    trunkBotY, trunkH, rTrunk, postW, postD, postTopY,
    slatHighY, slatLowY, armHighLY, armHighRY, armMidY,
    armLen, rArmBase, rArmTip, legMountY, rRivet, rLantern,
    hasStrikingPads
  });

  const smooth = roleProfile.smoothness || 2.4;
  const matTrunk = makeMat('mat_dummy_wood', 'wood_natural', {
    color: pal.trunk, roughness: 0.66, metalness: 0.03, weathering: 'subtle'
  });
  const matFrame = makeMat('mat_frame_wood', 'primary_surface', {
    color: pal.frame, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matPad = makeMat('mat_pad_leather', 'cloth_accent', {
    color: pal.pad, roughness: 0.78, metalness: 0.02, microKind: 'leather'
  });
  const matRubber = makeMat('mat_rubber_foot', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.0, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_iron_frame', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ip_man_teak;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_dummy_wood) matByName.mat_dummy_wood.color.set(p.trunk);
    if (matByName.mat_frame_wood) matByName.mat_frame_wood.color.set(p.frame);
    if (matByName.mat_pad_leather) matByName.mat_pad_leather.color.set(p.pad);
    if (matByName.mat_rubber_foot) matByName.mat_rubber_foot.color.set(p.rubber);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_iron_frame) matByName.mat_iron_frame.color.set(p.iron);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(g);
      setDayEmissive(matByName.mat_lantern_glow, g, 0.16);
      setNightEmissive(matByName.mat_lantern_glow, g, 1.45);
    }
  });

  // ---- 1. Floor Stand & Mortise Frame ----
  const rubberGeo = makeRoundedBox(L.skidW + 0.012 * S, L.rubberH, 0.14 * S, 0.005 * S, 1, 2.6);
  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.012 * S, 2, smooth);
  const postH = L.postTopY - (L.rubberH + L.skidH * 0.5);
  const postGeo = makeRoundedBox(L.postW, postH, L.postD, 0.011 * S, 2, smooth);
  const finialGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.046 * S, 0.018 * S],
    [0.032 * S, 0.028 * S], [0.038 * S, 0.056 * S],
    [0.022 * S, 0.082 * S], [0, 0.092 * S]
  ], 12);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.018 * S, 0.052 * S, L.postD + 0.018 * S, 0.006 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sx = sgn * L.frameHalfW;

    for (const [fzTag, fz] of [['f', L.skidD * 0.36], ['b', -L.skidD * 0.36]]) {
      const pad = makeMesh(`stand_rubber_${tag}_${fzTag}`, rubberGeo, matRubber);
      pad.position.set(sx, L.rubberH * 0.5, fz);
      animGroup.add(pad);
    }

    const skid = markNamedPart(makeMesh(`stand_skid_${tag}`, skidGeo, matFrame));
    skid.position.set(sx, L.rubberH + L.skidH * 0.5 - 0.003 * S, 0.02 * S);
    animGroup.add(skid);

    const post = markNamedPart(makeMesh(`stand_post_${tag}`, postGeo, matFrame));
    post.position.set(sx, L.rubberH + L.skidH * 0.5 + postH * 0.5 - 0.012 * S, L.trunkZ);
    animGroup.add(post);

    const finial = makeMesh(`stand_finial_${tag}`, finialGeo, matBrass);
    finial.position.set(sx, L.postTopY - 0.014 * S, L.trunkZ);
    animGroup.add(finial);

    const baseCollar = makeMesh(`stand_post_collar_${tag}`, bracketGeo, matIron);
    baseCollar.position.set(sx, L.rubberH + L.skidH + 0.022 * S, L.trunkZ);
    animGroup.add(baseCollar);

    for (const rSgn of [-1, 1]) {
      const rv = makeMesh(`stand_rivet_${tag}_${rSgn > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx + sgn * (L.postW * 0.5 + 0.009 * S), L.rubberH + L.skidH + 0.022 * S, L.trunkZ + rSgn * 0.022 * S);
      animGroup.add(rv);
    }

    // Angled front & rear knee braces
    makeStrutBetween(
      `stand_brace_front_${tag}`,
      [sx, L.rubberH + L.skidH * 0.65, L.skidD * 0.32],
      [sx, L.rubberH + L.skidH + 0.28 * S, L.trunkZ + L.postD * 0.35],
      [0.022 * S, 0.024 * S], matFrame, { parent: animGroup, embed: 0.018 * S }
    );
    makeStrutBetween(
      `stand_brace_rear_${tag}`,
      [sx, L.rubberH + L.skidH * 0.65, -L.skidD * 0.34],
      [sx, L.rubberH + L.skidH + 0.25 * S, L.trunkZ - L.postD * 0.35],
      [0.022 * S, 0.024 * S], matFrame, { parent: animGroup, embed: 0.018 * S }
    );
  }
  rubberGeo.dispose(); skidGeo.dispose(); postGeo.dispose(); finialGeo.dispose(); bracketGeo.dispose();

  // Base front & rear cross-bars (stepped in Y to avoid coplanar overlap with skids)
  const crossW = L.frameHalfW * 2 - L.skidW * 0.5;
  const crossGeo = makeRoundedBox(crossW, L.skidH - 0.016 * S, 0.072 * S, 0.009 * S, 2, smooth);
  for (const [cTag, cz] of [['front', L.skidD * 0.36], ['rear', -L.skidD * 0.34]]) {
    const bar = markNamedPart(makeMesh(`stand_crossbar_${cTag}`, crossGeo, matFrame));
    bar.position.set(0, L.rubberH + L.skidH * 0.5, cz);
    animGroup.add(bar);
  }
  crossGeo.dispose();

  // Rear tie rail + asymmetric towel hanging peg (Back-3/4 detail)
  const rearRail = makeMesh('stand_rear_rail', makeRoundedBox(L.frameHalfW * 2 - 0.04 * S, 0.036 * S, 0.028 * S, 0.007 * S, 1, 2.5), matFrame);
  rearRail.position.set(0, L.slatHighY + 0.12 * S, L.trunkZ - L.postD * 0.5 - 0.012 * S);
  animGroup.add(rearRail);

  const towelPegGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.011 * S, 0.08 * S], [0.017 * S, 0.095 * S], [0, 0.105 * S]], 8);
  const towelPeg = markNamedPart(makeMesh('stand_towel_peg', towelPegGeo, matBrass));
  towelPeg.rotation.x = -Math.PI * 0.5;
  towelPeg.position.set(-L.frameHalfW * 0.62, L.slatHighY + 0.12 * S, L.trunkZ - L.postD * 0.5 - 0.02 * S);
  animGroup.add(towelPeg);
  towelPegGeo.dispose();

  // Twin horizontal cross-slats + outer locking wedges
  const slatW = L.frameHalfW * 2 + 0.24 * S;
  const slatGeo = makeRoundedBox(slatW, 0.056 * S, 0.034 * S, 0.007 * S, 2, smooth);
  const wedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.115 * S, 0.028 * S, 0.005 * S, 1, 2.8, 0.72));

  for (const [sTag, sy] of [['upper', L.slatHighY], ['lower', L.slatLowY]]) {
    const slat = markNamedPart(makeMesh(`stand_slat_${sTag}`, slatGeo, matTrunk));
    slat.position.set(0, sy, L.trunkZ);
    animGroup.add(slat);

    for (const sgn of [-1, 1]) {
      const wTag = sgn > 0 ? 'l' : 'r';
      const wedge = makeMesh(`stand_wedge_${sTag}_${wTag}`, wedgeGeo, matFrame);
      wedge.position.set(sgn * (L.frameHalfW + L.postW * 0.5 + 0.028 * S), sy, L.trunkZ);
      wedge.rotation.z = sgn * (0.08 + (rand() - 0.5) * 0.04);
      animGroup.add(wedge);
    }
  }
  slatGeo.dispose(); wedgeGeo.dispose();

  // Asymmetric Dojo Hanging Lantern on Right Upright Post (+Z/side silhouette focal accent)
  const lanternX = -L.frameHalfW - 0.13 * S;
  const lanternTopY = L.postTopY - 0.09 * S;
  makeStrutBetween(
    'dojo_lantern_arm',
    [-L.frameHalfW - L.postW * 0.35, lanternTopY + 0.02 * S, L.trunkZ],
    [lanternX, lanternTopY + 0.02 * S, L.trunkZ],
    0.011 * S, matIron, { parent: animGroup, embed: 0.014 * S }
  );
  makeStrutBetween(
    'dojo_lantern_chain',
    [lanternX, lanternTopY + 0.02 * S, L.trunkZ],
    [lanternX, lanternTopY - 0.055 * S, L.trunkZ],
    0.006 * S, matBrass, { parent: animGroup, embed: 0.010 * S }
  );
  const lanternCapGeo = makeLatheProfile([[0, 0], [L.rLantern * 1.15, 0], [L.rLantern * 0.85, 0.024 * S], [0, 0.032 * S]], 10);
  const lanternCap = makeMesh('dojo_lantern_cap', lanternCapGeo, matBrass);
  lanternCap.position.set(lanternX, lanternTopY - 0.072 * S, L.trunkZ);
  const lanternCoreGeo = makeLatheProfile([
    [0, 0], [L.rLantern * 0.72, 0.012 * S], [L.rLantern, 0.055 * S],
    [L.rLantern * 0.72, 0.098 * S], [0, 0.105 * S]
  ], 12);
  const lanternCore = markNamedPart(makeMesh('dojo_lantern_core', lanternCoreGeo, matGlow, false));
  lanternCore.position.set(lanternX, lanternTopY - 0.172 * S, L.trunkZ);
  const lanternFoot = makeMesh('dojo_lantern_base', lanternCapGeo, matBrass);
  lanternFoot.rotation.x = Math.PI;
  lanternFoot.position.set(lanternX, lanternTopY - 0.168 * S, L.trunkZ);
  animGroup.add(lanternCap, lanternCore, lanternFoot);
  lanternCapGeo.dispose(); lanternCoreGeo.dispose();

  // ---- 2. Recoil Trunk Pivot & Sculpted Hardwood Dummy ----
  const trunkPivot = markNamedPart(mountPivotAtLocal('trunk_pivot', animGroup, [0, L.slatLowY, L.trunkZ], {
    role: 'impact_recoil',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-10, 10], z: [-8, 8] },
    defaultOpenRatio: impactTilt
  }));
  const trunkOffset = makeOffsetGroup(trunkPivot, 'trunk_recoil_offset', {
    rot: [-impactTilt * 0.12, 0, impactTilt * 0.03]
  });

  const relY = (worldY) => worldY - L.slatLowY;

  const trunkGeo = makeLatheProfile([
    [0, 0],
    [L.rTrunk * 0.88, 0.008 * S],
    [L.rTrunk * 1.02, 0.032 * S],
    [L.rTrunk, L.trunkH * 0.18],
    [L.rTrunk * 0.985, L.trunkH * 0.52],
    [L.rTrunk * 1.01, L.trunkH * 0.86],
    [L.rTrunk * 0.96, L.trunkH * 0.96],
    [L.rTrunk * 0.74, L.trunkH * 0.992],
    [0, L.trunkH]
  ], 20);
  const trunkMesh = markNamedPart(makeMesh('dummy_trunk', trunkGeo, matTrunk));
  trunkMesh.position.set(0, relY(L.trunkBotY), 0);
  trunkOffset.add(trunkMesh);
  trunkGeo.dispose();

  // Upper & lower brass reinforcement hoops around trunk
  const hoopGeo = new THREE.TorusGeometry(L.rTrunk + 0.005 * S, 0.008 * S, 8, 20);
  for (const [hTag, hy] of [['top', L.dummyH - 0.08 * S], ['bot', L.trunkBotY + 0.08 * S]]) {
    const hoop = makeMesh(`dummy_hoop_${hTag}`, hoopGeo, matBrass);
    hoop.rotation.x = Math.PI * 0.5;
    hoop.position.set(0, relY(hy), 0);
    trunkOffset.add(hoop);
  }
  hoopGeo.dispose();

  // Traditional Dojo Seal Medallion on upper forehead (clear of arms & striking pads)
  const matCrestDecal = makeCanvasDecal('mat_dojo_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#7A1C1C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E2B454';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E2B454';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF4D2';
    ctx2d.font = 'bold 78px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('詠春', w * 0.5, h * 0.52, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.22 });

  const crestOffsetY = relY(L.dummyH * 0.91) - (relY(L.trunkBotY) + L.trunkH * 0.5);
  mountSurfaceDecal('dummy_dojo_crest', trunkMesh, matCrestDecal, [0.105 * S, 0.105 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, crestOffsetY],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: trunkOffset
  });

  // ---- 3. Three Iconic Staggered Wing Chun Arms ----
  const armGeo = makeLatheProfile([
    [0, 0],
    [L.rArmBase, 0.008 * S],
    [L.rArmBase * 0.96, L.armLen * 0.28],
    [L.rArmTip * 1.12, L.armLen * 0.72],
    [L.rArmTip, L.armLen * 0.93],
    [L.rArmTip * 0.65, L.armLen * 0.985],
    [0, L.armLen]
  ], 14);
  const mortiseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.036 * S, 0.008 * S, 1, 2.8));
  const rearTenonGeo = makeRoundedBox(0.044 * S, 0.044 * S, 0.072 * S, 0.006 * S, 1, 2.6);
  const pinGeo = makeRoundedBox(0.014 * S, 0.068 * S, 0.016 * S, 0.003 * S, 1, 2.6);

  const armSpecs = [
    { tag: 'upper_l', x: 0.044 * S, y: L.armHighLY, yaw: -0.17, pitch: -0.06 },
    { tag: 'upper_r', x: -0.044 * S, y: L.armHighRY, yaw: 0.17, pitch: -0.06 },
    { tag: 'middle',  x: 0,         y: L.armMidY,   yaw: 0.0,  pitch: -0.03 }
  ];
  for (const spec of armSpecs) {
    const ay = relY(spec.y);
    const arm = markNamedPart(makeMesh(`dummy_arm_${spec.tag}`, armGeo, matTrunk));
    arm.rotation.order = 'YXZ';
    arm.rotation.set(Math.PI * 0.5 + spec.pitch, spec.yaw, 0);
    arm.position.set(spec.x, ay, L.rTrunk * 0.62);
    trunkOffset.add(arm);

    const collar = makeMesh(`dummy_arm_collar_${spec.tag}`, mortiseGeo, matFrame);
    collar.position.set(spec.x, ay, L.rTrunk * 0.92);
    collar.rotation.y = spec.yaw;
    trunkOffset.add(collar);

    const tenon = makeMesh(`dummy_arm_tenon_${spec.tag}`, rearTenonGeo, matTrunk);
    tenon.position.set(spec.x * 0.85, ay, -L.rTrunk - 0.012 * S);
    const pin = makeMesh(`dummy_arm_pin_${spec.tag}`, pinGeo, matBrass);
    pin.position.set(spec.x * 0.85, ay, -L.rTrunk - 0.034 * S);
    pin.rotation.z = (rand() - 0.5) * 0.12;
    trunkOffset.add(tenon, pin);
  }
  armGeo.dispose(); mortiseGeo.dispose(); rearTenonGeo.dispose(); pinGeo.dispose();

  // ---- 4. Bent-Knee Wing Chun Leg ----
  const legPts2D = [
    [-0.035 * S,  0.040 * S],
    [ 0.255 * S, -0.048 * S],
    [ 0.365 * S, -0.335 * S],
    [ 0.295 * S, -0.358 * S],
    [ 0.195 * S, -0.118 * S],
    [-0.035 * S, -0.044 * S]
  ];
  const legGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(legPts2D, 0.064 * S, 0.011 * S, {
    axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const legMesh = markNamedPart(makeMesh('dummy_bent_leg', legGeo, matTrunk));
  legMesh.position.set(0, relY(L.legMountY), L.rTrunk * 0.72);
  trunkOffset.add(legMesh);
  legGeo.dispose();

  const legCollar = makeMesh('dummy_leg_collar', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.105 * S, 0.042 * S, 0.009 * S, 1, 2.8)), matFrame);
  legCollar.position.set(0, relY(L.legMountY), L.rTrunk * 0.90);
  const legRearTenon = makeMesh('dummy_leg_tenon', makeRoundedBox(0.056 * S, 0.072 * S, 0.078 * S, 0.007 * S, 1, 2.6), matTrunk);
  legRearTenon.position.set(0, relY(L.legMountY), -L.rTrunk - 0.016 * S);
  trunkOffset.add(legCollar, legRearTenon);

  // ---- 5. Toggleable Leather Striking Pads & Cinch Straps ----
  if (L.hasStrikingPads) {
    const padSpecs = [
      { tag: 'chest', y: (L.armHighRY + L.armMidY) * 0.5 - 0.004 * S, h: 0.115 * S, w: 0.165 * S },
      { tag: 'belly', y: (L.armMidY + L.legMountY) * 0.5 + 0.015 * S, h: 0.155 * S, w: 0.175 * S }
    ];
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.026 * S, 0.014 * S, 0.004 * S, 1, 2.6));

    for (const ps of padSpecs) {
      const py = relY(ps.y);
      const padGeo = makeRoundedBox(ps.w, ps.h, 0.038 * S, 0.014 * S, 2, 2.2);
      const padMesh = markNamedPart(makeMesh(`dummy_pad_${ps.tag}`, padGeo, matPad));
      padMesh.position.set(0, py, L.rTrunk + 0.010 * S);
      trunkOffset.add(padMesh);
      padGeo.dispose();

      // Perimeter cinch strap wrapping cleanly around trunk
      const rStrap = L.rTrunk + 0.012 * S;
      const strapPts = [];
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        strapPts.push([Math.sin(a) * rStrap, py, Math.cos(a) * rStrap]);
      }
      const strapGeo = makeTaperedTube(strapPts, 0.011 * S, 20, 6, { closed: true, profile: 'strap', aspect: 1.9, normalHint: [0, 1, 0] });
      const strap = makeMesh(`dummy_pad_strap_${ps.tag}`, strapGeo, matPad);
      trunkOffset.add(strap);
      strapGeo.dispose();

      const buckle = makeMesh(`dummy_pad_buckle_${ps.tag}`, buckleGeo, matBrass);
      buckle.position.set(0, py, -L.rTrunk - 0.014 * S);
      trunkOffset.add(buckle);
    }
    buckleGeo.dispose();
  }

  rivetGeo.dispose();

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('top_stack', trunkOffset, [0, relY(L.dummyH), 0], [0, 0, 0], {
    accepts: ['prop_small', 'hat', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.frameHalfW * 0.62, L.slatHighY + 0.12 * S, L.trunkZ - L.postD * 0.5 - 0.08 * S], [0, Math.PI, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, { name: 'col_dummy_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(trunkOffset, { name: 'col_dummy_trunk', type: 'capsule', parentNode: trunkOffset, axis: 'y', layer: 'prop' });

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