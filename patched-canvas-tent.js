// Asset: patched_canvas_tent | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Cozy stylized A-frame ridge tent with layered stitched canvas patches, articulated entry flaps, guy-lines, and brass lantern.
export const meta = {
  id: 'patched_canvas_tent',
  name: 'Patched Canvas Tent',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_shelter', 'camp_rest_point', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['camping', 'tent', 'canvas', 'patched', 'outdoor', 'shelter', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of tent interior groundsheet for sleeping bag, backpack, or small camp props',
    slot_1: 'Front ridge pole hook for hanging a brass lantern or charm',
    top_stack: 'Ridge crest mount for trail pennants, weathervanes, or status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ranger_khaki',
      options: ['ranger_khaki', 'forest_moss', 'desert_ochre']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tentLength: {
      type: 'number',
      group: 'proportion',
      default: 2.5,
      min: 2.1,
      max: 3.0,
      step: 0.15
    },
    hasCampGear: {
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
      min: 0.8,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ranger Khaki Camp Tent',
      values: { colorway: 'ranger_khaki', accentColor: '', tentLength: 2.5, hasCampGear: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Bivouac',
      values: { colorway: 'forest_moss', accentColor: '', tentLength: 2.1, hasCampGear: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Expedition Tent',
      values: { colorway: 'desert_ochre', accentColor: '', tentLength: 3.0, hasCampGear: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Lantern Lit Camp',
      values: { colorway: 'ranger_khaki', accentColor: '#FF9E2C', tentLength: 2.65, hasCampGear: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Moss Shelter',
      values: { colorway: 'forest_moss', accentColor: '#FF9E2C', tentLength: 2.8, hasCampGear: false, openAmount: 0.85, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camp_brass_lantern',
    'rolled_canvas_bedroll',
    'stone_ring_campfire',
    'wooden_camp_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
    makeStrutBetween, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ranger_khaki', 'forest_moss', 'desert_ochre'], 'ranger_khaki');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tentLength = clamp(options.tentLength, 2.1, 3.0, 2.5);
  const hasCampGear = options.hasCampGear !== undefined ? Boolean(options.hasCampGear) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, tentLength, hasCampGear, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    ranger_khaki: {
      canvas: '#DFCFAF', patchA: '#B85D3B', patchB: '#4B6B7C', patchC: '#C8A56E',
      tarp: '#4C4339', wood: '#8B5D36', leather: '#5E3B23', rope: '#C9B38C',
      brass: '#D4A24C', iron: '#3A414A', glow: '#FF9E2C', blanket: '#3B6E52'
    },
    forest_moss: {
      canvas: '#6E8562', patchA: '#C48A47', patchB: '#8E493E', patchC: '#B8AE8F',
      tarp: '#3A4034', wood: '#7C5230', leather: '#52341F', rope: '#C8B894',
      brass: '#D4A24C', iron: '#383F47', glow: '#FFB547', blanket: '#A6463B'
    },
    desert_ochre: {
      canvas: '#D9AE76', patchA: '#9E4B3B', patchB: '#3E6F78', patchC: '#EDE0C4',
      tarp: '#594433', wood: '#8C5B32', leather: '#633B22', rope: '#D4C19B',
      brass: '#DDA94B', iron: '#3E424A', glow: '#FF9E2C', blanket: '#4A6FA5'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ranger_khaki;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const tentW = 2.16 * S;
  const tentD = tentLength * S;
  const halfW = tentW * 0.5;
  const halfD = tentD * 0.5;
  const matH = 0.095 * S;
  const matW = tentW + 0.22 * S;
  const matD = tentD + 0.30 * S;
  const wallH = 0.58 * S;
  const eaveY = matH + wallH;
  const ridgeH = 1.36 * S;
  const ridgeY = eaveY + ridgeH;
  const roofW = tentW + 0.34 * S;
  const roofD = tentD + 0.34 * S;
  const roofThick = 0.068 * S;
  const roofSag = 0.075 * S;
  const roofSlope = Math.atan2(ridgeH, halfW);
  const doorHalfW = 0.54 * S;
  const doorH = 1.32 * S;
  const rPole = 0.044 * S;
  const rStake = 0.024 * S;
  const rLantern = 0.092 * S;
  const rRoll = 0.135 * S;

  const L = strictLayout({
    S, tentW, tentD, halfW, halfD, matH, matW, matD, wallH, eaveY,
    ridgeH, ridgeY, roofW, roofD, roofThick, roofSag, roofSlope,
    doorHalfW, doorH, rPole, rStake, rLantern, rRoll
  });

  const matCanvas = makeMat('mat_tent_canvas', 'primary_surface', {
    color: pal.canvas, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matPatchA = makeMat('mat_tent_patch_a', 'cloth_accent', {
    color: pal.patchA, roughness: 0.84, metalness: 0.02, microKind: 'cloth'
  });
  const matPatchB = makeMat('mat_tent_patch_b', 'cloth_accent', {
    color: pal.patchB, roughness: 0.85, metalness: 0.02, microKind: 'cloth'
  });
  const matPatchC = makeMat('mat_tent_patch_c', 'cloth_accent', {
    color: pal.patchC, roughness: 0.87, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matTarp = makeMat('mat_tent_tarp', 'secondary_trim', {
    color: pal.tarp, roughness: 0.74, metalness: 0.03, microKind: 'leather'
  });
  const matWood = makeMat('mat_tent_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matLeather = makeMat('mat_tent_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
  });
  const matRope = makeMat('mat_tent_rope', 'secondary_trim', {
    color: pal.rope, roughness: 0.88, metalness: 0.01, microKind: 'woven_basket'
  });
  const matBrass = makeMat('mat_tent_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_tent_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBlanket = makeMat('mat_tent_blanket', 'cloth_accent', {
    color: pal.blanket, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matLanternGlow = makeMat('mat_tent_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matInteriorGlow = makeMat('mat_tent_interior_glow', 'emissive_core', {
    color: glowHex, roughness: 0.26, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ranger_khaki;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tent_canvas) matByName.mat_tent_canvas.color.set(p.canvas);
    if (matByName.mat_tent_patch_a) matByName.mat_tent_patch_a.color.set(p.patchA);
    if (matByName.mat_tent_patch_b) matByName.mat_tent_patch_b.color.set(p.patchB);
    if (matByName.mat_tent_patch_c) matByName.mat_tent_patch_c.color.set(p.patchC);
    if (matByName.mat_tent_tarp) matByName.mat_tent_tarp.color.set(p.tarp);
    if (matByName.mat_tent_wood) matByName.mat_tent_wood.color.set(p.wood);
    if (matByName.mat_tent_leather) matByName.mat_tent_leather.color.set(p.leather);
    if (matByName.mat_tent_blanket) matByName.mat_tent_blanket.color.set(p.blanket);
    if (matByName.mat_tent_lantern_glow) {
      matByName.mat_tent_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tent_lantern_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_tent_lantern_glow, gHex, 1.55);
    }
    if (matByName.mat_tent_interior_glow) {
      matByName.mat_tent_interior_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tent_interior_glow, gHex, 0.08);
      setNightEmissive(matByName.mat_tent_interior_glow, gHex, 0.95);
    }
  });

  const groundsheet = markNamedPart(makeMesh(
    'tent_groundsheet',
    makeRoundedBox(L.matW, L.matH, L.matD, 0.032 * S, 2, 2.4),
    matTarp
  ));
  groundsheet.position.set(0, L.matH * 0.5, 0);
  animGroup.add(groundsheet);

  const borderTrim = makeMesh(
    'tent_groundsheet_trim',
    makeRoundedBox(L.tentW + 0.08 * S, 0.05 * S, L.tentD + 0.08 * S, 0.018 * S, 2, 2.45),
    matLeather
  );
  borderTrim.position.set(0, L.matH + 0.014 * S, 0);
  animGroup.add(borderTrim);

  const kneeWallGeo = makeRoundedBox(0.085 * S, L.wallH + 0.06 * S, L.tentD - 0.04 * S, 0.025 * S, 2, 2.4);
  for (const sgn of [-1, 1]) {
    const kw = markNamedPart(makeMesh(`tent_kneewall_${sgn > 0 ? 'l' : 'r'}`, kneeWallGeo, matCanvas));
    kw.position.set(sgn * (L.halfW - 0.045 * S), L.matH + L.wallH * 0.5 - 0.015 * S, 0);
    animGroup.add(kw);
  }
  kneeWallGeo.dispose();

  const roofBaseY = L.eaveY - 0.035 * S;
  const roofMesh = markNamedPart(makeMesh(
    'tent_canvas_roof',
    makeFlaredRoof(L.roofW, L.ridgeH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'z' }),
    matCanvas
  ));
  roofMesh.position.set(0, roofBaseY, 0);
  animGroup.add(roofMesh);

  const rearPts = [[-L.halfW + 0.02 * S, -0.02 * S]];
  for (let k = 0; k <= 8; k++) {
    const gx = -L.halfW + 0.02 * S + (k / 8) * (L.tentW - 0.04 * S);
    const gy = evalFlaredRoofY(gx, -L.halfD + 0.04 * S, L.roofW, L.ridgeH, L.roofD, L.roofSag, 'z') + L.wallH + 0.02 * S;
    rearPts.push([gx, gy]);
  }
  rearPts.push([L.halfW - 0.02 * S, -0.02 * S]);
  const rearGableGeo = makeBeveledExtrude(rearPts, 0.095 * S, 0.018 * S, { axis: 'z', cornerRadius: 0.02 * S });
  const rearGable = markNamedPart(makeMesh('tent_rear_gable', rearGableGeo, matCanvas));
  rearGable.position.set(0, L.matH, -L.halfD + 0.04 * S);
  animGroup.add(rearGable);
  rearGableGeo.dispose();

  const rearVentFrame = markNamedPart(makeMesh(
    'tent_rear_vent_frame',
    makeRecessedPanel(0.56 * S, 0.42 * S, 0.11 * S, 0.065 * S, 0.065 * S, 0.014 * S),
    matLeather
  ));
  rearVentFrame.position.set(0, L.matH + 0.92 * S, -L.halfD - 0.015 * S);
  rearVentFrame.rotation.y = Math.PI;
  animGroup.add(rearVentFrame);

  const rearVentGlow = makeMesh(
    'tent_rear_vent_pane',
    makeRoundedBox(0.40 * S, 0.27 * S, 0.03 * S, 0.008 * S, 1, 2.5),
    matInteriorGlow,
    false
  );
  rearVentGlow.position.set(0, L.matH + 0.92 * S, -L.halfD - 0.018 * S);
  animGroup.add(rearVentGlow);

  const rearVentAwning = makeMesh(
    'tent_rear_vent_awning',
    makeRoundedBox(0.66 * S, 0.055 * S, 0.24 * S, 0.016 * S, 2, 2.4),
    matPatchA
  );
  rearVentAwning.position.set(0, L.matH + 1.15 * S, -L.halfD - 0.10 * S);
  rearVentAwning.rotation.x = -0.34;
  animGroup.add(rearVentAwning);

  const headerY0 = L.doorH - 0.02 * S;
  const headerPts = [[-L.doorHalfW - 0.06 * S, headerY0]];
  for (let k = 0; k <= 6; k++) {
    const hx = -(L.doorHalfW + 0.06 * S) + (k / 6) * (L.doorHalfW * 2 + 0.12 * S);
    const hy = evalFlaredRoofY(hx, L.halfD - 0.04 * S, L.roofW, L.ridgeH, L.roofD, L.roofSag, 'z') + L.wallH + 0.015 * S;
    headerPts.push([hx, hy]);
  }
  headerPts.push([L.doorHalfW + 0.06 * S, headerY0]);
  const headerGeo = makeBeveledExtrude(headerPts, 0.095 * S, 0.018 * S, { axis: 'z', cornerRadius: 0.016 * S });
  const frontHeader = markNamedPart(makeMesh('tent_front_header', headerGeo, matCanvas));
  frontHeader.position.set(0, L.matH, L.halfD - 0.04 * S);
  animGroup.add(frontHeader);
  headerGeo.dispose();

  for (const sgn of [-1, 1]) {
    const xOuter = sgn * (L.halfW - 0.02 * S);
    const xInner = sgn * (L.doorHalfW - 0.01 * S);
    const yOutTop = evalFlaredRoofY(xOuter, L.halfD - 0.04 * S, L.roofW, L.ridgeH, L.roofD, L.roofSag, 'z') + L.wallH + 0.02 * S;
    const yInTop = evalFlaredRoofY(xInner, L.halfD - 0.04 * S, L.roofW, L.ridgeH, L.roofD, L.roofSag, 'z') + L.wallH + 0.02 * S;
    const cheekPts = sgn > 0
      ? [[xInner, -0.02 * S], [xOuter, -0.02 * S], [xOuter, yOutTop], [xInner, yInTop]]
      : [[xOuter, -0.02 * S], [xInner, -0.02 * S], [xInner, yInTop], [xOuter, yOutTop]];
    const cheekGeo = makeBeveledExtrude(cheekPts, 0.09 * S, 0.016 * S, { axis: 'z', cornerRadius: 0.014 * S });
    const cheek = makeMesh(`tent_front_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matCanvas);
    cheek.position.set(0, L.matH, L.halfD - 0.04 * S);
    animGroup.add(cheek);
    cheekGeo.dispose();
  }

  const ridgePoleLen = L.tentD + 0.62 * S;
  const ridgePoleProfile = [
    [0, -ridgePoleLen * 0.5],
    [L.rPole * 0.72, -ridgePoleLen * 0.5],
    [L.rPole, -ridgePoleLen * 0.46],
    [L.rPole * 0.94, 0],
    [L.rPole, ridgePoleLen * 0.46],
    [L.rPole * 0.72, ridgePoleLen * 0.5],
    [0, ridgePoleLen * 0.5]
  ];
  const ridgePoleGeo = makeLatheProfile(ridgePoleProfile, 12);
  ridgePoleGeo.rotateX(Math.PI * 0.5);
  const ridgePole = markNamedPart(makeMesh('tent_ridge_pole', ridgePoleGeo, matWood));
  ridgePole.position.set(0, L.ridgeY + 0.01 * S, 0.06 * S);
  animGroup.add(ridgePole);
  ridgePoleGeo.dispose();

  const ridgeCap = makeMesh(
    'tent_ridge_leather_cap',
    makeRoundedBox(0.22 * S, 0.065 * S, L.roofD - 0.04 * S, 0.024 * S, 2, 2.35),
    matLeather
  );
  ridgeCap.position.set(0, L.ridgeY + 0.032 * S, 0);
  animGroup.add(ridgeCap);

  const vertPoleH = L.ridgeY + 0.22 * S;
  const vertPoleGeo = makeLatheProfile([
    [0, 0],
    [L.rPole * 1.12, 0.02 * S],
    [L.rPole * 0.96, vertPoleH * 0.85],
    [L.rPole * 1.18, vertPoleH * 0.92],
    [L.rPole * 0.75, vertPoleH],
    [0, vertPoleH]
  ], 10);
  const collarGeo = makeLatheProfile([
    [0, -0.04 * S],
    [L.rPole * 1.32, -0.04 * S],
    [L.rPole * 1.38, 0],
    [L.rPole * 1.32, 0.04 * S],
    [0, 0.04 * S]
  ], 10);
  for (const [pTag, pz] of [['front', L.halfD + 0.10 * S], ['rear', -(L.halfD + 0.08 * S)]]) {
    const vp = markNamedPart(makeMesh(`tent_pole_${pTag}`, vertPoleGeo, matWood));
    vp.position.set(0, 0, pz);
    animGroup.add(vp);

    const ferrule = makeMesh(`tent_pole_ferrule_${pTag}`, collarGeo, matBrass);
    ferrule.position.set(0, L.ridgeY + 0.06 * S, pz);
    animGroup.add(ferrule);
  }
  vertPoleGeo.dispose();
  collarGeo.dispose();

  const stitchDecalMat = makeCanvasDecal('mat_tent_patch_stitch', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F6EBCE';
    ctx2d.lineWidth = 8;
    ctx2d.setLineDash([18, 12]);
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.setLineDash([]);
    ctx2d.strokeStyle = '#3E2B1E';
    ctx2d.lineWidth = 5;
    for (const [cx, cy] of [[24, 24], [w - 24, 24], [24, h - 24], [w - 24, h - 24]]) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx - 10, cy - 10);
      ctx2d.lineTo(cx + 10, cy + 10);
      ctx2d.moveTo(cx + 10, cy - 10);
      ctx2d.lineTo(cx - 10, cy + 10);
      ctx2d.stroke();
    }
  }, { width: 256, height: 256, roughness: 0.85, metalness: 0.02, alphaTest: 0.25 });

  const emblemDecalMat = makeCanvasDecal('mat_tent_camp_emblem', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B3624';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.22);
    ctx2d.lineTo(w * 0.72, h * 0.66);
    ctx2d.lineTo(w * 0.28, h * 0.66);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#F4E8C8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAMP', w * 0.5, h * 0.84, w * 0.62);
  }, { width: 256, height: 256, roughness: 0.45, metalness: 0.12, clipCircle: true });

  mountSurfaceDecal('tent_front_emblem', frontHeader, emblemDecalMat, [0.30 * S, 0.30 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.008 * S,
    parent: animGroup
  });

  const roofPatches = [
    { name: 'tent_patch_l_front', side: 1, xFrac: 0.46, zFrac: 0.24, w: 0.56 * S, d: 0.62 * S, mat: matPatchA, yaw: 0.06 },
    { name: 'tent_patch_l_rear', side: 1, xFrac: 0.64, zFrac: -0.26, w: 0.46 * S, d: 0.52 * S, mat: matPatchB, yaw: -0.05 },
    { name: 'tent_patch_r_mid', side: -1, xFrac: 0.50, zFrac: 0.04, w: 0.60 * S, d: 0.68 * S, mat: matPatchB, yaw: -0.04 },
    { name: 'tent_patch_r_rear', side: -1, xFrac: 0.34, zFrac: -0.32, w: 0.44 * S, d: 0.48 * S, mat: matPatchC, yaw: 0.07 }
  ];
  if (hasCampGear) {
    roofPatches.push(
      { name: 'tent_patch_r_front', side: -1, xFrac: 0.68, zFrac: 0.30, w: 0.42 * S, d: 0.44 * S, mat: matPatchA, yaw: 0.05 },
      { name: 'tent_patch_l_crest', side: 1, xFrac: 0.28, zFrac: -0.06, w: 0.40 * S, d: 0.50 * S, mat: matPatchC, yaw: -0.06 }
    );
  }
  const epsX = 0.04 * S;
  for (const cfg of roofPatches) {
    const px = cfg.side * (L.halfW * cfg.xFrac);
    const pz = L.tentD * cfg.zFrac;
    const py = roofBaseY + evalFlaredRoofY(px, pz, L.roofW, L.ridgeH, L.roofD, L.roofSag, 'z');
    const yL = evalFlaredRoofY(px - epsX, pz, L.roofW, L.ridgeH, L.roofD, L.roofSag, 'z');
    const yR = evalFlaredRoofY(px + epsX, pz, L.roofW, L.ridgeH, L.roofD, L.roofSag, 'z');
    const localSlopeZ = Math.atan2(yR - yL, 2 * epsX);
    const nx = -Math.sin(localSlopeZ);
    const ny = Math.cos(localSlopeZ);
    const patchMesh = markNamedPart(makeMesh(
      cfg.name,
      makeRoundedBox(cfg.w, 0.026 * S, cfg.d, 0.009 * S, 2, 2.35),
      cfg.mat
    ));
    patchMesh.position.set(px + nx * (L.roofThick * 0.48), py + ny * (L.roofThick * 0.48), pz);
    patchMesh.rotation.set(0, cfg.yaw, localSlopeZ);
    animGroup.add(patchMesh);

    mountSurfaceDecal(`${cfg.name}_stitch`, patchMesh, stitchDecalMat, [cfg.w * 0.92, cfg.d * 0.92], {
      face: '+y',
      surfaceOffset: 0.004 * S,
      parent: patchMesh
    });
  }

  const rearPatch = makeMesh('tent_patch_rear_gable', makeRoundedBox(0.46 * S, 0.34 * S, 0.028 * S, 0.009 * S, 2, 2.35), matPatchB);
  rearPatch.position.set(0.42 * S, L.matH + 0.46 * S, -L.halfD - 0.008 * S);
  rearPatch.rotation.z = -0.08;
  animGroup.add(rearPatch);

  const interiorRug = makeMesh('tent_interior_rug', makeRoundedBox(L.tentW * 0.72, 0.028 * S, L.tentD * 0.68, 0.012 * S, 2, 2.4), matPatchC);
  interiorRug.position.set(0, L.matH + 0.014 * S, -0.04 * S);
  animGroup.add(interiorRug);

  const innerBedroll = markNamedPart(makeMesh('tent_interior_bedroll', makeRoundedBox(0.68 * S, 0.14 * S, 1.48 * S, 0.055 * S, 2, 2.35), matBlanket));
  innerBedroll.position.set(-0.34 * S, L.matH + 0.085 * S, -0.18 * S);
  animGroup.add(innerBedroll);

  const innerPillow = makeMesh('tent_interior_pillow', makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.5, scaleY: 0.58, scaleZ: 0.95, seed: 11 }), matPatchC);
  innerPillow.position.set(-0.34 * S, L.matH + 0.17 * S, -0.74 * S);
  animGroup.add(innerPillow);

  const openRad = openAmount * 1.85;
  const doorSpecs = [
    { side: 'l', sgn: 1, limits: [0, 125], openRotY: openRad, hasPatch: true },
    { side: 'r', sgn: -1, limits: [-125, 0], openRotY: -openRad, hasPatch: false }
  ];
  for (const ds of doorSpecs) {
    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${ds.side}_pivot`, animGroup, [ds.sgn * L.doorHalfW, L.matH, L.halfD - 0.015 * S], {
      role: 'tent_flap_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: ds.limits },
      defaultOpenRatio: openAmount
    }));
    const doorOffset = makeOffsetGroup(doorPivot, `door_${ds.side}_offset`, { rot: [0, ds.openRotY, 0] });

    const flapW = L.doorHalfW - 0.015 * S;
    const flapPts = ds.sgn > 0
      ? [[-flapW, 0.02 * S], [0, 0.02 * S], [0, L.doorH - 0.02 * S], [-flapW, L.doorH + 0.02 * S]]
      : [[0, 0.02 * S], [flapW, 0.02 * S], [flapW, L.doorH + 0.02 * S], [0, L.doorH - 0.02 * S]];
    const flapGeo = makeBeveledExtrude(flapPts, 0.042 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.014 * S });
    const flapMesh = markNamedPart(makeMesh(`tent_flap_${ds.side}`, flapGeo, matCanvas));
    flapMesh.position.set(0, 0, 0.01 * S);
    doorOffset.add(flapMesh);
    flapGeo.dispose();

    const trimEdge = makeMesh(`tent_flap_trim_${ds.side}`, makeRoundedBox(0.055 * S, L.doorH - 0.03 * S, 0.052 * S, 0.014 * S, 1, 2.4), matLeather);
    trimEdge.position.set(-ds.sgn * (flapW - 0.025 * S), L.doorH * 0.5 + 0.01 * S, 0.012 * S);
    doorOffset.add(trimEdge);

    const toggleTie = makeMesh(`tent_flap_toggle_${ds.side}`, makeRoundedBox(0.11 * S, 0.04 * S, 0.062 * S, 0.012 * S, 1, 2.4), matBrass);
    toggleTie.position.set(-ds.sgn * (flapW * 0.55), L.doorH * 0.54, 0.022 * S);
    doorOffset.add(toggleTie);

    if (ds.hasPatch) {
      const flapPatch = makeMesh('tent_flap_l_patch', makeRoundedBox(0.24 * S, 0.28 * S, 0.022 * S, 0.007 * S, 1, 2.35), matPatchA);
      flapPatch.position.set(-flapW * 0.48, L.doorH * 0.30, 0.036 * S);
      flapPatch.rotation.z = 0.08;
      doorOffset.add(flapPatch);
    }
  }

  const stakeGeo = makeLatheProfile([
    [0, 0],
    [L.rStake * 0.45, 0.04 * S],
    [L.rStake, 0.26 * S],
    [L.rStake * 1.24, 0.29 * S],
    [L.rStake * 0.85, 0.32 * S],
    [0, 0.32 * S]
  ], 8);
  const grommetGeo = new THREE.TorusGeometry(0.028 * S, 0.008 * S, 6, 12);
  const stakeZSlots = [-L.halfD + 0.16 * S, 0, L.halfD - 0.16 * S];
  let stakeIdx = 0;
  for (const sgn of [-1, 1]) {
    for (const sz of stakeZSlots) {
      stakeIdx++;
      const eaveX = sgn * (L.roofW * 0.5 - 0.04 * S);
      const eaveAttachY = roofBaseY + evalFlaredRoofY(eaveX, sz, L.roofW, L.ridgeH, L.roofD, L.roofSag, 'z') + 0.01 * S;
      const stakeX = sgn * (L.roofW * 0.5 + 0.36 * S);
      const tiltZ = -sgn * (0.24 + (rand() - 0.5) * 0.08);
      const stake = makeMesh(`tent_stake_${stakeIdx}`, stakeGeo, matWood);
      stake.position.set(stakeX, 0, sz);
      stake.rotation.z = tiltZ;
      animGroup.add(stake);

      const grommet = makeMesh(`tent_grommet_${stakeIdx}`, grommetGeo, matBrass);
      grommet.position.set(eaveX, eaveAttachY, sz);
      grommet.rotation.y = Math.PI * 0.5;
      animGroup.add(grommet);

      const stakeNotchX = stakeX - Math.sin(tiltZ) * 0.24 * S;
      const stakeNotchY = Math.cos(tiltZ) * 0.24 * S;
      makeStrutBetween(
        `tent_guyline_${stakeIdx}`,
        [eaveX, eaveAttachY, sz],
        [stakeNotchX, stakeNotchY, sz],
        0.009 * S,
        matRope,
        { parent: animGroup, embed: 0.015 * S, radialSeg: 6 }
      );
    }
  }
  stakeGeo.dispose();
  grommetGeo.dispose();

  if (hasCampGear) {
    const hookZ = L.halfD + 0.27 * S;
    const hookTopY = L.ridgeY + 0.01 * S;
    const lanternTopY = hookTopY - 0.22 * S;
    makeStrutBetween('lantern_hang_chain', [0, hookTopY, hookZ], [0, lanternTopY, hookZ], 0.011 * S, matIron, {
      parent: animGroup, embed: 0.02 * S, radialSeg: 6
    });

    const lanternCapGeo = makeLatheProfile([
      [0, -0.02 * S],
      [L.rLantern * 1.18, -0.02 * S],
      [L.rLantern * 0.72, 0.065 * S],
      [L.rLantern * 0.35, 0.10 * S],
      [0, 0.10 * S]
    ], 12);
    const lanternCap = markNamedPart(makeMesh('camp_lantern_cap', lanternCapGeo, matBrass));
    lanternCap.position.set(0, lanternTopY - 0.06 * S, hookZ);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternGlassGeo = makeLatheProfile([
      [0, -0.095 * S],
      [L.rLantern * 0.78, -0.095 * S],
      [L.rLantern * 0.96, 0],
      [L.rLantern * 0.78, 0.095 * S],
      [0, 0.095 * S]
    ], 12);
    const lanternCore = markNamedPart(makeMesh('camp_lantern_core', lanternGlassGeo, matLanternGlow, false));
    lanternCore.position.set(0, lanternTopY - 0.165 * S, hookZ);
    animGroup.add(lanternCore);
    lanternGlassGeo.dispose();

    const lanternBaseGeo = makeLatheProfile([
      [0, -0.055 * S],
      [L.rLantern * 1.05, -0.055 * S],
      [L.rLantern * 1.12, -0.01 * S],
      [L.rLantern * 0.85, 0.025 * S],
      [0, 0.025 * S]
    ], 12);
    const lanternBase = makeMesh('camp_lantern_base', lanternBaseGeo, matBrass);
    lanternBase.position.set(0, lanternTopY - 0.265 * S, hookZ);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    for (let b = 0; b < 3; b++) {
      const ang = (b / 3) * Math.PI * 2;
      const bx = Math.cos(ang) * L.rLantern * 0.98;
      const bz = hookZ + Math.sin(ang) * L.rLantern * 0.98;
      makeStrutBetween(`lantern_guard_${b + 1}`, [bx, lanternTopY - 0.07 * S, bz], [bx, lanternTopY - 0.25 * S, bz], 0.008 * S, matIron, {
        parent: animGroup, embed: 0.012 * S, radialSeg: 6
      });
    }

    const crateW = 0.56 * S;
    const crateH = 0.42 * S;
    const crateD = 0.44 * S;
    const crateX = -(L.halfW + 0.14 * S + crateW * 0.5);
    const crateZ = L.halfD - 0.56 * S;
    const campCrate = markNamedPart(makeMesh(
      'camp_side_crate',
      bakeConvexEdgeHighlight(makeRoundedBox(crateW, crateH, crateD, 0.024 * S, 2, 2.5)),
      matWood
    ));
    campCrate.position.set(crateX, crateH * 0.5, crateZ);
    campCrate.rotation.y = 0.14;
    animGroup.add(campCrate);

    const crateStrap = makeMesh('camp_crate_strap', makeRoundedBox(crateW + 0.024 * S, 0.06 * S, crateD + 0.024 * S, 0.01 * S, 1, 2.5), matIron);
    crateStrap.position.set(crateX, crateH * 0.5, crateZ);
    crateStrap.rotation.y = 0.14;
    animGroup.add(crateStrap);

    const spareRollGeo = makeLatheProfile([
      [0, -0.34 * S],
      [L.rRoll, -0.34 * S],
      [L.rRoll * 1.04, 0],
      [L.rRoll, 0.34 * S],
      [0, 0.34 * S]
    ], 12);
    spareRollGeo.rotateZ(Math.PI * 0.5);
    const spareRoll = markNamedPart(makeMesh('camp_spare_bedroll', spareRollGeo, matPatchB));
    spareRoll.position.set(crateX, crateH + L.rRoll - 0.015 * S, crateZ);
    spareRoll.rotation.y = 0.22;
    animGroup.add(spareRoll);
    spareRollGeo.dispose();

    const strapLoopGeo = makeTaperedTube(
      [
        [0, L.rRoll + 0.008 * S, 0],
        [0, 0, L.rRoll + 0.008 * S],
        [0, -(L.rRoll + 0.008 * S), 0],
        [0, 0, -(L.rRoll + 0.008 * S)]
      ],
      0.016 * S,
      { closed: true, profile: 'strap', tubularSeg: 14, radialSeg: 6 }
    );
    for (const sx of [-0.16 * S, 0.16 * S]) {
      const st = makeMesh(`camp_roll_strap_${sx > 0 ? 'l' : 'r'}`, strapLoopGeo, matLeather);
      st.position.set(crateX + sx * Math.cos(0.22), crateH + L.rRoll - 0.015 * S, crateZ - sx * Math.sin(0.22));
      st.rotation.y = 0.22;
      animGroup.add(st);
    }
    strapLoopGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.matH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.ridgeY - 0.42 * S, L.halfD + 0.27 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.ridgeY + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addCollider({
    name: 'col_tent_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.matH + L.wallH) * 0.5, 0],
    halfExtents: [L.matW * 0.5, (L.matH + L.wallH) * 0.5, L.matD * 0.5],
    layer: 'prop'
  });
  const roofPanelLen = Math.hypot(L.roofW * 0.5, L.ridgeH);
  for (const sgn of [-1, 1]) {
    addCollider({
      name: `col_tent_roof_${sgn > 0 ? 'l' : 'r'}`,
      type: 'box',
      parentNode: animGroup,
      center: [sgn * L.halfW * 0.5, L.eaveY + L.ridgeH * 0.5, 0],
      rot: [0, 0, -sgn * L.roofSlope],
      halfExtents: [roofPanelLen * 0.5, L.roofThick * 0.75, L.roofD * 0.5],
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