// Asset: architect_scale_ruler | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Triangular 3-flute precision architect scale ruler with sliding magnifier cursor and drafting plinth.

export const meta = {
  id: 'architect_scale_ruler',
  name: 'Architect Scale Ruler',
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
  affordances: ['web3d_showcase', 'precision_drafting_tool', 'customizable_colorway'],
  sceneTags: ['architect', 'scale', 'ruler', 'drafting', 'engineering', 'science', 'edu', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top center anchor above the scale ruler for floating callout or spec UI labels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'anodized_silver',
      options: ['anodized_silver', 'drafting_obsidian', 'brass_atelier']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rulerLength: {
      type: 'number',
      group: 'proportion',
      default: 1.24,
      min: 0.96,
      max: 1.48,
      step: 0.04
    },
    hasCursorMagnifier: {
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
      label: 'Studio Anodized Scale',
      values: { colorway: 'anodized_silver', accentColor: '', rulerLength: 1.24, hasCursorMagnifier: true, hasDisplayStand: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Drafting Rule',
      values: { colorway: 'drafting_obsidian', accentColor: '', rulerLength: 0.96, hasCursorMagnifier: false, hasDisplayStand: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Master Atelier Edition',
      values: { colorway: 'brass_atelier', accentColor: '', rulerLength: 1.48, hasCursorMagnifier: true, hasDisplayStand: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Illuminated CAD Scale',
      values: { colorway: 'drafting_obsidian', accentColor: '#00E5FF', rulerLength: 1.28, hasCursorMagnifier: true, hasDisplayStand: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Desk Bare Brass Rule',
      values: { colorway: 'brass_atelier', accentColor: '#FF9E2C', rulerLength: 1.16, hasCursorMagnifier: true, hasDisplayStand: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'drafting_compass_divider',
    'architect_blueprint_tube',
    'precision_vernier_caliper',
    'isometric_drafting_triangle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeMat, makeMesh,
    makeGroup, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['anodized_silver', 'drafting_obsidian', 'brass_atelier'], 'anodized_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rulerLength = clamp(options.rulerLength, 0.96, 1.48, 1.24);
  const hasCursorMagnifier = options.hasCursorMagnifier !== undefined ? Boolean(options.hasCursorMagnifier) : true;
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, rulerLength, hasCursorMagnifier, hasDisplayStand, nightMode, scale: scaleVal
  });

  const PALETTES = {
    anodized_silver: {
      body: '#CBD4DF', hardware: '#D4A24C', plinth: '#7D5434', felt: '#263442',
      rubber: '#2B3038', scaleBg: '#EEF2F7', scaleInk: '#1A222D',
      fluteA: '#C93B4B', fluteB: '#2F6FD6', fluteC: '#3B8C5A', glow: '#00E5FF'
    },
    drafting_obsidian: {
      body: '#343B46', hardware: '#B8C4D0', plinth: '#2A2F38', felt: '#1D232B',
      rubber: '#1E2228', scaleBg: '#262C35', scaleInk: '#E6EEF8',
      fluteA: '#E04F5F', fluteB: '#38A3F1', fluteC: '#3FB950', glow: '#00E5FF'
    },
    brass_atelier: {
      body: '#D4A24C', hardware: '#463A2E', plinth: '#633F24', felt: '#2E4036',
      rubber: '#2C2622', scaleBg: '#F6EBD4', scaleInk: '#2D2216',
      fluteA: '#B8323F', fluteB: '#28559A', fluteC: '#2E6F40', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.anodized_silver;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const rulerLen = rulerLength * S;
  const rTri = 0.092 * S;
  const rFlute = 0.046 * S;
  const rShoulder = 0.068 * S;
  const plinthW = rulerLen * 0.86;
  const plinthH = 0.11 * S;
  const plinthD = 0.34 * S;
  const footH = 0.022 * S;
  const cradleLift = 0.125 * S;
  const rulerY = hasDisplayStand ? (footH + plinthH + cradleLift + rTri * 0.5) : (rTri * 0.5 + 0.012 * S);
  const cursorX = rulerLen * 0.11;
  const rLens = 0.064 * S;

  const L = strictLayout({
    S, rulerLen, rTri, rFlute, rShoulder, plinthW, plinthH, plinthD,
    footH, cradleLift, rulerY, cursorX, rLens
  });

  const matBody = makeMat('mat_ruler_body', 'primary_surface', {
    color: pal.body, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.88, microKind: 'metal'
  });
  const matHardware = makeMat('mat_ruler_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, microKind: 'knurled_grip'
  });
  const matPlinth = makeMat('mat_ruler_plinth', 'wood_natural', {
    color: pal.plinth, roughness: 0.74, metalness: 0.03
  });
  const matFelt = makeMat('mat_ruler_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matRubber = makeMat('mat_ruler_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matFluteA = makeMat('mat_ruler_flute_a', 'secondary_trim', {
    color: pal.fluteA, roughness: 0.36, metalness: 0.44, hdrMetalness: 0.76
  });
  const matFluteB = makeMat('mat_ruler_flute_b', 'secondary_trim', {
    color: pal.fluteB, roughness: 0.36, metalness: 0.44, hdrMetalness: 0.76
  });
  const matFluteC = makeMat('mat_ruler_flute_c', 'secondary_trim', {
    color: pal.fluteC, roughness: 0.36, metalness: 0.44, hdrMetalness: 0.76
  });
  const matGlass = makeMat('mat_ruler_lens_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_ruler_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.anodized_silver;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ruler_body) matByName.mat_ruler_body.color.set(p.body);
    if (matByName.mat_ruler_hardware) matByName.mat_ruler_hardware.color.set(p.hardware);
    if (matByName.mat_ruler_plinth) matByName.mat_ruler_plinth.color.set(p.plinth);
    if (matByName.mat_ruler_felt) matByName.mat_ruler_felt.color.set(p.felt);
    if (matByName.mat_ruler_rubber) matByName.mat_ruler_rubber.color.set(p.rubber);
    if (matByName.mat_ruler_flute_a) matByName.mat_ruler_flute_a.color.set(p.fluteA);
    if (matByName.mat_ruler_flute_b) matByName.mat_ruler_flute_b.color.set(p.fluteB);
    if (matByName.mat_ruler_flute_c) matByName.mat_ruler_flute_c.color.set(p.fluteC);
    if (matByName.mat_ruler_glow) {
      matByName.mat_ruler_glow.color.set(gHex);
      setDayEmissive(matByName.mat_ruler_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_ruler_glow, gHex, 1.45);
    }
  });

  // Build 21-point 3-flute concave triangular cross-section (CCW in u=+Z, v=+Y)
  const buildTriProfile = (rOut, rSh, rIn) => {
    const pts = [];
    for (let i = 0; i < 3; i++) {
      const a = Math.PI * 0.5 + i * ((Math.PI * 2) / 3);
      const af = a + Math.PI / 3;
      pts.push([Math.cos(a - 0.34) * rSh, Math.sin(a - 0.34) * rSh]);
      pts.push([Math.cos(a - 0.08) * rOut, Math.sin(a - 0.08) * rOut]);
      pts.push([Math.cos(a + 0.08) * rOut, Math.sin(a + 0.08) * rOut]);
      pts.push([Math.cos(a + 0.34) * rSh, Math.sin(a + 0.34) * rSh]);
      pts.push([Math.cos(af - 0.22) * (rIn * 1.07), Math.sin(af - 0.22) * (rIn * 1.07)]);
      pts.push([Math.cos(af) * rIn, Math.sin(af) * rIn]);
      pts.push([Math.cos(af + 0.22) * (rIn * 1.07), Math.sin(af + 0.22) * (rIn * 1.07)]);
    }
    return pts;
  };

  const rulerGroup = makeGroup('ruler_assembly');
  rulerGroup.position.set(0, L.rulerY, 0);
  animGroup.add(rulerGroup);

  const bodyPts = buildTriProfile(L.rTri, L.rShoulder, L.rFlute);
  const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bodyPts, L.rulerLen - 0.044 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
  }));
  const rulerBody = markNamedPart(makeMesh('ruler_tri_body', bodyGeo, matBody));
  rulerGroup.add(rulerBody);
  bodyGeo.dispose();

  // 3 color-coded anodized flute inlay strips
  const fluteDefs = [
    ['front', Math.PI / 6, matFluteA],
    ['rear', (5 * Math.PI) / 6, matFluteB],
    ['bottom', (3 * Math.PI) / 2, matFluteC]
  ];
  const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rulerLen - 0.064 * S, 0.009 * S, 0.022 * S, 0.0025 * S, 1, 2.5));
  for (const [fTag, fAng, fMat] of fluteDefs) {
    const fMesh = markNamedPart(makeMesh(`ruler_flute_${fTag}`, fluteGeo, fMat));
    fMesh.position.set(0, Math.sin(fAng) * (L.rFlute + 0.0015 * S), Math.cos(fAng) * (L.rFlute + 0.0015 * S));
    fMesh.rotation.x = Math.PI * 0.5 - fAng;
    rulerGroup.add(fMesh);
  }
  fluteGeo.dispose();

  // High-res laser-etched scale graduation decals for front and rear sloped faces
  const makeScaleDecal = (matName, ratioLeft, ratioRight) => makeCanvasDecal(matName, (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.scaleBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.scaleInk;
    ctx2d.fillStyle = pal.scaleInk;
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(16, 12);
    ctx2d.lineTo(w - 16, 12);
    ctx2d.stroke();

    const tickCount = 60;
    const x0 = 28;
    const span = w - 56;
    for (let t = 0; t <= tickCount; t++) {
      const tx = x0 + (t / tickCount) * span;
      const isMajor = t % 10 === 0;
      const isMid = t % 5 === 0 && !isMajor;
      const tickH = isMajor ? 40 : (isMid ? 28 : 16);
      ctx2d.lineWidth = isMajor ? 3 : 1.5;
      ctx2d.beginPath();
      ctx2d.moveTo(tx, 12);
      ctx2d.lineTo(tx, 12 + tickH);
      ctx2d.stroke();
      if (isMajor) {
        ctx2d.font = 'bold 20px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText(String(t / 10), tx, 78, 36);
      }
    }
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText(ratioLeft, 24, h - 14, 150);
    ctx2d.textAlign = 'right';
    ctx2d.fillText(ratioRight, w - 24, h - 14, 150);
  }, { width: 512, height: 128, roughness: 0.34, metalness: 0.12 });

  const matScaleFrontTop = makeScaleDecal('mat_scale_decal_ft', '1:20 METRIC', 'ARCH 1:50');
  const matScaleFrontBot = makeScaleDecal('mat_scale_decal_fb', '1:100 ISO', '1:200');
  const matScaleRearTop = makeScaleDecal('mat_scale_decal_rt', '1:25 DETAIL', '1:75');
  const matScaleRearBot = makeScaleDecal('mat_scale_decal_rb', '1:250 SITE', '1:500');

  // 4 precision graduation bevel plates + surface decals (2 front-facing, 2 rear-facing)
  const scaleFaces = [
    ['front_top', Math.PI * 0.5 - 0.10, Math.PI / 6 + 0.24, matScaleFrontTop],
    ['front_bot', Math.PI / 6 - 0.24, -Math.PI / 6 + 0.10, matScaleFrontBot],
    ['rear_top', Math.PI * 0.5 + 0.10, (5 * Math.PI) / 6 - 0.24, matScaleRearTop],
    ['rear_bot', (5 * Math.PI) / 6 + 0.24, (7 * Math.PI) / 6 - 0.10, matScaleRearBot]
  ];
  for (const [tag, a1, a2, decalMat] of scaleFaces) {
    const r1 = (tag.endsWith('top') && !tag.startsWith('rear_bot')) ? L.rTri * 0.94 : L.rTri * 0.94;
    const z1 = Math.cos(a1) * r1;
    const y1 = Math.sin(a1) * r1;
    const z2 = Math.cos(a2) * (L.rFlute * 1.12);
    const y2 = Math.sin(a2) * (L.rFlute * 1.12);
    const mz = (z1 + z2) * 0.5;
    const my = (y1 + y2) * 0.5;
    const dz = z2 - z1;
    const dy = y2 - y1;
    const segLen = Math.hypot(dz, dy);
    let nz = -dy / segLen;
    let ny = dz / segLen;
    if (nz * mz + ny * my < 0) { nz = -nz; ny = -ny; }

    const stripH = segLen * 0.72;
    const stripW = L.rulerLen - 0.095 * S;
    const stripGeo = makeRoundedBox(stripW, stripH, 0.006 * S, 0.0012 * S, 1, 2.4);
    const stripMesh = makeMesh(`ruler_scale_plate_${tag}`, stripGeo, matBody);
    stripMesh.position.set(0, my + ny * 0.004 * S, mz + nz * 0.004 * S);
    if (nz >= 0) {
      stripMesh.rotation.set(Math.atan2(-ny, nz), 0, 0);
    } else {
      stripMesh.rotation.set(Math.atan2(-ny, -nz), Math.PI, 0);
    }
    rulerGroup.add(stripMesh);
    stripGeo.dispose();

    mountSurfaceDecal(`ruler_scale_grad_${tag}`, stripMesh, decalMat, [stripW * 0.95, stripH * 0.88], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: rulerGroup
    });
  }

  // Machined triangular end caps, hex bolts, rubber end bumpers & asymmetric hanging eyelet
  const capPts = buildTriProfile(L.rTri + 0.005 * S, L.rShoulder + 0.004 * S, L.rFlute + 0.003 * S);
  const capGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(capPts, 0.032 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
  }));
  const bumperGeo = makeBeveledExtrude(buildTriProfile(L.rTri * 0.88, L.rShoulder * 0.88, L.rFlute * 0.92), 0.014 * S, 0.003 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
  });
  const boltGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.014 * S, 6);
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const capX = sx * (L.rulerLen * 0.5 - 0.016 * S);
    const cap = markNamedPart(makeMesh(`ruler_endcap_${side}`, capGeo, matHardware));
    cap.position.set(capX, 0, 0);
    rulerGroup.add(cap);

    const bumper = makeMesh(`ruler_bumper_${side}`, bumperGeo, matRubber);
    bumper.position.set(sx * (L.rulerLen * 0.5 + 0.003 * S), 0, 0);
    rulerGroup.add(bumper);

    const bolt = makeMesh(`ruler_end_bolt_${side}`, boltGeo, matHardware);
    bolt.rotation.z = Math.PI * 0.5;
    bolt.position.set(sx * (L.rulerLen * 0.5 + 0.010 * S), 0, 0);
    rulerGroup.add(bolt);

    const rivet = makeMesh(`ruler_cap_rivet_${side}`, rivetGeo, matBody);
    rivet.position.set(capX, L.rTri * 0.82, 0.008 * S);
    rulerGroup.add(rivet);
  }
  capGeo.dispose(); bumperGeo.dispose(); boltGeo.dispose(); rivetGeo.dispose();

  // Asymmetric brass drafting hook eyelet on +X end
  const eyeletCollarGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.016 * S], [0.009 * S, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const eyeletCollar = makeMesh('ruler_eyelet_collar', eyeletCollarGeo, matHardware);
  eyeletCollar.rotation.z = -Math.PI * 0.5;
  eyeletCollar.position.set(L.rulerLen * 0.5 + 0.006 * S, 0.024 * S, 0);
  rulerGroup.add(eyeletCollar);
  eyeletCollarGeo.dispose();

  const eyeletRingGeo = new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 8, 18);
  const eyeletRing = markNamedPart(makeMesh('ruler_hanging_eyelet', eyeletRingGeo, matHardware));
  eyeletRing.position.set(L.rulerLen * 0.5 + 0.044 * S, 0.024 * S, 0);
  rulerGroup.add(eyeletRing);
  eyeletRingGeo.dispose();

  // Optional precision sliding vernier cursor & optical magnifier
  if (hasCursorMagnifier) {
    const cursorPivot = markNamedPart(mountPivotAtLocal('cursor_pivot', rulerGroup, [0, 0, 0], {
      role: 'cursor_slide',
      kind: 'prismatic_slide',
      axes: ['x'],
      limitsMeters: { x: [-L.rulerLen * 0.32, L.rulerLen * 0.32] },
      defaultOpenRatio: 0.5
    }));
    const cursorOffset = makeOffsetGroup(cursorPivot, 'cursor_slide_offset', [0, 0, 0], [L.cursorX, 0, 0]);

    const saddleW = 0.145 * S;
    const topBridge = markNamedPart(makeMesh(
      'cursor_top_bridge',
      bakeConvexEdgeHighlight(makeRoundedBox(saddleW, 0.024 * S, 0.088 * S, 0.006 * S, 2, roleProfile.smoothness)),
      matHardware
    ));
    topBridge.position.set(0, L.rTri + 0.012 * S, 0);
    cursorOffset.add(topBridge);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(saddleW * 0.88, 0.086 * S, 0.018 * S, 0.005 * S, 2, roleProfile.smoothness));
    for (const sz of [-1, 1]) {
      const cheek = makeMesh(`cursor_cheek_${sz > 0 ? 'f' : 'b'}`, cheekGeo, matBody);
      cheek.position.set(0, L.rTri * 0.36, sz * (L.rTri * 0.62));
      cheek.rotation.x = sz * -0.52;
      cursorOffset.add(cheek);

      const clampFoot = makeMesh(`cursor_claw_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(saddleW * 0.72, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.5), matHardware);
      clampFoot.position.set(0, -L.rTri * 0.38, sz * (L.rTri * 0.82));
      cursorOffset.add(clampFoot);
    }
    cheekGeo.dispose();

    // Knurled brass thumb-lock wheel on rear side
    const thumbGeo = makeLatheProfile([
      [0, 0], [0.012 * S, 0], [0.012 * S, 0.018 * S], [0.028 * S, 0.022 * S],
      [0.028 * S, 0.040 * S], [0.022 * S, 0.044 * S], [0, 0.044 * S]
    ], 16);
    const thumbWheel = markNamedPart(makeMesh('cursor_lock_wheel', thumbGeo, matHardware));
    thumbWheel.rotation.x = -Math.PI * 0.5;
    thumbWheel.position.set(0, L.rTri + 0.012 * S, -0.040 * S);
    cursorOffset.add(thumbWheel);
    thumbGeo.dispose();

    // Top optical magnifier housing + slowly rotating calibration bezel ring + clear convex lens
    const lensY = L.rTri + 0.042 * S;
    const lensCollarGeo = makeLatheProfile([
      [L.rLens * 0.86, 0], [L.rLens * 1.12, 0], [L.rLens * 1.16, 0.012 * S],
      [L.rLens * 1.12, 0.026 * S], [L.rLens * 0.86, 0.026 * S], [L.rLens * 0.86, 0]
    ], 24);
    const lensCollar = markNamedPart(makeMesh('magnifier_bezel', lensCollarGeo, matHardware));
    lensCollar.position.set(0, lensY - 0.018 * S, 0);
    cursorOffset.add(lensCollar);
    lensCollarGeo.dispose();

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', cursorOffset, [0, lensY + 0.008 * S, 0], {
      role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
      idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const bezelRingGeo = new THREE.TorusGeometry(L.rLens * 1.05, 0.0065 * S, 8, 24);
    const bezelRing = makeMesh('magnifier_azimuth_ring', bezelRingGeo, matBody);
    bezelRing.rotation.x = Math.PI * 0.5;
    ringPivot.add(bezelRing);
    bezelRingGeo.dispose();

    const lensDomeGeo = new THREE.SphereGeometry(L.rLens * 0.88, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.42);
    const lensDome = markNamedPart(makeMesh('magnifier_optical_lens', lensDomeGeo, matGlass, false));
    lensDome.scale.set(1, 0.34, 1);
    lensDome.position.set(0, lensY - 0.006 * S, 0);
    cursorOffset.add(lensDome);
    lensDomeGeo.dispose();

    // Illuminated laser hairline & calibration core
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', cursorOffset, [0, L.rTri + 0.026 * S, 0], {
      role: 'energy_core', order: 'XYZ', axes: ['y'],
      idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const reticleBarGeo = makeRoundedBox(0.004 * S, 0.004 * S, L.rLens * 1.55, 0.001 * S, 1, 2.2);
    const reticleBar = makeMesh('cursor_laser_hairline', reticleBarGeo, matGlow, false);
    corePivot.add(reticleBar);
    reticleBarGeo.dispose();

    const statusLed = makeMesh('cursor_status_led', makeRoundedBox(0.036 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.2), matGlow, false);
    statusLed.position.set(0, L.rTri + 0.012 * S, 0.044 * S);
    cursorOffset.add(statusLed);
  }

  // Optional walnut/slate drafting plinth with notched V-cradles & front spec plaque
  if (hasDisplayStand) {
    const plinth = markNamedPart(makeMesh(
      'stand_plinth',
      makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 3, 2.6),
      matPlinth
    ));
    plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const feltTray = makeMesh(
      'stand_felt_tray',
      makeRecessedPanel(L.plinthW * 0.88, 0.024 * S, L.plinthD * 0.72, 0.018 * S, 0.014 * S, 0.004 * S, { upAxis: '+y' }),
      matFelt
    );
    feltTray.position.set(0, L.footH + L.plinthH - 0.004 * S, 0);
    animGroup.add(feltTray);

    const rearPlate = makeMesh(
      'stand_rear_serial_recess',
      makeRecessedPanel(L.plinthW * 0.42, L.plinthH * 0.56, 0.022 * S, 0.012 * S, 0.010 * S, 0.004 * S),
      matHardware
    );
    rearPlate.rotation.y = Math.PI;
    rearPlate.position.set(0, L.footH + L.plinthH * 0.5, -L.plinthD * 0.5 + 0.006 * S);
    animGroup.add(rearPlate);

    const footGeo = makeRoundedBox(0.088 * S, L.footH, 0.088 * S, 0.008 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(sx * (L.plinthW * 0.41), L.footH * 0.5, sz * (L.plinthD * 0.36));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    // Front spec plaque bezel mounted via mountOnBounds + 512px decal
    const plaqueBezel = markNamedPart(makeMesh(
      'stand_spec_plaque_bezel',
      bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.072 * S, 0.028 * S, 0.008 * S, 2, 2.6)),
      matHardware
    ));
    mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaqueDecal = makeCanvasDecal('mat_ruler_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#141922';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#F2F6FC';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('ARCHITECT SCALE', w * 0.5, 68, w - 56);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 28px monospace';
      ctx2d.fillText('ISO 5455 · 1:20 — 1:500', w * 0.5, 118, w - 56);
    }, {
      width: 512, height: 160,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.20,
      nightUseAccent: true
    });
    mountSurfaceDecal('stand_spec_plaque_face', plaqueBezel, matPlaqueDecal, [0.33 * S, 0.052 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Twin sculpted Y-cradle risers supporting the ruler's bottom edges
    const cradlePts = [
      [-0.088 * S, 0], [0.088 * S, 0], [0.082 * S, L.cradleLift + 0.032 * S],
      [0.058 * S, L.cradleLift + 0.032 * S], [0.042 * S, L.cradleLift - 0.004 * S],
      [-0.042 * S, L.cradleLift - 0.004 * S], [-0.058 * S, L.cradleLift + 0.032 * S],
      [-0.082 * S, L.cradleLift + 0.032 * S]
    ];
    const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, 0.034 * S, 0.004 * S, {
      axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
    }));
    const collarGeo = makeRoundedBox(0.068 * S, 0.022 * S, 0.21 * S, 0.006 * S, 2, 2.4);
    const cradleSpanX = L.plinthW * 0.34;
    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const cx = sx * cradleSpanX;
      const cradle = markNamedPart(makeMesh(`stand_cradle_${side}`, cradleGeo, matHardware));
      cradle.position.set(cx, L.footH + L.plinthH - 0.006 * S, 0);
      animGroup.add(cradle);

      const collar = makeMesh(`stand_cradle_collar_${side}`, collarGeo, matBody);
      collar.position.set(cx, L.footH + L.plinthH + 0.008 * S, 0);
      animGroup.add(collar);
    }
    cradleGeo.dispose(); collarGeo.dispose();

    const tieY = L.footH + L.plinthH + L.cradleLift * 0.45;
    makeStrutBetween('stand_cradle_tiebar', [-cradleSpanX, tieY, 0], [cradleSpanX, tieY, 0], 0.011 * S, matBody, {
      embed: 0.012 * S, radialSeg: 10, parent: animGroup
    });
  }

  addSocket('label_anchor', animGroup, [0, L.rulerY + L.rTri + (hasCursorMagnifier ? 0.14 * S : 0.09 * S), 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_architect_scale_ruler',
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