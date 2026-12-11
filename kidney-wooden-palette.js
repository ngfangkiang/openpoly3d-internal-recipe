// Asset: kidney_wooden_palette | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted artist's kidney wooden palette with beveled thumb hole, impasto paint dabs, mixing swirl decal, and studio tools.

export const meta = {
  id: 'kidney_wooden_palette',
  name: 'Kidney Wooden Palette',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'crafting_prop', 'handheld_display', 'customizable_colorway'],
  sceneTags: ['art', 'studio', 'painting', 'palette', 'wood', 'craft', 'artisan', 'brushes'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 34, fillRatio: 0.74 },
  socketDescriptions: {
    grip: 'Thumb-hole grip anchor for handheld studio posing or easel hook mounting',
    top_stack: 'Center mixing surface for resting small paint tubes, rags, or pigment jars'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_walnut',
      options: ['warm_walnut', 'golden_birch', 'ebony_studio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    paletteWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.50,
      min: 0.38,
      max: 0.64,
      step: 0.02
    },
    paintDabCount: {
      type: 'number',
      group: 'structure',
      default: 7,
      min: 4,
      max: 9,
      step: 1
    },
    hasStudioTools: {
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
      label: 'Warm Walnut Artist Palette',
      values: { colorway: 'warm_walnut', accentColor: '', paletteWidth: 0.50, paintDabCount: 7, hasStudioTools: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sketch Palette',
      values: { colorway: 'golden_birch', accentColor: '', paletteWidth: 0.38, paintDabCount: 4, hasStudioTools: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Master Studio Palette',
      values: { colorway: 'warm_walnut', accentColor: '#FF5A5F', paletteWidth: 0.64, paintDabCount: 9, hasStudioTools: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Neon Studio Night Palette',
      values: { colorway: 'ebony_studio', accentColor: '#00E5FF', paletteWidth: 0.52, paintDabCount: 7, hasStudioTools: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Birch Palette',
      values: { colorway: 'golden_birch', accentColor: '#FF9E2C', paletteWidth: 0.56, paintDabCount: 6, hasStudioTools: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_studio_easel',
    'ceramic_brush_jar',
    'oil_paint_tube_set',
    'stretched_canvas_frame'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_walnut', 'golden_birch', 'ebony_studio'], 'warm_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const paletteWidth = clamp(options.paletteWidth, 0.38, 0.64, 0.50);
  const paintDabCount = clampInt(options.paintDabCount, 4, 9, 7);
  const hasStudioTools = options.hasStudioTools !== undefined ? Boolean(options.hasStudioTools) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, paletteWidth, paintDabCount, hasStudioTools, nightMode, scale: scaleVal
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
    warm_walnut:  { wood: '#8E5B34', woodDark: '#613B1E', brass: '#D4A24C', steel: '#B8C4D0', cork: '#A9825A', brushA: '#B8323B', brushB: '#2A5FA8', accent: '#E63B7A' },
    golden_birch: { wood: '#C99B62', woodDark: '#8F6434', brass: '#D9AE54', steel: '#C2CDD8', cork: '#B38E66', brushA: '#2F6F4E', brushB: '#C95B2B', accent: '#FF6B35' },
    ebony_studio: { wood: '#3D342E', woodDark: '#26201C', brass: '#CFA04E', steel: '#A8B5C4', cork: '#7A634C', brushA: '#3A4658', brushB: '#8E3A59', accent: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_walnut;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const halfW = paletteWidth * 0.5 * S;
  const halfD = paletteWidth * 0.35 * S;
  const footH = 0.009 * S;
  const boardThick = 0.018 * S;
  const boardBevel = 0.0045 * S;
  const boardTotalH = boardThick + boardBevel * 2;
  const boardCenterY = footH + boardTotalH * 0.5;
  const boardTopY = footH + boardTotalH;
  const uThumb = halfW * 0.49;
  const vThumb = -halfD * 0.10;
  const rThumbU = halfW * 0.115;
  const rThumbV = halfD * 0.155;

  const L = strictLayout({
    S, halfW, halfD, footH, boardThick, boardBevel, boardTotalH,
    boardCenterY, boardTopY, uThumb, vThumb, rThumbU, rThumbV,
    paintDabCount, hasStudioTools
  });

  const woodRough = clamp(roleProfile?.roughnessLadder?.fabricOrWood, 0.66, 0.78, 0.72);
  const brassRough = clamp(roleProfile?.roughnessLadder?.metal, 0.22, 0.32, 0.26);
  const weatheringPreset = roleProfile?.weatheringPreset || 'subtle';

  const matWood = makeMat('mat_palette_wood', 'wood_natural', {
    color: pal.wood, roughness: woodRough, metalness: 0.02, weathering: weatheringPreset
  });
  const matWoodDark = makeMat('mat_palette_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.74, metalness: 0.02, weathering: weatheringPreset
  });
  const matCork = makeMat('mat_cork_feet', 'secondary_trim', {
    color: pal.cork, roughness: 0.88, metalness: 0.0, microKind: 'cork'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: brassRough, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_steel_hardware', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrushA = makeMat('mat_brush_lacquer_a', 'primary_surface', {
    color: pal.brushA, roughness: 0.36, metalness: 0.05, clearcoat: 0.45
  });
  const matBrushB = makeMat('mat_brush_lacquer_b', 'primary_surface', {
    color: pal.brushB, roughness: 0.36, metalness: 0.05, clearcoat: 0.45
  });
  const matBristle = makeMat('mat_bristle_hair', 'cloth_accent', {
    color: '#D8BE94', roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBristleDark = makeMat('mat_bristle_sable', 'cloth_accent', {
    color: '#4B3222', roughness: 0.78, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matOilLiquid = makeMat('mat_linseed_oil', 'glass_clear', {
    color: '#D99226', roughness: 0.10, metalness: 0.12, clearcoat: 0.70
  });
  const matTurpLiquid = makeMat('mat_turpentine', 'glass_clear', {
    color: '#9ED6E8', roughness: 0.10, metalness: 0.14, clearcoat: 0.70
  });

  const PIGMENT_HEXES = [
    '#D9383A', '#F2B830', '#2962CC', '#2E9E62',
    '#F5F1E8', '#734022', '#22B8CF', '#7C4DFF'
  ];
  const pigmentMats = PIGMENT_HEXES.map((hex, idx) => makeMat(`mat_paint_pigment_${idx + 1}`, 'primary_surface', {
    color: hex, roughness: 0.16, metalness: 0.04, clearcoat: 0.55
  }));
  const matPaintAccent = makeMat('mat_paint_accent', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.08, clearcoat: 0.60,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.25 : 0.08,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.08,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_palette_wood) matByName.mat_palette_wood.color.set(p.wood);
    if (matByName.mat_palette_wood_dark) matByName.mat_palette_wood_dark.color.set(p.woodDark);
    if (matByName.mat_cork_feet) matByName.mat_cork_feet.color.set(p.cork);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_steel_hardware) matByName.mat_steel_hardware.color.set(p.steel);
    if (matByName.mat_brush_lacquer_a) matByName.mat_brush_lacquer_a.color.set(p.brushA);
    if (matByName.mat_brush_lacquer_b) matByName.mat_brush_lacquer_b.color.set(p.brushB);
    if (matByName.mat_paint_accent) {
      matByName.mat_paint_accent.color.set(aHex);
      setDayEmissive(matByName.mat_paint_accent, aHex, 0.08);
      setNightEmissive(matByName.mat_paint_accent, aHex, 1.25);
    }
  });

  function evalKidneyEdge(theta) {
    const c = Math.cos(theta);
    const s = Math.sin(theta);
    const dAng = Math.atan2(Math.sin(theta + 1.32), Math.cos(theta + 1.32));
    const notch = 0.44 * Math.exp(-(dAng * dAng) / (2 * 0.46 * 0.46));
    const u = L.halfW * c * (1.0 + 0.05 * s - 0.04 * c);
    const v = L.halfD * (s * (1.0 + 0.14 * Math.max(0, s)) + notch * 0.94);
    return [u, v];
  }

  const outerSegs = lodSeg(40, 24);
  const outerPts = [];
  for (let i = 0; i < outerSegs; i++) {
    const theta = (i / outerSegs) * Math.PI * 2;
    outerPts.push(evalKidneyEdge(theta));
  }

  const holeSegs = lodSeg(22, 14);
  const thumbHolePts = [];
  for (let i = 0; i < holeSegs; i++) {
    const theta = -(i / holeSegs) * Math.PI * 2;
    thumbHolePts.push([
      L.uThumb + Math.cos(theta) * L.rThumbU,
      L.vThumb + Math.sin(theta) * L.rThumbV
    ]);
  }

  const boardGeo = makeBeveledExtrude(outerPts, L.boardThick, L.boardBevel, {
    axis: 'y',
    bevelSegments: 2,
    smoothBevel: true,
    holes: [thumbHolePts]
  });
  boardGeo.computeBoundingBox();
  const bbBoard = boardGeo.boundingBox;
  const zSign = Math.abs(bbBoard.min.z) > Math.abs(bbBoard.max.z) ? -1 : 1;
  const actualTopY = L.boardCenterY + bbBoard.max.y;
  const actualBotY = L.boardCenterY + bbBoard.min.y;

  const boardMesh = markNamedPart(makeMesh('palette_board', boardGeo, matWood));
  boardMesh.position.set(0, L.boardCenterY, 0);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  // Subtle brass inlay grommet rim lining the oval thumb hole
  const rimPts = [];
  for (let i = 0; i < holeSegs; i++) {
    const theta = (i / holeSegs) * Math.PI * 2;
    const rx = L.uThumb + Math.cos(theta) * (L.rThumbU + 0.002 * S);
    const rz = zSign * (L.vThumb + Math.sin(theta) * (L.rThumbV + 0.002 * S));
    rimPts.push([rx, actualTopY - 0.002 * S, rz]);
  }
  const thumbRimGeo = bakeConvexEdgeHighlight(makeTaperedTube(rimPts, 0.0038 * S, holeSegs, 8, {
    closed: true, profile: 'round'
  }));
  const thumbRim = markNamedPart(makeMesh('palette_thumb_rim', thumbRimGeo, matBrass));
  animGroup.add(thumbRim);
  thumbRimGeo.dispose();

  // Four non-slip cork bumper feet on underside (grounded at y = 0)
  const rFoot = 0.017 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot * 0.92, 0], [rFoot, L.footH * 0.35],
    [rFoot * 0.96, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], 12);
  const footCoords = [
    [-L.halfW * 0.62, L.halfD * 0.38],
    [L.halfW * 0.22, L.halfD * 0.68],
    [-L.halfW * 0.56, -L.halfD * 0.36],
    [L.halfW * 0.68, -L.halfD * 0.14]
  ];
  footCoords.forEach(([fu, fv], idx) => {
    const foot = makeMesh(`palette_foot_${idx + 1}`, footGeo, matCork);
    foot.position.set(fu, 0, zSign * fv);
    animGroup.add(foot);
  });
  footGeo.dispose();

  // Engraved brass studio maker's nameplate near the grip heel
  const plateW = 0.068 * S;
  const plateD = 0.022 * S;
  const plateH = 0.0045 * S;
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, plateD, 0.0018 * S, 1, 2.5));
  const makerPlate = markNamedPart(makeMesh('palette_maker_plate', plateGeo, matBrass));
  const plateU = L.halfW * 0.44;
  const plateV = -L.halfD * 0.34;
  makerPlate.position.set(plateU, actualTopY + plateH * 0.25, zSign * plateV);
  makerPlate.rotation.y = zSign * 0.18;
  animGroup.add(makerPlate);
  plateGeo.dispose();

  const rRivet = 0.0028 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const [rIdx, rxOff] of [[1, -plateW * 0.38], [2, plateW * 0.38]]) {
    const rv = makeMesh(`palette_plate_rivet_${rIdx}`, rivetGeo, matBrass);
    const cosR = Math.cos(makerPlate.rotation.y);
    const sinR = Math.sin(makerPlate.rotation.y);
    rv.position.set(
      plateU + rxOff * cosR,
      actualTopY + plateH * 0.72,
      zSign * plateV - rxOff * sinR
    );
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // Carved dark-wood brush-rest cleat with twin brass pins on the front-left apron
  const restW = 0.088 * S;
  const restH = 0.012 * S;
  const restD = 0.018 * S;
  const restGeo = makeRoundedBox(restW, restH, restD, 0.0035 * S, 2, 2.4, 0.88);
  const brushRest = markNamedPart(makeMesh('palette_brush_rest', restGeo, matWoodDark));
  const restU = -L.halfW * 0.26;
  const restV = -L.halfD * 0.32;
  brushRest.position.set(restU, actualTopY + restH * 0.34, zSign * restV);
  brushRest.rotation.y = zSign * (-0.28);
  animGroup.add(brushRest);
  restGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.0026 * S, 0.0026 * S, restH * 0.85, 8);
  for (const [pIdx, pxOff] of [[1, -restW * 0.36], [2, restW * 0.36]]) {
    const pin = makeMesh(`palette_rest_pin_${pIdx}`, pinGeo, matBrass);
    const cosP = Math.cos(brushRest.rotation.y);
    const sinP = Math.sin(brushRest.rotation.y);
    pin.position.set(
      restU + pxOff * cosP,
      actualTopY + restH * 0.56,
      zSign * restV - pxOff * sinP
    );
    animGroup.add(pin);
  }
  pinGeo.dispose();

  // Painterly blended mixing-zone decal on the central open wood surface
  const matMixDecal = makeCanvasDecal('mat_palette_mix_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const strokes = [
      { x: w * 0.42, y: h * 0.46, rx: w * 0.28, ry: h * 0.17, rot: -0.35, color: 'rgba(242, 184, 48, 0.72)' },
      { x: w * 0.54, y: h * 0.52, rx: w * 0.26, ry: h * 0.14, rot: 0.25, color: 'rgba(217, 56, 58, 0.65)' },
      { x: w * 0.48, y: h * 0.40, rx: w * 0.24, ry: h * 0.13, rot: -0.15, color: 'rgba(41, 98, 204, 0.58)' },
      { x: w * 0.50, y: h * 0.48, rx: w * 0.20, ry: h * 0.11, rot: 0.45, color: 'rgba(245, 241, 232, 0.76)' },
      { x: w * 0.36, y: h * 0.56, rx: w * 0.16, ry: h * 0.09, rot: -0.60, color: 'rgba(46, 158, 98, 0.56)' }
    ];
    for (const st of strokes) {
      ctx2d.save();
      ctx2d.translate(st.x, st.y);
      ctx2d.rotate(st.rot);
      ctx2d.fillStyle = st.color;
      ctx2d.beginPath();
      ctx2d.ellipse(0, 0, st.rx, st.ry, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.restore();
    }
    ctx2d.strokeStyle = 'rgba(255, 248, 235, 0.52)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.26, h * 0.52);
    ctx2d.bezierCurveTo(w * 0.42, h * 0.28, w * 0.58, h * 0.68, w * 0.74, h * 0.42);
    ctx2d.stroke();
    ctx2d.fillStyle = 'rgba(58, 36, 18, 0.32)';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ATELIER', w * 0.50, h * 0.86, w * 0.60);
  }, { width: 256, height: 256, roughness: 0.24, metalness: 0.04, transparent: true });

  mountSurfaceDecal('palette_mix_decal', boardMesh, matMixDecal, [L.halfW * 0.72, L.halfD * 0.74], {
    face: '+y',
    offsetUV: [-L.halfW * 0.12, -zSign * L.halfD * 0.06],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Sculpted glossy impasto paint dabs + swirl peaks arranged along the outer rim
  const dabStartTheta = 0.52;
  const dabEndTheta = Math.PI + 0.58;
  const accentIdx = Math.min(paintDabCount - 1, Math.floor(paintDabCount * 0.5));
  const rDabBase = clamp(0.025 * S * (7 / Math.max(5, paintDabCount)), 0.018 * S, 0.027 * S, 0.023 * S);

  for (let i = 0; i < paintDabCount; i++) {
    const t = paintDabCount > 1 ? i / (paintDabCount - 1) : 0.5;
    const theta = dabStartTheta + t * (dabEndTheta - dabStartTheta);
    const [eu, ev] = evalKidneyEdge(theta);
    const du = eu * 0.77;
    const dv = ev * 0.77;
    const dabMat = i === accentIdx ? matPaintAccent : pigmentMats[i % pigmentMats.length];

    const dabGeo = makeSmoothBlob(rDabBase, {
      wSeg: lodSeg(14, 10),
      hSeg: lodSeg(10, 8),
      amp: 0.14,
      freq: 2.8,
      scaleX: 1.18,
      scaleY: 0.44,
      scaleZ: 0.96,
      seed: 17 + i * 13
    });
    const dabMesh = makeMesh(`paint_dab_${i + 1}`, dabGeo, dabMat);
    dabMesh.position.set(du, actualTopY + rDabBase * 0.16, zSign * dv);
    dabMesh.rotation.set((rand() - 0.5) * 0.08, theta + (rand() - 0.5) * 0.4, (rand() - 0.5) * 0.08);
    animGroup.add(dabMesh);
    dabGeo.dispose();

    const swirlGeo = makeSmoothBlob(rDabBase * 0.48, {
      wSeg: 10,
      hSeg: 8,
      amp: 0.18,
      freq: 3.4,
      scaleX: 0.95,
      scaleY: 0.72,
      scaleZ: 0.85,
      seed: 43 + i * 19
    });
    const swirlMesh = makeMesh(`paint_swirl_${i + 1}`, swirlGeo, dabMat);
    swirlMesh.position.set(
      du + Math.cos(theta) * rDabBase * 0.12,
      actualTopY + rDabBase * 0.46,
      zSign * (dv + Math.sin(theta) * rDabBase * 0.12)
    );
    swirlMesh.rotation.set(0.18, theta * 1.4, -0.14);
    animGroup.add(swirlMesh);
    swirlGeo.dispose();
  }

  // Optional Studio Tools: Clip-On Brass Double Oil Dipper Cup, 2 Artist Brushes, Offset Palette Knife
  if (hasStudioTools) {
    // 1. Clip-on Brass Double Oil Dipper Cup on outer right-back rim
    const clipTheta = 0.14;
    const [cuEdge, cvEdge] = evalKidneyEdge(clipTheta);
    const dipperGroup = new THREE.Group();
    dipperGroup.name = 'brass_dipper_assembly';
    dipperGroup.position.set(cuEdge * 0.96, actualTopY, zSign * cvEdge * 0.96);
    dipperGroup.rotation.y = zSign * (-0.18);
    animGroup.add(dipperGroup);

    const clipClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.boardTotalH + 0.012 * S, 0.064 * S, 0.003 * S, 1, 2.6));
    const clipClamp = markNamedPart(makeMesh('dipper_clip_bracket', clipClampGeo, matBrass));
    clipClamp.position.set(0.004 * S, -L.boardTotalH * 0.5, 0);
    dipperGroup.add(clipClamp);
    clipClampGeo.dispose();

    const rCup = 0.022 * S;
    const cupH = 0.030 * S;
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [rCup * 0.84, 0], [rCup, cupH * 0.25], [rCup * 0.98, cupH * 0.86],
      [rCup * 1.08, cupH * 0.94], [rCup * 1.04, cupH], [rCup * 0.86, cupH],
      [rCup * 0.82, cupH * 0.30], [0, cupH * 0.28]
    ], lodSeg(18, 12)));
    const liqGeo = new THREE.CylinderGeometry(rCup * 0.82, rCup * 0.80, 0.004 * S, 14);
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [rCup * 0.96, 0], [rCup * 0.98, 0.006 * S], [rCup * 0.82, 0.009 * S], [0, 0.0095 * S]
    ], 14));

    const cupOffsets = [
      { id: 'oil', zOff: -0.024 * S, liqMat: matOilLiquid, capped: false },
      { id: 'turp', zOff: 0.024 * S, liqMat: matTurpLiquid, capped: true }
    ];
    for (const cInfo of cupOffsets) {
      const cup = markNamedPart(makeMesh(`dipper_cup_${cInfo.id}`, cupGeo, matBrass));
      cup.position.set(0.004 * S, -0.002 * S, cInfo.zOff);
      dipperGroup.add(cup);

      const liq = makeMesh(`dipper_liquid_${cInfo.id}`, liqGeo, cInfo.liqMat, false);
      liq.position.set(0.004 * S, cupH * 0.72, cInfo.zOff);
      dipperGroup.add(liq);

      if (cInfo.capped) {
        const cap = makeMesh(`dipper_cap_${cInfo.id}`, capGeo, matBrass);
        cap.position.set(0.004 * S, cupH - 0.001 * S, cInfo.zOff);
        dipperGroup.add(cap);
      }
    }
    cupGeo.dispose(); liqGeo.dispose(); capGeo.dispose();

    // 2. Sculpted Artist Paintbrushes (Round Sable & Flat Bristle) resting across the brush cleat
    const buildBrush = (tag, handleMat, bristleMat, tipMat, isFlat, posXYZ, rotXYZ) => {
      const bGrp = new THREE.Group();
      bGrp.name = `artist_brush_${tag}`;
      bGrp.position.set(posXYZ[0], posXYZ[1], posXYZ[2]);
      bGrp.rotation.set(rotXYZ[0], rotXYZ[1], rotXYZ[2]);
      animGroup.add(bGrp);

      const hLen = (isFlat ? 0.25 : 0.27) * S;
      const rHandle = (isFlat ? 0.0068 : 0.0056) * S;
      const handleGeo = makeLatheProfile([
        [0, 0], [rHandle * 0.34, 0.006 * S], [rHandle * 0.56, hLen * 0.35],
        [rHandle * 1.05, hLen * 0.78], [rHandle * 0.92, hLen], [0, hLen]
      ], 12);
      handleGeo.rotateZ(-Math.PI * 0.5);
      const handleMesh = markNamedPart(makeMesh(`brush_${tag}_handle`, handleGeo, handleMat));
      bGrp.add(handleMesh);
      handleGeo.dispose();

      const fLen = 0.032 * S;
      const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [rHandle * 0.94, 0], [rHandle * 0.98, fLen * 0.45],
        [rHandle * 0.88, fLen], [0, fLen]
      ], 12));
      ferruleGeo.rotateZ(-Math.PI * 0.5);
      const ferruleMesh = makeMesh(`brush_${tag}_ferrule`, ferruleGeo, matSteel);
      ferruleMesh.position.set(hLen - 0.003 * S, 0, 0);
      bGrp.add(ferruleMesh);
      ferruleGeo.dispose();

      if (isFlat) {
        const brisGeo = makeRoundedBox(0.026 * S, rHandle * 1.15, rHandle * 2.15, 0.0018 * S, 1, 2.4, 0.86);
        const brisMesh = makeMesh(`brush_${tag}_bristles`, brisGeo, bristleMat);
        brisMesh.position.set(hLen + fLen + 0.009 * S, 0, 0);
        bGrp.add(brisMesh);
        brisGeo.dispose();

        const tipGeo = makeRoundedBox(0.010 * S, rHandle * 1.18, rHandle * 2.18, 0.0015 * S, 1, 2.4);
        const tipMesh = makeMesh(`brush_${tag}_paint_tip`, tipGeo, tipMat);
        tipMesh.position.set(hLen + fLen + 0.019 * S, 0, 0);
        bGrp.add(tipMesh);
        tipGeo.dispose();
      } else {
        const brisGeo = makeLatheProfile([
          [0, 0], [rHandle * 0.84, 0], [rHandle * 0.96, 0.009 * S],
          [rHandle * 0.52, 0.024 * S], [0, 0.032 * S]
        ], 12);
        brisGeo.rotateZ(-Math.PI * 0.5);
        const brisMesh = makeMesh(`brush_${tag}_bristles`, brisGeo, bristleMat);
        brisMesh.position.set(hLen + fLen - 0.002 * S, 0, 0);
        bGrp.add(brisMesh);
        brisGeo.dispose();

        const tipGeo = makeLatheProfile([
          [0, 0], [rHandle * 0.56, 0], [rHandle * 0.30, 0.008 * S], [0, 0.013 * S]
        ], 10);
        tipGeo.rotateZ(-Math.PI * 0.5);
        const tipMesh = makeMesh(`brush_${tag}_paint_tip`, tipGeo, tipMat);
        tipMesh.position.set(hLen + fLen + 0.020 * S, 0, 0);
        bGrp.add(tipMesh);
        tipGeo.dispose();
      }
    };

    buildBrush(
      'sable', matBrushA, matBristleDark, matPaintAccent, false,
      [-L.halfW * 0.72, actualTopY + 0.006 * S, zSign * (-L.halfD * 0.54)],
      [0, zSign * (-0.36), 0.045]
    );
    buildBrush(
      'flat', matBrushB, matBristle, pigmentMats[1], true,
      [-L.halfW * 0.62, actualTopY + 0.007 * S, zSign * (-L.halfD * 0.66)],
      [0, zSign * (-0.52), 0.038]
    );

    // 3. Offset Stainless-Steel Palette Knife resting beside the mixing zone
    const knifeGrp = new THREE.Group();
    knifeGrp.name = 'offset_palette_knife';
    knifeGrp.position.set(-L.halfW * 0.04, actualTopY + 0.0065 * S, zSign * (-L.halfD * 0.36));
    knifeGrp.rotation.y = zSign * 0.42;
    animGroup.add(knifeGrp);

    const kHandleLen = 0.095 * S;
    const rKHandle = 0.0078 * S;
    const kHandleGeo = makeLatheProfile([
      [0, 0], [rKHandle * 0.76, 0.005 * S], [rKHandle, kHandleLen * 0.42],
      [rKHandle * 0.86, kHandleLen * 0.85], [rKHandle * 0.68, kHandleLen], [0, kHandleLen]
    ], 12);
    kHandleGeo.rotateZ(-Math.PI * 0.5);
    const kHandle = markNamedPart(makeMesh('palette_knife_handle', kHandleGeo, matWoodDark));
    knifeGrp.add(kHandle);
    kHandleGeo.dispose();

    const kCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [rKHandle * 0.74, 0], [rKHandle * 0.72, 0.012 * S], [0, 0.012 * S]
    ], 12));
    kCollarGeo.rotateZ(-Math.PI * 0.5);
    const kCollar = makeMesh('palette_knife_collar', kCollarGeo, matBrass);
    kCollar.position.set(kHandleLen - 0.002 * S, 0, 0);
    knifeGrp.add(kCollar);
    kCollarGeo.dispose();

    const shankPts = [
      [kHandleLen + 0.008 * S, 0, 0],
      [kHandleLen + 0.022 * S, 0, 0],
      [kHandleLen + 0.032 * S, -0.005 * S, 0],
      [kHandleLen + 0.046 * S, -0.005 * S, 0]
    ];
    const shankGeo = makeTaperedTube(shankPts, [0.0028 * S, 0.0024 * S, 0.0022 * S, 0.0020 * S], 10, 8, {
      profile: 'strap'
    });
    const kShank = makeMesh('palette_knife_shank', shankGeo, matSteel);
    knifeGrp.add(kShank);
    shankGeo.dispose();

    const bladePts = [
      [0, -0.005 * S],
      [0.022 * S, -0.012 * S],
      [0.056 * S, 0],
      [0.022 * S, 0.012 * S],
      [0, 0.005 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.0018 * S, 0.0005 * S, {
      axis: 'y', bevelSegments: 1
    }));
    const kBlade = markNamedPart(makeMesh('palette_knife_blade', bladeGeo, matSteel));
    kBlade.position.set(kHandleLen + 0.042 * S, -0.005 * S, 0);
    knifeGrp.add(kBlade);
    bladeGeo.dispose();

    const kPaintGeo = makeSmoothBlob(0.0065 * S, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.0, scaleX: 1.4, scaleY: 0.35, scaleZ: 0.85, seed: 91
    });
    const kPaint = makeMesh('palette_knife_paint_dab', kPaintGeo, pigmentMats[4]);
    kPaint.position.set(kHandleLen + 0.074 * S, -0.0032 * S, 0);
    knifeGrp.add(kPaint);
    kPaintGeo.dispose();
  }

  addSocket('grip', animGroup, [L.uThumb, L.boardCenterY, zSign * L.vThumb], [0, 0, 0], {
    provides: 'tool',
    accepts: ['prop_small']
  });
  addSocket('top_stack', animGroup, [-L.halfW * 0.10, actualTopY, zSign * L.halfD * 0.04], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_palette_body',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}