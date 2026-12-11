// Asset: camouflage_tarp_canopy | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'camouflage_tarp_canopy',
  name: 'Camouflage Tarp Canopy',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'outdoor_shelter', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'canopy', 'tarp', 'camouflage', 'shelter', 'tactical', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Sheltered floor center under the tarp canopy for camp chairs, firepit props, or crates',
    top_stack: 'Ridge peak anchor for beacon flags, weather vanes, or status signifiers',
    slot_1: 'Under-ridge center hook along the crossbar for hanging lanterns or field gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'woodland_camo',
      options: ['woodland_camo', 'desert_tan', 'alpine_recon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canopySpan: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.6,
      max: 3.8,
      step: 0.3
    },
    canopyHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.15,
      min: 1.85,
      max: 2.45,
      step: 0.15
    },
    hasFieldGear: {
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
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Woodland Field Canopy',
      values: { colorway: 'woodland_camo', accentColor: '', canopySpan: 3.2, canopyHeight: 2.15, hasFieldGear: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Scout Tarp',
      values: { colorway: 'woodland_camo', accentColor: '', canopySpan: 2.6, canopyHeight: 1.85, hasFieldGear: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Desert Outpost',
      values: { colorway: 'desert_tan', accentColor: '', canopySpan: 3.8, canopyHeight: 2.45, hasFieldGear: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Alpine Night Camp',
      values: { colorway: 'alpine_recon', accentColor: '#FF9E2C', canopySpan: 3.2, canopyHeight: 2.30, hasFieldGear: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Sunshade',
      values: { colorway: 'desert_tan', accentColor: '#00E5FF', canopySpan: 3.5, canopyHeight: 2.00, hasFieldGear: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'folding_camp_chair',
    'tactical_field_crate',
    'brass_camp_lantern',
    'campfire_cooking_tripod'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['woodland_camo', 'desert_tan', 'alpine_recon'], 'woodland_camo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canopySpan = clamp(options.canopySpan, 2.6, 3.8, 3.2);
  const canopyHeight = clamp(options.canopyHeight, 1.85, 2.45, 2.15);
  const hasFieldGear = options.hasFieldGear !== undefined ? Boolean(options.hasFieldGear) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, canopySpan, canopyHeight, hasFieldGear, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    woodland_camo: {
      tarpBase: '#4B6B43', camoDark: '#2C3F28', camoLight: '#8E815E', camoTan: '#6E563A',
      trim: '#363E34', pole: '#4B535C', brass: '#D4A24C', rope: '#C8B287',
      wood: '#8A5D36', bedroll: '#B85C3A', leather: '#5A3A22', sandbag: '#9C8A6B', glow: '#FF9E2C'
    },
    desert_tan: {
      tarpBase: '#C6A67B', camoDark: '#785B40', camoLight: '#E3D1AE', camoTan: '#9C7B56',
      trim: '#564738', pole: '#5D5852', brass: '#D4A24C', rope: '#DCCBA8',
      wood: '#9A693D', bedroll: '#3B6A6A', leather: '#5E3E24', sandbag: '#B89E78', glow: '#FF9E2C'
    },
    alpine_recon: {
      tarpBase: '#CBD5DD', camoDark: '#4B5A68', camoLight: '#ECF1F5', camoTan: '#8696A4',
      trim: '#353F49', pole: '#3E4752', brass: '#CCA048', rope: '#E0783E',
      wood: '#6D523A', bedroll: '#2E5D88', leather: '#4C3626', sandbag: '#8D9AA6', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.woodland_camo;
  const glowHex = resolveHex(accentColor, pal.glow);

  const tarpW = canopySpan * S;
  const tarpD = 2.55 * S;
  const ridgeY = canopyHeight * S;
  const pitchH = 0.56 * S;
  const eaveY = ridgeY - pitchH;
  const tarpThick = 0.044 * S;
  const tarpSag = 0.11 * S;
  const poleHalfX = tarpW * 0.45;
  const cornerHalfZ = tarpD * 0.46;
  const stakeOutX = tarpW * 0.5 + 0.46 * S;
  const stakeOutZ = tarpD * 0.5 + 0.42 * S;
  const rPole = 0.032 * S;
  const rFoot = 0.072 * S;
  const rGrommet = 0.036 * S;
  const rRope = 0.011 * S;
  const rBedroll = 0.145 * S;

  const L = strictLayout({
    S, tarpW, tarpD, ridgeY, pitchH, eaveY, tarpThick, tarpSag,
    poleHalfX, cornerHalfZ, stakeOutX, stakeOutZ,
    rPole, rFoot, rGrommet, rRope, rBedroll, hasFieldGear
  });

  const matTarp = makeMat('mat_canopy_tarp', 'cloth_accent', {
    color: pal.tarpBase, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matCamoDark = makeMat('mat_canopy_camo_dark', 'cloth_accent', {
    color: pal.camoDark, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matCamoLight = makeMat('mat_canopy_camo_light', 'cloth_accent', {
    color: pal.camoLight, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matCamoTan = makeMat('mat_canopy_camo_tan', 'cloth_accent', {
    color: pal.camoTan, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matTrim = makeMat('mat_canopy_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'cloth'
  });
  const matPole = makeMat('mat_canopy_pole', 'metal_hardware', {
    color: pal.pole, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_canopy_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matRope = makeMat('mat_canopy_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.80, metalness: 0.02
  });
  const matRubber = makeMat('mat_canopy_rubber', 'secondary_trim', {
    color: '#2B3036', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matSandbag = makeMat('mat_canopy_sandbag', 'cloth_accent', {
    color: pal.sandbag, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_canopy_crate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matBedroll = makeMat('mat_canopy_bedroll', 'cloth_accent', {
    color: pal.bedroll, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_canopy_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.68, metalness: 0.03, microKind: 'leather'
  });
  const matGlow = makeMat('mat_canopy_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.woodland_camo;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_canopy_tarp) matByName.mat_canopy_tarp.color.set(p.tarpBase);
    if (matByName.mat_canopy_camo_dark) matByName.mat_canopy_camo_dark.color.set(p.camoDark);
    if (matByName.mat_canopy_camo_light) matByName.mat_canopy_camo_light.color.set(p.camoLight);
    if (matByName.mat_canopy_camo_tan) matByName.mat_canopy_camo_tan.color.set(p.camoTan);
    if (matByName.mat_canopy_trim) matByName.mat_canopy_trim.color.set(p.trim);
    if (matByName.mat_canopy_pole) matByName.mat_canopy_pole.color.set(p.pole);
    if (matByName.mat_canopy_brass) matByName.mat_canopy_brass.color.set(p.brass);
    if (matByName.mat_canopy_rope) matByName.mat_canopy_rope.color.set(p.rope);
    if (matByName.mat_canopy_sandbag) matByName.mat_canopy_sandbag.color.set(p.sandbag);
    if (matByName.mat_canopy_crate_wood) matByName.mat_canopy_crate_wood.color.set(p.wood);
    if (matByName.mat_canopy_bedroll) matByName.mat_canopy_bedroll.color.set(p.bedroll);
    if (matByName.mat_canopy_leather) matByName.mat_canopy_leather.color.set(p.leather);
    if (matByName.mat_canopy_lantern_glow) {
      matByName.mat_canopy_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_canopy_lantern_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_canopy_lantern_glow, gHex, 1.55);
    }
  });

  // 1. Primary Tarp Canopy & Ridge Seam
  const tarpGeo = makeFlaredRoof(L.tarpW, L.pitchH, L.tarpD, L.tarpThick, L.tarpSag, { ridgeAxis: 'x' });
  const tarpMesh = markNamedPart(makeMesh('canopy_tarp_sheet', tarpGeo, matTarp));
  tarpMesh.position.set(0, L.eaveY, 0);
  animGroup.add(tarpMesh);
  tarpGeo.dispose();

  const ridgeTape = markNamedPart(makeMesh(
    'canopy_ridge_tape',
    makeRoundedBox(L.tarpW + 0.04 * S, 0.036 * S, 0.14 * S, 0.012 * S, 2, 2.4),
    matTrim
  ));
  ridgeTape.position.set(0, L.eaveY + L.pitchH + L.tarpThick * 0.5 + 0.008 * S, 0);
  animGroup.add(ridgeTape);

  // 2. Sculpted 3D Camouflage Patches (Front & Back Slopes)
  const camoShapes = [
    [[-0.36, -0.14], [-0.14, -0.24], [0.24, -0.18], [0.38, 0.04], [0.16, 0.22], [-0.22, 0.16]],
    [[-0.28, -0.18], [0.08, -0.22], [0.32, -0.04], [0.22, 0.18], [-0.12, 0.20], [-0.34, 0.04]],
    [[-0.24, -0.14], [0.16, -0.16], [0.28, 0.06], [0.06, 0.18], [-0.26, 0.10]]
  ];
  const camoMats = [matCamoDark, matCamoLight, matCamoTan];
  const camoSpecs = [
    [-0.30, 0.24, 0, 0, 0.18, 1.05],
    [0.06, 0.30, 1, 1, -0.22, 0.96],
    [0.32, 0.20, 2, 0, 0.30, 0.92],
    [-0.14, 0.36, 2, 2, -0.14, 0.88],
    [0.20, 0.38, 0, 2, 0.26, 0.84],
    [-0.28, -0.24, 1, 0, -0.20, 1.04],
    [0.04, -0.28, 0, 1, 0.25, 0.98],
    [0.31, -0.22, 2, 0, -0.28, 0.94],
    [-0.12, -0.37, 0, 2, 0.15, 0.86],
    [0.18, -0.36, 1, 2, -0.18, 0.88]
  ];
  const dzStep = 0.06 * S;
  for (let i = 0; i < camoSpecs.length; i++) {
    const [fx, fz, mIdx, sIdx, yaw, sc] = camoSpecs[i];
    const px = fx * L.tarpW;
    const pz = fz * L.tarpD;
    const yC = evalFlaredRoofY(px, pz, L.tarpW, L.pitchH, L.tarpD, L.tarpSag, 'x');
    const yA = evalFlaredRoofY(px, pz - dzStep, L.tarpW, L.pitchH, L.tarpD, L.tarpSag, 'x');
    const yB = evalFlaredRoofY(px, pz + dzStep, L.tarpW, L.pitchH, L.tarpD, L.tarpSag, 'x');
    const slopeRad = Math.atan2(yB - yA, dzStep * 2);
    const pts = camoShapes[sIdx].map(([u, v]) => [u * S * sc, v * S * sc]);
    const patchGeo = makeBeveledExtrude(pts, 0.016 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.045 * S, bevelSegments: 1 });
    const patch = makeMesh(`camo_patch_${i + 1}`, patchGeo, camoMats[mIdx]);
    patch.position.set(px, L.eaveY + yC + L.tarpThick * 0.5 + 0.006 * S, pz);
    patch.rotation.order = 'XYZ';
    patch.rotation.set(-slopeRad, yaw, 0);
    animGroup.add(patch);
    patchGeo.dispose();
  }

  // 3. Telescoping Center Ridge Poles & Overhead Crossbar
  const ridgePoleH = L.eaveY + L.pitchH + 0.03 * S;
  const ridgePoleGeo = makeLatheProfile([
    [0, 0], [L.rPole * 1.15, 0], [L.rPole * 1.12, ridgePoleH * 0.52],
    [L.rPole * 0.92, ridgePoleH * 0.54], [L.rPole * 0.88, ridgePoleH],
    [L.rPole * 0.38, ridgePoleH + 0.055 * S], [0, ridgePoleH + 0.065 * S]
  ], 10);
  const footPadGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 0.94, 0.028 * S], [L.rPole * 1.35, 0.055 * S], [0, 0.055 * S]
  ], 10);
  const collarGeo = makeLatheProfile([
    [0, -0.036 * S], [L.rPole * 1.48, -0.036 * S], [L.rPole * 1.54, 0], [L.rPole * 1.48, 0.036 * S], [0, 0.036 * S]
  ], 10);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.poleHalfX;
    const pole = markNamedPart(makeMesh(`ridge_pole_${tag}`, ridgePoleGeo, matPole));
    pole.position.set(px, 0, 0);
    const foot = makeMesh(`ridge_foot_${tag}`, footPadGeo, matRubber);
    foot.position.set(px, 0, 0);
    const collar = makeMesh(`ridge_collar_${tag}`, collarGeo, matBrass);
    collar.position.set(px, ridgePoleH * 0.53, 0);
    animGroup.add(pole, foot, collar);
  }
  ridgePoleGeo.dispose();

  const crossbarY = L.eaveY + L.pitchH - 0.06 * S;
  markNamedPart(makeStrutBetween(
    'ridge_crossbar',
    [-L.poleHalfX, crossbarY, 0],
    [L.poleHalfX, crossbarY, 0],
    L.rPole * 0.72,
    matPole,
    { parent: animGroup, embed: 0.025 * S }
  ));

  // 4. Corner Telescoping Poles, Reinforced Grommets, Guy-Lines & Angled Stakes
  const cornerRoofY = evalFlaredRoofY(L.poleHalfX, L.cornerHalfZ, L.tarpW, L.pitchH, L.tarpD, L.tarpSag, 'x');
  const cornerTopY = L.eaveY + cornerRoofY;
  const cornerPoleGeo = makeLatheProfile([
    [0, 0], [L.rPole * 0.98, 0], [L.rPole * 0.95, cornerTopY * 0.52],
    [L.rPole * 0.78, cornerTopY * 0.54], [L.rPole * 0.75, cornerTopY + 0.015 * S],
    [L.rPole * 0.34, cornerTopY + 0.062 * S], [0, cornerTopY + 0.070 * S]
  ], 10);
  const cornerPatchGeo = makeRoundedBox(0.18 * S, 0.026 * S, 0.18 * S, 0.008 * S, 1, 2.5);
  const grommetGeo = new THREE.TorusGeometry(L.rGrommet, 0.011 * S, 8, 14);
  const tensionerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.072 * S, 0.006 * S, 1, 2.8));
  const stakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.24 * S, 0.028 * S, 0.006 * S, 1, 2.8));
  const stakeCapGeo = makeRoundedBox(0.054 * S, 0.034 * S, 0.054 * S, 0.008 * S, 1, 2.6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * L.poleHalfX;
      const cz = sz * L.cornerHalfZ;

      const cPole = markNamedPart(makeMesh(`corner_pole_${tag}`, cornerPoleGeo, matPole));
      cPole.position.set(cx, 0, cz);
      const cFoot = makeMesh(`corner_foot_${tag}`, footPadGeo, matRubber);
      cFoot.position.set(cx, 0, cz);
      const cCollar = makeMesh(`corner_collar_${tag}`, collarGeo, matBrass);
      cCollar.position.set(cx, cornerTopY * 0.53, cz);

      const cPatch = makeMesh(`corner_webbing_${tag}`, cornerPatchGeo, matTrim);
      cPatch.position.set(cx, cornerTopY + L.tarpThick * 0.5 + 0.006 * S, cz);
      cPatch.rotation.x = sz * 0.24;

      const grom = makeMesh(`corner_grommet_${tag}`, grommetGeo, matBrass);
      grom.position.set(cx, cornerTopY + L.tarpThick * 0.5 + 0.016 * S, cz);
      grom.rotation.x = Math.PI * 0.5 + sz * 0.24;

      animGroup.add(cPole, cFoot, cCollar, cPatch, grom);

      const stX = sx * L.stakeOutX;
      const stZ = sz * L.stakeOutZ;
      const stakeTilt = 0.28;
      const stakeDirX = sx * 0.707;
      const stakeDirZ = sz * 0.707;
      const stakeGroup = makeGroup(`stake_group_${tag}`);
      stakeGroup.position.set(stX, 0, stZ);
      stakeGroup.rotation.y = Math.atan2(stakeDirX, stakeDirZ);

      const stakeMesh = makeMesh(`ground_stake_${tag}`, stakeGeo, matPole);
      stakeMesh.position.set(0, 0.115 * S, 0.025 * S);
      stakeMesh.rotation.x = stakeTilt;
      const stakeCap = makeMesh(`stake_cap_${tag}`, stakeCapGeo, matBrass);
      stakeCap.position.set(0, 0.225 * S, 0.062 * S);
      stakeCap.rotation.x = stakeTilt;
      stakeGroup.add(stakeMesh, stakeCap);
      animGroup.add(stakeGroup);

      const ropeStart = [cx, cornerTopY + 0.012 * S, cz];
      const ropeEnd = [stX + stakeDirX * 0.045 * S, 0.175 * S, stZ + stakeDirZ * 0.045 * S];
      makeStrutBetween(`guyline_${tag}`, ropeStart, ropeEnd, L.rRope, matRope, { parent: animGroup, embed: 0.015 * S });

      const midX = ropeStart[0] * 0.35 + ropeEnd[0] * 0.65;
      const midY = ropeStart[1] * 0.35 + ropeEnd[1] * 0.65;
      const midZ = ropeStart[2] * 0.35 + ropeEnd[2] * 0.65;
      const tens = makeMesh(`line_tensioner_${tag}`, tensionerGeo, matBrass);
      tens.position.set(midX, midY, midZ);
      tens.lookAt(ropeStart[0], ropeStart[1], ropeStart[2]);
      animGroup.add(tens);
    }
  }
  cornerPoleGeo.dispose(); footPadGeo.dispose(); collarGeo.dispose();
  cornerPatchGeo.dispose(); grommetGeo.dispose(); tensionerGeo.dispose();
  stakeGeo.dispose(); stakeCapGeo.dispose();

  // Weighted Anchor Sandbags at Front Corner Poles
  const bagGeo = makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.09, freq: 2.6, scaleX: 1.35, scaleY: 0.48, scaleZ: 0.85, seed: 11 });
  for (const sx of [-1, 1]) {
    const bag = makeMesh(`anchor_sandbag_${sx > 0 ? 'l' : 'r'}`, bagGeo, matSandbag);
    bag.position.set(sx * (L.poleHalfX - 0.11 * S), 0.072 * S, L.cornerHalfZ - 0.08 * S);
    bag.rotation.y = sx * 0.42;
    animGroup.add(bag);
  }
  bagGeo.dispose();

  // 5. Optional Field Gear (Supply Crate, Rolled Bedroll & Hanging Camp Lantern)
  if (L.hasFieldGear) {
    // A. Tactical Field Supply Crate (Asymmetric Left-Rear)
    const crateGroup = makeGroup('field_crate_group');
    crateGroup.position.set(-L.tarpW * 0.21, 0, -L.tarpD * 0.14);
    crateGroup.rotation.y = 0.22;

    const cW = 0.72 * S, cH = 0.42 * S, cD = 0.48 * S;
    const crateBody = markNamedPart(makeMesh('field_crate_body', makeRoundedBox(cW, cH, cD, 0.025 * S, 2, 2.5, 0.96), matWood));
    crateBody.position.set(0, cH * 0.5, 0);
    const crateLid = makeMesh('field_crate_lid', bakeConvexEdgeHighlight(makeRoundedBox(cW + 0.036 * S, 0.075 * S, cD + 0.036 * S, 0.018 * S, 2, 2.5)), matTrim);
    crateLid.position.set(0, cH + 0.026 * S, 0);
    crateGroup.add(crateBody, crateLid);

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, cH + 0.012 * S, 0.062 * S, 0.010 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const bmp = makeMesh(`crate_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matPole);
        bmp.position.set(sx * (cW * 0.5 - 0.018 * S), cH * 0.5, sz * (cD * 0.5 - 0.018 * S));
        crateGroup.add(bmp);
      }
      const handle = makeMesh(`crate_handle_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.048 * S, 0.010 * S, 8, 12), matBrass);
      handle.rotation.y = Math.PI * 0.5;
      handle.position.set(sx * (cW * 0.5 + 0.012 * S), cH * 0.58, 0);
      crateGroup.add(handle);
    }
    bumperGeo.dispose();

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.095 * S, 0.026 * S, 0.006 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const latch = makeMesh(`crate_latch_${sx > 0 ? 'l' : 'r'}`, latchGeo, matBrass);
      latch.position.set(sx * cW * 0.26, cH - 0.02 * S, cD * 0.5 + 0.012 * S);
      crateGroup.add(latch);
    }
    latchGeo.dispose();

    const stencilMat = makeCanvasDecal('mat_crate_stencil', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B322A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = '#E8DFC8';
      ctx2d.font = 'bold 42px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('CAMP-04', w * 0.5, h * 0.46, w - 64);
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.font = 'bold 26px monospace';
      ctx2d.fillText('FIELD SUPPLY', w * 0.5, h * 0.76, w - 64);
    }, { width: 512, height: 256, roughness: 0.46, metalness: 0.10 });
    mountSurfaceDecal('field_crate_stencil', crateBody, stencilMat, [0.46 * S, 0.22 * S], {
      face: '+z', surfaceOffset: 0.005 * S, parent: crateGroup
    });
    animGroup.add(crateGroup);

    // B. Rolled Bedroll with Leather Straps (Asymmetric Right-Rear)
    const bedGroup = makeGroup('camp_bedroll_group');
    bedGroup.position.set(L.tarpW * 0.23, L.rBedroll, -L.tarpD * 0.10);
    bedGroup.rotation.y = -0.28;

    const rollLen = 0.74 * S;
    const rollGeo = makeLatheProfile([
      [0, -rollLen * 0.5], [L.rBedroll * 0.88, -rollLen * 0.5], [L.rBedroll, -rollLen * 0.45],
      [L.rBedroll * 0.96, 0], [L.rBedroll, rollLen * 0.45], [L.rBedroll * 0.88, rollLen * 0.5], [0, rollLen * 0.5]
    ], 14);
    rollGeo.rotateZ(-Math.PI * 0.5);
    const rollMesh = markNamedPart(makeMesh('camp_bedroll', rollGeo, matBedroll));
    bedGroup.add(rollMesh);
    rollGeo.dispose();

    const strapGeo = new THREE.TorusGeometry(L.rBedroll * 1.01, 0.015 * S, 8, 16);
    strapGeo.rotateY(Math.PI * 0.5);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.044 * S, 0.022 * S, 0.005 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const strap = makeMesh(`bedroll_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matLeather);
      strap.position.set(sx * rollLen * 0.28, 0, 0);
      const buckle = makeMesh(`bedroll_buckle_${sx > 0 ? 'l' : 'r'}`, buckleGeo, matBrass);
      buckle.position.set(sx * rollLen * 0.28, L.rBedroll * 0.98, 0.032 * S);
      bedGroup.add(strap, buckle);
    }
    strapGeo.dispose(); buckleGeo.dispose();
    animGroup.add(bedGroup);

    // C. Hanging Camp Lantern on Ridge Crossbar (Asymmetric Right-Center)
    const lanX = 0.26 * S;
    const lanTopY = crossbarY - 0.18 * S;
    const lanH = 0.26 * S;
    const rLan = 0.088 * S;

    makeStrutBetween('lantern_hang_cord', [lanX, crossbarY, 0], [lanX, lanTopY + 0.02 * S, 0], 0.010 * S, matRope, { parent: animGroup, embed: 0.015 * S });
    const carabiner = makeMesh('lantern_carabiner', new THREE.TorusGeometry(0.026 * S, 0.007 * S, 8, 12), matBrass);
    carabiner.position.set(lanX, crossbarY - 0.025 * S, 0);
    animGroup.add(carabiner);

    const lanGroup = makeGroup('camp_lantern_group');
    lanGroup.position.set(lanX, lanTopY, 0);

    const lanCapGeo = makeLatheProfile([
      [0, 0.02 * S], [0.035 * S, 0.018 * S], [rLan * 1.18, -0.045 * S], [rLan * 0.96, -0.058 * S], [0, -0.058 * S]
    ], 12);
    const lanBaseGeo = makeLatheProfile([
      [0, -lanH + 0.055 * S], [rLan * 0.96, -lanH + 0.055 * S], [rLan * 1.08, -lanH + 0.015 * S], [rLan * 0.92, -lanH], [0, -lanH]
    ], 12);
    const lanCoreGeo = makeLatheProfile([
      [0, -0.052 * S], [rLan * 0.72, -0.052 * S], [rLan * 0.78, -lanH * 0.5], [rLan * 0.72, -lanH + 0.050 * S], [0, -lanH + 0.050 * S]
    ], 12);

    const lanCap = markNamedPart(makeMesh('lantern_hood', lanCapGeo, matPole));
    const lanBase = makeMesh('lantern_base', lanBaseGeo, matBrass);
    const lanCore = markNamedPart(makeMesh('lantern_glow_core', lanCoreGeo, matGlow, false));
    lanGroup.add(lanCap, lanBase, lanCore);
    lanCapGeo.dispose(); lanBaseGeo.dispose(); lanCoreGeo.dispose();

    for (let k = 0; k < 4; k++) {
      const ang = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
      const gx = Math.cos(ang) * rLan * 0.92;
      const gz = Math.sin(ang) * rLan * 0.92;
      makeStrutBetween(`lantern_guard_${k + 1}`, [gx, -0.048 * S, gz], [gx, -lanH + 0.045 * S, gz], 0.008 * S, matBrass, { parent: lanGroup, embed: 0.012 * S });
    }
    animGroup.add(lanGroup);
  }

  // 6. Standard Interactive Prop Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, 0, 0.28 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.eaveY + L.pitchH + L.tarpThick * 0.5 + 0.026 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [-0.24 * S, crossbarY - 0.025 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(tarpMesh, {
    name: 'col_canopy_roof',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  for (const sx of [-1, 1]) {
    addCollider({
      name: `col_pole_side_${sx > 0 ? 'l' : 'r'}`,
      type: 'box',
      parentNode: animGroup,
      center: [sx * L.poleHalfX, cornerTopY * 0.5, 0],
      halfExtents: [0.09 * S, cornerTopY * 0.5, L.cornerHalfZ + 0.08 * S],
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