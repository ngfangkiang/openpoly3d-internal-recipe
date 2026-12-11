// Asset: wooden_paint_palette | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-stylized studio artist wooden paint palette with cut-out brass-rimmed thumb hole,
// sculpted impasto paint dabs, center mixing swirl decal, clip-on brass dipper cup, and resting brushes.

export const meta = {
  id: 'wooden_paint_palette',
  name: 'Wooden Paint Palette',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.32,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'crafting_station_prop', 'customizable_colorway'],
  sceneTags: ['art', 'painting', 'palette', 'studio', 'wood', 'crafting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center mixing surface of the palette for placing small paint tubes or jars',
    slot_1: 'Secondary tool rest area along the right lobe for extra brushes or knives'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_walnut',
      options: ['warm_walnut', 'honey_maple', 'ebony_atelier']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    paletteWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.56,
      step: 0.02
    },
    paintCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 1
    },
    hasBrushesAndCup: {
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
      max: 1.50,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Warm Walnut Atelier',
      values: {
        colorway: 'warm_walnut',
        accentColor: '',
        paletteWidth: 0.44,
        paintCount: 6,
        hasBrushesAndCup: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Sketch Palette',
      values: {
        colorway: 'honey_maple',
        accentColor: '',
        paletteWidth: 0.34,
        paintCount: 4,
        hasBrushesAndCup: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Master Studio Palette',
      values: {
        colorway: 'ebony_atelier',
        accentColor: '',
        paletteWidth: 0.56,
        paintCount: 8,
        hasBrushesAndCup: true,
        nightMode: false,
        scale: 1.30
      }
    },
    night_or_state: {
      label: 'Alchemist Pigment Palette',
      values: {
        colorway: 'ebony_atelier',
        accentColor: '#00E5FF',
        paletteWidth: 0.46,
        paintCount: 7,
        hasBrushesAndCup: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Maple Mixing Board',
      values: {
        colorway: 'honey_maple',
        accentColor: '#FF9E2C',
        paletteWidth: 0.50,
        paintCount: 5,
        hasBrushesAndCup: false,
        nightMode: false,
        scale: 1.10
      }
    }
  },
  relatedAssets: [
    'wooden_artist_easel',
    'ceramic_brush_jar',
    'oil_paint_tube_set',
    'framed_canvas_painting'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_walnut', 'honey_maple', 'ebony_atelier'], 'warm_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const paletteWidth = clamp(options.paletteWidth, 0.34, 0.56, 0.44);
  const paintCount = clampInt(options.paintCount, 4, 8, 6);
  const hasBrushesAndCup = options.hasBrushesAndCup !== undefined ? Boolean(options.hasBrushesAndCup) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.50, 1.0);

  setAppliedOptions({
    colorway, accentColor, paletteWidth, paintCount, hasBrushesAndCup, nightMode, scale: scaleVal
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
    warm_walnut:   { wood: '#9C6B3F', brushWood: '#6E4726', brass: '#D4A24C', steel: '#B8C4D0', cork: '#7D5C43', oil: '#FF9E2C' },
    honey_maple:   { wood: '#C89B63', brushWood: '#8B5A32', brass: '#DCAD52', steel: '#C2CDD8', cork: '#8A6B50', oil: '#FFB84D' },
    ebony_atelier: { wood: '#5A4030', brushWood: '#3B2A22', brass: '#E2B456', steel: '#AEB9C6', cork: '#4B3E36', oil: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_walnut;
  const oilHex = resolveHex(accentColor, pal.oil);

  const S = scaleVal;
  const palW = paletteWidth * S;
  const palD = palW * 0.74;
  const rx = palW * 0.5;
  const rz = palD * 0.5;
  const footH = 0.008 * S;
  const boardThick = 0.016 * S;
  const boardCenterY = footH + boardThick * 0.5;
  const boardTopY = footH + boardThick;
  const thumbX = rx * 0.50;
  const rThumb = rz * 0.22;
  const rDab = Math.min(0.022 * S, palW * 0.052);
  const rCup = 0.027 * S;
  const cupH = 0.038 * S;

  const L = strictLayout({
    S, palW, palD, rx, rz, footH, boardThick, boardCenterY, boardTopY,
    thumbX, rThumb, rDab, rCup, cupH, paintCount, hasBrushesAndCup
  });

  const matWood = makeMat('mat_palette_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matBrushWood = makeMat('mat_brush_wood', 'wood_natural', {
    color: pal.brushWood,
    roughness: 0.64,
    metalness: 0.03
  });
  const matBrass = makeMat('mat_palette_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_palette_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCork = makeMat('mat_palette_cork', 'secondary_trim', {
    color: pal.cork,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cork'
  });
  const matBristle = makeMat('mat_brush_bristle', 'cloth_accent', {
    color: '#D8C4A0',
    roughness: 0.82,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matOilMedium = makeMat('mat_dipper_medium', 'emissive_core', {
    color: oilHex,
    roughness: 0.10,
    metalness: 0.12,
    emissive: oilHex,
    emissiveIntensity: nightMode ? 1.40 : 0.12,
    dayEmissive: oilHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: oilHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  const PIGMENT_HEXES = [
    { id: 'crimson', hex: '#D93848' },
    { id: 'orange',  hex: '#F27D2C' },
    { id: 'yellow',  hex: '#F5C938' },
    { id: 'emerald', hex: '#3B9E5C' },
    { id: 'cobalt',  hex: '#2F6FD6' },
    { id: 'violet',  hex: '#7E4BC4' },
    { id: 'white',   hex: '#F6F1E7' },
    { id: 'sienna',  hex: '#8C4A2B' }
  ];
  const pigmentMats = PIGMENT_HEXES.map((p) =>
    makeMat(`mat_paint_${p.id}`, 'primary_surface', {
      color: p.hex,
      roughness: 0.16,
      metalness: 0.04,
      clearcoat: 0.72,
      clearcoatRoughness: 0.16
    })
  );

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
    const oHex = rHex(applied.accentColor, p.oil);
    if (matByName.mat_palette_wood) matByName.mat_palette_wood.color.set(p.wood);
    if (matByName.mat_brush_wood) matByName.mat_brush_wood.color.set(p.brushWood);
    if (matByName.mat_palette_brass) matByName.mat_palette_brass.color.set(p.brass);
    if (matByName.mat_palette_steel) matByName.mat_palette_steel.color.set(p.steel);
    if (matByName.mat_palette_cork) matByName.mat_palette_cork.color.set(p.cork);
    if (matByName.mat_dipper_medium) {
      matByName.mat_dipper_medium.color.set(oHex);
      setDayEmissive(matByName.mat_dipper_medium, oHex, 0.12);
      setNightEmissive(matByName.mat_dipper_medium, oHex, 1.40);
    }
  });

  // 1. Primary Sculpted Wooden Palette Board with Cut-Out Thumb Hole
  const outlinePts = [];
  const segCount = 36;
  for (let i = 0; i < segCount; i++) {
    const a = (i / segCount) * Math.PI * 2;
    const aAbs = a > Math.PI ? Math.PI * 2 - a : a;
    const taperX = 1.0 - 0.08 * Math.pow(Math.cos(aAbs * 0.5), 2);
    const waistPinch = 1.0 - 0.13 * Math.exp(-Math.pow((aAbs - 0.64) / 0.34, 2));
    const px = Math.cos(a) * L.rx * taperX;
    const pz = Math.sin(a) * L.rz * waistPinch;
    outlinePts.push([px, pz]);
  }

  const thumbHolePts = [];
  const holeSegs = 18;
  for (let i = 0; i < holeSegs; i++) {
    const a = (i / holeSegs) * Math.PI * 2;
    thumbHolePts.push([L.thumbX + Math.cos(a) * L.rThumb, Math.sin(a) * L.rThumb * 0.92]);
  }

  const boardGeo = makeBeveledExtrude(outlinePts, L.boardThick, 0.0042 * S, {
    axis: 'y',
    bevelSegments: 2,
    smoothBevel: true,
    holes: [thumbHolePts]
  });
  const boardMesh = markNamedPart(makeMesh('palette_board', boardGeo, matWood));
  boardMesh.position.set(0, L.boardCenterY, 0);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  // Brass inlay rim lining the thumb hole
  const thumbBezelGeo = new THREE.TorusGeometry(L.rThumb + 0.002 * S, 0.0036 * S, 10, 22);
  const thumbBezel = markNamedPart(makeMesh('thumb_hole_bezel', thumbBezelGeo, matBrass));
  thumbBezel.rotation.x = Math.PI * 0.5;
  thumbBezel.scale.set(1.0, 0.92, 1.0);
  thumbBezel.position.set(L.thumbX, L.boardTopY - 0.0015 * S, 0);
  animGroup.add(thumbBezel);
  thumbBezelGeo.dispose();

  // Underside cork bumper feet (4) & brass edge inlay studs (4) for bottom/back-3/4 polish
  const rFoot = 0.016 * S;
  const footGeo = makeLatheProfile(
    [[0, 0], [rFoot * 0.92, 0], [rFoot, L.footH * 0.45], [rFoot * 0.88, L.footH + 0.003 * S], [0, L.footH + 0.003 * S]],
    12
  );
  const footOffsets = [
    [-L.rx * 0.54, -L.rz * 0.46],
    [-L.rx * 0.54,  L.rz * 0.46],
    [ L.rx * 0.38, -L.rz * 0.44],
    [ L.rx * 0.38,  L.rz * 0.44]
  ];
  for (let i = 0; i < footOffsets.length; i++) {
    const [fx, fz] = footOffsets[i];
    const foot = makeMesh(`palette_foot_${i + 1}`, footGeo, matCork);
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const rStud = 0.0055 * S;
  const studGeo = bakeConvexEdgeHighlight(makeSmoothBlob(rStud, { wSeg: 8, hSeg: 6, amp: 0.04, scaleY: 0.55, seed: 3 }));
  const studAngles = [0.22 * Math.PI, -0.22 * Math.PI, 0.82 * Math.PI, -0.82 * Math.PI];
  for (let i = 0; i < studAngles.length; i++) {
    const sa = studAngles[i];
    const aAbs = Math.abs(sa);
    const taperX = 1.0 - 0.08 * Math.pow(Math.cos(aAbs * 0.5), 2);
    const waistPinch = 1.0 - 0.13 * Math.exp(-Math.pow((aAbs - 0.64) / 0.34, 2));
    const stud = makeMesh(`palette_rim_stud_${i + 1}`, studGeo, matBrass);
    stud.position.set(
      Math.cos(sa) * L.rx * taperX * 0.90,
      L.boardTopY - 0.0008 * S,
      Math.sin(sa) * L.rz * waistPinch * 0.90
    );
    animGroup.add(stud);
  }
  studGeo.dispose();

  // Brass maker's nameplate on the lower-right rim
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.005 * S, 0.020 * S, 0.002 * S, 1, 2.8));
  const plaque = markNamedPart(makeMesh('palette_maker_plaque', plaqueGeo, matBrass));
  plaque.position.set(L.rx * 0.18, L.boardTopY + 0.0012 * S, -L.rz * 0.64);
  plaque.rotation.y = 0.16;
  animGroup.add(plaque);
  plaqueGeo.dispose();

  // 2. Center Artistic Paint Mixing Swirl Decal
  const matMixDecal = makeCanvasDecal('mat_palette_mix_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const swirls = [
      { cx: w * 0.44, cy: h * 0.46, rx: w * 0.24, ry: h * 0.15, rot: -0.35, color: 'rgba(217, 56, 72, 0.58)' },
      { cx: w * 0.54, cy: h * 0.52, rx: w * 0.22, ry: h * 0.13, rot: 0.42,  color: 'rgba(245, 201, 56, 0.62)' },
      { cx: w * 0.48, cy: h * 0.58, rx: w * 0.20, ry: h * 0.12, rot: -0.18, color: 'rgba(47, 111, 214, 0.55)' },
      { cx: w * 0.52, cy: h * 0.44, rx: w * 0.14, ry: h * 0.09, rot: 0.25,  color: 'rgba(246, 241, 231, 0.66)' }
    ];
    for (const sw of swirls) {
      ctx2d.save();
      ctx2d.translate(sw.cx, sw.cy);
      ctx2d.rotate(sw.rot);
      ctx2d.fillStyle = sw.color;
      ctx2d.beginPath();
      ctx2d.ellipse(0, 0, sw.rx, sw.ry, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.restore();
    }
    ctx2d.strokeStyle = 'rgba(255, 246, 229, 0.45)';
    ctx2d.lineWidth = 6;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.50, h * 0.50, w * 0.16, 0.4, Math.PI * 1.45);
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.24, metalness: 0.04, transparent: true, clipCircle: true });

  mountSurfaceDecal('palette_mix_swirl', boardMesh, matMixDecal, [L.palW * 0.34, L.palD * 0.40], {
    face: '+y',
    shape: 'circle',
    offsetUV: [-0.04 * L.palW, 0.02 * L.palD],
    surfaceOffset: 0.0038 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 3. Sculpted Glossy Impasto Paint Dabs (4–8 along the left/outer arc)
  const arcStart = Math.PI * 0.56;
  const arcEnd = Math.PI * 1.44;
  for (let i = 0; i < L.paintCount; i++) {
    const t = L.paintCount === 1 ? 0.5 : i / (L.paintCount - 1);
    const ang = arcStart + t * (arcEnd - arcStart);
    const dx = Math.cos(ang) * L.rx * 0.69;
    const dz = Math.sin(ang) * L.rz * 0.69;
    const pMat = pigmentMats[i % pigmentMats.length];

    const dabGeo = makeSmoothBlob(L.rDab, {
      wSeg: 12,
      hSeg: 8,
      amp: 0.14,
      freq: 2.8,
      scaleX: 1.18,
      scaleY: 0.46,
      scaleZ: 0.96,
      seed: 17 + i * 11
    });
    const dab = markNamedPart(makeMesh(`paint_dab_${i + 1}`, dabGeo, pMat));
    dab.position.set(dx, L.boardTopY + L.rDab * 0.26, dz);
    dab.rotation.y = ang + (rand() - 0.5) * 0.6;
    animGroup.add(dab);
    dabGeo.dispose();

    const peakGeo = makeSmoothBlob(L.rDab * 0.46, {
      wSeg: 8,
      hSeg: 6,
      amp: 0.18,
      freq: 3.4,
      scaleX: 0.85,
      scaleY: 0.72,
      scaleZ: 1.25,
      seed: 41 + i * 7
    });
    const peak = makeMesh(`paint_peak_${i + 1}`, peakGeo, pMat);
    peak.position.set(dx + Math.cos(ang) * L.rDab * 0.12, L.boardTopY + L.rDab * 0.56, dz + Math.sin(ang) * L.rDab * 0.12);
    peak.rotation.set(0.22, ang + 0.8, 0.15);
    animGroup.add(peak);
    peakGeo.dispose();
  }

  // 4. Optional Clip-On Brass Dipper Cup, Resting Paintbrushes & Palette Knife
  if (L.hasBrushesAndCup) {
    const cupAng = 0.40 * Math.PI;
    const cupA = Math.abs(cupAng);
    const cupTaperX = 1.0 - 0.08 * Math.pow(Math.cos(cupA * 0.5), 2);
    const cupPinch = 1.0 - 0.13 * Math.exp(-Math.pow((cupA - 0.64) / 0.34, 2));
    const cupX = Math.cos(cupAng) * L.rx * cupTaperX * 0.94;
    const cupZ = Math.sin(cupAng) * L.rz * cupPinch * 0.94;

    const cupGeo = makeLatheProfile([
      [0, 0],
      [L.rCup * 0.82, 0],
      [L.rCup * 0.94, L.cupH * 0.18],
      [L.rCup * 1.00, L.cupH * 0.85],
      [L.rCup * 1.08, L.cupH * 0.96],
      [L.rCup * 0.98, L.cupH],
      [L.rCup * 0.86, L.cupH * 0.94],
      [L.rCup * 0.82, L.cupH * 0.20],
      [0, L.cupH * 0.18]
    ], 18);
    const cupMesh = markNamedPart(makeMesh('dipper_cup_body', cupGeo, matBrass));
    cupMesh.position.set(cupX, L.boardTopY - 0.002 * S, cupZ);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.boardThick + 0.010 * S, 0.026 * S, 0.003 * S, 1, 2.8));
    const clipMesh = makeMesh('dipper_cup_clip', clipGeo, matBrass);
    clipMesh.position.set(cupX - 0.004 * S, L.boardCenterY, cupZ - 0.008 * S);
    clipMesh.rotation.y = -0.25;
    animGroup.add(clipMesh);
    clipGeo.dispose();

    const oilGeo = makeLatheProfile([
      [0, 0],
      [L.rCup * 0.82, 0],
      [L.rCup * 0.84, 0.005 * S],
      [0, 0.006 * S]
    ], 16);
    const oilMesh = markNamedPart(makeMesh('dipper_oil_medium', oilGeo, matOilMedium, false));
    oilMesh.position.set(cupX, L.boardTopY + L.cupH * 0.68, cupZ);
    animGroup.add(oilMesh);
    oilGeo.dispose();

    // Two sculpted resting artist paintbrushes
    const brushConfigs = [
      { idx: 1, x: L.rx * 0.06, z: L.rz * 0.18, rotY: 0.42, len: L.palW * 0.72, rMax: 0.0085 * S, tipMat: pigmentMats[0] },
      { idx: 2, x: L.rx * 0.14, z: -L.rz * 0.12, rotY: 0.62, len: L.palW * 0.64, rMax: 0.0072 * S, tipMat: pigmentMats[4] }
    ];

    for (const bc of brushConfigs) {
      const bLen = bc.len;
      const handleLen = bLen * 0.68;
      const ferruleLen = bLen * 0.16;
      const bristleLen = bLen * 0.16;
      const rH = bc.rMax;
      const brushY = L.boardTopY + rH - 0.0018 * S;

      const handleGeo = makeLatheProfile([
        [0, -handleLen * 0.5],
        [rH * 0.36, -handleLen * 0.44],
        [rH * 0.72, -handleLen * 0.10],
        [rH * 1.00,  handleLen * 0.28],
        [rH * 0.88,  handleLen * 0.50],
        [0, handleLen * 0.50]
      ], 12);
      handleGeo.rotateZ(-Math.PI * 0.5);
      const handleMesh = markNamedPart(makeMesh(`artist_brush_${bc.idx}_handle`, handleGeo, matBrushWood));
      handleMesh.position.set(bc.x, brushY, bc.z);
      handleMesh.rotation.y = bc.rotY;
      animGroup.add(handleMesh);
      handleGeo.dispose();

      const fwdX = Math.cos(-bc.rotY);
      const fwdZ = Math.sin(-bc.rotY);
      const ferOffset = handleLen * 0.48 + ferruleLen * 0.48;
      const ferruleGeo = makeLatheProfile([
        [0, -ferruleLen * 0.5],
        [rH * 0.90, -ferruleLen * 0.5],
        [rH * 0.98, -ferruleLen * 0.25],
        [rH * 0.90,  0],
        [rH * 0.96,  ferruleLen * 0.25],
        [rH * 0.82,  ferruleLen * 0.5],
        [0, ferruleLen * 0.5]
      ], 12);
      ferruleGeo.rotateZ(-Math.PI * 0.5);
      const ferruleMesh = makeMesh(`artist_brush_${bc.idx}_ferrule`, ferruleGeo, matSteel);
      ferruleMesh.position.set(bc.x + fwdX * ferOffset, brushY, bc.z + fwdZ * ferOffset);
      ferruleMesh.rotation.y = bc.rotY;
      animGroup.add(ferruleMesh);
      ferruleGeo.dispose();

      const brisOffset = handleLen * 0.48 + ferruleLen + bristleLen * 0.44;
      const bristleGeo = makeLatheProfile([
        [0, -bristleLen * 0.5],
        [rH * 0.78, -bristleLen * 0.46],
        [rH * 0.92, -bristleLen * 0.08],
        [rH * 0.52,  bristleLen * 0.34],
        [0, bristleLen * 0.52]
      ], 12);
      bristleGeo.rotateZ(-Math.PI * 0.5);
      const bristleMesh = makeMesh(`artist_brush_${bc.idx}_bristles`, bristleGeo, matBristle);
      bristleMesh.position.set(bc.x + fwdX * brisOffset, brushY, bc.z + fwdZ * brisOffset);
      bristleMesh.rotation.y = bc.rotY;
      animGroup.add(bristleMesh);
      bristleGeo.dispose();

      const tipOffset = handleLen * 0.48 + ferruleLen + bristleLen * 0.76;
      const tipGeo = makeSmoothBlob(rH * 0.62, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.35, scaleY: 0.82, scaleZ: 0.82, seed: 73 + bc.idx });
      const tipMesh = makeMesh(`artist_brush_${bc.idx}_paint_tip`, tipGeo, bc.tipMat);
      tipMesh.position.set(bc.x + fwdX * tipOffset, brushY, bc.z + fwdZ * tipOffset);
      tipMesh.rotation.y = bc.rotY;
      animGroup.add(tipMesh);
      tipGeo.dispose();
    }

    // Sculpted steel palette knife resting near the lower-center rim
    const kx = -L.rx * 0.08;
    const kz = -L.rz * 0.38;
    const kRotY = -0.28;
    const kFwdX = Math.cos(-kRotY);
    const kFwdZ = Math.sin(-kRotY);
    const rKnife = 0.008 * S;
    const knifeY = L.boardTopY + rKnife - 0.0016 * S;
    const kHandleLen = 0.105 * S;

    const kHandleGeo = makeLatheProfile([
      [0, -kHandleLen * 0.5],
      [rKnife * 0.78, -kHandleLen * 0.42],
      [rKnife * 1.02,  0],
      [rKnife * 0.84,  kHandleLen * 0.48],
      [0, kHandleLen * 0.5]
    ], 12);
    kHandleGeo.rotateZ(-Math.PI * 0.5);
    const kHandle = markNamedPart(makeMesh('palette_knife_handle', kHandleGeo, matBrushWood));
    kHandle.position.set(kx, knifeY, kz);
    kHandle.rotation.y = kRotY;
    animGroup.add(kHandle);
    kHandleGeo.dispose();

    const kNeckOff = kHandleLen * 0.48;
    const kNeckGeo = makeTaperedTube(
      [[0, 0, 0], [0.018 * S, 0.002 * S, 0], [0.032 * S, -0.004 * S, 0]],
      [0.0036 * S, 0.0028 * S, 0.0024 * S],
      8, 8, { profile: 'rect' }
    );
    const kNeck = makeMesh('palette_knife_neck', kNeckGeo, matSteel);
    kNeck.position.set(kx + kFwdX * kNeckOff, knifeY, kz + kFwdZ * kNeckOff);
    kNeck.rotation.y = kRotY;
    animGroup.add(kNeck);
    kNeckGeo.dispose();

    const kBladeOff = kHandleLen * 0.48 + 0.056 * S;
    const kBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.028 * S, 0], [-0.008 * S, 0.011 * S], [0.032 * S, 0], [-0.008 * S, -0.011 * S]],
      0.0024 * S, 0.0006 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const kBlade = markNamedPart(makeMesh('palette_knife_blade', kBladeGeo, matSteel));
    kBlade.position.set(kx + kFwdX * kBladeOff, knifeY - 0.004 * S, kz + kFwdZ * kBladeOff);
    kBlade.rotation.y = kRotY;
    animGroup.add(kBlade);
    kBladeGeo.dispose();
  }

  // 5. Standard Hardware Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [-0.04 * L.palW, L.boardTopY, 0.02 * L.palD], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0.14 * L.palW, L.boardTopY, -0.08 * L.palD], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}