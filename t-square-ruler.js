// Asset: t_square_ruler | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Drafting T-Square Ruler with rabbeted hardwood/anodized head, brass protractor joint,
// beveled clear acrylic inking edges, optional sliding vernier cursor, and studio display cradle.

export const meta = {
  id: 't_square_ruler',
  name: 'Drafting T-Square Ruler',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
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
  affordances: ['web3d_showcase', 'drafting_tool', 'customizable_colorway'],
  sceneTags: ['drafting', 'ruler', 't_square', 'architecture', 'science', 'education', 'studio', 'tool'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above top-center of T-square showcase for floating telemetry or title badges'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'architect_walnut',
      options: ['architect_walnut', 'anodized_slate', 'studio_ivory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bladeLength: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.78,
      max: 1.32,
      step: 0.06
    },
    hasDisplayStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSlidingCursor: {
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Architect Walnut T-Square',
      values: { colorway: 'architect_walnut', accentColor: '', bladeLength: 1.05, hasDisplayStand: true, hasSlidingCursor: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field T-Square',
      values: { colorway: 'anodized_slate', accentColor: '', bladeLength: 0.78, hasDisplayStand: false, hasSlidingCursor: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Master Drafting T-Square',
      values: { colorway: 'architect_walnut', accentColor: '', bladeLength: 1.32, hasDisplayStand: true, hasSlidingCursor: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Backlit Studio T-Square',
      values: { colorway: 'anodized_slate', accentColor: '#00E5FF', bladeLength: 1.08, hasDisplayStand: true, hasSlidingCursor: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Ivory Straightedge',
      values: { colorway: 'studio_ivory', accentColor: '#FF9E2C', bladeLength: 0.96, hasDisplayStand: true, hasSlidingCursor: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'architect_drafting_compass',
    'acrylic_set_square_triangle',
    'brass_protractor_dial',
    'mechanical_drafting_pencil'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['architect_walnut', 'anodized_slate', 'studio_ivory'], 'architect_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bladeLength = clamp(options.bladeLength, 0.78, 1.32, 1.05);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const hasSlidingCursor = options.hasSlidingCursor !== undefined ? Boolean(options.hasSlidingCursor) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, bladeLength, hasDisplayStand, hasSlidingCursor, nightMode, scale: S
  });

  const PALETTES = {
    architect_walnut: {
      head: '#8C5A34',
      blade: '#DCE4EC',
      metal: '#D4A24C',
      darkTrim: '#2A303A',
      acrylic: '#8FD3F4',
      glow: '#FF9E2C'
    },
    anodized_slate: {
      head: '#3A414A',
      blade: '#B8C4D0',
      metal: '#96A3B2',
      darkTrim: '#1F242C',
      acrylic: '#A6E3FF',
      glow: '#00E5FF'
    },
    studio_ivory: {
      head: '#EADDC8',
      blade: '#F8F2E6',
      metal: '#C9953E',
      darkTrim: '#4A3A2E',
      acrylic: '#B0E4FA',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.architect_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const bladeL = bladeLength * S;
  const bladeH = 0.118 * S;
  const bladeD = 0.028 * S;
  const headW = 0.128 * S;
  const headH = 0.56 * S;
  const headD = 0.056 * S;
  const rabbetD = 0.032 * S;
  const headX = -bladeL * 0.44;
  const jointX = headX + headW * 0.34;
  const plinthW = Math.max(0.76 * S, bladeL * 0.78);
  const plinthH = 0.115 * S;
  const plinthD = 0.36 * S;
  const footH = 0.024 * S;
  const tiltRad = hasDisplayStand ? 0.34 : 0.24;
  const rulerCenterY = hasDisplayStand ? (footH + plinthH + headH * 0.52) : (headH * 0.5 * Math.cos(tiltRad) + 0.025 * S);
  const rulerCenterZ = hasDisplayStand ? 0.035 * S : 0.04 * S;
  const rDial = 0.052 * S;
  const rKnob = 0.032 * S;
  const rRivet = 0.011 * S;
  const rHang = 0.026 * S;

  const L = strictLayout({
    S, bladeL, bladeH, bladeD, headW, headH, headD, rabbetD,
    headX, jointX, plinthW, plinthH, plinthD, footH,
    tiltRad, rulerCenterY, rulerCenterZ, rDial, rKnob, rRivet, rHang,
    hasDisplayStand, hasSlidingCursor
  });

  const matHead = makeMat('mat_tsq_head', 'wood_natural', {
    color: pal.head, roughness: 0.74, metalness: 0.03
  });
  const matBlade = makeMat('mat_tsq_blade', 'primary_surface', {
    color: pal.blade, roughness: 0.28, metalness: 0.44, hdrMetalness: 0.84, hdrClearcoat: 0.35
  });
  const matMetal = makeMat('mat_tsq_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkTrim = makeMat('mat_tsq_dark_trim', 'secondary_trim', {
    color: pal.darkTrim, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
  });
  const matAcrylic = makeMat('mat_tsq_acrylic', 'glass_clear', {
    color: pal.acrylic, roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_tsq_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  const matPlaque = makeCanvasDecal('mat_tsq_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141922';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('T-SQUARE PRO · 90°', w * 0.5, h * 0.42, w - 56);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('METRIC / IMPERIAL DRAFTING', w * 0.5, h * 0.74, w - 56);
  }, {
    width: 512, height: 160, roughness: 0.30, metalness: 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matScaleDecal = makeCanvasDecal('mat_tsq_scale_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(20, 26, 36, 0.90)';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);

    ctx2d.strokeStyle = '#F4F7FA';
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'top';
    const majorCount = 6;
    const padX = 28;
    const spanX = w - padX * 2;
    for (let i = 0; i <= majorCount * 5; i++) {
      const tx = padX + (spanX * i) / (majorCount * 5);
      const isMajor = i % 5 === 0;
      const tickH = isMajor ? 28 : 14;
      ctx2d.lineWidth = isMajor ? 3 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(tx, 6);
      ctx2d.lineTo(tx, 6 + tickH);
      ctx2d.stroke();
      if (isMajor) {
        ctx2d.fillText(String((i / 5) * 10), tx, 38, 42);
      }
    }

    ctx2d.strokeStyle = '#D4A24C';
    for (let j = 0; j <= 24; j++) {
      const bx = padX + (spanX * j) / 24;
      const isInch = j % 4 === 0;
      const bTick = isInch ? 22 : 11;
      ctx2d.lineWidth = isInch ? 3 : 1.5;
      ctx2d.beginPath();
      ctx2d.moveTo(bx, h - 6);
      ctx2d.lineTo(bx, h - 6 - bTick);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRECISION DRAFTING · 1:1', w * 0.5, h * 0.62, w - 80);
  }, { width: 512, height: 128, roughness: 0.34, metalness: 0.16 });

  const matDialDecal = makeCanvasDecal('mat_tsq_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#1B222E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#F2F6FA';
    for (let a = 0; a < 24; a++) {
      const ang = (a / 24) * Math.PI * 2;
      const isCard = a % 6 === 0;
      const r0 = isCard ? rad * 0.62 : rad * 0.74;
      const r1 = rad * 0.88;
      ctx2d.lineWidth = isCard ? 5 : 2.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
      ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('90°', cx, cy + rad * 0.34, rad * 0.9);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.22 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.architect_walnut;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tsq_head) matByName.mat_tsq_head.color.set(p.head);
    if (matByName.mat_tsq_blade) matByName.mat_tsq_blade.color.set(p.blade);
    if (matByName.mat_tsq_metal) matByName.mat_tsq_metal.color.set(p.metal);
    if (matByName.mat_tsq_dark_trim) matByName.mat_tsq_dark_trim.color.set(p.darkTrim);
    if (matByName.mat_tsq_acrylic) matByName.mat_tsq_acrylic.color.set(p.acrylic);
    if (matByName.mat_tsq_glow) {
      matByName.mat_tsq_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tsq_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_tsq_glow, gHex, 1.40);
    }
    if (matByName.mat_tsq_plaque_decal) {
      setDayEmissive(matByName.mat_tsq_plaque_decal, gHex, 0.22);
      setNightEmissive(matByName.mat_tsq_plaque_decal, gHex, 1.15);
    }
  });

  // ---- Primary Tilted T-Square Mount ----
  const rulerOffset = makeOffsetGroup(animGroup, 'tsquare_pose_offset', {
    rot: [-L.tiltRad, 0, 0],
    pos: [0, L.rulerCenterY, L.rulerCenterZ]
  });

  // ---- T-Head (Crossbar / Stock) ----
  const headGeo = makeRoundedBox(L.headW, L.headH, L.headD, 0.016 * S, 3, roleProfile.smoothness);
  const headMesh = markNamedPart(makeMesh('tsquare_head_body', headGeo, matHead));
  headMesh.position.set(L.headX, 0, 0);
  rulerOffset.add(headMesh);
  headGeo.dispose();

  const rabbetGeo = makeRoundedBox(L.headW * 0.54, L.headH * 0.94, L.rabbetD, 0.008 * S, 2, 2.4);
  const rabbetMesh = markNamedPart(makeMesh('tsquare_head_rabbet_lip', rabbetGeo, matDarkTrim));
  rabbetMesh.position.set(L.headX - L.headW * 0.16, 0, -(L.headD * 0.5 + L.rabbetD * 0.34));
  rulerOffset.add(rabbetMesh);
  rabbetGeo.dispose();

  const rearGripGeo = makeRecessedPanel(L.headW * 0.44, L.headH * 0.56, 0.022 * S, 0.012 * S, 0.012 * S, 0.004 * S, { face: '-z' });
  const rearGrip = makeMesh('tsquare_head_rear_grip', rearGripGeo, matDarkTrim);
  rearGrip.position.set(L.headX + L.headW * 0.20, 0, -(L.headD * 0.5 - 0.004 * S));
  rulerOffset.add(rearGrip);
  rearGripGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW + 0.012 * S, 0.036 * S, L.headD + 0.012 * S, 0.010 * S, 2, 2.5));
  const inlayGeo = makeRoundedBox(L.headW * 0.58, L.headH * 0.24, 0.014 * S, 0.005 * S, 2, 2.4);
  for (const [sy, tag] of [[1, 'top'], [-1, 'bot']]) {
    const cap = makeMesh(`tsquare_head_cap_${tag}`, capGeo, matMetal);
    cap.position.set(L.headX, sy * (L.headH * 0.5 - 0.008 * S), 0);
    rulerOffset.add(cap);

    const inlay = makeMesh(`tsquare_head_inlay_${tag}`, inlayGeo, matDarkTrim);
    inlay.position.set(L.headX - L.headW * 0.06, sy * (L.headH * 0.31), L.headD * 0.5 + 0.002 * S);
    rulerOffset.add(inlay);
  }
  capGeo.dispose();
  inlayGeo.dispose();

  // ---- Articulated Blade & Protractor Joint ----
  const bladePivot = markNamedPart(mountPivotAtLocal('blade_pivot', rulerOffset, [L.jointX, 0, 0], {
    role: 'head_angle_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-30, 30] }
  }));

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.062 * S, 0.072 * S],
      [0.088 * S, 0.056 * S],
      [0.088 * S, -0.056 * S],
      [-0.062 * S, -0.072 * S]
    ],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  const gussetFront = markNamedPart(makeMesh('tsquare_joint_gusset_front', gussetGeo, matMetal));
  gussetFront.position.set(0, 0, L.headD * 0.5 + 0.005 * S);
  bladePivot.add(gussetFront);
  gussetGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.132 * S, 0.016 * S, 0.006 * S, 2, 2.5));
  const rearPlate = makeMesh('tsquare_joint_rear_plate', rearPlateGeo, matMetal);
  rearPlate.position.set(0.012 * S, 0, -(L.headD * 0.5 + 0.004 * S));
  bladePivot.add(rearPlate);
  rearPlateGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const rivetCoords = [
    [-0.036, 0.046], [-0.036, -0.046],
    [0.064, 0.036], [0.064, -0.036],
    [-0.036, 0.0]
  ];
  for (const [idx, [rx, ry]] of rivetCoords.entries()) {
    const rv = makeMesh(`tsquare_joint_rivet_${idx + 1}`, rivetGeo, matMetal);
    rv.position.set(rx * S, ry * S, L.headD * 0.5 + 0.016 * S);
    bladePivot.add(rv);
  }
  rivetGeo.dispose();

  const dialCapGeo = new THREE.CylinderGeometry(L.rDial, L.rDial * 1.05, 0.018 * S, 20);
  dialCapGeo.rotateX(Math.PI * 0.5);
  const dialCap = markNamedPart(makeMesh('tsquare_protractor_dial', dialCapGeo, matMetal));
  dialCap.position.set(0.014 * S, 0, L.headD * 0.5 + 0.020 * S);
  bladePivot.add(dialCap);
  dialCapGeo.dispose();

  mountSurfaceDecal('tsquare_protractor_dial_face', dialCap, matDialDecal, [L.rDial * 1.72, L.rDial * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: bladePivot
  });

  const knobPivot = markNamedPart(mountPivotAtLocal('lock_knob_pivot', bladePivot, [0.014 * S, 0, L.headD * 0.5 + 0.032 * S], {
    role: 'locking_thumbscrew',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    idleMotion: { spinRpm: 8, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));

  const knobProfile = [
    [0, 0],
    [L.rKnob * 0.62, 0],
    [L.rKnob * 0.68, 0.012 * S],
    [L.rKnob, 0.016 * S],
    [L.rKnob, 0.034 * S],
    [L.rKnob * 0.82, 0.042 * S],
    [0, 0.042 * S]
  ];
  const knobGeo = makeLatheProfile(knobProfile, 16);
  knobGeo.rotateX(Math.PI * 0.5);
  const knobMesh = markNamedPart(makeMesh('tsquare_lock_knob', knobGeo, matMetal));
  knobPivot.add(knobMesh);
  knobGeo.dispose();

  const fluteGeo = makeRoundedBox(0.008 * S, 0.012 * S, 0.020 * S, 0.003 * S, 1, 2.4);
  for (let fi = 0; fi < 6; fi++) {
    const ang = (fi / 6) * Math.PI * 2;
    const flute = makeMesh(`tsquare_knob_flute_${fi + 1}`, fluteGeo, matDarkTrim);
    flute.position.set(Math.cos(ang) * L.rKnob * 0.96, Math.sin(ang) * L.rKnob * 0.96, 0.025 * S);
    flute.rotation.z = ang;
    knobPivot.add(flute);
  }
  fluteGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', knobPivot, [0, 0, 0.046 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
  const coreGem = makeMesh('tsquare_calibration_led', coreGeo, matGlow, false);
  corePivot.add(coreGem);
  coreGeo.dispose();

  // ---- Precision Blade & Clear Acrylic Inking Edges ----
  const bladeCoreGeo = makeRoundedBox(L.bladeL, L.bladeH, L.bladeD, 0.008 * S, 2, roleProfile.smoothness);
  const bladeCore = markNamedPart(makeMesh('tsquare_blade_core', bladeCoreGeo, matBlade));
  bladeCore.position.set(L.bladeL * 0.5 - 0.02 * S, 0, 0);
  bladePivot.add(bladeCore);
  bladeCoreGeo.dispose();

  const acrylicEdgeGeo = makeRoundedBox(L.bladeL * 0.96, 0.022 * S, L.bladeD * 0.62, 0.005 * S, 2, 2.4);
  for (const [sy, tag] of [[1, 'top'], [-1, 'bot']]) {
    const edge = makeMesh(`tsquare_blade_acrylic_${tag}`, acrylicEdgeGeo, matAcrylic, false);
    edge.position.set(L.bladeL * 0.5 - 0.01 * S, sy * (L.bladeH * 0.5 + 0.006 * S), 0.003 * S);
    bladePivot.add(edge);
  }
  acrylicEdgeGeo.dispose();

  const ledStripGeo = makeRoundedBox(L.bladeL * 0.84, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  const ledStrip = makeMesh('tsquare_blade_led_strip', ledStripGeo, matGlow, false);
  ledStrip.position.set(L.bladeL * 0.50, L.bladeH * 0.5 - 0.005 * S, L.bladeD * 0.5 + 0.002 * S);
  bladePivot.add(ledStrip);
  ledStripGeo.dispose();

  mountSurfaceDecal('tsquare_blade_scale_face', bladeCore, matScaleDecal, [L.bladeL * 0.58, L.bladeH * 0.72], {
    face: '+z',
    offsetUV: [-0.04 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: bladePivot
  });

  const rearSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeL * 0.88, 0.032 * S, 0.016 * S, 0.005 * S, 2, 2.4));
  const rearSpine = makeMesh('tsquare_blade_rear_spine', rearSpineGeo, matMetal);
  rearSpine.position.set(L.bladeL * 0.50, 0, -(L.bladeD * 0.5 + 0.005 * S));
  bladePivot.add(rearSpine);
  rearSpineGeo.dispose();

  const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.bladeH + 0.016 * S, L.bladeD + 0.010 * S, 0.009 * S, 2, 2.5));
  const tipCap = markNamedPart(makeMesh('tsquare_blade_tip_cap', tipCapGeo, matMetal));
  tipCap.position.set(L.bladeL - 0.016 * S, 0, 0);
  bladePivot.add(tipCap);
  tipCapGeo.dispose();

  const hangRingGeo = new THREE.TorusGeometry(L.rHang, 0.007 * S, 8, 16);
  const hangRing = makeMesh('tsquare_blade_hang_ring', hangRingGeo, matMetal);
  hangRing.position.set(L.bladeL + 0.018 * S, 0, 0);
  bladePivot.add(hangRing);
  hangRingGeo.dispose();

  // ---- Optional Sliding Vernier Cursor ----
  if (L.hasSlidingCursor) {
    const cursorX = L.bladeL * 0.76;
    const cursorPivot = markNamedPart(mountPivotAtLocal('cursor_pivot', bladePivot, [cursorX, 0, 0], {
      role: 'vernier_cursor_slide',
      kind: 'prismatic_slide',
      order: 'XYZ',
      axes: ['x'],
      limitsMeters: { x: [-L.bladeL * 0.34, L.bladeL * 0.14] },
      slideAxis: [1, 0, 0]
    }));
    const cursorOffset = makeOffsetGroup(cursorPivot, 'cursor_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.026 * S, L.bladeD + 0.026 * S, 0.006 * S, 2, 2.5));
    for (const [sy, tag] of [[1, 'top'], [-1, 'bot']]) {
      const rail = makeMesh(`tsquare_cursor_rail_${tag}`, railGeo, matMetal);
      rail.position.set(0, sy * (L.bladeH * 0.5 + 0.014 * S), 0);
      cursorOffset.add(rail);
    }
    railGeo.dispose();

    const cursorBackGeo = makeRoundedBox(0.108 * S, L.bladeH + 0.028 * S, 0.016 * S, 0.005 * S, 2, 2.4);
    const cursorBack = makeMesh('tsquare_cursor_back_clamp', cursorBackGeo, matDarkTrim);
    cursorBack.position.set(0, 0, -(L.bladeD * 0.5 + 0.014 * S));
    cursorOffset.add(cursorBack);
    cursorBackGeo.dispose();

    const lensGeo = makeRoundedBox(0.088 * S, L.bladeH * 0.86, 0.012 * S, 0.004 * S, 2, 2.3);
    const lensMesh = makeMesh('tsquare_cursor_lens', lensGeo, matAcrylic, false);
    lensMesh.position.set(0, 0, L.bladeD * 0.5 + 0.012 * S);
    cursorOffset.add(lensMesh);
    lensGeo.dispose();

    const hairlineGeo = makeRoundedBox(0.006 * S, L.bladeH * 0.82, 0.006 * S, 0.0015 * S, 1, 2.0);
    const hairline = makeMesh('tsquare_cursor_hairline', hairlineGeo, matGlow, false);
    hairline.position.set(0, 0, L.bladeD * 0.5 + 0.019 * S);
    cursorOffset.add(hairline);
    hairlineGeo.dispose();

    const wheelProfile = [
      [0, 0],
      [0.014 * S, 0],
      [0.024 * S, 0.008 * S],
      [0.024 * S, 0.022 * S],
      [0.014 * S, 0.028 * S],
      [0, 0.028 * S]
    ];
    const wheelGeo = makeLatheProfile(wheelProfile, 14);
    const wheelMesh = makeMesh('tsquare_cursor_thumbwheel', wheelGeo, matMetal);
    wheelMesh.position.set(0, L.bladeH * 0.5 + 0.024 * S, 0);
    cursorOffset.add(wheelMesh);
    wheelGeo.dispose();
  }

  // ---- Studio Display Plinth & Cradle OR Integrated Rear Kickstand ----
  const cosT = Math.cos(L.tiltRad);
  const sinT = Math.sin(L.tiltRad);
  const headBotWorldY = L.rulerCenterY - (L.headH * 0.5) * cosT;
  const headBotWorldZ = L.rulerCenterZ + (L.headH * 0.5) * sinT;
  const bladeBotWorldY = L.rulerCenterY - (L.bladeH * 0.5) * cosT;
  const bladeBotWorldZ = L.rulerCenterZ + (L.bladeH * 0.5) * sinT;

  if (L.hasDisplayStand) {
    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 3, 2.6);
    const plinthBase = markNamedPart(makeMesh('showcase_plinth_base', plinthGeo, matDarkTrim));
    plinthBase.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);
    plinthGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.94, 0.022 * S, L.plinthD * 0.86, 0.010 * S, 2, 2.5));
    const collarMesh = makeMesh('showcase_plinth_collar', collarGeo, matMetal);
    collarMesh.position.set(0, L.footH + L.plinthH + 0.008 * S, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const footGeo = makeRoundedBox(0.095 * S, L.footH, 0.095 * S, 0.008 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
        foot.position.set(sx * (L.plinthW * 0.41), L.footH * 0.5, sz * (L.plinthD * 0.36));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
      'showcase_plaque_bezel',
      bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.092 * S, 0.038 * S, 0.010 * S, 2, 2.5)),
      matMetal
    ));
    mountOnBounds(plaqueHousing, plinthBase, '+z', 0.010 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.27 * S, 0.068 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const deckY = L.footH + L.plinthH + 0.014 * S;
    const armLeftX = Math.max(-L.plinthW * 0.36, L.headX + L.headW * 0.15);
    const armRightX = Math.min(L.plinthW * 0.36, L.jointX + L.bladeL * 0.52);

    const headSupportY = L.rulerCenterY - (L.headH * 0.32) * cosT;
    const headSupportZ = L.rulerCenterZ + (L.headH * 0.32) * sinT - (L.headD * 0.45) * cosT;
    const bladeSupportY = bladeBotWorldY + 0.012 * S;
    const bladeSupportZ = bladeBotWorldZ - (L.bladeD * 0.35) * cosT;

    makeStrutBetween('cradle_post_l', [armLeftX, deckY, 0.02 * S], [armLeftX, headSupportY, headSupportZ], 0.020 * S, matMetal, { embed: 0.016 * S, parent: animGroup });
    makeStrutBetween('cradle_post_r', [armRightX, deckY, 0.02 * S], [armRightX, bladeSupportY, bladeSupportZ], 0.020 * S, matMetal, { embed: 0.016 * S, parent: animGroup });
    makeStrutBetween('cradle_brace_l', [armLeftX, deckY, -L.plinthD * 0.34], [armLeftX, headSupportY + 0.04 * S, headSupportZ - 0.01 * S], 0.014 * S, matDarkTrim, { embed: 0.016 * S, parent: animGroup });
    makeStrutBetween('cradle_brace_r', [armRightX, deckY, -L.plinthD * 0.34], [armRightX, bladeSupportY + 0.02 * S, bladeSupportZ - 0.01 * S], 0.014 * S, matDarkTrim, { embed: 0.016 * S, parent: animGroup });

    const hookGeo = makeRoundedBox(0.064 * S, 0.036 * S, 0.068 * S, 0.008 * S, 2, 2.4);
    const hookL = makeMesh('cradle_hook_l', hookGeo, matDarkTrim);
    hookL.position.set(armLeftX, headBotWorldY + 0.02 * S, headBotWorldZ);
    const hookR = makeMesh('cradle_hook_r', hookGeo, matDarkTrim);
    hookR.position.set(armRightX, bladeBotWorldY, bladeBotWorldZ);
    animGroup.add(hookL, hookR);
    hookGeo.dispose();
  } else {
    const kickY = L.rulerCenterY + 0.04 * S;
    const kickZ = L.rulerCenterZ - L.headD * 0.5 * cosT;
    const floorY = headBotWorldY + 0.012 * S;
    const rearFootZ = -0.17 * S;

    const kickBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.028 * S, 0.006 * S, 2, 2.4));
    const kickBlock = makeMesh('tsquare_kickstand_block', kickBlockGeo, matMetal);
    kickBlock.position.set(L.headX + 0.02 * S, kickY, kickZ - 0.010 * S);
    animGroup.add(kickBlock);
    kickBlockGeo.dispose();

    const legRightX = L.jointX + L.bladeL * 0.42;
    makeStrutBetween('tsquare_kickstand_strut_l', [L.headX + 0.02 * S, kickY, kickZ], [L.headX - 0.01 * S, floorY, rearFootZ], 0.013 * S, matMetal, { embed: 0.014 * S, parent: animGroup });
    makeStrutBetween('tsquare_kickstand_strut_r', [legRightX, L.rulerCenterY, L.rulerCenterZ - 0.014 * S], [legRightX, floorY, rearFootZ], 0.013 * S, matMetal, { embed: 0.014 * S, parent: animGroup });

    const footBarGeo = makeRoundedBox(Math.abs(legRightX - L.headX) + 0.12 * S, 0.024 * S, 0.042 * S, 0.008 * S, 2, 2.4);
    const footBar = makeMesh('tsquare_kickstand_foot_bar', footBarGeo, matDarkTrim);
    footBar.position.set((L.headX + legRightX) * 0.5, floorY, rearFootZ);
    animGroup.add(footBar);
    footBarGeo.dispose();
  }

  // ---- Sockets & Colliders ----
  addSocket('label_anchor', animGroup, [0, L.rulerCenterY + L.headH * 0.52 + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_tsquare_main',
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