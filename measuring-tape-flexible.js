// Asset: measuring_tape_flexible | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Coiled flexible tailor's measuring tape with skinned S-curve tail, brass aglets,
// embossed graduation ticks, optional velvet pin cushion hub, and stitched leather keeper.

export const meta = {
  id: 'measuring_tape_flexible',
  name: 'Flexible Measuring Tape',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_tabletop', 'crafting_tool', 'customizable_colorway'],
  sceneTags: ['tailor', 'sewing', 'measuring', 'tape', 'crafting', 'artisan', 'tool', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of tape coil or pin cushion hub for stacking small sewing notions',
    slot_1: 'Front measurement tip eyelet for hanging hooks or companion craft tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tailor_yellow',
      options: ['tailor_yellow', 'atelier_mint', 'ivory_linen']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coilTurns: {
      type: 'number',
      group: 'proportion',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasPinCushionHub: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasKeeperStrap: {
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
      label: 'Classic Tailor Yellow',
      values: { colorway: 'tailor_yellow', accentColor: '', coilTurns: 4, hasPinCushionHub: true, hasKeeperStrap: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Loose Coil',
      values: { colorway: 'ivory_linen', accentColor: '', coilTurns: 3, hasPinCushionHub: false, hasKeeperStrap: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Master Atelier Reel',
      values: { colorway: 'atelier_mint', accentColor: '', coilTurns: 5, hasPinCushionHub: true, hasKeeperStrap: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Late-Night Studio Tape',
      values: { colorway: 'tailor_yellow', accentColor: '#FF9E2C', coilTurns: 4, hasPinCushionHub: true, hasKeeperStrap: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Strapped Mint Ribbon',
      values: { colorway: 'atelier_mint', accentColor: '#FF3B6B', coilTurns: 5, hasPinCushionHub: false, hasKeeperStrap: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'tailor_shears_brass',
    'wooden_thread_spool_set',
    'sewing_pincushion_tomato',
    'tailor_chalk_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    registerJoint,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tailor_yellow', 'atelier_mint', 'ivory_linen'], 'tailor_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coilTurns = clampInt(options.coilTurns, 3, 5, 4);
  const hasPinCushionHub = options.hasPinCushionHub !== undefined ? Boolean(options.hasPinCushionHub) : true;
  const hasKeeperStrap = options.hasKeeperStrap !== undefined ? Boolean(options.hasKeeperStrap) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, coilTurns, hasPinCushionHub, hasKeeperStrap, nightMode, scale: scaleVal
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
    tailor_yellow: {
      tape: '#F5C83B', edge: '#D49A1C', ink: '#262A30', brass: '#D8A64A',
      steel: '#BCC7D4', leather: '#6E4224', wood: '#9C6B3F', velvet: '#C93B4B', bead: '#FF9E2C'
    },
    atelier_mint: {
      tape: '#6FD1B8', edge: '#3B9E86', ink: '#1F2A33', brass: '#D4A855',
      steel: '#C2CDD9', leather: '#5A3A28', wood: '#8B6240', velvet: '#E05A6D', bead: '#00E5FF'
    },
    ivory_linen: {
      tape: '#F2E6CE', edge: '#C7B08A', ink: '#2B2622', brass: '#C9963E',
      steel: '#B8C4D0', leather: '#7A4B2A', wood: '#8A5C36', velvet: '#2F6FD6', bead: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tailor_yellow;
  const beadHex = resolveHex(accentColor, pal.bead);

  const S = scaleVal;
  const tapeH = 0.072 * S;
  const tapeThick = 0.0095 * S;
  const turnGap = 0.0065 * S;
  const turnPitch = tapeThick + turnGap;
  const rInner = 0.078 * S;
  const rOuter = rInner + turnPitch * coilTurns;
  const midY = tapeH * 0.5;
  const coilCx = -0.048 * S;
  const coilCz = -0.048 * S;
  const exitX = coilCx + rOuter;
  const exitZ = coilCz;
  const rHub = rInner - tapeThick * 0.5 - 0.006 * S;
  const hubWoodH = tapeH * 0.88;
  const smoothVal = roleProfile ? roleProfile.smoothness : 2.35;

  const L = strictLayout({
    S, coilTurns, hasPinCushionHub, hasKeeperStrap,
    tapeH, tapeThick, turnGap, turnPitch, rInner, rOuter, midY,
    coilCx, coilCz, exitX, exitZ, rHub, hubWoodH, smoothVal
  });

  const matTape = makeMat('mat_tape_body', 'primary_surface', {
    color: pal.tape, roughness: 0.44, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.35
  });
  const matTapeEdge = makeMat('mat_tape_edge', 'secondary_trim', {
    color: pal.edge, roughness: 0.54, metalness: 0.02
  });
  const matInk = makeMat('mat_ruler_ink', 'secondary_trim', {
    color: pal.ink, roughness: 0.84, metalness: 0.02
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_steel_pin', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_leather_keeper', 'wood_natural', {
    color: pal.leather, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'leather', normalScale: 0.45
  });
  const matWood = makeMat('mat_spool_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matVelvet = makeMat('mat_pincushion_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.5
  });
  const matBead = makeMat('mat_pin_bead', 'emissive_core', {
    color: beadHex, roughness: 0.12, metalness: 0.12,
    emissive: beadHex, emissiveIntensity: nightMode ? 1.25 : 0.12,
    dayEmissive: beadHex, dayEmissiveIntensity: 0.12,
    nightEmissive: beadHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tailor_yellow;
    const bHex = rHex(applied.accentColor, p.bead);
    if (matByName.mat_tape_body) matByName.mat_tape_body.color.set(p.tape);
    if (matByName.mat_tape_edge) matByName.mat_tape_edge.color.set(p.edge);
    if (matByName.mat_ruler_ink) matByName.mat_ruler_ink.color.set(p.ink);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_steel_pin) matByName.mat_steel_pin.color.set(p.steel);
    if (matByName.mat_leather_keeper) matByName.mat_leather_keeper.color.set(p.leather);
    if (matByName.mat_spool_wood) matByName.mat_spool_wood.color.set(p.wood);
    if (matByName.mat_pincushion_velvet) matByName.mat_pincushion_velvet.color.set(p.velvet);
    if (matByName.mat_pin_bead) {
      matByName.mat_pin_bead.color.set(bHex);
      setDayEmissive(matByName.mat_pin_bead, bHex, 0.12);
      setNightEmissive(matByName.mat_pin_bead, bHex, 1.25);
    }
  });

  // 1. Primary Coiled Flexible Tape Roll (Archimedes Spiral)
  const coilPts = [];
  const coilSamples = L.coilTurns * 26;
  const thetaMax = L.coilTurns * Math.PI * 2;
  for (let i = 0; i <= coilSamples; i++) {
    const u = i / coilSamples;
    const theta = u * thetaMax;
    const rCur = L.rInner + L.turnPitch * (theta / (Math.PI * 2));
    coilPts.push([
      L.coilCx + rCur * Math.cos(theta),
      L.midY,
      L.coilCz + rCur * Math.sin(theta)
    ]);
  }
  const tapeAspect = L.tapeH / L.tapeThick;
  const coilGeo = makeTaperedTube(coilPts, L.tapeThick * 0.5, coilSamples, 8, {
    profile: 'rect',
    aspect: tapeAspect,
    squareness: 0.72,
    normalHint: [0, 1, 0],
    capEnds: true
  });
  const coilMesh = markNamedPart(makeMesh('tape_coil_roll', coilGeo, matTape));
  animGroup.add(coilMesh);
  coilGeo.dispose();

  // Inner start-tip brass ferrule tucked cleanly at theta = 0
  const innerAgletGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.tapeThick + 0.004 * S, L.tapeH + 0.004 * S, 0.022 * S, 0.003 * S, 1, 2.4
  ));
  const innerAglet = markNamedPart(makeMesh('tape_inner_aglet', innerAgletGeo, matBrass));
  innerAglet.position.set(L.coilCx + L.rInner, L.midY, L.coilCz + 0.004 * S);
  animGroup.add(innerAglet);
  innerAgletGeo.dispose();

  const innerRivetGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);
  const innerRivet = makeMesh('tape_inner_rivet', innerRivetGeo, matBrass);
  innerRivet.position.set(L.coilCx + L.rInner - (L.tapeThick * 0.5 + 0.002 * S), L.midY, L.coilCz + 0.004 * S);
  animGroup.add(innerRivet);
  innerRivetGeo.dispose();

  // Outer-turn top stitched edge piping for crisp 4-view readability
  const edgePts = [];
  const edgeSamples = 32;
  const edgeStartTheta = (L.coilTurns - 1.0) * Math.PI * 2;
  for (let i = 0; i <= edgeSamples; i++) {
    const theta = edgeStartTheta + (i / edgeSamples) * Math.PI * 2;
    const rCur = L.rInner + L.turnPitch * (theta / (Math.PI * 2));
    edgePts.push([
      L.coilCx + rCur * Math.cos(theta),
      L.tapeH - 0.0012 * S,
      L.coilCz + rCur * Math.sin(theta)
    ]);
  }
  const edgeTrimGeo = makeTaperedTube(edgePts, 0.0032 * S, edgeSamples, 6, {
    profile: 'round',
    normalHint: [0, 1, 0],
    capEnds: true
  });
  const edgeTrimMesh = makeMesh('tape_outer_rim_piping', edgeTrimGeo, matTapeEdge);
  animGroup.add(edgeTrimMesh);
  edgeTrimGeo.dispose();

  // 2. Unrolled Flexible S-Curve Tail (Skinned 4-Bone Chain)
  const tailPts = [
    [L.exitX, L.midY, L.exitZ - 0.006 * S],
    [L.exitX + 0.018 * S, L.midY, L.exitZ + L.rOuter * 0.68],
    [L.exitX - L.rOuter * 0.28, L.midY, L.exitZ + L.rOuter * 1.38],
    [L.exitX - L.rOuter * 1.15, L.midY, L.exitZ + L.rOuter * 1.62],
    [L.exitX - L.rOuter * 1.88, L.midY, L.exitZ + L.rOuter * 1.36]
  ];
  const tailRig = makeSkinnedTube('tape_tail_ribbon', tailPts, L.tapeThick * 0.5, matTape, {
    boneCount: 4,
    bonePrefix: 'tape_tail',
    parent: animGroup,
    pinRoot: true,
    tubularSeg: 36,
    radialSeg: 8,
    profile: 'rect',
    aspect: tapeAspect,
    normalHint: [0, 1, 0]
  });
  markNamedPart(tailRig.mesh);

  for (let bi = 0; bi < tailRig.bones.length; bi++) {
    registerJoint(tailRig.bones[bi], {
      role: 'tape_flex',
      kind: 'skinned_bone',
      order: 'XYZ',
      axes: ['y', 'z'],
      limitsDeg: { y: [-24, 24], z: [-12, 12] }
    });
  }

  // Brass End-Tip Aglet + Twin Rivets + Hanging Eyelet mounted on tipBone
  const tipYaw = Math.atan2(tailRig.tipTangent[0], tailRig.tipTangent[2]);
  const tipAgletGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.tapeThick + 0.005 * S, L.tapeH + 0.005 * S, 0.032 * S, 0.0035 * S, 1, 2.4
  ));
  const tipAglet = markNamedPart(makeMesh('tape_tip_aglet', tipAgletGeo, matBrass));
  tipAglet.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2]);
  tipAglet.rotation.y = tipYaw;
  tailRig.tipBone.add(tipAglet);
  tipAgletGeo.dispose();

  const tipRivetGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);
  for (const [rIdx, sx] of [[1, -1], [2, 1]]) {
    const tr = makeMesh(`tape_tip_rivet_${rIdx}`, tipRivetGeo, matBrass);
    tr.position.set(sx * (L.tapeThick * 0.5 + 0.0022 * S), 0, -0.002 * S);
    tipAglet.add(tr);
  }
  tipRivetGeo.dispose();

  const tipEyeletGeo = new THREE.TorusGeometry(0.011 * S, 0.0034 * S, 8, 14);
  const tipEyelet = markNamedPart(makeMesh('tape_tip_eyelet', tipEyeletGeo, matBrass));
  tipEyelet.rotation.y = Math.PI * 0.5;
  tipEyelet.position.set(0, 0, 0.022 * S);
  tipAglet.add(tipEyelet);
  tipEyeletGeo.dispose();

  // 3. Sliding Brass Measurement Marker Clip mounted on first flexible bone
  const markerClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.tapeThick + 0.010 * S, L.tapeH + 0.014 * S, 0.026 * S, 0.004 * S, 1, 2.5
  ));
  const markerClip = markNamedPart(makeMesh('marker_clip_body', markerClipGeo, matBrass));
  const b0 = tailRig.bones[0];
  const b1 = tailRig.bones[1];
  const clipYaw = Math.atan2(b1.position.x, b1.position.z);
  markerClip.position.set(b1.position.x * 0.62, b1.position.y * 0.62 + 0.004 * S, b1.position.z * 0.62);
  markerClip.rotation.y = clipYaw;
  b0.add(markerClip);
  markerClipGeo.dispose();

  const clipJawGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.tapeThick + 0.016 * S, 0.014 * S, 0.022 * S, 0.003 * S, 1, 2.4
  ));
  const clipJaw = makeMesh('marker_clip_jaw', clipJawGeo, matBrass);
  clipJaw.position.set(0, L.tapeH * 0.5 + 0.008 * S, 0);
  markerClip.add(clipJaw);
  clipJawGeo.dispose();

  const clipBeadGeo = new THREE.SphereGeometry(0.0085 * S, 10, 8);
  const clipBead = markNamedPart(makeMesh('marker_clip_bead', clipBeadGeo, matBead, false));
  clipBead.position.set(0, L.tapeH * 0.5 + 0.018 * S, 0);
  markerClip.add(clipBead);
  clipBeadGeo.dispose();

  // 4. Physical Embossed Ruler Graduation Ticks along outer coil turn
  const tickShortGeo = makeRoundedBox(0.0038 * S, L.tapeH * 0.34, 0.0046 * S, 0.001 * S, 1, 2.0);
  const tickTallGeo = makeRoundedBox(0.0042 * S, L.tapeH * 0.54, 0.0056 * S, 0.001 * S, 1, 2.0);
  const tickCount = 14;
  for (let ti = 0; ti < tickCount; ti++) {
    const frac = (ti + 0.5) / tickCount;
    const theta = (L.coilTurns - 0.88 + frac * 0.80) * Math.PI * 2;
    const rCur = L.rInner + L.turnPitch * (theta / (Math.PI * 2)) + L.tapeThick * 0.5 + 0.0012 * S;
    const isMajor = ti % 2 === 0;
    const tH = isMajor ? L.tapeH * 0.54 : L.tapeH * 0.34;
    const tick = makeMesh(`coil_tick_${ti + 1}`, isMajor ? tickTallGeo : tickShortGeo, matInk, false);
    tick.position.set(
      L.coilCx + rCur * Math.cos(theta),
      L.tapeH - tH * 0.5 - 0.003 * S,
      L.coilCz + rCur * Math.sin(theta)
    );
    tick.rotation.y = -theta;
    animGroup.add(tick);
  }
  tickShortGeo.dispose();
  tickTallGeo.dispose();

  // 5. Inner Wooden Winding Spool Core + Optional Velvet Pin Cushion Hub
  const spoolLathePts = [
    [0, 0],
    [L.rHub * 0.96, 0],
    [L.rHub, 0.008 * S],
    [L.rHub * 0.86, 0.016 * S],
    [L.rHub * 0.86, L.hubWoodH - 0.016 * S],
    [L.rHub, L.hubWoodH - 0.008 * S],
    [L.rHub * 0.94, L.hubWoodH],
    [0, L.hubWoodH]
  ];
  const spoolGeo = makeLatheProfile(spoolLathePts, 24, null, 35);
  const spoolMesh = markNamedPart(makeMesh('spool_inner_core', spoolGeo, matWood));
  spoolMesh.position.set(L.coilCx, 0, L.coilCz);
  animGroup.add(spoolMesh);
  spoolGeo.dispose();

  const collarGeo = new THREE.TorusGeometry(L.rHub * 0.84, 0.0065 * S, 8, 22);
  const collarMesh = makeMesh('spool_brass_collar', collarGeo, matBrass);
  collarMesh.rotation.x = Math.PI * 0.5;
  collarMesh.position.set(L.coilCx, L.hubWoodH, L.coilCz);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  if (L.hasPinCushionHub) {
    const cushionGeo = makeSmoothBlob(L.rHub * 0.86, {
      wSeg: 16, hSeg: 10, amp: 0.05, freq: 3.2, scaleX: 1.0, scaleY: 0.68, scaleZ: 1.0, seed: 19
    });
    const cushionMesh = markNamedPart(makeMesh('hub_pincushion_dome', cushionGeo, matVelvet));
    cushionMesh.position.set(L.coilCx, L.hubWoodH + 0.016 * S, L.coilCz);
    animGroup.add(cushionMesh);
    cushionGeo.dispose();

    const pinShaftGeo = new THREE.CylinderGeometry(0.0018 * S, 0.0014 * S, 0.054 * S, 6);
    const pinHeadGeo = new THREE.SphereGeometry(0.0082 * S, 10, 8);
    const pinSpecs = [
      [1, -0.018, 0.012, 0.24, -0.22],
      [2, 0.020, 0.010, -0.18, 0.28],
      [3, -0.008, -0.022, -0.26, -0.14],
      [4, 0.016, -0.016, 0.22, 0.19]
    ];
    for (const [pIdx, px, pz, rx, rz] of pinSpecs) {
      const jitterX = (rand() - 0.5) * 0.06;
      const jitterZ = (rand() - 0.5) * 0.06;
      const shaft = makeMesh(`tailor_pin_shaft_${pIdx}`, pinShaftGeo, matSteel);
      shaft.position.set(L.coilCx + px * S, L.hubWoodH + 0.042 * S, L.coilCz + pz * S);
      shaft.rotation.set(rx + jitterX, 0, rz + jitterZ);
      animGroup.add(shaft);

      const head = makeMesh(`tailor_pin_head_${pIdx}`, pinHeadGeo, matBead, false);
      head.position.set(0, 0.028 * S, 0);
      shaft.add(head);
    }
    pinShaftGeo.dispose();
    pinHeadGeo.dispose();
  } else {
    const capGeo = makeRoundedBox(L.rHub * 1.15, 0.012 * S, L.rHub * 1.15, 0.004 * S, 1, L.smoothVal);
    const capMesh = markNamedPart(makeMesh('spool_top_cap', capGeo, matBrass));
    capMesh.position.set(L.coilCx, L.hubWoodH + 0.004 * S, L.coilCz);
    animGroup.add(capMesh);
    capGeo.dispose();

    const matMedallion = makeCanvasDecal('mat_spool_medallion', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2A231D';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#E0B253';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFF4D6';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('150 CM', w * 0.5, h * 0.44, w * 0.68);
      ctx2d.fillStyle = '#E0B253';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('ATELIER', w * 0.5, h * 0.66, w * 0.62);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.25 });

    mountSurfaceDecal('spool_medallion_decal', capMesh, matMedallion, [L.rHub * 0.98, L.rHub * 0.98], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 6. Optional Stitched Leather Snap-Button Keeper Strap (Rear-Left of Coil)
  if (L.hasKeeperStrap) {
    const strapAngle = Math.PI * 1.18;
    const strapCenterR = (L.rInner + L.rOuter) * 0.5;
    const strapRadialLen = (L.rOuter - L.rInner) + L.tapeThick + 0.024 * S;
    const strapW = 0.044 * S;
    const strapH = L.tapeH + 0.016 * S;

    const strapLoopGeo = makeBeveledExtrude(
      [
        [-strapRadialLen * 0.5, -strapH * 0.5],
        [strapRadialLen * 0.5, -strapH * 0.5],
        [strapRadialLen * 0.5, strapH * 0.5],
        [-strapRadialLen * 0.5, strapH * 0.5]
      ],
      strapW, 0.0045 * S, { axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 2 }
    );
    const strapMesh = markNamedPart(makeMesh('keeper_leather_strap', strapLoopGeo, matLeather));
    strapMesh.position.set(
      L.coilCx + strapCenterR * Math.cos(strapAngle),
      L.midY + 0.004 * S,
      L.coilCz + strapCenterR * Math.sin(strapAngle)
    );
    strapMesh.rotation.y = -strapAngle;
    animGroup.add(strapMesh);
    strapLoopGeo.dispose();

    const snapCapGeo = bakeConvexEdgeHighlight(makeLatheProfile(
      [[0, 0], [0.014 * S, 0], [0.015 * S, 0.004 * S], [0.012 * S, 0.009 * S], [0, 0.010 * S]],
      16, null, 35
    ));
    const snapCap = markNamedPart(makeMesh('keeper_snap_button', snapCapGeo, matBrass));
    snapCap.position.set(strapRadialLen * 0.12, strapH * 0.5 + 0.002 * S, 0);
    strapMesh.add(snapCap);
    snapCapGeo.dispose();

    const matStrapBadge = makeCanvasDecal('mat_keeper_badge', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#4A2B16';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D8A64A';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF3D6';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('150CM · 60IN', w * 0.5, h * 0.5, w - 28);
    }, { width: 256, height: 96, roughness: 0.52, metalness: 0.14 });

    mountSurfaceDecal('keeper_scale_decal', strapMesh, matStrapBadge, [strapRadialLen * 0.62, strapW * 0.64], {
      face: '+y',
      offsetUV: [-strapRadialLen * 0.14, 0],
      surfaceOffset: 0.0045 * S,
      parent: strapMesh
    });
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [
    L.coilCx,
    L.hasPinCushionHub ? L.hubWoodH + 0.068 * S : L.tapeH + 0.012 * S,
    L.coilCz
  ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addSocket('slot_1', tipAglet, [0, 0, 0.032 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_measuring_tape',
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