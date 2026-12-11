// Asset: dynamite_crate | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'dynamite_crate',
  name: 'Dynamite Crate',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'destructible_hazard', 'explosive_trigger', 'customizable_colorway'],
  sceneTags: ['dynamite', 'tnt', 'explosive', 'crate', 'hazard', 'mining', 'destructible', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow crate cavity for extra explosives, detonators, or loot',
    top_stack: 'Top center of hinged lid for stacking lanterns, tools, or small props',
    slot_1: 'Front latch and fuse trigger anchor for spark or warning status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mining_pine',
      options: ['mining_pine', 'hazard_red', 'military_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.12,
      step: 0.04
    },
    hasProppedBundle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mining Pine TNT Crate',
      values: { colorway: 'mining_pine', accentColor: '', crateWidth: 0.86, hasProppedBundle: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Sealed Olive Munitions Box',
      values: { colorway: 'military_olive', accentColor: '', crateWidth: 0.68, hasProppedBundle: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Hazard Blasting Crate',
      values: { colorway: 'hazard_red', accentColor: '', crateWidth: 1.12, hasProppedBundle: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lit Fuse Night Crate',
      values: { colorway: 'mining_pine', accentColor: '#FF9E2C', crateWidth: 0.90, hasProppedBundle: true, openAmount: 0.50, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Red Demolition Box',
      values: { colorway: 'hazard_red', accentColor: '#FF3B6B', crateWidth: 1.04, hasProppedBundle: false, openAmount: 0.20, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'blasting_plunger_detonator',
    'black_powder_keg',
    'mining_oil_lantern',
    'wooden_barricade_hazard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mining_pine', 'hazard_red', 'military_olive'], 'mining_pine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.68, 1.12, 0.86);
  const hasProppedBundle = options.hasProppedBundle !== undefined ? Boolean(options.hasProppedBundle) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasProppedBundle, openAmount, nightMode, scale: scaleVal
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
    mining_pine: {
      wood: '#A67546',
      trimWood: '#7A502C',
      iron: '#3A414A',
      brass: '#D4A24C',
      dynamite: '#C93B4B',
      tape: '#2B3038',
      fuse: '#E2C99A',
      sawdust: '#D4B47C',
      ember: '#FF9E2C',
      decalBg: '#8E6136',
      decalInk: '#221C17',
      decalWarn: '#F2B83B'
    },
    hazard_red: {
      wood: '#8F3438',
      trimWood: '#5D2326',
      iron: '#343A44',
      brass: '#E2AD48',
      dynamite: '#D9433E',
      tape: '#242930',
      fuse: '#EAE0C8',
      sawdust: '#CFA972',
      ember: '#FF9E2C',
      decalBg: '#7A2A2E',
      decalInk: '#FFF6E5',
      decalWarn: '#FFD147'
    },
    military_olive: {
      wood: '#566447',
      trimWood: '#3D4832',
      iron: '#333940',
      brass: '#C99B49',
      dynamite: '#C93B4B',
      tape: '#272C33',
      fuse: '#DFC798',
      sawdust: '#C8A874',
      ember: '#FF9E2C',
      decalBg: '#49563C',
      decalInk: '#F4E8C1',
      decalWarn: '#F2B83B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mining_pine;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.44 * S;
  const baseD = 0.54 * S;
  const wallThick = 0.052 * S;
  const recessDepth = baseH * 0.78;
  const skidH = 0.048 * S;
  const lidThick = 0.056 * S;
  const lidHingeY = skidH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const innerFloorY = skidH + baseH - recessDepth;
  const innerW = baseW - wallThick * 2;
  const innerD = baseD - wallThick * 2;
  const rStick = 0.031 * S;
  const stickLen = Math.min(innerW - 0.08 * S, 0.42 * S);
  const rBundleStick = 0.028 * S;
  const bundleStickLen = 0.30 * S;
  const rBundle = rBundleStick * (1 + 2 / Math.sqrt(3));
  const rFuse = 0.0055 * S;
  const smoothVal = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, baseW, baseH, baseD, wallThick, recessDepth, skidH, lidThick,
    lidHingeY, lidHingeZ, innerFloorY, innerW, innerD,
    rStick, stickLen, rBundleStick, bundleStickLen, rBundle, rFuse, smoothVal
  });

  const matWood = makeMat('mat_crate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matTrimWood = makeMat('mat_crate_trim_wood', 'secondary_trim', {
    color: pal.trimWood, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_crate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_crate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matDynamite = makeMat('mat_dynamite_wax', 'primary_surface', {
    color: pal.dynamite, roughness: 0.44, metalness: 0.04
  });
  const matTape = makeMat('mat_tape_black', 'cloth_accent', {
    color: pal.tape, roughness: 0.62, metalness: 0.05,
    microTexture: true, microKind: 'rubber'
  });
  const matFuse = makeMat('mat_fuse_cord', 'cloth_accent', {
    color: pal.fuse, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth'
  });
  const matSawdust = makeMat('mat_crate_sawdust', 'stone_mineral', {
    color: pal.sawdust, roughness: 0.90, metalness: 0.0,
    microTexture: true, microKind: 'cork'
  });
  const matEmber = makeMat('mat_ember_core', 'emissive_core', {
    color: emberHex, roughness: 0.14, metalness: 0.10,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mining_pine;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.wood);
    if (matByName.mat_crate_trim_wood) matByName.mat_crate_trim_wood.color.set(p.trimWood);
    if (matByName.mat_crate_iron) matByName.mat_crate_iron.color.set(p.iron);
    if (matByName.mat_crate_brass) matByName.mat_crate_brass.color.set(p.brass);
    if (matByName.mat_dynamite_wax) matByName.mat_dynamite_wax.color.set(p.dynamite);
    if (matByName.mat_tape_black) matByName.mat_tape_black.color.set(p.tape);
    if (matByName.mat_fuse_cord) matByName.mat_fuse_cord.color.set(p.fuse);
    if (matByName.mat_crate_sawdust) matByName.mat_crate_sawdust.color.set(p.sawdust);
    if (matByName.mat_ember_core) {
      matByName.mat_ember_core.color.set(eHex);
      setDayEmissive(matByName.mat_ember_core, eHex, 0.22);
      setNightEmissive(matByName.mat_ember_core, eHex, 1.55);
    }
  });

  // 1. Floor Skids & Hollow Crate Base
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.skidH + 0.010 * S, L.baseD - 0.02 * S, 0.010 * S, 2, L.smoothVal));
  for (const sx of [-1, 1]) {
    const skid = markNamedPart(makeMesh(`crate_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matTrimWood));
    skid.position.set(sx * (L.baseW * 0.5 - 0.072 * S), L.skidH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.recessDepth, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base', baseGeo, matWood));
  baseMesh.position.set(0, L.skidH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 2. External Battens, Forged Corner Brackets, Rivets & Side Handles
  const fbBattenGeo = makeRoundedBox(L.baseW - 0.07 * S, 0.056 * S, 0.020 * S, 0.007 * S, 2, L.smoothVal);
  const sideBattenGeo = makeRoundedBox(0.020 * S, 0.056 * S, L.baseD - 0.07 * S, 0.007 * S, 2, L.smoothVal);
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, L.baseH + 0.010 * S, 0.054 * S, 0.010 * S, 2, L.smoothVal));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  for (const sy of [-1, 1]) {
    const by = L.skidH + L.baseH * 0.5 + sy * (L.baseH * 0.5 - 0.044 * S);
    for (const sz of [-1, 1]) {
      const batten = makeMesh(`crate_batten_fb_${sz > 0 ? 'f' : 'b'}_${sy > 0 ? 't' : 'b'}`, fbBattenGeo, matTrimWood);
      batten.position.set(0, by, sz * (L.baseD * 0.5 + 0.006 * S));
      batten.rotation.z = (rand() - 0.5) * 0.018;
      animGroup.add(batten);
    }
    for (const sx of [-1, 1]) {
      const sBatten = makeMesh(`crate_batten_lr_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, sideBattenGeo, matTrimWood);
      sBatten.position.set(sx * (L.baseW * 0.5 + 0.006 * S), by, 0);
      animGroup.add(sBatten);
    }
  }
  fbBattenGeo.dispose();
  sideBattenGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = makeMesh(`crate_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matIron);
      post.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.skidH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.012 * S));
      animGroup.add(post);

      for (const [ryIdx, ryFrac] of [[1, 0.20], [2, 0.80]]) {
        const rivet = makeMesh(`crate_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${ryIdx}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.010 * S), L.skidH + L.baseH * ryFrac, sz * (L.baseD * 0.5 + 0.016 * S));
        animGroup.add(rivet);
      }
    }

    const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.068 * S, 0.14 * S, 0.006 * S, 1, 2.8));
    const handlePlate = makeMesh(`crate_handle_plate_${sx > 0 ? 'l' : 'r'}`, handlePlateGeo, matIron);
    handlePlate.position.set(sx * (L.baseW * 0.5 + 0.008 * S), L.skidH + L.baseH * 0.54, 0);
    animGroup.add(handlePlate);
    handlePlateGeo.dispose();

    const handleRingGeo = new THREE.TorusGeometry(0.044 * S, 0.010 * S, 8, 14);
    const handleRing = markNamedPart(makeMesh(`crate_handle_${sx > 0 ? 'l' : 'r'}`, handleRingGeo, matIron));
    handleRing.rotation.y = Math.PI * 0.5;
    handleRing.position.set(sx * (L.baseW * 0.5 + 0.018 * S), L.skidH + L.baseH * 0.50, 0);
    animGroup.add(handleRing);
    handleRingGeo.dispose();
  }
  cornerPostGeo.dispose();
  rivetGeo.dispose();

  // Rear Hinge Straps on Base (Back-3/4 Mechanical Anchor)
  const rearHingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.12 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  const hingePinGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.070 * S, 8);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const hx = sx * (L.baseW * 0.30);
    const rearStrap = makeMesh(`crate_rear_hinge_${sx > 0 ? 'l' : 'r'}`, rearHingeGeo, matIron);
    rearStrap.position.set(hx, L.lidHingeY - 0.056 * S, L.lidHingeZ - 0.010 * S);
    animGroup.add(rearStrap);

    const pin = makeMesh(`crate_hinge_pin_${sx > 0 ? 'l' : 'r'}`, hingePinGeo, matBrass);
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.010 * S);
    animGroup.add(pin);
  }
  rearHingeGeo.dispose();
  hingePinGeo.dispose();

  // Front Heavy Latch & Focal Hazard Indicator
  const latchPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.052 * S, 0.045 * S], [0.052 * S, 0.045 * S], [0.044 * S, -0.056 * S], [0, -0.074 * S], [-0.044 * S, -0.056 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const latchPlate = markNamedPart(makeMesh('crate_latch_plate', latchPlateGeo, matBrass));
  latchPlate.position.set(0, L.lidHingeY - 0.042 * S, L.baseD * 0.5 + 0.014 * S);
  animGroup.add(latchPlate);
  latchPlateGeo.dispose();

  const hazardBeaconGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const hazardBeacon = markNamedPart(makeMesh('crate_hazard_beacon', hazardBeaconGeo, matEmber, false));
  hazardBeacon.position.set(0, L.lidHingeY - 0.040 * S, L.baseD * 0.5 + 0.028 * S);
  animGroup.add(hazardBeacon);
  hazardBeaconGeo.dispose();

  // 3. Stencil Decals (Front TNT, Rear Explosives)
  const matFrontDecal = makeCanvasDecal('mat_crate_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.decalWarn;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.decalWarn;
    ctx2d.fillRect(20, 20, w - 40, 34);
    ctx2d.fillStyle = '#1C1A17';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DANGER · EXPLOSIVES', w * 0.5, 38, w - 64);
    ctx2d.fillStyle = pal.decalInk;
    ctx2d.font = '900 108px sans-serif';
    ctx2d.fillText('TNT', w * 0.5, h * 0.62, w - 72);
    ctx2d.fillStyle = pal.decalWarn;
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('KEEP FIRE AWAY', w * 0.5, h - 32, w - 64);
  }, { width: 512, height: 256, roughness: 0.72, metalness: 0.02 });

  mountSurfaceDecal('crate_front_decal', baseMesh, matFrontDecal, [Math.min(L.baseW * 0.56, 0.44 * S), L.baseH * 0.52], {
    face: '+z',
    offsetUV: [0, -0.028 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_crate_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.decalInk;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.decalInk;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HIGH EXPLOSIVE', w * 0.5, h * 0.38, w - 40);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('LOT #409 · HANDLE WITH CARE', w * 0.5, h * 0.72, w - 40);
  }, { width: 256, height: 128, roughness: 0.74, metalness: 0.02 });

  mountSurfaceDecal('crate_back_decal', baseMesh, matBackDecal, [Math.min(L.baseW * 0.50, 0.38 * S), L.baseH * 0.44], {
    face: '-z',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 4. Interior Sawdust Cushion & Analytically Stacked Dynamite Sticks
  const bedH = 0.044 * S;
  const bedGeo = makeRoundedBox(L.innerW * 0.96, bedH, L.innerD * 0.94, 0.014 * S, 2, 2.2);
  const bedMesh = markNamedPart(makeMesh('crate_sawdust_bed', bedGeo, matSawdust));
  bedMesh.position.set(0, L.innerFloorY + bedH * 0.5, 0);
  animGroup.add(bedMesh);
  bedGeo.dispose();

  const halfStick = L.stickLen * 0.5;
  const stickGeo = makeLatheProfile([
    [0, -halfStick],
    [L.rStick * 0.72, -halfStick],
    [L.rStick * 0.96, -halfStick + 0.016 * S],
    [L.rStick, -halfStick + 0.036 * S],
    [L.rStick, halfStick - 0.036 * S],
    [L.rStick * 0.96, halfStick - 0.016 * S],
    [L.rStick * 0.72, halfStick],
    [0, halfStick]
  ], 12);
  stickGeo.rotateZ(-Math.PI * 0.5);

  const stickBandGeo = makeLatheProfile([
    [L.rStick * 0.96, -0.018 * S],
    [L.rStick + 0.0038 * S, -0.016 * S],
    [L.rStick + 0.0038 * S, 0.016 * S],
    [L.rStick * 0.96, 0.018 * S]
  ], 12);
  stickBandGeo.rotateZ(-Math.PI * 0.5);

  const yBedTop = L.innerFloorY + bedH;
  const dzStick = L.rStick * 2 + 0.006 * S;
  const yRow1 = yBedTop + L.rStick;
  const yRow2 = yBedTop + L.rStick + L.rStick * Math.sqrt(3);
  const yRow3 = yBedTop + L.rStick + 2 * L.rStick * Math.sqrt(3);

  const stickSlots = [
    [-1.5 * dzStick, yRow1], [-0.5 * dzStick, yRow1], [0.5 * dzStick, yRow1], [1.5 * dzStick, yRow1],
    [-1.0 * dzStick, yRow2], [0.0, yRow2], [1.0 * dzStick, yRow2],
    [-0.5 * dzStick, yRow3], [0.5 * dzStick, yRow3]
  ];

  for (const [idx, [szPos, syPos]] of stickSlots.entries()) {
    const jitterX = (rand() - 0.5) * 0.016 * S;
    const stick = makeMesh(`dynamite_stick_${idx + 1}`, stickGeo, matDynamite);
    stick.position.set(jitterX, syPos, szPos);
    animGroup.add(stick);
    if (idx === 7) markNamedPart(stick);

    for (const bxSign of [-1, 1]) {
      const band = makeMesh(`dynamite_band_${idx + 1}_${bxSign > 0 ? 'l' : 'r'}`, stickBandGeo, matTape);
      band.position.set(jitterX + bxSign * (halfStick * 0.56), syPos, szPos);
      animGroup.add(band);
    }

    const isHeroLit = idx === 8;
    const fusePts = isHeroLit
      ? [
          [jitterX + halfStick - 0.006 * S, syPos, szPos],
          [jitterX + halfStick + 0.036 * S, syPos + 0.028 * S, szPos + 0.020 * S],
          [jitterX + halfStick + 0.052 * S, syPos + 0.072 * S, szPos + 0.044 * S],
          [jitterX + halfStick + 0.032 * S, syPos + 0.098 * S, szPos + 0.074 * S]
        ]
      : [
          [jitterX + halfStick - 0.006 * S, syPos, szPos],
          [jitterX + halfStick + 0.026 * S, syPos + 0.012 * S, szPos + (rand() - 0.5) * 0.025 * S],
          [jitterX + halfStick + 0.048 * S, syPos - 0.004 * S, szPos + (rand() - 0.5) * 0.032 * S]
        ];
    const fuseGeo = makeTaperedTube(fusePts, [L.rFuse, L.rFuse * 0.85], 10, 6);
    const fuseMesh = makeMesh(`dynamite_fuse_${idx + 1}`, fuseGeo, matFuse);
    animGroup.add(fuseMesh);
    fuseGeo.dispose();

    if (isHeroLit) {
      const tipPt = fusePts[fusePts.length - 1];
      const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
      const spark = markNamedPart(makeMesh('dynamite_fuse_ember', sparkGeo, matEmber, false));
      spark.position.set(tipPt[0], tipPt[1], tipPt[2]);
      animGroup.add(spark);
      sparkGeo.dispose();
    }
  }
  stickGeo.dispose();
  stickBandGeo.dispose();

  // 5. Hinged Crate Lid (Zeroed Rest Pose via makeOffsetGroup)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.018 * S, L.lidThick, L.baseD + 0.018 * S, 0.012 * S, 2, L.smoothVal));
  const lidMesh = markNamedPart(makeMesh('crate_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidThick * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBattenGeo = makeRoundedBox(0.072 * S, 0.022 * S, L.baseD + 0.022 * S, 0.007 * S, 2, L.smoothVal);
  const lidHingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.018 * S, 0.14 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const lBat = makeMesh(`crate_lid_batten_${sx > 0 ? 'l' : 'r'}`, lidBattenGeo, matTrimWood);
    lBat.position.set(sx * (L.baseW * 0.5 - 0.044 * S), L.lidThick + 0.008 * S, L.baseD * 0.5);
    lidOffset.add(lBat);

    const lStrap = makeMesh(`crate_lid_hinge_${sx > 0 ? 'l' : 'r'}`, lidHingeStrapGeo, matIron);
    lStrap.position.set(sx * (L.baseW * 0.30), L.lidThick + 0.006 * S, 0.068 * S);
    lidOffset.add(lStrap);
  }
  lidBattenGeo.dispose();
  lidHingeStrapGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.088 * S, 0.020 * S, 0.007 * S, 1, 2.8));
  const hasp = markNamedPart(makeMesh('crate_lid_hasp', haspGeo, matBrass));
  hasp.position.set(0, -0.008 * S, L.baseD + 0.018 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  const matLidDecal = makeCanvasDecal('mat_crate_lid_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.decalWarn;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = pal.decalInk;
    ctx2d.font = '900 84px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TNT · CLASS 1', w * 0.5, h * 0.44, w - 64);
    ctx2d.fillStyle = pal.decalWarn;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('BLASTING DYNAMITE', w * 0.5, h * 0.78, w - 64);
  }, { width: 512, height: 256, roughness: 0.74, metalness: 0.02 });

  mountSurfaceDecal('crate_lid_decal', lidMesh, matLidDecal, [Math.min(L.baseW * 0.54, 0.44 * S), L.baseD * 0.48], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: lidOffset
  });

  // 6. Optional Structure Knob: Tied External 3-Stick Dynamite Bundle (Sum-of-Radii Spaced, Flat on Floor)
  let bundleGroup = null;
  if (hasProppedBundle) {
    bundleGroup = makeGroup('propped_dynamite_bundle');
    const crateRightOuterX = L.baseW * 0.5 + 0.028 * S;
    const bundleX = crateRightOuterX + L.rBundle + 0.024 * S;
    const bundleZ = L.baseD * 0.16;
    bundleGroup.position.set(bundleX, 0, bundleZ);
    animGroup.add(bundleGroup);

    const halfB = L.bundleStickLen * 0.5;
    const bStickGeo = makeLatheProfile([
      [0, -halfB],
      [L.rBundleStick * 0.78, -halfB],
      [L.rBundleStick, -halfB + 0.018 * S],
      [L.rBundleStick, halfB - 0.018 * S],
      [L.rBundleStick * 0.78, halfB],
      [0, halfB]
    ], 12);

    const triR = L.rBundleStick * (2 / Math.sqrt(3)) + 0.002 * S;
    const bCoords = [
      [0, triR],
      [-triR * 0.866, -triR * 0.5],
      [triR * 0.866, -triR * 0.5]
    ];

    for (const [bIdx, [bx, bz]] of bCoords.entries()) {
      const bs = makeMesh(`bundle_stick_${bIdx + 1}`, bStickGeo, matDynamite);
      bs.position.set(bx, halfB, bz);
      bundleGroup.add(bs);
      if (bIdx === 0) markNamedPart(bs);

      const bfPts = [
        [bx, L.bundleStickLen - 0.008 * S, bz],
        [bx * 0.45, L.bundleStickLen + 0.045 * S, bz * 0.45],
        [0, L.bundleStickLen + 0.088 * S, 0.018 * S]
      ];
      const bfGeo = makeTaperedTube(bfPts, [L.rFuse, L.rFuse * 0.8], 8, 6);
      const bfMesh = makeMesh(`bundle_fuse_${bIdx + 1}`, bfGeo, matFuse);
      bundleGroup.add(bfMesh);
      bfGeo.dispose();
    }
    bStickGeo.dispose();

    const strapPts = [];
    const strapSegs = 18;
    const strapR = L.rBundle + 0.005 * S;
    for (let si = 0; si < strapSegs; si++) {
      const ang = (si / strapSegs) * Math.PI * 2;
      strapPts.push([Math.cos(ang) * strapR, 0, Math.sin(ang) * strapR]);
    }
    const strapGeo = makeTaperedTube(strapPts, 0.008 * S, 24, 6, {
      closed: true, profile: 'strap', aspect: 2.2, normalHint: [0, 1, 0]
    });
    for (const [sIdx, sy] of [[1, L.bundleStickLen * 0.28], [2, L.bundleStickLen * 0.72]]) {
      const strap = makeMesh(`bundle_strap_${sIdx}`, strapGeo, matTape);
      strap.position.set(0, sy, 0);
      bundleGroup.add(strap);
    }
    strapGeo.dispose();

    const bSparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
    const bSpark = makeMesh('bundle_fuse_ember', bSparkGeo, matEmber, false);
    bSpark.position.set(0, L.bundleStickLen + 0.092 * S, 0.020 * S);
    bundleGroup.add(bSpark);
    bSparkGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.innerFloorY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.014 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.lidHingeY - 0.040 * S, L.baseD * 0.5 + 0.036 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_crate_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_crate_lid',
    type: 'box',
    parentNode: lidOffset,
    layer: 'prop'
  });
  if (bundleGroup) {
    addAutoCollider(bundleGroup, {
      name: 'col_dynamite_bundle',
      type: 'capsule',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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