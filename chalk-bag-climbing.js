// Asset: chalk_bag_climbing | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Sculpted hollow climbing chalk bag with fleece collar, chalk mound, hinged dust flap,
// rear zippered gear pocket, wooden bouldering brush, anodized carabiner, and waist belt.

export const meta = {
  id: 'chalk_bag_climbing',
  name: 'Climbing Chalk Bag',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'climbing_gear', 'customizable_colorway'],
  sceneTags: ['climbing', 'bouldering', 'chalk_bag', 'camping', 'outdoor', 'gear', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside fleece-lined chalk cavity for chalk ball or magnesium powder',
    top_stack: 'Top center of closed dust flap for small climbing accessories',
    slot_1: 'Side elastic brush loop for bouldering brush or finger tape'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'canyon_terracotta',
      options: ['canyon_terracotta', 'alpine_cobalt', 'pine_granite']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bagProfile: {
      type: 'select',
      group: 'proportion',
      default: 'classic_crag',
      options: ['compact_sport', 'classic_crag', 'boulder_bucket']
    },
    hasBrushAndCarabiner: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.65,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Canyon Crag Chalk Bag',
      values: { colorway: 'canyon_terracotta', accentColor: '', bagProfile: 'classic_crag', hasBrushAndCarabiner: true, openAmount: 0.65, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Sport Chalk Bag',
      values: { colorway: 'alpine_cobalt', accentColor: '', bagProfile: 'compact_sport', hasBrushAndCarabiner: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Boulder Bucket',
      values: { colorway: 'pine_granite', accentColor: '', bagProfile: 'boulder_bucket', hasBrushAndCarabiner: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Bivouac Chalk Bag',
      values: { colorway: 'alpine_cobalt', accentColor: '#00E5FF', bagProfile: 'classic_crag', hasBrushAndCarabiner: true, openAmount: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Minimalist Boulder Bucket',
      values: { colorway: 'pine_granite', accentColor: '#FF9E2C', bagProfile: 'boulder_bucket', hasBrushAndCarabiner: false, openAmount: 0.25, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'climbing_quickdraw_set',
    'bouldering_crash_pad',
    'coiled_climbing_rope',
    'insulated_camp_flask'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['canyon_terracotta', 'alpine_cobalt', 'pine_granite'], 'canyon_terracotta');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bagProfile = pick(options.bagProfile, ['compact_sport', 'classic_crag', 'boulder_bucket'], 'classic_crag');
  const hasBrushAndCarabiner = options.hasBrushAndCarabiner !== undefined ? Boolean(options.hasBrushAndCarabiner) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bagProfile, hasBrushAndCarabiner, openAmount, nightMode, scale: scaleVal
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
    canyon_terracotta: { canvas: '#C8553D', boot: '#4A3328', fleece: '#2B2F36', strap: '#353B45', carabiner: '#D4A24C', beacon: '#FF9E2C' },
    alpine_cobalt:     { canvas: '#2F6FD6', boot: '#2C3748', fleece: '#1F242D', strap: '#2A303A', carabiner: '#E05A47', beacon: '#00E5FF' },
    pine_granite:      { canvas: '#3B7A57', boot: '#524438', fleece: '#262A30', strap: '#3A3E44', carabiner: '#C28E42', beacon: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.canyon_terracotta;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const PROFILES = {
    compact_sport:  { h: 0.22, rBot: 0.078, rBelly: 0.086, rRim: 0.073 },
    classic_crag:   { h: 0.26, rBot: 0.092, rBelly: 0.104, rRim: 0.088 },
    boulder_bucket: { h: 0.29, rBot: 0.124, rBelly: 0.136, rRim: 0.116 }
  };
  const prof = PROFILES[bagProfile] || PROFILES.classic_crag;

  const S = scaleVal;
  const bagH = prof.h * S;
  const rBot = prof.rBot * S;
  const rBelly = prof.rBelly * S;
  const rRim = prof.rRim * S;
  const basePadH = 0.022 * S;
  const rimThick = 0.013 * S;
  const rimY = bagH;
  const rFlap = rRim + 0.007 * S;
  const flapThick = 0.018 * S;
  const beltLoopX = rBelly * 0.44;
  const beltLoopY = bagH * 0.62;

  const L = strictLayout({
    S, bagH, rBot, rBelly, rRim, basePadH, rimThick, rimY, rFlap, flapThick, beltLoopX, beltLoopY
  });

  const matCanvas = makeMat('mat_chalk_canvas', 'primary_surface', {
    color: pal.canvas, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', aoMode: 'warm',
    weathering: roleProfile.weatheringPreset
  });
  const matBoot = makeMat('mat_chalk_boot', 'secondary_trim', {
    color: pal.boot, roughness: 0.72, metalness: 0.04,
    microTexture: true, microKind: 'leather', aoMode: 'warm'
  });
  const matFleece = makeMat('mat_chalk_fleece', 'cloth_accent', {
    color: pal.fleece, roughness: 0.92, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matChalk = makeMat('mat_chalk_powder', 'stone_mineral', {
    color: '#F4F6F8', roughness: 0.92, metalness: 0.0,
    microTexture: true, microKind: 'stone'
  });
  const matStrap = makeMat('mat_chalk_strap', 'secondary_trim', {
    color: pal.strap, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'cloth'
  });
  const matWood = makeMat('mat_brush_wood', 'wood_natural', {
    color: '#B88450', roughness: 0.70, metalness: 0.02,
    microTexture: true, microKind: 'wood', aoMode: 'warm'
  });
  const matBristle = makeMat('mat_brush_bristle', 'cloth_accent', {
    color: '#2A2522', roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matMetal = makeMat('mat_chalk_carabiner', 'metal_hardware', {
    color: pal.carabiner, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_chalk_steel', 'metal_hardware', {
    color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBuckle = makeMat('mat_chalk_buckle', 'metal_hardware', {
    color: '#2E343D', roughness: 0.38, metalness: 0.28, hdrMetalness: 0.45
  });
  const matBeacon = makeMat('mat_chalk_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.14,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.canyon_terracotta;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_chalk_canvas) matByName.mat_chalk_canvas.color.set(p.canvas);
    if (matByName.mat_chalk_boot) matByName.mat_chalk_boot.color.set(p.boot);
    if (matByName.mat_chalk_fleece) matByName.mat_chalk_fleece.color.set(p.fleece);
    if (matByName.mat_chalk_strap) matByName.mat_chalk_strap.color.set(p.strap);
    if (matByName.mat_chalk_carabiner) matByName.mat_chalk_carabiner.color.set(p.carabiner);
    if (matByName.mat_chalk_beacon) {
      matByName.mat_chalk_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_chalk_beacon, bHex, 0.14);
      setNightEmissive(matByName.mat_chalk_beacon, bHex, 1.35);
    }
  });

  const segRad = lodSeg(24, 14);

  // 1. Primary Hollow Sculpted Chalk Bag Body (Watertight Double-Walled Lathe)
  const bodyProfile = [
    [0, L.basePadH * 0.45],
    [L.rBot * 0.96, L.basePadH * 0.45],
    [L.rBot, L.basePadH * 1.1],
    [L.rBelly * 0.99, L.bagH * 0.28],
    [L.rBelly, L.bagH * 0.48],
    [L.rBelly * 0.96, L.bagH * 0.68],
    [L.rRim * 1.02, L.bagH * 0.86],
    [L.rRim, L.bagH - L.rimThick * 0.45],
    [L.rRim - L.rimThick * 0.45, L.bagH],
    [L.rRim - L.rimThick * 0.95, L.bagH - L.rimThick * 0.4],
    [L.rRim - L.rimThick * 1.05, L.bagH * 0.72],
    [L.rBot - L.rimThick * 1.15, L.basePadH + 0.022 * S],
    [0, L.basePadH + 0.022 * S]
  ];
  const bodyGeo = makeLatheProfile(bodyProfile, segRad);
  const bodyMesh = markNamedPart(makeMesh('chalk_bag_body', bodyGeo, matCanvas));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 2. Reinforced Ballistic Base Boot (Stepped +0.0055*S proud to prevent coplanar Z-fighting)
  const bootGeo = makeLatheProfile([
    [0, 0],
    [L.rBot * 0.92, 0],
    [L.rBot + 0.0055 * S, 0.008 * S],
    [L.rBot + 0.006 * S, L.basePadH * 1.25],
    [L.rBelly + 0.0055 * S, L.bagH * 0.24],
    [L.rBelly * 0.99 + 0.0045 * S, L.bagH * 0.27],
    [L.rBelly * 0.92, L.bagH * 0.27],
    [0, L.bagH * 0.14]
  ], segRad);
  const bootMesh = markNamedPart(makeMesh('chalk_bag_base_boot', bootGeo, matBoot));
  animGroup.add(bootMesh);
  bootGeo.dispose();

  // 3. Stiffened Fleece Mouth Collar & Inner Liner
  const collarGeo = new THREE.TorusGeometry(L.rRim - L.rimThick * 0.48, L.rimThick * 0.66, lodSeg(10, 8), segRad);
  const collarMesh = markNamedPart(makeMesh('chalk_bag_fleece_collar', collarGeo, matFleece));
  collarMesh.rotation.x = Math.PI * 0.5;
  collarMesh.position.set(0, L.bagH - L.rimThick * 0.18, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const linerGeo = makeLatheProfile([
    [0, L.basePadH + 0.026 * S],
    [L.rBot - L.rimThick * 1.38, L.basePadH + 0.028 * S],
    [L.rRim - L.rimThick * 1.28, L.bagH * 0.86],
    [L.rRim - L.rimThick * 1.05, L.bagH * 0.93],
    [L.rRim - L.rimThick * 1.48, L.bagH * 0.86],
    [L.rBot - L.rimThick * 1.60, L.basePadH + 0.032 * S],
    [0, L.basePadH + 0.032 * S]
  ], segRad);
  const linerMesh = makeMesh('chalk_bag_fleece_liner', linerGeo, matFleece);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // 4. Sculpted Magnesium Chalk Mound, Chalk Ball & Chunks Inside Cavity
  const chalkMoundGeo = makeSmoothBlob(L.rRim * 0.72, {
    wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.09, freq: 3.2,
    scaleX: 1.04, scaleY: 0.44, scaleZ: 1.02, seed: 11
  });
  const chalkMound = markNamedPart(makeMesh('chalk_powder_mound', chalkMoundGeo, matChalk));
  chalkMound.position.set(0, L.bagH * 0.50, 0);
  animGroup.add(chalkMound);
  chalkMoundGeo.dispose();

  const chalkBallGeo = makeSmoothBlob(L.rRim * 0.36, {
    wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.06, freq: 2.8,
    scaleX: 1.08, scaleY: 0.88, scaleZ: 0.98, seed: 23
  });
  const chalkBall = markNamedPart(makeMesh('chalk_ball_core', chalkBallGeo, matChalk));
  chalkBall.position.set(-L.rRim * 0.16, L.bagH * 0.62, L.rRim * 0.10);
  animGroup.add(chalkBall);
  chalkBallGeo.dispose();

  const chunkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.015 * S, 0)));
  for (const [ci, cx, cy, cz] of [
    [1, 0.24, 0.59, -0.14],
    [2, 0.12, 0.61, 0.22],
    [3, -0.26, 0.57, -0.18]
  ]) {
    const chunk = makeMesh(`chalk_chunk_${ci}`, chunkGeo, matChalk);
    chunk.position.set(cx * L.rRim, L.bagH * cy, cz * L.rRim);
    chunk.rotation.set(0.5 * ci, 0.9 * ci, 0.3 * ci);
    animGroup.add(chunk);
  }
  chunkGeo.dispose();

  // 5. Drawstring Channel Cord, Eyelets, Spring Cord-Lock & Glowing Toggle Bead
  const rCordRing = L.rRim + 0.0055 * S;
  const cordY = L.bagH - L.rimThick * 1.55;
  const cordPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    cordPts.push([Math.sin(a) * rCordRing, cordY, Math.cos(a) * rCordRing]);
  }
  const cordGeo = makeTaperedTube(cordPts, 0.0042 * S, lodSeg(24, 16), 7, { closed: true });
  const cordMesh = markNamedPart(makeMesh('chalk_drawstring_cord', cordGeo, matStrap));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const exitAng = 0.62;
  const exitX = Math.sin(exitAng) * (L.rRim + 0.004 * S);
  const exitZ = Math.cos(exitAng) * (L.rRim + 0.004 * S);
  const eyeletGeo = new THREE.TorusGeometry(0.0075 * S, 0.0024 * S, 7, 12);
  for (const [ei, off] of [[1, -0.009 * S], [2, 0.009 * S]]) {
    const a = exitAng + off / L.rRim;
    const eyelet = makeMesh(`chalk_eyelets_${ei}`, eyeletGeo, matMetal);
    eyelet.position.set(Math.sin(a) * (L.rRim + 0.004 * S), cordY, Math.cos(a) * (L.rRim + 0.004 * S));
    eyelet.rotation.y = a;
    animGroup.add(eyelet);
  }
  eyeletGeo.dispose();

  const tailPts = [
    [exitX, cordY, exitZ],
    [exitX * 1.18, cordY - 0.022 * S, exitZ * 1.18],
    [exitX * 1.24, cordY - 0.052 * S, exitZ * 1.22],
    [exitX * 1.20, cordY - 0.078 * S, exitZ * 1.18]
  ];
  const tailCordGeo = makeTaperedTube(tailPts, 0.0038 * S, 10, 6);
  const tailCord = makeMesh('chalk_drawstring_tail', tailCordGeo, matStrap);
  animGroup.add(tailCord);
  tailCordGeo.dispose();

  const cordLockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.022 * S, 0.016 * S, 0.005 * S, 2, 2.4));
  const cordLock = markNamedPart(makeMesh('chalk_cord_lock', cordLockGeo, matBuckle));
  cordLock.position.set(exitX * 1.22, cordY - 0.036 * S, exitZ * 1.20);
  cordLock.rotation.set(0.18, exitAng, 0);
  animGroup.add(cordLock);
  cordLockGeo.dispose();

  const toggleGeo = makeLatheProfile([
    [0, -0.011 * S], [0.008 * S, -0.009 * S], [0.011 * S, 0],
    [0.008 * S, 0.009 * S], [0, 0.011 * S]
  ], 12);
  const toggleMesh = markNamedPart(makeMesh('chalk_cord_toggle', toggleGeo, matBeacon, false));
  toggleMesh.position.set(exitX * 1.20, cordY - 0.078 * S, exitZ * 1.18);
  animGroup.add(toggleMesh);
  toggleGeo.dispose();

  // 6. Front Woven Mountain Crest Patch Decal
  const matPatchDecal = makeCanvasDecal('mat_chalk_patch_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242933';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8D5B7';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.moveTo(32, 82);
    ctx2d.lineTo(94, 26);
    ctx2d.lineTo(148, 82);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.beginPath();
    ctx2d.moveTo(116, 82);
    ctx2d.lineTo(172, 34);
    ctx2d.lineTo(224, 82);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CRAG PRO', w * 0.5, h * 0.80, w - 40);
  }, { width: 256, height: 128, roughness: 0.78, metalness: 0.04 });
  mountSurfaceDecal('chalk_front_patch', bodyMesh, matPatchDecal, [L.rBelly * 1.05, L.bagH * 0.25], {
    face: '+z',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 7. Back-3/4 Polish: Rear Zippered Gear Pocket & Twin Webbing Belt Loops
  const pocketW = L.rBelly * 1.12;
  const pocketH = L.bagH * 0.34;
  const pocketD = 0.024 * S;
  const pocketGeo = makeRoundedBox(pocketW, pocketH, pocketD, 0.008 * S, 2, 2.3);
  const pocketMesh = markNamedPart(makeMesh('chalk_rear_pocket', pocketGeo, matBoot));
  pocketMesh.position.set(0, L.bagH * 0.38, -(L.rBelly - 0.004 * S));
  animGroup.add(pocketMesh);
  pocketGeo.dispose();

  const zipTrackGeo = bakeConvexEdgeHighlight(makeRoundedBox(pocketW * 0.86, 0.009 * S, 0.008 * S, 0.002 * S, 1, 2.6));
  const zipTrack = makeMesh('chalk_zipper_track', zipTrackGeo, matSteel);
  zipTrack.position.set(0, L.bagH * 0.38 + pocketH * 0.34, -(L.rBelly + pocketD * 0.5 - 0.002 * S));
  animGroup.add(zipTrack);
  zipTrackGeo.dispose();

  const zipPullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.006 * S, 0.004 * S], [0.006 * S, 0.004 * S], [0.008 * S, -0.022 * S], [-0.008 * S, -0.022 * S]],
    0.005 * S, 0.0015 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }
  ));
  const zipPull = makeMesh('chalk_zipper_pull', zipPullGeo, matMetal);
  zipPull.position.set(pocketW * 0.28, L.bagH * 0.38 + pocketH * 0.32, -(L.rBelly + pocketD * 0.5 + 0.003 * S));
  zipPull.rotation.set(-0.22, 0, -0.18);
  animGroup.add(zipPull);
  zipPullGeo.dispose();

  const beltLoopGeo = makeTaperedTube([
    [0, 0.024 * S, 0.012 * S],
    [0, 0.022 * S, -0.016 * S],
    [0, 0, -0.020 * S],
    [0, -0.022 * S, -0.016 * S],
    [0, -0.024 * S, 0.012 * S]
  ], 0.0065 * S, 10, 6, { profile: 'strap', aspect: 0.45, normalHint: [0, 0, 1] });
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const loopMesh = markNamedPart(makeMesh(`chalk_belt_loop_${sideTag}`, beltLoopGeo, matStrap));
    loopMesh.position.set(sx * L.beltLoopX, L.beltLoopY, -(L.rBelly * 0.94));
    animGroup.add(loopMesh);
  }
  beltLoopGeo.dispose();

  // 8. Articulated Hinged Weather Dust Flap (lid_pivot at upper-rear rim, Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rimY, -(L.rRim - 0.006 * S)], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.85, 0, 0] });

  const flapGeo = makeLatheProfile([
    [0, -0.002 * S],
    [L.rFlap * 0.92, -0.002 * S],
    [L.rFlap, 0.004 * S],
    [L.rFlap * 0.96, L.flapThick * 0.72],
    [L.rFlap * 0.55, L.flapThick * 1.05],
    [0, L.flapThick * 1.15]
  ], segRad);
  const flapMesh = markNamedPart(makeMesh('chalk_dust_flap', flapGeo, matCanvas));
  flapMesh.position.set(0, 0.002 * S, L.rRim - 0.006 * S);
  lidOffset.add(flapMesh);
  flapGeo.dispose();

  const flapRimGeo = new THREE.TorusGeometry(L.rFlap - 0.002 * S, 0.0055 * S, 8, segRad);
  const flapRim = makeMesh('chalk_flap_rim_trim', flapRimGeo, matBoot);
  flapRim.rotation.x = Math.PI * 0.5;
  flapRim.position.set(0, 0.003 * S, L.rRim - 0.006 * S);
  lidOffset.add(flapRim);
  flapRimGeo.dispose();

  const claspTabGeo = makeRoundedBox(0.036 * S, 0.032 * S, 0.012 * S, 0.004 * S, 2, 2.4);
  const claspTab = markNamedPart(makeMesh('chalk_flap_clasp_tab', claspTabGeo, matBoot));
  claspTab.position.set(0, -0.010 * S, L.rRim - 0.006 * S + L.rFlap + 0.002 * S);
  lidOffset.add(claspTab);
  claspTabGeo.dispose();

  const flapBeaconGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.008 * S, 0.006 * S, 0.002 * S, 1, 2.5));
  const flapBeacon = makeMesh('chalk_flap_beacon_bar', flapBeaconGeo, matBeacon, false);
  flapBeacon.position.set(0, -0.010 * S, L.rRim - 0.006 * S + L.rFlap + 0.008 * S);
  lidOffset.add(flapBeacon);
  flapBeaconGeo.dispose();

  // 9. Conditional Structure: Bouldering Brush, Anodized Carabiner & Coiled Waist Belt
  if (hasBrushAndCarabiner) {
    const brushLoopGeo = new THREE.TorusGeometry(0.015 * S, 0.0042 * S, 7, 14);
    for (const [bi, byFrac] of [[1, 0.42], [2, 0.64]]) {
      const bLoop = makeMesh(`chalk_brush_loop_${bi}`, brushLoopGeo, matStrap);
      bLoop.rotation.x = Math.PI * 0.5;
      bLoop.position.set(L.rBelly + 0.009 * S, L.bagH * byFrac, 0);
      animGroup.add(bLoop);
    }
    brushLoopGeo.dispose();

    const brushGroup = makeGroup('chalk_bouldering_brush');
    brushGroup.position.set(L.rBelly + 0.011 * S, L.bagH * 0.54, 0);
    brushGroup.rotation.set(0.04, 0, -0.07);
    animGroup.add(brushGroup);

    const brushHandleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [-0.009 * S, -0.095 * S], [0.009 * S, -0.095 * S],
        [0.011 * S, -0.020 * S], [0.008 * S, 0.025 * S],
        [0.012 * S, 0.095 * S], [-0.012 * S, 0.095 * S],
        [-0.008 * S, 0.025 * S], [-0.011 * S, -0.020 * S]
      ],
      0.011 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }
    ));
    const brushHandle = markNamedPart(makeMesh('chalk_brush_handle', brushHandleGeo, matWood));
    brushGroup.add(brushHandle);
    brushHandleGeo.dispose();

    const bristleGeo = makeRoundedBox(0.016 * S, 0.052 * S, 0.018 * S, 0.004 * S, 1, 2.5);
    const bristleMesh = markNamedPart(makeMesh('chalk_brush_bristles', bristleGeo, matBristle));
    bristleMesh.position.set(0.011 * S, 0.068 * S, 0);
    brushGroup.add(bristleMesh);
    bristleGeo.dispose();

    const ferruleGeo = makeRoundedBox(0.014 * S, 0.010 * S, 0.020 * S, 0.002 * S, 1, 2.6);
    const ferruleMesh = makeMesh('chalk_brush_ferrule', ferruleGeo, matSteel);
    ferruleMesh.position.set(0, 0.036 * S, 0);
    brushGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    // Anodized D-Carabiner Clipped to Right-Rear Belt Loop
    const binerGroup = makeGroup('chalk_carabiner_assembly');
    binerGroup.position.set(-L.beltLoopX - 0.016 * S, L.beltLoopY - 0.012 * S, -(L.rBelly + 0.012 * S));
    binerGroup.rotation.set(0.16, -0.58, 0.24);
    animGroup.add(binerGroup);

    const binerSpineGeo = makeTaperedTube([
      [0.016 * S, 0.018 * S, 0],
      [0.006 * S, 0.026 * S, 0],
      [-0.014 * S, 0.022 * S, 0],
      [-0.018 * S, -0.002 * S, 0],
      [-0.014 * S, -0.034 * S, 0],
      [0.004 * S, -0.042 * S, 0],
      [0.018 * S, -0.030 * S, 0]
    ], 0.0052 * S, 18, 8);
    const binerSpine = markNamedPart(makeMesh('chalk_carabiner_body', binerSpineGeo, matMetal));
    binerGroup.add(binerSpine);
    binerSpineGeo.dispose();

    const binerGateGeo = makeTaperedTube([
      [0.016 * S, 0.016 * S, 0],
      [0.018 * S, -0.028 * S, 0]
    ], 0.0042 * S, 6, 8);
    const binerGate = makeMesh('chalk_carabiner_gate', binerGateGeo, matSteel);
    binerGroup.add(binerGate);
    binerGateGeo.dispose();

    const binerLockGeo = makeLatheProfile([
      [0, -0.010 * S], [0.0068 * S, -0.010 * S], [0.0072 * S, 0],
      [0.0068 * S, 0.010 * S], [0, 0.010 * S]
    ], 10);
    const binerLock = makeMesh('chalk_carabiner_lock', binerLockGeo, matBuckle);
    binerLock.position.set(0.017 * S, -0.006 * S, 0);
    binerGroup.add(binerLock);
    binerLockGeo.dispose();

    // Coiled Nylon Waist Belt Resting Cleanly on Floor Behind Bag (y >= 0.020*S)
    const beltPts = [
      [0, L.beltLoopY, -(L.rBelly + 0.004 * S)],
      [L.beltLoopX, L.beltLoopY, -(L.rBelly + 0.014 * S)],
      [L.rBelly * 0.96, L.bagH * 0.24, -(L.rBelly * 1.32)],
      [L.rBelly * 0.92, 0.022 * S, -(L.rBelly * 1.62)],
      [0, 0.020 * S, -(L.rBelly * 1.92)],
      [-L.rBelly * 0.92, 0.022 * S, -(L.rBelly * 1.62)],
      [-L.rBelly * 0.96, L.bagH * 0.24, -(L.rBelly * 1.32)],
      [-L.beltLoopX, L.beltLoopY, -(L.rBelly + 0.014 * S)]
    ];
    const beltGeo = makeTaperedTube(beltPts, 0.012 * S, lodSeg(32, 20), 6, {
      closed: true, profile: 'strap', aspect: 0.34, normalHint: [0, 1, 0]
    });
    const beltMesh = markNamedPart(makeMesh('chalk_waist_belt', beltGeo, matStrap));
    animGroup.add(beltMesh);
    beltGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.016 * S, 0.032 * S, 0.004 * S, 2, 2.5));
    const buckleMesh = markNamedPart(makeMesh('chalk_belt_buckle_body', buckleGeo, matBuckle));
    buckleMesh.position.set(0, 0.020 * S, -(L.rBelly * 1.92));
    animGroup.add(buckleMesh);
    buckleGeo.dispose();

    const tabGeo = makeRoundedBox(0.010 * S, 0.012 * S, 0.038 * S, 0.002 * S, 1, 2.6);
    for (const [ti, sx] of [['l', 1], ['r', -1]]) {
      const tab = makeMesh(`chalk_belt_buckle_tab_${ti}`, tabGeo, matMetal);
      tab.position.set(sx * 0.006 * S, 0.020 * S, -(L.rBelly * 1.92));
      animGroup.add(tab);
    }
    tabGeo.dispose();
  }

  // 10. Standard Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.basePadH + L.bagH * 0.42, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.flapThick + 0.008 * S, L.rRim - 0.006 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rBelly + 0.018 * S, L.bagH * 0.54, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_chalk_bag_body',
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