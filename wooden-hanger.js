// Asset: wooden_hanger | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted contoured wooden suit hanger with 360-deg swivel brass hook, anti-slip pads, and optional trouser bar/clips.
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: center (locked)

export const meta = {
  id: 'wooden_hanger',
  name: 'Artisan Wooden Hanger',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'air',
    clearanceRadius: 0.30,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'garment_hanger', 'swivel_hook', 'customizable_colorway'],
  sceneTags: ['hanger', 'wooden', 'closet', 'boutique', 'retail', 'product', 'artisan', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above swivel hook apex for product callout tags or boutique size labels',
    slot_1: 'Center garment hanging zone beneath neck crown for tags, ties, or accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'natural_maple', 'ebony_chrome']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shoulderWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.38,
      max: 0.54,
      step: 0.02
    },
    hasTrouserBar: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTrouserClips: {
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
      min: 0.85,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut Tailor Hanger',
      values: { colorway: 'walnut_brass', accentColor: '', shoulderWidth: 0.46, hasTrouserBar: true, hasTrouserClips: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Maple Shirt Hanger',
      values: { colorway: 'natural_maple', accentColor: '', shoulderWidth: 0.38, hasTrouserBar: false, hasTrouserClips: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Ebony Overcoat Hanger',
      values: { colorway: 'ebony_chrome', accentColor: '', shoulderWidth: 0.54, hasTrouserBar: true, hasTrouserClips: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Boutique Showcase Hanger',
      values: { colorway: 'ebony_chrome', accentColor: '#FF9E2C', shoulderWidth: 0.48, hasTrouserBar: true, hasTrouserClips: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Maple Skirt & Dress Hanger',
      values: { colorway: 'natural_maple', accentColor: '#00E5FF', shoulderWidth: 0.44, hasTrouserBar: false, hasTrouserClips: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'boutique_garment_rack',
    'wooden_shoe_tree',
    'cedar_wardrobe_block',
    'velvet_hat_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'natural_maple', 'ebony_chrome'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shoulderWidth = clamp(options.shoulderWidth, 0.38, 0.54, 0.46);
  const hasTrouserBar = options.hasTrouserBar !== undefined ? Boolean(options.hasTrouserBar) : true;
  const hasTrouserClips = options.hasTrouserClips !== undefined ? Boolean(options.hasTrouserClips) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, shoulderWidth, hasTrouserBar, hasTrouserClips, nightMode, scale: S
  });

  const PALETTES = {
    walnut_brass:  { wood: '#8A5630', woodDark: '#5B361C', metal: '#D4A24C', rubber: '#2F2A26', glow: '#FF9E2C' },
    natural_maple: { wood: '#D2A774', woodDark: '#A67B4B', metal: '#C5CED8', rubber: '#46413C', glow: '#FFF0A6' },
    ebony_chrome:  { wood: '#3A312C', woodDark: '#231D1A', metal: '#B8C4D0', rubber: '#1F2329', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const halfW = (shoulderWidth * 0.5) * S;
  const neckY = 0.042 * S;
  const neckW = 0.072 * S;
  const neckH = 0.046 * S;
  const neckD = 0.028 * S;
  const armDropY = 0.102 * S;
  const armSweepZ = 0.064 * S;
  const collarBaseY = neckY + neckH * 0.44;
  const hookPivotY = collarBaseY + 0.022 * S;
  const rHook = 0.0044 * S;
  const barY = neckY - armDropY * 0.82;
  const barZ = armSweepZ * 0.74;
  const barHalfX = halfW * 0.84;
  const rBar = 0.0072 * S;

  const L = strictLayout({
    S, halfW, neckY, neckW, neckH, neckD, armDropY, armSweepZ,
    collarBaseY, hookPivotY, rHook, barY, barZ, barHalfX, rBar,
    hasTrouserBar, hasTrouserClips
  });

  const matWood = makeMat('mat_hanger_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.02
  });
  const matWoodDark = makeMat('mat_hanger_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.02
  });
  const matMetal = makeMat('mat_hanger_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_hanger_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_hanger_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hanger_wood) matByName.mat_hanger_wood.color.set(p.wood);
    if (matByName.mat_hanger_wood_dark) matByName.mat_hanger_wood_dark.color.set(p.woodDark);
    if (matByName.mat_hanger_metal) matByName.mat_hanger_metal.color.set(p.metal);
    if (matByName.mat_hanger_rubber) matByName.mat_hanger_rubber.color.set(p.rubber);
    if (matByName.mat_hanger_glow) {
      matByName.mat_hanger_glow.color.set(gHex);
      setDayEmissive(matByName.mat_hanger_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_hanger_glow, gHex, 1.40);
    }
  });

  // 1. Center sculpted wooden neck crown & joinery details
  const crownGeo = makeRoundedBox(L.neckW, L.neckH, L.neckD, 0.011 * S, 2, roleProfile.smoothness);
  const crownMesh = markNamedPart(makeMesh('hanger_neck_crown', crownGeo, matWood));
  crownMesh.position.set(0, L.neckY, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const crownArchGeo = makeRoundedBox(L.neckW * 0.72, 0.014 * S, L.neckD * 0.86, 0.005 * S, 2, 2.4);
  const crownArch = makeMesh('hanger_neck_arch_cap', crownArchGeo, matWoodDark);
  crownArch.position.set(0, L.neckY + L.neckH * 0.42, 0);
  animGroup.add(crownArch);
  crownArchGeo.dispose();

  // Front maker's nameplate & 512px canvas decal
  const frontPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.018 * S, 0.007 * S, 0.0022 * S, 2, 2.5));
  const frontPlaque = markNamedPart(makeMesh('hanger_brand_plaque_front', frontPlaqueGeo, matMetal));
  mountOnBounds(frontPlaque, crownMesh, '+z', 0.002 * S, [0, 0, 0], animGroup);
  frontPlaqueGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_hanger_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#241B15';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B45A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5E4C3';
    ctx2d.font = 'bold 54px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER', w * 0.5, h * 0.44, w - 56);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = '600 26px sans-serif';
    ctx2d.fillText('EST. 1928', w * 0.5, h * 0.74, w - 72);
  }, { width: 512, height: 200, roughness: 0.32, metalness: 0.25 });
  mountSurfaceDecal('hanger_brand_decal_front', frontPlaque, matBrandDecal, [0.036 * S, 0.013 * S], {
    face: '+z', surfaceOffset: 0.0025 * S, parent: animGroup
  });

  // Rear recessed craft emblem for BACK 3/4 inspection polish
  const rearPlaqueGeo = makeRecessedPanel(0.042 * S, 0.020 * S, 0.008 * S, 0.004 * S, 0.003 * S, 0.0015 * S, { upAxis: '-z' });
  const rearPlaque = markNamedPart(makeMesh('hanger_rear_inlay_plate', rearPlaqueGeo, matMetal));
  mountOnBounds(rearPlaque, crownMesh, '-z', 0.002 * S, [0, 0, 0], animGroup);
  rearPlaqueGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_hanger_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E1814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C9A255';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#EBD9B8';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 046', w * 0.5, h * 0.5, w - 48);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('hanger_rear_serial_decal', rearPlaque, matRearDecal, [0.030 * S, 0.011 * S], {
    face: '-z', surfaceOffset: 0.0025 * S, parent: animGroup
  });

  // 2. Contoured left & right suit-shoulder wooden arms + anti-slip grip pads + joinery pins
  const evalArmPos = (sgn, t) => {
    const x = sgn * (0.012 * S + (L.halfW - 0.012 * S) * t);
    const y = L.neckY + 0.002 * S * (1 - t) - L.armDropY * Math.pow(t, 1.32);
    const z = L.armSweepZ * Math.pow(t, 1.65);
    return [x, y, z];
  };

  const dowelGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);
  const notchTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.009 * S, 0.022 * S, 0.0025 * S, 1, 2.5));
  const shoulderCapGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.044 * S, 0.010 * S, 2, 2.3);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const armPts = [0, 0.22, 0.48, 0.74, 0.92, 1.0].map((t) => evalArmPos(sgn, t));
    const armStations = [
      { t: 0.00, profile: 'circle', scaleX: 0.019 * S, scaleY: 0.013 * S },
      { t: 0.22, profile: 'circle', scaleX: 0.016 * S, scaleY: 0.013 * S },
      { t: 0.48, profile: 'circle', scaleX: 0.014 * S, scaleY: 0.016 * S },
      { t: 0.74, profile: 'circle', scaleX: 0.013 * S, scaleY: 0.021 * S },
      { t: 0.92, profile: 'circle', scaleX: 0.012 * S, scaleY: 0.024 * S },
      { t: 1.00, profile: 'circle', scaleX: 0.009 * S, scaleY: 0.020 * S }
    ];
    const armGeo = makeLoftSurface(armPts, armStations, {
      tubularSeg: 18, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const armMesh = markNamedPart(makeMesh(`hanger_arm_${tag}`, armGeo, matWood));
    animGroup.add(armMesh);
    armGeo.dispose();

    // Sculpted flared shoulder tip cap
    const tipPos = evalArmPos(sgn, 0.96);
    const capMesh = makeMesh(`hanger_shoulder_cap_${tag}`, shoulderCapGeo, matWoodDark);
    capMesh.position.set(tipPos[0], tipPos[1], tipPos[2]);
    capMesh.rotation.set(0.10, -sgn * 0.32, -sgn * 0.36);
    animGroup.add(capMesh);

    // Anti-slip rubber shoulder grip strip along upper outer contour
    const gripPts = [0.58, 0.68, 0.78, 0.88, 0.95].map((t) => {
      const p = evalArmPos(sgn, t);
      return [p[0], p[1] + 0.011 * S, p[2]];
    });
    const gripGeo = makeTaperedTube(gripPts, [0.004 * S, 0.0055 * S, 0.006 * S, 0.0055 * S, 0.004 * S], 12, 8, {
      profile: 'strap', aspect: 2.2, normalHint: [0, 1, 0], widthHint: [0, 0, 1]
    });
    const gripMesh = markNamedPart(makeMesh(`hanger_grip_pad_${tag}`, gripGeo, matRubber));
    animGroup.add(gripMesh);
    gripGeo.dispose();

    // Brass strap-notch collar accent
    const notchPos = evalArmPos(sgn, 0.52);
    const notchMesh = makeMesh(`hanger_notch_trim_${tag}`, notchTrimGeo, matMetal);
    notchMesh.position.set(notchPos[0], notchPos[1] + 0.011 * S, notchPos[2]);
    notchMesh.rotation.set(0.06, -sgn * 0.22, -sgn * 0.38);
    animGroup.add(notchMesh);

    // Front & rear artisan brass joinery pins near neck splice
    const pinPos = evalArmPos(sgn, 0.14);
    for (const sz of [-1, 1]) {
      const pin = makeMesh(`hanger_joint_dowel_${tag}_${sz > 0 ? 'f' : 'b'}`, dowelGeo, matMetal);
      pin.position.set(pinPos[0], pinPos[1], pinPos[2] + sz * (L.neckD * 0.44));
      animGroup.add(pin);
    }
  }
  dowelGeo.dispose();
  notchTrimGeo.dispose();
  shoulderCapGeo.dispose();

  // 3. Stepped brass neck collar & boutique size indicator ring
  const collarBaseGeo = makeLatheProfile([
    [0, -0.008 * S], [0.0135 * S, -0.008 * S], [0.0145 * S, 0.004 * S],
    [0.0115 * S, 0.014 * S], [0.0095 * S, 0.020 * S], [0, 0.020 * S]
  ], 14);
  const collarBase = markNamedPart(makeMesh('hanger_collar_base', collarBaseGeo, matMetal));
  collarBase.position.set(0, L.collarBaseY, 0);
  animGroup.add(collarBase);
  collarBaseGeo.dispose();

  const sizeRingGeo = new THREE.TorusGeometry(0.0128 * S, 0.0026 * S, 8, 18);
  const sizeRing = markNamedPart(makeMesh('hanger_size_ring', sizeRingGeo, matGlow, false));
  sizeRing.rotation.x = Math.PI * 0.5;
  sizeRing.position.set(0, L.collarBaseY + 0.010 * S, 0);
  animGroup.add(sizeRing);
  sizeRingGeo.dispose();

  const collarCapGeo = makeLatheProfile([
    [0, 0], [0.0105 * S, 0], [0.0105 * S, 0.007 * S], [0.0078 * S, 0.010 * S], [0, 0.010 * S]
  ], 14);
  const collarCap = makeMesh('hanger_collar_cap', collarCapGeo, matMetal);
  collarCap.position.set(0, L.collarBaseY + 0.016 * S, 0);
  animGroup.add(collarCap);
  collarCapGeo.dispose();

  // 4. 360-degree swivel metal hook assembly (Zeroed Rest Pose)
  const hookPivot = markNamedPart(mountPivotAtLocal('hook_swivel_pivot', animGroup, [0, L.hookPivotY, 0], {
    role: 'swivel_hook',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const stemGeo = makeLatheProfile([
    [0, -0.012 * S], [L.rHook * 1.35, -0.012 * S], [L.rHook * 1.35, 0.007 * S],
    [L.rHook, 0.012 * S], [L.rHook, 0.036 * S], [0, 0.036 * S]
  ], 10);
  const hookStem = makeMesh('hanger_hook_stem', stemGeo, matMetal);
  hookPivot.add(hookStem);
  stemGeo.dispose();

  const hookRingGeo = new THREE.TorusGeometry(L.rHook * 1.45, L.rHook * 0.42, 8, 14);
  const hookRing = makeMesh('hanger_hook_collar_ring', hookRingGeo, matMetal);
  hookRing.rotation.x = Math.PI * 0.5;
  hookRing.position.set(0, 0.006 * S, 0);
  hookPivot.add(hookRing);
  hookRingGeo.dispose();

  const hookPts = [
    [0, 0.030 * S, 0],
    [0, 0.048 * S, 0],
    [-0.012 * S, 0.065 * S, 0],
    [-0.028 * S, 0.088 * S, 0],
    [-0.022 * S, 0.114 * S, 0],
    [0.002 * S, 0.126 * S, 0],
    [0.026 * S, 0.116 * S, 0],
    [0.034 * S, 0.094 * S, 0],
    [0.023 * S, 0.075 * S, 0]
  ];
  const hookArcGeo = makeTaperedTube(hookPts, L.rHook, 22, 10, { profile: 'round', capEnds: true });
  const hookArc = markNamedPart(makeMesh('hanger_hook_arc', hookArcGeo, matMetal));
  hookPivot.add(hookArc);
  hookArcGeo.dispose();

  const tipBallGeo = new THREE.SphereGeometry(L.rHook * 1.48, 10, 8);
  const tipBall = makeMesh('hanger_hook_tip_ball', tipBallGeo, matMetal);
  tipBall.position.set(0.023 * S, 0.075 * S, 0);
  hookPivot.add(tipBall);
  tipBallGeo.dispose();

  // 5. Optional trouser bar (wood + ribbed rubber sleeve + brass end ferrules) or slim wire rail for clips
  if (L.hasTrouserBar) {
    makeStrutBetween('hanger_trouser_bar', [-L.barHalfX, L.barY, L.barZ], [L.barHalfX, L.barY, L.barZ], L.rBar, matWood, {
      embed: 0.010 * S, radialSeg: 12, parent: animGroup
    });
    makeStrutBetween('hanger_bar_sleeve', [-L.barHalfX * 0.72, L.barY, L.barZ], [L.barHalfX * 0.72, L.barY, L.barZ], L.rBar + 0.0018 * S, matRubber, {
      embed: 0.0, radialSeg: 12, parent: animGroup
    });

    const ferruleGeo = makeLatheProfile([
      [0, 0], [L.rBar * 1.42, 0], [L.rBar * 1.42, 0.014 * S], [L.rBar * 1.24, 0.018 * S], [0, 0.018 * S]
    ], 12);
    const barRingGeo = new THREE.TorusGeometry(L.rBar * 1.32, 0.0020 * S, 8, 14);
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const fer = makeMesh(`hanger_bar_ferrule_${tag}`, ferruleGeo, matMetal);
      fer.position.set(sgn * (L.barHalfX - 0.002 * S), L.barY, L.barZ);
      fer.rotation.z = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      animGroup.add(fer);

      const bRing = makeMesh(`hanger_bar_ring_${tag}`, barRingGeo, matMetal);
      bRing.rotation.y = Math.PI * 0.5;
      bRing.position.set(sgn * (L.barHalfX * 0.73), L.barY, L.barZ);
      animGroup.add(bRing);
    }
    ferruleGeo.dispose();
    barRingGeo.dispose();
  } else if (L.hasTrouserClips) {
    makeStrutBetween('hanger_clip_wire_rail', [-L.barHalfX, L.barY, L.barZ], [L.barHalfX, L.barY, L.barZ], 0.0032 * S, matMetal, {
      embed: 0.010 * S, radialSeg: 10, parent: animGroup
    });
  }

  // 6. Optional sliding spring-loaded trouser/skirt clips
  if (L.hasTrouserClips) {
    const rClipRail = L.hasTrouserBar ? (L.rBar + 0.0024 * S) : (0.0038 * S);
    const clipCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, rClipRail * 2.5, rClipRail * 2.5, 0.0035 * S, 2, 2.5));
    const clipJawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.044 * S, 0.005 * S, 0.0018 * S, 1, 2.6));
    const clipPadGeo = makeRoundedBox(0.020 * S, 0.016 * S, 0.004 * S, 0.0014 * S, 1, 2.4);
    const clipPinGeo = new THREE.TorusGeometry(0.0055 * S, 0.0018 * S, 8, 12);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const clipX = sgn * (L.barHalfX * 0.56);
      const clipPivot = markNamedPart(mountPivotAtLocal(`clip_${tag}_pivot`, animGroup, [clipX, L.barY, L.barZ], {
        role: 'clip_slide',
        kind: 'prismatic_slide',
        axes: ['x'],
        limitsMeters: { x: [-0.04 * S, 0.04 * S] }
      }));

      const collar = makeMesh(`hanger_clip_collar_${tag}`, clipCollarGeo, matMetal);
      clipPivot.add(collar);

      for (const sz of [-1, 1]) {
        const faceTag = sz > 0 ? 'f' : 'b';
        const jaw = makeMesh(`hanger_clip_jaw_${tag}_${faceTag}`, clipJawGeo, matMetal);
        jaw.position.set(0, -0.024 * S, sz * 0.0052 * S);
        jaw.rotation.x = -sz * 0.06;
        clipPivot.add(jaw);

        const pad = makeMesh(`hanger_clip_pad_${tag}_${faceTag}`, clipPadGeo, matRubber);
        pad.position.set(0, -0.036 * S, sz * 0.0026 * S);
        clipPivot.add(pad);
      }

      const springPin = makeMesh(`hanger_clip_spring_${tag}`, clipPinGeo, matMetal);
      springPin.rotation.y = Math.PI * 0.5;
      springPin.position.set(0, -0.016 * S, 0);
      clipPivot.add(springPin);
    }

    clipCollarGeo.dispose();
    clipJawGeo.dispose();
    clipPadGeo.dispose();
    clipPinGeo.dispose();
  }

  // 7. Standard sockets & analytical physics collider
  addSocket('label_anchor', animGroup, [0, L.hookPivotY + 0.145 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.barY + 0.015 * S, L.barZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_wooden_hanger_main',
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
    alignMode: 'locked',
    rigMetrics: {}
  });
}