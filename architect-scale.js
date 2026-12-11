// Asset: architect_scale | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Triangular 6-bevel anodized architect scale with color-coded flutes,
// sliding acrylic magnifier cursor, and weighted studio display plinth.

export const meta = {
  id: 'architect_scale',
  name: 'Triangular Architect Scale',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'precision_instrument', 'customizable_colorway'],
  sceneTags: ['architect', 'scale', 'ruler', 'drafting', 'science', 'studio', 'engineering'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating callout anchor above the center of the triangular scale',
    top_stack: 'Upper ridge contact point for lightweight drafting callouts or badges'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'anodized_studio',
      options: ['anodized_studio', 'vintage_brass', 'blueprint_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scaleLength: {
      type: 'number',
      group: 'proportion',
      default: 1.24,
      min: 0.96,
      max: 1.44,
      step: 0.06
    },
    hasMagnifierCursor: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDisplayStand: {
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
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Anodized Studio Scale',
      values: { colorway: 'anodized_studio', accentColor: '', scaleLength: 1.24, hasMagnifierCursor: true, hasDisplayStand: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Desk Pocket Scale',
      values: { colorway: 'blueprint_cobalt', accentColor: '', scaleLength: 0.96, hasMagnifierCursor: false, hasDisplayStand: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Master Brass Drafting Scale',
      values: { colorway: 'vintage_brass', accentColor: '', scaleLength: 1.44, hasMagnifierCursor: true, hasDisplayStand: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Backlit Blueprint Scale',
      values: { colorway: 'blueprint_cobalt', accentColor: '#00E5FF', scaleLength: 1.30, hasMagnifierCursor: true, hasDisplayStand: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Minimal Plinth Scale',
      values: { colorway: 'vintage_brass', accentColor: '#FF9E2C', scaleLength: 1.14, hasMagnifierCursor: false, hasDisplayStand: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'drafting_compass_set',
    'vernier_caliper',
    'architect_t_square',
    'blueprint_tube_holder'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeGroup, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['anodized_studio', 'vintage_brass', 'blueprint_cobalt'], 'anodized_studio');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const scaleLength = clamp(options.scaleLength, 0.96, 1.44, 1.24);
  const hasMagnifierCursor = options.hasMagnifierCursor !== undefined ? Boolean(options.hasMagnifierCursor) : true;
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, scaleLength, hasMagnifierCursor, hasDisplayStand, nightMode, scale: scaleVal
  });

  const PALETTES = {
    anodized_studio: {
      body: '#C8D2DC', trim: '#3A414A', plinth: '#252A33',
      fluteA: '#C93B4B', fluteB: '#3B8C5A', fluteC: '#2F6FD6',
      stripBg: '#F4F7FA', stripInk: '#1A202A', glow: '#00E5FF'
    },
    vintage_brass: {
      body: '#D4A24C', trim: '#4A3828', plinth: '#2B231E',
      fluteA: '#8E2F3A', fluteB: '#2E6F40', fluteC: '#2D4B73',
      stripBg: '#FFF6E5', stripInk: '#241A12', glow: '#FF9E2C'
    },
    blueprint_cobalt: {
      body: '#2F6FD6', trim: '#B8C4D0', plinth: '#1E2530',
      fluteA: '#E8EEF5', fluteB: '#FF9E2C', fluteC: '#00E5FF',
      stripBg: '#162844', stripInk: '#EEF5FB', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.anodized_studio;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const len = scaleLength * S;
  const rTip = 0.104 * S;
  const rShoulder = 0.056 * S;
  const rFlute = 0.044 * S;
  const plinthW = len * 0.78;
  const plinthH = 0.13 * S;
  const plinthD = 0.34 * S;
  const cradleSpanX = len * 0.29;
  const scaleCenterY = hasDisplayStand ? (plinthH + 0.145 * S) : (rTip * 0.545);
  const capDepth = 0.036 * S;
  const slideLimit = len * 0.32;

  const L = strictLayout({
    S, len, rTip, rShoulder, rFlute, plinthW, plinthH, plinthD,
    cradleSpanX, scaleCenterY, capDepth, slideLimit
  });

  const matBody = makeMat('mat_scale_body', 'primary_surface', {
    color: pal.body, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
  });
  const matTrim = makeMat('mat_scale_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, microKind: 'knurled_grip'
  });
  const matPlinth = makeMat('mat_scale_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
  });
  const matFluteA = makeMat('mat_scale_flute_a', 'cloth_accent', {
    color: pal.fluteA, roughness: 0.42, metalness: 0.14
  });
  const matFluteB = makeMat('mat_scale_flute_b', 'cloth_accent', {
    color: pal.fluteB, roughness: 0.42, metalness: 0.14
  });
  const matFluteC = makeMat('mat_scale_flute_c', 'cloth_accent', {
    color: pal.fluteC, roughness: 0.42, metalness: 0.14
  });
  const matStripBase = makeMat('mat_scale_strip_base', 'secondary_trim', {
    color: pal.stripBg, roughness: 0.48, metalness: 0.08
  });
  const matGlass = makeMat('mat_scale_lens_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_scale_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.anodized_studio;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_scale_body) matByName.mat_scale_body.color.set(p.body);
    if (matByName.mat_scale_trim) matByName.mat_scale_trim.color.set(p.trim);
    if (matByName.mat_scale_plinth) matByName.mat_scale_plinth.color.set(p.plinth);
    if (matByName.mat_scale_flute_a) matByName.mat_scale_flute_a.color.set(p.fluteA);
    if (matByName.mat_scale_flute_b) matByName.mat_scale_flute_b.color.set(p.fluteB);
    if (matByName.mat_scale_flute_c) matByName.mat_scale_flute_c.color.set(p.fluteC);
    if (matByName.mat_scale_strip_base) matByName.mat_scale_strip_base.color.set(p.stripBg);
    if (matByName.mat_scale_glow) {
      matByName.mat_scale_glow.color.set(gHex);
      setDayEmissive(matByName.mat_scale_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_scale_glow, gHex, 1.45);
    }
    if (matByName.mat_scale_plaque_decal) {
      setDayEmissive(matByName.mat_scale_plaque_decal, gHex, 0.22);
      setNightEmissive(matByName.mat_scale_plaque_decal, gHex, 1.25);
    }
  });

  const buildTriProfile = (rOut, rMid, rIn) => {
    const pts = [];
    for (let k = 0; k < 3; k++) {
      const baseDeg = -30 + k * 120;
      const specs = [
        [baseDeg - 13, rMid],
        [baseDeg - 2.6, rOut],
        [baseDeg + 2.6, rOut],
        [baseDeg + 13, rMid],
        [baseDeg + 46, rIn],
        [baseDeg + 74, rIn]
      ];
      for (const [deg, rad] of specs) {
        const a = (deg * Math.PI) / 180;
        pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
      }
    }
    return pts;
  };

  const scaleGroup = makeGroup('architect_scale_assembly');
  scaleGroup.position.set(0, L.scaleCenterY, 0);
  animGroup.add(scaleGroup);

  const bodyPts = buildTriProfile(L.rTip, L.rShoulder, L.rFlute);
  const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    bodyPts, L.len - L.capDepth * 1.4, 0.005 * S,
    { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }
  ));
  const bodyMesh = markNamedPart(makeMesh('scale_main_body', bodyGeo, matBody));
  scaleGroup.add(bodyMesh);
  bodyGeo.dispose();

  const fluteSpecs = [
    { name: 'scale_flute_inlay_front', deg: 30, mat: matFluteA },
    { name: 'scale_flute_inlay_back', deg: 150, mat: matFluteB },
    { name: 'scale_flute_inlay_bottom', deg: -90, mat: matFluteC }
  ];
  const fluteGeo = makeRoundedBox(L.len - L.capDepth * 1.65, 0.011 * S, 0.022 * S, 0.003 * S, 2, roleProfile.smoothness);
  for (const fl of fluteSpecs) {
    const a = (fl.deg * Math.PI) / 180;
    const inlay = makeMesh(fl.name, fluteGeo, fl.mat);
    inlay.position.set(0, Math.sin(a) * (L.rFlute + 0.003 * S), Math.cos(a) * (L.rFlute + 0.003 * S));
    inlay.rotation.x = Math.PI * 0.5 - a;
    scaleGroup.add(inlay);
  }
  fluteGeo.dispose();

  const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.len - L.capDepth * 1.7, 0.007 * S, 0.007 * S, 0.002 * S, 1, 2.6));
  for (const [rName, rDeg] of [
    ['scale_ridge_spine_top', 90],
    ['scale_ridge_spine_front', -30],
    ['scale_ridge_spine_back', 210]
  ]) {
    const a = (rDeg * Math.PI) / 180;
    const ridge = makeMesh(rName, ridgeGeo, matTrim);
    ridge.position.set(0, Math.sin(a) * (L.rTip - 0.002 * S), Math.cos(a) * (L.rTip - 0.002 * S));
    ridge.rotation.x = Math.PI * 0.5 - a;
    scaleGroup.add(ridge);
  }
  ridgeGeo.dispose();

  const makeGradDecal = (matName, ratioLabel, accentHex) => makeCanvasDecal(matName, (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stripBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stripInk;
    ctx2d.fillStyle = pal.stripInk;
    ctx2d.lineWidth = 2;
    const marginX = 28;
    const spanX = w - marginX * 2;
    const majorCount = 12;
    for (let i = 0; i <= majorCount * 4; i++) {
      const tx = marginX + (spanX * i) / (majorCount * 4);
      const isMajor = i % 4 === 0;
      const isHalf = i % 2 === 0;
      const tickH = isMajor ? h * 0.44 : (isHalf ? h * 0.30 : h * 0.18);
      ctx2d.beginPath();
      ctx2d.moveTo(tx, h);
      ctx2d.lineTo(tx, h - tickH);
      ctx2d.stroke();
      if (isMajor && i > 0 && i < majorCount * 4) {
        ctx2d.font = 'bold 18px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText(String((i / 4) * 2), tx, h * 0.42, 34);
      }
    }
    ctx2d.fillStyle = accentHex;
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText(ratioLabel, marginX, h * 0.38, 96);
    ctx2d.textAlign = 'right';
    ctx2d.fillText('METRIC', w - marginX, h * 0.38, 108);
  }, { width: 512, height: 96, roughness: 0.44, metalness: 0.06, transparent: false });

  const matGradFront = makeGradDecal('mat_scale_grad_front', '1:50', pal.fluteA);
  const matGradBack = makeGradDecal('mat_scale_grad_back', '1:100', pal.fluteB);

  const bevelFaces = [
    { name: 'scale_face_strip_front_upper', degA: 77, degB: 87.4, normalSign: 1, decalMat: matGradFront, decalName: 'scale_decal_front_upper' },
    { name: 'scale_face_strip_front_lower', degA: -17, degB: -27.4, normalSign: -1, decalMat: null, decalName: '' },
    { name: 'scale_face_strip_back_upper', degA: 103, degB: 92.6, normalSign: -1, decalMat: matGradBack, decalName: 'scale_decal_back_upper' },
    { name: 'scale_face_strip_back_lower', degA: 197, degB: 207.4, normalSign: 1, decalMat: null, decalName: '' }
  ];
  const stripLen = L.len - L.capDepth * 2.1;
  for (const bf of bevelFaces) {
    const a1 = (bf.degA * Math.PI) / 180;
    const a2 = (bf.degB * Math.PI) / 180;
    const z1 = Math.cos(a1) * L.rShoulder;
    const y1 = Math.sin(a1) * L.rShoulder;
    const z2 = Math.cos(a2) * L.rTip;
    const y2 = Math.sin(a2) * L.rTip;
    const dz = z2 - z1;
    const dy = y2 - y1;
    const slopeW = Math.hypot(dz, dy) * 0.78;
    const tz = dz / Math.hypot(dz, dy);
    const ty = dy / Math.hypot(dz, dy);
    const nz = bf.normalSign * ty;
    const ny = -bf.normalSign * tz;
    const rx = Math.atan2(nz, ny);

    const stripHost = makeGroup(`${bf.name}_host`);
    stripHost.position.set(0, (y1 + y2) * 0.5 + ny * 0.002 * S, (z1 + z2) * 0.5 + nz * 0.002 * S);
    stripHost.rotation.x = rx;
    scaleGroup.add(stripHost);

    const stripGeo = makeRoundedBox(stripLen, 0.005 * S, slopeW, 0.0015 * S, 1, 2.4);
    const stripMesh = makeMesh(bf.name, stripGeo, matStripBase);
    stripHost.add(stripMesh);
    stripGeo.dispose();

    if (bf.decalMat) {
      mountSurfaceDecal(bf.decalName, stripMesh, bf.decalMat, [stripLen * 0.94, slopeW * 0.88], {
        face: '+y', surfaceOffset: 0.0038 * S, parent: stripHost
      });
    }
  }

  const capPts = buildTriProfile(L.rTip + 0.006 * S, L.rShoulder + 0.006 * S, L.rFlute + 0.005 * S);
  const capGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    capPts, L.capDepth, 0.005 * S,
    { axis: 'x', cornerRadius: 0.0035 * S, bevelSegments: 2 }
  ));
  const plugGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.032 * S, 0.006 * S], [0.030 * S, 0.018 * S],
    [0.022 * S, 0.024 * S], [0, 0.024 * S]
  ], 14));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const capX = sx * (L.len * 0.5 - L.capDepth * 0.52);
    const collar = markNamedPart(makeMesh(`scale_end_collar_${tag}`, capGeo, matTrim));
    collar.position.set(capX, 0, 0);
    scaleGroup.add(collar);

    const plug = makeMesh(`scale_end_plug_${tag}`, plugGeo, matBody);
    plug.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    plug.position.set(sx * (L.len * 0.5 - 0.004 * S), 0, 0);
    scaleGroup.add(plug);

    for (const [rIdx, rDeg] of [[1, 90], [2, -30], [3, 210]]) {
      const a = (rDeg * Math.PI) / 180;
      const rivet = makeMesh(`scale_end_rivet_${tag}_${rIdx}`, rivetGeo, matBody);
      rivet.position.set(capX, Math.sin(a) * (L.rTip * 0.72), Math.cos(a) * (L.rTip * 0.72));
      scaleGroup.add(rivet);
    }
  }
  capGeo.dispose(); plugGeo.dispose(); rivetGeo.dispose();

  const brandBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.014 * S, 0.024 * S, 0.004 * S, 2, roleProfile.smoothness));
  const brandBadge = markNamedPart(makeMesh('scale_center_brand_badge', brandBadgeGeo, matTrim));
  const frontFluteAng = (30 * Math.PI) / 180;
  brandBadge.position.set(0, Math.sin(frontFluteAng) * (L.rFlute + 0.010 * S), Math.cos(frontFluteAng) * (L.rFlute + 0.010 * S));
  brandBadge.rotation.x = Math.PI * 0.5 - frontFluteAng;
  scaleGroup.add(brandBadge);
  brandBadgeGeo.dispose();

  const pipGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const pip = makeMesh(`scale_center_pip_${sx > 0 ? 'l' : 'r'}`, pipGeo, matGlow, false);
    pip.position.set(sx * 0.036 * S, Math.sin(frontFluteAng) * (L.rFlute + 0.016 * S), Math.cos(frontFluteAng) * (L.rFlute + 0.016 * S));
    scaleGroup.add(pip);
  }
  pipGeo.dispose();

  if (hasMagnifierCursor) {
    const cursorPivot = markNamedPart(mountPivotAtLocal('cursor_slide_pivot', scaleGroup, [0, 0, 0], {
      role: 'cursor_slide',
      kind: 'prismatic_slide',
      order: 'XYZ',
      axes: ['x'],
      limitsMeters: { x: [-L.slideLimit, L.slideLimit] },
      defaultOpenRatio: 0.25
    }));
    const cursorOffset = makeOffsetGroup(cursorPivot, 'cursor_slide_offset', { rot: [0, 0, 0], pos: [0.09 * S, 0, 0] });

    const cursorW = 0.13 * S;
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(cursorW, 0.034 * S, 0.068 * S, 0.008 * S, 2, roleProfile.smoothness));
    const saddle = markNamedPart(makeMesh('cursor_top_saddle', saddleGeo, matTrim));
    saddle.position.set(0, L.rTip + 0.008 * S, 0);
    cursorOffset.add(saddle);
    saddleGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(cursorW * 0.88, 0.088 * S, 0.016 * S, 0.004 * S, 2, roleProfile.smoothness));
    for (const sz of [-1, 1]) {
      const cheek = makeMesh(`cursor_cheek_${sz > 0 ? 'f' : 'b'}`, cheekGeo, matTrim);
      cheek.position.set(0, L.rTip * 0.62, sz * 0.044 * S);
      cheek.rotation.x = sz * 0.34;
      cursorOffset.add(cheek);
    }
    cheekGeo.dispose();

    const lensFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(cursorW * 0.94, 0.072 * S, 0.018 * S, 0.011 * S, 0.012 * S, 0.003 * S));
    const lensFrame = markNamedPart(makeMesh('cursor_lens_frame', lensFrameGeo, matBody));
    lensFrame.position.set(0, Math.sin(frontFluteAng) * (L.rFlute + 0.036 * S), Math.cos(frontFluteAng) * (L.rFlute + 0.036 * S));
    lensFrame.rotation.x = -Math.PI * 0.16;
    cursorOffset.add(lensFrame);
    lensFrameGeo.dispose();

    const lensGeo = makeRoundedBox(cursorW * 0.74, 0.052 * S, 0.008 * S, 0.002 * S, 2, 2.4);
    const lensMesh = makeMesh('cursor_glass_lens', lensGeo, matGlass, false);
    lensMesh.position.set(0, Math.sin(frontFluteAng) * (L.rFlute + 0.037 * S), Math.cos(frontFluteAng) * (L.rFlute + 0.037 * S));
    lensMesh.rotation.x = -Math.PI * 0.16;
    cursorOffset.add(lensMesh);
    lensGeo.dispose();

    const hairlineGeo = makeRoundedBox(0.0045 * S, 0.050 * S, 0.004 * S, 0.001 * S, 1, 2.2);
    const hairline = makeMesh('cursor_hairline_led', hairlineGeo, matGlow, false);
    hairline.position.set(0, Math.sin(frontFluteAng) * (L.rFlute + 0.042 * S), Math.cos(frontFluteAng) * (L.rFlute + 0.042 * S));
    hairline.rotation.x = -Math.PI * 0.16;
    cursorOffset.add(hairline);
    hairlineGeo.dispose();

    const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.010 * S, 0], [0.010 * S, 0.016 * S],
      [0.022 * S, 0.018 * S], [0.024 * S, 0.032 * S],
      [0.020 * S, 0.038 * S], [0, 0.038 * S]
    ], 14));
    const thumbKnob = markNamedPart(makeMesh('cursor_thumb_knob', knobGeo, matBody));
    thumbKnob.position.set(0, L.rTip + 0.020 * S, 0);
    cursorOffset.add(thumbKnob);
    knobGeo.dispose();
  }

  if (hasDisplayStand) {
    const plinth = markNamedPart(makeMesh(
      'showcase_plinth',
      makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, 2.6),
      matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.095 * S, 0.024 * S, 0.095 * S, 0.009 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
        foot.position.set(sx * (L.plinthW * 0.42), 0.012 * S, sz * (L.plinthD * 0.36));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const cradleH = L.scaleCenterY - L.rFlute - L.plinthH + 0.026 * S;
    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, cradleH, 0.145 * S, 0.012 * S, 2, roleProfile.smoothness));
    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.082 * S, -0.026 * S], [0.082 * S, -0.026 * S], [0.092 * S, 0.024 * S],
      [0.046 * S, 0.024 * S], [0.026 * S, -0.004 * S], [-0.026 * S, -0.004 * S],
      [-0.046 * S, 0.024 * S], [-0.092 * S, 0.024 * S]
    ], 0.048 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const pillar = makeMesh(`cradle_pillar_${tag}`, pillarGeo, matTrim);
      pillar.position.set(sx * L.cradleSpanX, L.plinthH + cradleH * 0.5 - 0.014 * S, 0);
      animGroup.add(pillar);

      const yoke = markNamedPart(makeMesh(`cradle_yoke_${tag}`, yokeGeo, matBody));
      yoke.position.set(sx * L.cradleSpanX, L.scaleCenterY - L.rFlute - 0.004 * S, 0);
      animGroup.add(yoke);
    }
    pillarGeo.dispose(); yokeGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
      'showcase_plaque_bezel',
      makeRoundedBox(0.36 * S, 0.082 * S, 0.036 * S, 0.010 * S, 2, 2.6),
      matTrim
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_scale_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#11161F';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('ARCHITECT SCALE', 30, h * 0.48, w - 60);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.fillText('1:20 · 1:50 · 1:100 · ISO 5455', 30, h * 0.78, w - 60);
    }, {
      width: 512, height: 128, transparent: false,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
      nightUseAccent: true
    });
    mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.058 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearPlate = makeMesh(
      'plinth_rear_vent',
      makeRecessedPanel(L.plinthW * 0.42, L.plinthH * 0.56, 0.026 * S, 0.014 * S, 0.014 * S, 0.004 * S),
      matTrim
    );
    rearPlate.rotation.y = Math.PI;
    rearPlate.position.set(0, L.plinthH * 0.5, -L.plinthD * 0.5 + 0.008 * S);
    animGroup.add(rearPlate);
  }

  addSocket('label_anchor', animGroup, [0, L.scaleCenterY + L.rTip + 0.16 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.scaleCenterY + L.rTip + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_architect_scale',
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