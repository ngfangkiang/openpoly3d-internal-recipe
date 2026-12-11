// Asset: woven_rope_hammock | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Curved laminated timber arc stand + swinging catenary woven-rope hammock bed + bolster pillow, draped throw & optional brass camp lantern.
// Rig: static_diorama with zeroed hammock_swing_pivot (X-axis gentle sway) and bottom-only ground alignment.

export const meta = {
  id: 'woven_rope_hammock',
  name: 'Woven Rope Hammock',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'lounge_seating', 'swaying_hammock', 'camp_lantern', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'hammock', 'rope', 'woven', 'wood', 'cozy', 'lantern', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.74 },
  socketDescriptions: {
    seat_point: 'Center of the swaying woven rope bed for lounging characters or plush props',
    slot_1: 'Side drink ledge or spine rest for mugs, books, or small camp pickups',
    top_stack: 'Center timber spine plinth for small camp gear or lantern storage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'coastal_sand',
      options: ['coastal_sand', 'pine_meadow', 'sunset_terracotta']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spanLength: {
      type: 'number',
      group: 'proportion',
      default: 2.55,
      min: 2.20,
      max: 2.90,
      step: 0.10
    },
    hasCampLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swayTilt: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Coastal Sand Hammock',
      values: { colorway: 'coastal_sand', accentColor: '', spanLength: 2.55, hasCampLantern: true, swayTilt: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Meadow Sling',
      values: { colorway: 'pine_meadow', accentColor: '', spanLength: 2.20, hasCampLantern: false, swayTilt: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Sunset Lounge',
      values: { colorway: 'sunset_terracotta', accentColor: '', spanLength: 2.90, hasCampLantern: true, swayTilt: 0.4, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Campfire Night Sway',
      values: { colorway: 'pine_meadow', accentColor: '#FF9E2C', spanLength: 2.60, hasCampLantern: true, swayTilt: -0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Terracotta Swing',
      values: { colorway: 'sunset_terracotta', accentColor: '#00E5FF', spanLength: 2.75, hasCampLantern: false, swayTilt: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'campfire_stone_ring',
    'canvas_dome_tent',
    'folding_camp_chair',
    'wooden_picnic_cooler'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeLoftSurface, makeTaperedTube, makeLatheProfile,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['coastal_sand', 'pine_meadow', 'sunset_terracotta'], 'coastal_sand');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spanLength = clamp(options.spanLength, 2.20, 2.90, 2.55);
  const hasCampLantern = options.hasCampLantern !== undefined ? Boolean(options.hasCampLantern) : true;
  const swayTilt = clamp(options.swayTilt, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, spanLength, hasCampLantern, swayTilt, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    coastal_sand: {
      wood: '#9C6B3F', darkWood: '#6E4726', rope: '#EFE4CE', ropeTrim: '#D6C29F',
      pillow: '#2F6FD6', blanket: '#E07A5F', brass: '#D4A24C', iron: '#3A414A',
      rubber: '#2B3038', mug: '#F2E8D5', glow: '#FF9E2C'
    },
    pine_meadow: {
      wood: '#7E5431', darkWood: '#52341C', rope: '#E9DFC8', ropeTrim: '#C5B391',
      pillow: '#3B8C5A', blanket: '#D99B38', brass: '#D4A24C', iron: '#343C44',
      rubber: '#262B31', mug: '#C93B4B', glow: '#FFAE38'
    },
    sunset_terracotta: {
      wood: '#8A4E2D', darkWood: '#5C311B', rope: '#F3E5D0', ropeTrim: '#D8B894',
      pillow: '#C93B4B', blanket: '#2B6E7D', brass: '#E2B052', iron: '#3E3634',
      rubber: '#2B2726', mug: '#E8C56E', glow: '#FF8C3B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.coastal_sand;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const spanW = spanLength * S;
  const hornX = spanW * 0.5;
  const hookY = 1.08 * S;
  const footSpanZ = 0.96 * S;
  const footX = hornX * 0.44;
  const padH = 0.024 * S;
  const footH = 0.072 * S;
  const spineY = padH + footH * 0.55;
  const armThickZ = 0.078 * S;
  const armThickY = 0.086 * S;
  const spreaderX = hornX - 0.42 * S;
  const spreaderDrop = 0.27 * S;
  const sagDepth = 0.34 * S;
  const bedW = 0.86 * S;
  const rBar = 0.022 * S;
  const rRope = 0.011 * S;
  const rBridle = 0.0085 * S;
  const swayRad = swayTilt * 0.24;

  const L = strictLayout({
    S, spanW, hornX, hookY, footSpanZ, footX, padH, footH, spineY,
    armThickZ, armThickY, spreaderX, spreaderDrop, sagDepth, bedW,
    rBar, rRope, rBridle, swayRad
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_hammock_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
  const matDarkWood = makeMat('mat_hammock_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.75, metalness: 0.02 });
  const matRope = makeMat('mat_hammock_rope', 'primary_surface', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket', normalScale: 0.75
  });
  const matRopeTrim = makeMat('mat_hammock_rope_trim', 'secondary_trim', {
    color: pal.ropeTrim, roughness: 0.86, metalness: 0.0, microKind: 'woven_basket', normalScale: 0.65
  });
  const matPillow = makeMat('mat_hammock_pillow', 'cloth_accent', {
    color: pal.pillow, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBlanket = makeMat('mat_hammock_blanket', 'cloth_accent', {
    color: pal.blanket, roughness: 0.85, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_hammock_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_hammock_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_hammock_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matMug = makeMat('mat_hammock_mug', 'primary_surface', {
    color: pal.mug, roughness: 0.34, metalness: 0.14, hdrMetalness: 0.30
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.coastal_sand;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hammock_wood) matByName.mat_hammock_wood.color.set(p.wood);
    if (matByName.mat_hammock_dark_wood) matByName.mat_hammock_dark_wood.color.set(p.darkWood);
    if (matByName.mat_hammock_rope) matByName.mat_hammock_rope.color.set(p.rope);
    if (matByName.mat_hammock_rope_trim) matByName.mat_hammock_rope_trim.color.set(p.ropeTrim);
    if (matByName.mat_hammock_pillow) matByName.mat_hammock_pillow.color.set(p.pillow);
    if (matByName.mat_hammock_blanket) matByName.mat_hammock_blanket.color.set(p.blanket);
    if (matByName.mat_hammock_brass) matByName.mat_hammock_brass.color.set(p.brass);
    if (matByName.mat_hammock_iron) matByName.mat_hammock_iron.color.set(p.iron);
    if (matByName.mat_hammock_mug) matByName.mat_hammock_mug.color.set(p.mug);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.55);
    }
  });

  // ---- 1. Grounded Timber Arc Stand ----
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footX * 2.12, 0.082 * S, 0.115 * S, 0.018 * S, 2, smoothVal));
  const spineMesh = markNamedPart(makeMesh('stand_center_spine', spineGeo, matWood));
  spineMesh.position.set(0, L.spineY, 0);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const footBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, L.footH, L.footSpanZ, 0.018 * S, 2, smoothVal));
  const footPadGeo = makeRoundedBox(0.112 * S, L.padH, 0.165 * S, 0.008 * S, 1, 2.5);
  const footCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.104 * S, L.footH + 0.010 * S, 0.072 * S, 0.012 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const fx = sx * L.footX;
    const footBeam = markNamedPart(makeMesh(`stand_foot_${tag}`, footBeamGeo, matWood));
    footBeam.position.set(fx, L.padH - 0.006 * S + L.footH * 0.5, 0);
    animGroup.add(footBeam);

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const pad = makeMesh(`stand_pad_${tag}_${zTag}`, footPadGeo, matRubber);
      pad.position.set(fx, L.padH * 0.5, sz * (L.footSpanZ * 0.5 - 0.09 * S));
      const cap = makeMesh(`stand_foot_cap_${tag}_${zTag}`, footCapGeo, matIron);
      cap.position.set(fx, L.padH - 0.004 * S + L.footH * 0.5, sz * (L.footSpanZ * 0.5 - 0.028 * S));
      animGroup.add(pad, cap);
    }

    const footCollar = makeMesh(`stand_foot_collar_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.098 * S, 0.142 * S, 0.014 * S, 2, 2.5)), matIron);
    footCollar.position.set(fx, L.spineY, 0);
    animGroup.add(footCollar);
  }
  footBeamGeo.dispose();
  footPadGeo.dispose();
  footCapGeo.dispose();

  const centerHub = markNamedPart(makeMesh(
    'stand_center_bracket',
    bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.126 * S, 0.138 * S, 0.018 * S, 2, 2.4)),
    matIron
  ));
  centerHub.position.set(0, L.spineY + 0.014 * S, 0);
  animGroup.add(centerHub);

  const plaqueMesh = makeMesh(
    'stand_front_plaque',
    bakeConvexEdgeHighlight(makeRoundedBox(0.175 * S, 0.072 * S, 0.018 * S, 0.006 * S, 1, 2.6)),
    matBrass
  );
  plaqueMesh.position.set(0, L.spineY + 0.014 * S, 0.072 * S);
  animGroup.add(plaqueMesh);

  const matPlaqueDecal = makeCanvasDecal('mat_hammock_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2816';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7DF9C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP COVE', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 104, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('stand_plaque_crest', plaqueMesh, matPlaqueDecal, [0.152 * S, 0.056 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const boltGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`stand_hub_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * 0.092 * S, L.spineY + 0.016 * S, sz * 0.068 * S);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const evalArcPoint = (sgn, t) => {
    const x = sgn * (L.hornX * (0.04 + 0.96 * Math.pow(t, 0.92)));
    const y = L.spineY + 0.018 * S + (L.hookY - L.spineY - 0.018 * S) * Math.pow(t, 1.85);
    return [x, y, 0];
  };

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const arcPts = [];
    const arcStations = [];
    const steps = 10;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      arcPts.push(evalArcPoint(sgn, t));
      const taper = 1.0 - 0.16 * t;
      arcStations.push({
        t,
        profile: 'rect',
        scaleX: L.armThickZ * 0.5 * taper,
        scaleY: L.armThickY * 0.5 * taper
      });
    }
    const arcGeo = makeLoftSurface(arcPts, arcStations, {
      tubularSeg: 18, radialSeg: 10, normalHint: [0, 0, 1], smoothCapNormals: true
    });
    const arcMesh = markNamedPart(makeMesh(`stand_arc_${tag}`, arcGeo, matWood));
    animGroup.add(arcMesh);
    arcGeo.dispose();

    const pBraceA = [sgn * (L.footX * 0.98), L.spineY + 0.02 * S, 0];
    const pBraceB = evalArcPoint(sgn, 0.54);
    makeStrutBetween(`stand_gusset_${tag}`, pBraceA, pBraceB, [0.019 * S, 0.016 * S], matDarkWood, {
      parent: animGroup, embed: 0.018 * S, radialSeg: 8
    });

    const pTip = evalArcPoint(sgn, 1.0);
    const pPrev = evalArcPoint(sgn, 0.88);
    const tipAng = Math.atan2(pTip[1] - pPrev[1], pTip[0] - pPrev[0]);
    const hornCap = markNamedPart(makeMesh(
      `stand_horn_cap_${tag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.092 * S, 0.084 * S, 0.016 * S, 2, 2.4)),
      matIron
    ));
    hornCap.position.set(pTip[0], pTip[1], 0);
    hornCap.rotation.z = tipAng;
    animGroup.add(hornCap);

    const hookPts = [
      [pTip[0] - sgn * 0.012 * S, pTip[1] - 0.008 * S, 0],
      [pTip[0] - sgn * 0.056 * S, pTip[1] - 0.018 * S, 0],
      [pTip[0] - sgn * 0.086 * S, pTip[1] - 0.052 * S, 0],
      [pTip[0] - sgn * 0.068 * S, pTip[1] - 0.074 * S, 0]
    ];
    const hookGeo = makeTaperedTube(hookPts, [0.012 * S, 0.011 * S, 0.010 * S, 0.008 * S], 10, 8);
    const hookMesh = markNamedPart(makeMesh(`stand_hook_${tag}`, hookGeo, matBrass));
    animGroup.add(hookMesh);
    hookGeo.dispose();
  }

  // ---- 2. Swinging Woven Rope Hammock Bed ----
  const swingPivot = markNamedPart(mountPivotAtLocal('hammock_swing_pivot', animGroup, [0, L.hookY, 0], {
    role: 'hammock_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-18, 18] },
    idleMotion: { swayAmpDeg: 4.0, swayHz: 0.45 }
  }));
  const swayOffset = makeOffsetGroup(swingPivot, 'hammock_sway_offset', { rot: [L.swayRad, 0, 0] });

  const evalBedCenterY = (u) => -L.spreaderDrop - L.sagDepth * (1.0 - u * u);
  const evalBedHalfW = (u) => L.bedW * 0.5 * (1.0 - 0.07 * (1.0 - u * u));
  const evalCupLiftY = (u, zFrac) => (0.11 * S * (1.0 - u * u)) * (zFrac * zFrac);

  const barProfile = [
    [0, -L.bedW * 0.54],
    [L.rBar * 0.85, -L.bedW * 0.54],
    [L.rBar, -L.bedW * 0.48],
    [L.rBar * 1.06, 0],
    [L.rBar, L.bedW * 0.48],
    [L.rBar * 0.85, L.bedW * 0.54],
    [0, L.bedW * 0.54]
  ];
  const spreaderGeo = makeLatheProfile(barProfile, 12);
  const ferruleGeo = makeLatheProfile([
    [0, 0], [L.rBar * 1.16, 0], [L.rBar * 1.18, 0.044 * S], [0, 0.044 * S]
  ], 10);
  const ringGeo = new THREE.TorusGeometry(0.032 * S, 0.0095 * S, 8, 14);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const bar = markNamedPart(makeMesh(`spreader_bar_${tag}`, spreaderGeo, matDarkWood));
    bar.rotation.x = Math.PI * 0.5;
    bar.position.set(sgn * L.spreaderX, -L.spreaderDrop, 0);
    swayOffset.add(bar);

    for (const sz of [-1, 1]) {
      const fer = makeMesh(`spreader_ferrule_${tag}_${sz > 0 ? 'f' : 'b'}`, ferruleGeo, matBrass);
      fer.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      fer.position.set(sgn * L.spreaderX, -L.spreaderDrop, sz * (L.bedW * 0.50));
      swayOffset.add(fer);
    }

    const ringX = sgn * (L.hornX - 0.086 * S);
    const ringY = -0.056 * S;
    const suspRing = markNamedPart(makeMesh(`suspension_ring_${tag}`, ringGeo, matBrass));
    suspRing.rotation.y = Math.PI * 0.5;
    suspRing.position.set(ringX, ringY, 0);
    swayOffset.add(suspRing);

    const bridleCount = 5;
    for (let bi = 0; bi < bridleCount; bi++) {
      const f = -1.0 + (2.0 * bi) / (bridleCount - 1);
      const bz = f * L.bedW * 0.44;
      const midX = ringX + (sgn * L.spreaderX - ringX) * 0.52;
      const midY = ringY + (-L.spreaderDrop - ringY) * 0.54 - 0.022 * S;
      const midZ = bz * 0.54;
      const bGeo = makeTaperedTube(
        [[ringX, ringY, 0], [midX, midY, midZ], [sgn * L.spreaderX, -L.spreaderDrop, bz]],
        [L.rBridle, L.rBridle * 0.92, L.rBridle],
        8, 6
      );
      const bMesh = makeMesh(`bridle_rope_${tag}_${bi + 1}`, bGeo, matRopeTrim);
      swayOffset.add(bMesh);
      bGeo.dispose();
    }
  }
  spreaderGeo.dispose();
  ferruleGeo.dispose();
  ringGeo.dispose();

  const makeCupProfile = (halfW, cupH, halfThick) => {
    const pts = [];
    const segs = 10;
    for (let i = 0; i <= segs; i++) {
      const f = -1.0 + (2.0 * i) / segs;
      const z = f * halfW;
      const y = cupH * (f * f) + halfThick;
      pts.push([y, z]);
    }
    for (let i = segs; i >= 0; i--) {
      const f = -1.0 + (2.0 * i) / segs;
      const z = f * halfW;
      const y = cupH * (f * f) - halfThick;
      pts.push([y, z]);
    }
    return pts;
  };

  const bedPath = [];
  const bedStations = [];
  const bedSteps = 14;
  for (let i = 0; i <= bedSteps; i++) {
    const t = i / bedSteps;
    const u = -1.0 + 2.0 * t;
    bedPath.push([u * L.spreaderX, evalBedCenterY(u), 0]);
    bedStations.push({
      t,
      profile: makeCupProfile(evalBedHalfW(u), 0.11 * S * (1.0 - u * u), 0.011 * S),
      scaleX: 1.0,
      scaleY: 1.0
    });
  }
  const bedGeo = makeLoftSurface(bedPath, bedStations, {
    tubularSeg: 20, radialSeg: 22, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
  });
  const bedMesh = markNamedPart(makeMesh('hammock_bed_mesh', bedGeo, matRope));
  swayOffset.add(bedMesh);
  bedGeo.dispose();

  const longFracs = [-0.96, -0.48, 0.0, 0.48, 0.96];
  for (let li = 0; li < longFracs.length; li++) {
    const zf = longFracs[li];
    const rPts = [];
    for (let k = 0; k <= 12; k++) {
      const u = -1.0 + (2.0 * k) / 12;
      const z = zf * evalBedHalfW(u);
      const y = evalBedCenterY(u) + evalCupLiftY(u, zf) + 0.008 * S;
      rPts.push([u * L.spreaderX, y, z]);
    }
    const isEdge = Math.abs(zf) > 0.9;
    const rGeo = makeTaperedTube(rPts, isEdge ? L.rRope * 1.25 : L.rRope * 0.82, 16, 6);
    const rMesh = makeMesh(`rope_long_${li + 1}`, rGeo, isEdge ? matRopeTrim : matRope);
    swayOffset.add(rMesh);
    rGeo.dispose();
  }

  const crossUs = [-0.75, -0.50, -0.25, 0.0, 0.25, 0.50, 0.75];
  for (let ci = 0; ci < crossUs.length; ci++) {
    const u = crossUs[ci];
    const x = u * L.spreaderX;
    const hw = evalBedHalfW(u);
    const cPts = [];
    for (let k = 0; k <= 8; k++) {
      const zf = -0.96 + (1.92 * k) / 8;
      cPts.push([x, evalBedCenterY(u) + evalCupLiftY(u, zf) + 0.009 * S, zf * hw]);
    }
    const cGeo = makeTaperedTube(cPts, L.rRope * 0.72, 10, 6);
    const cMesh = makeMesh(`rope_cross_${ci + 1}`, cGeo, matRopeTrim);
    swayOffset.add(cMesh);
    cGeo.dispose();
  }

  const tasselGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0.012 * S], [0.009 * S, 0.088 * S], [0.013 * S, 0.102 * S], [0, 0.112 * S]
  ], 8);
  const tasselUs = [-0.66, -0.34, 0.0, 0.34, 0.66];
  for (const sz of [-1, 1]) {
    const sideTag = sz > 0 ? 'f' : 'b';
    for (let ti = 0; ti < tasselUs.length; ti++) {
      const u = tasselUs[ti];
      const hw = evalBedHalfW(u);
      const ty = evalBedCenterY(u) + evalCupLiftY(u, 0.96) - 0.104 * S;
      const tassel = makeMesh(`macrame_tassel_${sideTag}_${ti + 1}`, tasselGeo, matRopeTrim);
      tassel.position.set(u * L.spreaderX, ty, sz * (hw * 0.97));
      tassel.rotation.z = (rand() - 0.5) * 0.08;
      swayOffset.add(tassel);
    }
  }
  tasselGeo.dispose();

  // ---- 3. Cozy Bolster Pillow & Draped Throw Blanket (Asymmetric Hero Detail) ----
  const pillowU = 0.56;
  const pillowY = evalBedCenterY(pillowU) + 0.068 * S;
  const pillowGeo = makeRoundedBox(0.24 * S, 0.125 * S, 0.50 * S, 0.056 * S, 3, 2.15);
  const pillowMesh = markNamedPart(makeMesh('hammock_pillow', pillowGeo, matPillow));
  pillowMesh.position.set(pillowU * L.spreaderX, pillowY, 0);
  pillowMesh.rotation.set(0, 0.04, -0.28);
  swayOffset.add(pillowMesh);
  pillowGeo.dispose();

  const btnGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const bz of [-0.14 * S, 0.14 * S]) {
    const btn = makeMesh(`pillow_tuft_${bz > 0 ? 'f' : 'b'}`, btnGeo, matRope);
    btn.position.set(pillowU * L.spreaderX - 0.016 * S, pillowY + 0.056 * S, bz);
    swayOffset.add(btn);
  }
  btnGeo.dispose();

  const blanketPath = [];
  const blanketStations = [];
  const bUStart = -0.52;
  const bUEnd = -0.06;
  for (let i = 0; i <= 8; i++) {
    const t = i / 8;
    const u = bUStart + (bUEnd - bUStart) * t;
    const x = u * L.spreaderX;
    const hw = evalBedHalfW(u);
    const cy = evalBedCenterY(u);
    const prof = [];
    const pSegs = 8;
    for (let k = 0; k <= pSegs; k++) {
      const f = -0.78 + (1.76 * k) / pSegs;
      const z = f * hw;
      const y = evalCupLiftY(u, Math.min(1.0, Math.abs(f))) + 0.019 * S;
      prof.push([y, z]);
    }
    const drapeZ = hw * 1.03;
    const drapeTopY = evalCupLiftY(u, 0.98) + 0.012 * S;
    const drapeDropY = drapeTopY - 0.18 * S;
    prof.push([drapeTopY - 0.03 * S, drapeZ]);
    prof.push([drapeDropY, drapeZ + 0.012 * S]);
    prof.push([drapeDropY, drapeZ - 0.008 * S]);
    prof.push([drapeTopY - 0.045 * S, drapeZ - 0.018 * S]);
    for (let k = pSegs; k >= 0; k--) {
      const f = -0.78 + (1.76 * k) / pSegs;
      const z = f * hw;
      const y = evalCupLiftY(u, Math.min(1.0, Math.abs(f))) + 0.006 * S;
      prof.push([y, z]);
    }
    blanketPath.push([x, cy, 0]);
    blanketStations.push({ t, profile: prof, scaleX: 1.0, scaleY: 1.0 });
  }
  const blanketGeo = makeLoftSurface(blanketPath, blanketStations, {
    tubularSeg: 10, radialSeg: 22, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
  });
  const blanketMesh = markNamedPart(makeMesh('hammock_throw_blanket', blanketGeo, matBlanket));
  swayOffset.add(blanketMesh);
  blanketGeo.dispose();

  // ---- 4. Optional Camp Lantern Post & Side Drink Ledge (Structure Knob) ----
  let slot1Pos = [0, L.spineY + 0.08 * S, 0];
  if (hasCampLantern) {
    const pClamp = evalArcPoint(1, 0.80);
    const clampMesh = markNamedPart(makeMesh(
      'lantern_post_clamp',
      bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.096 * S, 0.104 * S, 0.012 * S, 1, 2.5)),
      matIron
    ));
    clampMesh.position.set(pClamp[0], pClamp[1], 0);
    animGroup.add(clampMesh);

    const lx = L.hornX + 0.09 * S;
    const lyTop = L.hookY + 0.30 * S;
    const lz = -0.22 * S;
    const armPts = [
      [pClamp[0], pClamp[1], -0.02 * S],
      [pClamp[0] + 0.06 * S, pClamp[1] + 0.22 * S, -0.10 * S],
      [lx + 0.04 * S, lyTop + 0.04 * S, lz * 0.78],
      [lx, lyTop, lz]
    ];
    const armGeo = makeTaperedTube(armPts, [0.013 * S, 0.012 * S, 0.010 * S, 0.009 * S], 14, 8);
    const armMesh = markNamedPart(makeMesh('lantern_shepherd_arm', armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();

    const lBail = makeMesh('lantern_bail_ring', new THREE.TorusGeometry(0.022 * S, 0.005 * S, 6, 12), matBrass);
    lBail.position.set(lx, lyTop - 0.024 * S, lz);
    animGroup.add(lBail);

    const lCapY = lyTop - 0.082 * S;
    const lCapGeo = makeLatheProfile([
      [0, 0.056 * S], [0.028 * S, 0.046 * S], [0.086 * S, 0.008 * S], [0.088 * S, 0], [0, 0]
    ], 12);
    const lCap = markNamedPart(makeMesh('camp_lantern_cap', lCapGeo, matBrass));
    lCap.position.set(lx, lCapY, lz);
    animGroup.add(lCap);
    lCapGeo.dispose();

    const lBaseY = lCapY - 0.145 * S;
    const lBaseGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.076 * S, 0.028 * S], [0.064 * S, 0.044 * S], [0, 0.044 * S]
    ], 12);
    const lBase = makeMesh('camp_lantern_base', lBaseGeo, matBrass);
    lBase.position.set(lx, lBaseY, lz);
    animGroup.add(lBase);
    lBaseGeo.dispose();

    const lGlassGeo = makeLatheProfile([
      [0, 0], [0.052 * S, 0], [0.060 * S, 0.052 * S], [0.050 * S, 0.104 * S], [0, 0.104 * S]
    ], 12);
    const lGlass = makeMesh('camp_lantern_glass', lGlassGeo, matGlass, false);
    lGlass.position.set(lx, lBaseY + 0.042 * S, lz);
    animGroup.add(lGlass);
    lGlassGeo.dispose();

    const lCore = makeMesh('camp_lantern_core', new THREE.SphereGeometry(0.024 * S, 8, 6), matGlow, false);
    lCore.position.set(lx, lBaseY + 0.088 * S, lz);
    animGroup.add(lCore);

    for (let gi = 0; gi < 4; gi++) {
      const ang = (gi * Math.PI) * 0.5 + Math.PI * 0.25;
      const gx = lx + Math.cos(ang) * 0.066 * S;
      const gz = lz + Math.sin(ang) * 0.066 * S;
      makeStrutBetween(`lantern_guard_${gi + 1}`, [gx, lBaseY + 0.036 * S, gz], [gx, lCapY + 0.006 * S, gz], 0.005 * S, matBrass, {
        parent: animGroup, embed: 0.008 * S, radialSeg: 6
      });
    }

    const pTrayHost = evalArcPoint(-1, 0.62);
    const tx = pTrayHost[0];
    const ty = pTrayHost[1];
    const tz = 0.165 * S;
    makeStrutBetween('side_tray_bracket', [tx, ty, 0], [tx, ty, tz], 0.014 * S, matIron, {
      parent: animGroup, embed: 0.016 * S, radialSeg: 8
    });
    const trayMesh = markNamedPart(makeMesh(
      'side_drink_tray',
      bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.028 * S, 0.20 * S, 0.010 * S, 2, 2.4)),
      matDarkWood
    ));
    trayMesh.position.set(tx, ty + 0.014 * S, tz);
    animGroup.add(trayMesh);

    const mugGeo = makeLatheProfile([
      [0, 0], [0.042 * S, 0], [0.044 * S, 0.082 * S], [0.047 * S, 0.092 * S],
      [0.039 * S, 0.092 * S], [0.037 * S, 0.016 * S], [0, 0.016 * S]
    ], 12);
    const mugMesh = markNamedPart(makeMesh('camp_enamel_mug', mugGeo, matMug));
    mugMesh.position.set(tx - 0.02 * S, ty + 0.026 * S, tz + 0.01 * S);
    mugMesh.rotation.y = 0.42;
    animGroup.add(mugMesh);
    mugGeo.dispose();

    const mugHandle = makeMesh('camp_mug_handle', new THREE.TorusGeometry(0.026 * S, 0.006 * S, 6, 12, Math.PI * 1.25), matIron);
    mugHandle.position.set(tx - 0.062 * S, ty + 0.072 * S, tz + 0.01 * S);
    mugHandle.rotation.z = Math.PI * 0.42;
    animGroup.add(mugHandle);

    slot1Pos = [tx + 0.045 * S, ty + 0.028 * S, tz];
  }

  // ---- 5. Standard Sockets & Analytical Colliders ----
  addSocket('seat_point', swayOffset, [0, evalBedCenterY(0) + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, slot1Pos, [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.spineY + 0.078 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_hammock_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(swayOffset, {
    name: 'col_hammock_bed',
    type: 'box',
    parentNode: swayOffset,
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