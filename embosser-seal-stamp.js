// Asset: embosser_seal_stamp | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Desktop cast-iron & brass notary embosser seal stamp with articulated lever press, prismatic plunger, engraved seal die, and optional parchment tray.

export const meta = {
  id: 'embosser_seal_stamp',
  name: 'Embosser Seal Stamp',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'interactive_lever', 'desk_stationery', 'customizable_colorway'],
  sceneTags: ['embosser', 'seal', 'stamp', 'notary', 'office', 'retro_tech', 'desk', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of brass embossing die anvil for documents, wax wafers, or foil seals',
    top_stack: 'Flat top crown of the cast-iron yoke for stacking small desk trinkets',
    slot_1: 'Front lever handle tip for interaction signifiers or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heritage_enamel',
      options: ['heritage_enamel', 'royal_brass', 'midnight_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    leverLength: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.44,
      step: 0.02
    },
    hasDocumentTray: {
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
      label: 'Heritage Enamel Press',
      values: { colorway: 'heritage_enamel', accentColor: '', leverLength: 0.36, hasDocumentTray: true, pressAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pocket Press',
      values: { colorway: 'midnight_slate', accentColor: '', leverLength: 0.28, hasDocumentTray: false, pressAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Royal Notary Press',
      values: { colorway: 'royal_brass', accentColor: '', leverLength: 0.44, hasDocumentTray: true, pressAmount: 0.8, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Illuminated Archive Press',
      values: { colorway: 'midnight_slate', accentColor: '#FF9E2C', leverLength: 0.38, hasDocumentTray: true, pressAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Long-Arm Bare Press',
      values: { colorway: 'royal_brass', accentColor: '#00E5FF', leverLength: 0.42, hasDocumentTray: false, pressAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'brass_wax_seal_kit',
    'vintage_desk_inkwell',
    'wooden_document_inbox',
    'mechanical_date_stamper'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeCogPoints, makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['heritage_enamel', 'royal_brass', 'midnight_slate'], 'heritage_enamel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const leverLength = clamp(options.leverLength, 0.28, 0.44, 0.36);
  const hasDocumentTray = options.hasDocumentTray !== undefined ? Boolean(options.hasDocumentTray) : true;
  const pressAmount = clamp(options.pressAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, leverLength, hasDocumentTray, pressAmount, nightMode, scale: scaleVal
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
    heritage_enamel: {
      enamel: '#26463B',
      iron: '#3A414A',
      brass: '#D4A24C',
      steel: '#B8C4D0',
      wood: '#7A4728',
      rubber: '#2B3038',
      parchment: '#F4EBD6',
      jewel: '#C93B4B'
    },
    royal_brass: {
      enamel: '#6B242E',
      iron: '#3F3430',
      brass: '#E0B24C',
      steel: '#C5CDD6',
      wood: '#5A321C',
      rubber: '#2E2A2A',
      parchment: '#FFF6E5',
      jewel: '#FF9E2C'
    },
    midnight_slate: {
      enamel: '#2E394A',
      iron: '#242A33',
      brass: '#C99B49',
      steel: '#B4C2D0',
      wood: '#6E4726',
      rubber: '#20242B',
      parchment: '#EDE6D6',
      jewel: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.heritage_enamel;
  const jewelHex = resolveHex(accentColor, pal.jewel);

  const S = scaleVal;
  const baseW = 0.24 * S;
  const baseD = 0.36 * S;
  const footH = 0.018 * S;
  const plinthH = 0.052 * S;
  const deckTopY = footH + plinthH;
  const anvilZ = 0.095 * S;
  const anvilH = 0.046 * S;
  const dieThick = 0.014 * S;
  const dieTopY = deckTopY + anvilH + dieThick;
  const rAnvil = 0.056 * S;
  const rDie = 0.044 * S;
  const yokeW = 0.074 * S;
  const yokeNoseBotY = deckTopY + 0.158 * S;
  const yokeNoseTopY = deckTopY + 0.212 * S;
  const yokeCrownY = deckTopY + 0.238 * S;
  const trunnionZ = -0.075 * S;
  const trunnionY = yokeCrownY + 0.024 * S;
  const plungerRestY = deckTopY + 0.242 * S;
  const plungerTravel = 0.026 * S;
  const leverLen = leverLength * S;
  const handleTipY = 0.054 * S;
  const rGrip = 0.024 * S;
  const rFoot = 0.022 * S;
  const rBolt = 0.011 * S;
  const rPlunger = 0.014 * S;
  const rSpring = 0.021 * S;
  const rSpareDie = 0.026 * S;
  const rJewel = 0.016 * S;

  const L = strictLayout({
    S, baseW, baseD, footH, plinthH, deckTopY,
    anvilZ, anvilH, dieThick, dieTopY, rAnvil, rDie,
    yokeW, yokeNoseBotY, yokeNoseTopY, yokeCrownY,
    trunnionZ, trunnionY, plungerRestY, plungerTravel,
    leverLen, handleTipY, rGrip, rFoot, rBolt, rPlunger, rSpring, rSpareDie, rJewel
  });

  const matEnamel = makeMat('mat_embosser_enamel', 'primary_surface', {
    color: pal.enamel,
    roughness: 0.44,
    metalness: 0.14,
    hdrMetalness: 0.35,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_embosser_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_embosser_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microKind: 'metal'
  });
  const matSteel = makeMat('mat_embosser_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microKind: 'metal'
  });
  const matWoodGrip = makeMat('mat_embosser_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    microKind: 'wood'
  });
  const matRubber = makeMat('mat_embosser_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matParchment = makeMat('mat_embosser_parchment', 'cloth_accent', {
    color: pal.parchment,
    roughness: 0.86,
    metalness: 0.0,
    microKind: 'cloth'
  });
  const matJewel = makeMat('mat_embosser_jewel', 'emissive_core', {
    color: jewelHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: jewelHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: jewelHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: jewelHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heritage_enamel;
    const jHex = rHex(applied.accentColor, p.jewel);
    if (matByName.mat_embosser_enamel) matByName.mat_embosser_enamel.color.set(p.enamel);
    if (matByName.mat_embosser_iron) matByName.mat_embosser_iron.color.set(p.iron);
    if (matByName.mat_embosser_brass) matByName.mat_embosser_brass.color.set(p.brass);
    if (matByName.mat_embosser_steel) matByName.mat_embosser_steel.color.set(p.steel);
    if (matByName.mat_embosser_wood) matByName.mat_embosser_wood.color.set(p.wood);
    if (matByName.mat_embosser_rubber) matByName.mat_embosser_rubber.color.set(p.rubber);
    if (matByName.mat_embosser_parchment) matByName.mat_embosser_parchment.color.set(p.parchment);
    if (matByName.mat_embosser_jewel) {
      matByName.mat_embosser_jewel.color.set(jHex);
      setDayEmissive(matByName.mat_embosser_jewel, jHex, 0.16);
      setNightEmissive(matByName.mat_embosser_jewel, jHex, 1.35);
    }
  });

  // 1. Primary Base Plinth & Anti-Slip Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.plinthH, L.baseD, 0.016 * S, {
    segments: 2, smoothness: 2.35, taper: 0.91
  }));
  const plinthMesh = markNamedPart(makeMesh('embosser_base_plinth', plinthGeo, matEnamel));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const deckPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.84, 0.012 * S, L.baseD * 0.86, 0.005 * S, {
    segments: 2, smoothness: 2.4
  }));
  const deckPad = markNamedPart(makeMesh('embosser_base_deck', deckPadGeo, matIron));
  deckPad.position.set(0, L.deckTopY + 0.003 * S, 0);
  animGroup.add(deckPad);
  deckPadGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 0.94, L.footH * 0.55],
    [L.rFoot * 0.78, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 14);
  const boltGeo = makeLatheProfile([
    [0, 0],
    [L.rBolt, 0],
    [L.rBolt, 0.006 * S],
    [L.rBolt * 0.72, 0.011 * S],
    [0, 0.011 * S]
  ], 8);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.baseW * 0.5 - 0.036 * S);
      const fz = sz * (L.baseD * 0.5 - 0.038 * S);
      const foot = makeMesh(`embosser_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);

      const bolt = makeMesh(`base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.baseW * 0.36), L.deckTopY + 0.006 * S, sz * (L.baseD * 0.37));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  boltGeo.dispose();

  // 2. Sculpted Cast-Iron C-Frame Yoke Spine + Side Ribs + Rear Adjustment Knob
  const yokeProfile = [
    [-0.145 * S, L.deckTopY - 0.012 * S],
    [-0.032 * S, L.deckTopY - 0.012 * S],
    [-0.032 * S, L.deckTopY + 0.130 * S],
    [0.028 * S, L.yokeNoseBotY],
    [0.134 * S, L.yokeNoseBotY],
    [0.134 * S, L.yokeNoseTopY],
    [0.042 * S, L.yokeCrownY],
    [-0.098 * S, L.yokeCrownY],
    [-0.145 * S, L.deckTopY + 0.205 * S]
  ];
  const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokeProfile, L.yokeW, 0.010 * S, {
    axis: 'x', cornerRadius: 0.016 * S, cornerSegments: 3, bevelSegments: 2
  }));
  const yokeMesh = markNamedPart(makeMesh('embosser_yoke_spine', yokeGeo, matEnamel));
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  const ribProfile = [
    [-0.128 * S, L.deckTopY + 0.012 * S],
    [-0.056 * S, L.deckTopY + 0.012 * S],
    [-0.056 * S, L.deckTopY + 0.155 * S],
    [0.015 * S, L.yokeCrownY - 0.022 * S],
    [-0.092 * S, L.yokeCrownY - 0.022 * S],
    [-0.128 * S, L.deckTopY + 0.188 * S]
  ];
  const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribProfile, 0.014 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.010 * S, cornerSegments: 2, bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`yoke_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matBrass);
    rib.position.set(sx * (L.yokeW * 0.5 + 0.004 * S), 0, 0);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.026 * S, -0.024 * S],
    [0.026 * S, -0.024 * S],
    [0.020 * S, 0.022 * S],
    [0, 0.032 * S],
    [-0.020 * S, 0.022 * S]
  ], 0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const ear = makeMesh(`trunnion_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matIron);
    ear.position.set(sx * 0.028 * S, L.trunnionY - 0.006 * S, L.trunnionZ);
    animGroup.add(ear);
  }
  earGeo.dispose();

  const crownBadgeGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.026 * S, 0.008 * S],
    [0.020 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 18);
  const crownBadge = makeMesh('yoke_crown_medallion', crownBadgeGeo, matBrass);
  crownBadge.position.set(0, L.yokeCrownY - 0.002 * S, 0.008 * S);
  animGroup.add(crownBadge);
  crownBadgeGeo.dispose();

  // Rear Tension Thumbscrew & Maker's Nameplate (Back-3/4 Polish)
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.038 * S, 0.012 * S, 0.004 * S, {
    segments: 1, smoothness: 2.5
  }));
  const rearPlate = markNamedPart(makeMesh('yoke_rear_plate', rearPlateGeo, matBrass));
  rearPlate.position.set(0, L.deckTopY + 0.072 * S, -0.146 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matMakerDecal = makeCanvasDecal('mat_embosser_maker_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D080';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OFFICIAL SEAL', w * 0.5, h * 0.36, w - 32);
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillStyle = '#E5C67A';
    ctx2d.fillText('PRESS NO. 01', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 112, roughness: 0.30, metalness: 0.38 });
  mountSurfaceDecal('yoke_rear_nameplate_decal', rearPlate, matMakerDecal, [0.056 * S, 0.030 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const tensionShaftGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.036 * S, 10);
  const tensionShaft = makeMesh('rear_tension_shaft', tensionShaftGeo, matSteel);
  tensionShaft.rotation.x = Math.PI * 0.5;
  tensionShaft.position.set(0, L.deckTopY + 0.148 * S, -0.155 * S);
  animGroup.add(tensionShaft);
  tensionShaftGeo.dispose();

  const knurlGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(12, 0.022 * S, 0.017 * S, 0.45),
    0.016 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const tensionKnob = markNamedPart(makeMesh('rear_tension_knob', knurlGeo, matBrass));
  tensionKnob.position.set(0, L.deckTopY + 0.148 * S, -0.172 * S);
  animGroup.add(tensionKnob);
  knurlGeo.dispose();

  // 3. Lower Anvil Pedestal, Knurled Collar & Circular Engraved Seal Die
  const anvilGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rAnvil, -0.008 * S],
    [L.rAnvil * 0.96, L.anvilH * 0.25],
    [L.rAnvil * 0.80, L.anvilH * 0.58],
    [L.rAnvil * 0.88, L.anvilH * 0.85],
    [L.rAnvil * 0.84, L.anvilH],
    [0, L.anvilH]
  ], 22);
  const anvilMesh = markNamedPart(makeMesh('embosser_anvil_pedestal', anvilGeo, matIron));
  anvilMesh.position.set(0, L.deckTopY, L.anvilZ);
  animGroup.add(anvilMesh);
  anvilGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(18, L.rDie + 0.008 * S, L.rDie + 0.004 * S, 0.42),
    0.012 * S, 0.002 * S, { axis: 'y', bevelSegments: 1 }
  ));
  const dieCollar = makeMesh('lower_die_collar', collarGeo, matBrass);
  dieCollar.position.set(0, L.deckTopY + L.anvilH + 0.004 * S, L.anvilZ);
  animGroup.add(dieCollar);
  collarGeo.dispose();

  const lowerDieGeo = makeLatheProfile([
    [0, 0],
    [L.rDie, 0],
    [L.rDie, L.dieThick * 0.82],
    [L.rDie * 0.94, L.dieThick],
    [0, L.dieThick]
  ], 24);
  const lowerDieMesh = markNamedPart(makeMesh('lower_die_face', lowerDieGeo, matBrass));
  lowerDieMesh.position.set(0, L.deckTopY + L.anvilH, L.anvilZ);
  animGroup.add(lowerDieMesh);
  lowerDieGeo.dispose();

  const matSealDecal = makeCanvasDecal('mat_embosser_seal_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.47;
    ctx2d.fillStyle = '#B88936';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#5C3D12';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F7DC88';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.66, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#4A2F0C';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CERTIFIED', cx, cy - 18, w * 0.52);
    ctx2d.font = 'bold 22px serif';
    ctx2d.fillText('SEAL', cx, cy + 16, w * 0.48);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx2d.fillStyle = '#F7DC88';
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(a) * rad * 0.77, cy + Math.sin(a) * rad * 0.77, 4, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 256, height: 256, roughness: 0.26, metalness: 0.48, clipCircle: true });
  mountSurfaceDecal('lower_die_engraving', lowerDieMesh, matSealDecal, [L.rDie * 1.72, L.rDie * 1.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // 4. Static Plunger Housing & Prismatic Moving Ram + Return Spring
  const sleeveGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.028 * S, 0.012 * S],
    [0.024 * S, 0.016 * S],
    [0.024 * S, 0.068 * S],
    [0.029 * S, 0.072 * S],
    [0.029 * S, 0.080 * S],
    [0, 0.080 * S]
  ], 18);
  const plungerHousing = markNamedPart(makeMesh('plunger_housing_sleeve', sleeveGeo, matSteel));
  plungerHousing.position.set(0, L.yokeNoseBotY - 0.012 * S, L.anvilZ);
  animGroup.add(plungerHousing);
  sleeveGeo.dispose();

  const plungerPivot = markNamedPart(mountPivotAtLocal('plunger_pivot', animGroup, [0, L.plungerRestY, L.anvilZ], {
    role: 'plunger_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.plungerTravel, 0] },
    defaultOpenRatio: pressAmount
  }));
  const plungerOffset = makeOffsetGroup(plungerPivot, 'plunger_slide_offset', [0, 0, 0], [0, -pressAmount * L.plungerTravel, 0]);

  const ramCapGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.022 * S, -0.012 * S],
    [0.022 * S, 0.004 * S],
    [0.016 * S, 0.010 * S],
    [0, 0.010 * S]
  ], 16);
  const ramCap = makeMesh('plunger_striker_cap', ramCapGeo, matBrass);
  plungerOffset.add(ramCap);
  ramCapGeo.dispose();

  const ramRodGeo = new THREE.CylinderGeometry(L.rPlunger, L.rPlunger, 0.136 * S, 12);
  const ramRod = makeMesh('plunger_ram_rod', ramRodGeo, matSteel);
  ramRod.position.set(0, -0.074 * S, 0);
  plungerOffset.add(ramRod);
  ramRodGeo.dispose();

  const upperDieGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rDie * 0.92, -0.014 * S],
    [L.rDie * 0.96, -0.004 * S],
    [L.rDie * 0.78, 0.012 * S],
    [0, 0.012 * S]
  ], 22);
  const upperDieMesh = markNamedPart(makeMesh('upper_die_cap', upperDieGeo, matBrass));
  upperDieMesh.position.set(0, -0.138 * S, 0);
  plungerOffset.add(upperDieMesh);
  upperDieGeo.dispose();

  const springGeo = wrapRibbonOnSurface(L.rSpring, -0.126 * S, -0.088 * S, {
    turns: 4.5, samples: 48, thickness: 0.0045 * S, width: 0.0045 * S, profile: 'round'
  });
  const springMesh = markNamedPart(makeMesh('plunger_return_spring', springGeo, matSteel));
  plungerOffset.add(springMesh);
  springGeo.dispose();

  // 5. Hinged Lever Arm Pivot + Cam + Ergonomic Wood Handle + Affordance Jewel
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.trunnionY, L.trunnionZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 12] },
    defaultOpenRatio: pressAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_press_offset', { rot: [pressAmount * 0.18, 0, 0] });

  const pivotPinGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.084 * S, 10);
  const pivotPin = makeMesh('lever_trunnion_pin', pivotPinGeo, matBrass);
  pivotPin.rotation.z = Math.PI * 0.5;
  leverPivot.add(pivotPin);
  pivotPinGeo.dispose();

  const capNutGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
  for (const sx of [-1, 1]) {
    const nut = makeMesh(`trunnion_cap_nut_${sx > 0 ? 'l' : 'r'}`, capNutGeo, matBrass);
    nut.position.set(sx * 0.041 * S, 0, 0);
    leverPivot.add(nut);
  }
  capNutGeo.dispose();

  const camLocalZ = L.anvilZ - L.trunnionZ;
  const beamEndZ = L.leverLen - 0.115 * S;
  const leverBeamProfile = [
    [-0.026 * S, -0.016 * S],
    [camLocalZ - 0.025 * S, -0.010 * S],
    [camLocalZ, -0.022 * S],
    [camLocalZ + 0.028 * S, -0.006 * S],
    [beamEndZ, L.handleTipY - 0.014 * S],
    [beamEndZ, L.handleTipY + 0.012 * S],
    [camLocalZ + 0.015 * S, 0.022 * S],
    [-0.022 * S, 0.020 * S]
  ];
  const leverBeamGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leverBeamProfile, 0.036 * S, 0.006 * S, {
    axis: 'x', cornerRadius: 0.008 * S, cornerSegments: 2, bevelSegments: 2
  }));
  const leverBeam = markNamedPart(makeMesh('lever_arm_beam', leverBeamGeo, matEnamel));
  leverOffset.add(leverBeam);
  leverBeamGeo.dispose();

  const camRollerGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.044 * S, 10);
  const camRoller = makeMesh('lever_cam_roller', camRollerGeo, matBrass);
  camRoller.rotation.z = Math.PI * 0.5;
  camRoller.position.set(0, -0.015 * S, camLocalZ);
  leverOffset.add(camRoller);
  camRollerGeo.dispose();

  const gripLen = 0.125 * S;
  const gripGeo = makeLatheProfile([
    [0, 0],
    [L.rGrip * 0.68, 0],
    [L.rGrip * 0.88, gripLen * 0.16],
    [L.rGrip * 1.06, gripLen * 0.52],
    [L.rGrip * 0.98, gripLen * 0.84],
    [L.rGrip * 0.76, gripLen],
    [0, gripLen]
  ], 18);
  const gripMesh = markNamedPart(makeMesh('lever_wood_grip', gripGeo, matWoodGrip));
  gripMesh.rotation.x = Math.PI * 0.5 - 0.14;
  gripMesh.position.set(0, L.handleTipY - 0.004 * S, beamEndZ - 0.008 * S);
  leverOffset.add(gripMesh);
  gripGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, 0],
    [L.rGrip * 0.78, 0],
    [L.rGrip * 0.82, 0.016 * S],
    [0, 0.016 * S]
  ], 16);
  const ferruleRear = makeMesh('lever_grip_ferrule_rear', ferruleGeo, matBrass);
  ferruleRear.rotation.x = Math.PI * 0.5 - 0.14;
  ferruleRear.position.set(0, L.handleTipY - 0.005 * S, beamEndZ - 0.012 * S);
  leverOffset.add(ferruleRear);
  ferruleGeo.dispose();

  const pommelBezelGeo = makeLatheProfile([
    [0, 0],
    [L.rGrip * 0.82, 0],
    [L.rGrip * 0.74, 0.014 * S],
    [0, 0.014 * S]
  ], 16);
  const pommelBezel = makeMesh('lever_pommel_bezel', pommelBezelGeo, matBrass);
  pommelBezel.rotation.x = Math.PI * 0.5 - 0.14;
  pommelBezel.position.set(0, L.handleTipY + 0.012 * S, beamEndZ + gripLen - 0.012 * S);
  leverOffset.add(pommelBezel);
  pommelBezelGeo.dispose();

  const jewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rJewel, 1)));
  const jewelMesh = markNamedPart(makeMesh('lever_indicator_jewel', jewelGeo, matJewel, false));
  jewelMesh.position.set(0, L.handleTipY + 0.015 * S, beamEndZ + gripLen + 0.004 * S);
  leverOffset.add(jewelMesh);
  jewelGeo.dispose();

  // 6. Asymmetric Side Spare-Die Caddy Bracket (-X side for Hero Asymmetry)
  const caddyBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.016 * S, 0.125 * S, 0.005 * S, {
    segments: 1, smoothness: 2.5
  }));
  const caddyBracket = markNamedPart(makeMesh('side_die_caddy_bracket', caddyBracketGeo, matIron));
  caddyBracket.position.set(-L.baseW * 0.5 - 0.024 * S, L.footH + L.plinthH * 0.52, -0.025 * S);
  animGroup.add(caddyBracket);
  caddyBracketGeo.dispose();

  const spareDieGeo = makeLatheProfile([
    [0, 0],
    [L.rSpareDie, 0],
    [L.rSpareDie, 0.014 * S],
    [L.rSpareDie * 0.88, 0.018 * S],
    [0, 0.018 * S]
  ], 16);
  for (const [dIdx, dz] of [[1, -0.056 * S], [2, 0.006 * S]]) {
    const spare = makeMesh(`spare_brass_die_${dIdx}`, spareDieGeo, matBrass);
    spare.position.set(-L.baseW * 0.5 - 0.030 * S, L.footH + L.plinthH * 0.52 + 0.006 * S, dz);
    animGroup.add(spare);
  }
  spareDieGeo.dispose();

  // 7. Structure Knob: Optional Parchment Document, Gold Foil Seal & Brass Alignment Guides
  if (hasDocumentTray) {
    const guideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.014 * S, 0.105 * S, 0.003 * S, {
      segments: 1, smoothness: 2.6
    }));
    for (const sx of [-1, 1]) {
      const guide = makeMesh(`paper_guide_rail_${sx > 0 ? 'l' : 'r'}`, guideGeo, matBrass);
      guide.position.set(sx * (L.rAnvil + 0.022 * S), L.deckTopY + 0.010 * S, L.anvilZ - 0.005 * S);
      animGroup.add(guide);
    }
    guideGeo.dispose();

    const sheetGeo = makeRoundedBox(0.145 * S, 0.004 * S, 0.135 * S, 0.0015 * S, {
      segments: 1, smoothness: 2.8
    });
    const sheetMesh = markNamedPart(makeMesh('parchment_certificate_sheet', sheetGeo, matParchment));
    sheetMesh.position.set(0.004 * S, L.dieTopY + 0.003 * S, L.anvilZ + 0.036 * S);
    sheetMesh.rotation.y = 0.04;
    animGroup.add(sheetMesh);
    sheetGeo.dispose();

    const foilGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      makeCogPoints(20, 0.028 * S, 0.025 * S, 0.5),
      0.003 * S, 0.001 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const foilMesh = markNamedPart(makeMesh('gold_foil_seal_wafer', foilGeo, matBrass));
    foilMesh.position.set(0.004 * S, L.dieTopY + 0.0065 * S, L.anvilZ + 0.058 * S);
    animGroup.add(foilMesh);
    foilGeo.dispose();
  }

  // 8. Standard Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.dieTopY + 0.004 * S, L.anvilZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.yokeCrownY + 0.010 * S, 0.008 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', leverOffset, [0, L.handleTipY + 0.016 * S, beamEndZ + gripLen + 0.012 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([plinthMesh, anvilMesh], {
    name: 'col_embosser_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([yokeMesh, plungerHousing], {
    name: 'col_embosser_yoke',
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