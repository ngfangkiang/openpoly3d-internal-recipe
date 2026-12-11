// Asset: crime_scene_tape_barrier | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Weighted dual-stanchion police crime scene perimeter barrier with double-sided warning tape,
// reflective safety collars, bolted precinct plaque, optional strobe beacon, and forensic evidence marker.

export const meta = {
  id: 'crime_scene_tape_barrier',
  name: 'Crime Scene Tape Barrier',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'perimeter_blocker', 'warning_signage', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['crime_scene', 'police', 'barrier', 'tape', 'signage', 'detective', 'street', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left stanchion tape-slot anchor for chaining adjacent crime scene barriers',
    snap_right: 'Right stanchion tape-slot anchor for chaining adjacent crime scene barriers',
    top_stack: 'Top cap of left stanchion for mounting an extra beacon, sign, or small prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'police_yellow',
      options: ['police_yellow', 'forensic_red', 'hazard_orange']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrierSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.80,
      min: 1.20,
      max: 2.40,
      step: 0.10
    },
    tapeRows: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 2,
      step: 1
    },
    hasEvidenceKit: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Police Yellow Perimeter',
      values: { colorway: 'police_yellow', accentColor: '', barrierSpan: 1.80, tapeRows: 2, hasEvidenceKit: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Single Tape',
      values: { colorway: 'police_yellow', accentColor: '', barrierSpan: 1.20, tapeRows: 1, hasEvidenceKit: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Hazard Cordoning',
      values: { colorway: 'hazard_orange', accentColor: '', barrierSpan: 2.40, tapeRows: 2, hasEvidenceKit: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Forensic Strobe',
      values: { colorway: 'forensic_red', accentColor: '#00E5FF', barrierSpan: 1.90, tapeRows: 2, hasEvidenceKit: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Single-Band Investigation',
      values: { colorway: 'forensic_red', accentColor: '#FF9E2C', barrierSpan: 1.60, tapeRows: 1, hasEvidenceKit: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'police_road_barricade',
    'forensic_evidence_markers',
    'portable_floodlight_stand',
    'traffic_warning_cone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeSubdividedSheet, makeTaperedTube, makeStrutBetween,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['police_yellow', 'forensic_red', 'hazard_orange'], 'police_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrierSpan = clamp(options.barrierSpan, 1.20, 2.40, 1.80);
  const tapeRows = clampInt(options.tapeRows, 1, 2, 2);
  const hasEvidenceKit = options.hasEvidenceKit !== undefined ? Boolean(options.hasEvidenceKit) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrierSpan, tapeRows, hasEvidenceKit, nightMode, scale: scaleVal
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
    police_yellow: {
      tape: '#F5C518',
      tapeInk: '#171A20',
      tapeLabel: 'CRIME SCENE  •  DO NOT CROSS',
      post: '#2E343E',
      rubber: '#22262D',
      steel: '#B8C4D0',
      reflective: '#F4F7FA',
      beacon: '#1E6BFF',
      evidence: '#F7D02C',
      plaqueBg: '#1C283B',
      plaqueText: 'POLICE LINE'
    },
    forensic_red: {
      tape: '#D9383A',
      tapeInk: '#FFF6E5',
      tapeLabel: 'POLICE LINE  •  DO NOT CROSS',
      post: '#363D47',
      rubber: '#23272E',
      steel: '#C0CAD6',
      reflective: '#FFE066',
      beacon: '#FF3B4E',
      evidence: '#F5C518',
      plaqueBg: '#3B191E',
      plaqueText: 'FORENSICS'
    },
    hazard_orange: {
      tape: '#F2741F',
      tapeInk: '#181B20',
      tapeLabel: 'RESTRICTED  •  DO NOT ENTER',
      post: '#323A44',
      rubber: '#252930',
      steel: '#B2BECB',
      reflective: '#FFFFFF',
      beacon: '#FF9E2C',
      evidence: '#FFD23F',
      plaqueBg: '#2B241C',
      plaqueText: 'CAUTION'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.police_yellow;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const halfSpan = barrierSpan * 0.5 * S;
  const rBase = 0.195 * S;
  const baseH = 0.072 * S;
  const collarH = 0.048 * S;
  const postH = 0.94 * S;
  const rPost = 0.036 * S;
  const headH = 0.125 * S;
  const headW = 0.105 * S;
  const capH = 0.032 * S;
  const postTopY = baseH + postH;
  const tapeTopY = postTopY - headH * 0.52;
  const tapeLowY = baseH + postH * 0.44;
  const tapeH = 0.092 * S;
  const tapeThick = 0.009 * S;
  const tapeSpanW = Math.max(0.32 * S, halfSpan * 2 - headW * 0.72);
  const beaconMountH = 0.036 * S;
  const beaconH = 0.135 * S;
  const rBeacon = 0.056 * S;
  const tentW = 0.135 * S;
  const tentH = 0.145 * S;
  const tentD = 0.125 * S;
  const tentX = -halfSpan + rBase + 0.14 * S;
  const tentZ = 0.20 * S;

  const L = strictLayout({
    S, halfSpan, rBase, baseH, collarH, postH, rPost, headH, headW, capH,
    postTopY, tapeTopY, tapeLowY, tapeH, tapeThick, tapeSpanW,
    beaconMountH, beaconH, rBeacon, tentW, tentH, tentD, tentX, tentZ,
    tapeRows, hasEvidenceKit
  });

  const smoothVal = roleProfile.smoothness || 2.4;

  const matRubber = makeMat('mat_barrier_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.03,
    microKind: 'rubber',
    weathering: 'subtle'
  });
  const matPost = makeMat('mat_barrier_post', 'metal_hardware', {
    color: pal.post,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_barrier_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matTape = makeMat('mat_barrier_tape', 'primary_surface', {
    color: pal.tape,
    roughness: 0.44,
    metalness: 0.04,
    clearcoat: 0.15,
    clearcoatRoughness: 0.38
  });
  const matReflective = makeMat('mat_barrier_reflective', 'emissive_core', {
    color: pal.reflective,
    roughness: 0.30,
    metalness: 0.14,
    emissive: pal.reflective,
    emissiveIntensity: nightMode ? 0.65 : 0.06,
    dayEmissive: pal.reflective,
    dayEmissiveIntensity: 0.06,
    nightEmissive: pal.reflective,
    nightEmissiveIntensity: 0.65
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matBeaconGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: beaconHex,
    roughness: 0.10,
    metalness: 0.10,
    transparent: true,
    opacity: 0.52,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matEvidence = makeMat('mat_evidence_tent', 'cloth_accent', {
    color: pal.evidence,
    roughness: 0.46,
    metalness: 0.02
  });

  const matTapeDecal = makeCanvasDecal('mat_tape_warning_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.tape;
    ctx2d.fillRect(0, 0, w, h);

    const stripeH = 16;
    ctx2d.fillStyle = pal.tapeInk;
    ctx2d.fillRect(0, 0, w, stripeH);
    ctx2d.fillRect(0, h - stripeH, w, stripeH);

    ctx2d.fillStyle = pal.tape;
    for (let sx = -32; sx < w + 32; sx += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + 16, 0);
      ctx2d.lineTo(sx + 4, stripeH);
      ctx2d.lineTo(sx - 12, stripeH);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.beginPath();
      ctx2d.moveTo(sx, h - stripeH);
      ctx2d.lineTo(sx + 16, h - stripeH);
      ctx2d.lineTo(sx + 4, h);
      ctx2d.lineTo(sx - 12, h);
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.fillStyle = pal.tapeInk;
    ctx2d.font = '900 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.tapeLabel, w * 0.5, h * 0.52, w - 40);
  }, { width: 512, height: 128, roughness: 0.44, metalness: 0.04 });

  const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plaqueBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.tape;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.tape;
    ctx2d.font = '900 36px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.plaqueText, w * 0.5, h * 0.40, w - 36);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = '700 22px sans-serif';
    ctx2d.fillText('SECTOR 04-B', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.16 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.police_yellow;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_barrier_rubber) matByName.mat_barrier_rubber.color.set(p.rubber);
    if (matByName.mat_barrier_post) matByName.mat_barrier_post.color.set(p.post);
    if (matByName.mat_barrier_steel) matByName.mat_barrier_steel.color.set(p.steel);
    if (matByName.mat_barrier_tape) matByName.mat_barrier_tape.color.set(p.tape);
    if (matByName.mat_evidence_tent) matByName.mat_evidence_tent.color.set(p.evidence);
    if (matByName.mat_beacon_glass) matByName.mat_beacon_glass.color.set(bHex);
    if (matByName.mat_barrier_reflective) {
      matByName.mat_barrier_reflective.color.set(p.reflective);
      setDayEmissive(matByName.mat_barrier_reflective, p.reflective, 0.06);
      setNightEmissive(matByName.mat_barrier_reflective, p.reflective, 0.65);
    }
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.24);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.55);
    }
  });

  // --- Shared Stanchion Geometries ---
  const baseGeo = makeLatheProfile([
    [0, 0],
    [L.rBase, 0],
    [L.rBase, L.baseH * 0.32],
    [L.rBase * 0.92, L.baseH * 0.58],
    [L.rBase * 0.72, L.baseH * 0.88],
    [L.rBase * 0.54, L.baseH],
    [0, L.baseH]
  ], 16);

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 2.05, 0],
    [L.rPost * 1.95, L.collarH * 0.55],
    [L.rPost * 1.38, L.collarH],
    [0, L.collarH]
  ], 14);

  const postGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 1.06, 0],
    [L.rPost * 1.02, L.postH * 0.25],
    [L.rPost * 0.96, L.postH * 0.85],
    [L.rPost * 1.12, L.postH],
    [0, L.postH]
  ], 14);

  const bandGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 1.24, 0],
    [L.rPost * 1.26, 0.068 * S],
    [0, 0.068 * S]
  ], 14);

  const headGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.headW, L.headH, L.headW, 0.016 * S, 2, smoothVal)
  );
  const capGeo = makeLatheProfile([
    [0, 0],
    [L.headW * 0.48, 0],
    [L.headW * 0.45, L.capH * 0.55],
    [L.headW * 0.34, L.capH],
    [0, L.capH]
  ], 14);

  const footBumpGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.068 * S, L.baseH * 0.52, 0.044 * S, 0.008 * S, 1, 2.6)
  );
  const boltGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const slotGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.026 * S, L.tapeH + 0.018 * S, 0.044 * S, 0.006 * S, 1, 2.5)
  );
  const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 12);
  const clampGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.rPost * 2.55, 0.052 * S, L.rPost * 2.55, 0.010 * S, 1, 2.5)
  );

  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const px = sx * L.halfSpan;

    const baseMesh = markNamedPart(makeMesh(`stanchion_base_${sideTag}`, baseGeo, matRubber));
    baseMesh.position.set(px, 0, 0);
    animGroup.add(baseMesh);

    for (let bi = 0; bi < 4; bi++) {
      const ang = (bi * Math.PI) * 0.5 + Math.PI * 0.25;
      const bump = makeMesh(`stanchion_bumper_${sideTag}_${bi + 1}`, footBumpGeo, matPost);
      bump.position.set(
        px + Math.cos(ang) * (L.rBase * 0.88),
        L.baseH * 0.26,
        Math.sin(ang) * (L.rBase * 0.88)
      );
      bump.rotation.y = -ang + Math.PI * 0.5;
      animGroup.add(bump);

      const bolt = makeMesh(`stanchion_bolt_${sideTag}_${bi + 1}`, boltGeo, matSteel);
      bolt.position.set(
        px + Math.cos(ang) * (L.rBase * 0.56),
        L.baseH * 0.92,
        Math.sin(ang) * (L.rBase * 0.56)
      );
      animGroup.add(bolt);
    }

    const collar = makeMesh(`stanchion_collar_${sideTag}`, collarGeo, matSteel);
    collar.position.set(px, L.baseH - 0.008 * S, 0);
    animGroup.add(collar);

    const post = markNamedPart(makeMesh(`stanchion_post_${sideTag}`, postGeo, matPost));
    post.position.set(px, L.baseH - 0.010 * S, 0);
    animGroup.add(post);

    for (const [ri, ry] of [[1, L.baseH + L.postH * 0.24], [2, L.baseH + L.postH * 0.64]]) {
      const band = makeMesh(`stanchion_reflect_${sideTag}_${ri}`, bandGeo, matReflective);
      band.position.set(px, ry, 0);
      animGroup.add(band);
    }

    const head = markNamedPart(makeMesh(`stanchion_head_${sideTag}`, headGeo, matPost));
    head.position.set(px, L.tapeTopY, 0);
    animGroup.add(head);

    const cap = makeMesh(`stanchion_cap_${sideTag}`, capGeo, matSteel);
    cap.position.set(px, L.tapeTopY + L.headH * 0.5 - 0.006 * S, 0);
    animGroup.add(cap);

    for (const [slotTag, slotDir] of [['in', -sx], ['out', sx]]) {
      const slot = makeMesh(`stanchion_slot_${sideTag}_${slotTag}`, slotGeo, matSteel);
      slot.position.set(px + slotDir * (L.headW * 0.5 + 0.006 * S), L.tapeTopY, 0);
      animGroup.add(slot);

      const dRing = makeMesh(`stanchion_ring_${sideTag}_${slotTag}`, ringGeo, matSteel);
      dRing.position.set(px + slotDir * (L.headW * 0.5 + 0.018 * S), L.tapeTopY - L.headH * 0.36, 0);
      dRing.rotation.y = Math.PI * 0.5;
      animGroup.add(dRing);
    }

    const lowClamp = makeMesh(`stanchion_lower_clamp_${sideTag}`, clampGeo, matSteel);
    lowClamp.position.set(px, L.tapeLowY, 0);
    animGroup.add(lowClamp);
  }

  baseGeo.dispose();
  collarGeo.dispose();
  postGeo.dispose();
  bandGeo.dispose();
  headGeo.dispose();
  capGeo.dispose();
  footBumpGeo.dispose();
  boltGeo.dispose();
  slotGeo.dispose();
  ringGeo.dispose();
  clampGeo.dispose();

  // --- Bolted Precinct Warning Plaque on Left Stanchion ---
  const plaqueW = 0.22 * S;
  const plaqueH = 0.115 * S;
  const plaqueD = 0.018 * S;
  const plaqueY = L.baseH + L.postH * 0.72;
  const plaqueBracketGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.055 * S, 0.044 * S, 0.056 * S, 0.006 * S, 1, 2.5)
  );
  const plaqueBracket = makeMesh('police_plaque_bracket', plaqueBracketGeo, matSteel);
  plaqueBracket.position.set(-L.halfSpan, plaqueY, L.rPost + 0.014 * S);
  animGroup.add(plaqueBracket);
  plaqueBracketGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.008 * S, 1, 2.6)
  );
  const plaqueMesh = markNamedPart(makeMesh('police_plaque_plate', plaqueGeo, matPost));
  plaqueMesh.position.set(-L.halfSpan, plaqueY, L.rPost + 0.042 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  mountSurfaceDecal('police_plaque_front_decal', plaqueMesh, matPlaqueDecal, [plaqueW * 0.90, plaqueH * 0.86], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Warning Tape Ribbons (1 or 2 Rows) ---
  const buildTapeRow = (rowName, rowY, billowZ, waveSign) => {
    const ribbonGeo = makeSubdividedSheet(L.tapeSpanW, L.tapeH, L.tapeThick, {
      segX: 18,
      segY: 2,
      curveZ: billowZ,
      pleatAmp: 0.006 * S * waveSign,
      pleatCount: 2.0,
      centered: true
    });
    const ribbonMesh = markNamedPart(makeMesh(`tape_ribbon_${rowName}`, ribbonGeo, matTape));
    ribbonMesh.position.set(0, rowY, 0);
    animGroup.add(ribbonMesh);
    ribbonGeo.dispose();

    mountSurfaceDecal(`tape_decal_${rowName}_front`, ribbonMesh, matTapeDecal, [L.tapeSpanW * 0.92, L.tapeH * 0.94], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      conformToSurface: true,
      conformSegX: 16,
      conformSegY: 2,
      parent: animGroup
    });
    mountSurfaceDecal(`tape_decal_${rowName}_back`, ribbonMesh, matTapeDecal, [L.tapeSpanW * 0.92, L.tapeH * 0.94], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      conformToSurface: true,
      conformSegX: 16,
      conformSegY: 2,
      parent: animGroup
    });

    for (const [endTag, sx] of [['l', -1], ['r', 1]]) {
      const ex = sx * (L.tapeSpanW * 0.5 - 0.006 * S);
      const loopPts = [
        [ex, rowY + L.tapeH * 0.16, 0.008 * S],
        [ex + sx * 0.024 * S, rowY + L.tapeH * 0.08, 0.022 * S],
        [ex + sx * 0.026 * S, rowY - L.tapeH * 0.14, 0.006 * S],
        [ex + sx * 0.008 * S, rowY - L.tapeH * 0.48, -0.008 * S]
      ];
      const loopGeo = makeTaperedTube(loopPts, [0.011 * S, 0.012 * S, 0.010 * S, 0.006 * S], 10, 6, {
        profile: 'ribbon',
        aspect: 0.42,
        normalHint: [0, 0, 1]
      });
      const loopMesh = makeMesh(`tape_knot_${rowName}_${endTag}`, loopGeo, matTape);
      animGroup.add(loopMesh);
      loopGeo.dispose();
    }
  };

  buildTapeRow('upper', L.tapeTopY, 0.026 * S, 1);
  if (L.tapeRows >= 2) {
    buildTapeRow('lower', L.tapeLowY, -0.022 * S, -1);
  }

  // --- Optional Forensic Evidence Kit (Right Strobe Beacon + Floor Evidence Marker "01") ---
  if (L.hasEvidenceKit) {
    const beaconBaseY = L.tapeTopY + L.headH * 0.5 + L.capH - 0.008 * S;
    const mountGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 1.12, 0],
      [L.rBeacon * 1.06, L.beaconMountH * 0.65],
      [L.rBeacon * 0.94, L.beaconMountH],
      [0, L.beaconMountH]
    ], 14);
    const beaconMount = markNamedPart(makeMesh('beacon_mount', mountGeo, matRubber));
    beaconMount.position.set(L.halfSpan, beaconBaseY, 0);
    animGroup.add(beaconMount);
    mountGeo.dispose();

    const beaconPivot = markNamedPart(mountPivotAtLocal(
      'beacon_core',
      animGroup,
      [L.halfSpan, beaconBaseY + L.beaconMountH + L.beaconH * 0.40, 0],
      {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 45, spinAxis: 'y' }
      }
    ));

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeacon * 0.52, 0)));
    const coreMesh = markNamedPart(makeMesh('beacon_led_core', coreGeo, matBeaconCore, false));
    beaconPivot.add(coreMesh);
    coreGeo.dispose();

    const lensGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 0.92, 0],
      [L.rBeacon * 0.88, L.beaconH * 0.52],
      [L.rBeacon * 0.66, L.beaconH * 0.86],
      [L.rBeacon * 0.30, L.beaconH],
      [0, L.beaconH]
    ], 16);
    const lensMesh = markNamedPart(makeMesh('beacon_dome_lens', lensGeo, matBeaconGlass, false));
    lensMesh.position.set(L.halfSpan, beaconBaseY + L.beaconMountH - 0.006 * S, 0);
    animGroup.add(lensMesh);
    lensGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(L.rBeacon * 1.04, 0.0055 * S, 8, 16);
    const cageRing = makeMesh('beacon_cage_ring', cageRingGeo, matSteel);
    cageRing.rotation.x = Math.PI * 0.5;
    cageRing.position.set(L.halfSpan, beaconBaseY + L.beaconMountH + L.beaconH * 0.84, 0);
    animGroup.add(cageRing);
    cageRingGeo.dispose();

    for (let ci = 0; ci < 3; ci++) {
      const a = (ci * Math.PI * 2) / 3 + 0.35;
      const pA = [
        L.halfSpan + Math.cos(a) * L.rBeacon * 1.04,
        beaconBaseY + L.beaconMountH * 0.72,
        Math.sin(a) * L.rBeacon * 1.04
      ];
      const pB = [
        L.halfSpan + Math.cos(a) * L.rBeacon * 1.04,
        beaconBaseY + L.beaconMountH + L.beaconH * 0.84,
        Math.sin(a) * L.rBeacon * 1.04
      ];
      makeStrutBetween(`beacon_cage_strut_${ci + 1}`, pA, pB, 0.0052 * S, matSteel, {
        embed: 0.008 * S,
        radialSeg: 6,
        parent: animGroup
      });
    }

    // Numbered Forensic Evidence Tent Marker ("01") on floor with micro-tilt yaw
    const tentPts = [
      [-L.tentD * 0.5, 0],
      [-L.tentD * 0.34, 0],
      [0, L.tentH * 0.78],
      [L.tentD * 0.34, 0],
      [L.tentD * 0.5, 0],
      [0.012 * S, L.tentH],
      [-0.012 * S, L.tentH]
    ];
    const tentGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tentPts, L.tentW, 0.004 * S, {
      axis: 'x',
      cornerRadius: 0.005 * S,
      bevelSegments: 1
    }));
    const tentMesh = markNamedPart(makeMesh('evidence_marker_tent', tentGeo, matEvidence));
    const tentYaw = (rand() - 0.5) * 0.24 + 0.18;
    tentMesh.position.set(L.tentX, 0, L.tentZ);
    tentMesh.rotation.y = tentYaw;
    animGroup.add(tentMesh);
    tentGeo.dispose();

    const matEvidenceDecal = makeCanvasDecal('mat_evidence_num_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.evidence;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#171A20';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#171A20';
      ctx2d.font = '900 72px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('01', w * 0.5, h * 0.56, w - 28);
    }, { width: 128, height: 128, roughness: 0.46, metalness: 0.02 });

    mountSurfaceDecal('evidence_num_front', tentMesh, matEvidenceDecal, [L.tentW * 0.74, L.tentH * 0.68], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      alignToNormal: true,
      parent: animGroup
    });
    mountSurfaceDecal('evidence_num_back', tentMesh, matEvidenceDecal, [L.tentW * 0.74, L.tentH * 0.68], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      alignToNormal: true,
      parent: animGroup
    });

    // Forensic Photo Scale Ruler Bar resting flat beside the marker
    const rulerW = 0.18 * S;
    const rulerH = 0.010 * S;
    const rulerD = 0.036 * S;
    const rulerGeo = makeRoundedBox(rulerW, rulerH, rulerD, 0.002 * S, 1, 2.2);
    const rulerMesh = makeMesh('forensic_scale_bar', rulerGeo, matRubber);
    rulerMesh.position.set(L.tentX + 0.19 * S, rulerH * 0.5, L.tentZ + 0.04 * S);
    rulerMesh.rotation.y = -0.14;
    animGroup.add(rulerMesh);
    rulerGeo.dispose();

    const matRulerDecal = makeCanvasDecal('mat_forensic_ruler_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.fillRect(0, 0, w, h);
      const cells = 8;
      const cw = w / cells;
      ctx2d.fillStyle = '#171A20';
      for (let i = 0; i < cells; i += 2) {
        ctx2d.fillRect(i * cw, 0, cw, h * 0.55);
      }
      ctx2d.font = '700 18px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CM  10  20  30', w * 0.5, h * 0.78, w - 16);
    }, { width: 256, height: 64, roughness: 0.42, metalness: 0.02 });

    mountSurfaceDecal('forensic_scale_top_decal', rulerMesh, matRulerDecal, [rulerW * 0.94, rulerD * 0.88], {
      face: '+y',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });
  }

  // --- Sockets & Analytical Colliders ---
  addSocket('snap_left', animGroup, [-L.halfSpan - L.headW * 0.5, L.tapeTopY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pipe_port']
  });
  addSocket('snap_right', animGroup, [L.halfSpan + L.headW * 0.5, L.tapeTopY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pipe_port']
  });
  addSocket('top_stack', animGroup, [-L.halfSpan, L.tapeTopY + L.headH * 0.5 + L.capH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_barrier_bounds',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_stanchion_l',
    type: 'capsule',
    parentNode: animGroup,
    center: [-L.halfSpan, (L.baseH + L.postH) * 0.5, 0],
    radius: L.rBase * 0.75,
    height: L.baseH + L.postH,
    axis: 'y',
    layer: 'prop'
  });
  addCollider({
    name: 'col_stanchion_r',
    type: 'capsule',
    parentNode: animGroup,
    center: [L.halfSpan, (L.baseH + L.postH) * 0.5, 0],
    radius: L.rBase * 0.75,
    height: L.baseH + L.postH,
    axis: 'y',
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