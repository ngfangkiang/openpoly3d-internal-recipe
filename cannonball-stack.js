// Asset: cannonball_stack | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Grounded naval/fortress cast-iron cannonball pyramid in a reinforced timber shot garland
// with optional side powder keg, stanchion brazier lantern, and leaning rammer staff.

export const meta = {
  id: 'cannonball_stack',
  name: 'Cannonball Stack',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'destructible_ordnance', 'ammo_supply', 'customizable_colorway'],
  sceneTags: ['cannonball', 'ordnance', 'pirate', 'fortress', 'debris', 'keg', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex of the cannonball pyramid for status VFX or perched small props',
    slot_1: 'Front timber rim ledge for placing slow-match tools, tongs, or small pickups',
    slot_2: 'Ordnance heat/smoke emitter point above the apex shot or lantern'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'naval_iron',
      options: ['naval_iron', 'fortress_bronze', 'heated_shot']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tierCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    ballRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.115,
      min: 0.09,
      max: 0.145,
      step: 0.005
    },
    hasOrdnanceKit: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Naval 3-Tier Stack',
      values: { colorway: 'naval_iron', accentColor: '', tierCount: 3, ballRadius: 0.115, hasOrdnanceKit: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 2-Tier Rack',
      values: { colorway: 'fortress_bronze', accentColor: '', tierCount: 2, ballRadius: 0.095, hasOrdnanceKit: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand 4-Tier Arsenal',
      values: { colorway: 'fortress_bronze', accentColor: '', tierCount: 4, ballRadius: 0.135, hasOrdnanceKit: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Red-Hot Night Battery',
      values: { colorway: 'heated_shot', accentColor: '#FF6A1A', tierCount: 3, ballRadius: 0.120, hasOrdnanceKit: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bare 4-Tier Pyramid',
      values: { colorway: 'naval_iron', accentColor: '#FF9E2C', tierCount: 4, ballRadius: 0.110, hasOrdnanceKit: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'naval_broadside_cannon',
    'black_powder_keg',
    'fortress_ammo_crate',
    'wooden_dock_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeSmoothBlob, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['naval_iron', 'fortress_bronze', 'heated_shot'], 'naval_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tierCount = clampInt(options.tierCount, 2, 4, 3);
  const ballRadius = clamp(options.ballRadius, 0.09, 0.145, 0.115);
  const hasOrdnanceKit = options.hasOrdnanceKit !== undefined ? Boolean(options.hasOrdnanceKit) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tierCount, ballRadius, hasOrdnanceKit, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    naval_iron:      { iron: '#3A414A', hardware: '#2E343D', timber: '#7C512E', kegWood: '#96633B', brass: '#D4A24C', swab: '#D8C7A8', ember: '#FF9E2C' },
    fortress_bronze: { iron: '#4B4A45', hardware: '#393B40', timber: '#6E4726', kegWood: '#8A5A34', brass: '#E2B456', swab: '#CBB898', ember: '#FFB347' },
    heated_shot:     { iron: '#353136', hardware: '#2B2D34', timber: '#5E3D26', kegWood: '#754C2E', brass: '#C98A3E', swab: '#BFA98B', ember: '#FF5E1A' }
  };
  const pal = PALETTES[colorway] || PALETTES.naval_iron;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rBall = ballRadius * S;
  const ballPitch = rBall * 2.0 * 0.99;
  const layerStepY = rBall * Math.SQRT2 * 0.99;
  const stackSpan = (tierCount - 1) * ballPitch + 2.0 * rBall;
  const innerSpan = stackSpan + 0.036 * S;
  const frameBorder = 0.068 * S;
  const frameW = innerSpan + 2.0 * frameBorder;
  const frameD = frameW;
  const footH = 0.042 * S;
  const frameH = 0.118 * S;
  const recessDepth = 0.056 * S;
  const trayFloorY = footH + frameH - recessDepth;
  const ballBaseY = trayFloorY + rBall - 0.008 * S;
  const apexCenterY = ballBaseY + (tierCount - 1) * layerStepY;
  const apexTopY = apexCenterY + rBall;
  const rKegBelly = 0.155 * S;
  const rKegEnd = 0.126 * S;
  const kegH = 0.44 * S;
  const kegX = -(frameW * 0.5 + 0.036 * S + rKegBelly + 0.026 * S);
  const kegZ = -frameD * 0.10;
  const postX = frameW * 0.5 - frameBorder * 0.48;
  const postZ = -frameD * 0.5 + frameBorder * 0.48;
  const postTopY = Math.max(apexTopY + 0.12 * S, 0.78 * S);

  const L = strictLayout({
    S, tierCount, hasOrdnanceKit, rBall, ballPitch, layerStepY, stackSpan,
    innerSpan, frameBorder, frameW, frameD, footH, frameH, recessDepth,
    trayFloorY, ballBaseY, apexCenterY, apexTopY,
    rKegBelly, rKegEnd, kegH, kegX, kegZ, postX, postZ, postTopY
  });

  const matBall = makeMat('mat_cannonball_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matHardware = makeMat('mat_iron_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.32,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_brass_trim', 'secondary_trim', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matTimber = makeMat('mat_frame_timber', 'wood_natural', {
    color: pal.timber,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matKegWood = makeMat('mat_keg_wood', 'wood_natural', {
    color: pal.kegWood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matSwab = makeMat('mat_swab_rope', 'cloth_accent', {
    color: pal.swab,
    roughness: 0.86,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFE5B4',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false
  });
  const matEmber = makeMat('mat_ember_core', 'emissive_core', {
    color: emberHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.naval_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_cannonball_iron) matByName.mat_cannonball_iron.color.set(p.iron);
    if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.hardware);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_frame_timber) matByName.mat_frame_timber.color.set(p.timber);
    if (matByName.mat_keg_wood) matByName.mat_keg_wood.color.set(p.kegWood);
    if (matByName.mat_swab_rope) matByName.mat_swab_rope.color.set(p.swab);
    if (matByName.mat_ember_core) {
      matByName.mat_ember_core.color.set(eHex);
      setDayEmissive(matByName.mat_ember_core, eHex, 0.24);
      setNightEmissive(matByName.mat_ember_core, eHex, 1.45);
    }
  });

  const stackGroup = makeGroup('shot_garland_group');
  animGroup.add(stackGroup);

  const frameGeo = makeRecessedPanel(
    L.frameW, L.frameH, L.frameD,
    L.frameBorder, L.recessDepth, 0.014 * S,
    { upAxis: '+y' }
  );
  const frameMesh = markNamedPart(makeMesh('shot_garland_frame', frameGeo, matTimber));
  frameMesh.position.set(0, L.footH + L.frameH * 0.5, 0);
  stackGroup.add(frameMesh);
  frameGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH + 0.012 * S, 0.11 * S, 0.012 * S, 1, 2.5));
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.frameH + 0.014 * S, 0.056 * S, 0.010 * S, 1, 2.5));
  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const ringPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.068 * S, 0.095 * S, 0.006 * S, 1, 2.6));
  const liftRingGeo = new THREE.TorusGeometry(0.036 * S, 0.0095 * S, 8, 14);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`frame_foot_${tag}`, footGeo, matHardware);
      foot.position.set(sx * (L.frameW * 0.5 - 0.064 * S), L.footH * 0.5 + 0.004 * S, sz * (L.frameD * 0.5 - 0.064 * S));
      stackGroup.add(foot);

      const bracket = makeMesh(`frame_corner_${tag}`, cornerBracketGeo, matHardware);
      bracket.position.set(sx * (L.frameW * 0.5 - 0.016 * S), L.footH + L.frameH * 0.5, sz * (L.frameD * 0.5 - 0.016 * S));
      stackGroup.add(bracket);

      const rivetF = makeMesh(`frame_rivet_z_${tag}`, rivetGeo, matBrass);
      rivetF.position.set(sx * (L.frameW * 0.5 - 0.016 * S), L.footH + L.frameH * 0.58, sz * (L.frameD * 0.5 + 0.013 * S));
      stackGroup.add(rivetF);

      const rivetX = makeMesh(`frame_rivet_x_${tag}`, rivetGeo, matBrass);
      rivetX.position.set(sx * (L.frameW * 0.5 + 0.013 * S), L.footH + L.frameH * 0.58, sz * (L.frameD * 0.5 - 0.016 * S));
      stackGroup.add(rivetX);
    }

    const sideTag = sx > 0 ? 'l' : 'r';
    const plate = makeMesh(`frame_ring_plate_${sideTag}`, ringPlateGeo, matHardware);
    plate.position.set(sx * (L.frameW * 0.5 + 0.006 * S), L.footH + L.frameH * 0.5, 0);
    stackGroup.add(plate);

    const ring = makeMesh(`frame_lift_ring_${sideTag}`, liftRingGeo, matBrass);
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.z = sx * 0.22;
    ring.position.set(sx * (L.frameW * 0.5 + 0.022 * S), L.footH + L.frameH * 0.44, 0);
    stackGroup.add(ring);
  }
  footGeo.dispose();
  cornerBracketGeo.dispose();
  rivetGeo.dispose();
  ringPlateGeo.dispose();
  liftRingGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.056 * S, 0.016 * S, 0.006 * S, 1, 2.6));
  const rearPlate = makeMesh('frame_rear_serial_plate', rearPlateGeo, matBrass);
  rearPlate.position.set(0, L.footH + L.frameH * 0.52, -(L.frameD * 0.5 + 0.005 * S));
  stackGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matStencilDecal = makeCanvasDecal('mat_ordnance_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B231B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F0D59A';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('32-LB SHOT', w * 0.5, h * 0.52, w - 42);
    ctx2d.fillStyle = '#D4A24C';
    for (const rx of [22, w - 22]) {
      ctx2d.beginPath();
      ctx2d.arc(rx, h * 0.5, 5, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.20 });

  mountSurfaceDecal('frame_front_stencil', frameMesh, matStencilDecal, [Math.min(0.28 * S, L.frameW * 0.46), 0.078 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: stackGroup
  });

  const ballWSeg = lodSeg(12, 10);
  const ballHSeg = lodSeg(8, 6);
  const ballProtoA = makeSmoothBlob(L.rBall, { wSeg: ballWSeg, hSeg: ballHSeg, amp: 0.016, freq: 3.4, seed: 11 });
  const ballProtoB = makeSmoothBlob(L.rBall, { wSeg: ballWSeg, hSeg: ballHSeg, amp: 0.018, freq: 3.8, seed: 29 });

  let ballIdx = 0;
  for (let layer = 0; layer < L.tierCount; layer++) {
    const count = L.tierCount - layer;
    const yCenter = L.ballBaseY + layer * L.layerStepY;
    const halfOffset = (count - 1) * 0.5 * L.ballPitch;

    for (let ix = 0; ix < count; ix++) {
      for (let iz = 0; iz < count; iz++) {
        ballIdx += 1;
        const bx = -halfOffset + ix * L.ballPitch;
        const bz = -halfOffset + iz * L.ballPitch;
        const isApex = layer === L.tierCount - 1;
        const meshName = isApex ? 'cannonball_apex' : `cannonball_t${layer + 1}_${ballIdx}`;
        const proto = (ballIdx % 2 === 0) ? ballProtoA : ballProtoB;
        const ballMesh = makeMesh(meshName, proto, matBall);
        if (isApex) markNamedPart(ballMesh);
        ballMesh.position.set(bx, yCenter, bz);
        ballMesh.rotation.set(rand() * Math.PI, rand() * Math.PI, rand() * Math.PI);
        stackGroup.add(ballMesh);
      }
    }
  }
  ballProtoA.dispose();
  ballProtoB.dispose();

  const apexCollarGeo = new THREE.TorusGeometry(L.rBall * 0.36, 0.012 * S, 8, 14);
  const apexCollar = makeMesh('apex_lifting_collar', apexCollarGeo, matBrass);
  apexCollar.rotation.x = Math.PI * 0.5;
  apexCollar.position.set(0, L.apexTopY - 0.010 * S, 0);
  stackGroup.add(apexCollar);
  apexCollarGeo.dispose();

  const apexCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const apexCore = makeMesh('apex_ember_stud', apexCoreGeo, matEmber, false);
  apexCore.position.set(0, L.apexTopY - 0.002 * S, 0);
  stackGroup.add(apexCore);
  apexCoreGeo.dispose();

  addAutoCollider(stackGroup, {
    name: 'col_cannonball_stack',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  if (L.hasOrdnanceKit) {
    const kegGroup = makeGroup('powder_keg_group');
    kegGroup.position.set(L.kegX, 0, L.kegZ);
    animGroup.add(kegGroup);

    const kegGeo = makeLatheProfile([
      [0, 0],
      [L.rKegEnd, 0],
      [L.rKegEnd + 0.010 * S, L.kegH * 0.14],
      [L.rKegBelly, L.kegH * 0.50],
      [L.rKegEnd + 0.010 * S, L.kegH * 0.86],
      [L.rKegEnd, L.kegH],
      [L.rKegEnd - 0.016 * S, L.kegH],
      [L.rKegEnd - 0.018 * S, L.kegH - 0.018 * S],
      [0, L.kegH - 0.018 * S]
    ], lodSeg(18, 12));
    const kegBody = markNamedPart(makeMesh('powder_keg_body', kegGeo, matKegWood));
    kegGroup.add(kegBody);
    kegGeo.dispose();

    const hoopSpecs = [
      [1, 0.12, L.rKegEnd + 0.011 * S],
      [2, 0.34, L.rKegBelly - 0.002 * S],
      [3, 0.66, L.rKegBelly - 0.002 * S],
      [4, 0.88, L.rKegEnd + 0.011 * S]
    ];
    for (const [hIdx, hFrac, rHoop] of hoopSpecs) {
      const hoopGeo = new THREE.TorusGeometry(rHoop, 0.011 * S, 8, lodSeg(18, 12));
      const hoop = makeMesh(`powder_keg_hoop_${hIdx}`, hoopGeo, matHardware);
      hoop.rotation.x = Math.PI * 0.5;
      hoop.position.set(0, L.kegH * hFrac, 0);
      kegGroup.add(hoop);
      hoopGeo.dispose();
    }

    const bungGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.028 * S, 0.032 * S], [0, 0.032 * S]
    ], 10);
    const bung = makeMesh('powder_keg_bung', bungGeo, matBrass);
    bung.position.set(0.025 * S, L.kegH - 0.024 * S, 0.020 * S);
    kegGroup.add(bung);
    bungGeo.dispose();

    const fuseGeo = makeTaperedTube([
      [0.025 * S, L.kegH + 0.004 * S, 0.020 * S],
      [0.048 * S, L.kegH + 0.068 * S, 0.042 * S],
      [0.015 * S, L.kegH + 0.110 * S, 0.075 * S]
    ], [0.009 * S, 0.008 * S, 0.006 * S], 10, 6);
    const fuseMesh = makeMesh('powder_keg_fuse', fuseGeo, matSwab);
    kegGroup.add(fuseMesh);
    fuseGeo.dispose();

    const fuseSparkGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
    const fuseSpark = makeMesh('powder_keg_spark', fuseSparkGeo, matEmber, false);
    fuseSpark.position.set(0.015 * S, L.kegH + 0.112 * S, 0.075 * S);
    kegGroup.add(fuseSpark);
    fuseSparkGeo.dispose();

    addAutoCollider(kegGroup, {
      name: 'col_powder_keg',
      type: 'capsule',
      axis: 'y',
      parentNode: animGroup,
      layer: 'prop'
    });

    const lanternBaseY = L.footH + L.frameH - 0.018 * S;
    const postFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.024 * S, 0.068 * S, 0.006 * S, 1, 2.5));
    const postFlange = makeMesh('lantern_post_flange', postFlangeGeo, matHardware);
    postFlange.position.set(L.postX, L.footH + L.frameH + 0.004 * S, L.postZ);
    animGroup.add(postFlange);
    postFlangeGeo.dispose();

    const stanchion = markNamedPart(makeStrutBetween(
      'lantern_stanchion_post',
      [L.postX, lanternBaseY, L.postZ],
      [L.postX, L.postTopY, L.postZ],
      [0.018 * S, 0.014 * S],
      matHardware,
      { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
    ));

    const armX = L.postX + 0.145 * S;
    const armZ = L.postZ + 0.065 * S;
    const armGeo = makeTaperedTube([
      [L.postX, L.postTopY - 0.02 * S, L.postZ],
      [L.postX + 0.07 * S, L.postTopY + 0.065 * S, L.postZ + 0.03 * S],
      [armX, L.postTopY + 0.025 * S, armZ]
    ], [0.014 * S, 0.012 * S, 0.010 * S], 12, 8);
    const armMesh = makeMesh('lantern_curved_arm', armGeo, matHardware);
    animGroup.add(armMesh);
    armGeo.dispose();

    const lanternY = L.postTopY - 0.088 * S;
    makeStrutBetween(
      'lantern_hang_link',
      [armX, L.postTopY + 0.025 * S, armZ],
      [armX, lanternY + 0.072 * S, armZ],
      0.007 * S,
      matBrass,
      { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
    );

    const lanternCapGeo = makeLatheProfile([
      [0, 0.056 * S], [0.024 * S, 0.076 * S], [0.076 * S, 0.038 * S],
      [0.076 * S, 0.026 * S], [0, 0.026 * S]
    ], 8);
    const lanternCap = markNamedPart(makeMesh('ordnance_lantern_cap', lanternCapGeo, matBrass));
    lanternCap.position.set(armX, lanternY + 0.026 * S, armZ);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternBaseGeo = makeLatheProfile([
      [0, -0.068 * S], [0.044 * S, -0.068 * S], [0.068 * S, -0.044 * S],
      [0.068 * S, -0.034 * S], [0, -0.034 * S]
    ], 8);
    const lanternBase = makeMesh('ordnance_lantern_base', lanternBaseGeo, matBrass);
    lanternBase.position.set(armX, lanternY - 0.012 * S, armZ);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const lanternGlassGeo = new THREE.CylinderGeometry(0.052 * S, 0.046 * S, 0.104 * S, 8);
    const lanternGlass = makeMesh('ordnance_lantern_glass', lanternGlassGeo, matGlass, false);
    lanternGlass.position.set(armX, lanternY, armZ);
    animGroup.add(lanternGlass);
    lanternGlassGeo.dispose();

    const lanternCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0));
    const lanternCore = markNamedPart(makeMesh('ordnance_lantern_ember', lanternCoreGeo, matEmber, false));
    lanternCore.position.set(armX, lanternY, armZ);
    animGroup.add(lanternCore);
    lanternCoreGeo.dispose();

    const ramBot = [L.frameW * 0.34, 0.036 * S, -(L.frameD * 0.5 + 0.17 * S)];
    const ramTop = [L.frameW * 0.14, Math.max(L.apexTopY + 0.14 * S, 0.74 * S), -(L.frameD * 0.5 + 0.026 * S)];
    const ramShaft = markNamedPart(makeStrutBetween(
      'cannon_rammer_shaft',
      ramBot,
      ramTop,
      [0.016 * S, 0.015 * S],
      matKegWood,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    ));

    const ramDir = new THREE.Vector3(ramTop[0] - ramBot[0], ramTop[1] - ramBot[1], ramTop[2] - ramBot[2]).normalize();
    const ramQuat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), ramDir);

    const ramHeadGeo = makeLatheProfile([
      [0, -0.038 * S], [0.040 * S, -0.038 * S], [0.044 * S, 0.038 * S], [0, 0.038 * S]
    ], 12);
    const ramHead = makeMesh('cannon_rammer_head', ramHeadGeo, matTimber);
    ramHead.position.set(ramBot[0], ramBot[1], ramBot[2]);
    ramHead.quaternion.copy(ramQuat);
    animGroup.add(ramHead);
    ramHeadGeo.dispose();

    const swabGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 4.0, scaleX: 0.85, scaleY: 1.55, scaleZ: 0.85, seed: 41 });
    const swabMesh = makeMesh('cannon_rammer_swab', swabGeo, matSwab);
    swabMesh.position.set(ramTop[0], ramTop[1], ramTop[2]);
    swabMesh.quaternion.copy(ramQuat);
    animGroup.add(swabMesh);
    swabGeo.dispose();

    if (stanchion && ramShaft) {
      addAutoCollider([stanchion, ramShaft], {
        name: 'col_ordnance_gear',
        type: 'box',
        parentNode: animGroup,
        layer: 'prop'
      });
    }
  }

  addSocket('top_stack', animGroup, [0, L.apexTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.footH + L.frameH, L.frameD * 0.5 - L.frameBorder * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [0, L.apexTopY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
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