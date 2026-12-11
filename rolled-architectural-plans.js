// Asset: rolled_architectural_plans | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Stylized architectural blueprint roll bundle with hinged leather scroll case, straps & drafting tools.
// Rig: hinge_mechanism (lid_pivot on rear scroll case) | Align: bottom-only | PBR: vinyl_chibi

export const meta = {
  id: 'rolled_architectural_plans',
  name: 'Rolled Architectural Plans',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_blueprint', 'customizable_colorway'],
  sceneTags: ['architecture', 'blueprint', 'plans', 'scroll', 'drafting', 'crafting', 'studio', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the hinged leather scroll tube for spare blueprints or relics',
    top_stack: 'Top saddle of the rolled blueprint bundle for small drafting props',
    slot_1: 'Front drafting area on the unrolled plan sheet for miniatures or stamps'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cyanotype_blue',
      options: ['cyanotype_blue', 'vellum_parchment', 'slate_technical']
    },
    planLength: {
      type: 'number',
      group: 'proportion',
      default: 0.84,
      min: 0.64,
      max: 1.04,
      step: 0.04
    },
    rollCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasDraftingTools: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.15,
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
      label: 'Cyanotype Studio Bundle',
      values: { colorway: 'cyanotype_blue', planLength: 0.84, rollCount: 4, hasDraftingTools: true, openAmount: 0.15, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Rolls',
      values: { colorway: 'vellum_parchment', planLength: 0.64, rollCount: 3, hasDraftingTools: false, openAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Master Architect Archive',
      values: { colorway: 'cyanotype_blue', planLength: 1.04, rollCount: 5, hasDraftingTools: true, openAmount: 0.65, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Late-Night Drafting Desk',
      values: { colorway: 'slate_technical', planLength: 0.88, rollCount: 4, hasDraftingTools: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Vellum Scroll Trio',
      values: { colorway: 'vellum_parchment', planLength: 0.96, rollCount: 3, hasDraftingTools: true, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'architect_drafting_table',
    'brass_drafting_compass_set',
    'leather_blueprint_tube_rack',
    'architectural_scale_model_diorama'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cyanotype_blue', 'vellum_parchment', 'slate_technical'], 'cyanotype_blue');
  const planLength = clamp(options.planLength, 0.64, 1.04, 0.84);
  const rollCount = clampInt(options.rollCount, 3, 5, 4);
  const hasDraftingTools = options.hasDraftingTools !== undefined ? Boolean(options.hasDraftingTools) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, planLength, rollCount, hasDraftingTools, openAmount, nightMode, scale: scaleVal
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
    cyanotype_blue: {
      paper: '#275DAD',
      paperAlt: '#326EC2',
      paperInner: '#F3EEE1',
      lineInk: '#EEF6FF',
      leather: '#6B4226',
      wood: '#8C5E36',
      brass: '#D4A24C',
      steel: '#464E59',
      glow: '#FF9E2C'
    },
    vellum_parchment: {
      paper: '#E8D9B8',
      paperAlt: '#DFCCA4',
      paperInner: '#FBF5E6',
      lineInk: '#3D4F6B',
      leather: '#523420',
      wood: '#6E4726',
      brass: '#C9963E',
      steel: '#3A414A',
      glow: '#FF9E2C'
    },
    slate_technical: {
      paper: '#3B4859',
      paperAlt: '#4A596D',
      paperInner: '#E5ECF2',
      lineInk: '#8FE8FF',
      leather: '#3E3632',
      wood: '#5E4B3B',
      brass: '#B8C4D0',
      steel: '#2F3640',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cyanotype_blue;

  const S = scaleVal;
  const lenX = planLength * S;
  const rTube = 0.056 * S;
  const tubeWall = 0.010 * S;
  const tubeLen = lenX * 0.96;
  const rRoll = 0.042 * S;
  const rInnerRoll = rTube - tubeWall - 0.006 * S;
  const cradleFootH = 0.012 * S;
  const cradleSeatY = 0.022 * S;
  const tubeZ = -0.155 * S;
  const tubeY = cradleSeatY + rTube;
  const lidHingeY = tubeY;
  const lidHingeZ = tubeZ - rTube;
  const zRow1Start = tubeZ + rTube + rRoll + 0.020 * S;
  const rollStepZ = rRoll * 2.0 + 0.004 * S;
  const yRow1 = cradleSeatY + rRoll;
  const yRow2 = yRow1 + rRoll * Math.sqrt(3) + 0.002 * S;
  const bottomRollCount = rollCount >= 4 ? 3 : 2;
  const zFrontRoll = zRow1Start + (bottomRollCount - 1) * rollStepZ;
  const cradleMinZ = tubeZ - rTube - 0.018 * S;
  const cradleMaxZ = zFrontRoll + rRoll + 0.022 * S;
  const cradleD = cradleMaxZ - cradleMinZ;
  const cradleCenterZ = (cradleMinZ + cradleMaxZ) * 0.5;
  const sheetW = lenX * 0.88;
  const sheetD = 0.27 * S;
  const sheetThick = 0.006 * S;
  const sheetZ = zFrontRoll + rRoll + sheetD * 0.5 + 0.026 * S;
  const rSheetCurl = 0.014 * S;
  const rLoupe = 0.036 * S;

  const L = strictLayout({
    S, lenX, rTube, tubeWall, tubeLen, rRoll, rInnerRoll,
    cradleFootH, cradleSeatY, tubeZ, tubeY, lidHingeY, lidHingeZ,
    zRow1Start, rollStepZ, yRow1, yRow2, bottomRollCount, zFrontRoll,
    cradleMinZ, cradleMaxZ, cradleD, cradleCenterZ,
    sheetW, sheetD, sheetThick, sheetZ, rSheetCurl, rLoupe
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const weatherMode = roleProfile.weatheringPreset || 'subtle';

  const matPaper = makeMat('mat_blueprint_paper', 'primary_surface', {
    color: pal.paper, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', weathering: weatherMode
  });
  const matPaperAlt = makeMat('mat_blueprint_alt', 'primary_surface', {
    color: pal.paperAlt, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', weathering: weatherMode
  });
  const matPaperInner = makeMat('mat_paper_inner', 'cloth_accent', {
    color: pal.paperInner, roughness: 0.88, metalness: 0.01
  });
  const matLeather = makeMat('mat_leather_case', 'secondary_trim', {
    color: pal.leather, roughness: 0.68, metalness: 0.04,
    microTexture: true, microKind: 'leather', weathering: weatherMode
  });
  const matWood = makeMat('mat_oak_cradle', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: weatherMode
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_dark_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_loupe_glass', 'glass_clear', {
    color: '#AEE4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_loupe_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.14, metalness: 0.12,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cyanotype_blue;
    if (matByName.mat_blueprint_paper) matByName.mat_blueprint_paper.color.set(p.paper);
    if (matByName.mat_blueprint_alt) matByName.mat_blueprint_alt.color.set(p.paperAlt);
    if (matByName.mat_paper_inner) matByName.mat_paper_inner.color.set(p.paperInner);
    if (matByName.mat_leather_case) matByName.mat_leather_case.color.set(p.leather);
    if (matByName.mat_oak_cradle) matByName.mat_oak_cradle.color.set(p.wood);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_dark_steel) matByName.mat_dark_steel.color.set(p.steel);
    if (matByName.mat_loupe_glow) {
      matByName.mat_loupe_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_loupe_glow, p.glow, 0.18);
      setNightEmissive(matByName.mat_loupe_glow, p.glow, 1.45);
    }
  });

  // 1. Twin Sculpted Oak Drafting Cradle Rails (grounded at y = 0)
  const cradleThickX = 0.048 * S;
  const cradleLipH = 0.050 * S;
  const cradlePts = [
    [L.cradleMinZ, 0],
    [L.cradleMaxZ, 0],
    [L.cradleMaxZ, cradleLipH],
    [L.cradleMaxZ - 0.018 * S, cradleLipH],
    [L.cradleMaxZ - 0.026 * S, L.cradleSeatY],
    [L.cradleMinZ + 0.026 * S, L.cradleSeatY],
    [L.cradleMinZ + 0.018 * S, cradleLipH],
    [L.cradleMinZ, cradleLipH]
  ];
  const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, cradleThickX, 0.005 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  const pinGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  const cradleX = L.lenX * 0.29;
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const rail = markNamedPart(makeMesh(`oak_cradle_${sideTag}`, cradleGeo, matWood));
    rail.position.set(sx * cradleX, 0, 0);
    animGroup.add(rail);
    for (const [endTag, ez] of [['f', L.cradleMaxZ - 0.010 * S], ['b', L.cradleMinZ + 0.010 * S]]) {
      const pin = makeMesh(`cradle_pin_${sideTag}_${endTag}`, pinGeo, matBrass);
      pin.position.set(sx * (cradleX + sx * cradleThickX * 0.5), cradleLipH * 0.62, ez);
      animGroup.add(pin);
    }
  }
  cradleGeo.dispose();
  pinGeo.dispose();

  // Cross-tie dowel linking the two oak cradles underneath the rolls
  const tieBar = makeStrutBetween('cradle_cross_tie', [-cradleX, L.cradleSeatY * 0.55, L.cradleCenterZ], [cradleX, L.cradleSeatY * 0.55, L.cradleCenterZ], 0.009 * S, matBrass, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });
  markNamedPart(tieBar);

  // 2. Rear Hinged Leather & Brass Blueprint Storage Tube (Clamshell Lower Trough + Hinged Upper Lid)
  const makeHalfShellProfile = (rOut, rIn, isUpper) => {
    const seg = 14;
    const pts = [];
    for (let i = 0; i <= seg; i++) {
      const a = isUpper ? (i / seg) * Math.PI : Math.PI + (i / seg) * Math.PI;
      pts.push([Math.cos(a) * rOut, Math.sin(a) * rOut]);
    }
    for (let i = seg; i >= 0; i--) {
      const a = isUpper ? (i / seg) * Math.PI : Math.PI + (i / seg) * Math.PI;
      pts.push([Math.cos(a) * rIn, Math.sin(a) * rIn]);
    }
    return pts;
  };

  const lowerShellGeo = makeBeveledExtrude(makeHalfShellProfile(L.rTube, L.rTube - L.tubeWall, false), L.tubeLen, 0.003 * S, {
    axis: 'x', bevelSegments: 1
  });
  const lowerTubeMesh = markNamedPart(makeMesh('scroll_tube_base', lowerShellGeo, matLeather));
  lowerTubeMesh.position.set(0, L.tubeY, L.tubeZ);
  animGroup.add(lowerTubeMesh);
  lowerShellGeo.dispose();

  // Watertight brass end caps on the rear scroll tube
  const capH = 0.022 * S;
  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rTube * 0.94, 0],
    [L.rTube * 1.04, capH * 0.25],
    [L.rTube * 1.04, capH * 0.78],
    [L.rTube * 0.88, capH],
    [0, capH]
  ], 18));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const cap = makeMesh(`scroll_tube_cap_${sideTag}`, capGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (L.tubeLen * 0.5 - 0.004 * S), L.tubeY, L.tubeZ);
    animGroup.add(cap);
  }
  capGeo.dispose();

  // Rear brass hinge knuckles bridging tube base and hinged lid
  const hingeKnuckleGeo = makeRoundedBox(0.036 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.6);
  for (const [hIdx, hx] of [[1, -L.tubeLen * 0.30], [2, L.tubeLen * 0.30]]) {
    const kn = makeMesh(`tube_hinge_knuckle_${hIdx}`, hingeKnuckleGeo, matBrass);
    kn.position.set(hx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(kn);
  }
  hingeKnuckleGeo.dispose();

  // Spare master blueprint roll nestled inside the openable rear tube
  const buildScrollMesh = (name, rOut, len, matOuter, parentNode, posXYZ) => {
    const hl = len * 0.5;
    const rCore = rOut * 0.36;
    const rMid = rOut * 0.72;
    const latheGeo = makeLatheProfile([
      [0, -hl + 0.016 * S],
      [rCore, -hl + 0.016 * S],
      [rCore, -hl],
      [rMid, -hl],
      [rOut, -hl + 0.004 * S],
      [rOut, hl - 0.004 * S],
      [rMid, hl],
      [rCore, hl],
      [rCore, hl - 0.016 * S],
      [0, hl - 0.016 * S]
    ], 18);
    const mesh = makeMesh(name, latheGeo, matOuter);
    mesh.rotation.z = -Math.PI * 0.5;
    mesh.position.set(posXYZ[0], posXYZ[1], posXYZ[2]);
    parentNode.add(mesh);
    latheGeo.dispose();

    const endRingGeo = new THREE.TorusGeometry(rOut * 0.64, rOut * 0.13, 6, 16);
    for (const [eTag, sx] of [['l', 1], ['r', -1]]) {
      const ring = makeMesh(`${name}_spiral_${eTag}`, endRingGeo, matPaperInner);
      ring.rotation.y = Math.PI * 0.5;
      ring.position.set(posXYZ[0] + sx * (hl - 0.002 * S), posXYZ[1], posXYZ[2]);
      parentNode.add(ring);
    }
    endRingGeo.dispose();
    return mesh;
  };

  const innerRoll = buildScrollMesh('tube_master_roll', L.rInnerRoll, L.tubeLen * 0.90, matPaperAlt, animGroup, [0, L.tubeY - 0.002 * S, L.tubeZ]);
  markNamedPart(innerRoll);

  // Hinged Upper Lid of the Rear Scroll Case (Zeroed Rest Pose, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const upperShellGeo = makeBeveledExtrude(makeHalfShellProfile(L.rTube, L.rTube - L.tubeWall, true), L.tubeLen - 0.008 * S, 0.003 * S, {
    axis: 'x', bevelSegments: 1
  });
  const lidMesh = markNamedPart(makeMesh('scroll_tube_lid', upperShellGeo, matLeather));
  lidMesh.position.set(0, 0, L.rTube);
  lidOffset.add(lidMesh);
  upperShellGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHalfShellProfile(L.rTube + 0.005 * S, L.rTube - 0.002 * S, true), 0.026 * S, 0.002 * S, {
    axis: 'x', bevelSegments: 1
  }));
  for (const [bIdx, bx] of [[1, -L.tubeLen * 0.30], [2, L.tubeLen * 0.30]]) {
    const band = makeMesh(`tube_lid_band_${bIdx}`, lidBandGeo, matBrass);
    band.position.set(bx, 0, L.rTube);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.028 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const clasp = makeMesh('tube_lid_clasp', claspGeo, matBrass);
  clasp.position.set(0, 0.008 * S, L.rTube * 2.0 + 0.004 * S);
  lidOffset.add(clasp);
  claspGeo.dispose();

  const claspGem = makeMesh('tube_clasp_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0))), matGlow, false);
  claspGem.position.set(0, 0.009 * S, L.rTube * 2.0 + 0.013 * S);
  lidOffset.add(claspGem);

  // 3. Primary Hero Mass: Pyramid Stack of Rolled Architectural Blueprints (3..5 rolls)
  const rollSpecs = [
    { id: 1, x: -0.014 * S, y: L.yRow1, z: L.zRow1Start, len: L.lenX * 1.00, mat: matPaper },
    { id: 2, x: 0.018 * S, y: L.yRow1, z: L.zRow1Start + L.rollStepZ, len: L.lenX * 0.96, mat: matPaperAlt },
    { id: 3, x: -0.006 * S, y: L.yRow2, z: L.zRow1Start + L.rollStepZ * 0.5, len: L.lenX * 1.04, mat: matPaper }
  ];
  if (rollCount >= 4) {
    rollSpecs.push({ id: 4, x: 0.010 * S, y: L.yRow1, z: L.zRow1Start + L.rollStepZ * 2.0, len: L.lenX * 0.92, mat: matPaper });
  }
  if (rollCount >= 5) {
    rollSpecs.push({ id: 5, x: 0.020 * S, y: L.yRow2, z: L.zRow1Start + L.rollStepZ * 1.5, len: L.lenX * 0.95, mat: matPaperAlt });
  }

  let heroTopRoll = null;
  const seamStripGeo = makeRoundedBox(1.0, 0.004 * S, 0.016 * S, 0.0015 * S, 1, 2.2);
  for (const rs of rollSpecs) {
    const rMesh = buildScrollMesh(`blueprint_roll_${rs.id}`, L.rRoll, rs.len, rs.mat, animGroup, [rs.x, rs.y, rs.z]);
    if (rs.id === 3) heroTopRoll = markNamedPart(rMesh);
    // Subtle paper overlap lip seam along each rolled sheet
    const flapGeo = makeRoundedBox(rs.len * 0.992, 0.004 * S, 0.014 * S, 0.0015 * S, 1, 2.2);
    const flap = makeMesh(`blueprint_roll_lip_${rs.id}`, flapGeo, matPaperInner);
    flap.position.set(rs.x, rs.y + L.rRoll * 0.72, rs.z + L.rRoll * 0.70);
    flap.rotation.x = 0.78;
    animGroup.add(flap);
    flapGeo.dispose();
  }
  seamStripGeo.dispose();

  // Twin Perimeter Leather Binding Straps & Chunky Brass Buckles wrapping the roll stack
  const strapMinZ = L.zRow1Start - L.rRoll - 0.005 * S;
  const strapMaxZ = L.zFrontRoll + L.rRoll + 0.005 * S;
  const strapBotY = L.cradleSeatY + 0.003 * S;
  const strapTopY = L.yRow2 + L.rRoll + 0.005 * S;
  const strapMidZ = (strapMinZ + strapMaxZ) * 0.5;
  const strapTopMinZ = L.zRow1Start + L.rollStepZ * 0.5 - L.rRoll * 0.85;
  const strapTopMaxZ = (rollCount >= 5 ? L.zRow1Start + L.rollStepZ * 1.5 : L.zRow1Start + L.rollStepZ * 0.5) + L.rRoll * 0.85;

  const strapPts = [
    [0, strapBotY, strapMinZ + 0.02 * S],
    [0, strapBotY, strapMaxZ - 0.02 * S],
    [0, L.yRow1, strapMaxZ],
    [0, strapTopY - 0.015 * S, strapTopMaxZ + 0.018 * S],
    [0, strapTopY, strapTopMaxZ],
    [0, strapTopY, strapTopMinZ],
    [0, strapTopY - 0.015 * S, strapTopMinZ - 0.018 * S],
    [0, L.yRow1, strapMinZ]
  ];
  const strapGeo = makeTaperedTube(strapPts, 0.007 * S, 36, 8, {
    closed: true, profile: 'strap', aspect: 2.2, normalHint: [1, 0, 0]
  });
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, 0.038 * S, 0.004 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);

  for (const [bTag, sx] of [['l', 1], ['r', -1]]) {
    const bx = sx * L.lenX * 0.20;
    const strap = markNamedPart(makeMesh(`bundle_strap_${bTag}`, strapGeo, matLeather));
    strap.position.set(bx, 0, 0);
    animGroup.add(strap);

    const buckle = makeMesh(`bundle_buckle_${bTag}`, buckleGeo, matBrass);
    buckle.position.set(bx, strapTopY + 0.003 * S, strapMidZ);
    animGroup.add(buckle);

    const riv = makeMesh(`bundle_rivet_${bTag}`, rivetGeo, matBrass);
    riv.position.set(bx, strapTopY + 0.010 * S, strapMidZ + 0.010 * S);
    animGroup.add(riv);
  }
  strapGeo.dispose();
  buckleGeo.dispose();
  rivetGeo.dispose();

  // Blueprint Schematic Graphic Decal on Hero Top Roll
  const matRollDecal = makeCanvasDecal('mat_roll_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.paper;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.lineInk;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.lineWidth = 1.5;
    for (let x = 24; x < w - 16; x += 24) {
      ctx2d.beginPath(); ctx2d.moveTo(x, 10); ctx2d.lineTo(x, h - 10); ctx2d.stroke();
    }
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 18, 84, h - 36);
    ctx2d.beginPath(); ctx2d.arc(108, h * 0.5, 18, Math.PI * 0.5, Math.PI * 1.5); ctx2d.stroke();
    ctx2d.fillStyle = pal.lineInk;
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('PLAN A-101', 124, h * 0.56, w - 138);
  }, { width: 256, height: 96, roughness: 0.80, metalness: 0.02 });

  if (heroTopRoll) {
    mountSurfaceDecal('hero_roll_schematic', heroTopRoll, matRollDecal, [0.16 * S, 0.052 * S], {
      face: '+y',
      surfaceOffset: 0.004 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  // 4. Optional Unrolled Front Architectural Plan Sheet & Drafting Tools (hasDraftingTools)
  if (hasDraftingTools) {
    const sheetGeo = makeRoundedBox(L.sheetW, L.sheetThick, L.sheetD, 0.002 * S, 1, smoothVal);
    const sheetMesh = markNamedPart(makeMesh('unrolled_plan_sheet', sheetGeo, matPaper));
    sheetMesh.position.set(0, L.sheetThick * 0.5, L.sheetZ);
    animGroup.add(sheetMesh);
    sheetGeo.dispose();

    // Curled paper scroll edges along the left & right edges of the unrolled sheet
    const curlGeo = makeLatheProfile([
      [0, -L.sheetD * 0.5],
      [L.rSheetCurl, -L.sheetD * 0.5],
      [L.rSheetCurl, L.sheetD * 0.5],
      [0, L.sheetD * 0.5]
    ], 14);
    for (const [cTag, sx] of [['l', 1], ['r', -1]]) {
      const curl = makeMesh(`sheet_curl_${cTag}`, curlGeo, matPaperInner);
      curl.rotation.x = Math.PI * 0.5;
      curl.position.set(sx * (L.sheetW * 0.5 + L.rSheetCurl * 0.45), L.rSheetCurl, L.sheetZ);
      animGroup.add(curl);
    }
    curlGeo.dispose();

    // 512x256 Architectural Floorplan Canvas Decal on the Unrolled Sheet
    const matFloorplanDecal = makeCanvasDecal('mat_floorplan_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.paper;
      ctx2d.fillRect(0, 0, w, h);
      // Subtle grid
      ctx2d.strokeStyle = pal.lineInk;
      ctx2d.globalAlpha = 0.24;
      ctx2d.lineWidth = 1;
      for (let gx = 16; gx < w - 16; gx += 20) {
        ctx2d.beginPath(); ctx2d.moveTo(gx, 14); ctx2d.lineTo(gx, h - 14); ctx2d.stroke();
      }
      for (let gy = 16; gy < h - 16; gy += 20) {
        ctx2d.beginPath(); ctx2d.moveTo(14, gy); ctx2d.lineTo(w - 14, gy); ctx2d.stroke();
      }
      ctx2d.globalAlpha = 1.0;
      // Outer drawing border
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      // Architectural floorplan walls & rooms
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(42, 34, 240, 176);
      ctx2d.beginPath();
      ctx2d.moveTo(156, 34); ctx2d.lineTo(156, 130);
      ctx2d.moveTo(156, 156); ctx2d.lineTo(156, 210);
      ctx2d.moveTo(42, 122); ctx2d.lineTo(120, 122);
      ctx2d.moveTo(156, 122); ctx2d.lineTo(282, 122);
      ctx2d.stroke();
      // Door swing arcs
      ctx2d.lineWidth = 2;
      ctx2d.beginPath(); ctx2d.arc(120, 122, 32, 0, Math.PI * 0.5); ctx2d.stroke();
      ctx2d.beginPath(); ctx2d.arc(156, 156, 26, -Math.PI * 0.5, 0); ctx2d.stroke();
      // Compass rose (top-right)
      const cx = 365; const cy = 72;
      ctx2d.beginPath(); ctx2d.arc(cx, cy, 24, 0, Math.PI * 2); ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy - 30); ctx2d.lineTo(cx, cy + 30);
      ctx2d.moveTo(cx - 30, cy); ctx2d.lineTo(cx + 30, cy);
      ctx2d.stroke();
      ctx2d.fillStyle = pal.lineInk;
      ctx2d.font = 'bold 14px monospace';
      ctx2d.fillText('N', cx - 5, cy - 34, 24);
      // Title block (bottom-right)
      ctx2d.lineWidth = 2.5;
      ctx2d.strokeRect(306, 152, 182, 82);
      ctx2d.beginPath(); ctx2d.moveTo(306, 184); ctx2d.lineTo(488, 184); ctx2d.stroke();
      ctx2d.font = 'bold 15px monospace';
      ctx2d.fillText('CIVIC HALL A-01', 316, 174, 162);
      ctx2d.font = '12px monospace';
      ctx2d.fillText('SCALE 1:100 · REV 4', 316, 206, 162);
      ctx2d.fillText('APPROVED · STUDIO', 316, 224, 162);
    }, { width: 512, height: 256, roughness: 0.80, metalness: 0.02 });

    mountSurfaceDecal('floorplan_drawing_decal', sheetMesh, matFloorplanDecal, [L.sheetW * 0.94, L.sheetD * 0.90], {
      face: '+y',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    // Triangular Brass Architectural Scale Ruler (holding down front-left corner)
    const rulerLen = 0.24 * S;
    const rulerTri = [[-0.014 * S, 0], [0.014 * S, 0], [0, 0.018 * S]];
    const rulerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rulerTri, rulerLen, 0.002 * S, {
      axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1
    }));
    const ruler = markNamedPart(makeMesh('architect_scale_ruler', rulerGeo, matBrass));
    ruler.position.set(-L.sheetW * 0.28, L.sheetThick, L.sheetZ + L.sheetD * 0.24);
    ruler.rotation.y = 0.22;
    animGroup.add(ruler);
    rulerGeo.dispose();

    // Brass Drafting Compass / Dividers (resting on front-right area)
    const compX = L.sheetW * 0.14;
    const compZ = L.sheetZ + L.sheetD * 0.14;
    const compY = L.sheetThick + 0.008 * S;
    const compHeadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.007 * S, 0], [0.007 * S, 0.020 * S], [0.004 * S, 0.024 * S], [0, 0.024 * S]
    ], 10));
    const compHead = markNamedPart(makeMesh('drafting_compass_head', compHeadGeo, matBrass));
    compHead.rotation.x = -Math.PI * 0.5;
    compHead.position.set(compX, compY, compZ - 0.048 * S);
    animGroup.add(compHead);
    compHeadGeo.dispose();

    makeStrutBetween('compass_leg_l', [compX, compY, compZ - 0.044 * S], [compX - 0.032 * S, compY - 0.002 * S, compZ + 0.048 * S], [0.005 * S, 0.0025 * S], matSteel, { embed: 0.005 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('compass_leg_r', [compX, compY, compZ - 0.044 * S], [compX + 0.028 * S, compY - 0.002 * S, compZ + 0.046 * S], [0.005 * S, 0.0025 * S], matSteel, { embed: 0.005 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('compass_crossbar', [compX - 0.018 * S, compY, compZ + 0.006 * S], [compX + 0.016 * S, compY, compZ + 0.006 * S], 0.0028 * S, matBrass, { embed: 0.004 * S, radialSeg: 6, parent: animGroup });

    // Illuminated Brass Drafting Loupe / Magnifier Paperweight (right-rear corner of sheet)
    const loupeX = L.sheetW * 0.34;
    const loupeZ = L.sheetZ - L.sheetD * 0.14;
    const loupeBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rLoupe * 1.06, 0],
      [L.rLoupe * 1.08, 0.008 * S],
      [L.rLoupe * 0.96, 0.018 * S],
      [L.rLoupe * 0.96, 0.026 * S],
      [L.rLoupe * 0.78, 0.026 * S],
      [L.rLoupe * 0.78, 0.014 * S],
      [0, 0.014 * S]
    ], 18));
    const loupeBase = markNamedPart(makeMesh('drafting_loupe_bezel', loupeBaseGeo, matBrass));
    loupeBase.position.set(loupeX, L.sheetThick, loupeZ);
    animGroup.add(loupeBase);
    loupeBaseGeo.dispose();

    const loupeGlowRing = makeMesh('drafting_loupe_led_ring', new THREE.TorusGeometry(L.rLoupe * 0.84, 0.0038 * S, 8, 18), matGlow, false);
    loupeGlowRing.rotation.x = Math.PI * 0.5;
    loupeGlowRing.position.set(loupeX, L.sheetThick + 0.017 * S, loupeZ);
    animGroup.add(loupeGlowRing);

    const loupeLensGeo = makeLatheProfile([
      [0, 0],
      [L.rLoupe * 0.76, 0],
      [L.rLoupe * 0.72, 0.010 * S],
      [L.rLoupe * 0.42, 0.017 * S],
      [0, 0.019 * S]
    ], 16);
    const loupeLens = makeMesh('drafting_loupe_lens', loupeLensGeo, matGlass, false);
    loupeLens.position.set(loupeX, L.sheetThick + 0.015 * S, loupeZ);
    animGroup.add(loupeLens);
    loupeLensGeo.dispose();
  }

  // 5. Standard Hardware Interface Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.tubeY, L.tubeZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.yRow2 + L.rRoll, L.zRow1Start + L.rollStepZ * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.sheetThick, L.sheetZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_rolled_plans',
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