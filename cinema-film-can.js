// Asset: cinema_film_can | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// 35mm archival cinema film canister with articulated hinged lid, perforated metal reel, and celluloid strip.
export const meta = {
  id: 'cinema_film_can',
  name: 'Cinema Film Can',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.30,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway'],
  sceneTags: ['retro', 'cinema', 'film', 'canister', 'reel', 'studio', 'prop', 'archive'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow canister cavity for film reels or small archival pickups',
    top_stack: 'Center of lid crown for stacking additional film cans or studio props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_aluminum',
      options: ['brushed_aluminum', 'studio_navy', 'archival_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.30,
      max: 0.48,
      step: 0.02
    },
    hasFilmReel: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic 35mm Aluminum Can',
      values: { colorway: 'brushed_aluminum', accentColor: '', canDiameter: 0.38, hasFilmReel: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Vault Tin',
      values: { colorway: 'studio_navy', accentColor: '', canDiameter: 0.30, hasFilmReel: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Brass Archival Reel',
      values: { colorway: 'archival_brass', accentColor: '', canDiameter: 0.48, hasFilmReel: true, openAmount: 0.65, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Darkroom Active Archive',
      values: { colorway: 'studio_navy', accentColor: '#00E5FF', canDiameter: 0.40, hasFilmReel: true, openAmount: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Empty Brass Canister',
      values: { colorway: 'archival_brass', accentColor: '#FF9E2C', canDiameter: 0.44, hasFilmReel: false, openAmount: 0.30, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'vintage_film_projector',
    'director_clapperboard',
    'studio_spotlight_lamp',
    'retro_reel_tape_recorder'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_aluminum', 'studio_navy', 'archival_brass'], 'brushed_aluminum');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canDiameter = clamp(options.canDiameter, 0.30, 0.48, 0.38);
  const hasFilmReel = options.hasFilmReel !== undefined ? Boolean(options.hasFilmReel) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, canDiameter, hasFilmReel, openAmount, nightMode, scale: scaleVal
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
    brushed_aluminum: {
      body: '#B8C4D0', trim: '#3A414A', hardware: '#D4A24C',
      spool: '#C93B4B', rubber: '#2B3038', film: '#241812', beacon: '#FF9E2C'
    },
    studio_navy: {
      body: '#2F4D7A', trim: '#28303B', hardware: '#C4CDD8',
      spool: '#D4A24C', rubber: '#22262C', film: '#1E1510', beacon: '#00E5FF'
    },
    archival_brass: {
      body: '#B88D48', trim: '#463729', hardware: '#E2B862',
      spool: '#2E6F40', rubber: '#2E2620', film: '#261910', beacon: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_aluminum;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const rCan = canDiameter * 0.5 * S;
  const wallThick = 0.011 * S;
  const rInner = rCan - wallThick;
  const footH = 0.010 * S;
  const bodyBaseY = footH * 0.65;
  const bodyH = 0.112 * S;
  const floorThick = 0.014 * S;
  const beadOut = 0.0045 * S;
  const rLidOuter = rCan + 0.0085 * S;
  const lidSkirtH = 0.032 * S;
  const lidCrownH = 0.018 * S;
  const lidHingeY = bodyBaseY + bodyH;
  const lidHingeZ = -(rLidOuter + 0.004 * S);
  const lidTopY = lidCrownH + 0.006 * S;
  const rReel = rInner - 0.013 * S;
  const rHub = 0.032 * S;
  const rFilmOuter = rReel * 0.85;
  const rFilmInner = rHub * 1.18;
  const reelBotY = bodyBaseY + floorThick + 0.009 * S;
  const reelH = bodyH - floorThick - 0.022 * S;
  const flatCapDiameter = rLidOuter * 1.18;

  const L = strictLayout({
    S, rCan, wallThick, rInner, footH, bodyBaseY, bodyH, floorThick, beadOut,
    rLidOuter, lidSkirtH, lidCrownH, lidHingeY, lidHingeZ, lidTopY,
    rReel, rHub, rFilmOuter, rFilmInner, reelBotY, reelH, flatCapDiameter,
    hasFilmReel
  });

  const matBody = makeMat('mat_can_body', 'primary_surface', {
    color: pal.body, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_can_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matHardware = makeMat('mat_can_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSpool = makeMat('mat_reel_spool', 'secondary_trim', {
    color: pal.spool, roughness: 0.32, metalness: 0.48, hdrMetalness: 0.80
  });
  const matRubber = makeMat('mat_can_rubber', 'cloth_accent', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matFilm = makeMat('mat_film_celluloid', 'primary_surface', {
    color: pal.film, roughness: 0.14, metalness: 0.12,
    clearcoat: 0.65, clearcoatRoughness: 0.12
  });
  const matBeacon = makeMat('mat_can_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.15,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.20,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matLidLabel = makeCanvasDecal('mat_lid_label_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.48;
    ctx2d.fillStyle = '#F7EFE0';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 14, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#2B3038';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 30, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(cx - 180, cy - 36, 360, 72);
    ctx2d.fillStyle = '#F7EFE0';
    for (let i = 0; i < 10; i++) {
      const px = cx - 166 + i * 35;
      ctx2d.fillRect(px, cy - 30, 16, 10);
      ctx2d.fillRect(px, cy + 20, 16, 10);
    }

    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('ARCHIVAL MASTER', cx, cy - 115, 300);

    ctx2d.fillStyle = '#2B3038';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.fillText('35MM FILM', cx, cy - 68, 320);

    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('REEL 01 · 2000 FT', cx, cy + 1, 330);

    ctx2d.fillStyle = '#2B3038';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('SAFETY STOCK · 24 FPS', cx, cy + 78, 320);

    ctx2d.fillStyle = '#525964';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('VAULT NO. OP-3501', cx, cy + 124, 280);
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.72, metalness: 0.02 });

  const matLatchPlate = makeCanvasDecal('mat_latch_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F7EFE0';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('35MM-LOCK', w * 0.5, h * 0.5, w - 28);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.18 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_aluminum;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_can_body) matByName.mat_can_body.color.set(p.body);
    if (matByName.mat_can_trim) matByName.mat_can_trim.color.set(p.trim);
    if (matByName.mat_can_hardware) matByName.mat_can_hardware.color.set(p.hardware);
    if (matByName.mat_reel_spool) matByName.mat_reel_spool.color.set(p.spool);
    if (matByName.mat_can_rubber) matByName.mat_can_rubber.color.set(p.rubber);
    if (matByName.mat_film_celluloid) matByName.mat_film_celluloid.color.set(p.film);
    if (matByName.mat_can_beacon) {
      matByName.mat_can_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_can_beacon, bHex, 0.20);
      setNightEmissive(matByName.mat_can_beacon, bHex, 1.45);
    }
  });

  const radialSeg = lodSeg(36, 22);
  const canProfile = [
    [0, 0],
    [L.rCan * 0.86, 0],
    [L.rCan * 0.94, 0.005 * S],
    [L.rCan, 0.012 * S],
    [L.rCan, L.bodyH * 0.26],
    [L.rCan + L.beadOut, L.bodyH * 0.32],
    [L.rCan, L.bodyH * 0.38],
    [L.rCan, L.bodyH * 0.62],
    [L.rCan + L.beadOut, L.bodyH * 0.68],
    [L.rCan, L.bodyH * 0.74],
    [L.rCan - 0.002 * S, L.bodyH - 0.004 * S],
    [L.rCan - L.wallThick * 0.45, L.bodyH],
    [L.rInner, L.bodyH - 0.004 * S],
    [L.rInner, L.floorThick + 0.006 * S],
    [L.rInner - 0.007 * S, L.floorThick],
    [0, L.floorThick]
  ];
  const baseGeo = makeLatheProfile(canProfile, radialSeg, null, 34);
  const baseMesh = markNamedPart(makeMesh('canister_base', baseGeo, matBody));
  baseMesh.position.set(0, L.bodyBaseY, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.026 * S, L.footH * 0.45], [0.024 * S, L.footH], [0, L.footH]
  ], 12, null, 35));
  const footRingR = L.rCan * 0.74;
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const foot = makeMesh(`canister_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(Math.cos(ang) * footRingR, 0, Math.sin(ang) * footRingR);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const linerGeo = makeLatheProfile([
    [0, 0], [L.rInner - 0.007 * S, 0], [L.rInner - 0.007 * S, 0.006 * S], [0, 0.006 * S]
  ], radialSeg, null, 35);
  const linerMesh = markNamedPart(makeMesh('interior_foam_liner', linerGeo, matRubber));
  linerMesh.position.set(0, L.bodyBaseY + L.floorThick + 0.0015 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const spindleH = L.bodyH - L.floorThick - 0.014 * S;
  const spindleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rHub * 1.12, 0], [L.rHub * 1.12, 0.010 * S],
    [L.rHub * 0.62, 0.014 * S], [L.rHub * 0.56, spindleH - 0.008 * S],
    [L.rHub * 0.42, spindleH], [0, spindleH]
  ], 18, null, 32));
  const spindleMesh = markNamedPart(makeMesh('center_spindle_hub', spindleGeo, matTrim));
  spindleMesh.position.set(0, L.bodyBaseY + L.floorThick + 0.005 * S, 0);
  animGroup.add(spindleMesh);
  spindleGeo.dispose();

  const latchHousingW = 0.088 * S;
  const latchHousingH = 0.068 * S;
  const latchHousingD = 0.026 * S;
  const latchHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(latchHousingW, latchHousingH, latchHousingD, 0.007 * S, 2, 2.5));
  const latchHousing = markNamedPart(makeMesh('front_latch_housing', latchHousingGeo, matTrim));
  latchHousing.position.set(0, L.bodyBaseY + L.bodyH * 0.56, L.rCan + latchHousingD * 0.22);
  animGroup.add(latchHousing);
  latchHousingGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.046 * S, 0.016 * S, 0.005 * S, 2, 2.4));
  const claspMesh = markNamedPart(makeMesh('front_latch_clasp', claspGeo, matHardware));
  claspMesh.position.set(0, L.bodyBaseY + L.bodyH * 0.72, L.rCan + latchHousingD * 0.68);
  animGroup.add(claspMesh);
  claspGeo.dispose();

  const beaconGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, 0.007 * S], [0.007 * S, 0.011 * S], [0, 0.011 * S]
  ], 12, null, 30));
  const beaconMesh = markNamedPart(makeMesh('status_beacon_led', beaconGeo, matBeacon, false));
  beaconMesh.rotation.x = Math.PI * 0.5;
  beaconMesh.position.set(0.028 * S, L.bodyBaseY + L.bodyH * 0.72, L.rCan + latchHousingD * 0.62);
  animGroup.add(beaconMesh);
  beaconGeo.dispose();

  mountSurfaceDecal('front_latch_plate', latchHousing, matLatchPlate, [latchHousingW * 0.80, latchHousingH * 0.28], {
    face: '+z',
    offsetUV: [0, -0.016 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.028 * S, 0.026 * S, 0.005 * S, 1, 2.8));
  const handleSideY = L.bodyBaseY + L.bodyH * 0.50;
  for (const [idx, dz] of [[1, -0.056 * S], [2, 0.056 * S]]) {
    const lug = makeMesh(`carry_handle_lug_${idx}`, lugGeo, matTrim);
    lug.position.set(L.rCan + 0.004 * S, handleSideY, dz);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const handlePts = [
    [L.rCan + 0.008 * S, handleSideY, -0.056 * S],
    [L.rCan + 0.044 * S, handleSideY - 0.006 * S, -0.048 * S],
    [L.rCan + 0.054 * S, handleSideY - 0.010 * S, 0],
    [L.rCan + 0.044 * S, handleSideY - 0.006 * S, 0.048 * S],
    [L.rCan + 0.008 * S, handleSideY, 0.056 * S]
  ];
  const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(handlePts, 0.0075 * S, 18, 10, { profile: 'round' }));
  const handleMesh = markNamedPart(makeMesh('side_carry_handle', handleGeo, matHardware));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.022 * S, 0.056 * S, 0.007 * S, 2, 2.3));
  const gripMesh = makeMesh('carry_handle_grip', gripGeo, matRubber);
  gripMesh.position.set(L.rCan + 0.053 * S, handleSideY - 0.010 * S, 0);
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const tagBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.054 * S, 0.092 * S, 0.005 * S, 2, 2.6));
  const tagBracket = markNamedPart(makeMesh('side_archive_tag_holder', tagBracketGeo, matTrim));
  tagBracket.position.set(-(L.rCan + 0.003 * S), L.bodyBaseY + L.bodyH * 0.52, 0);
  animGroup.add(tagBracket);
  tagBracketGeo.dispose();

  const hingePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.104 * S, 0.042 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const rearHingePlate = markNamedPart(makeMesh('rear_hinge_plate', hingePlateGeo, matTrim));
  rearHingePlate.position.set(0, L.lidHingeY - 0.024 * S, -(L.rCan + 0.003 * S));
  animGroup.add(rearHingePlate);
  hingePlateGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.114 * S, 10);
  const hingePin = makeMesh('rear_hinge_pin', pinGeo, matHardware);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  pinGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const [ri, rx, ry, rz] of [
    [1, -0.036 * S, L.lidHingeY - 0.024 * S, -(L.rCan + 0.012 * S)],
    [2, 0.036 * S, L.lidHingeY - 0.024 * S, -(L.rCan + 0.012 * S)],
    [3, -0.028 * S, L.bodyBaseY + L.bodyH * 0.72, L.rCan + latchHousingD * 0.68],
    [4, -(L.rCan + 0.011 * S), L.bodyBaseY + L.bodyH * 0.52, -0.032 * S],
    [5, -(L.rCan + 0.011 * S), L.bodyBaseY + L.bodyH * 0.52, 0.032 * S]
  ]) {
    const rv = makeMesh(`canister_rivet_${ri}`, rivetGeo, matHardware);
    rv.position.set(rx, ry, rz);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  if (L.hasFilmReel) {
    const outerPts = [];
    const rimSeg = lodSeg(32, 24);
    for (let i = 0; i < rimSeg; i++) {
      const a = (i / rimSeg) * Math.PI * 2;
      outerPts.push([Math.cos(a) * L.rReel, Math.sin(a) * L.rReel]);
    }
    const holes = [];
    const holeSeg = 12;
    const holeDist = L.rReel * 0.56;
    const rHole = L.rReel * 0.24;
    for (let hIdx = 0; hIdx < 3; hIdx++) {
      const baseAng = (hIdx * Math.PI * 2) / 3 + Math.PI * 0.16;
      const hx = Math.cos(baseAng) * holeDist;
      const hz = Math.sin(baseAng) * holeDist;
      const holePts = [];
      for (let j = 0; j < holeSeg; j++) {
        const a = (j / holeSeg) * Math.PI * 2;
        holePts.push([hx + Math.cos(a) * rHole, hz + Math.sin(a) * rHole]);
      }
      holes.push(holePts);
    }
    const flangeThick = 0.008 * S;
    const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, flangeThick, 0.002 * S, {
      axis: 'y', bevelSegments: 1, holes
    }));

    const botFlange = markNamedPart(makeMesh('film_reel_flange_bottom', flangeGeo, matSpool));
    botFlange.position.set(0, L.reelBotY + flangeThick * 0.5, 0);
    animGroup.add(botFlange);

    const topFlange = markNamedPart(makeMesh('film_reel_flange_top', flangeGeo, matSpool));
    topFlange.position.set(0, L.reelBotY + L.reelH - flangeThick * 0.5, 0);
    animGroup.add(topFlange);
    flangeGeo.dispose();

    const rollH = L.reelH - flangeThick * 1.85;
    const rollGeo = makeLatheProfile([
      [0, 0], [L.rFilmOuter, 0], [L.rFilmOuter, rollH], [0, rollH]
    ], radialSeg, null, 35);
    const rollMesh = markNamedPart(makeMesh('celluloid_film_roll', rollGeo, matFilm));
    rollMesh.position.set(0, L.reelBotY + flangeThick * 0.92, 0);
    animGroup.add(rollMesh);
    rollGeo.dispose();

    const hubCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rHub * 1.28, 0], [L.rHub * 1.28, 0.009 * S], [L.rHub * 1.05, 0.014 * S], [0, 0.014 * S]
    ], 18, null, 32));
    const hubCap = markNamedPart(makeMesh('film_reel_hub_cap', hubCapGeo, matHardware));
    hubCap.position.set(0, L.reelBotY + L.reelH - 0.003 * S, 0);
    animGroup.add(hubCap);
    hubCapGeo.dispose();

    const tailPts = [];
    const tailY = L.reelBotY + L.reelH * 0.52;
    for (let i = 0; i <= 7; i++) {
      const t = i / 7;
      const a = 0.25 + t * 1.15;
      const rad = L.rFilmOuter + t * (L.rInner - L.rFilmOuter - 0.010 * S);
      tailPts.push([Math.cos(a) * rad, tailY, Math.sin(a) * rad]);
    }
    const stripGeo = makeTaperedTube(tailPts, 0.003 * S, 16, 6, {
      profile: 'ribbon', aspect: 5.5, normalHint: [0, 1, 0]
    });
    const stripMesh = markNamedPart(makeMesh('film_leader_strip', stripGeo, matFilm));
    animGroup.add(stripMesh);
    stripGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;
  const lidProfile = [
    [0, 0.008 * S],
    [L.rLidOuter - 0.010 * S, 0.008 * S],
    [L.rLidOuter - 0.007 * S, -L.lidSkirtH + 0.004 * S],
    [L.rLidOuter - 0.003 * S, -L.lidSkirtH],
    [L.rLidOuter, -L.lidSkirtH + 0.004 * S],
    [L.rLidOuter, L.lidCrownH * 0.35],
    [L.rLidOuter - 0.010 * S, L.lidCrownH],
    [L.rLidOuter * 0.86, L.lidCrownH + 0.006 * S],
    [L.rLidOuter * 0.78, L.lidCrownH + 0.006 * S],
    [L.rLidOuter * 0.74, L.lidCrownH + 0.001 * S],
    [L.rLidOuter * 0.65, L.lidCrownH + 0.006 * S],
    [L.rLidOuter * 0.60, L.lidCrownH + 0.006 * S],
    [L.rLidOuter * 0.58, L.lidCrownH + 0.002 * S],
    [0, L.lidCrownH + 0.002 * S]
  ];
  const lidGeo = makeLatheProfile(lidProfile, radialSeg, null, 34);
  const lidMesh = markNamedPart(makeMesh('canister_lid', lidGeo, matBody));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidStrikerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.018 * S, 0.005 * S, 2, 2.6));
  const lidStriker = markNamedPart(makeMesh('lid_front_catch', lidStrikerGeo, matHardware));
  lidStriker.position.set(0, -L.lidSkirtH * 0.42, lidCenterZ + L.rLidOuter + 0.005 * S);
  lidOffset.add(lidStriker);
  lidStrikerGeo.dispose();

  const lidHingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.8));
  const lidHingeLeaf = markNamedPart(makeMesh('lid_hinge_leaf', lidHingeLeafGeo, matTrim));
  lidHingeLeaf.position.set(0, 0.005 * S, 0.006 * S);
  lidOffset.add(lidHingeLeaf);
  lidHingeLeafGeo.dispose();

  const labelDia = L.flatCapDiameter * 0.88;
  mountSurfaceDecal('lid_archival_label', lidMesh, matLidLabel, [labelDia, labelDia], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  addSocket('interior_socket', animGroup, [0, L.bodyBaseY + L.floorThick + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidTopY, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_film_can_body',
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