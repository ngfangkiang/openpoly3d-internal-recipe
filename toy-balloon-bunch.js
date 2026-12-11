// Asset: toy_balloon_bunch | Pack: holiday | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Festive Toy Balloon Bunch with Weighted Gift Plinth, Tethered Ribbons, Hero Star Foil & Fairy LEDs
// Rig: static_diorama (zeroed balloon_cluster_pivot sway) | Alignment: auto-bottom | Front: +Z

export const meta = {
  id: 'toy_balloon_bunch',
  name: 'Toy Balloon Bunch',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'festive_decor', 'night_glow_toggle', 'customizable_colorway'],
  sceneTags: ['holiday', 'party', 'toy', 'balloon', 'festive', 'gift', 'prop', 'carnival'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown center above the balloon bouquet for floating confetti or status VFX',
    front_entry: 'Front face of the weighted gift plinth for greeting cards or mini-prop attachments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'carnival_pop',
      options: ['carnival_pop', 'pastel_macaron', 'midnight_gala']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    balloonCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 2
    },
    hasStarFoil: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    bouquetHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.15,
      max: 1.85,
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
      label: 'Carnival Pop Bunch',
      values: { colorway: 'carnival_pop', accentColor: '', balloonCount: 5, hasStarFoil: true, bouquetHeight: 1.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Pastel Trio',
      values: { colorway: 'pastel_macaron', accentColor: '', balloonCount: 3, hasStarFoil: false, bouquetHeight: 1.15, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Parade Bouquet',
      values: { colorway: 'carnival_pop', accentColor: '#FFCA3A', balloonCount: 7, hasStarFoil: true, bouquetHeight: 1.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Fairy Glow',
      values: { colorway: 'midnight_gala', accentColor: '#00E5FF', balloonCount: 5, hasStarFoil: true, bouquetHeight: 1.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Macaron Seven-Cluster',
      values: { colorway: 'pastel_macaron', accentColor: '#FF3B6B', balloonCount: 7, hasStarFoil: false, bouquetHeight: 1.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'festive_gift_box_stack',
    'carnival_pinwheel_stand',
    'party_bunting_arch',
    'toy_confetti_cannon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg, rand,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['carnival_pop', 'pastel_macaron', 'midnight_gala'], 'carnival_pop');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rawCount = clampInt(options.balloonCount, 3, 7, 5);
  const balloonCount = rawCount <= 3 ? 3 : rawCount >= 7 ? 7 : 5;
  const hasStarFoil = options.hasStarFoil !== undefined ? Boolean(options.hasStarFoil) : true;
  const bouquetHeight = clamp(options.bouquetHeight, 1.15, 1.85, 1.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, balloonCount, hasStarFoil, bouquetHeight, nightMode, scale: scaleVal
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
    carnival_pop: {
      box: '#FFF3DF',
      ribbon: '#D93B4E',
      balloonA: '#E84258',
      balloonB: '#2F88E8',
      balloonC: '#F6B93B',
      foil: '#F4C44E',
      brass: '#D4A24C',
      string: '#F5EFE6',
      led: '#FF9E2C'
    },
    pastel_macaron: {
      box: '#F8ECF2',
      ribbon: '#F08CA8',
      balloonA: '#FF9EB5',
      balloonB: '#8ED6E6',
      balloonC: '#FFE08A',
      foil: '#F5D08A',
      brass: '#D8B268',
      string: '#FFF9F0',
      led: '#FF8A80'
    },
    midnight_gala: {
      box: '#2B3245',
      ribbon: '#D4A24C',
      balloonA: '#3A5BA0',
      balloonB: '#8E44AD',
      balloonC: '#E6B84C',
      foil: '#E8C468',
      brass: '#D4A24C',
      string: '#D6DCE6',
      led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.carnival_pop;
  const ledHex = resolveHex(accentColor, pal.led);
  const foilHex = resolveHex(accentColor, pal.foil);

  const S = scaleVal;
  const footH = 0.022 * S;
  const baseW = 0.28 * S;
  const baseH = 0.21 * S;
  const baseD = 0.28 * S;
  const baseBottomY = footH - 0.006 * S;
  const baseTopY = baseBottomY + baseH;
  const lidH = 0.044 * S;
  const lidTopY = baseTopY + lidH - 0.006 * S;
  const ringAnchorY = lidTopY + 0.036 * S;
  const bouquetH = bouquetHeight * S;
  const stemH = Math.max(0.54 * S, bouquetH - ringAnchorY - 0.34 * S);
  const rString = 0.0042 * S;
  const rLed = 0.0115 * S;
  const topSocketY = ringAnchorY + stemH + (hasStarFoil ? 0.37 * S : 0.34 * S);

  const L = strictLayout({
    S, footH, baseW, baseH, baseD, baseBottomY, baseTopY, lidH, lidTopY,
    ringAnchorY, bouquetH, stemH, rString, rLed, topSocketY,
    balloonCount, hasStarFoil: hasStarFoil ? 1 : 0
  });

  const matBox = makeMat('mat_weight_box', 'cloth_accent', {
    color: pal.box, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.35
  });
  const matRibbon = makeMat('mat_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.46, metalness: 0.06
  });
  const matBrass = makeMat('mat_brass_ring', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matString = makeMat('mat_string', 'secondary_trim', {
    color: pal.string, roughness: 0.62, metalness: 0.02
  });
  const matBalloonA = makeMat('mat_balloon_a', 'primary_surface', {
    color: pal.balloonA, roughness: 0.14, metalness: 0.06,
    clearcoat: 0.85, clearcoatRoughness: 0.12, hdrClearcoat: 0.95
  });
  const matBalloonB = makeMat('mat_balloon_b', 'secondary_trim', {
    color: pal.balloonB, roughness: 0.14, metalness: 0.06,
    clearcoat: 0.85, clearcoatRoughness: 0.12, hdrClearcoat: 0.95
  });
  const matBalloonC = makeMat('mat_balloon_c', 'organic_skin', {
    color: pal.balloonC, roughness: 0.15, metalness: 0.06,
    clearcoat: 0.85, clearcoatRoughness: 0.12, hdrClearcoat: 0.95
  });
  const matFoil = makeMat('mat_foil_star', 'metal_hardware', {
    color: foilHex, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92,
    clearcoat: 0.6, clearcoatRoughness: 0.14
  });
  const matLed = makeMat('mat_fairy_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.carnival_pop;
    const gLed = rHex(applied.accentColor, p.led);
    const gFoil = rHex(applied.accentColor, p.foil);
    if (matByName.mat_weight_box) matByName.mat_weight_box.color.set(p.box);
    if (matByName.mat_ribbon) matByName.mat_ribbon.color.set(p.ribbon);
    if (matByName.mat_brass_ring) matByName.mat_brass_ring.color.set(p.brass);
    if (matByName.mat_string) matByName.mat_string.color.set(p.string);
    if (matByName.mat_balloon_a) matByName.mat_balloon_a.color.set(p.balloonA);
    if (matByName.mat_balloon_b) matByName.mat_balloon_b.color.set(p.balloonB);
    if (matByName.mat_balloon_c) matByName.mat_balloon_c.color.set(p.balloonC);
    if (matByName.mat_foil_star) matByName.mat_foil_star.color.set(gFoil);
    if (matByName.mat_fairy_led) {
      matByName.mat_fairy_led.color.set(gLed);
      setDayEmissive(matByName.mat_fairy_led, gLed, 0.18);
      setNightEmissive(matByName.mat_fairy_led, gLed, 1.45);
    }
  });

  // ---- 1. Weighted Festive Gift-Box Plinth (Grounded y = 0) ----
  const baseGroup = makeGroup('weight_base_group');
  animGroup.add(baseGroup);

  const footGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.028 * S, L.footH * 0.45], [0.024 * S, L.footH], [0, L.footH]
  ], lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`weight_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.baseW * 0.36), 0, sz * (L.baseD * 0.36));
      baseGroup.add(foot);
    }
  }
  footGeo.dispose();

  const smoothVal = roleProfile.smoothness || 2.35;
  const boxGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.022 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.96
  });
  const boxMesh = markNamedPart(makeMesh('weight_gift_box', boxGeo, matBox));
  boxMesh.position.set(0, L.baseBottomY + L.baseH * 0.5, 0);
  baseGroup.add(boxMesh);
  boxGeo.dispose();

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 1.08, L.lidH, L.baseD * 1.08, 0.014 * S, {
    segments: 2, smoothness: smoothVal
  }));
  const lidMesh = markNamedPart(makeMesh('weight_gift_lid', lidGeo, matBox));
  lidMesh.position.set(0, L.baseTopY + L.lidH * 0.5 - 0.006 * S, 0);
  baseGroup.add(lidMesh);
  lidGeo.dispose();

  const bandXGeo = makeRoundedBox(0.044 * S, L.baseH + L.lidH + 0.008 * S, L.baseD * 1.115, 0.008 * S, 1, 2.6);
  const bandX = makeMesh('weight_ribbon_band_z', bandXGeo, matRibbon);
  bandX.position.set(0, L.baseBottomY + (L.baseH + L.lidH) * 0.5 - 0.002 * S, 0);
  baseGroup.add(bandX);
  bandXGeo.dispose();

  const bandZGeo = makeRoundedBox(L.baseW * 1.115, L.baseH + L.lidH + 0.002 * S, 0.044 * S, 0.008 * S, 1, 2.6);
  const bandZ = makeMesh('weight_ribbon_band_x', bandZGeo, matRibbon);
  bandZ.position.set(0, L.baseBottomY + (L.baseH + L.lidH) * 0.5 - 0.005 * S, 0);
  baseGroup.add(bandZ);
  bandZGeo.dispose();

  const matTagDecal = makeCanvasDecal('mat_gift_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFDF7';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#D93B4E';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PARTY!', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.04 });
  mountSurfaceDecal('weight_front_tag', boxMesh, matTagDecal, [0.115 * S, 0.056 * S], {
    face: '+z',
    offsetUV: [0.068 * S, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: baseGroup
  });

  // Sculpted Gift Bow + Brass Anchor Ring
  for (const [bIdx, sgn] of [[-1, -1], [1, 1]].entries()) {
    const loopPts = [
      [0, L.lidTopY + 0.006 * S, 0],
      [sgn * 0.048 * S, L.lidTopY + 0.058 * S, 0.018 * S],
      [sgn * 0.095 * S, L.lidTopY + 0.042 * S, 0],
      [sgn * 0.056 * S, L.lidTopY + 0.008 * S, -0.016 * S],
      [0, L.lidTopY + 0.006 * S, 0]
    ];
    const loopGeo = makeTaperedTube(loopPts, [0.011 * S, 0.020 * S, 0.022 * S, 0.016 * S, 0.010 * S], lodSeg(14, 10), 8, {
      profile: 'ribbon', aspect: 0.42, normalHint: [0, 0, 1]
    });
    const loopMesh = makeMesh(`weight_bow_loop_${bIdx + 1}`, loopGeo, matRibbon);
    baseGroup.add(loopMesh);
    loopGeo.dispose();

    const tailPts = [
      [sgn * 0.012 * S, L.lidTopY + 0.008 * S, 0.014 * S],
      [sgn * 0.052 * S, L.lidTopY + 0.006 * S, 0.078 * S],
      [sgn * 0.088 * S, L.lidTopY - 0.018 * S, 0.125 * S]
    ];
    const tailGeo = makeTaperedTube(tailPts, [0.012 * S, 0.014 * S, 0.016 * S], lodSeg(10, 8), 6, {
      profile: 'ribbon', aspect: 0.35, normalHint: [0, 1, 0]
    });
    const tailMesh = makeMesh(`weight_bow_tail_${bIdx + 1}`, tailGeo, matRibbon);
    baseGroup.add(tailMesh);
    tailGeo.dispose();
  }

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.032 * S, 0.018 * S], [0.020 * S, 0.026 * S], [0, 0.026 * S]
  ], lodSeg(14, 10)));
  const anchorCollar = markNamedPart(makeMesh('weight_anchor_collar', collarGeo, matBrass));
  anchorCollar.position.set(0, L.lidTopY - 0.004 * S, 0);
  baseGroup.add(anchorCollar);
  collarGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.0065 * S, 8, lodSeg(16, 12));
  const anchorRing = markNamedPart(makeMesh('weight_anchor_ring', ringGeo, matBrass));
  anchorRing.position.set(0, L.ringAnchorY, 0);
  baseGroup.add(anchorRing);
  ringGeo.dispose();

  // ---- 2. Balloon Cluster Pivot (Zeroed Rest Pose + Gentle Sway Metadata) ----
  const clusterPivot = markNamedPart(mountPivotAtLocal('balloon_cluster_pivot', animGroup, [0, L.ringAnchorY, 0], {
    role: 'canopy_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-12, 12], z: [-12, 12] },
    idleMotion: { swayAmpDeg: 4.5, swayHz: 0.65 }
  }));

  // Shared watertight teardrop vinyl latex balloon builder (local y = 0 at tied neck lip)
  const buildLatexBalloonGeo = (rMax) => {
    const h = rMax * 2.38;
    const pts = [
      [0, 0],
      [rMax * 0.14, 0],
      [rMax * 0.075, h * 0.045],
      [rMax * 0.16, h * 0.09],
      [rMax * 0.42, h * 0.19],
      [rMax * 0.76, h * 0.34],
      [rMax * 0.96, h * 0.52],
      [rMax * 1.00, h * 0.66],
      [rMax * 0.91, h * 0.80],
      [rMax * 0.68, h * 0.91],
      [rMax * 0.34, h * 0.98],
      [0, h]
    ];
    return makeLatheProfile(pts, lodSeg(18, 12));
  };

  // Sculpted 5-point plump metallic Mylar Star Foil Balloon (local y = 0 at neck valve)
  const buildStarFoilGeo = (rOuter) => {
    const pts2D = [];
    const rInner = rOuter * 0.48;
    for (let i = 0; i < 10; i++) {
      const a = Math.PI * 0.5 + (i * Math.PI) / 5;
      const r = i % 2 === 0 ? rOuter : rInner;
      pts2D.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    return bakeConvexEdgeHighlight(makeBeveledExtrude(pts2D, rOuter * 0.28, rOuter * 0.16, {
      axis: 'z',
      cornerRadius: rOuter * 0.09,
      cornerSegments: 2,
      bevelSegments: 2,
      smoothBevel: true
    }));
  };

  const knotCollarGeo = new THREE.TorusGeometry(0.015 * S, 0.0052 * S, 6, 10);
  const ledGeo = new THREE.SphereGeometry(L.rLed, 8, 6);

  const balloonMats = [matBalloonA, matBalloonB, matBalloonC];
  const allSlots = [
    { id: 'hero_top', pos: [0, L.stemH + 0.14 * S, 0], r: 0.172 * S, matIdx: 0, tilt: [0.03, 0.10, -0.04], isHero: true },
    { id: 'mid_l', pos: [-0.25 * S, L.stemH - 0.12 * S, 0.09 * S], r: 0.155 * S, matIdx: 1, tilt: [0.08, 0.25, 0.20], isHero: false },
    { id: 'mid_r', pos: [0.25 * S, L.stemH - 0.10 * S, -0.07 * S], r: 0.155 * S, matIdx: 2, tilt: [-0.07, -0.22, -0.19], isHero: false },
    { id: 'front_c', pos: [0.06 * S, L.stemH - 0.14 * S, 0.25 * S], r: 0.148 * S, matIdx: 0, tilt: [0.19, 0.14, -0.05], isHero: false },
    { id: 'back_c', pos: [-0.07 * S, L.stemH - 0.15 * S, -0.25 * S], r: 0.148 * S, matIdx: 1, tilt: [-0.18, -0.15, 0.06], isHero: false },
    { id: 'low_bl', pos: [-0.29 * S, L.stemH - 0.34 * S, -0.15 * S], r: 0.140 * S, matIdx: 2, tilt: [-0.12, 0.30, 0.24], isHero: false },
    { id: 'low_fr', pos: [0.29 * S, L.stemH - 0.35 * S, 0.16 * S], r: 0.140 * S, matIdx: 0, tilt: [0.14, -0.28, -0.23], isHero: false }
  ];

  const activeSlots = allSlots.slice(0, L.balloonCount);

  for (const [idx, slot] of activeSlots.entries()) {
    const bx = slot.pos[0];
    const by = slot.pos[1];
    const bz = slot.pos[2];
    const neckY = by - (slot.isHero && hasStarFoil ? 0.165 * S : slot.r * 1.18);

    // Curved string physically bridging brass anchor ring (y = -0.01*S) to balloon neck (+0.018*S embed)
    const bowX = bx * 0.44 + (rand() - 0.5) * 0.035 * S;
    const bowZ = bz * 0.44 + (rand() - 0.5) * 0.035 * S;
    const midY = neckY * 0.52;
    const strPts = [
      [0, -0.010 * S, 0],
      [bowX * 0.45, midY * 0.52, bowZ * 0.45],
      [bowX, midY, bowZ],
      [bx * 0.84, neckY * 0.82, bz * 0.84],
      [bx, neckY + 0.018 * S, bz]
    ];
    const strGeo = makeTaperedTube(strPts, L.rString, lodSeg(14, 10), 6);
    const strMesh = makeMesh(`balloon_string_${slot.id}`, strGeo, matString, false);
    clusterPivot.add(strMesh);
    strGeo.dispose();

    // Threaded fairy-light LED beads along each string (strictly touching string centerline, zero floating)
    for (const [li, pt] of [strPts[2], strPts[3]].entries()) {
      const led = makeMesh(`balloon_led_${slot.id}_${li + 1}`, ledGeo, matLed, false);
      led.position.set(pt[0], pt[1], pt[2]);
      clusterPivot.add(led);
    }

    // Neck tie collar wrapping balloon stem
    const collar = makeMesh(`balloon_knot_${slot.id}`, knotCollarGeo, matRibbon);
    collar.rotation.x = Math.PI * 0.5;
    collar.position.set(bx, neckY + 0.012 * S, bz);
    clusterPivot.add(collar);

    // Balloon body
    if (slot.isHero && hasStarFoil) {
      const rStar = 0.215 * S;
      const starGeo = buildStarFoilGeo(rStar);
      const starMesh = markNamedPart(makeMesh('hero_star_foil_balloon', starGeo, matFoil));
      starMesh.position.set(bx, by + 0.035 * S, bz);
      starMesh.rotation.set(slot.tilt[0], slot.tilt[1], slot.tilt[2]);
      clusterPivot.add(starMesh);
      starGeo.dispose();

      // Foil inflation valve stem bridging neck knot into star base
      const valveGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.018 * S, 0.055 * S], [0, 0.055 * S]
      ], 10);
      const valveMesh = makeMesh('hero_star_valve', valveGeo, matFoil);
      valveMesh.position.set(bx, neckY + 0.005 * S, bz);
      clusterPivot.add(valveMesh);
      valveGeo.dispose();
    } else {
      const bMat = balloonMats[slot.matIdx % balloonMats.length];
      const bGeo = buildLatexBalloonGeo(slot.r);
      const bMesh = markNamedPart(makeMesh(`balloon_body_${slot.id}`, bGeo, bMat));
      bMesh.position.set(bx, neckY, bz);
      bMesh.rotation.set(slot.tilt[0], slot.tilt[1] + idx * 0.35, slot.tilt[2]);
      clusterPivot.add(bMesh);
      bGeo.dispose();
    }
  }

  knotCollarGeo.dispose();
  ledGeo.dispose();

  // Curling Party Streamer Ribbons anchored inside brass ring hub when hero star foil is active
  if (hasStarFoil) {
    for (let si = 0; si < 3; si++) {
      const baseAng = (si * Math.PI * 2) / 3 + 0.4;
      const curlPts = [];
      for (let k = 0; k <= 10; k++) {
        const u = k / 10;
        const rad = (0.016 + u * 0.068) * S;
        const ang = baseAng + u * Math.PI * 2.6;
        const yOff = -0.004 * S + u * 0.24 * S - Math.pow(u, 2.2) * 0.08 * S;
        curlPts.push([Math.cos(ang) * rad, yOff, Math.sin(ang) * rad]);
      }
      const curlGeo = makeTaperedTube(curlPts, 0.0072 * S, lodSeg(16, 10), 6, {
        profile: 'ribbon', aspect: 0.32, normalHint: [0, 1, 0]
      });
      const curlMesh = makeMesh(`party_streamer_curl_${si + 1}`, curlGeo, si % 2 === 0 ? matRibbon : matFoil, false);
      clusterPivot.add(curlMesh);
      curlGeo.dispose();
    }
  }

  // ---- 3. Standard Sockets & Analytical Colliders ----
  addSocket('top_stack', clusterPivot, [0, L.topSocketY - L.ringAnchorY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('front_entry', animGroup, [0, L.baseBottomY + L.baseH * 0.5, L.baseD * 0.5 + 0.015 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseGroup, {
    name: 'col_weight_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(clusterPivot, {
    name: 'col_balloon_canopy',
    type: 'sphere',
    parentNode: clusterPivot,
    layer: 'prop'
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