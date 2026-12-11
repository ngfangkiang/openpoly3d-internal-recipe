// Asset: rotary_desk_phone | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Sculpted Bakelite wedge body, 10-hole acrylic rotary finger wheel, lifted handset,
// dynamic helical cord, spring hookswitch plungers, optional twin brass bells & memo pad.

export const meta = {
  id: 'rotary_desk_phone',
  name: 'Rotary Desk Phone',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_table', 'interactive_dial', 'liftable_handset', 'customizable_colorway'],
  sceneTags: ['retro', 'phone', 'rotary', 'desk', 'vintage', 'office', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Handset cradle dock center for ringing status VFX or alternate receiver props',
    top_stack: 'Top crown above handset arch for incoming call alert icons or status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'bakelite_noir',
      options: ['bakelite_noir', 'crimson_hotline', 'mint_diner', 'ivory_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hasTwinBells: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMemoPad: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    handsetLift: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Bakelite Noir',
      values: { colorway: 'bakelite_noir', accentColor: '', scale: 1.0, hasTwinBells: true, hasMemoPad: false, handsetLift: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Mint Diner',
      values: { colorway: 'mint_diner', accentColor: '', scale: 0.78, hasTwinBells: false, hasMemoPad: false, handsetLift: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Executive Ivory Station',
      values: { colorway: 'ivory_brass', accentColor: '', scale: 1.25, hasTwinBells: true, hasMemoPad: true, handsetLift: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Midnight Hotline',
      values: { colorway: 'crimson_hotline', accentColor: '#FF9E2C', scale: 1.05, hasTwinBells: true, hasMemoPad: false, handsetLift: 0.8, nightMode: true }
    },
    alt_silhouette: {
      label: 'Sleek Desk & Memo Pad',
      values: { colorway: 'mint_diner', accentColor: '#00E5FF', scale: 0.95, hasTwinBells: false, hasMemoPad: true, handsetLift: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'vintage_desk_lamp',
    'retro_crt_monitor',
    'mechanical_typewriter',
    'rolodex_card_file'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['bakelite_noir', 'crimson_hotline', 'mint_diner', 'ivory_brass'], 'bakelite_noir');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
  const hasTwinBells = options.hasTwinBells !== undefined ? Boolean(options.hasTwinBells) : true;
  const hasMemoPad = options.hasMemoPad !== undefined ? Boolean(options.hasMemoPad) : false;
  const handsetLift = clamp(options.handsetLift, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, scale: scaleVal, hasTwinBells, hasMemoPad, handsetLift, nightMode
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
    bakelite_noir:   { body: '#2B3038', metal: '#C4CDD6', brass: '#D4A24C', rubber: '#1F2329', cream: '#F5EBD6', lamp: '#FF9E2C' },
    crimson_hotline: { body: '#C4323F', metal: '#CFD7E0', brass: '#E2B454', rubber: '#262124', cream: '#FFF4E0', lamp: '#FF3B6B' },
    mint_diner:      { body: '#63B59B', metal: '#D5DEE6', brass: '#D9AE5B', rubber: '#2B3538', cream: '#FDF7E8', lamp: '#00E5FF' },
    ivory_brass:     { body: '#EFE5CE', metal: '#D4A24C', brass: '#E2B75B', rubber: '#3A322A', cream: '#FFFBF0', lamp: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.bakelite_noir;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = scaleVal;
  const footH = 0.016 * S;
  const rFoot = 0.024 * S;
  const plinthH = 0.018 * S;
  const bodyW = 0.34 * S;
  const bodyH = 0.165 * S;
  const bodyD = 0.30 * S;
  const halfD = bodyD * 0.5;
  const bodyBaseY = footH + plinthH;
  const deckH = 0.022 * S;
  const deckY = bodyBaseY + bodyH - 0.008 * S;
  const cradleSpanX = bodyW * 0.30;
  const cradleZ = -halfD * 0.36;
  const cradleRestY = deckY + deckH + 0.044 * S;
  const handsetSpan = bodyW * 0.58;
  const rHandle = 0.021 * S;
  const rCup = 0.052 * S;
  const rDial = 0.076 * S;
  const rWheel = 0.068 * S;
  const rHub = 0.024 * S;
  const rFingerHole = 0.0115 * S;
  const rHoleOrbit = 0.047 * S;
  const rCord = 0.0055 * S;
  const rBell = 0.046 * S;
  const memoW = 0.135 * S;
  const memoD = 0.175 * S;
  const memoH = 0.018 * S;

  const slopeFrontZ = halfD;
  const slopeFrontY = bodyBaseY + bodyH * 0.24;
  const slopeTopZ = halfD * 0.06;
  const slopeTopY = bodyBaseY + bodyH;
  const slopeDz = slopeFrontZ - slopeTopZ;
  const slopeDy = slopeTopY - slopeFrontY;
  const dialTilt = Math.atan2(slopeDz, slopeDy);
  const dialCenterY = (slopeFrontY + slopeTopY) * 0.5 - 0.004 * S;
  const dialCenterZ = (slopeFrontZ + slopeTopZ) * 0.5 + 0.006 * S;

  const L = strictLayout({
    S, footH, rFoot, plinthH, bodyW, bodyH, bodyD, halfD, bodyBaseY,
    deckH, deckY, cradleSpanX, cradleZ, cradleRestY, handsetSpan,
    rHandle, rCup, rDial, rWheel, rHub, rFingerHole, rHoleOrbit, rCord, rBell,
    memoW, memoD, memoH, dialTilt, dialCenterY, dialCenterZ,
    hasTwinBells, hasMemoPad, handsetLift
  });

  const matBody = makeMat('mat_phone_body', 'primary_surface', {
    color: pal.body, roughness: 0.28, metalness: 0.05,
    clearcoat: 0.32, clearcoatRoughness: 0.20, weathering: roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_phone_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_phone_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_phone_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.35
  });
  const matCream = makeMat('mat_phone_cream', 'secondary_trim', {
    color: pal.cream, roughness: 0.60, metalness: 0.02
  });
  const matWood = makeMat('mat_phone_wood', 'wood_natural', {
    color: '#8B5A32', roughness: 0.72, metalness: 0.03
  });
  const matGlass = makeMat('mat_phone_acrylic', 'glass_clear', {
    color: '#E6F2FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.54, depthWrite: false
  });
  const matLamp = makeMat('mat_phone_lamp', 'emissive_core', {
    color: lampHex, roughness: 0.14, metalness: 0.10,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.16,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_phone_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.48;
    ctx2d.fillStyle = '#FAF2DF';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#2B3038';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
    ctx2d.stroke();

    const labels = [
      ['1', ''], ['2', 'ABC'], ['3', 'DEF'], ['4', 'GHI'], ['5', 'JKL'],
      ['6', 'MNO'], ['7', 'PRS'], ['8', 'TUV'], ['9', 'WXY'], ['0', 'OPER']
    ];
    for (let i = 0; i < 10; i++) {
      const deg = 62 - i * 26.5;
      const a = (deg * Math.PI) / 180;
      const rx = cx + Math.cos(a) * (w * 0.34);
      const ry = cy - Math.sin(a) * (h * 0.34);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.beginPath();
      ctx2d.arc(rx, ry, w * 0.068, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#3A414A';
      ctx2d.lineWidth = 3;
      ctx2d.stroke();

      ctx2d.fillStyle = '#1E2228';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(labels[i][0], rx, ry - 4, w * 0.11);
      if (labels[i][1]) {
        ctx2d.fillStyle = '#C4323F';
        ctx2d.font = 'bold 13px sans-serif';
        ctx2d.fillText(labels[i][1], rx, ry + 18, w * 0.11);
      }
    }

    ctx2d.fillStyle = '#F0E4C8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.175, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#B8893A';
    ctx2d.lineWidth = 5;
    ctx2d.stroke();

    ctx2d.fillStyle = '#2B3038';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KL 5-2368', cx, cy - 8, w * 0.28);
    ctx2d.fillStyle = '#6E5A3E';
    ctx2d.font = 'bold 13px sans-serif';
    ctx2d.fillText('MODEL 500', cx, cy + 16, w * 0.26);
  }, {
    width: 512, height: 512, clipCircle: true, roughness: 0.48, metalness: 0.04,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFE2A8', nightEmissiveIntensity: nightMode ? 0.65 : 0.0
  });

  const matRearDecal = makeCanvasDecal('mat_phone_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8C472';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BELL TELECOM 500-R', w * 0.5, h * 0.36, w - 32);
    ctx2d.fillStyle = '#C4CDD6';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('SER. NO. 1964-08B', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.28 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.bakelite_noir;
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_phone_body) matByName.mat_phone_body.color.set(p.body);
    if (matByName.mat_phone_metal) matByName.mat_phone_metal.color.set(p.metal);
    if (matByName.mat_phone_brass) matByName.mat_phone_brass.color.set(p.brass);
    if (matByName.mat_phone_rubber) matByName.mat_phone_rubber.color.set(p.rubber);
    if (matByName.mat_phone_cream) matByName.mat_phone_cream.color.set(p.cream);
    if (matByName.mat_phone_lamp) {
      matByName.mat_phone_lamp.color.set(lHex);
      setDayEmissive(matByName.mat_phone_lamp, lHex, 0.16);
      setNightEmissive(matByName.mat_phone_lamp, lHex, 1.45);
    }
    if (matByName.mat_phone_dial_decal) {
      setDayEmissive(matByName.mat_phone_dial_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_phone_dial_decal, '#FFE2A8', 0.65);
    }
  });

  // 1. Rubber Feet & Stepped Baseplate
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.88, 0], [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.94, L.footH], [0, L.footH]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`phone_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.40), 0, sz * (L.halfD * 0.74));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 1.03, L.plinthH, L.bodyD * 1.03, 0.008 * S, 2, 2.5, 0.98));
  const plinthMesh = markNamedPart(makeMesh('phone_base_plate', plinthGeo, matMetal));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Sculpted Sloped-Front Bakelite Body
  const bodyProfile = [
    [-L.halfD, 0],
    [L.halfD, 0],
    [L.halfD, L.bodyH * 0.24],
    [L.halfD * 0.06, L.bodyH],
    [-L.halfD * 0.74, L.bodyH],
    [-L.halfD, L.bodyH * 0.64]
  ];
  const bodyGeo = makeBeveledExtrude(bodyProfile, L.bodyW, 0.016 * S, {
    axis: 'x', cornerRadius: 0.024 * S, cornerSegments: 4, bevelSegments: 2, smoothBevel: true
  });
  const bodyMesh = markNamedPart(makeMesh('phone_body_shell', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyBaseY - 0.004 * S, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Side accent chrome trim strips
  const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.016 * S, L.bodyD * 0.86, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const trim = makeMesh(`phone_side_trim_${sx > 0 ? 'l' : 'r'}`, trimGeo, matMetal);
    trim.position.set(sx * (L.bodyW * 0.5 + 0.009 * S), L.bodyBaseY + 0.022 * S, -0.004 * S);
    animGroup.add(trim);
  }
  trimGeo.dispose();

  // Status indicator neon jewel on front-right shoulder
  const lampBezelGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.015 * S, 0.009 * S], [0.011 * S, 0.013 * S], [0, 0.013 * S]
  ], 12);
  const lampBezel = makeMesh('phone_lamp_bezel', lampBezelGeo, matMetal);
  lampBezel.position.set(-L.bodyW * 0.36, L.dialCenterY + 0.036 * S, L.dialCenterZ - 0.018 * S);
  lampBezel.rotation.x = Math.PI * 0.5 - L.dialTilt;
  animGroup.add(lampBezel);
  lampBezelGeo.dispose();

  const lampLens = markNamedPart(makeMesh('phone_status_lamp', new THREE.SphereGeometry(0.0105 * S, 10, 8), matLamp, false));
  lampLens.position.set(-L.bodyW * 0.36, L.dialCenterY + 0.041 * S, L.dialCenterZ - 0.011 * S);
  animGroup.add(lampLens);

  // 3. Upper Cradle Deck & Sculpted U-Prongs
  const deckGeo = makeRoundedBox(L.bodyW * 0.82, L.deckH, L.bodyD * 0.44, 0.008 * S, 2, 2.4, 0.94);
  const deckMesh = markNamedPart(makeMesh('phone_cradle_deck', deckGeo, matBody));
  deckMesh.position.set(0, L.deckY + L.deckH * 0.5, L.cradleZ);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const cradleProfile = [
    [-0.038 * S, 0],
    [0.038 * S, 0],
    [0.044 * S, 0.068 * S],
    [0.028 * S, 0.072 * S],
    [0.020 * S, 0.028 * S],
    [-0.020 * S, 0.028 * S],
    [-0.028 * S, 0.072 * S],
    [-0.044 * S, 0.068 * S]
  ];
  const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradleProfile, 0.026 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.006 * S, cornerSegments: 3, bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    const prong = markNamedPart(makeMesh(`phone_cradle_${sx > 0 ? 'l' : 'r'}`, cradleGeo, matMetal));
    prong.position.set(sx * L.cradleSpanX, L.deckY + L.deckH - 0.008 * S, L.cradleZ);
    animGroup.add(prong);
  }
  cradleGeo.dispose();

  // 4. Spring-Loaded Hookswitch Plungers (Mandatory hinge_mechanism lever_pivot)
  const plungerCollarGeo = makeRoundedBox(0.030 * S, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.8);
  for (const sx of [-1, 1]) {
    const collar = makeMesh(`phone_plunger_collar_${sx > 0 ? 'l' : 'r'}`, plungerCollarGeo, matMetal);
    collar.position.set(sx * (L.cradleSpanX * 0.44), L.deckY + L.deckH + 0.002 * S, L.cradleZ);
    animGroup.add(collar);
  }
  plungerCollarGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.deckY + L.deckH, L.cradleZ], {
    role: 'hookswitch_plunger',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [0, 0.018 * S] },
    defaultOpenRatio: L.handsetLift
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_slide_offset', {
    pos: [0, L.handsetLift * 0.015 * S, 0]
  });

  const plungerGeo = makeRoundedBox(0.020 * S, 0.028 * S, 0.015 * S, 0.005 * S, 2, 2.3);
  for (const sx of [-1, 1]) {
    const plunger = makeMesh(`phone_plunger_${sx > 0 ? 'l' : 'r'}`, plungerGeo, matCream);
    plunger.position.set(sx * (L.cradleSpanX * 0.44), 0.006 * S, 0);
    leverOffset.add(plunger);
  }
  plungerGeo.dispose();

  // 5. Rear Acoustic Louver Grille, Serial Plate & Line Jack (Back-3/4 Polish)
  const rearGrilleGeo = makeRecessedPanel(L.bodyW * 0.56, L.bodyH * 0.42, 0.024 * S, 0.014 * S, 0.012 * S, 0.005 * S, { face: '-z' });
  const rearGrille = markNamedPart(makeMesh('phone_rear_grille', rearGrilleGeo, matRubber));
  rearGrille.position.set(0, L.bodyBaseY + L.bodyH * 0.36, -L.halfD - 0.004 * S);
  animGroup.add(rearGrille);
  rearGrilleGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.044 * S, 0.010 * S, 0.003 * S, 1, 3.0));
  const rearPlate = markNamedPart(makeMesh('phone_rear_plate', rearPlateGeo, matBrass));
  rearPlate.position.set(0, L.bodyBaseY + L.bodyH * 0.36, -L.halfD - 0.012 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  mountSurfaceDecal('phone_rear_serial_decal', rearPlate, matRearDecal, [0.104 * S, 0.036 * S], {
    face: '-z', surfaceOffset: 0.003 * S, parent: animGroup
  });

  const lineGrommetGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.012 * S, 0.016 * S], [0.008 * S, 0.024 * S], [0, 0.024 * S]
  ], 10);
  const lineGrommet = makeMesh('phone_line_grommet', lineGrommetGeo, matRubber);
  lineGrommet.rotation.x = -Math.PI * 0.5;
  lineGrommet.position.set(L.bodyW * 0.34, L.bodyBaseY + 0.026 * S, -L.halfD - 0.004 * S);
  animGroup.add(lineGrommet);
  lineGrommetGeo.dispose();

  // 6. Iconic Rotary Dial Assembly (Dial Mount -> Stationary Bezel + Zeroed dial_pivot)
  const dialMount = makeGroup('phone_dial_mount');
  dialMount.position.set(0, L.dialCenterY, L.dialCenterZ);
  dialMount.rotation.set(-L.dialTilt, 0, 0);
  animGroup.add(dialMount);

  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.014 * S], [L.rDial * 1.06, -0.014 * S], [L.rDial * 1.08, 0.006 * S],
    [L.rDial * 0.98, 0.018 * S], [L.rDial * 0.90, 0.016 * S], [L.rDial * 0.88, 0.006 * S], [0, 0.006 * S]
  ], 24));
  const bezelMesh = markNamedPart(makeMesh('phone_dial_bezel', bezelGeo, matMetal));
  bezelMesh.rotation.x = Math.PI * 0.5;
  dialMount.add(bezelMesh);
  bezelGeo.dispose();

  const dialFaceGeo = makeLatheProfile([
    [0, 0], [L.rDial * 0.88, 0], [L.rDial * 0.88, 0.009 * S], [0, 0.009 * S]
  ], 24);
  const dialFaceMesh = markNamedPart(makeMesh('phone_dial_face', dialFaceGeo, matCream));
  dialFaceMesh.rotation.x = Math.PI * 0.5;
  dialFaceMesh.position.set(0, 0, 0.001 * S);
  dialMount.add(dialFaceMesh);
  dialFaceGeo.dispose();

  mountSurfaceDecal('phone_dial_number_card', dialFaceMesh, matDialDecal, [L.rDial * 1.62, L.rDial * 1.62], {
    face: '+z', shape: 'circle', surfaceOffset: 0.003 * S, parent: dialMount
  });

  // Stationary Chrome Finger Stop at 4-o'clock
  const stopPts = [
    [L.rDial * 0.98 * Math.cos(-0.62), L.rDial * 0.98 * Math.sin(-0.62), 0.008 * S],
    [L.rDial * 0.95 * Math.cos(-0.62), L.rDial * 0.95 * Math.sin(-0.62), 0.032 * S],
    [L.rDial * 0.72 * Math.cos(-0.62), L.rDial * 0.72 * Math.sin(-0.62), 0.034 * S],
    [L.rDial * 0.58 * Math.cos(-0.62), L.rDial * 0.58 * Math.sin(-0.62), 0.025 * S]
  ];
  const stopGeo = bakeConvexEdgeHighlight(makeTaperedTube(stopPts, [0.0065 * S, 0.006 * S, 0.0055 * S, 0.0045 * S], 14, 8, {
    profile: 'strap', aspect: 0.55
  }));
  const fingerStop = markNamedPart(makeMesh('phone_finger_stop', stopGeo, matMetal));
  dialMount.add(fingerStop);
  stopGeo.dispose();

  // Zeroed Rotary Finger Wheel Pivot
  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', dialMount, [0, 0, 0.015 * S], {
    role: 'rotary_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-270, 0] }
  }));
  const dialOffset = makeOffsetGroup(dialPivot, 'dial_spin_offset', {
    rot: [0, 0, -L.handsetLift * 0.42]
  });

  const wheelOuterPts = [];
  const wheelSegs = 28;
  for (let i = 0; i < wheelSegs; i++) {
    const a = (i / wheelSegs) * Math.PI * 2;
    wheelOuterPts.push([Math.cos(a) * L.rWheel, Math.sin(a) * L.rWheel]);
  }
  const fingerHoles = [];
  for (let i = 0; i < 10; i++) {
    const deg = 62 - i * 26.5;
    const a = (deg * Math.PI) / 180;
    const hcx = Math.cos(a) * L.rHoleOrbit;
    const hcy = Math.sin(a) * L.rHoleOrbit;
    const holePts = [];
    for (let j = 0; j < 10; j++) {
      const ha = -(j / 10) * Math.PI * 2;
      holePts.push([hcx + Math.cos(ha) * L.rFingerHole, hcy + Math.sin(ha) * L.rFingerHole]);
    }
    fingerHoles.push(holePts);
  }
  const wheelGeo = makeBeveledExtrude(wheelOuterPts, 0.009 * S, 0.0025 * S, {
    axis: 'z', bevelSegments: 1, holes: fingerHoles
  });
  const wheelMesh = markNamedPart(makeMesh('phone_finger_wheel', wheelGeo, matGlass));
  wheelMesh.position.set(0, 0, 0.005 * S);
  dialOffset.add(wheelMesh);
  wheelGeo.dispose();

  const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rHub, 0], [L.rHub, 0.010 * S], [L.rHub * 0.86, 0.014 * S], [0, 0.014 * S]
  ], 18));
  const hubMesh = markNamedPart(makeMesh('phone_dial_hub', hubGeo, matMetal));
  hubMesh.rotation.x = Math.PI * 0.5;
  hubMesh.position.set(0, 0, 0.002 * S);
  dialOffset.add(hubMesh);
  hubGeo.dispose();

  // 7. Optional External Twin Brass Ringer Bells (Structure Knob)
  if (L.hasTwinBells) {
    const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.004 * S], [L.rBell * 0.25, 0.004 * S], [L.rBell, 0],
      [L.rBell * 0.98, 0.016 * S], [L.rBell * 0.78, 0.032 * S],
      [L.rBell * 0.36, 0.042 * S], [0, 0.045 * S]
    ], 18));
    const finialGeo = makeLatheProfile([
      [0, 0], [0.009 * S, 0], [0.011 * S, 0.008 * S], [0.006 * S, 0.015 * S], [0, 0.017 * S]
    ], 10);
    for (const sx of [-1, 1]) {
      const bellX = sx * (L.bodyW * 0.30);
      const bellY = L.deckY + 0.006 * S;
      const bellZ = -L.halfD * 0.86;
      const post = makeStrutBetween(`phone_bell_post_${sx > 0 ? 'l' : 'r'}`,
        [bellX, L.bodyBaseY + L.bodyH * 0.65, -L.halfD * 0.74],
        [bellX, bellY + 0.022 * S, bellZ],
        0.007 * S, matMetal, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
      void post;

      const bell = markNamedPart(makeMesh(`phone_bell_${sx > 0 ? 'l' : 'r'}`, bellGeo, matBrass));
      bell.position.set(bellX, bellY, bellZ);
      bell.rotation.x = -0.34;
      animGroup.add(bell);

      const finial = makeMesh(`phone_bell_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matMetal);
      finial.position.set(bellX, bellY + 0.040 * S, bellZ - 0.015 * S);
      finial.rotation.x = -0.34;
      animGroup.add(finial);
    }
    bellGeo.dispose();
    finialGeo.dispose();

    makeStrutBetween('phone_bell_striker_stem',
      [0, L.bodyBaseY + L.bodyH * 0.72, -L.halfD * 0.76],
      [0, L.deckY + 0.034 * S, -L.halfD * 0.90],
      0.005 * S, matMetal, { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );
    const strikerHead = markNamedPart(makeMesh('phone_bell_striker', new THREE.SphereGeometry(0.011 * S, 10, 8), matBrass));
    strikerHead.position.set(0, L.deckY + 0.036 * S, -L.halfD * 0.91);
    animGroup.add(strikerHead);
  }

  // 8. Contoured Bakelite Handset (Zeroed handset_pivot -> handset_offset)
  const handsetPivot = markNamedPart(mountPivotAtLocal('handset_pivot', animGroup, [0, L.cradleRestY, L.cradleZ], {
    role: 'handset_lift',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-40, 25], y: [-35, 35], z: [-25, 25] },
    defaultOpenRatio: L.handsetLift
  }));
  const handsetRot = [L.handsetLift * 0.28, L.handsetLift * 0.24, -L.handsetLift * 0.14];
  const handsetPos = [0, L.handsetLift * 0.088 * S, L.handsetLift * 0.038 * S];
  const handsetOffset = makeOffsetGroup(handsetPivot, 'handset_lift_offset', { rot: handsetRot, pos: handsetPos });

  const handlePts = [
    [-L.handsetSpan * 0.86, 0.002 * S, 0],
    [-L.handsetSpan * 0.45, 0.030 * S, 0],
    [0, 0.038 * S, 0],
    [L.handsetSpan * 0.45, 0.030 * S, 0],
    [L.handsetSpan * 0.86, 0.002 * S, 0]
  ];
  const handleRadii = [L.rHandle * 1.15, L.rHandle * 0.94, L.rHandle * 0.88, L.rHandle * 0.94, L.rHandle * 1.15];
  const handleGeo = makeTaperedTube(handlePts, handleRadii, 24, 12, {
    profile: 'rect', aspect: 0.72, squareness: 0.32, normalHint: [0, 1, 0]
  });
  const handleMesh = markNamedPart(makeMesh('phone_handset_handle', handleGeo, matBody));
  handsetOffset.add(handleMesh);
  handleGeo.dispose();

  const cupGeo = makeLatheProfile([
    [0, 0], [L.rCup * 0.92, 0], [L.rCup, 0.012 * S],
    [L.rCup * 0.96, 0.026 * S], [L.rCup * 0.68, 0.056 * S],
    [L.rCup * 0.46, 0.072 * S], [0, 0.074 * S]
  ], 18);
  const capGeo = makeLatheProfile([
    [0, 0], [L.rCup * 0.78, 0], [L.rCup * 0.82, 0.007 * S],
    [L.rCup * 0.65, 0.011 * S], [0, 0.012 * S]
  ], 16);

  for (const [sideTag, sx] of [['earpiece', 1], ['mouthpiece', -1]]) {
    const cupGroup = makeGroup(`phone_${sideTag}_group`);
    cupGroup.position.set(sx * L.handsetSpan * 0.88, -0.006 * S, 0);
    cupGroup.rotation.z = sx * 0.24;
    handsetOffset.add(cupGroup);

    const cup = markNamedPart(makeMesh(`phone_${sideTag}_cup`, cupGeo, matBody));
    cup.position.set(0, -0.052 * S, 0);
    cupGroup.add(cup);

    const cap = makeMesh(`phone_${sideTag}_cap`, capGeo, matMetal);
    cap.position.set(0, -0.056 * S, 0);
    cupGroup.add(cap);
  }
  cupGeo.dispose();
  capGeo.dispose();

  // 9. Dynamic Helical Coiled Handset Cord (Connects Left Body Grommet -> Left Handset Cup)
  const cordGrommetGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.013 * S, 0.014 * S], [0.009 * S, 0.022 * S], [0, 0.022 * S]
  ], 10);
  const cordGrommet = makeMesh('phone_cord_grommet', cordGrommetGeo, matRubber);
  cordGrommet.rotation.z = Math.PI * 0.5;
  cordGrommet.position.set(-L.bodyW * 0.5 - 0.004 * S, L.bodyBaseY + L.bodyH * 0.30, -0.012 * S);
  animGroup.add(cordGrommet);
  cordGrommetGeo.dispose();

  const pCordStart = new THREE.Vector3(-L.bodyW * 0.5 - 0.018 * S, L.bodyBaseY + L.bodyH * 0.30, -0.012 * S);
  const pCordEndLocal = new THREE.Vector3(-L.handsetSpan * 0.90, -0.038 * S, 0);
  pCordEndLocal.applyEuler(new THREE.Euler(handsetRot[0], handsetRot[1], handsetRot[2], 'XYZ'));
  const pCordEnd = new THREE.Vector3(
    handsetPivot.position.x + handsetPos[0] + pCordEndLocal.x,
    handsetPivot.position.y + handsetPos[1] + pCordEndLocal.y,
    handsetPivot.position.z + handsetPos[2] + pCordEndLocal.z
  );

  const pMid1 = new THREE.Vector3(
    pCordStart.x - 0.068 * S,
    Math.max(0.024 * S, pCordStart.y - 0.042 * S),
    pCordStart.z + 0.026 * S
  );
  const pMid2 = new THREE.Vector3(
    pCordEnd.x - 0.052 * S,
    Math.max(0.032 * S, (pCordStart.y + pCordEnd.y) * 0.42),
    pCordEnd.z + 0.018 * S
  );
  const cordCurve = new THREE.CatmullRomCurve3([pCordStart, pMid1, pMid2, pCordEnd]);
  const coilPts = [];
  const coilSteps = 54;
  const coilTurns = 10;
  const rCoilAmp = 0.011 * S;
  const upRef = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i <= coilSteps; i++) {
    const t = i / coilSteps;
    const pt = cordCurve.getPoint(t);
    const tang = cordCurve.getTangent(t).normalize();
    const binorm = new THREE.Vector3().crossVectors(tang, upRef);
    if (binorm.lengthSq() < 0.001) binorm.set(0, 0, 1);
    binorm.normalize();
    const norm = new THREE.Vector3().crossVectors(binorm, tang).normalize();
    const env = Math.sin(t * Math.PI);
    const ang = t * coilTurns * Math.PI * 2;
    const ox = (Math.cos(ang) * norm.x + Math.sin(ang) * binorm.x) * rCoilAmp * env;
    const oy = (Math.cos(ang) * norm.y + Math.sin(ang) * binorm.y) * rCoilAmp * env;
    const oz = (Math.cos(ang) * norm.z + Math.sin(ang) * binorm.z) * rCoilAmp * env;
    coilPts.push([pt.x + ox, Math.max(0.012 * S, pt.y + oy), pt.z + oz]);
  }
  const cordGeo = makeTaperedTube(coilPts, L.rCord, 54, 6);
  const cordMesh = markNamedPart(makeMesh('phone_coiled_cord', cordGeo, matRubber));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 10. Optional Vintage Desk Memo Pad & Pencil (Structure Knob, Sum-of-Radii Spaced)
  if (L.hasMemoPad) {
    const memoGroup = makeGroup('phone_memo_station');
    const memoX = L.bodyW * 0.5 + L.memoW * 0.5 + 0.036 * S;
    memoGroup.position.set(memoX, 0, 0.024 * S);
    memoGroup.rotation.y = -0.10;
    animGroup.add(memoGroup);

    const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.memoW, L.memoH, L.memoD, 0.005 * S, 1, 2.8));
    const trayMesh = markNamedPart(makeMesh('phone_memo_tray', trayGeo, matWood));
    trayMesh.position.set(0, L.memoH * 0.5, 0);
    memoGroup.add(trayMesh);
    trayGeo.dispose();

    const paperGeo = makeRoundedBox(L.memoW * 0.86, 0.010 * S, L.memoD * 0.84, 0.002 * S, 1, 3.0);
    const paperMesh = markNamedPart(makeMesh('phone_memo_paper', paperGeo, matCream));
    paperMesh.position.set(0, L.memoH + 0.004 * S, 0.006 * S);
    memoGroup.add(paperMesh);
    paperGeo.dispose();

    const matMemoDecal = makeCanvasDecal('mat_phone_memo_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFFDF5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#C4323F';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('WHILE YOU WERE OUT', w * 0.5, 30, w - 24);
      ctx2d.strokeStyle = '#9DB8D0';
      ctx2d.lineWidth = 3;
      for (let y = 58; y <= h - 24; y += 26) {
        ctx2d.beginPath();
        ctx2d.moveTo(18, y);
        ctx2d.lineTo(w - 18, y);
        ctx2d.stroke();
      }
    }, { width: 256, height: 256, roughness: 0.72, metalness: 0.0 });
    mountSurfaceDecal('phone_memo_sheet_decal', paperMesh, matMemoDecal, [L.memoW * 0.80, L.memoD * 0.78], {
      face: '+y', surfaceOffset: 0.003 * S, parent: memoGroup
    });

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.memoW * 0.48, 0.012 * S, 0.022 * S, 0.003 * S, 1, 2.8));
    const clipMesh = makeMesh('phone_memo_clip', clipGeo, matBrass);
    clipMesh.position.set(0, L.memoH + 0.010 * S, -L.memoD * 0.38);
    memoGroup.add(clipMesh);
    clipGeo.dispose();

    const pencilGeo = makeLatheProfile([
      [0, 0], [0.0048 * S, 0], [0.0048 * S, 0.115 * S], [0.0012 * S, 0.138 * S], [0, 0.140 * S]
    ], 6);
    const pencilMesh = markNamedPart(makeMesh('phone_memo_pencil', pencilGeo, matBrass));
    pencilMesh.rotation.set(Math.PI * 0.5, 0, -0.18);
    pencilMesh.position.set(L.memoW * 0.30, L.memoH + 0.014 * S, -0.062 * S);
    memoGroup.add(pencilMesh);
    pencilGeo.dispose();
  }

  // 11. Standard Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, [0, L.cradleRestY, L.cradleZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', handsetOffset, [0, 0.056 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(bodyMesh, {
    name: 'col_phone_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(handleMesh, {
    name: 'col_phone_handset',
    type: 'box',
    parentNode: handsetOffset,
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