// Asset: wooden_clothes_hanger | Pack: interior | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'wooden_clothes_hanger',
  name: 'Wooden Clothes Hanger',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wardrobe_accessory', 'garment_hanger', 'swivel_hook', 'customizable_colorway'],
  sceneTags: ['hanger', 'wardrobe', 'closet', 'wood', 'interior', 'clothing', 'boutique'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    hook_hang: 'Inner apex of the swivel metal hook for hanging on a closet rod',
    garment_shoulder: 'Upper shoulder arch center for draping shirts, coats, or jackets',
    trouser_bar: 'Lower horizontal bar center for hanging trousers, scarves, or ties'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'natural_beech',
      options: ['natural_beech', 'dark_walnut', 'painted_ivory']
    },
    shoulderWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.52,
      step: 0.02
    },
    hasTrouserBar: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSkirtClips: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hookSwivelDeg: {
      type: 'number',
      group: 'state',
      default: 0,
      min: -180,
      max: 180,
      step: 15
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Natural Beech Suit Hanger',
      values: { colorway: 'natural_beech', shoulderWidth: 0.44, hasTrouserBar: true, hasSkirtClips: true, hookSwivelDeg: 0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Ivory Shirt Hanger',
      values: { colorway: 'painted_ivory', shoulderWidth: 0.36, hasTrouserBar: false, hasSkirtClips: false, hookSwivelDeg: 0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Walnut Tailored Coat Hanger',
      values: { colorway: 'dark_walnut', shoulderWidth: 0.52, hasTrouserBar: true, hasSkirtClips: true, hookSwivelDeg: 45, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Boutique Swivel Display',
      values: { colorway: 'dark_walnut', shoulderWidth: 0.44, hasTrouserBar: true, hasSkirtClips: false, hookSwivelDeg: 90, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Clip Skirt Hanger',
      values: { colorway: 'natural_beech', shoulderWidth: 0.48, hasTrouserBar: false, hasSkirtClips: true, hookSwivelDeg: -30, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'standing_wooden_coat_rack',
    'open_wardrobe_closet',
    'folded_linen_stack',
    'wooden_valet_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['natural_beech', 'dark_walnut', 'painted_ivory'], 'natural_beech');
  const shoulderWidth = clamp(options.shoulderWidth, 0.36, 0.52, 0.44);
  const hasTrouserBar = options.hasTrouserBar !== undefined ? Boolean(options.hasTrouserBar) : true;
  const hasSkirtClips = options.hasSkirtClips !== undefined ? Boolean(options.hasSkirtClips) : true;
  const hookSwivelDeg = clamp(options.hookSwivelDeg, -180, 180, 0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, shoulderWidth, hasTrouserBar, hasSkirtClips, hookSwivelDeg, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    natural_beech: { wood: '#C89B6B', woodDark: '#9A6B40', metal: '#D4A24C', iron: '#4A505A', rubber: '#363A42', glow: '#FF9E2C' },
    dark_walnut:   { wood: '#6B4226', woodDark: '#472B17', metal: '#DFB15B', iron: '#353A44', rubber: '#262930', glow: '#FFB74D' },
    painted_ivory: { wood: '#EFE7DA', woodDark: '#CFC3B0', metal: '#C4CED8', iron: '#5B6470', rubber: '#767D87', glow: '#FFF0B8' }
  };
  const pal = PALETTES[colorway] || PALETTES.natural_beech;

  const halfW = shoulderWidth * 0.5 * S;
  const crownY = 0.175 * S;
  const tipY = 0.088 * S;
  const forwardSweep = 0.022 * S;
  const crownW = 0.082 * S;
  const crownH = 0.036 * S;
  const crownD = 0.024 * S;
  const hookBaseY = crownY + crownH * 0.5;
  const hookApexY = 0.078 * S;
  const barY = 0.082 * S;
  const barZ = 0.017 * S;
  const barHalfW = halfW - 0.032 * S;
  const clipX = barHalfW * 0.54;
  const rHookWire = 0.0036 * S;
  const rBar = 0.0072 * S;
  const rClipRod = 0.0034 * S;

  const L = strictLayout({
    S, halfW, crownY, tipY, forwardSweep,
    crownW, crownH, crownD,
    hookBaseY, hookApexY,
    barY, barZ, barHalfW, clipX,
    rHookWire, rBar, rClipRod,
    hookSwivelRad: (hookSwivelDeg * Math.PI) / 180
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_hanger_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.02, weathering: 'none'
  });
  const matWoodDark = makeMat('mat_hanger_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'none'
  });
  const matMetal = makeMat('mat_hanger_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_hanger_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85
  });
  const matRubber = makeMat('mat_hanger_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.01, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_hanger_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.14, metalness: 0.08,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.35 : 0.06,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.06,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.35
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.natural_beech;
    if (matByName.mat_hanger_wood) matByName.mat_hanger_wood.color.set(p.wood);
    if (matByName.mat_hanger_wood_dark) matByName.mat_hanger_wood_dark.color.set(p.woodDark);
    if (matByName.mat_hanger_metal) matByName.mat_hanger_metal.color.set(p.metal);
    if (matByName.mat_hanger_iron) matByName.mat_hanger_iron.color.set(p.iron);
    if (matByName.mat_hanger_rubber) matByName.mat_hanger_rubber.color.set(p.rubber);
    if (matByName.mat_hanger_glow) {
      matByName.mat_hanger_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_hanger_glow, p.glow, 0.06);
      setNightEmissive(matByName.mat_hanger_glow, p.glow, 1.35);
    }
  });

  const makeSuperellipseProfile = (n = 12, exp = 2.6) => {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const ca = Math.cos(a), sa = Math.sin(a);
      pts.push([
        Math.sign(ca) * Math.pow(Math.abs(ca), 2 / exp),
        Math.sign(sa) * Math.pow(Math.abs(sa), 2 / exp)
      ]);
    }
    return pts;
  };

  const evalArmPt = (sgn, t) => [
    sgn * L.halfW * t,
    L.crownY - (L.crownY - L.tipY) * (0.26 * t + 0.74 * t * t),
    L.forwardSweep * Math.sin(t * Math.PI * 0.5) * t
  ];

  // Primary Massing: Center Crown Block & Sculpted Wishbone Shoulder Arms
  const crownGeo = makeRoundedBox(L.crownW, L.crownH, L.crownD, 0.008 * S, 2, smooth, 0.90);
  const crownMesh = markNamedPart(makeMesh('hanger_crown_block', crownGeo, matWood));
  crownMesh.position.set(0, L.crownY, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownW * 0.86, 0.012 * S, L.crownD * 0.78, 0.004 * S, 1, 2.4));
  const underBrace = makeMesh('hanger_under_arch_brace', braceGeo, matWoodDark);
  underBrace.position.set(0, L.crownY - L.crownH * 0.44, 0);
  animGroup.add(underBrace);
  braceGeo.dispose();

  const armProfile = makeSuperellipseProfile(12, 2.5);
  const armStations = [
    { t: 0.00, profile: armProfile, scaleX: 0.0155 * S, scaleY: 0.0105 * S },
    { t: 0.35, profile: armProfile, scaleX: 0.0145 * S, scaleY: 0.0115 * S },
    { t: 0.72, profile: armProfile, scaleX: 0.0160 * S, scaleY: 0.0165 * S },
    { t: 0.90, profile: armProfile, scaleX: 0.0175 * S, scaleY: 0.0205 * S },
    { t: 1.00, profile: armProfile, scaleX: 0.0120 * S, scaleY: 0.0145 * S }
  ];

  const tipCapGeo = makeLatheProfile([
    [0, 0],
    [0.0115 * S, 0],
    [0.0125 * S, 0.004 * S],
    [0.0075 * S, 0.009 * S],
    [0, 0.010 * S]
  ], 12);
  const rivetGeo = new THREE.SphereGeometry(0.0036 * S, 8, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pathPts = [];
    for (let i = 0; i <= 10; i++) pathPts.push(evalArmPt(sgn, i / 10));

    const armGeo = makeLoftSurface(pathPts, armStations, {
      tubularSeg: 14, radialSeg: 12,
      normalHint: [0, 1, 0], binormalHint: [0, 0, sgn],
      smoothCapNormals: true
    });
    const armMesh = markNamedPart(makeMesh(`hanger_arm_${tag}`, armGeo, matWood));
    animGroup.add(armMesh);
    armGeo.dispose();

    const tipPt = evalArmPt(sgn, 0.985);
    const tipCap = makeMesh(`hanger_tip_cap_${tag}`, tipCapGeo, matWoodDark);
    tipCap.position.set(tipPt[0], tipPt[1], tipPt[2]);
    tipCap.rotation.z = sgn > 0 ? -Math.PI * 0.56 : Math.PI * 0.56;
    animGroup.add(tipCap);

    // Shoulder non-slip rubber grip pad + strap notch collar
    const padA = evalArmPt(sgn, 0.62);
    const padB = evalArmPt(sgn, 0.84);
    const padGeo = makeTaperedTube(
      [
        [padA[0], padA[1] + 0.0135 * S, padA[2]],
        [(padA[0] + padB[0]) * 0.5, (padA[1] + padB[1]) * 0.5 + 0.0148 * S, (padA[2] + padB[2]) * 0.5],
        [padB[0], padB[1] + 0.0140 * S, padB[2]]
      ],
      [0.0042 * S, 0.0052 * S, 0.0042 * S],
      8, 8,
      { profile: 'strap', aspect: 2.2, normalHint: [0, 0, 1] }
    );
    const padMesh = markNamedPart(makeMesh(`hanger_grip_pad_${tag}`, padGeo, matRubber));
    animGroup.add(padMesh);
    padGeo.dispose();

    const notchPt = evalArmPt(sgn, 0.56);
    const notchTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, 0.012 * S, 0.029 * S, 0.003 * S, 1, 2.6));
    const notchTrim = makeMesh(`hanger_notch_trim_${tag}`, notchTrimGeo, matMetal);
    notchTrim.position.set(notchPt[0], notchPt[1] + 0.0115 * S, notchPt[2]);
    notchTrim.rotation.z = -sgn * 0.34;
    animGroup.add(notchTrim);
    notchTrimGeo.dispose();

    // Joinery brass rivets flanking the crown splice (front & back)
    for (const sz of [-1, 1]) {
      const riv = makeMesh(`hanger_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
      riv.position.set(sgn * L.crownW * 0.36, L.crownY, sz * (L.crownD * 0.5 + 0.0012 * S));
      animGroup.add(riv);
    }
  }
  tipCapGeo.dispose();
  rivetGeo.dispose();

  // Secondary Massing: Front Brass Brand Plaque + Rear Maker's Tag + Subtle Boutique LED Trim
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.020 * S, 0.005 * S, 0.002 * S, 1, 2.5));
  const frontPlaque = markNamedPart(makeMesh('hanger_front_plaque', plaqueGeo, matMetal));
  frontPlaque.position.set(0, L.crownY, L.crownD * 0.5 + 0.0015 * S);
  animGroup.add(frontPlaque);

  const rearTagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.018 * S, 0.005 * S, 0.002 * S, 1, 2.5));
  const rearTag = markNamedPart(makeMesh('hanger_rear_tag', rearTagGeo, matWoodDark));
  rearTag.position.set(0, L.crownY, -L.crownD * 0.5 - 0.0015 * S);
  animGroup.add(rearTag);
  plaqueGeo.dispose();
  rearTagGeo.dispose();

  const ledStripGeo = makeRoundedBox(0.036 * S, 0.0032 * S, 0.0032 * S, 0.0012 * S, 1, 2.4);
  const ledFront = makeMesh('hanger_crown_led_f', ledStripGeo, matGlow, false);
  ledFront.position.set(0, L.crownY - 0.0135 * S, L.crownD * 0.5 + 0.0015 * S);
  const ledBack = makeMesh('hanger_crown_led_b', ledStripGeo, matGlow, false);
  ledBack.position.set(0, L.crownY - 0.0135 * S, -L.crownD * 0.5 - 0.0015 * S);
  animGroup.add(ledFront, ledBack);
  ledStripGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_hanger_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2219';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.35 });

  mountSurfaceDecal('hanger_front_decal', frontPlaque, matBrandDecal, [0.048 * S, 0.015 * S], {
    face: '+z', surfaceOffset: 0.0015 * S, parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_hanger_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C89B6B';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EFE7DA';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('44 CM', w * 0.5, h * 0.52, w - 24);
  }, { width: 192, height: 80, roughness: 0.65, metalness: 0.05 });

  mountSurfaceDecal('hanger_rear_decal', rearTag, matRearDecal, [0.036 * S, 0.013 * S], {
    face: '-z', surfaceOffset: 0.0015 * S, parent: animGroup
  });

  // Articulated 360-Degree Swivel Metal Hook (Zeroed Rest Pose)
  const hookPivot = markNamedPart(mountPivotAtLocal('hook_pivot', animGroup, [0, L.hookBaseY, 0], {
    role: 'hook_swivel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));
  const hookOffset = makeOffsetGroup(hookPivot, 'hook_swivel_offset', { rot: [0, L.hookSwivelRad, 0] });

  const washerGeo = makeLatheProfile([
    [0, -0.006 * S],
    [0.0125 * S, -0.006 * S],
    [0.0125 * S, 0.003 * S],
    [0.0095 * S, 0.005 * S],
    [0, 0.005 * S]
  ], 14);
  const hookWasher = makeMesh('hook_washer', washerGeo, matMetal);
  hookOffset.add(hookWasher);
  washerGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0.002 * S],
    [0.0085 * S, 0.002 * S],
    [0.0075 * S, 0.014 * S],
    [0.0055 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 14);
  const hookCollar = markNamedPart(makeMesh('hook_collar', collarGeo, matMetal));
  hookOffset.add(hookCollar);
  collarGeo.dispose();

  const hookPts = [
    [0, 0.008 * S, 0],
    [0, 0.026 * S, 0],
    [-0.003 * S, 0.038 * S, 0],
    [-0.016 * S, 0.048 * S, 0],
    [-0.027 * S, 0.062 * S, 0],
    [-0.024 * S, 0.079 * S, 0],
    [-0.009 * S, 0.090 * S, 0],
    [0.010 * S, 0.090 * S, 0],
    [0.024 * S, 0.078 * S, 0],
    [0.026 * S, 0.060 * S, 0],
    [0.018 * S, 0.046 * S, 0]
  ];
  const hookGeo = makeTaperedTube(hookPts, L.rHookWire, 20, 10, { capEnds: true });
  const hookWire = markNamedPart(makeMesh('hook_wire_body', hookGeo, matMetal));
  hookOffset.add(hookWire);
  hookGeo.dispose();

  const hookTip = makeMesh('hook_ball_tip', new THREE.SphereGeometry(L.rHookWire * 1.48, 10, 8), matMetal);
  hookTip.position.set(0.018 * S, 0.046 * S, 0);
  hookOffset.add(hookTip);

  // Lower Structure: Wooden Trouser Bar OR Slim Chrome Clip Rail
  if (hasTrouserBar) {
    const barLen = L.barHalfW * 2 + 0.018 * S;
    const barGeo = makeLatheProfile([
      [0, -barLen * 0.5],
      [L.rBar, -barLen * 0.5],
      [L.rBar, barLen * 0.5],
      [0, barLen * 0.5]
    ], 12);
    const barMesh = markNamedPart(makeMesh('trouser_bar_wood', barGeo, matWood));
    barMesh.rotation.z = Math.PI * 0.5;
    barMesh.position.set(0, L.barY, L.barZ);
    animGroup.add(barMesh);
    barGeo.dispose();

    const sleeveLen = L.barHalfW * 1.38;
    const sleeveGeo = makeLatheProfile([
      [0, -sleeveLen * 0.5],
      [L.rBar * 1.18, -sleeveLen * 0.5],
      [L.rBar * 1.18, sleeveLen * 0.5],
      [0, sleeveLen * 0.5]
    ], 12);
    const sleeveMesh = markNamedPart(makeMesh('trouser_bar_grip', sleeveGeo, matRubber));
    sleeveMesh.rotation.z = Math.PI * 0.5;
    sleeveMesh.position.set(0, L.barY, L.barZ);
    animGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    const gripRingGeo = new THREE.TorusGeometry(L.rBar * 1.24, 0.0018 * S, 6, 12);
    for (let i = -2; i <= 2; i++) {
      const ring = makeMesh(`trouser_grip_ring_${i + 3}`, gripRingGeo, matRubber);
      ring.rotation.y = Math.PI * 0.5;
      ring.position.set(i * (sleeveLen * 0.18), L.barY, L.barZ);
      animGroup.add(ring);
    }
    gripRingGeo.dispose();

    const ferruleGeo = makeLatheProfile([
      [0, 0],
      [L.rBar * 1.36, 0],
      [L.rBar * 1.36, 0.016 * S],
      [L.rBar * 1.15, 0.018 * S],
      [0, 0.018 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const fer = makeMesh(`bar_ferrule_${tag}`, ferruleGeo, matMetal);
      fer.rotation.z = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      fer.position.set(sgn * (L.barHalfW - 0.002 * S), L.barY, L.barZ);
      animGroup.add(fer);

      const armAnchor = evalArmPt(sgn, 0.80);
      makeStrutBetween(
        `bar_bracket_${tag}`,
        [sgn * (L.barHalfW - 0.018 * S), L.barY, L.barZ],
        [armAnchor[0], armAnchor[1], armAnchor[2]],
        0.0038 * S,
        matMetal,
        { parent: animGroup, embed: 0.010 * S }
      );
    }
    ferruleGeo.dispose();
  } else if (hasSkirtClips) {
    const railLen = L.barHalfW * 1.72;
    const railGeo = makeLatheProfile([
      [0, -railLen * 0.5],
      [L.rClipRod, -railLen * 0.5],
      [L.rClipRod, railLen * 0.5],
      [0, railLen * 0.5]
    ], 10);
    const railMesh = markNamedPart(makeMesh('clip_rail_rod', railGeo, matIron));
    railMesh.rotation.z = Math.PI * 0.5;
    railMesh.position.set(0, L.barY, L.barZ);
    animGroup.add(railMesh);
    railGeo.dispose();

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const armAnchor = evalArmPt(sgn, 0.74);
      makeStrutBetween(
        `clip_rail_post_${tag}`,
        [sgn * (railLen * 0.48), L.barY, L.barZ],
        [armAnchor[0], armAnchor[1], armAnchor[2]],
        L.rClipRod * 1.05,
        matMetal,
        { parent: animGroup, embed: 0.010 * S }
      );
    }
  }

  // Tertiary Articulated Garment / Skirt Clips
  if (hasSkirtClips) {
    const rCollar = hasTrouserBar ? L.rBar * 1.48 : L.rClipRod * 1.95;
    const clipCollarGeo = makeLatheProfile([
      [0, -0.009 * S],
      [rCollar, -0.009 * S],
      [rCollar, 0.009 * S],
      [0, 0.009 * S]
    ], 12);
    const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.044 * S, 0.0045 * S, 0.0018 * S, 1, 2.4));
    const padGeo = makeRoundedBox(0.020 * S, 0.015 * S, 0.0042 * S, 0.0015 * S, 1, 2.4);
    const springPinGeo = makeLatheProfile([
      [0, -0.012 * S],
      [0.0032 * S, -0.012 * S],
      [0.0032 * S, 0.012 * S],
      [0, 0.012 * S]
    ], 8);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const cx = sgn * L.clipX;

      const collar = markNamedPart(makeMesh(`clip_collar_${tag}`, clipCollarGeo, matMetal));
      collar.rotation.z = Math.PI * 0.5;
      collar.position.set(cx, L.barY, L.barZ);
      animGroup.add(collar);

      const backJaw = makeMesh(`clip_jaw_back_${tag}`, jawGeo, matIron);
      backJaw.position.set(cx, L.barY - 0.025 * S, L.barZ - 0.0042 * S);
      const backPad = makeMesh(`clip_pad_back_${tag}`, padGeo, matRubber);
      backPad.position.set(cx, L.barY - 0.039 * S, L.barZ - 0.0014 * S);
      const hingePin = makeMesh(`clip_pin_${tag}`, springPinGeo, matMetal);
      hingePin.rotation.z = Math.PI * 0.5;
      hingePin.position.set(cx, L.barY - 0.016 * S, L.barZ);
      animGroup.add(backJaw, backPad, hingePin);

      const clipPivot = markNamedPart(mountPivotAtLocal(`clip_${tag}_pivot`, animGroup, [cx, L.barY - 0.016 * S, L.barZ + 0.002 * S], {
        role: 'clip_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-28, 0] }
      }));
      const frontJaw = makeMesh(`clip_jaw_front_${tag}`, jawGeo, matMetal);
      frontJaw.position.set(0, -0.009 * S, 0.0030 * S);
      const frontPad = makeMesh(`clip_pad_front_${tag}`, padGeo, matRubber);
      frontPad.position.set(0, -0.023 * S, 0.0004 * S);
      clipPivot.add(frontJaw, frontPad);
    }

    clipCollarGeo.dispose();
    jawGeo.dispose();
    padGeo.dispose();
    springPinGeo.dispose();
  }

  // Sockets & Analytical Colliders
  addSocket('hook_hang', hookOffset, [0, L.hookApexY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status'],
    provides: 'prop_small'
  });
  addSocket('garment_shoulder', animGroup, [0, L.crownY + L.crownH * 0.5, 0], [0, 0, 0], {
    accepts: ['cape_gear', 'prop_small']
  });
  addSocket('trouser_bar', animGroup, [0, L.barY, L.barZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_hanger_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(hookOffset, {
    name: 'col_hanger_hook',
    type: 'capsule',
    parentNode: hookOffset,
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