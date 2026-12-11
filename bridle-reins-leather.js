// Asset: bridle_reins_leather | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Handcrafted equestrian leather bridle & draped reins on a turned oak tack stand with sliding balm drawer.
// Rig: hinge_mechanism (reins_pivot + bit_pivot + drawer_tray_pivot), Zeroed Rest Pose, 4-view artisan polish.

export const meta = {
  id: 'bridle_reins_leather',
  name: 'Leather Bridle and Reins',
  pack: 'crafting_resource',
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
  affordances: ['placeable_floor', 'interactive_prop', 'equestrian_tack', 'customizable_colorway'],
  sceneTags: ['bridle', 'reins', 'leather', 'horse', 'tack', 'stable', 'saddlery', 'craft'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    reins_anchor: 'Lower reins loop anchor for rider grip or tack hook attachment',
    interior_socket: 'Inside sliding oak tack-care drawer for leather balm, wax, or small pickups',
    top_stack: 'Top brass finial of oak bridle stand for lightweight hats or stable charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'chestnut_saddle',
      options: ['chestnut_saddle', 'ebony_dressage', 'russet_western']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    reinDrop: {
      type: 'number',
      group: 'proportion',
      default: 0.40,
      min: 0.30,
      max: 0.50,
      step: 0.02
    },
    hasBlinkers: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      label: 'Chestnut Saddle Bridle',
      values: { colorway: 'chestnut_saddle', accentColor: '', reinDrop: 0.40, hasBlinkers: false, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Dressage Bridle',
      values: { colorway: 'ebony_dressage', accentColor: '', reinDrop: 0.30, hasBlinkers: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Coach Bridle',
      values: { colorway: 'russet_western', accentColor: '', reinDrop: 0.50, hasBlinkers: true, openAmount: 0.5, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Stable Night Tack Stand',
      values: { colorway: 'ebony_dressage', accentColor: '#FF9E2C', reinDrop: 0.42, hasBlinkers: false, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Western Blinker Harness',
      values: { colorway: 'russet_western', accentColor: '#D4A24C', reinDrop: 0.36, hasBlinkers: true, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'leather_riding_saddle',
    'iron_horseshoe_bundle',
    'wooden_tack_rack',
    'brass_stirrup_pair'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeBeveledExtrude,
    makeCurvedPatch, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['chestnut_saddle', 'ebony_dressage', 'russet_western'], 'chestnut_saddle');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const reinDrop = clamp(options.reinDrop, 0.30, 0.50, 0.40);
  const hasBlinkers = options.hasBlinkers !== undefined ? Boolean(options.hasBlinkers) : false;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, reinDrop, hasBlinkers, openAmount, nightMode, scale: scaleVal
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
    chestnut_saddle: { leather: '#6B3A20', suede: '#9C623E', wood: '#8B5A32', brass: '#D4A24C', steel: '#B8C4D0', glow: '#FF9E2C' },
    ebony_dressage:  { leather: '#2C2725', suede: '#524944', wood: '#6E4726', brass: '#E2BA5A', steel: '#C8D2DC', glow: '#FFB84D' },
    russet_western:  { leather: '#8D4925', suede: '#C07A48', wood: '#7E4F2A', brass: '#D99B38', steel: '#A8B5C2', glow: '#FF8C24' }
  };
  const pal = PALETTES[colorway] || PALETTES.chestnut_saddle;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthW = 0.40 * S;
  const plinthH = 0.14 * S;
  const plinthD = 0.32 * S;
  const footH = 0.024 * S;
  const postW = 0.072 * S;
  const postD = 0.072 * S;
  const postH = (0.62 + (reinDrop - 0.30) * 0.95) * S;
  const postZ = -0.045 * S;
  const crownY = footH + plinthH + postH;
  const pegZ = postZ + 0.115 * S;
  const pegHalfW = 0.105 * S;
  const cheekHalfW = 0.108 * S;
  const bridleFrontZ = pegZ + 0.055 * S;
  const bridleDrop = 0.32 * S;
  const bitY = crownY - bridleDrop;
  const bitZ = bridleFrontZ;
  const reinLoopDrop = reinDrop * 0.70 * S;
  const drawerW = plinthW - 0.092 * S;
  const drawerH = plinthH - 0.056 * S;
  const drawerD = plinthD * 0.52;
  const drawerMaxSlide = 0.13 * S;
  const rBitRing = 0.036 * S;
  const rConcho = 0.022 * S;
  const rStud = 0.007 * S;
  const rWax = 0.034 * S;
  const rLantern = 0.028 * S;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, footH, postW, postD, postH, postZ,
    crownY, pegZ, pegHalfW, cheekHalfW, bridleFrontZ, bridleDrop,
    bitY, bitZ, reinLoopDrop, drawerW, drawerH, drawerD, drawerMaxSlide,
    rBitRing, rConcho, rStud, rWax, rLantern
  });

  const matLeather = makeMat('mat_bridle_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.70, metalness: 0.03,
    microTexture: true, microKind: 'leather', weathering: roleProfile.weatheringPreset
  });
  const matSuede = makeMat('mat_suede_lining', 'secondary_trim', {
    color: pal.suede, roughness: 0.86, metalness: 0.01,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_steel_bit', 'metal_hardware', {
    color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFF2D6', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.44, depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.chestnut_saddle;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bridle_leather) matByName.mat_bridle_leather.color.set(p.leather);
    if (matByName.mat_suede_lining) matByName.mat_suede_lining.color.set(p.suede);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_steel_bit) matByName.mat_steel_bit.color.set(p.steel);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.45);
    }
  });

  // ---- 1. Oak Tack Stand Plinth, Recessed Drawer Bay & Upright Post ----
  const plinthGeo = makeRecessedPanel(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, L.plinthD * 0.56, 0.012 * S, { upAxis: '+z' });
  const plinthMesh = markNamedPart(makeMesh('stand_plinth_base', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.footH, 0.082 * S, 0.008 * S, 1, 2.5));
  const cornerStudGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.048 * S), L.footH * 0.5, sz * (L.plinthD * 0.5 - 0.048 * S));
      animGroup.add(foot);

      const stud = makeMesh(`plinth_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerStudGeo, matBrass);
      stud.position.set(sx * (L.plinthW * 0.5 - 0.018 * S), L.footH + L.plinthH + 0.004 * S, sz * (L.plinthD * 0.5 - 0.018 * S));
      animGroup.add(stud);
    }
  }
  footGeo.dispose();

  const postGeo = makeRoundedBox(L.postW, L.postH, L.postD, 0.014 * S, { segments: 2, smoothness: 2.35, taper: 0.84 });
  const postMesh = markNamedPart(makeMesh('stand_upright_post', postGeo, matWood));
  postMesh.position.set(0, L.footH + L.plinthH + L.postH * 0.5 - 0.012 * S, L.postZ);
  animGroup.add(postMesh);
  postGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.42, 0.032 * S, L.postD * 1.42, 0.008 * S, 1, 2.6));
  const collarMesh = makeMesh('stand_post_collar', collarGeo, matBrass);
  collarMesh.position.set(0, L.footH + L.plinthH + 0.014 * S, L.postZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // Rear woodworking brace strut for back_34 depth
  makeStrutBetween(
    'stand_rear_brace',
    [0, L.footH + L.plinthH + 0.01 * S, -L.plinthD * 0.5 + 0.036 * S],
    [0, L.footH + L.plinthH + L.postH * 0.36, L.postZ - L.postD * 0.35],
    [0.018 * S, 0.015 * S],
    matWood,
    { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
  );

  // Brass saddle-house plaque decal on upper-front upright post
  const matPlaqueDecal = makeCanvasDecal('mat_saddlery_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A2C16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.44, 18, Math.PI * 0.78, Math.PI * 2.22);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF0CC';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TACK', w * 0.5, h * 0.82, w - 28);
  }, { width: 128, height: 128, roughness: 0.34, metalness: 0.32 });
  mountSurfaceDecal('stand_saddlery_plaque', postMesh, matPlaqueDecal, [0.052 * S, 0.052 * S], {
    face: '+z',
    offsetUV: [0, 0.06 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Curved arched oak bridle hanger peg + turned brass finial
  const pegArmGeo = makeRoundedBox(0.058 * S, 0.054 * S, 0.145 * S, 0.014 * S, 2, 2.4);
  const pegArm = markNamedPart(makeMesh('stand_hanger_arm', pegArmGeo, matWood));
  pegArm.position.set(0, L.crownY - 0.028 * S, L.postZ + 0.068 * S);
  animGroup.add(pegArm);
  pegArmGeo.dispose();

  const pegArchGeo = makeTaperedTube(
    [
      [-L.pegHalfW, L.crownY - 0.048 * S, L.pegZ],
      [-L.pegHalfW * 0.62, L.crownY - 0.010 * S, L.pegZ],
      [0, L.crownY + 0.004 * S, L.pegZ],
      [L.pegHalfW * 0.62, L.crownY - 0.010 * S, L.pegZ],
      [L.pegHalfW, L.crownY - 0.048 * S, L.pegZ]
    ],
    [0.020 * S, 0.024 * S, 0.026 * S, 0.024 * S, 0.020 * S],
    lodSeg(18, 10),
    lodSeg(10, 6),
    { profile: 'd_trim', normalHint: [0, 1, 0], capEnds: true }
  );
  const pegArch = markNamedPart(makeMesh('stand_crown_saddle', pegArchGeo, matWood));
  animGroup.add(pegArch);
  pegArchGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.024 * S, 0.016 * S], [0.014 * S, 0.028 * S],
    [0.024 * S, 0.048 * S], [0.018 * S, 0.066 * S], [0, 0.078 * S]
  ], lodSeg(14, 8));
  const finial = markNamedPart(makeMesh('stand_top_finial', finialGeo, matBrass));
  finial.position.set(0, L.crownY - 0.004 * S, L.postZ);
  animGroup.add(finial);
  finialGeo.dispose();

  // ---- 2. Asymmetric Stable Mini-Lantern on Left Post Hook (Day/Night Focal) ----
  const hookY = L.footH + L.plinthH + L.postH * 0.62;
  const hookX = L.postW * 0.5 + 0.068 * S;
  const hookGeo = makeTaperedTube(
    [
      [L.postW * 0.36, hookY, L.postZ],
      [hookX * 0.85, hookY + 0.012 * S, L.postZ],
      [hookX, hookY - 0.008 * S, L.postZ],
      [hookX + 0.010 * S, hookY + 0.012 * S, L.postZ]
    ],
    0.007 * S, lodSeg(10, 6), 6, { capEnds: true }
  );
  animGroup.add(makeMesh('stand_lantern_hook', hookGeo, matBrass));
  hookGeo.dispose();

  const lanternTopY = hookY - 0.022 * S;
  const lanternCapGeo = makeLatheProfile([
    [0, 0], [L.rLantern * 1.12, 0], [L.rLantern * 0.92, 0.016 * S], [0.008 * S, 0.028 * S], [0, 0.032 * S]
  ], lodSeg(12, 8));
  const lanternCap = makeMesh('stable_lantern_cap', lanternCapGeo, matBrass);
  lanternCap.position.set(hookX, lanternTopY - 0.016 * S, L.postZ);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternGlassGeo = new THREE.CylinderGeometry(L.rLantern * 0.82, L.rLantern * 0.72, 0.066 * S, lodSeg(10, 8));
  const lanternGlass = makeMesh('stable_lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(hookX, lanternTopY - 0.048 * S, L.postZ);
  animGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const lanternCoreGeo = new THREE.SphereGeometry(L.rLantern * 0.42, 10, 8);
  const lanternCore = markNamedPart(makeMesh('stable_lantern_wick', lanternCoreGeo, matGlow, false));
  lanternCore.position.set(hookX, lanternTopY - 0.048 * S, L.postZ);
  animGroup.add(lanternCore);
  lanternCoreGeo.dispose();

  const lanternBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rLantern * 1.85, 0.016 * S, L.rLantern * 1.85, 0.004 * S, 1, 2.4));
  const lanternBase = makeMesh('stable_lantern_base', lanternBaseGeo, matBrass);
  lanternBase.position.set(hookX, lanternTopY - 0.086 * S, L.postZ);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  // ---- 3. Sliding Oak Tack-Care Drawer (Prismatic Joint) ----
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.footH + L.plinthH * 0.5, L.plinthD * 0.22], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerMaxSlide] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * L.drawerMaxSlide]
  });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.68, 0.005 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('tack_drawer_box', drawerBoxGeo, matWood));
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.016 * S, 0.020 * S, 0.005 * S, 1, 2.6));
  const drawerPull = makeMesh('tack_drawer_pull', drawerPullGeo, matBrass);
  drawerPull.position.set(0, 0, L.drawerD * 0.5 + 0.008 * S);
  drawerOffset.add(drawerPull);
  drawerPullGeo.dispose();

  // Leather balm wax tin & spare keeper inside drawer
  const waxTinGeo = makeLatheProfile([
    [0, 0], [L.rWax, 0], [L.rWax, 0.024 * S], [L.rWax * 0.92, 0.028 * S], [0, 0.028 * S]
  ], lodSeg(14, 8));
  const waxTin = makeMesh('drawer_balm_tin', waxTinGeo, matBrass);
  waxTin.position.set(-0.048 * S, -L.drawerH * 0.16, 0.006 * S);
  drawerOffset.add(waxTin);
  waxTinGeo.dispose();

  const spareCoilGeo = new THREE.TorusGeometry(0.028 * S, 0.008 * S, 8, 14);
  const spareCoil = makeMesh('drawer_spare_strap', spareCoilGeo, matLeather);
  spareCoil.rotation.x = Math.PI * 0.5;
  spareCoil.position.set(0.052 * S, -L.drawerH * 0.10, -0.008 * S);
  drawerOffset.add(spareCoil);
  spareCoilGeo.dispose();

  // ---- 4. Sculpted Leather Bridle Headstall ----
  // Crownpiece (Poll strap draped over oak saddle arch)
  const crownStrapGeo = makeTaperedTube(
    [
      [-L.cheekHalfW, L.crownY - 0.068 * S, L.pegZ + 0.012 * S],
      [-L.cheekHalfW * 0.82, L.crownY - 0.004 * S, L.pegZ + 0.008 * S],
      [0, L.crownY + 0.026 * S, L.pegZ],
      [L.cheekHalfW * 0.82, L.crownY - 0.004 * S, L.pegZ + 0.008 * S],
      [L.cheekHalfW, L.crownY - 0.068 * S, L.pegZ + 0.012 * S]
    ],
    0.019 * S,
    lodSeg(20, 10),
    lodSeg(8, 6),
    { profile: 'strap', aspect: 0.34, normalHint: [0, 1, 0], capEnds: true }
  );
  animGroup.add(markNamedPart(makeMesh('bridle_crownpiece', crownStrapGeo, matLeather)));
  crownStrapGeo.dispose();

  // Padded suede crown lining underneath
  const crownPadGeo = makeTaperedTube(
    [
      [-L.cheekHalfW * 0.65, L.crownY + 0.002 * S, L.pegZ + 0.004 * S],
      [0, L.crownY + 0.020 * S, L.pegZ],
      [L.cheekHalfW * 0.65, L.crownY + 0.002 * S, L.pegZ + 0.004 * S]
    ],
    0.021 * S, lodSeg(12, 8), 8, { profile: 'strap', aspect: 0.28, normalHint: [0, 1, 0], capEnds: true }
  );
  animGroup.add(makeMesh('bridle_crown_pad', crownPadGeo, matSuede));
  crownPadGeo.dispose();

  // Browband sweeping across front (+Z)
  const browY = L.crownY - 0.072 * S;
  const browBandGeo = makeTaperedTube(
    [
      [-L.cheekHalfW - 0.006 * S, browY, L.pegZ + 0.018 * S],
      [-L.cheekHalfW * 0.52, browY - 0.014 * S, L.bridleFrontZ + 0.022 * S],
      [0, browY - 0.020 * S, L.bridleFrontZ + 0.032 * S],
      [L.cheekHalfW * 0.52, browY - 0.014 * S, L.bridleFrontZ + 0.022 * S],
      [L.cheekHalfW + 0.006 * S, browY, L.pegZ + 0.018 * S]
    ],
    0.016 * S, lodSeg(18, 10), 8, { profile: 'strap', aspect: 0.34, normalHint: [0, 0, 1], capEnds: true }
  );
  animGroup.add(markNamedPart(makeMesh('bridle_browband', browBandGeo, matLeather)));
  browBandGeo.dispose();

  // Central browband brass concho rosette + clincher studs
  const conchoGeo = makeLatheProfile([
    [0, 0], [L.rConcho, 0], [L.rConcho * 0.94, 0.006 * S], [L.rConcho * 0.45, 0.011 * S], [0, 0.013 * S]
  ], lodSeg(14, 8));
  const browConcho = markNamedPart(makeMesh('browband_center_concho', conchoGeo, matBrass));
  browConcho.rotation.x = Math.PI * 0.5;
  browConcho.position.set(0, browY - 0.020 * S, L.bridleFrontZ + 0.036 * S);
  animGroup.add(browConcho);

  for (const sx of [-1, 1]) {
    const browStud = makeMesh(`browband_stud_${sx > 0 ? 'l' : 'r'}`, cornerStudGeo, matBrass);
    browStud.position.set(sx * L.cheekHalfW * 0.46, browY - 0.014 * S, L.bridleFrontZ + 0.028 * S);
    animGroup.add(browStud);
  }

  // Twin Cheekpieces, Roller Buckles, Keepers & Optional Driving Blinkers
  const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.036 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  const keeperGeo = makeRoundedBox(0.028 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const blinkerGeo = hasBlinkers
    ? makeCurvedPatch(0.088 * S, 0.098 * S, 0.010 * S, 1.8, 0.6, { segX: 8, segY: 8, oval: 0.35 })
    : null;

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cheekPts = [
      [sx * L.cheekHalfW, L.crownY - 0.060 * S, L.pegZ + 0.012 * S],
      [sx * (L.cheekHalfW + 0.006 * S), L.crownY - 0.145 * S, L.bridleFrontZ - 0.016 * S],
      [sx * (L.cheekHalfW - 0.004 * S), L.crownY - 0.235 * S, L.bridleFrontZ - 0.004 * S],
      [sx * (L.cheekHalfW - 0.012 * S), L.bitY + L.rBitRing * 0.65, L.bitZ]
    ];
    const cheekGeo = makeTaperedTube(cheekPts, 0.015 * S, lodSeg(16, 8), 8, {
      profile: 'strap', aspect: 0.34, normalHint: [sx, 0, 0], capEnds: true
    });
    animGroup.add(markNamedPart(makeMesh(`bridle_cheekpiece_${tag}`, cheekGeo, matLeather)));
    cheekGeo.dispose();

    // Cheek roller buckle & leather keeper
    const buckle = makeMesh(`cheek_buckle_${tag}`, buckleFrameGeo, matBrass);
    buckle.position.set(sx * (L.cheekHalfW + 0.004 * S), L.crownY - 0.185 * S, L.bridleFrontZ - 0.008 * S);
    buckle.rotation.y = sx * Math.PI * 0.48;
    animGroup.add(buckle);

    const keeper = makeMesh(`cheek_keeper_${tag}`, keeperGeo, matSuede);
    keeper.position.set(sx * (L.cheekHalfW + 0.002 * S), L.crownY - 0.152 * S, L.bridleFrontZ - 0.013 * S);
    keeper.rotation.y = sx * Math.PI * 0.48;
    animGroup.add(keeper);

    // Side brass concho at browband-cheek junction
    const sideConcho = makeMesh(`cheek_concho_${tag}`, conchoGeo, matBrass);
    sideConcho.rotation.z = -sx * Math.PI * 0.5;
    sideConcho.position.set(sx * (L.cheekHalfW + 0.008 * S), browY, L.pegZ + 0.018 * S);
    animGroup.add(sideConcho);

    if (hasBlinkers && blinkerGeo) {
      const blinker = markNamedPart(makeMesh(`bridle_blinker_${tag}`, blinkerGeo, matLeather));
      blinker.position.set(sx * (L.cheekHalfW + 0.022 * S), L.crownY - 0.135 * S, L.bridleFrontZ + 0.010 * S);
      blinker.rotation.set(0.08, sx * (Math.PI * 0.42), -sx * 0.12);
      animGroup.add(blinker);

      makeStrutBetween(
        `blinker_stay_${tag}`,
        [sx * (L.cheekHalfW + 0.004 * S), L.crownY - 0.078 * S, L.pegZ + 0.022 * S],
        [sx * (L.cheekHalfW + 0.024 * S), L.crownY - 0.118 * S, L.bridleFrontZ + 0.012 * S],
        0.005 * S,
        matBrass,
        { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }
  buckleFrameGeo.dispose();
  keeperGeo.dispose();
  conchoGeo.dispose();
  cornerStudGeo.dispose();
  if (blinkerGeo) blinkerGeo.dispose();

  // Throatlatch curved beneath cheeks
  const throatGeo = makeTaperedTube(
    [
      [-L.cheekHalfW, L.crownY - 0.088 * S, L.pegZ + 0.004 * S],
      [-L.cheekHalfW * 0.72, L.crownY - 0.185 * S, L.pegZ - 0.022 * S],
      [0, L.crownY - 0.218 * S, L.pegZ - 0.028 * S],
      [L.cheekHalfW * 0.72, L.crownY - 0.185 * S, L.pegZ - 0.022 * S],
      [L.cheekHalfW, L.crownY - 0.088 * S, L.pegZ + 0.004 * S]
    ],
    0.011 * S, lodSeg(16, 8), 8, { profile: 'strap', aspect: 0.36, normalHint: [0, 0, -1], capEnds: true }
  );
  animGroup.add(markNamedPart(makeMesh('bridle_throatlatch', throatGeo, matLeather)));
  throatGeo.dispose();

  // Cavesson Noseband (closed oval leather band above the bit)
  const noseY = L.bitY + 0.072 * S;
  const noseRx = L.cheekHalfW - 0.006 * S;
  const noseRz = 0.056 * S;
  const nosePts = [];
  const noseSegs = 12;
  for (let i = 0; i < noseSegs; i++) {
    const a = (i / noseSegs) * Math.PI * 2;
    nosePts.push([Math.cos(a) * noseRx, noseY, L.bridleFrontZ - 0.010 * S + Math.sin(a) * noseRz]);
  }
  const noseBandGeo = makeTaperedTube(nosePts, 0.015 * S, lodSeg(22, 12), 8, {
    closed: true, profile: 'strap', aspect: 0.36, normalHint: [0, 1, 0]
  });
  animGroup.add(markNamedPart(makeMesh('bridle_cavesson_noseband', noseBandGeo, matLeather)));
  noseBandGeo.dispose();

  // Contrast padded noseband front strip
  const nosePadGeo = makeTaperedTube(
    [
      [-noseRx * 0.78, noseY, L.bridleFrontZ + noseRz * 0.56],
      [0, noseY, L.bridleFrontZ + noseRz * 0.92],
      [noseRx * 0.78, noseY, L.bridleFrontZ + noseRz * 0.56]
    ],
    0.013 * S, lodSeg(12, 8), 8, { profile: 'strap', aspect: 0.30, normalHint: [0, 0, 1], capEnds: true }
  );
  animGroup.add(makeMesh('bridle_noseband_pad', nosePadGeo, matSuede));
  nosePadGeo.dispose();

  // ---- 5. Articulated Snaffle Bit (bit_pivot) ----
  const bitPivot = markNamedPart(mountPivotAtLocal('bit_pivot', animGroup, [0, L.bitY, L.bitZ], {
    role: 'bit_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 35] },
    defaultOpenRatio: openAmount
  }));
  const bitOffset = makeOffsetGroup(bitPivot, 'bit_lift_offset', { rot: [-openAmount * 0.38, 0, 0] });

  const bitRingGeo = new THREE.TorusGeometry(L.rBitRing, 0.0075 * S, 8, lodSeg(16, 10));
  for (const sx of [-1, 1]) {
    const ring = markNamedPart(makeMesh(`snaffle_ring_${sx > 0 ? 'l' : 'r'}`, bitRingGeo, matSteel));
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (L.cheekHalfW - 0.012 * S), 0, 0);
    bitOffset.add(ring);

    // Jointed snaffle cannon arm
    const cannonGeo = makeTaperedTube(
      [
        [sx * (L.cheekHalfW - 0.014 * S), 0, 0],
        [sx * (L.cheekHalfW * 0.45), -0.005 * S, 0.008 * S],
        [sx * 0.012 * S, -0.008 * S, 0.012 * S]
      ],
      [0.009 * S, 0.008 * S, 0.007 * S], lodSeg(10, 6), 8, { capEnds: true }
    );
    bitOffset.add(makeMesh(`snaffle_cannon_${sx > 0 ? 'l' : 'r'}`, cannonGeo, matSteel));
    cannonGeo.dispose();
  }
  bitRingGeo.dispose();

  // Center snaffle joint link
  const linkGeo = new THREE.TorusGeometry(0.013 * S, 0.005 * S, 8, 12);
  const centerLink = makeMesh('snaffle_center_link', linkGeo, matSteel);
  centerLink.position.set(0, -0.008 * S, 0.012 * S);
  bitOffset.add(centerLink);
  linkGeo.dispose();

  // Brass curb chain slung gently below mouthpiece
  const curbGeo = makeTaperedTube(
    [
      [-(L.cheekHalfW - 0.012 * S), -0.010 * S, -0.006 * S],
      [-L.cheekHalfW * 0.45, -0.036 * S, -0.012 * S],
      [0, -0.044 * S, -0.014 * S],
      [L.cheekHalfW * 0.45, -0.036 * S, -0.012 * S],
      [L.cheekHalfW - 0.012 * S, -0.010 * S, -0.006 * S]
    ],
    0.0055 * S, lodSeg(14, 8), 6, { capEnds: true }
  );
  bitOffset.add(makeMesh('bridle_curb_chain', curbGeo, matBrass));
  curbGeo.dispose();

  // ---- 6. Articulated Draped Leather Reins (reins_pivot) ----
  const reinsPivot = markNamedPart(mountPivotAtLocal('reins_pivot', bitOffset, [0, -L.rBitRing * 0.72, 0.006 * S], {
    role: 'reins_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 25] },
    defaultOpenRatio: openAmount
  }));
  const reinsOffset = makeOffsetGroup(reinsPivot, 'reins_lift_offset', { rot: [-openAmount * 0.42, 0, 0] });

  // Flowing double-drape leather reins loop from left bit ring -> bottom bight -> right bit ring
  const reinHalfW = L.cheekHalfW - 0.012 * S;
  const microSkew = (rand() - 0.5) * 0.012 * S;
  const reinsGeo = makeTaperedTube(
    [
      [-reinHalfW, 0.004 * S, 0],
      [-reinHalfW * 0.92, -L.reinLoopDrop * 0.38, 0.026 * S],
      [-reinHalfW * 0.56, -L.reinLoopDrop * 0.84, 0.044 * S],
      [microSkew, -L.reinLoopDrop, 0.050 * S],
      [reinHalfW * 0.56, -L.reinLoopDrop * 0.84, 0.044 * S],
      [reinHalfW * 0.92, -L.reinLoopDrop * 0.38, 0.026 * S],
      [reinHalfW, 0.004 * S, 0]
    ],
    0.014 * S,
    lodSeg(28, 14),
    lodSeg(8, 6),
    { profile: 'strap', aspect: 0.34, normalHint: [0, 0, 1], capEnds: true }
  );
  reinsOffset.add(markNamedPart(makeMesh('leather_reins_loop', reinsGeo, matLeather)));
  reinsGeo.dispose();

  // Secondary stitched rein grip-stops & center buckle on the bottom bight
  const reinStopGeo = makeRoundedBox(0.020 * S, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  for (const [idx, sx, yFrac, zOff] of [
    [1, -1, 0.32, 0.024], [2, -1, 0.56, 0.036],
    [3, 1, 0.32, 0.024], [4, 1, 0.56, 0.036]
  ]) {
    const stop = makeMesh(`rein_grip_stop_${idx}`, reinStopGeo, matSuede);
    stop.position.set(sx * reinHalfW * (1 - yFrac * 0.36), -L.reinLoopDrop * yFrac, zOff * S);
    stop.rotation.z = sx * 0.24;
    reinsOffset.add(stop);
  }
  reinStopGeo.dispose();

  const reinBuckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, -0.012 * S], [0.018 * S, -0.012 * S], [0.018 * S, 0.012 * S], [-0.018 * S, 0.012 * S]],
    0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const reinBuckle = markNamedPart(makeMesh('reins_center_buckle', reinBuckleGeo, matBrass));
  reinBuckle.position.set(microSkew, -L.reinLoopDrop, 0.050 * S);
  reinsOffset.add(reinBuckle);
  reinBuckleGeo.dispose();

  // Chicago brass stud billets where reins clip to snaffle rings
  const billetStudGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const billet = makeMesh(`rein_billet_stud_${sx > 0 ? 'l' : 'r'}`, billetStudGeo, matBrass);
    billet.position.set(sx * reinHalfW, -0.018 * S, 0.012 * S);
    reinsOffset.add(billet);
  }
  billetStudGeo.dispose();

  // ---- 7. Sockets & Analytical Colliders ----
  addSocket('reins_anchor', reinsOffset, [microSkew, -L.reinLoopDrop, 0.050 * S], [0, 0, 0], {
    provides: 'reins_anchor',
    accepts: ['pickup', 'prop_small']
  });
  addSocket('interior_socket', drawerOffset, [0, 0, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.crownY + 0.074 * S, L.postZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_bridle_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(reinsPivot, {
    name: 'col_bridle_reins',
    type: 'box',
    parentNode: reinsPivot,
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