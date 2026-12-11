// Asset: sextant | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Nautical brass sextant with pivoting index arm, micrometer vernier, sun shades, sighting telescope, and optional mahogany display stand.
// Rig: hinge_mechanism (lever_pivot index arm + shade_pivot optical filter bank)

export const meta = {
  id: 'sextant',
  name: 'Nautical Brass Sextant',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'interactive_instrument', 'hinged_lever', 'customizable_colorway'],
  sceneTags: ['sextant', 'navigation', 'nautical', 'brass', 'instrument', 'retro', 'optics'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Sighting telescope eyepiece port for optical filters or eye-cup attachments',
    top_stack: 'Apex crown mount or display tray anchor for small navigation charms or compasses'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_brass',
      options: ['royal_brass', 'oxidized_bronze', 'admiral_silver']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    arcSpanDeg: {
      type: 'number',
      group: 'proportion',
      default: 68,
      min: 56,
      max: 80,
      step: 4
    },
    hasDisplayStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    armAngleRatio: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: -1.0,
      max: 1.0,
      step: 0.25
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
      label: 'Royal Brass on Stand',
      values: { colorway: 'royal_brass', accentColor: '', arcSpanDeg: 68, hasDisplayStand: true, armAngleRatio: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Bronze',
      values: { colorway: 'oxidized_bronze', accentColor: '', arcSpanDeg: 56, hasDisplayStand: false, armAngleRatio: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Observatory Sextant',
      values: { colorway: 'royal_brass', accentColor: '', arcSpanDeg: 80, hasDisplayStand: true, armAngleRatio: 0.5, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Watch Illuminated',
      values: { colorway: 'oxidized_bronze', accentColor: '#00E5FF', arcSpanDeg: 68, hasDisplayStand: true, armAngleRatio: -0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Admiral Silver Handheld',
      values: { colorway: 'admiral_silver', accentColor: '#FF9E2C', arcSpanDeg: 76, hasDisplayStand: false, armAngleRatio: -0.75, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'brass_pocket_compass',
    'captains_spyglass',
    'marine_chronometer_box',
    'nautical_chart_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_brass', 'oxidized_bronze', 'admiral_silver'], 'royal_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const arcSpanDeg = clamp(options.arcSpanDeg, 56, 80, 68);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const armAngleRatio = clamp(options.armAngleRatio, -1.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, arcSpanDeg, hasDisplayStand, armAngleRatio, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    royal_brass:     { brass: '#D4A24C', dark: '#3E3A36', silver: '#D8DEE6', wood: '#6E3B22', leather: '#4B2E1E', shade: '#C93B4B', lamp: '#FF9E2C' },
    oxidized_bronze: { brass: '#9E7848', dark: '#2F363B', silver: '#B8C4CC', wood: '#523424', leather: '#382B24', shade: '#3B8C5A', lamp: '#FF9E2C' },
    admiral_silver:  { brass: '#B8C4D0', dark: '#343D4A', silver: '#EAEFF5', wood: '#7A4A2B', leather: '#2E3A4A', shade: '#2F6FD6', lamp: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_brass;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = scaleVal;
  const halfArcRad = (arcSpanDeg * 0.5) * (Math.PI / 180);
  const rArc = 0.44 * S;
  const arcBandW = 0.058 * S;
  const rArcInner = rArc - arcBandW * 0.5;
  const rArcOuter = rArc + arcBandW * 0.5;
  const frameThick = 0.024 * S;
  const plinthFootH = hasDisplayStand ? 0.018 * S : 0;
  const plinthH = hasDisplayStand ? 0.072 * S : 0;
  const plinthW = Math.max(0.46 * S, 2 * rArcOuter * Math.sin(halfArcRad) * 0.88);
  const plinthD = 0.24 * S;
  const cradleClearH = hasDisplayStand ? 0.052 * S : 0.044 * S;
  const apexY = plinthFootH + plinthH + cradleClearH + rArcOuter;
  const armZ = frameThick * 0.5 + 0.022 * S;
  const armAngleRad = armAngleRatio * (halfArcRad * 0.72);
  const rHub = 0.044 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, halfArcRad, rArc, arcBandW, rArcInner, rArcOuter, frameThick,
    plinthFootH, plinthH, plinthW, plinthD, cradleClearH,
    apexY, armZ, armAngleRad, rHub, smooth
  });

  const matBrass = makeMat('mat_sextant_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matDark = makeMat('mat_sextant_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matSilver = makeMat('mat_sextant_silver', 'primary_surface', {
    color: pal.silver, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.94
  });
  const matWood = makeMat('mat_sextant_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matLeather = makeMat('mat_sextant_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'leather'
  });
  const matMirror = makeMat('mat_sextant_mirror', 'glass_clear', {
    color: '#D6ECFA', roughness: 0.08, metalness: 0.44
  });
  const matLens = makeMat('mat_sextant_lens', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
    transparent: true, opacity: 0.58, depthWrite: false
  });
  const matShade = makeMat('mat_sextant_shade', 'glass_clear', {
    color: pal.shade, roughness: 0.12, metalness: 0.14,
    transparent: true, opacity: 0.72, depthWrite: false
  });
  const matLamp = makeMat('mat_sextant_lamp', 'emissive_core', {
    color: lampHex, roughness: 0.14, metalness: 0.12,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.18,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_sextant_brass) matByName.mat_sextant_brass.color.set(p.brass);
    if (matByName.mat_sextant_dark) matByName.mat_sextant_dark.color.set(p.dark);
    if (matByName.mat_sextant_silver) matByName.mat_sextant_silver.color.set(p.silver);
    if (matByName.mat_sextant_wood) matByName.mat_sextant_wood.color.set(p.wood);
    if (matByName.mat_sextant_leather) matByName.mat_sextant_leather.color.set(p.leather);
    if (matByName.mat_sextant_shade) matByName.mat_sextant_shade.color.set(p.shade);
    if (matByName.mat_sextant_lamp) {
      matByName.mat_sextant_lamp.color.set(lHex);
      setDayEmissive(matByName.mat_sextant_lamp, lHex, 0.18);
      setNightEmissive(matByName.mat_sextant_lamp, lHex, 1.45);
    }
  });

  // 1. Display Stand OR Integrated Brass Resting Feet
  if (hasDisplayStand) {
    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014 * S, 2, L.smooth, 0.92);
    const plinthMesh = markNamedPart(makeMesh('sextant_display_plinth', plinthGeo, matWood));
    plinthMesh.position.set(0, L.plinthFootH + L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const pFootGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.024 * S, 0.008 * S], [0.018 * S, L.plinthFootH], [0, L.plinthFootH]
    ], lodSeg(12, 8));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pf = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pFootGeo, matBrass);
        pf.position.set(sx * (L.plinthW * 0.42), 0, sz * (L.plinthD * 0.36));
        animGroup.add(pf);
      }
    }
    pFootGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.036 * S, 0.010 * S, 0.003 * S, 1, 2.6));
    const plaque = markNamedPart(makeMesh('plinth_nameplate', plaqueGeo, matBrass));
    plaque.position.set(0, L.plinthFootH + L.plinthH * 0.5, L.plinthD * 0.49);
    animGroup.add(plaque);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_sextant_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3B2814';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E5B95C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF2D6';
      ctx2d.font = 'bold 28px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SEXTANT · 60°', w * 0.5, h * 0.52, w - 36);
    }, { width: 256, height: 64, roughness: 0.32, metalness: 0.25 });
    mountSurfaceDecal('plinth_plaque_text', plaque, matPlaqueDecal, [0.16 * S, 0.028 * S], {
      face: '+z', surfaceOffset: 0.0042 * S, parent: animGroup
    });

    const cradleY0 = L.plinthFootH + L.plinthH - 0.008 * S;
    const cradleAng = L.halfArcRad * 0.62;
    const cradleYTop = L.apexY - L.rArc * Math.cos(cradleAng);
    const cradleX = L.rArc * Math.sin(cradleAng);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      makeStrutBetween(`stand_stanchion_${tag}`,
        [sx * cradleX, cradleY0, 0],
        [sx * cradleX, cradleYTop, 0],
        [0.018 * S, 0.013 * S], matBrass, { embed: 0.010 * S, radialSeg: 10, parent: animGroup }
      );
      const collar = makeMesh(`stand_cradle_${tag}`,
        bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.028 * S, L.frameThick + 0.018 * S, 0.006 * S, 1, 2.5)),
        matBrass
      );
      collar.position.set(sx * cradleX, cradleYTop - 0.014 * S, 0);
      collar.rotation.z = sx * cradleAng;
      animGroup.add(collar);
    }
  } else {
    const restAng = L.halfArcRad * 0.58;
    const restX = L.rArc * Math.sin(restAng);
    const restYTop = L.apexY - L.rArc * Math.cos(restAng);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      makeStrutBetween(`arc_rest_leg_${tag}`,
        [sx * restX, 0.006 * S, 0],
        [sx * restX, restYTop, 0],
        [0.016 * S, 0.012 * S], matBrass, { embedA: 0.006 * S, embedB: 0.012 * S, radialSeg: 10, parent: animGroup }
      );
      const padGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.024 * S, 0.012 * S], [0.015 * S, 0.018 * S], [0, 0.018 * S]
      ], lodSeg(12, 8));
      const pad = makeMesh(`arc_rest_pad_${tag}`, padGeo, matDark);
      pad.position.set(sx * restX, 0, 0);
      animGroup.add(pad);
      padGeo.dispose();
    }
  }

  // 2. Primary 60-Degree Graduated Sector Arc Limb
  const arcSegs = lodSeg(16, 10);
  const arcPts = [];
  for (let i = 0; i <= arcSegs; i++) {
    const a = -L.halfArcRad + (i / arcSegs) * (2 * L.halfArcRad);
    arcPts.push([Math.sin(a) * L.rArcOuter, -Math.cos(a) * L.rArcOuter]);
  }
  for (let i = arcSegs; i >= 0; i--) {
    const a = -L.halfArcRad + (i / arcSegs) * (2 * L.halfArcRad);
    arcPts.push([Math.sin(a) * L.rArcInner, -Math.cos(a) * L.rArcInner]);
  }
  const arcGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arcPts, L.frameThick, 0.004 * S, {
    axis: 'z', bevelSegments: 2, cornerRadius: 0.003 * S
  }));
  const arcMesh = markNamedPart(makeMesh('sextant_arc_limb', arcGeo, matBrass));
  arcMesh.position.set(0, L.apexY, 0);
  animGroup.add(arcMesh);
  arcGeo.dispose();

  // Silvered graduated degree scale inlay on front of arc
  const scalePts = [];
  const sAng = L.halfArcRad - 0.035;
  const rScaleOut = L.rArcOuter - 0.009 * S;
  const rScaleIn = L.rArcInner + 0.009 * S;
  for (let i = 0; i <= arcSegs; i++) {
    const a = -sAng + (i / arcSegs) * (2 * sAng);
    scalePts.push([Math.sin(a) * rScaleOut, -Math.cos(a) * rScaleOut]);
  }
  for (let i = arcSegs; i >= 0; i--) {
    const a = -sAng + (i / arcSegs) * (2 * sAng);
    scalePts.push([Math.sin(a) * rScaleIn, -Math.cos(a) * rScaleIn]);
  }
  const scaleGeo = makeBeveledExtrude(scalePts, 0.006 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 });
  const scaleMesh = markNamedPart(makeMesh('sextant_degree_scale', scaleGeo, matSilver));
  scaleMesh.position.set(0, L.apexY, L.frameThick * 0.5 + 0.004 * S);
  animGroup.add(scaleMesh);
  scaleGeo.dispose();

  const matScaleDecal = makeCanvasDecal('mat_sextant_scale_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E242B';
    ctx2d.fillStyle = '#1E242B';
    const ticks = 48;
    for (let i = 0; i <= ticks; i++) {
      const x = 18 + (i / ticks) * (w - 36);
      const isMajor = i % 8 === 0;
      const isMid = i % 4 === 0;
      ctx2d.lineWidth = isMajor ? 4 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(x, h * 0.14);
      ctx2d.lineTo(x, h * (isMajor ? 0.62 : isMid ? 0.46 : 0.34));
      ctx2d.stroke();
      if (isMajor) {
        const degVal = `${Math.round((i / ticks) * 120)}°`;
        ctx2d.font = 'bold 20px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText(degVal, x, h * 0.86, 48);
      }
    }
  }, { width: 512, height: 96, roughness: 0.28, metalness: 0.35 });
  mountSurfaceDecal('sextant_scale_ticks', scaleMesh, matScaleDecal, [L.rArc * Math.sin(sAng) * 1.45, L.arcBandW * 0.52], {
    face: '+z', offsetUV: [0, -0.012 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 3. A-Frame Structural Struts, Center Boss & Apex Hub
  const endAng = L.halfArcRad * 0.88;
  const endX = L.rArc * Math.sin(endAng);
  const endY = L.apexY - L.rArc * Math.cos(endAng);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(`frame_side_strut_${tag}`,
      [0, L.apexY, 0], [sx * endX, endY, 0],
      [0.015 * S, 0.014 * S], matBrass, { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
    );
  }
  makeStrutBetween('frame_center_spine',
    [0, L.apexY, 0], [0, L.apexY - L.rArc, 0],
    [0.012 * S, 0.011 * S], matBrass, { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
  );

  const crossFrac = 0.56;
  const crossX = endX * crossFrac;
  const crossY = L.apexY - (L.apexY - endY) * crossFrac;
  makeStrutBetween('frame_cross_brace',
    [-crossX, crossY, 0], [crossX, crossY, 0],
    0.011 * S, matBrass, { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
  );

  // Decorative pierced lattice ring in center of A-frame
  const latticeRing = markNamedPart(makeMesh(
    'frame_lattice_ring',
    new THREE.TorusGeometry(0.056 * S, 0.010 * S, 10, lodSeg(20, 14)),
    matBrass
  ));
  latticeRing.position.set(0, L.apexY - L.rArc * 0.56, 0);
  animGroup.add(latticeRing);

  // Top Index Hub Drum
  const hubGeo = makeLatheProfile([
    [0, -0.026 * S], [L.rHub * 0.92, -0.026 * S], [L.rHub, -0.018 * S],
    [L.rHub, 0.018 * S], [L.rHub * 0.86, 0.026 * S], [0, 0.026 * S]
  ], lodSeg(18, 12));
  const hubMesh = markNamedPart(makeMesh('sextant_apex_hub', hubGeo, matBrass));
  hubMesh.rotation.x = Math.PI * 0.5;
  hubMesh.position.set(0, L.apexY, 0);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  // Rear 3 brass frame rivets / calibration knobs (Back-3/4 detail)
  const knobGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.014 * S, 0.014 * S], [0.018 * S, 0.022 * S], [0.016 * S, 0.030 * S], [0, 0.030 * S]
  ], lodSeg(12, 8));
  for (const [ki, kx, ky] of [[1, 0, L.apexY], [2, -endX * 0.92, endY + 0.015 * S], [3, endX * 0.92, endY + 0.015 * S]]) {
    const bk = makeMesh(`frame_back_foot_${ki}`, knobGeo, matDark);
    bk.rotation.x = -Math.PI * 0.5;
    bk.position.set(kx, ky, -L.frameThick * 0.5);
    animGroup.add(bk);
  }
  knobGeo.dispose();

  // 4. Rear Ergonomic Wooden Grip Handle (Back-3/4 & Top-Down silhouette)
  const handleZ = -L.frameThick * 0.5 - 0.072 * S;
  const handleYTop = L.apexY - L.rArc * 0.28;
  const handleYBot = L.apexY - L.rArc * 0.78;
  const handleLen = handleYTop - handleYBot;
  const gripGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.026 * S, handleLen * 0.14],
    [0.032 * S, handleLen * 0.50], [0.026 * S, handleLen * 0.86],
    [0.020 * S, handleLen], [0, handleLen]
  ], lodSeg(16, 10));
  const gripMesh = markNamedPart(makeMesh('sextant_rear_handle', gripGeo, matWood));
  gripMesh.position.set(0, handleYBot, handleZ);
  animGroup.add(gripMesh);
  gripGeo.dispose();

  for (const [hi, hy] of [['top', handleYTop - 0.012 * S], ['bot', handleYBot + 0.012 * S]]) {
    makeStrutBetween(`handle_bridge_${hi}`,
      [0, hy, -L.frameThick * 0.4], [0, hy, handleZ],
      0.012 * S, matBrass, { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
    );
  }
  if (!hasDisplayStand) {
    makeStrutBetween('handle_rear_prop_leg',
      [0, 0.008 * S, handleZ], [0, handleYBot + 0.015 * S, handleZ],
      [0.014 * S, 0.011 * S], matBrass, { embedA: 0.008 * S, embedB: 0.012 * S, radialSeg: 10, parent: animGroup }
    );
  }

  // 5. Horizon Mirror Assembly (Right Radial Strut)
  const hmX = -endX * 0.58;
  const hmY = L.apexY - (L.apexY - endY) * 0.56;
  const hmZ = L.frameThick * 0.5 + 0.032 * S;
  makeStrutBetween('horizon_mirror_post',
    [hmX, hmY, 0], [hmX, hmY, hmZ],
    0.011 * S, matBrass, { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
  );
  const hmFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.064 * S, 0.018 * S, 0.005 * S, 1, 2.5));
  const hmFrame = markNamedPart(makeMesh('horizon_mirror_frame', hmFrameGeo, matBrass));
  hmFrame.position.set(hmX, hmY, hmZ);
  hmFrame.rotation.y = 0.42;
  animGroup.add(hmFrame);
  hmFrameGeo.dispose();

  const hmGlassGeo = makeRoundedBox(0.044 * S, 0.052 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  const hmGlass = makeMesh('horizon_mirror_glass', hmGlassGeo, matMirror);
  hmGlass.position.set(hmX + 0.004 * S, hmY, hmZ + 0.010 * S);
  hmGlass.rotation.y = 0.42;
  animGroup.add(hmGlass);
  hmGlassGeo.dispose();

  // 6. Sighting Telescope Assembly (Left Radial Strut, Aimed Toward Horizon Mirror)
  const scopeX = endX * 0.56;
  const scopeY = hmY;
  const scopeZ = hmZ;
  makeStrutBetween('telescope_mount_post',
    [scopeX, scopeY, 0], [scopeX, scopeY, scopeZ],
    0.013 * S, matBrass, { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
  );

  const scopeCollar = makeMesh('telescope_collar',
    new THREE.TorusGeometry(0.032 * S, 0.009 * S, 8, lodSeg(16, 12)),
    matBrass
  );
  scopeCollar.rotation.y = Math.PI * 0.5;
  scopeCollar.position.set(scopeX, scopeY, scopeZ);
  animGroup.add(scopeCollar);

  // Watertight stepped drawtube along +Y, rotated +PI/2 around Z so +Y -> -X (aimed at horizon mirror!)
  const scopeLen = 0.25 * S;
  const scopeGeo = makeLatheProfile([
    [0, -0.095 * S], [0.020 * S, -0.095 * S], [0.024 * S, -0.082 * S],
    [0.018 * S, -0.068 * S], [0.025 * S, -0.055 * S], [0.027 * S, 0.075 * S],
    [0.033 * S, 0.090 * S], [0.035 * S, scopeLen - 0.095 * S], [0, scopeLen - 0.095 * S]
  ], lodSeg(18, 12));
  const scopeMesh = markNamedPart(makeMesh('sighting_telescope', scopeGeo, matBrass));
  scopeMesh.rotation.z = Math.PI * 0.5;
  scopeMesh.position.set(scopeX, scopeY, scopeZ);
  animGroup.add(scopeMesh);
  scopeGeo.dispose();

  const scopeWrapGeo = makeLatheProfile([
    [0, -0.042 * S], [0.029 * S, -0.042 * S], [0.030 * S, 0.058 * S], [0, 0.058 * S]
  ], lodSeg(16, 10));
  const scopeWrap = makeMesh('telescope_leather_wrap', scopeWrapGeo, matLeather);
  scopeWrap.rotation.z = Math.PI * 0.5;
  scopeWrap.position.set(scopeX, scopeY, scopeZ);
  animGroup.add(scopeWrap);
  scopeWrapGeo.dispose();

  const objLens = makeMesh('telescope_objective_lens',
    new THREE.CylinderGeometry(0.029 * S, 0.029 * S, 0.008 * S, lodSeg(14, 10)),
    matLens
  );
  objLens.rotation.z = Math.PI * 0.5;
  objLens.position.set(scopeX - (scopeLen - 0.095 * S) - 0.003 * S, scopeY, scopeZ);
  animGroup.add(objLens);

  // 7. Hinged Optical Sun-Shade Filter Bank (Autonomous Secondary Hinge)
  const shadePivot = markNamedPart(mountPivotAtLocal('shade_pivot', animGroup,
    [-endX * 0.34, L.apexY - L.rArc * 0.28, L.frameThick * 0.5 + 0.026 * S],
    {
      role: 'shade_filter_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 80] },
      defaultOpenRatio: 0.25
    }
  ));
  const shadeOffset = makeOffsetGroup(shadePivot, 'shade_flip_offset', { rot: [0.24, 0, 0] });

  const shadeBar = makeMesh('shade_hinge_bar',
    bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.4)),
    matBrass
  );
  shadeOffset.add(shadeBar);

  const bezelGeo = new THREE.TorusGeometry(0.022 * S, 0.005 * S, 8, lodSeg(14, 10));
  const filterGeo = new THREE.CylinderGeometry(0.019 * S, 0.019 * S, 0.005 * S, lodSeg(14, 10));
  for (const [fi, fx] of [[1, -0.020 * S], [2, 0], [3, 0.020 * S]]) {
    const bz = makeMesh(`sun_shade_bezel_${fi}`, bezelGeo, matBrass);
    bz.position.set(fx, 0.026 * S, (fi - 2) * 0.008 * S);
    shadeOffset.add(bz);

    const fl = makeMesh(`sun_shade_lens_${fi}`, filterGeo, matShade);
    fl.rotation.x = Math.PI * 0.5;
    fl.position.set(fx, 0.026 * S, (fi - 2) * 0.008 * S);
    shadeOffset.add(fl);
  }
  bezelGeo.dispose(); filterGeo.dispose();

  // 8. Pivoting Index Arm / Alidade (`lever_pivot` — Primary Mechanism Joint)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.apexY, L.armZ], {
    role: 'index_arm_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-32, 32] },
    defaultOpenRatio: (armAngleRatio + 1.0) * 0.5
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_angle_offset', { rot: [0, 0, L.armAngleRad] });

  // Index Mirror Housing at Top of Lever
  const imHousing = markNamedPart(makeMesh('index_mirror_housing',
    bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.024 * S, 0.006 * S, 1, 2.5)),
    matBrass
  ));
  imHousing.position.set(0, 0, 0.018 * S);
  leverOffset.add(imHousing);

  const imGlass = makeMesh('index_mirror_glass',
    makeRoundedBox(0.054 * S, 0.058 * S, 0.006 * S, 0.002 * S, 1, 2.2),
    matMirror
  );
  imGlass.position.set(0, 0, 0.032 * S);
  leverOffset.add(imGlass);

  const capNutGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.022 * S, 0.010 * S], [0.014 * S, 0.020 * S], [0, 0.022 * S]
  ], lodSeg(14, 10));
  const capNut = makeMesh('index_hub_cap', capNutGeo, matDark);
  capNut.position.set(0, 0.036 * S, 0.016 * S);
  leverOffset.add(capNut);
  capNutGeo.dispose();

  // Tapered Index Arm Bar
  const armPts = [
    [-0.024 * S, -0.025 * S], [0.024 * S, -0.025 * S],
    [0.016 * S, -L.rArc + 0.022 * S], [-0.016 * S, -L.rArc + 0.022 * S]
  ];
  const armBarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPts, 0.016 * S, 0.003 * S, {
    axis: 'z', bevelSegments: 2, cornerRadius: 0.003 * S
  }));
  const armBar = markNamedPart(makeMesh('index_arm_bar', armBarGeo, matBrass));
  leverOffset.add(armBar);
  armBarGeo.dispose();

  // Vernier Clamping Carriage at Bottom of Index Arm
  const vernierBox = markNamedPart(makeMesh('vernier_carriage',
    bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.068 * S, 0.028 * S, 0.007 * S, 1, 2.5)),
    matBrass
  ));
  vernierBox.position.set(0, -L.rArc, 0.004 * S);
  leverOffset.add(vernierBox);

  // Micrometer Tangent Drum
  const drumGeo = makeLatheProfile([
    [0, -0.032 * S], [0.015 * S, -0.032 * S], [0.022 * S, -0.024 * S],
    [0.022 * S, 0.024 * S], [0.015 * S, 0.032 * S], [0, 0.032 * S]
  ], lodSeg(16, 10));
  const drumMesh = markNamedPart(makeMesh('micrometer_drum', drumGeo, matDark));
  drumMesh.rotation.z = Math.PI * 0.5;
  drumMesh.position.set(0.056 * S, -L.rArc - 0.026 * S, 0.012 * S);
  leverOffset.add(drumMesh);
  drumGeo.dispose();

  // Reading Magnifier Loupe
  makeStrutBetween('magnifier_arm',
    [-0.026 * S, -L.rArc + 0.028 * S, 0.012 * S],
    [-0.044 * S, -L.rArc + 0.046 * S, 0.036 * S],
    0.005 * S, matBrass, { embed: 0.006 * S, radialSeg: 8, parent: leverOffset }
  );
  const loupeRim = makeMesh('vernier_loupe_rim',
    new THREE.TorusGeometry(0.022 * S, 0.005 * S, 8, lodSeg(14, 10)),
    matBrass
  );
  loupeRim.position.set(-0.044 * S, -L.rArc + 0.046 * S, 0.036 * S);
  leverOffset.add(loupeRim);

  const loupeGlass = makeMesh('vernier_loupe_glass',
    new THREE.CylinderGeometry(0.019 * S, 0.019 * S, 0.005 * S, lodSeg(14, 10)),
    matLens
  );
  loupeGlass.rotation.x = Math.PI * 0.5;
  loupeGlass.position.set(-0.044 * S, -L.rArc + 0.046 * S, 0.036 * S);
  leverOffset.add(loupeGlass);

  // Night Watch Vernier Reading Lamp (Localized Emissive Accent <= 10%)
  const lampHood = makeMesh('vernier_lamp_hood',
    bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.4)),
    matDark
  );
  lampHood.position.set(0.036 * S, -L.rArc + 0.042 * S, 0.022 * S);
  leverOffset.add(lampHood);

  const lampBulb = markNamedPart(makeMesh('vernier_reading_lamp',
    new THREE.SphereGeometry(0.010 * S, 10, 8),
    matLamp, false
  ));
  lampBulb.position.set(0.036 * S, -L.rArc + 0.031 * S, 0.024 * S);
  leverOffset.add(lampBulb);

  // 9. Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, [scopeX + 0.105 * S, scopeY, scopeZ], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.apexY + L.rHub + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_sextant_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverPivot, {
    name: 'col_sextant_lever',
    type: 'box',
    parentNode: leverPivot,
    layer: 'mechanism'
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