// Asset: rolled_blueprints | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Stacked architectural blueprint rolls bound with leather straps, brass buckles, optional unrolled drafting sheet & tools.

export const meta = {
  id: 'rolled_blueprints',
  name: 'Rolled Blueprints',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'crafting_recipe_prop', 'customizable_colorway'],
  sceneTags: ['blueprint', 'drafting', 'architecture', 'crafting', 'scroll', 'workshop', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crest of the bound blueprint stack for small drafting tools or desk props',
    slot_1: 'Foreground drafting surface or sheet center for compasses, markers, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_cyanotype',
      options: ['classic_cyanotype', 'architect_parchment', 'cyber_holo_grid']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rollLength: {
      type: 'number',
      group: 'proportion',
      default: 0.66,
      min: 0.50,
      max: 0.82,
      step: 0.04
    },
    rollCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasUnrolledSheet: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Cyanotype Bundle',
      values: { colorway: 'classic_cyanotype', accentColor: '', rollLength: 0.66, rollCount: 4, hasUnrolledSheet: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Parchment Trio',
      values: { colorway: 'architect_parchment', accentColor: '', rollLength: 0.50, rollCount: 3, hasUnrolledSheet: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Master Architect Archive',
      values: { colorway: 'classic_cyanotype', accentColor: '#FF9E2C', rollLength: 0.82, rollCount: 6, hasUnrolledSheet: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Holo-Grid Night Desk',
      values: { colorway: 'cyber_holo_grid', accentColor: '#00E5FF', rollLength: 0.70, rollCount: 5, hasUnrolledSheet: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tied Survey Scrolls',
      values: { colorway: 'architect_parchment', accentColor: '#C93B4B', rollLength: 0.74, rollCount: 5, hasUnrolledSheet: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'drafting_compass_set',
    'wooden_drafting_table',
    'brass_map_tube',
    'workshop_desk_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_cyanotype', 'architect_parchment', 'cyber_holo_grid'], 'classic_cyanotype');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rollLength = clamp(options.rollLength, 0.50, 0.82, 0.66);
  const rollCount = clampInt(options.rollCount, 3, 6, 4);
  const hasUnrolledSheet = options.hasUnrolledSheet !== undefined ? Boolean(options.hasUnrolledSheet) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, rollLength, rollCount, hasUnrolledSheet, nightMode, scale: scaleVal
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
    classic_cyanotype: {
      paper: '#1F5A9E', paperAlt: '#2669B5', back: '#EEF3F9', leather: '#5A3A22',
      brass: '#D4A24C', steel: '#46505E', wood: '#9C6B3F', ruler: '#E8E0D0',
      glow: '#00E5FF', line: '#EAF6FF', ink: '#174378'
    },
    architect_parchment: {
      paper: '#DFC99B', paperAlt: '#D4BA86', back: '#F7EFE0', leather: '#6E3B23',
      brass: '#C9963E', steel: '#3E4550', wood: '#8B5A32', ruler: '#524334',
      glow: '#FF9E2C', line: '#4A3420', ink: '#6B4828'
    },
    cyber_holo_grid: {
      paper: '#172840', paperAlt: '#1E3554', back: '#C8E6F5', leather: '#2C3440',
      brass: '#B8C4D0', steel: '#2A313C', wood: '#4A5568', ruler: '#354152',
      glow: '#00E5FF', line: '#4CEBFF', ink: '#0E1C2E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_cyanotype;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rollLen = rollLength * S;
  const rRoll = 0.044 * S;
  const rInner = rRoll * 0.56;
  const rowStepY = rRoll * Math.sqrt(3) * 0.995;
  const nBot = rollCount <= 3 ? 2 : 3;
  const bundleZ = hasUnrolledSheet ? -0.14 * S : 0;
  const bundleFrontEdgeZ = bundleZ + (nBot === 2 ? 2.01 * rRoll : 3.02 * rRoll);
  const bundleTopY = rollCount <= 3
    ? rRoll * 2 + rowStepY
    : (rollCount <= 5 ? rRoll * 2 + rowStepY : rRoll * 2 + rowStepY * 2);
  const strapX = rollLen * 0.24;
  const sheetW = rollLen * 0.88;
  const sheetD = 0.35 * S;
  const sheetThick = 0.0055 * S;
  const sheetBackZ = bundleFrontEdgeZ - 0.018 * S;
  const sheetCenterZ = sheetBackZ + sheetD * 0.5;
  const sheetFrontZ = sheetBackZ + sheetD;
  const rCurl = 0.019 * S;
  const rLoupe = 0.033 * S;
  const loupeH = 0.030 * S;
  const rPencil = 0.0075 * S;
  const pencilLen = rollLen * 0.44;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.8, 2.45);

  const L = strictLayout({
    S, rollLen, rRoll, rInner, rowStepY, nBot, bundleZ, bundleFrontEdgeZ,
    bundleTopY, strapX, sheetW, sheetD, sheetThick, sheetBackZ, sheetCenterZ,
    sheetFrontZ, rCurl, rLoupe, loupeH, rPencil, pencilLen, smooth,
    rollCount, hasUnrolledSheet
  });

  const matPaper = makeMat('mat_bp_paper', 'primary_surface', {
    color: pal.paper, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.22,
    weathering: roleProfile.weatheringPreset
  });
  const matPaperAlt = makeMat('mat_bp_paper_alt', 'primary_surface', {
    color: pal.paperAlt, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.20
  });
  const matPaperBack = makeMat('mat_bp_paper_back', 'secondary_trim', {
    color: pal.back, roughness: 0.88, metalness: 0.01
  });
  const matLeather = makeMat('mat_bp_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.70, metalness: 0.04,
    microTexture: true, microKind: 'leather', normalScale: 0.42
  });
  const matBrass = makeMat('mat_bp_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_bp_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matWood = makeMat('mat_bp_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matRuler = makeMat('mat_bp_ruler', 'secondary_trim', {
    color: pal.ruler, roughness: 0.46, metalness: 0.06
  });
  const matEraser = makeMat('mat_bp_eraser', 'cloth_accent', {
    color: '#D8707A', roughness: 0.76, metalness: 0.02
  });
  const matGlass = makeMat('mat_bp_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_bp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_cyanotype;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bp_paper) matByName.mat_bp_paper.color.set(p.paper);
    if (matByName.mat_bp_paper_alt) matByName.mat_bp_paper_alt.color.set(p.paperAlt);
    if (matByName.mat_bp_paper_back) matByName.mat_bp_paper_back.color.set(p.back);
    if (matByName.mat_bp_leather) matByName.mat_bp_leather.color.set(p.leather);
    if (matByName.mat_bp_brass) matByName.mat_bp_brass.color.set(p.brass);
    if (matByName.mat_bp_steel) matByName.mat_bp_steel.color.set(p.steel);
    if (matByName.mat_bp_wood) matByName.mat_bp_wood.color.set(p.wood);
    if (matByName.mat_bp_ruler) matByName.mat_bp_ruler.color.set(p.ruler);
    if (matByName.mat_bp_glow) {
      matByName.mat_bp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bp_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_bp_glow, gHex, 1.35);
    }
  });

  const rollSlots = [];
  if (L.rollCount === 3) {
    rollSlots.push(
      { y: L.rRoll, z: L.bundleZ - 1.01 * L.rRoll, dx: -0.012 * S, lenScale: 1.02, alt: false },
      { y: L.rRoll, z: L.bundleZ + 1.01 * L.rRoll, dx: 0.015 * S, lenScale: 0.96, alt: true },
      { y: L.rRoll + L.rowStepY, z: L.bundleZ, dx: -0.005 * S, lenScale: 1.00, alt: false }
    );
  } else {
    rollSlots.push(
      { y: L.rRoll, z: L.bundleZ - 2.02 * L.rRoll, dx: -0.018 * S, lenScale: 1.02, alt: false },
      { y: L.rRoll, z: L.bundleZ, dx: 0.010 * S, lenScale: 0.98, alt: true },
      { y: L.rRoll, z: L.bundleZ + 2.02 * L.rRoll, dx: -0.008 * S, lenScale: 0.95, alt: false },
      { y: L.rRoll + L.rowStepY, z: L.bundleZ - 1.01 * L.rRoll, dx: 0.016 * S, lenScale: 1.03, alt: true }
    );
    if (L.rollCount >= 5) {
      rollSlots.push({ y: L.rRoll + L.rowStepY, z: L.bundleZ + 1.01 * L.rRoll, dx: -0.014 * S, lenScale: 0.97, alt: false });
    }
    if (L.rollCount >= 6) {
      rollSlots.push({ y: L.rRoll + L.rowStepY * 2, z: L.bundleZ, dx: 0.006 * S, lenScale: 1.01, alt: true });
    }
  }

  const radialSeg = lodSeg(18, 12);
  const coreSeg = lodSeg(14, 10);

  for (let i = 0; i < rollSlots.length; i++) {
    const rs = rollSlots[i];
    const halfLen = L.rollLen * rs.lenScale * 0.5;
    const cavDepth = 0.042 * S;
    const rOuter = L.rRoll;
    const rRim = rOuter - 0.0035 * S;
    const rCavity = L.rInner;

    const rollProfile = [
      [0, -halfLen + cavDepth],
      [rCavity * 0.85, -halfLen + cavDepth],
      [rCavity, -halfLen + 0.004 * S],
      [rRim, -halfLen],
      [rOuter, -halfLen + 0.006 * S],
      [rOuter * 0.985, -halfLen * 0.45],
      [rOuter * 0.992, 0],
      [rOuter * 0.985, halfLen * 0.45],
      [rOuter, halfLen - 0.006 * S],
      [rRim, halfLen],
      [rCavity, halfLen - 0.004 * S],
      [rCavity * 0.85, halfLen - cavDepth],
      [0, halfLen - cavDepth]
    ];
    const rollGeo = makeLatheProfile(rollProfile, radialSeg, null, 38);
    const rollMesh = markNamedPart(makeMesh(`bp_roll_${i + 1}`, rollGeo, rs.alt ? matPaperAlt : matPaper));
    rollMesh.rotation.z = -Math.PI * 0.5;
    rollMesh.position.set(rs.dx, rs.y, rs.z);
    animGroup.add(rollMesh);
    rollGeo.dispose();

    const coreProfile = [
      [0, -halfLen - 0.002 * S],
      [rCavity * 0.68, -halfLen - 0.002 * S],
      [rCavity * 0.88, -halfLen + 0.003 * S],
      [rCavity * 0.88, halfLen - 0.003 * S],
      [rCavity * 0.68, halfLen + 0.002 * S],
      [0, halfLen + 0.002 * S]
    ];
    const coreGeo = makeLatheProfile(coreProfile, coreSeg, null, 35);
    const coreMesh = makeMesh(`bp_core_${i + 1}`, coreGeo, matPaperBack);
    coreMesh.rotation.z = -Math.PI * 0.5;
    coreMesh.position.set(rs.dx, rs.y, rs.z);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const seamAng = 0.55 + (i % 3) * 0.42;
    const seamY = rs.y + Math.sin(seamAng) * (rOuter - 0.001 * S);
    const seamZ = rs.z + Math.cos(seamAng) * (rOuter - 0.001 * S);
    const seamGeo = makeTaperedTube(
      [[-halfLen * 0.94, 0, 0], [0, 0.0012 * S, 0.001 * S], [halfLen * 0.94, 0, 0]],
      [0.0055 * S, 0.006 * S, 0.0055 * S],
      10, 6, { profile: 'strap', aspect: 0.30, normalHint: [0, Math.sin(seamAng), Math.cos(seamAng)] }
    );
    const seamMesh = makeMesh(`bp_seam_${i + 1}`, seamGeo, matPaperBack);
    seamMesh.position.set(rs.dx, seamY, seamZ);
    animGroup.add(seamMesh);
    seamGeo.dispose();
  }

  const evalSupportYZ = (ang, rPad) => {
    const uz = Math.cos(ang);
    const uy = Math.sin(ang);
    let bestDot = -Infinity;
    let bestRoll = rollSlots[0];
    for (let i = 0; i < rollSlots.length; i++) {
      const d = rollSlots[i].z * uz + rollSlots[i].y * uy;
      if (d > bestDot) {
        bestDot = d;
        bestRoll = rollSlots[i];
      }
    }
    const pz = bestRoll.z + (L.rRoll + rPad) * uz;
    const py = Math.max(0.004 * S, bestRoll.y + (L.rRoll + rPad) * uy);
    return { y: py, z: pz, uy, uz };
  };

  const strapLoopPts = [];
  const loopSegs = 28;
  for (let s = 0; s < loopSegs; s++) {
    const ang = (s / loopSegs) * Math.PI * 2;
    const pt = evalSupportYZ(ang, 0.0045 * S);
    strapLoopPts.push([0, pt.y, pt.z]);
  }
  const strapGeo = makeTaperedTube(strapLoopPts, 0.015 * S, 36, 8, {
    closed: true,
    profile: 'strap',
    aspect: 0.28,
    widthHint: [1, 0, 0]
  });

  const buckleAng = Math.PI * 0.28;
  const bucklePt = evalSupportYZ(buckleAng, 0.0085 * S);
  const buckleRotX = Math.atan2(bucklePt.uz, bucklePt.uy);

  const buckleFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.022 * S, -0.024 * S], [0.022 * S, -0.024 * S], [0.022 * S, 0.024 * S], [-0.022 * S, 0.024 * S]],
    0.009 * S, 0.0025 * S, {
      axis: 'y',
      cornerRadius: 0.005 * S,
      bevelSegments: 1,
      holes: [[[-0.012 * S, -0.013 * S], [0.012 * S, -0.013 * S], [0.012 * S, 0.013 * S], [-0.012 * S, 0.013 * S]]]
    }
  ));
  const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.0045 * S, 0.006 * S, 0.026 * S, 0.0015 * S, 1, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.0052 * S, 8, 6);
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0085 * S, 0)));

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const bx = sx * L.strapX;
    const strapMesh = markNamedPart(makeMesh(`bp_strap_${sideTag}`, strapGeo, matLeather));
    strapMesh.position.set(bx, 0, 0);
    animGroup.add(strapMesh);

    const buckleMesh = markNamedPart(makeMesh(`bp_buckle_${sideTag}`, buckleFrameGeo, matBrass));
    buckleMesh.position.set(bx, bucklePt.y, bucklePt.z);
    buckleMesh.rotation.x = buckleRotX;
    animGroup.add(buckleMesh);

    const prong = makeMesh(`bp_prong_${sideTag}`, prongGeo, matSteel);
    prong.position.set(bx, bucklePt.y + bucklePt.uy * 0.003 * S, bucklePt.z + bucklePt.uz * 0.003 * S);
    prong.rotation.x = buckleRotX;
    animGroup.add(prong);

    const gemPt = evalSupportYZ(buckleAng - 0.34, 0.009 * S);
    const claspGem = makeMesh(`bp_clasp_gem_${sideTag}`, gemGeo, matGlow, false);
    claspGem.position.set(bx, gemPt.y, gemPt.z);
    claspGem.rotation.set(buckleRotX, Math.PI * 0.25, 0);
    animGroup.add(claspGem);

    for (const [rIdx, rAngOff] of [[1, 0.28], [2, -0.58]]) {
      const rPt = evalSupportYZ(buckleAng + rAngOff, 0.008 * S);
      const rivet = makeMesh(`bp_rivet_${sideTag}_${rIdx}`, rivetGeo, matBrass);
      rivet.position.set(bx, rPt.y, rPt.z);
      animGroup.add(rivet);
    }
  }
  strapGeo.dispose();
  buckleFrameGeo.dispose();
  prongGeo.dispose();
  rivetGeo.dispose();
  gemGeo.dispose();

  const tagAnchorPt = evalSupportYZ(Math.PI * 0.86, 0.007 * S);
  const tagX = -L.strapX - 0.036 * S;
  const tagY = Math.max(0.045 * S, tagAnchorPt.y - 0.025 * S);
  const tagZ = tagAnchorPt.z - 0.026 * S;
  const tagGeo = makeBeveledExtrude(
    [[-0.036 * S, -0.020 * S], [0.026 * S, -0.020 * S], [0.038 * S, 0], [0.026 * S, 0.020 * S], [-0.036 * S, 0.020 * S]],
    0.004 * S, 0.0012 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  );
  const tagMesh = markNamedPart(makeMesh('bp_index_tag', tagGeo, matPaperBack));
  tagMesh.position.set(tagX, tagY, tagZ);
  tagMesh.rotation.set(0.18, Math.PI + 0.26, -0.15);
  animGroup.add(tagMesh);
  tagGeo.dispose();

  const tagRingGeo = new THREE.TorusGeometry(0.007 * S, 0.002 * S, 6, 12);
  const tagRing = makeMesh('bp_tag_eyelet', tagRingGeo, matBrass);
  tagRing.position.set(tagX + 0.026 * S, tagY + 0.005 * S, tagZ + 0.008 * S);
  tagRing.rotation.y = 0.4;
  animGroup.add(tagRing);
  tagRingGeo.dispose();

  makeStrutBetween(
    'bp_tag_cord',
    [-L.strapX, tagAnchorPt.y, tagAnchorPt.z],
    [tagX + 0.024 * S, tagY + 0.004 * S, tagZ + 0.006 * S],
    0.0022 * S,
    matLeather,
    { embed: 0.004 * S, radialSeg: 6, parent: animGroup }
  );

  const matTagDecal = makeCanvasDecal('mat_bp_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5ECD8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#2B2118';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BLP-04', w * 0.46, h * 0.52, w - 56);
  }, { width: 256, height: 128, roughness: 0.80, metalness: 0.02 });
  mountSurfaceDecal('bp_tag_label', tagMesh, matTagDecal, [0.058 * S, 0.030 * S], {
    face: '+z',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const pencilTopPt = evalSupportYZ(Math.PI * 0.48, 0.002 * S);
  const pencilY = pencilTopPt.y + L.rPencil * 0.85;
  const pencilZ = pencilTopPt.z;
  const pencilBodyGeo = makeLatheProfile([
    [0, -L.pencilLen * 0.46],
    [L.rPencil, -L.pencilLen * 0.46],
    [L.rPencil, L.pencilLen * 0.34],
    [0.0018 * S, L.pencilLen * 0.50],
    [0, L.pencilLen * 0.50]
  ], 6, null, 25);
  const pencilMesh = markNamedPart(makeMesh('bp_drafting_pencil', pencilBodyGeo, matWood));
  pencilMesh.rotation.set(0, 0.08, -Math.PI * 0.5);
  pencilMesh.position.set(0.02 * S, pencilY, pencilZ);
  animGroup.add(pencilMesh);
  pencilBodyGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rPencil * 1.08, -0.014 * S],
    [L.rPencil * 1.08, 0.014 * S],
    [0, 0.014 * S]
  ], 10, null, 30);
  const ferrule = makeMesh('bp_pencil_ferrule', ferruleGeo, matBrass);
  ferrule.rotation.set(0, 0.08, -Math.PI * 0.5);
  ferrule.position.set(0.02 * S - L.pencilLen * 0.46, pencilY, pencilZ + 0.010 * S);
  animGroup.add(ferrule);
  ferruleGeo.dispose();

  const eraserGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rPencil * 0.96, -0.012 * S],
    [L.rPencil * 0.96, 0.008 * S],
    [L.rPencil * 0.72, 0.012 * S],
    [0, 0.012 * S]
  ], 10, null, 30);
  const eraser = makeMesh('bp_pencil_eraser', eraserGeo, matEraser);
  eraser.rotation.set(0, 0.08, -Math.PI * 0.5);
  eraser.position.set(0.02 * S - L.pencilLen * 0.46 - 0.020 * S, pencilY, pencilZ + 0.012 * S);
  animGroup.add(eraser);
  eraserGeo.dispose();

  const leadTipGeo = makeLatheProfile([
    [0, 0],
    [L.rPencil * 0.34, 0],
    [0.0012 * S, 0.014 * S],
    [0, 0.014 * S]
  ], 8, null, 25);
  const leadTip = makeMesh('bp_pencil_tip', leadTipGeo, matSteel);
  leadTip.rotation.set(0, 0.08, -Math.PI * 0.5);
  leadTip.position.set(0.02 * S + L.pencilLen * 0.46, pencilY, pencilZ - 0.010 * S);
  animGroup.add(leadTip);
  leadTipGeo.dispose();

  if (L.hasUnrolledSheet) {
    const sheetGeo = makeRoundedBox(L.sheetW, L.sheetThick, L.sheetD, 0.0018 * S, 1, L.smooth);
    const sheetMesh = markNamedPart(makeMesh('bp_unrolled_sheet', sheetGeo, matPaper));
    sheetMesh.position.set(0, L.sheetThick * 0.5, L.sheetCenterZ);
    animGroup.add(sheetMesh);
    sheetGeo.dispose();

    const curlHalfW = L.sheetW * 0.5;
    const curlProfile = [
      [0, -curlHalfW + 0.026 * S],
      [L.rCurl * 0.55, -curlHalfW + 0.026 * S],
      [L.rCurl * 0.62, -curlHalfW],
      [L.rCurl, -curlHalfW + 0.003 * S],
      [L.rCurl, curlHalfW - 0.003 * S],
      [L.rCurl * 0.62, curlHalfW],
      [L.rCurl * 0.55, curlHalfW - 0.026 * S],
      [0, curlHalfW - 0.026 * S]
    ];
    const curlGeo = makeLatheProfile(curlProfile, lodSeg(16, 10), null, 35);
    const curlMesh = markNamedPart(makeMesh('bp_front_curl', curlGeo, matPaperAlt));
    curlMesh.rotation.z = -Math.PI * 0.5;
    curlMesh.position.set(0, L.rCurl, L.sheetFrontZ + L.rCurl * 0.52);
    animGroup.add(curlMesh);
    curlGeo.dispose();

    const curlCoreGeo = makeLatheProfile([
      [0, -curlHalfW - 0.0015 * S],
      [L.rCurl * 0.52, -curlHalfW - 0.0015 * S],
      [L.rCurl * 0.52, curlHalfW + 0.0015 * S],
      [0, curlHalfW + 0.0015 * S]
    ], 10, null, 30);
    const curlCore = makeMesh('bp_front_curl_core', curlCoreGeo, matPaperBack);
    curlCore.rotation.z = -Math.PI * 0.5;
    curlCore.position.set(0, L.rCurl, L.sheetFrontZ + L.rCurl * 0.52);
    animGroup.add(curlCore);
    curlCoreGeo.dispose();

    const matBlueprintDecal = makeCanvasDecal('mat_bp_sheet_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.paper;
      ctx2d.fillRect(0, 0, w, h);

      ctx2d.strokeStyle = pal.line;
      ctx2d.globalAlpha = 0.22;
      ctx2d.lineWidth = 1.5;
      for (let gx = 32; gx < w; gx += 32) {
        ctx2d.beginPath();
        ctx2d.moveTo(gx, 20);
        ctx2d.lineTo(gx, h - 20);
        ctx2d.stroke();
      }
      for (let gy = 32; gy < h; gy += 32) {
        ctx2d.beginPath();
        ctx2d.moveTo(20, gy);
        ctx2d.lineTo(w - 20, gy);
        ctx2d.stroke();
      }

      ctx2d.globalAlpha = 0.92;
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(20, 20, w - 40, h - 40);
      ctx2d.lineWidth = 2;
      ctx2d.strokeRect(28, 28, w - 56, h - 56);

      ctx2d.lineWidth = 3.5;
      ctx2d.strokeRect(64, 72, 180, 140);
      ctx2d.strokeRect(102, 108, 104, 68);
      ctx2d.beginPath();
      ctx2d.moveTo(64, 142);
      ctx2d.lineTo(244, 142);
      ctx2d.moveTo(154, 72);
      ctx2d.lineTo(154, 212);
      ctx2d.stroke();

      ctx2d.beginPath();
      ctx2d.arc(366, 152, 68, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.arc(366, 152, 34, 0, Math.PI * 2);
      ctx2d.stroke();
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2;
        ctx2d.beginPath();
        ctx2d.moveTo(366 + Math.cos(a) * 34, 152 + Math.sin(a) * 34);
        ctx2d.lineTo(366 + Math.cos(a) * 78, 152 + Math.sin(a) * 78);
        ctx2d.stroke();
      }

      ctx2d.lineWidth = 2.5;
      ctx2d.strokeRect(64, 250, 210, 118);
      ctx2d.beginPath();
      ctx2d.moveTo(64, 368);
      ctx2d.lineTo(169, 250);
      ctx2d.lineTo(274, 368);
      ctx2d.stroke();

      ctx2d.fillStyle = pal.ink;
      ctx2d.fillRect(306, 304, 170, 74);
      ctx2d.strokeRect(306, 304, 170, 74);
      ctx2d.fillStyle = pal.line;
      ctx2d.font = 'bold 20px monospace';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('PLAN REV-04', 318, 334, 146);
      ctx2d.font = '16px monospace';
      ctx2d.fillText('SCALE 1:50', 318, 362, 146);
    }, { width: 512, height: 400, roughness: 0.80, metalness: 0.02 });

    mountSurfaceDecal('bp_sheet_drawing', sheetMesh, matBlueprintDecal, [L.sheetW * 0.90, L.sheetD * 0.84], {
      face: '+y',
      offsetUV: [0, -0.010 * S],
      surfaceOffset: 0.0028 * S,
      parent: animGroup
    });

    const loupeX = -L.sheetW * 0.34;
    const loupeZ = L.sheetFrontZ - 0.068 * S;
    const loupeProfile = [
      [0, 0],
      [L.rLoupe * 1.05, 0],
      [L.rLoupe * 1.05, L.loupeH * 0.25],
      [L.rLoupe * 0.92, L.loupeH * 0.42],
      [L.rLoupe * 0.96, L.loupeH * 0.78],
      [L.rLoupe * 1.04, L.loupeH * 0.92],
      [L.rLoupe * 0.84, L.loupeH],
      [L.rLoupe * 0.74, L.loupeH * 0.65],
      [0, L.loupeH * 0.65]
    ];
    const loupeGeo = makeLatheProfile(loupeProfile, lodSeg(18, 12), null, 35);
    const loupeMesh = markNamedPart(makeMesh('bp_brass_loupe', loupeGeo, matBrass));
    loupeMesh.position.set(loupeX, L.sheetThick - 0.001 * S, loupeZ);
    animGroup.add(loupeMesh);
    loupeGeo.dispose();

    const lensGeo = makeLatheProfile([
      [0, 0],
      [L.rLoupe * 0.78, 0],
      [L.rLoupe * 0.78, 0.004 * S],
      [L.rLoupe * 0.42, 0.009 * S],
      [0, 0.0105 * S]
    ], lodSeg(16, 10), null, 45);
    const lensMesh = makeMesh('bp_loupe_lens', lensGeo, matGlass, false);
    lensMesh.position.set(loupeX, L.sheetThick + L.loupeH * 0.78, loupeZ);
    animGroup.add(lensMesh);
    lensGeo.dispose();

    const reticleGeo = new THREE.TorusGeometry(L.rLoupe * 0.66, 0.0024 * S, 6, 18);
    const reticleMesh = makeMesh('bp_loupe_reticle', reticleGeo, matGlow, false);
    reticleMesh.rotation.x = Math.PI * 0.5;
    reticleMesh.position.set(loupeX, L.sheetThick + L.loupeH * 0.76, loupeZ);
    animGroup.add(reticleMesh);
    reticleGeo.dispose();

    const rulerLen = L.sheetD * 0.74;
    const rulerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, 0.014 * S],
      [0.0045 * S, 0.005 * S],
      [0.015 * S, 0],
      [0.005 * S, -0.003 * S],
      [-0.005 * S, -0.003 * S],
      [-0.015 * S, 0],
      [-0.0045 * S, 0.005 * S]
    ], rulerLen, 0.0015 * S, { axis: 'z', cornerRadius: 0.0012 * S, bevelSegments: 1 }));
    const rulerMesh = markNamedPart(makeMesh('bp_scale_ruler', rulerGeo, matRuler));
    rulerMesh.position.set(L.sheetW * 0.28, L.sheetThick + 0.003 * S, L.sheetCenterZ + 0.015 * S);
    rulerMesh.rotation.y = -0.22;
    animGroup.add(rulerMesh);
    rulerGeo.dispose();

    const weightGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.022 * S, 0.026 * S, 0.018 * S, 8)));
    const weightMesh = markNamedPart(makeMesh('bp_corner_weight', weightGeo, matSteel));
    weightMesh.position.set(L.sheetW * 0.37, L.sheetThick + 0.008 * S, L.sheetBackZ + 0.072 * S);
    animGroup.add(weightMesh);
    weightGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.bundleTopY, L.bundleZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [
    0,
    L.hasUnrolledSheet ? L.sheetThick : 0.01 * S,
    L.hasUnrolledSheet ? L.sheetCenterZ : L.bundleFrontEdgeZ + 0.06 * S
  ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_rolled_blueprints',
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