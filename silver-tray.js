// Asset: silver_tray | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Sculpted oval sterling banquet serving tray with optional domed cloche and baroque side handles.
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'silver_tray',
  name: 'Silver Tray',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'tabletop_prop', 'serving_platter', 'customizable_colorway'],
  sceneTags: ['food', 'tray', 'silver', 'platter', 'banquet', 'tableware', 'culinary', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab and pickup origin for carrying or spawning the silver tray',
    top_stack: 'Top serving surface or cloche crown anchor for stacking small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sterling_banquet',
      options: ['sterling_banquet', 'royal_gilded', 'antique_pewter']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.42,
      max: 0.66,
      step: 0.04
    },
    hasClocheDome: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideHandles: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sterling Banquet Cloche',
      values: { colorway: 'sterling_banquet', accentColor: '', trayWidth: 0.54, hasClocheDome: true, hasSideHandles: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pewter Platter',
      values: { colorway: 'antique_pewter', accentColor: '', trayWidth: 0.42, hasClocheDome: false, hasSideHandles: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Royal Banquet Tray',
      values: { colorway: 'royal_gilded', accentColor: '', trayWidth: 0.66, hasClocheDome: true, hasSideHandles: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Candlelit Gala Platter',
      values: { colorway: 'sterling_banquet', accentColor: '#FF9E2C', trayWidth: 0.58, hasClocheDome: true, hasSideHandles: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Tea Service Tray',
      values: { colorway: 'royal_gilded', accentColor: '#00E5FF', trayWidth: 0.50, hasClocheDome: false, hasSideHandles: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'silver_tea_kettle',
    'porcelain_teacup_set',
    'banquet_candelabra',
    'layered_berry_tart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sterling_banquet', 'royal_gilded', 'antique_pewter'], 'sterling_banquet');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.42, 0.66, 0.54);
  const hasClocheDome = options.hasClocheDome !== undefined ? Boolean(options.hasClocheDome) : true;
  const hasSideHandles = options.hasSideHandles !== undefined ? Boolean(options.hasSideHandles) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, trayWidth, hasClocheDome, hasSideHandles, nightMode, scale: scaleVal
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    sterling_banquet: { silver: '#CDD6E0', trim: '#D4A24C', hardware: '#667180', velvet: '#8C2336', ceramic: '#FFF6E5', gem: '#FF9E2C' },
    royal_gilded:     { silver: '#DCE3EC', trim: '#E6B84C', hardware: '#786248', velvet: '#244A8F', ceramic: '#FFF8EC', gem: '#FF3B6B' },
    antique_pewter:   { silver: '#9BA5B2', trim: '#B8A682', hardware: '#454D59', velvet: '#2B5E49', ceramic: '#F2EAD9', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.sterling_banquet;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const aspectZ = 0.76;
  const rOuterX = trayWidth * 0.5 * S;
  const rOuterZ = rOuterX * aspectZ;
  const rWellX = rOuterX * 0.79;
  const rWellZ = rWellX * aspectZ;
  const footH = 0.024 * S;
  const trayBaseY = footH - 0.004 * S;
  const wellY = trayBaseY + 0.016 * S;
  const rimTopY = trayBaseY + 0.036 * S;
  const doilyH = 0.006 * S;
  const rDoilyX = rWellX * 0.82;
  const rClocheX = rWellX * 0.80;
  const clocheBaseY = wellY + doilyH - 0.002 * S;
  const clocheH = Math.min(0.20 * S, rClocheX * 0.92);
  const clocheTopY = clocheBaseY + clocheH + 0.056 * S;

  const L = strictLayout({
    S, aspectZ, rOuterX, rOuterZ, rWellX, rWellZ,
    footH, trayBaseY, wellY, rimTopY, doilyH, rDoilyX,
    rClocheX, clocheBaseY, clocheH, clocheTopY,
    hasClocheDome, hasSideHandles
  });

  const matSilver = makeMat('mat_tray_silver', 'primary_surface', {
    color: pal.silver, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
    microKind: 'metal', aoMode: 'cool'
  });
  const matTrim = makeMat('mat_tray_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88,
    microKind: 'metal'
  });
  const matHardware = makeMat('mat_tray_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matVelvet = makeMat('mat_tray_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.84, metalness: 0.02,
    microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matCeramic = makeMat('mat_tray_ceramic', 'stone_mineral', {
    color: pal.ceramic, roughness: 0.42, metalness: 0.04,
    surfaceFinish: 'glossy'
  });
  const matGem = makeMat('mat_tray_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sterling_banquet;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_tray_silver) matByName.mat_tray_silver.color.set(p.silver);
    if (matByName.mat_tray_trim) matByName.mat_tray_trim.color.set(p.trim);
    if (matByName.mat_tray_hardware) matByName.mat_tray_hardware.color.set(p.hardware);
    if (matByName.mat_tray_velvet) matByName.mat_tray_velvet.color.set(p.velvet);
    if (matByName.mat_tray_ceramic) matByName.mat_tray_ceramic.color.set(p.ceramic);
    if (matByName.mat_tray_gem) {
      matByName.mat_tray_gem.color.set(gHex);
      setDayEmissive(matByName.mat_tray_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_tray_gem, gHex, 1.35);
    }
  });

  const makeOvalLoop = (rx, rz, y, segs = 28) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      pts.push([Math.cos(a) * rx, y, Math.sin(a) * rz]);
    }
    return pts;
  };

  // 1. Primary sculpted oval silver platter with recessed serving well
  const platterGeo = makeLatheProfile([
    [0, L.trayBaseY],
    [L.rWellX * 0.88, L.trayBaseY],
    [L.rWellX * 0.98, L.trayBaseY + 0.008 * S],
    [L.rOuterX * 0.96, L.rimTopY - 0.012 * S],
    [L.rOuterX, L.rimTopY - 0.004 * S],
    [L.rOuterX * 0.99, L.rimTopY],
    [L.rOuterX * 0.87, L.rimTopY + 0.002 * S],
    [L.rWellX * 1.03, L.wellY + 0.008 * S],
    [L.rWellX, L.wellY],
    [0, L.wellY]
  ], 28, [1.0, 1.0, L.aspectZ]);
  const platterMesh = markNamedPart(makeMesh('tray_base_plinth', platterGeo, matSilver));
  animGroup.add(platterMesh);
  platterGeo.dispose();

  // 2. Outer gadrooned gallery lip & inner gilded filigree shoulder ring
  const outerRimGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    makeOvalLoop(L.rOuterX * 0.985, L.rOuterZ * 0.985, L.rimTopY + 0.002 * S, 32),
    0.0075 * S, 32, 8, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] }
  ));
  animGroup.add(markNamedPart(makeMesh('tray_outer_gallery_rim', outerRimGeo, matTrim)));
  outerRimGeo.dispose();

  const innerBeadGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    makeOvalLoop(L.rWellX * 1.015, L.rWellZ * 1.015, L.wellY + 0.005 * S, 28),
    0.0048 * S, 28, 8, { closed: true, profile: 'round' }
  ));
  animGroup.add(makeMesh('tray_inner_bead_ring', innerBeadGeo, matTrim));
  innerBeadGeo.dispose();

  // 3. Plush velvet / linen doily pad + engraved circular crest decal
  const doilyGeo = makeLatheProfile([
    [0, L.wellY + 0.001 * S],
    [L.rDoilyX, L.wellY + 0.001 * S],
    [L.rDoilyX * 0.98, L.wellY + L.doilyH],
    [0, L.wellY + L.doilyH]
  ], 24, [1.0, 1.0, L.aspectZ]);
  const doilyMesh = markNamedPart(makeMesh('tray_velvet_doily', doilyGeo, matVelvet));
  animGroup.add(doilyMesh);
  doilyGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_tray_engraving', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.44;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.82, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6B84C';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(a) * rMax * 0.91, cy + Math.sin(a) * rMax * 0.91, 4.5, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 4;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rMax * 0.24, cy + Math.sin(a) * rMax * 0.24);
      ctx2d.lineTo(cx + Math.cos(a) * rMax * 0.68, cy + Math.sin(a) * rMax * 0.68);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.20, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.35 });

  const decalDiam = L.rDoilyX * L.aspectZ * 1.55;
  mountSurfaceDecal('tray_center_crest_decal', doilyMesh, matCrestDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Four turned bun-and-scroll feet embedded into tray underside
  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.015 * S, 0],
    [0.022 * S, L.footH * 0.42],
    [0.014 * S, L.footH * 0.78],
    [0.024 * S, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 12));
  for (const [idx, angDeg] of [[1, 38], [2, 142], [3, 218], [4, 322]]) {
    const rad = (angDeg * Math.PI) / 180;
    const foot = makeMesh(`tray_foot_${idx}`, footGeo, matHardware);
    foot.position.set(Math.cos(rad) * L.rWellX * 0.84, 0, Math.sin(rad) * L.rWellZ * 0.84);
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 5. Eight perimeter rim cabochons + four sculpted corner scroll flourishes
  const studGeo = new THREE.SphereGeometry(0.0085 * S, 10, 8);
  const flourishGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.024 * S, -0.009 * S], [0.024 * S, -0.009 * S],
    [0.018 * S, 0.010 * S], [0, 0.016 * S], [-0.018 * S, 0.010 * S]
  ], 0.012 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 2 }));

  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const isCardinal = i % 2 === 0;
    const stud = makeMesh(`tray_rim_stud_${i + 1}`, studGeo, isCardinal ? matGem : matTrim, !isCardinal);
    stud.position.set(Math.cos(a) * L.rOuterX * 0.94, L.rimTopY + 0.005 * S, Math.sin(a) * L.rOuterZ * 0.94);
    stud.scale.set(1.0, 0.65, 1.0);
    animGroup.add(stud);

    if (!isCardinal) {
      const fl = makeMesh(`tray_corner_flourish_${Math.floor(i / 2) + 1}`, flourishGeo, matSilver);
      fl.position.set(Math.cos(a) * L.rOuterX * 0.99, L.rimTopY - 0.003 * S, Math.sin(a) * L.rOuterZ * 0.99);
      fl.rotation.y = -a + Math.PI * 0.5;
      animGroup.add(fl);
    }
  }
  studGeo.dispose();
  flourishGeo.dispose();

  // 6. Optional twin baroque scrolled side handles on ±X
  if (L.hasSideHandles) {
    const rosetteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, 0.088 * S, 0.006 * S, 2, 2.4));
    const gripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.024 * S], [0.010 * S, -0.024 * S], [0.014 * S, 0], [0.010 * S, 0.024 * S], [0, 0.024 * S]
    ], 12));

    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const rosette = markNamedPart(makeMesh(`tray_handle_rosette_${side}`, rosetteGeo, matTrim));
      rosette.position.set(sx * (L.rOuterX - 0.004 * S), L.rimTopY - 0.002 * S, 0);
      animGroup.add(rosette);

      const xBase = sx * (L.rOuterX - 0.010 * S);
      const xOut = sx * (L.rOuterX + 0.050 * S);
      const yBase = L.rimTopY;
      const yLift = L.rimTopY + 0.028 * S;
      const handlePts = [
        [xBase, yBase, -0.036 * S],
        [xOut * 0.96, yBase + 0.016 * S, -0.044 * S],
        [xOut, yLift, -0.022 * S],
        [xOut * 1.01, yLift + 0.004 * S, 0],
        [xOut, yLift, 0.022 * S],
        [xOut * 0.96, yBase + 0.016 * S, 0.044 * S],
        [xBase, yBase, 0.036 * S]
      ];
      const handleGeo = makeTaperedTube(handlePts, 0.0072 * S, 18, 8, { profile: 'round' });
      animGroup.add(markNamedPart(makeMesh(`tray_handle_loop_${side}`, handleGeo, matSilver)));
      handleGeo.dispose();

      const grip = makeMesh(`tray_handle_grip_${side}`, gripGeo, matTrim);
      grip.rotation.x = Math.PI * 0.5;
      grip.position.set(xOut * 1.01, yLift + 0.004 * S, 0);
      animGroup.add(grip);
    }
    rosetteGeo.dispose();
    gripGeo.dispose();
  }

  // 7. Structure branch: Grand domed cloche OR open banquet tea & dessert service
  if (L.hasClocheDome) {
    const skirtGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.clocheBaseY],
      [L.rClocheX * 1.03, L.clocheBaseY],
      [L.rClocheX * 1.05, L.clocheBaseY + 0.012 * S],
      [L.rClocheX * 0.98, L.clocheBaseY + 0.024 * S],
      [0, L.clocheBaseY + 0.024 * S]
    ], 24, [1.0, 1.0, L.aspectZ]));
    animGroup.add(markNamedPart(makeMesh('tray_cloche_skirt', skirtGeo, matTrim)));
    skirtGeo.dispose();

    const domePts = [[0, L.clocheBaseY + 0.018 * S]];
    const steps = 10;
    for (let k = 0; k <= steps; k++) {
      const t = k / steps;
      const ang = t * Math.PI * 0.5;
      const r = Math.cos(ang) * L.rClocheX * 0.99;
      const y = L.clocheBaseY + 0.020 * S + Math.sin(ang) * (L.clocheH - 0.018 * S);
      domePts.push([Math.max(0, r), y]);
    }
    const domeGeo = makeLatheProfile(domePts, 28, [1.0, 1.0, L.aspectZ]);
    animGroup.add(markNamedPart(makeMesh('tray_cloche_dome', domeGeo, matSilver)));
    domeGeo.dispose();

    const waistY = L.clocheBaseY + L.clocheH * 0.34;
    const waistR = Math.cos(0.32 * Math.PI * 0.5) * L.rClocheX * 1.005;
    const waistGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      makeOvalLoop(waistR, waistR * L.aspectZ, waistY, 28),
      0.0052 * S, 28, 8, { closed: true, profile: 'round' }
    ));
    animGroup.add(makeMesh('tray_cloche_waist_band', waistGeo, matTrim));
    waistGeo.dispose();

    const crownY = L.clocheBaseY + L.clocheH;
    const finialBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, crownY - 0.006 * S],
      [0.036 * S, crownY - 0.004 * S],
      [0.028 * S, crownY + 0.010 * S],
      [0.014 * S, crownY + 0.020 * S],
      [0.022 * S, crownY + 0.030 * S],
      [0, crownY + 0.032 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('tray_cloche_finial_base', finialBaseGeo, matTrim)));
    finialBaseGeo.dispose();

    const finialRing = makeMesh('tray_cloche_finial_ring', new THREE.TorusGeometry(0.022 * S, 0.0058 * S, 10, 18), matSilver);
    finialRing.position.set(0, crownY + 0.042 * S, 0);
    animGroup.add(finialRing);

    const finialGem = makeMesh('tray_cloche_finial_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0))), matGem, false);
    finialGem.position.set(0, crownY + 0.032 * S, 0);
    animGroup.add(finialGem);
  } else {
    const surfaceY = L.wellY + L.doilyH - 0.001 * S;
    const rPlate = Math.min(0.072 * S, L.rWellX * 0.38);
    const plateGeo = makeLatheProfile([
      [0, surfaceY],
      [rPlate * 0.65, surfaceY],
      [rPlate, surfaceY + 0.016 * S],
      [rPlate * 0.90, surfaceY + 0.018 * S],
      [rPlate * 0.60, surfaceY + 0.006 * S],
      [0, surfaceY + 0.006 * S]
    ], 20);
    const plateMesh = markNamedPart(makeMesh('tray_serving_plate', plateGeo, matCeramic));
    plateMesh.position.set(-L.rWellX * 0.28, 0, -L.rWellZ * 0.08);
    animGroup.add(plateMesh);
    plateGeo.dispose();

    const rGoblet = Math.min(0.036 * S, L.rWellX * 0.20);
    const gobletGeo = makeLatheProfile([
      [0, surfaceY],
      [rGoblet * 0.85, surfaceY],
      [rGoblet * 0.82, surfaceY + 0.010 * S],
      [rGoblet * 0.26, surfaceY + 0.022 * S],
      [rGoblet * 0.34, surfaceY + 0.056 * S],
      [rGoblet * 0.24, surfaceY + 0.074 * S],
      [rGoblet * 0.94, surfaceY + 0.105 * S],
      [rGoblet, surfaceY + 0.146 * S],
      [rGoblet * 0.84, surfaceY + 0.146 * S],
      [rGoblet * 0.72, surfaceY + 0.095 * S],
      [0, surfaceY + 0.088 * S]
    ], 18);
    const gobletMesh = markNamedPart(makeMesh('tray_banquet_goblet', gobletGeo, matSilver));
    gobletMesh.position.set(L.rWellX * 0.36, 0, -L.rWellZ * 0.10);
    animGroup.add(gobletMesh);
    gobletGeo.dispose();

    const gobletGem = makeMesh('tray_goblet_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0))), matGem, false);
    gobletGem.position.set(L.rWellX * 0.36, surfaceY + 0.056 * S, -L.rWellZ * 0.10 + rGoblet * 0.38);
    animGroup.add(gobletGem);

    const napkinGeo = makeRoundedBox(L.rWellX * 0.62, 0.024 * S, 0.036 * S, 0.009 * S, 2, 2.3);
    const napkinMesh = markNamedPart(makeMesh('tray_napkin_roll', napkinGeo, matVelvet));
    napkinMesh.position.set(0.01 * S, surfaceY + 0.012 * S, L.rWellZ * 0.44);
    napkinMesh.rotation.y = 0.06;
    animGroup.add(napkinMesh);
    napkinGeo.dispose();

    const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0.016 * S, -0.012 * S], [0.022 * S, -0.012 * S], [0.023 * S, 0],
      [0.022 * S, 0.012 * S], [0.016 * S, 0.012 * S]
    ], 14));
    const napkinRing = makeMesh('tray_napkin_ring', ringGeo, matTrim);
    napkinRing.rotation.z = Math.PI * 0.5;
    napkinRing.rotation.y = 0.06;
    napkinRing.position.set(0.01 * S, surfaceY + 0.014 * S, L.rWellZ * 0.44);
    animGroup.add(napkinRing);
    ringGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.wellY + 0.02 * S, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [0, L.hasClocheDome ? L.clocheTopY : L.wellY + L.doilyH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_silver_tray',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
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