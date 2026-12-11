// Asset: reed_toy | Pack: holiday | OpenPoly3D V1.0 Recipe
// Blueprint: Handcrafted woven reed rocking horse folk toy on a chamfered wooden cradle plinth with zeroed rocker hinge.
// Rig: hinge_mechanism (lever_pivot + rocker_tilt_offset), woven_basket + wood + cloth_fold PBR, night charm glow.

export const meta = {
  id: 'reed_toy',
  name: 'Woven Reed Folk Toy',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rockable_toy', 'decorative_prop', 'customizable_colorway'],
  sceneTags: ['holiday', 'craft', 'toy', 'reed', 'folk', 'woven', 'rocking_horse'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Center of the woven reed back or saddle blanket for tiny figurines or charms',
    top_stack: 'Upper back anchor for stacking small holiday trinkets or ornaments',
    interior_socket: 'Front cradle plinth tray spot for resting small folk charms or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'golden_harvest',
      options: ['golden_harvest', 'festival_crimson', 'meadow_sage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyLength: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.78,
      step: 0.05
    },
    hasSaddleAndBell: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    rockAngle: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
      max: 1.0,
      step: 0.2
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
      label: 'Golden Harvest Reed Toy',
      values: { colorway: 'golden_harvest', accentColor: '', bodyLength: 0.62, hasSaddleAndBell: true, rockAngle: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Bare Meadow Toy',
      values: { colorway: 'meadow_sage', accentColor: '', bodyLength: 0.48, hasSaddleAndBell: false, rockAngle: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Festival Rocking Toy',
      values: { colorway: 'festival_crimson', accentColor: '', bodyLength: 0.78, hasSaddleAndBell: true, rockAngle: 0.4, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Lantern Charm Night Toy',
      values: { colorway: 'festival_crimson', accentColor: '#FF9E2C', bodyLength: 0.64, hasSaddleAndBell: true, rockAngle: -0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Long Bare Harvest Pony',
      values: { colorway: 'golden_harvest', accentColor: '#00E5FF', bodyLength: 0.72, hasSaddleAndBell: false, rockAngle: 0.6, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_spinning_top',
    'woven_reed_pinwheel',
    'painted_folk_rattle',
    'festival_paper_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['golden_harvest', 'festival_crimson', 'meadow_sage'], 'golden_harvest');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyLength = clamp(options.bodyLength, 0.48, 0.78, 0.62);
  const hasSaddleAndBell = options.hasSaddleAndBell !== undefined ? Boolean(options.hasSaddleAndBell) : true;
  const rockAngle = clamp(options.rockAngle, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyLength, hasSaddleAndBell, rockAngle, nightMode, scale: scaleVal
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
    golden_harvest:   { reed: '#D8B46C', binding: '#9B6F36', wood: '#8F5E34', cloth: '#C93B4B', brass: '#D4A24C', eye: '#262326', gem: '#FF9E2C' },
    festival_crimson: { reed: '#D2A662', binding: '#7C3E24', wood: '#6E4226', cloth: '#B8293D', brass: '#E2B44F', eye: '#211F24', gem: '#FF3B6B' },
    meadow_sage:      { reed: '#C7BD7D', binding: '#6E7D4A', wood: '#8C6842', cloth: '#3B8C5A', brass: '#CFA052', eye: '#232825', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.golden_harvest;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const plinthH = 0.038 * S;
  const plinthW = 0.36 * S;
  const plinthD = (bodyLength * 1.28) * S;
  const rRockerArc = 0.56 * S;
  const rockerPivotY = plinthH + rRockerArc;
  const railHalfX = 0.115 * S;
  const railThick = 0.028 * S;
  const railH = 0.044 * S;
  const bodyHalfL = (bodyLength * 0.42) * S;
  const bodyYLocal = -rRockerArc + 0.255 * S;
  const bodyRx = 0.098 * S;
  const bodyRy = 0.092 * S;
  const rLegTop = 0.036 * S;
  const rLegBot = 0.025 * S;
  const rNeckBase = 0.056 * S;
  const rNeckTop = 0.042 * S;
  const rBell = 0.026 * S;
  const rEye = 0.015 * S;
  const rStud = 0.011 * S;

  const L = strictLayout({
    S, plinthH, plinthW, plinthD, rRockerArc, rockerPivotY,
    railHalfX, railThick, railH, bodyHalfL, bodyYLocal,
    bodyRx, bodyRy, rLegTop, rLegBot, rNeckBase, rNeckTop,
    rBell, rEye, rStud, hasSaddleAndBell
  });

  const matReed = makeMat('mat_reed_weave', 'primary_surface', {
    color: pal.reed, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.68,
    aoMode: 'warm', weathering: roleProfile.weatheringPreset
  });
  const matBinding = makeMat('mat_reed_binding', 'secondary_trim', {
    color: pal.binding, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.55,
    aoMode: 'warm'
  });
  const matWood = makeMat('mat_rocker_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.68, metalness: 0.03,
    microTexture: true, microKind: 'wood', normalScale: 0.48,
    aoMode: 'warm'
  });
  const matCloth = makeMat('mat_folk_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.50,
    aoMode: 'warm'
  });
  const matBrass = makeMat('mat_brass_bell', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matEye = makeMat('mat_eye_bead', 'organic_skin', {
    color: pal.eye, roughness: 0.12, metalness: 0.14
  });
  const matGem = makeMat('mat_charm_gem', 'emissive_core', {
    color: gemHex, roughness: 0.14, metalness: 0.12,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.golden_harvest;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_reed_weave) matByName.mat_reed_weave.color.set(p.reed);
    if (matByName.mat_reed_binding) matByName.mat_reed_binding.color.set(p.binding);
    if (matByName.mat_rocker_wood) matByName.mat_rocker_wood.color.set(p.wood);
    if (matByName.mat_folk_cloth) matByName.mat_folk_cloth.color.set(p.cloth);
    if (matByName.mat_brass_bell) matByName.mat_brass_bell.color.set(p.brass);
    if (matByName.mat_eye_bead) matByName.mat_eye_bead.color.set(p.eye);
    if (matByName.mat_charm_gem) {
      matByName.mat_charm_gem.color.set(gHex);
      setDayEmissive(matByName.mat_charm_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_charm_gem, gHex, 1.35);
    }
  });

  // 1. Stationary Wooden Cradle Plinth (flat on y = 0)
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.012 * S, 2, 2.35, 0.96));
  const plinthMesh = markNamedPart(makeMesh('toy_cradle_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const cleatPts = [
    [-0.036 * S, 0], [0.036 * S, 0], [0.024 * S, 0.020 * S], [-0.024 * S, 0.020 * S]
  ];
  const cleatGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cleatPts, L.plinthW * 0.86, 0.004 * S, {
    axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1
  }));
  for (const [idx, sz] of [[1, -1], [2, 1]]) {
    const cleat = makeMesh(`plinth_stop_cleat_${idx}`, cleatGeo, matWood);
    cleat.position.set(0, L.plinthH - 0.004 * S, sz * (L.plinthD * 0.36));
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const stud = makeMesh(`plinth_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matBrass);
      stud.position.set(sx * (L.plinthW * 0.42), L.plinthH + 0.002 * S, sz * (L.plinthD * 0.43));
      animGroup.add(stud);
    }
  }
  studGeo.dispose();

  const matMedallionDecal = makeCanvasDecal('mat_plinth_rosette_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#4B2F18';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E2B44F';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.ellipse(cx + Math.cos(a) * w * 0.19, cy + Math.sin(a) * h * 0.19, w * 0.11, h * 0.045, a, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.09, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.36, metalness: 0.18 });

  mountSurfaceDecal('plinth_top_rosette', plinthMesh, matMedallionDecal, [0.11 * S, 0.11 * S], {
    face: '+y',
    shape: 'circle',
    offsetUV: [0, -L.plinthD * 0.24],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Zeroed Rocker Pivot + Preview Tilt Offset (rolls tangent to plinth top)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.rockerPivotY, 0], {
    role: 'rocker_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-16, 16] },
    defaultOpenRatio: rockAngle
  }));
  const rockerOffset = makeOffsetGroup(leverPivot, 'rocker_tilt_offset', { rot: [rockAngle * 0.22, 0, 0] });

  // Curved Crescent Rocker Rails (axis: 'x' maps 2D (u, v) -> 3D (-w, v, u))
  const arcPts = [];
  const arcSteps = 12;
  const maxTheta = 0.62;
  for (let i = 0; i <= arcSteps; i++) {
    const t = -maxTheta + (2 * maxTheta * i) / arcSteps;
    arcPts.push([Math.sin(t) * L.rRockerArc, -Math.cos(t) * L.rRockerArc]);
  }
  for (let i = arcSteps; i >= 0; i--) {
    const t = -maxTheta + (2 * maxTheta * i) / arcSteps;
    const rInner = L.rRockerArc - L.railH;
    arcPts.push([Math.sin(t) * rInner, -Math.cos(t) * rInner]);
  }
  const railGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arcPts, L.railThick, 0.005 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const pinCapGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const rail = markNamedPart(makeMesh(`rocker_rail_${tag}`, railGeo, matWood));
    rail.position.set(sx * L.railHalfX, 0, 0);
    rockerOffset.add(rail);

    for (const [pIdx, pTheta] of [[1, -0.44], [2, 0], [3, 0.44]]) {
      const rMid = L.rRockerArc - L.railH * 0.5;
      const cap = makeMesh(`rocker_pin_${tag}_${pIdx}`, pinCapGeo, matBrass);
      cap.position.set(sx * (L.railHalfX + L.railThick * 0.5 + 0.003 * S), -Math.cos(pTheta) * rMid, Math.sin(pTheta) * rMid);
      rockerOffset.add(cap);
    }
  }
  railGeo.dispose();
  pinCapGeo.dispose();

  for (const [sIdx, sTheta] of [[1, -0.44], [2, 0], [3, 0.44]]) {
    const rMid = L.rRockerArc - L.railH * 0.5;
    const sy = -Math.cos(sTheta) * rMid;
    const sz = Math.sin(sTheta) * rMid;
    makeStrutBetween(
      `rocker_stretcher_${sIdx}`,
      [-L.railHalfX, sy, sz],
      [L.railHalfX, sy, sz],
      0.014 * S,
      matWood,
      { embed: 0.014 * S, radialSeg: 10, parent: rockerOffset }
    );
  }

  // 3. Woven Reed Horse Torso (Primary Massing)
  const torsoPath = [
    [0, L.bodyYLocal + 0.008 * S, -L.bodyHalfL],
    [0, L.bodyYLocal - 0.004 * S, -L.bodyHalfL * 0.35],
    [0, L.bodyYLocal - 0.006 * S, L.bodyHalfL * 0.35],
    [0, L.bodyYLocal + 0.012 * S, L.bodyHalfL]
  ];
  const torsoStations = [
    { t: 0.0, profile: 'circle', scaleX: L.bodyRx * 0.55, scaleY: L.bodyRy * 0.55 },
    { t: 0.22, profile: 'circle', scaleX: L.bodyRx * 1.04, scaleY: L.bodyRy * 1.02 },
    { t: 0.52, profile: 'circle', scaleX: L.bodyRx * 0.92, scaleY: L.bodyRy * 0.94 },
    { t: 0.80, profile: 'circle', scaleX: L.bodyRx * 1.08, scaleY: L.bodyRy * 1.05 },
    { t: 1.0, profile: 'circle', scaleX: L.bodyRx * 0.58, scaleY: L.bodyRy * 0.58 }
  ];
  const torsoGeo = makeLoftSurface(torsoPath, torsoStations, {
    tubularSeg: 18, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
  });
  const torsoMesh = markNamedPart(makeMesh('reed_horse_torso', torsoGeo, matReed));
  rockerOffset.add(torsoMesh);
  torsoGeo.dispose();

  // Braided Reed Lashing Rings around Torso
  for (const [bIdx, bz, rxScale, ryScale] of [
    [1, -L.bodyHalfL * 0.56, 1.02, 1.01],
    [2, 0, 0.96, 0.97],
    [3, L.bodyHalfL * 0.56, 1.05, 1.03]
  ]) {
    const ringPts = [];
    const segs = 14;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      ringPts.push([
        Math.cos(a) * L.bodyRx * rxScale * 1.04,
        L.bodyYLocal + Math.sin(a) * L.bodyRy * ryScale * 1.04,
        bz
      ]);
    }
    const ringGeo = makeTaperedTube(ringPts, 0.011 * S, 16, 8, { closed: true, profile: 'strap' });
    const ringMesh = makeMesh(`reed_body_lashing_${bIdx}`, ringGeo, matBinding);
    rockerOffset.add(ringMesh);
    ringGeo.dispose();
  }

  // 4. Four Woven Reed Legs Embedded into Torso & Rocker Rails
  const legSpecs = [
    { tag: 'fl', sx: 1, zTop: L.bodyHalfL * 0.56, zBot: L.bodyHalfL * 0.82 },
    { tag: 'fr', sx: -1, zTop: L.bodyHalfL * 0.56, zBot: L.bodyHalfL * 0.82 },
    { tag: 'bl', sx: 1, zTop: -L.bodyHalfL * 0.56, zBot: -L.bodyHalfL * 0.82 },
    { tag: 'br', sx: -1, zTop: -L.bodyHalfL * 0.56, zBot: -L.bodyHalfL * 0.82 }
  ];
  const ankleGeo = new THREE.TorusGeometry(L.rLegBot * 1.08, 0.008 * S, 8, 12);
  for (const leg of legSpecs) {
    const thetaBot = Math.asin(clamp(leg.zBot / L.rRockerArc, -0.58, 0.58, 0));
    const railTopY = -Math.cos(thetaBot) * (L.rRockerArc - L.railH) - 0.014 * S;
    const xTop = leg.sx * (L.bodyRx * 0.62);
    const xBot = leg.sx * L.railHalfX;
    const yTop = L.bodyYLocal - L.bodyRy * 0.35;
    const yMid = (yTop + railTopY) * 0.5;
    const zMid = (leg.zTop + leg.zBot) * 0.5 + (leg.zBot > 0 ? 0.012 * S : -0.012 * S);

    const legGeo = makeTaperedTube(
      [[xTop, yTop + 0.025 * S, leg.zTop], [xBot * 0.88, yMid, zMid], [xBot, railTopY, leg.zBot]],
      [L.rLegTop, (L.rLegTop + L.rLegBot) * 0.48, L.rLegBot],
      10, 10, { capEnds: true }
    );
    const legMesh = markNamedPart(makeMesh(`reed_leg_${leg.tag}`, legGeo, matReed));
    rockerOffset.add(legMesh);
    legGeo.dispose();

    const ankle = makeMesh(`reed_ankle_wrap_${leg.tag}`, ankleGeo, matBinding);
    ankle.position.set(xBot, railTopY + 0.034 * S, leg.zBot);
    ankle.rotation.x = Math.PI * 0.5;
    rockerOffset.add(ankle);
  }
  ankleGeo.dispose();

  // 5. Arched Woven Reed Neck & Sculpted Horse Head
  const neckBaseZ = L.bodyHalfL * 0.68;
  const neckBaseY = L.bodyYLocal + L.bodyRy * 0.25;
  const headBaseZ = neckBaseZ + 0.095 * S;
  const headBaseY = neckBaseY + 0.165 * S;

  const neckGeo = makeTaperedTube(
    [
      [0, neckBaseY - 0.032 * S, neckBaseZ - 0.024 * S],
      [0, neckBaseY + 0.055 * S, neckBaseZ + 0.032 * S],
      [0, headBaseY - 0.012 * S, headBaseZ - 0.008 * S],
      [0, headBaseY + 0.022 * S, headBaseZ + 0.008 * S]
    ],
    [L.rNeckBase * 1.12, L.rNeckBase * 0.94, L.rNeckTop, L.rNeckTop * 0.86],
    14, 12, { capEnds: true }
  );
  const neckMesh = markNamedPart(makeMesh('reed_horse_neck', neckGeo, matReed));
  rockerOffset.add(neckMesh);
  neckGeo.dispose();

  const collarGeo = new THREE.TorusGeometry(L.rNeckBase * 1.02, 0.012 * S, 8, 16);
  const collarMesh = markNamedPart(makeMesh('reed_neck_collar', collarGeo, matBinding));
  collarMesh.position.set(0, neckBaseY + 0.022 * S, neckBaseZ + 0.016 * S);
  collarMesh.rotation.x = Math.PI * 0.34;
  rockerOffset.add(collarMesh);
  collarGeo.dispose();

  const headPath = [
    [0, headBaseY + 0.024 * S, headBaseZ - 0.038 * S],
    [0, headBaseY + 0.016 * S, headBaseZ + 0.026 * S],
    [0, headBaseY - 0.016 * S, headBaseZ + 0.110 * S],
    [0, headBaseY - 0.038 * S, headBaseZ + 0.165 * S]
  ];
  const headStations = [
    { t: 0.0, profile: 'circle', scaleX: 0.044 * S, scaleY: 0.046 * S },
    { t: 0.32, profile: 'circle', scaleX: 0.056 * S, scaleY: 0.058 * S },
    { t: 0.72, profile: 'circle', scaleX: 0.040 * S, scaleY: 0.042 * S },
    { t: 1.0, profile: 'circle', scaleX: 0.028 * S, scaleY: 0.030 * S }
  ];
  const headGeo = makeLoftSurface(headPath, headStations, {
    tubularSeg: 14, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
  });
  const headMesh = markNamedPart(makeMesh('reed_horse_head', headGeo, matReed));
  rockerOffset.add(headMesh);
  headGeo.dispose();

  // Pointed Woven Reed Ears (micro-asymmetric tilt)
  const earPts = [
    [-0.016 * S, 0], [0.016 * S, 0], [0.010 * S, 0.056 * S], [0, 0.072 * S], [-0.010 * S, 0.056 * S]
  ];
  const earGeo = makeBeveledExtrude(earPts, 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 });
  const eyeGeo = new THREE.SphereGeometry(L.rEye, 10, 8);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const ear = markNamedPart(makeMesh(`reed_ear_${tag}`, earGeo, matReed));
    ear.position.set(sx * 0.030 * S, headBaseY + 0.052 * S, headBaseZ - 0.002 * S);
    ear.rotation.set(-0.18 + (rand() - 0.5) * 0.08, sx * 0.24, -sx * (0.28 + (rand() - 0.5) * 0.06));
    rockerOffset.add(ear);

    const eye = makeMesh(`toy_eye_bead_${tag}`, eyeGeo, matEye);
    eye.position.set(sx * 0.048 * S, headBaseY + 0.016 * S, headBaseZ + 0.042 * S);
    rockerOffset.add(eye);
  }
  earGeo.dispose();
  eyeGeo.dispose();

  const bridleGeo = new THREE.TorusGeometry(0.036 * S, 0.007 * S, 8, 14);
  const bridle = makeMesh('reed_nose_bridle', bridleGeo, matCloth);
  bridle.position.set(0, headBaseY - 0.022 * S, headBaseZ + 0.125 * S);
  bridle.rotation.x = 0.28;
  rockerOffset.add(bridle);
  bridleGeo.dispose();

  // 6. Braided Reed Mane Tufts & Sweeping Fan Tail (Back-3/4 & Top-Down Polish)
  for (let i = 0; i < 5; i++) {
    const u = i / 4;
    const mz = neckBaseZ - 0.010 * S + u * (headBaseZ - neckBaseZ + 0.004 * S);
    const my = neckBaseY + 0.032 * S + u * (headBaseY - neckBaseY + 0.016 * S);
    const swayX = (rand() - 0.5) * 0.014 * S;
    const tuftGeo = makeTaperedTube(
      [
        [0, my - 0.006 * S, mz + 0.008 * S],
        [swayX, my + 0.014 * S, mz - 0.034 * S],
        [swayX * 1.4, my - 0.008 * S, mz - 0.066 * S]
      ],
      [0.015 * S, 0.012 * S, 0.004 * S],
      8, 6, { capEnds: true }
    );
    const tuft = makeMesh(`reed_mane_tuft_${i + 1}`, tuftGeo, matBinding);
    rockerOffset.add(tuft);
    tuftGeo.dispose();
  }

  const tailRootZ = -L.bodyHalfL + 0.022 * S;
  const tailRootY = L.bodyYLocal + L.bodyRy * 0.22;
  const tailGeo = makeTaperedTube(
    [
      [0, tailRootY, tailRootZ + 0.018 * S],
      [0.006 * S, tailRootY - 0.012 * S, tailRootZ - 0.068 * S],
      [0.014 * S, tailRootY - 0.072 * S, tailRootZ - 0.132 * S],
      [0.018 * S, tailRootY - 0.145 * S, tailRootZ - 0.168 * S]
    ],
    [0.022 * S, 0.034 * S, 0.044 * S, 0.018 * S],
    12, 10, { capEnds: true }
  );
  const tailMesh = markNamedPart(makeMesh('reed_sheaf_tail', tailGeo, matReed));
  rockerOffset.add(tailMesh);
  tailGeo.dispose();

  const tailTieGeo = new THREE.TorusGeometry(0.028 * S, 0.008 * S, 8, 14);
  const tailTie = makeMesh('reed_tail_ribbon', tailTieGeo, matCloth);
  tailTie.position.set(0.002 * S, tailRootY - 0.004 * S, tailRootZ - 0.026 * S);
  tailTie.rotation.x = 0.22;
  rockerOffset.add(tailTie);
  tailTieGeo.dispose();

  // 7. Structure Knob: Folk Saddle Blanket, Asymmetric Scarf, Brass Bell & Glowing Charm
  if (L.hasSaddleAndBell) {
    const saddleGeo = makeCurvedPatch(L.bodyRx * 2.38, L.bodyHalfL * 0.92, 0.012 * S, 5.2 / S, 0.35 / S, {
      segX: 12, segY: 8, oval: 0.18
    });
    const saddleMesh = markNamedPart(makeMesh('folk_saddle_blanket', saddleGeo, matCloth));
    saddleMesh.rotation.x = -Math.PI * 0.5;
    saddleMesh.position.set(0, L.bodyYLocal + L.bodyRy * 1.08, 0);
    rockerOffset.add(saddleMesh);
    saddleGeo.dispose();

    const matSaddleDecal = makeCanvasDecal('mat_saddle_star_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#8F1E2E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#F2C96B';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.beginPath();
      const cx = w * 0.5;
      const cy = h * 0.5;
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const rad = i % 2 === 0 ? w * 0.28 : w * 0.12;
        const px = cx + Math.cos(a) * rad;
        const py = cy + Math.sin(a) * rad;
        if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
      }
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = '#F2C96B';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('FOLK', cx, h - 18, w - 36);
    }, { width: 128, height: 128, roughness: 0.72, metalness: 0.05 });

    mountSurfaceDecal('saddle_top_emblem', saddleMesh, matSaddleDecal, [0.10 * S, 0.10 * S], {
      face: '+y',
      surfaceOffset: 0.005 * S,
      parent: rockerOffset
    });

    const girthPts = [];
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      girthPts.push([
        Math.cos(a) * (L.bodyRx * 1.06),
        L.bodyYLocal + Math.sin(a) * (L.bodyRy * 1.08),
        0
      ]);
    }
    const girthGeo = makeTaperedTube(girthPts, 0.009 * S, 16, 8, { closed: true, profile: 'strap' });
    const girthMesh = makeMesh('saddle_girth_strap', girthGeo, matBinding);
    rockerOffset.add(girthMesh);
    girthGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.028 * S, 0.032 * S, 0.004 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const buckle = makeMesh(`saddle_buckle_${sx > 0 ? 'l' : 'r'}`, buckleGeo, matBrass);
      buckle.position.set(sx * (L.bodyRx * 1.08), L.bodyYLocal - 0.015 * S, 0);
      rockerOffset.add(buckle);
    }
    buckleGeo.dispose();

    // Asymmetric Trailing Festival Scarf Ribbon (+X left side)
    const scarfGeo = makeTaperedTube(
      [
        [0.034 * S, neckBaseY + 0.018 * S, neckBaseZ + 0.016 * S],
        [0.072 * S, neckBaseY - 0.008 * S, neckBaseZ - 0.018 * S],
        [0.092 * S, neckBaseY - 0.058 * S, neckBaseZ - 0.052 * S]
      ],
      [0.016 * S, 0.018 * S, 0.008 * S],
      10, 6, { profile: 'ribbon', aspect: 0.35, capEnds: true }
    );
    const scarfMesh = markNamedPart(makeMesh('folk_neck_scarf_l', scarfGeo, matCloth));
    rockerOffset.add(scarfMesh);
    scarfGeo.dispose();

    // Watertight Brass Jingle Bell & Glowing Festival Charm Bead
    const bellProfile = [
      [0, 0],
      [L.rBell * 0.45, 0.002 * S],
      [L.rBell * 0.96, L.rBell * 0.55],
      [L.rBell * 1.0, L.rBell * 1.05],
      [L.rBell * 0.62, L.rBell * 1.65],
      [L.rBell * 0.24, L.rBell * 1.92],
      [0, L.rBell * 1.96]
    ];
    const bellGeo = makeLatheProfile(bellProfile, 14);
    const bellMesh = markNamedPart(makeMesh('collar_brass_bell', bellGeo, matBrass));
    bellMesh.position.set(0, neckBaseY - 0.044 * S, neckBaseZ + 0.068 * S);
    rockerOffset.add(bellMesh);
    bellGeo.dispose();

    const charmGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    const charmMesh = markNamedPart(makeMesh('collar_charm_gem', charmGeo, matGem, false));
    charmMesh.position.set(0, neckBaseY - 0.044 * S, neckBaseZ + 0.068 * S + L.rBell * 0.88);
    rockerOffset.add(charmMesh);
    charmGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('seat_point', rockerOffset, [0, L.bodyYLocal + L.bodyRy * 1.18, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', rockerOffset, [0, L.bodyYLocal + L.bodyRy * 1.20, -L.bodyHalfL * 0.25], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.plinthH + 0.004 * S, L.plinthD * 0.28], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_toy_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(rockerOffset, {
    name: 'col_reed_horse_body',
    type: 'box',
    parentNode: leverPivot,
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