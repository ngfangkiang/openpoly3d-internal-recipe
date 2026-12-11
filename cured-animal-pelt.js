// Asset: cured_animal_pelt | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Stretched cured animal pelt on an A-frame timber tanning rack with fur backing, guild stamp, optional rolled bundle & tannery lantern.
// Zero-dependency modular recipe compiled via scripts/pack.mjs.

export const meta = {
  id: 'cured_animal_pelt',
  name: 'Cured Animal Pelt',
  pack: 'crafting_resource',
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
  affordances: ['placeable_floor', 'crafting_resource', 'harvestable_prop', 'customizable_colorway'],
  sceneTags: ['crafting', 'resource', 'pelt', 'leather', 'hide', 'tanning', 'camping', 'medieval', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of timber crossbar for hanging small tools or tags',
    slot_1: 'Front center of cured hide surface for crafting focus or status signifier'
  },
  parameters: {
    peltType: {
      type: 'select',
      group: 'style',
      default: 'timber_wolf',
      options: ['timber_wolf', 'grizzly_bear', 'snow_elk']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.85,
      max: 1.30,
      step: 0.05
    },
    hasCraftingBundle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTanneryLantern: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Timber Wolf Pelt Rack',
      values: { peltType: 'timber_wolf', accentColor: '', rackWidth: 1.05, hasCraftingBundle: true, hasTanneryLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Frame',
      values: { peltType: 'timber_wolf', accentColor: '', rackWidth: 0.85, hasCraftingBundle: false, hasTanneryLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Grizzly Tannery Rack',
      values: { peltType: 'grizzly_bear', accentColor: '', rackWidth: 1.30, hasCraftingBundle: true, hasTanneryLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Snow Elk Camp Night',
      values: { peltType: 'snow_elk', accentColor: '#FF9E2C', rackWidth: 1.05, hasCraftingBundle: true, hasTanneryLantern: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Bear Pelt & Lantern',
      values: { peltType: 'grizzly_bear', accentColor: '#00E5FF', rackWidth: 1.15, hasCraftingBundle: false, hasTanneryLantern: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_tanning_vat',
    'rolled_leather_bundle',
    'tanners_workbench',
    'forged_skinning_knife'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const peltType = pick(options.peltType, ['timber_wolf', 'grizzly_bear', 'snow_elk'], 'timber_wolf');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.85, 1.30, 1.05);
  const hasCraftingBundle = options.hasCraftingBundle !== undefined ? Boolean(options.hasCraftingBundle) : true;
  const hasTanneryLantern = options.hasTanneryLantern !== undefined ? Boolean(options.hasTanneryLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    peltType, accentColor, rackWidth, hasCraftingBundle, hasTanneryLantern, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway: peltType
  });

  const PALETTES = {
    timber_wolf: {
      suede: '#B58453',
      patch: '#8F5F36',
      fur: '#5A4C42',
      furTip: '#7B6B5E',
      wood: '#7A5130',
      rope: '#C4A478',
      brass: '#D4A24C',
      bone: '#E6DCC8',
      glow: '#FF9E2C'
    },
    grizzly_bear: {
      suede: '#8C5332',
      patch: '#6B3D22',
      fur: '#3F2A1D',
      furTip: '#5C3F2C',
      wood: '#8B5A32',
      rope: '#B89568',
      brass: '#C48B3B',
      bone: '#DFD2BC',
      glow: '#FF7A29'
    },
    snow_elk: {
      suede: '#D8BE96',
      patch: '#B6966C',
      fur: '#E6ECF2',
      furTip: '#C8D3DF',
      wood: '#7D6E5D',
      rope: '#B8A992',
      brass: '#9AA6B4',
      bone: '#F2EDE2',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[peltType] || PALETTES.timber_wolf;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rackW = rackWidth * S;
  const rackH = 1.24 * S;
  const postX = rackW * 0.41;
  const rPost = 0.036 * S;
  const rRail = 0.030 * S;
  const topRailY = rackH * 0.88;
  const botRailY = rackH * 0.17;
  const frontFootZ = 0.14 * S;
  const topBackZ = -0.04 * S;
  const rearFootZ = -0.34 * S;
  const skidH = 0.048 * S;
  const skidW = 0.072 * S;
  const frameTiltX = Math.atan2(frontFootZ - topBackZ, rackH);
  const peltCenterY = (topRailY + botRailY) * 0.5;
  const peltW = postX * 1.44;
  const peltH = (topRailY - botRailY) * 0.74;
  const hideThick = 0.022 * S;
  const rRoll = 0.082 * S;
  const rollLen = 0.36 * S;
  const rBowl = 0.105 * S;
  const bowlH = 0.086 * S;
  const rLantern = 0.062 * S;

  const L = strictLayout({
    S, rackW, rackH, postX, rPost, rRail, topRailY, botRailY,
    frontFootZ, topBackZ, rearFootZ, skidH, skidW, frameTiltX,
    peltCenterY, peltW, peltH, hideThick, rRoll, rollLen, rBowl, bowlH, rLantern,
    hasCraftingBundle, hasTanneryLantern
  });

  const evalFrameZ = (y) => L.frontFootZ + (y / L.rackH) * (L.topBackZ - L.frontFootZ);

  const matSuede = makeMat('mat_pelt_suede', 'primary_surface', {
    color: pal.suede, roughness: 0.76, metalness: 0.02, microKind: 'leather', aoMode: 'warm'
  });
  const matPatch = makeMat('mat_pelt_patch', 'secondary_trim', {
    color: pal.patch, roughness: 0.74, metalness: 0.02, microKind: 'leather', aoMode: 'warm'
  });
  const matFur = makeMat('mat_pelt_fur', 'organic_skin', {
    color: pal.fur, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matFurTip = makeMat('mat_pelt_fur_tip', 'organic_skin', {
    color: pal.furTip, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'bark', weathering: roleProfile.weatheringPreset
  });
  const matRope = makeMat('mat_rope_lash', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.0, microKind: 'woven_basket'
  });
  const matBrass = makeMat('mat_brass_hw', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBone = makeMat('mat_bone_tool', 'secondary_trim', {
    color: pal.bone, roughness: 0.56, metalness: 0.03, microKind: 'horn_bone'
  });
  const matSalt = makeMat('mat_salt_crystal', 'stone_mineral', {
    color: '#EFF4F8', roughness: 0.42, metalness: 0.05
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DFF4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.peltType] || PALETTES.timber_wolf;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pelt_suede) matByName.mat_pelt_suede.color.set(p.suede);
    if (matByName.mat_pelt_patch) matByName.mat_pelt_patch.color.set(p.patch);
    if (matByName.mat_pelt_fur) matByName.mat_pelt_fur.color.set(p.fur);
    if (matByName.mat_pelt_fur_tip) matByName.mat_pelt_fur_tip.color.set(p.furTip);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rope_lash) matByName.mat_rope_lash.color.set(p.rope);
    if (matByName.mat_brass_hw) matByName.mat_brass_hw.color.set(p.brass);
    if (matByName.mat_bone_tool) matByName.mat_bone_tool.color.set(p.bone);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.20);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.45);
    }
  });

  const skidLen = (L.frontFootZ - L.rearFootZ) + 0.12 * S;
  const skidCenterZ = (L.frontFootZ + L.rearFootZ) * 0.5;
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, skidLen, 0.012 * S, 2, 2.5));
  const pinGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  const knotGeo = new THREE.TorusGeometry(L.rPost * 1.18, 0.013 * S, 8, lodSeg(14, 10));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const skid = markNamedPart(makeMesh(`rack_skid_${sideTag}`, skidGeo, matWood));
    skid.position.set(px, L.skidH * 0.5, skidCenterZ);
    animGroup.add(skid);

    const postPts = [
      [px, L.skidH * 0.5, L.frontFootZ],
      [px + sx * 0.006 * S, L.rackH * 0.5, evalFrameZ(L.rackH * 0.5) + 0.005 * S],
      [px, L.rackH, L.topBackZ]
    ];
    const postGeo = makeTaperedTube(postPts, [L.rPost * 1.08, L.rPost, L.rPost * 0.90], lodSeg(10, 6), lodSeg(10, 8), { capEnds: true });
    animGroup.add(markNamedPart(makeMesh(`rack_post_${sideTag}`, postGeo, matWood)));
    postGeo.dispose();

    const rearTopY = L.topRailY - 0.04 * S;
    makeStrutBetween(
      `rack_rear_prop_${sideTag}`,
      [px, L.skidH * 0.5, L.rearFootZ],
      [px, rearTopY, evalFrameZ(rearTopY)],
      [L.rPost * 0.86, L.rPost * 0.78],
      matWood,
      { embed: 0.018 * S, radialSeg: lodSeg(10, 8), parent: animGroup }
    );

    for (const [kTag, ky] of [['top', L.topRailY], ['bot', L.botRailY]]) {
      const kz = evalFrameZ(ky);
      const knot = makeMesh(`rack_lash_${sideTag}_${kTag}`, knotGeo, matRope);
      knot.position.set(px, ky, kz);
      knot.rotation.set(0.55, sx * 0.45, 0.35 * sx);
      animGroup.add(knot);

      const pin = makeMesh(`rack_pin_${sideTag}_${kTag}`, pinGeo, matBrass);
      pin.position.set(px, ky, kz + L.rPost * 0.98);
      animGroup.add(pin);
    }
  }
  skidGeo.dispose();
  pinGeo.dispose();
  knotGeo.dispose();

  const topRailOverhangR = L.hasTanneryLantern ? 0.24 * S : 0.10 * S;
  const topRailZ = evalFrameZ(L.topRailY);
  const topRailGeo = makeTaperedTube(
    [
      [-L.postX - 0.10 * S, L.topRailY, topRailZ],
      [0, L.topRailY + 0.006 * S, topRailZ],
      [L.postX + topRailOverhangR, L.topRailY, topRailZ]
    ],
    [L.rRail * 0.92, L.rRail * 1.04, L.rRail * 0.88],
    lodSeg(10, 6),
    lodSeg(10, 8),
    { capEnds: true }
  );
  animGroup.add(markNamedPart(makeMesh('rack_rail_top', topRailGeo, matWood)));
  topRailGeo.dispose();

  const botRailZ = evalFrameZ(L.botRailY);
  const botRailGeo = makeTaperedTube(
    [
      [-L.postX - 0.09 * S, L.botRailY, botRailZ],
      [0, L.botRailY - 0.004 * S, botRailZ],
      [L.postX + 0.09 * S, L.botRailY, botRailZ]
    ],
    [L.rRail * 0.92, L.rRail, L.rRail * 0.92],
    lodSeg(8, 6),
    lodSeg(10, 8),
    { capEnds: true }
  );
  animGroup.add(markNamedPart(makeMesh('rack_rail_bot', botRailGeo, matWood)));
  botRailGeo.dispose();

  const rearBraceY = L.rackH * 0.34;
  const rearBraceFrac = (rearBraceY - L.skidH * 0.5) / ((L.topRailY - 0.04 * S) - L.skidH * 0.5);
  const rearBraceZ = L.rearFootZ + rearBraceFrac * (evalFrameZ(L.topRailY - 0.04 * S) - L.rearFootZ);
  makeStrutBetween(
    'rack_rear_brace',
    [-L.postX, rearBraceY, rearBraceZ],
    [L.postX, rearBraceY, rearBraceZ],
    L.rRail * 0.78,
    matWood,
    { embed: 0.020 * S, radialSeg: lodSeg(8, 6), parent: animGroup }
  );

  const peltGroup = makeGroup('pelt_stretched_group');
  peltGroup.position.set(0, L.peltCenterY, evalFrameZ(L.peltCenterY));
  peltGroup.rotation.x = -L.frameTiltX;
  animGroup.add(peltGroup);

  const hw = L.peltW * 0.5;
  const hh = L.peltH * 0.5;
  const hidePts = [
    [0, hh * 1.02],
    [-hw * 0.34, hh * 0.82],
    [-hw * 0.96, hh * 0.90],
    [-hw * 1.02, hh * 0.64],
    [-hw * 0.74, hh * 0.28],
    [-hw * 0.82, -hh * 0.04],
    [-hw * 0.72, -hh * 0.36],
    [-hw * 1.02, -hh * 0.76],
    [-hw * 0.88, -hh * 0.96],
    [-hw * 0.34, -hh * 0.78],
    [0, -hh * 1.04],
    [hw * 0.34, -hh * 0.78],
    [hw * 0.88, -hh * 0.96],
    [hw * 1.02, -hh * 0.76],
    [hw * 0.72, -hh * 0.36],
    [hw * 0.82, -hh * 0.04],
    [hw * 0.74, hh * 0.28],
    [hw * 1.02, hh * 0.64],
    [hw * 0.96, hh * 0.90],
    [hw * 0.34, hh * 0.82]
  ];
  const hideGeo = makeBeveledExtrude(hidePts, L.hideThick, 0.007 * S, {
    axis: 'z', cornerRadius: 0.024 * S, cornerSegments: 2, bevelSegments: 2, smoothBevel: true
  });
  const hideMesh = markNamedPart(makeMesh('pelt_hide_body', hideGeo, matSuede));
  peltGroup.add(hideMesh);
  hideGeo.dispose();

  const furPts = hidePts.map(([x, y]) => [x * 0.94, y * 0.94]);
  const furBackGeo = makeBeveledExtrude(furPts, L.hideThick * 0.85, 0.008 * S, {
    axis: 'z', cornerRadius: 0.022 * S, cornerSegments: 2, bevelSegments: 2, smoothBevel: true
  });
  const furBackMesh = markNamedPart(makeMesh('pelt_fur_backing', furBackGeo, matFur));
  furBackMesh.position.set(0, 0, -L.hideThick * 0.56);
  peltGroup.add(furBackMesh);
  furBackGeo.dispose();

  for (let i = 0; i < 5; i++) {
    const frac = -0.60 + i * 0.30;
    const tuftR = (0.068 - Math.abs(frac) * 0.022) * S;
    const tuftGeo = makeSmoothBlob(tuftR, {
      wSeg: lodSeg(10, 6), hSeg: lodSeg(8, 6), amp: 0.14, freq: 3.4,
      scaleX: 1.45, scaleY: 1.15, scaleZ: 0.42, seed: 31 + i * 7
    });
    const tuft = makeMesh(`pelt_dorsal_tuft_${i + 1}`, tuftGeo, i % 2 === 0 ? matFur : matFurTip);
    tuft.position.set((rand() - 0.5) * 0.018 * S, frac * hh, -L.hideThick * 0.92);
    tuft.rotation.set(0, 0, (rand() - 0.5) * 0.12);
    peltGroup.add(tuft);
    tuftGeo.dispose();
  }

  const tailTuftGeo = makeSmoothBlob(0.056 * S, {
    wSeg: lodSeg(10, 6), hSeg: lodSeg(8, 6), amp: 0.16, freq: 3.2,
    scaleX: 0.88, scaleY: 1.55, scaleZ: 0.55, seed: 89
  });
  const tailTuft = makeMesh('pelt_tail_tuft', tailTuftGeo, matFurTip);
  tailTuft.position.set(0, -hh * 0.98, -L.hideThick * 0.72);
  peltGroup.add(tailTuft);
  tailTuftGeo.dispose();

  const patchGeo = makeRoundedBox(0.11 * S, 0.088 * S, 0.010 * S, 0.004 * S, 2, 2.4);
  const patchMesh = makeMesh('pelt_stitched_patch', patchGeo, matPatch);
  patchMesh.position.set(-hw * 0.34, hh * 0.24, L.hideThick * 0.5 + 0.002 * S);
  patchMesh.rotation.z = 0.12;
  peltGroup.add(patchMesh);
  patchGeo.dispose();

  for (const [si, sxOff, syOff] of [[1, -0.046, 0.036], [2, 0.046, -0.036]]) {
    makeStrutBetween(
      `pelt_patch_stitch_${si}`,
      [-hw * 0.34 + (sxOff - 0.012) * S, hh * 0.24 + (syOff - 0.008) * S, L.hideThick * 0.5 + 0.008 * S],
      [-hw * 0.34 + (sxOff + 0.012) * S, hh * 0.24 + (syOff + 0.008) * S, L.hideThick * 0.5 + 0.008 * S],
      0.0045 * S,
      matRope,
      { embed: 0.003 * S, radialSeg: 6, parent: peltGroup }
    );
  }

  const matStampDecal = makeCanvasDecal('mat_pelt_stamp_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.strokeStyle = '#3B2312';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3B2312';
    ctx2d.beginPath();
    ctx2d.ellipse(cx, cy + h * 0.05, w * 0.13, h * 0.11, 0, 0, Math.PI * 2);
    ctx2d.fill();
    for (const [tx, ty] of [[-0.14, -0.10], [-0.05, -0.16], [0.05, -0.16], [0.14, -0.10]]) {
      ctx2d.beginPath();
      ctx2d.ellipse(cx + w * tx, cy + h * ty, w * 0.042, h * 0.056, tx * 1.4, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CURED A+', cx, cy + h * 0.28, w * 0.54);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.82, metalness: 0.02 });

  mountSurfaceDecal('pelt_tannery_stamp', hideMesh, matStampDecal, [L.peltW * 0.36, L.peltW * 0.36], {
    face: '+z',
    shape: 'circle',
    offsetUV: [hw * 0.14, -hh * 0.12],
    surfaceOffset: 0.0045 * S,
    parent: peltGroup
  });

  const topRailLocalY = (L.topRailY - L.peltCenterY) / Math.cos(L.frameTiltX);
  const botRailLocalY = (L.botRailY - L.peltCenterY) / Math.cos(L.frameTiltX);
  const grommetGeo = new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 6, 12);

  const lashPairs = [
    ['neck_top', [0, hh * 0.90, 0], [0, topRailLocalY, 0]],
    ['tail_bot', [0, -hh * 0.90, 0], [0, botRailLocalY, 0]],
    ['top_l', [hw * 0.84, hh * 0.76, 0], [L.postX, topRailLocalY - 0.02 * S, 0]],
    ['top_r', [-hw * 0.84, hh * 0.76, 0], [-L.postX, topRailLocalY - 0.02 * S, 0]],
    ['mid_l', [hw * 0.72, -hh * 0.04, 0], [L.postX, -hh * 0.04, 0]],
    ['mid_r', [-hw * 0.72, -hh * 0.04, 0], [-L.postX, -hh * 0.04, 0]],
    ['bot_l', [hw * 0.84, -hh * 0.76, 0], [L.postX, botRailLocalY + 0.02 * S, 0]],
    ['bot_r', [-hw * 0.84, -hh * 0.76, 0], [-L.postX, botRailLocalY + 0.02 * S, 0]]
  ];

  for (const [tag, pHide, pRail] of lashPairs) {
    const grom = makeMesh(`pelt_grommet_${tag}`, grommetGeo, matBrass);
    grom.position.set(pHide[0], pHide[1], L.hideThick * 0.52);
    peltGroup.add(grom);

    makeStrutBetween(`pelt_lash_${tag}`, pHide, pRail, 0.0075 * S, matRope, {
      embed: 0.015 * S, radialSeg: 6, parent: peltGroup
    });
  }
  grommetGeo.dispose();

  if (L.hasTanneryLantern) {
    const lanternX = L.postX + 0.18 * S;
    const lanternTopY = L.topRailY - 0.14 * S;
    const lanternZ = topRailZ;

    const hookRing = makeMesh('lantern_hook_ring', new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12), matBrass);
    hookRing.position.set(lanternX, L.topRailY - L.rRail * 0.8, lanternZ);
    hookRing.rotation.y = Math.PI * 0.5;
    animGroup.add(hookRing);

    makeStrutBetween(
      'lantern_hang_rod',
      [lanternX, L.topRailY - L.rRail * 0.6, lanternZ],
      [lanternX, lanternTopY + 0.01 * S, lanternZ],
      0.006 * S,
      matBrass,
      { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
    );

    const lanternH = 0.18 * S;
    const lanternBaseY = lanternTopY - lanternH;

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, lanternTopY + 0.025 * S],
      [L.rLantern * 0.45, lanternTopY + 0.018 * S],
      [L.rLantern * 1.18, lanternTopY - 0.018 * S],
      [L.rLantern * 0.92, lanternTopY - 0.028 * S],
      [0, lanternTopY - 0.028 * S]
    ], lodSeg(12, 8)));
    const lanternCap = markNamedPart(makeMesh('tannery_lantern_cap', capGeo, matBrass));
    lanternCap.position.set(lanternX, 0, lanternZ);
    animGroup.add(lanternCap);
    capGeo.dispose();

    const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, lanternBaseY - 0.015 * S],
      [L.rLantern * 0.85, lanternBaseY - 0.012 * S],
      [L.rLantern * 1.08, lanternBaseY + 0.014 * S],
      [L.rLantern * 0.92, lanternBaseY + 0.024 * S],
      [0, lanternBaseY + 0.024 * S]
    ], lodSeg(12, 8)));
    const lanternBase = makeMesh('tannery_lantern_base', baseGeo, matBrass);
    lanternBase.position.set(lanternX, 0, lanternZ);
    animGroup.add(lanternBase);
    baseGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, lanternBaseY + 0.022 * S],
      [L.rLantern * 0.84, lanternBaseY + 0.022 * S],
      [L.rLantern * 0.92, lanternBaseY + lanternH * 0.5],
      [L.rLantern * 0.84, lanternTopY - 0.024 * S],
      [0, lanternTopY - 0.024 * S]
    ], lodSeg(12, 8));
    const lanternGlass = makeMesh('tannery_lantern_glass', glassGeo, matGlass, false);
    lanternGlass.position.set(lanternX, 0, lanternZ);
    animGroup.add(lanternGlass);
    glassGeo.dispose();

    const coreGeo = makeLatheProfile([
      [0, lanternBaseY + 0.038 * S],
      [L.rLantern * 0.42, lanternBaseY + 0.048 * S],
      [L.rLantern * 0.48, lanternBaseY + lanternH * 0.48],
      [L.rLantern * 0.24, lanternTopY - 0.052 * S],
      [0, lanternTopY - 0.042 * S]
    ], lodSeg(10, 8));
    const lanternCore = markNamedPart(makeMesh('tannery_lantern_core', coreGeo, matLanternCore, false));
    lanternCore.position.set(lanternX, 0, lanternZ);
    animGroup.add(lanternCore);
    coreGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const a = (i * 0.5 + 0.25) * Math.PI;
      const bx = lanternX + Math.cos(a) * L.rLantern * 0.98;
      const bz = lanternZ + Math.sin(a) * L.rLantern * 0.98;
      makeStrutBetween(
        `tannery_lantern_bar_${i + 1}`,
        [bx, lanternBaseY + 0.014 * S, bz],
        [bx, lanternTopY - 0.018 * S, bz],
        0.0055 * S,
        matBrass,
        { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  if (L.hasCraftingBundle) {
    const rollGroup = makeGroup('rolled_pelt_bundle');
    rollGroup.position.set(-L.postX * 0.36, L.rRoll, L.frontFootZ + 0.18 * S);
    rollGroup.rotation.y = 0.24;
    animGroup.add(rollGroup);

    const rollOuterGeo = makeLatheProfile([
      [0, -L.rollLen * 0.5],
      [L.rRoll * 0.96, -L.rollLen * 0.5],
      [L.rRoll, -L.rollLen * 0.24],
      [L.rRoll * 0.98, 0],
      [L.rRoll, L.rollLen * 0.24],
      [L.rRoll * 0.96, L.rollLen * 0.5],
      [0, L.rollLen * 0.5]
    ], lodSeg(14, 10));
    const rollOuter = markNamedPart(makeMesh('bundle_pelt_roll', rollOuterGeo, matSuede));
    rollOuter.rotation.z = Math.PI * 0.5;
    rollGroup.add(rollOuter);
    rollOuterGeo.dispose();

    const rollCoreGeo = makeLatheProfile([
      [0, -L.rollLen * 0.5 - 0.014 * S],
      [L.rRoll * 0.72, -L.rollLen * 0.5 - 0.010 * S],
      [L.rRoll * 0.72, L.rollLen * 0.5 + 0.010 * S],
      [0, L.rollLen * 0.5 + 0.014 * S]
    ], lodSeg(12, 8));
    const rollCore = makeMesh('bundle_fur_core', rollCoreGeo, matFur);
    rollCore.rotation.z = Math.PI * 0.5;
    rollGroup.add(rollCore);
    rollCoreGeo.dispose();

    const strapRingGeo = new THREE.TorusGeometry(L.rRoll * 1.03, 0.010 * S, 8, lodSeg(16, 10));
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.018 * S, 0.036 * S, 0.005 * S, 1, 2.8));
    for (const [bi, bx] of [[1, -L.rollLen * 0.26], [2, L.rollLen * 0.26]]) {
      const strap = makeMesh(`bundle_cinch_strap_${bi}`, strapRingGeo, matPatch);
      strap.position.set(bx, 0, 0);
      strap.rotation.y = Math.PI * 0.5;
      rollGroup.add(strap);

      const buckle = makeMesh(`bundle_brass_buckle_${bi}`, buckleGeo, matBrass);
      buckle.position.set(bx, L.rRoll * 1.05, 0.010 * S);
      rollGroup.add(buckle);
    }
    strapRingGeo.dispose();
    buckleGeo.dispose();

    const bowlX = L.postX * 0.36;
    const bowlZ = L.frontFootZ + 0.17 * S;
    const bowlGeo = makeLatheProfile([
      [0, 0],
      [L.rBowl * 0.68, 0],
      [L.rBowl * 0.96, L.bowlH * 0.42],
      [L.rBowl, L.bowlH * 0.88],
      [L.rBowl * 0.94, L.bowlH],
      [L.rBowl * 0.78, L.bowlH],
      [L.rBowl * 0.72, L.bowlH * 0.48],
      [0, L.bowlH * 0.42]
    ], lodSeg(14, 10));
    const bowlMesh = markNamedPart(makeMesh('curing_salt_bowl', bowlGeo, matWood));
    bowlMesh.position.set(bowlX, 0, bowlZ);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const saltGeo = makeSmoothBlob(L.rBowl * 0.66, {
      wSeg: lodSeg(10, 6), hSeg: lodSeg(8, 6), amp: 0.10, freq: 3.2,
      scaleX: 1.0, scaleY: 0.46, scaleZ: 1.0, seed: 53
    });
    const saltMesh = makeMesh('curing_salt_mound', saltGeo, matSalt);
    saltMesh.position.set(bowlX, L.bowlH * 0.76, bowlZ);
    animGroup.add(saltMesh);
    saltGeo.dispose();

    const scraperPts = [
      [-0.08 * S, -0.022 * S],
      [0.06 * S, -0.030 * S],
      [0.095 * S, 0.0],
      [0.06 * S, 0.032 * S],
      [-0.08 * S, 0.024 * S]
    ];
    const scraperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(scraperPts, 0.016 * S, 0.004 * S, {
      axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 1
    }));
    const scraperMesh = markNamedPart(makeMesh('bone_fleshing_scraper', scraperGeo, matBone));
    scraperMesh.position.set(bowlX + 0.02 * S, L.bowlH + 0.010 * S, bowlZ + 0.02 * S);
    scraperMesh.rotation.set(0.06, -0.52, -0.10);
    animGroup.add(scraperMesh);
    scraperGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.topRailY + L.rRail, topRailZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.peltCenterY, evalFrameZ(L.peltCenterY) + L.hideThick * 0.7], [0, 0, 0], {
    provides: 'pickup',
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_pelt_rack_main',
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