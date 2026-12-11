// Asset: seal_embosser | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Mechanical desktop seal embosser with C-frame spine, hinged palm lever, sliding die plunger, and brass anvil.
export const meta = {
  id: 'seal_embosser',
  name: 'Desktop Seal Embosser',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.30,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'mechanical_press', 'interactive_lever', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'embosser', 'seal', 'stamp', 'notary', 'office', 'brass', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Brass anvil embossing bed for parchment slips, wax seals, or foil discs',
    top_stack: 'Top of ergonomic palm handle for resting small desk props',
    slot_1: 'Side deck tray anchor for spare foil seal packs or wax sticks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heritage_brass',
      options: ['heritage_brass', 'notary_emerald', 'obsidian_chrome']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameDepth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.54,
      step: 0.02
    },
    hasPaperGuide: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      label: 'Heritage Brass Embosser',
      values: { colorway: 'heritage_brass', accentColor: '', frameDepth: 0.44, hasPaperGuide: true, pressAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desk Press',
      values: { colorway: 'obsidian_chrome', accentColor: '', frameDepth: 0.36, hasPaperGuide: false, pressAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Notary Press',
      values: { colorway: 'notary_emerald', accentColor: '', frameDepth: 0.54, hasPaperGuide: true, pressAmount: 0.7, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Illuminated Archive Press',
      values: { colorway: 'obsidian_chrome', accentColor: '#00E5FF', frameDepth: 0.46, hasPaperGuide: true, pressAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Long-Reach Open Frame',
      values: { colorway: 'notary_emerald', accentColor: '#FF9E2C', frameDepth: 0.50, hasPaperGuide: false, pressAmount: 0.9, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'vintage_wax_seal_kit',
    'brass_notary_stamp',
    'antique_document_folio',
    'mechanical_desk_stapler'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['heritage_brass', 'notary_emerald', 'obsidian_chrome'], 'heritage_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameDepth = clamp(options.frameDepth, 0.36, 0.54, 0.44);
  const hasPaperGuide = options.hasPaperGuide !== undefined ? Boolean(options.hasPaperGuide) : true;
  const pressAmount = clamp(options.pressAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameDepth, hasPaperGuide, pressAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    heritage_brass:  { body: '#3B4048', brass: '#D4A24C', steel: '#B8C4D0', grip: '#8A4E2A', rubber: '#262A30', foil: '#E6B84C', gem: '#FF9E2C' },
    notary_emerald:  { body: '#275946', brass: '#DFB15B', steel: '#C2CDD8', grip: '#6E3B22', rubber: '#22262B', foil: '#D94352', gem: '#FF3B6B' },
    obsidian_chrome: { body: '#2A2F38', brass: '#9CA8B8', steel: '#CFD8E3', grip: '#8C2F39', rubber: '#1F2328', foil: '#D4A24C', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.heritage_brass;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const baseW = 0.24 * S;
  const baseD = frameDepth * S;
  const footH = 0.018 * S;
  const baseH = 0.054 * S;
  const deckH = 0.022 * S;
  const deckTopY = footH + baseH + deckH;
  const dieZ = baseD * 0.22;
  const rDie = 0.044 * S;
  const rFoot = 0.022 * S;
  const dieTopY = deckTopY + 0.046 * S;
  const throatGap = 0.034 * S;
  const upperDieRestBotY = dieTopY + throatGap;
  const plungerStroke = 0.028 * S;
  const headBotY = upperDieRestBotY + 0.056 * S;
  const archTopY = headBotY + 0.068 * S;
  const frameRearZ = -baseD * 0.38;
  const frameFrontZ = dieZ + 0.048 * S;
  const frameThickX = 0.064 * S;
  const leverHingeY = archTopY + 0.034 * S;
  const leverHingeZ = dieZ - 0.004 * S;
  const leverSpanZ = baseD * 0.62;
  const gripZ = -leverSpanZ;
  const gripTopY = 0.118 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, baseW, baseD, footH, baseH, deckH, deckTopY, dieZ, rDie, rFoot,
    dieTopY, throatGap, upperDieRestBotY, plungerStroke, headBotY, archTopY,
    frameRearZ, frameFrontZ, frameThickX, leverHingeY, leverHingeZ,
    leverSpanZ, gripZ, gripTopY, smooth
  });

  const matBody = makeMat('mat_embosser_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.35, hdrMetalness: 0.62,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_embosser_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_embosser_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
  });
  const matGrip = makeMat('mat_embosser_grip', 'wood_natural', {
    color: pal.grip, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood'
  });
  const matRubber = makeMat('mat_embosser_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matFoil = makeMat('mat_embosser_foil', 'cloth_accent', {
    color: pal.foil, roughness: 0.48, metalness: 0.24, hdrMetalness: 0.48
  });
  const matGem = makeMat('mat_embosser_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heritage_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_embosser_body) matByName.mat_embosser_body.color.set(p.body);
    if (matByName.mat_embosser_brass) matByName.mat_embosser_brass.color.set(p.brass);
    if (matByName.mat_embosser_steel) matByName.mat_embosser_steel.color.set(p.steel);
    if (matByName.mat_embosser_grip) matByName.mat_embosser_grip.color.set(p.grip);
    if (matByName.mat_embosser_rubber) matByName.mat_embosser_rubber.color.set(p.rubber);
    if (matByName.mat_embosser_foil) matByName.mat_embosser_foil.color.set(p.foil);
    if (matByName.mat_embosser_gem) {
      matByName.mat_embosser_gem.color.set(gHex);
      setDayEmissive(matByName.mat_embosser_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_embosser_gem, gHex, 1.35);
    }
  });

  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.014 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.92, taperAnchor: 'bottom'
  }));
  const baseMesh = markNamedPart(makeMesh('embosser_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.024 * S, L.deckH + 0.008 * S, L.baseD - 0.024 * S, 0.008 * S, {
    segments: 2, smoothness: L.smooth
  }));
  const deckMesh = markNamedPart(makeMesh('embosser_deck', deckGeo, matBody));
  deckMesh.position.set(0, L.footH + L.baseH + L.deckH * 0.5 - 0.004 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, 0.005 * S], [L.rFoot * 0.88, L.footH + 0.010 * S], [0, L.footH + 0.010 * S]
  ], 14);
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`embosser_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.39), 0, sz * (L.baseD * 0.39));
      animGroup.add(foot);

      const rivet = makeMesh(`embosser_deck_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseW * 0.38), L.deckTopY + 0.001 * S, sz * (L.baseD * 0.40));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();

  const nameplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.030 * S, 0.012 * S, 0.003 * S, { segments: 1, smoothness: 2.6 }));
  const nameplate = markNamedPart(makeMesh('embosser_nameplate', nameplateGeo, matBrass));
  nameplate.position.set(0, L.footH + L.baseH * 0.52, L.baseD * 0.5 - 0.001 * S);
  animGroup.add(nameplate);
  nameplateGeo.dispose();

  const matNameplateDecal = makeCanvasDecal('mat_embosser_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2115';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7DF9C';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OFFICIAL SEAL', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 64, roughness: 0.32, metalness: 0.30 });
  mountSurfaceDecal('embosser_nameplate_decal', nameplate, matNameplateDecal, [0.098 * S, 0.022 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const cFramePts = [
    [L.frameRearZ, L.deckTopY - 0.012 * S],
    [L.frameRearZ - 0.012 * S, L.deckTopY + 0.085 * S],
    [L.frameRearZ + 0.008 * S, L.archTopY - 0.018 * S],
    [L.frameRearZ + 0.065 * S, L.archTopY + 0.012 * S],
    [L.dieZ - 0.020 * S, L.archTopY + 0.016 * S],
    [L.frameFrontZ, L.archTopY - 0.006 * S],
    [L.frameFrontZ, L.headBotY],
    [L.dieZ - 0.044 * S, L.headBotY],
    [L.dieZ - 0.068 * S, L.headBotY + 0.018 * S],
    [L.frameRearZ + 0.115 * S, L.headBotY + 0.016 * S],
    [L.frameRearZ + 0.095 * S, L.deckTopY + 0.068 * S],
    [L.frameRearZ + 0.115 * S, L.deckTopY - 0.012 * S]
  ];
  const cFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cFramePts, L.frameThickX, 0.008 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const cFrameMesh = markNamedPart(makeMesh('embosser_c_frame', cFrameGeo, matBody));
  animGroup.add(cFrameMesh);
  cFrameGeo.dispose();

  const ribPts = [
    [L.frameRearZ + 0.012 * S, L.deckTopY + 0.010 * S],
    [L.frameRearZ + 0.004 * S, L.deckTopY + 0.090 * S],
    [L.frameRearZ + 0.022 * S, L.archTopY - 0.022 * S],
    [L.frameRearZ + 0.072 * S, L.archTopY - 0.002 * S],
    [L.dieZ - 0.025 * S, L.archTopY - 0.002 * S],
    [L.dieZ - 0.025 * S, L.archTopY - 0.022 * S],
    [L.frameRearZ + 0.080 * S, L.archTopY - 0.024 * S],
    [L.frameRearZ + 0.062 * S, L.deckTopY + 0.072 * S],
    [L.frameRearZ + 0.075 * S, L.deckTopY + 0.010 * S]
  ];
  const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 0.012 * S, 0.003 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`embosser_spine_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matBrass);
    rib.position.set(sx * (L.frameThickX * 0.5 + 0.004 * S), 0, 0);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const rearBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.082 * S, 0.016 * S, 0.006 * S, { segments: 1, smoothness: 2.5 }));
  const rearBadge = markNamedPart(makeMesh('embosser_rear_badge', rearBadgeGeo, matBrass));
  rearBadge.position.set(0, L.deckTopY + 0.092 * S, L.frameRearZ - 0.010 * S);
  animGroup.add(rearBadge);
  rearBadgeGeo.dispose();

  for (const ry of [L.deckTopY + 0.062 * S, L.deckTopY + 0.122 * S]) {
    const bolt = makeMesh(`embosser_rear_bolt_${ry > L.deckTopY + 0.09 * S ? 't' : 'b'}`, rivetGeo, matSteel);
    bolt.position.set(0, ry, L.frameRearZ - 0.018 * S);
    animGroup.add(bolt);
  }
  rivetGeo.dispose();

  const anvilGeo = makeLatheProfile([
    [0, -0.008 * S], [L.rDie * 1.18, -0.008 * S], [L.rDie * 1.14, 0.008 * S],
    [L.rDie * 0.88, 0.018 * S], [L.rDie * 0.94, 0.036 * S], [0, 0.036 * S]
  ], 20);
  const anvilMesh = markNamedPart(makeMesh('embosser_anvil_pedestal', anvilGeo, matBrass));
  anvilMesh.position.set(0, L.deckTopY, L.dieZ);
  animGroup.add(anvilMesh);
  anvilGeo.dispose();

  const lowerDieGeo = makeLatheProfile([
    [0, 0], [L.rDie, 0], [L.rDie, 0.011 * S], [L.rDie * 0.93, 0.014 * S], [0, 0.014 * S]
  ], 24);
  const lowerDie = markNamedPart(makeMesh('embosser_lower_die', lowerDieGeo, matBrass));
  lowerDie.position.set(0, L.deckTopY + 0.032 * S, L.dieZ);
  animGroup.add(lowerDie);
  lowerDieGeo.dispose();

  const matDieDecal = makeCanvasDecal('mat_embosser_die_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.45;
    ctx2d.fillStyle = '#B88732';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF2C2';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#6E4C14';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.62, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF2C2';
    ctx2d.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5 - Math.PI * 0.5;
      const rStar = i % 2 === 0 ? rad * 0.42 : rad * 0.18;
      const px = cx + Math.cos(a) * rStar;
      const py = cy + Math.sin(a) * rStar;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.48 });
  mountSurfaceDecal('embosser_die_crest', lowerDie, matDieDecal, [L.rDie * 1.72, L.rDie * 1.72], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const collarGeo = makeLatheProfile([
    [0, -0.008 * S], [0.032 * S, -0.008 * S], [0.034 * S, 0.006 * S],
    [0.028 * S, 0.018 * S], [0.028 * S, 0.082 * S], [0.034 * S, 0.090 * S], [0, 0.090 * S]
  ], 18);
  const headCollar = markNamedPart(makeMesh('embosser_head_collar', collarGeo, matBrass));
  headCollar.position.set(0, L.headBotY, L.dieZ);
  animGroup.add(headCollar);
  collarGeo.dispose();

  const statusBezelGeo = makeLatheProfile([
    [0, -0.004 * S], [0.016 * S, -0.004 * S], [0.016 * S, 0.008 * S], [0.011 * S, 0.011 * S], [0, 0.011 * S]
  ], 14);
  const statusBezel = makeMesh('embosser_status_bezel', statusBezelGeo, matBrass);
  statusBezel.rotation.x = Math.PI * 0.5;
  statusBezel.position.set(0, L.headBotY + 0.036 * S, L.frameFrontZ - 0.002 * S);
  animGroup.add(statusBezel);
  statusBezelGeo.dispose();

  const statusGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)));
  const statusGem = markNamedPart(makeMesh('embosser_status_gem', statusGemGeo, matGem, false));
  statusGem.position.set(0, L.headBotY + 0.036 * S, L.frameFrontZ + 0.009 * S);
  animGroup.add(statusGem);
  statusGemGeo.dispose();

  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.058 * S, 0.048 * S, 0.005 * S, { segments: 1, smoothness: 2.5 }));
  const capGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.015 * S, 0.010 * S], [0.010 * S, 0.015 * S], [0, 0.015 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const ear = makeMesh(`embosser_clevis_${sx > 0 ? 'l' : 'r'}`, clevisGeo, matBody);
    ear.position.set(sx * (L.frameThickX * 0.5 + 0.008 * S), L.archTopY + 0.022 * S, L.leverHingeZ);
    animGroup.add(ear);

    const cap = makeMesh(`embosser_hinge_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (L.frameThickX * 0.5 + 0.014 * S), L.leverHingeY, L.leverHingeZ);
    animGroup.add(cap);
  }
  clevisGeo.dispose();
  capGeo.dispose();

  const pinLen = L.frameThickX + 0.036 * S;
  const pinGeo = makeLatheProfile([
    [0, -pinLen * 0.5], [0.009 * S, -pinLen * 0.5], [0.009 * S, pinLen * 0.5], [0, pinLen * 0.5]
  ], 12);
  const hingePin = markNamedPart(makeMesh('embosser_hinge_pin', pinGeo, matSteel));
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.leverHingeY, L.leverHingeZ);
  animGroup.add(hingePin);
  pinGeo.dispose();

  const plungerPivot = markNamedPart(mountPivotAtLocal('plunger_pivot', animGroup, [0, L.headBotY, L.dieZ], {
    role: 'plunger_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.plungerStroke, 0] },
    defaultOpenRatio: pressAmount
  }));
  const plungerOffset = makeOffsetGroup(plungerPivot, 'plunger_press_offset', {
    pos: [0, -pressAmount * L.plungerStroke, 0]
  });

  const dieDropY = L.headBotY - L.upperDieRestBotY;
  const rRam = 0.015 * S;
  const ramGeo = makeLatheProfile([
    [0, -dieDropY + 0.010 * S], [rRam, -dieDropY + 0.010 * S],
    [rRam, 0.096 * S], [rRam * 0.78, 0.104 * S], [0, 0.104 * S]
  ], 16);
  const ramMesh = markNamedPart(makeMesh('embosser_plunger_ram', ramGeo, matSteel));
  plungerOffset.add(ramMesh);
  ramGeo.dispose();

  const springPts = [];
  const springTurns = 4.5;
  const springSteps = 34;
  const rSpring = 0.022 * S;
  const springBotY = -dieDropY + 0.018 * S;
  const springTopY = -0.004 * S;
  for (let i = 0; i <= springSteps; i++) {
    const t = i / springSteps;
    const ang = t * Math.PI * 2 * springTurns;
    springPts.push([Math.cos(ang) * rSpring, springBotY + t * (springTopY - springBotY), Math.sin(ang) * rSpring]);
  }
  const springGeo = makeTaperedTube(springPts, 0.0036 * S, 36, 7, { profile: 'round', capEnds: true });
  const springMesh = markNamedPart(makeMesh('embosser_return_spring', springGeo, matSteel));
  plungerOffset.add(springMesh);
  springGeo.dispose();

  const upperDieGeo = makeLatheProfile([
    [0, -dieDropY], [L.rDie * 0.92, -dieDropY], [L.rDie, -dieDropY + 0.005 * S],
    [L.rDie, -dieDropY + 0.015 * S], [L.rDie * 0.70, -dieDropY + 0.022 * S], [0, -dieDropY + 0.022 * S]
  ], 24);
  const upperDie = markNamedPart(makeMesh('embosser_upper_die', upperDieGeo, matBrass));
  plungerOffset.add(upperDie);
  upperDieGeo.dispose();

  const camKnobGeo = makeLatheProfile([
    [0, 0.096 * S], [0.022 * S, 0.096 * S], [0.024 * S, 0.106 * S], [0.020 * S, 0.114 * S], [0, 0.114 * S]
  ], 18);
  const camKnob = makeMesh('embosser_cam_knob', camKnobGeo, matBrass);
  plungerOffset.add(camKnob);
  camKnobGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.leverHingeY, L.leverHingeZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-24, 6] },
    defaultOpenRatio: pressAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_press_offset', {
    rot: [-pressAmount * 0.34, 0, 0]
  });

  const leverPts = [
    [0.032 * S, -0.014 * S],
    [0.036 * S, 0.016 * S],
    [-0.010 * S, 0.024 * S],
    [-L.leverSpanZ * 0.45, 0.064 * S],
    [-L.leverSpanZ + 0.024 * S, 0.092 * S],
    [-L.leverSpanZ + 0.018 * S, 0.068 * S],
    [-L.leverSpanZ * 0.45, 0.036 * S],
    [-0.014 * S, -0.018 * S]
  ];
  const leverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leverPts, 0.042 * S, 0.006 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const leverArm = markNamedPart(makeMesh('embosser_lever_arm', leverGeo, matBody));
  leverOffset.add(leverArm);
  leverGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.022 * S, 0.016 * S], [0.019 * S, 0.024 * S], [0, 0.024 * S]
  ], 16);
  const ferrule = makeMesh('embosser_grip_ferrule', ferruleGeo, matBrass);
  ferrule.rotation.x = -Math.PI * 0.42;
  ferrule.position.set(0, 0.076 * S, -L.leverSpanZ + 0.032 * S);
  leverOffset.add(ferrule);
  ferruleGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0.004 * S], [0.036 * S, 0.022 * S],
    [0.042 * S, 0.048 * S], [0.034 * S, 0.072 * S], [0.016 * S, 0.082 * S], [0, 0.084 * S]
  ], 20);
  const gripKnob = markNamedPart(makeMesh('embosser_grip_knob', gripGeo, matGrip));
  gripKnob.rotation.x = -Math.PI * 0.42;
  gripKnob.position.set(0, 0.080 * S, -L.leverSpanZ + 0.014 * S);
  leverOffset.add(gripKnob);
  gripGeo.dispose();

  const gripJewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
  const gripJewel = makeMesh('embosser_grip_jewel', gripJewelGeo, matGem, false);
  gripJewel.scale.set(1.1, 0.55, 1.1);
  gripJewel.position.set(0, 0.114 * S, -L.leverSpanZ - 0.024 * S);
  leverOffset.add(gripJewel);
  gripJewelGeo.dispose();

  if (hasPaperGuide) {
    const fenceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.78, 0.018 * S, 0.026 * S, 0.004 * S, { segments: 1, smoothness: 2.5 }));
    const fence = markNamedPart(makeMesh('embosser_paper_fence', fenceGeo, matSteel));
    fence.position.set(0, L.deckTopY + 0.008 * S, L.dieZ - L.rDie - 0.028 * S);
    animGroup.add(fence);
    fenceGeo.dispose();

    const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.68, 0.010 * S, 0.032 * S, 0.003 * S, { segments: 1, smoothness: 2.5 }));
    const lip = makeMesh('embosser_paper_lip', lipGeo, matBrass);
    lip.position.set(0, L.deckTopY + 0.004 * S, L.dieZ + L.rDie + 0.026 * S);
    animGroup.add(lip);
    lipGeo.dispose();

    const screwGeo = makeLatheProfile([
      [0, -0.004 * S], [0.006 * S, -0.004 * S], [0.006 * S, 0.012 * S],
      [0.012 * S, 0.014 * S], [0.012 * S, 0.022 * S], [0, 0.022 * S]
    ], 14);
    for (const sx of [-1, 1]) {
      const screw = makeMesh(`embosser_thumbscrew_${sx > 0 ? 'l' : 'r'}`, screwGeo, matBrass);
      screw.position.set(sx * (L.baseW * 0.30), L.deckTopY + 0.014 * S, L.dieZ - L.rDie - 0.028 * S);
      animGroup.add(screw);
    }
    screwGeo.dispose();

    const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.022 * S, 0.096 * S, 0.006 * S, { segments: 1, smoothness: 2.5 }));
    const tray = markNamedPart(makeMesh('embosser_foil_tray', trayGeo, matBrass));
    tray.position.set(L.baseW * 0.5 + 0.028 * S, L.footH + L.baseH * 0.42, L.dieZ * 0.35);
    animGroup.add(tray);
    trayGeo.dispose();

    const rFoil = 0.026 * S;
    const foilGeo = makeLatheProfile([
      [0, 0], [rFoil, 0], [rFoil, 0.016 * S], [rFoil * 0.92, 0.019 * S], [0, 0.019 * S]
    ], 18);
    const foilStack = makeMesh('embosser_foil_stack', foilGeo, matFoil);
    foilStack.position.set(L.baseW * 0.5 + 0.032 * S, L.footH + L.baseH * 0.42 + 0.009 * S, L.dieZ * 0.35);
    animGroup.add(foilStack);
    foilGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.dieTopY, L.dieZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', leverOffset, [0, L.gripTopY, L.gripZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.baseW * 0.5 + 0.032 * S, L.footH + L.baseH * 0.52, L.dieZ * 0.35], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_embosser_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_embosser_lever',
    type: 'box',
    parentNode: leverOffset,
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