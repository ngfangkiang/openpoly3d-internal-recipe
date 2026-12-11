// Asset: guitar_amp_jack_rack | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Wall-mounted vintage guitar amp key holder with 4x 1/4-inch jacks, articulated power toggle & sliding guitar-plug keychains.

export const meta = {
  id: 'guitar_amp_jack_rack',
  name: 'Guitar Amp Jack Rack',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'interactive_trigger', 'key_holder', 'customizable_colorway'],
  sceneTags: ['jack_rack', 'guitar_amp', 'key_holder', 'retro_tech', 'music', 'wall_mount', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Input jack 1 socket for 1/4-inch guitar plug keychain or small hanging prop',
    slot_2: 'Input jack 2 socket for 1/4-inch guitar plug keychain or small hanging prop',
    slot_3: 'Input jack 3 socket for 1/4-inch guitar plug keychain or small hanging prop',
    top_stack: 'Top amp cabinet deck for stacking guitar picks, tuner, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_black_gold',
      options: ['classic_black_gold', 'vintage_tweed', 'british_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.28,
      max: 0.44,
      step: 0.02
    },
    pluggedCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 0,
      max: 4,
      step: 1
    },
    plugPull: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.2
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
      label: 'Classic Black & Gold Amp',
      values: { colorway: 'classic_black_gold', accentColor: '', rackWidth: 0.34, pluggedCount: 3, plugPull: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Tweed Rack',
      values: { colorway: 'vintage_tweed', accentColor: '', rackWidth: 0.28, pluggedCount: 0, plugPull: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Full British Cream Studio',
      values: { colorway: 'british_cream', accentColor: '', rackWidth: 0.44, pluggedCount: 4, plugPull: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Powered On Stage Glow',
      values: { colorway: 'classic_black_gold', accentColor: '#FF3B6B', rackWidth: 0.36, pluggedCount: 4, plugPull: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Tweed Twin-Plug',
      values: { colorway: 'vintage_tweed', accentColor: '#00E5FF', rackWidth: 0.40, pluggedCount: 2, plugPull: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_electric_guitar_stand',
    'retro_vinyl_turntable',
    'studio_monitor_speaker',
    'guitar_pedalboard_prop'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_black_gold', 'vintage_tweed', 'british_cream'], 'classic_black_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.28, 0.44, 0.34);
  const pluggedCount = clampInt(options.pluggedCount, 0, 4, 3);
  const plugPull = clamp(options.plugPull, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({ colorway, accentColor, rackWidth, pluggedCount, plugPull, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    classic_black_gold: {
      tolex: '#24272D', grille: '#2F333B', piping: '#F4EFE4', brass: '#D4A24C',
      chrome: '#C4CED8', rubber: '#1F2329', fob: '#C93B4B', jewel: '#FF3B6B'
    },
    vintage_tweed: {
      tolex: '#C29A5B', grille: '#6A4E33', piping: '#5A3A22', brass: '#DFB15B',
      chrome: '#BCC6D0', rubber: '#2C241E', fob: '#2F6FD6', jewel: '#FF9E2C'
    },
    british_cream: {
      tolex: '#EFE6D2', grille: '#5C4A3B', piping: '#D4A24C', brass: '#CFA049',
      chrome: '#C8D2DC', rubber: '#2A2D34', fob: '#3B8C5A', jewel: '#FF4F4F'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_black_gold;
  const jewelHex = resolveHex(accentColor, pal.jewel);

  const w = rackWidth * S;
  const h = 0.168 * S;
  const d = 0.094 * S;
  const footH = 0.011 * S;
  const innerW = w - 0.028 * S;
  const grilleH = 0.088 * S;
  const faceH = 0.052 * S;
  const grilleY = footH + h - 0.014 * S - grilleH * 0.5;
  const faceY = footH + 0.012 * S + faceH * 0.5;
  const faceFrontZ = d + 0.010 * S;
  const jackSpanW = innerW * 0.56;
  const jackStartX = -innerW * 0.40;
  const jackStepX = jackSpanW / 3;
  const jackXs = [
    jackStartX,
    jackStartX + jackStepX,
    jackStartX + jackStepX * 2,
    jackStartX + jackStepX * 3
  ];
  const knob1X = innerW * 0.255;
  const knob2X = innerW * 0.345;
  const switchX = innerW * 0.425;
  const jewelX = innerW * 0.425;
  const plugStroke = 0.046 * S;

  const L = strictLayout({
    S, w, h, d, footH, innerW, grilleH, faceH, grilleY, faceY, faceFrontZ,
    jackXs, knob1X, knob2X, switchX, jewelX, plugStroke, pluggedCount
  });

  const matTolex = makeMat('mat_amp_tolex', 'primary_surface', {
    color: pal.tolex, roughness: 0.78, metalness: 0.02, microKind: 'leather', weathering: roleProfile.weatheringPreset
  });
  const matGrille = makeMat('mat_amp_grille', 'cloth_accent', {
    color: pal.grille, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matPiping = makeMat('mat_amp_piping', 'secondary_trim', {
    color: pal.piping, roughness: 0.44, metalness: 0.04
  });
  const matBrass = makeMat('mat_amp_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matChrome = makeMat('mat_amp_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_amp_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matFob = makeMat('mat_amp_fob', 'cloth_accent', {
    color: pal.fob, roughness: 0.42, metalness: 0.06
  });
  const matJewel = makeMat('mat_amp_jewel', 'emissive_core', {
    color: jewelHex, roughness: 0.10, metalness: 0.12,
    emissive: jewelHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: jewelHex, dayEmissiveIntensity: 0.22,
    nightEmissive: jewelHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_black_gold;
    const jHex = rHex(applied.accentColor, p.jewel);
    if (matByName.mat_amp_tolex) matByName.mat_amp_tolex.color.set(p.tolex);
    if (matByName.mat_amp_grille) matByName.mat_amp_grille.color.set(p.grille);
    if (matByName.mat_amp_piping) matByName.mat_amp_piping.color.set(p.piping);
    if (matByName.mat_amp_brass) matByName.mat_amp_brass.color.set(p.brass);
    if (matByName.mat_amp_chrome) matByName.mat_amp_chrome.color.set(p.chrome);
    if (matByName.mat_amp_fob) matByName.mat_amp_fob.color.set(p.fob);
    if (matByName.mat_amp_jewel) {
      matByName.mat_amp_jewel.color.set(jHex);
      setDayEmissive(matByName.mat_amp_jewel, jHex, 0.22);
      setNightEmissive(matByName.mat_amp_jewel, jHex, 1.65);
    }
  });

  // Primary Cabinet Shell
  const cabGeo = makeRoundedBox(L.w, L.h, L.d, 0.014 * S, 2, 2.35);
  const cabMesh = markNamedPart(makeMesh('amp_cabinet_body', cabGeo, matTolex));
  cabMesh.position.set(0, L.footH + L.h * 0.5, L.d * 0.5);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // Bottom Rubber Feet
  const footGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.016 * S, L.footH * 0.7], [0.014 * S, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const foot = makeMesh(`amp_foot_${sx > 0 ? 'l' : 'r'}`, footGeo, matRubber);
    foot.position.set(sx * (L.w * 0.36), 0, L.d * 0.5);
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 8 Chunky Corner Protectors + Rivets
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0038 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'k'}`;
        const cx = sx * (L.w * 0.5 - 0.007 * S);
        const cy = L.footH + L.h * 0.5 + sy * (L.h * 0.5 - 0.007 * S);
        const cz = L.d * 0.5 + sz * (L.d * 0.5 - 0.007 * S);
        const corner = makeMesh(`amp_corner_${tag}`, cornerGeo, matRubber);
        corner.position.set(cx, cy, cz);
        animGroup.add(corner);
        if (sz > 0) {
          const riv = makeMesh(`amp_corner_rivet_${tag}`, rivetGeo, matChrome);
          riv.position.set(cx, cy, cz + 0.012 * S);
          animGroup.add(riv);
        }
      }
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Upper Recessed Speaker Grille Bay + Piping + Vintage Script Badge
  const grilleFrameGeo = makeRecessedPanel(L.innerW, L.grilleH, 0.020 * S, 0.009 * S, 0.008 * S, 0.0035 * S, { upAxis: '+z' });
  const grilleFrame = markNamedPart(makeMesh('amp_grille_frame', grilleFrameGeo, matPiping));
  grilleFrame.position.set(0, L.grilleY, L.d + 0.004 * S);
  animGroup.add(grilleFrame);
  grilleFrameGeo.dispose();

  const grilleClothGeo = makeRoundedBox(L.innerW - 0.018 * S, L.grilleH - 0.018 * S, 0.006 * S, 0.002 * S, 1, 2.5);
  const grilleCloth = markNamedPart(makeMesh('amp_grille_cloth', grilleClothGeo, matGrille));
  grilleCloth.position.set(0, L.grilleY, L.d + 0.006 * S);
  animGroup.add(grilleCloth);
  grilleClothGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_amp_badge_decal', (ctx2d, cw, ch) => {
    ctx2d.clearRect(0, 0, cw, ch);
    ctx2d.fillStyle = '#181A1F';
    ctx2d.strokeStyle = '#F4EFE4';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.roundRect(14, 18, cw - 28, ch - 36, 22);
    ctx2d.fill();
    ctx2d.stroke();
    ctx2d.fillStyle = '#F7F2E8';
    ctx2d.font = 'italic bold 76px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('Jack Rack', cw * 0.5, ch * 0.52, cw - 72);
  }, { width: 512, height: 192, roughness: 0.30, metalness: 0.12 });

  mountSurfaceDecal('amp_logo_badge', grilleCloth, matBadgeDecal, [L.innerW * 0.56, L.grilleH * 0.54], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Lower Brushed-Brass Control & Jack Faceplate
  const faceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW, L.faceH, 0.014 * S, 0.0035 * S, 2, 2.5));
  const faceMesh = markNamedPart(makeMesh('amp_control_plate', faceGeo, matBrass));
  faceMesh.position.set(0, L.faceY, L.d + 0.003 * S);
  animGroup.add(faceMesh);
  faceGeo.dispose();

  const matFaceLegend = makeCanvasDecal('mat_amp_face_legend', (ctx2d, cw, ch) => {
    ctx2d.clearRect(0, 0, cw, ch);
    ctx2d.strokeStyle = '#2A2218';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, cw - 20, ch - 20);
    ctx2d.fillStyle = '#1E1812';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('INPUTS 1 - 4', cw * 0.31, ch * 0.19, cw * 0.44);
    ctx2d.fillText('GAIN', cw * 0.755, ch * 0.19, cw * 0.10);
    ctx2d.fillText('TONE', cw * 0.845, ch * 0.19, cw * 0.10);
    ctx2d.fillText('PWR', cw * 0.925, ch * 0.19, cw * 0.09);
  }, { width: 512, height: 128, roughness: 0.32, metalness: 0.25 });

  mountSurfaceDecal('amp_face_legend', faceMesh, matFaceLegend, [L.innerW * 0.96, L.faceH * 0.92], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // 4x 1/4-Inch Audio Input Jacks
  const hexPts = [];
  const rNut = 0.0105 * S;
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2;
    hexPts.push([Math.cos(a) * rNut, Math.sin(a) * rNut]);
  }
  const nutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.0045 * S, 0.0012 * S, { axis: 'z', bevelSegments: 1 }));
  const bushingGeo = makeLatheProfile([
    [0, 0], [0.0072 * S, 0], [0.0072 * S, 0.0085 * S], [0.0052 * S, 0.0095 * S], [0, 0.0095 * S]
  ], 12);
  const boreGeo = new THREE.CylinderGeometry(0.0044 * S, 0.0044 * S, 0.004 * S, 10);

  for (let i = 0; i < 4; i++) {
    const jx = L.jackXs[i];
    const jy = L.faceY - 0.004 * S;
    const nut = makeMesh(`amp_jack_nut_${i + 1}`, nutGeo, matChrome);
    nut.position.set(jx, jy, L.faceFrontZ + 0.0015 * S);
    const bush = makeMesh(`amp_jack_bushing_${i + 1}`, bushingGeo, matChrome);
    bush.rotation.x = Math.PI * 0.5;
    bush.position.set(jx, jy, L.faceFrontZ);
    const bore = makeMesh(`amp_jack_bore_${i + 1}`, boreGeo, matRubber, false);
    bore.rotation.x = Math.PI * 0.5;
    bore.position.set(jx, jy, L.faceFrontZ + 0.0082 * S);
    animGroup.add(nut, bush, bore);
  }
  nutGeo.dispose();
  bushingGeo.dispose();
  boreGeo.dispose();

  // 2x Vintage Skirted Rotary Knobs (Gain & Tone)
  const knobBodyGeo = makeLatheProfile([
    [0, 0], [0.0125 * S, 0], [0.012 * S, 0.004 * S], [0.0098 * S, 0.005 * S],
    [0.0092 * S, 0.0155 * S], [0, 0.0155 * S]
  ], 12);
  const knobCapGeo = makeLatheProfile([
    [0, 0.015 * S], [0.0084 * S, 0.015 * S], [0.0078 * S, 0.0175 * S], [0, 0.0175 * S]
  ], 12);
  for (const [kName, kx] of [['gain', L.knob1X], ['tone', L.knob2X]]) {
    const kb = markNamedPart(makeMesh(`amp_knob_${kName}`, knobBodyGeo, matRubber));
    kb.rotation.x = Math.PI * 0.5;
    kb.position.set(kx, L.faceY - 0.004 * S, L.faceFrontZ - 0.001 * S);
    const kc = makeMesh(`amp_knob_cap_${kName}`, knobCapGeo, matBrass);
    kc.rotation.x = Math.PI * 0.5;
    kc.position.set(kx, L.faceY - 0.004 * S, L.faceFrontZ - 0.001 * S);
    animGroup.add(kb, kc);
  }
  knobBodyGeo.dispose();
  knobCapGeo.dispose();

  // Articulated Power Toggle Switch (lever_pivot) + Glowing Jewel Pilot Lamp
  const swBaseGeo = makeLatheProfile([
    [0, 0], [0.0065 * S, 0], [0.0065 * S, 0.005 * S], [0.0042 * S, 0.007 * S], [0, 0.007 * S]
  ], 10);
  const swBase = makeMesh('amp_power_switch_base', swBaseGeo, matChrome);
  swBase.rotation.x = Math.PI * 0.5;
  swBase.position.set(L.switchX, L.faceY + 0.005 * S, L.faceFrontZ - 0.001 * S);
  animGroup.add(swBase);
  swBaseGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.switchX, L.faceY + 0.005 * S, L.faceFrontZ + 0.004 * S], {
    role: 'power_toggle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 28] }
  }));
  const leverAngle = nightMode ? -0.38 : 0.34;
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_toggle_offset', { rot: [leverAngle, 0, 0] });
  const batGeo = makeLatheProfile([
    [0, 0], [0.0024 * S, 0], [0.0042 * S, 0.015 * S], [0.0032 * S, 0.0175 * S], [0, 0.018 * S]
  ], 10);
  const batMesh = markNamedPart(makeMesh('amp_power_toggle_bat', batGeo, matChrome));
  batMesh.rotation.x = Math.PI * 0.5;
  leverOffset.add(batMesh);
  batGeo.dispose();

  const jewelBezelGeo = makeLatheProfile([
    [0, 0], [0.0095 * S, 0], [0.0095 * S, 0.004 * S], [0.0075 * S, 0.006 * S], [0, 0.006 * S]
  ], 12);
  const jewelBezel = makeMesh('amp_pilot_bezel', jewelBezelGeo, matChrome);
  jewelBezel.rotation.x = Math.PI * 0.5;
  jewelBezel.position.set(L.jewelX, L.faceY - 0.012 * S, L.faceFrontZ - 0.001 * S);
  const jewelDome = markNamedPart(makeMesh('amp_pilot_jewel', makeFaceted(new THREE.OctahedronGeometry(0.0072 * S, 1)), matJewel, false));
  jewelDome.position.set(L.jewelX, L.faceY - 0.012 * S, L.faceFrontZ + 0.0065 * S);
  animGroup.add(jewelBezel, jewelDome);
  jewelBezelGeo.dispose();

  // Top Leather Carry Handle + Chrome End-Caps
  const handleCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.014 * S, 0.026 * S, 0.004 * S, 1, 2.6));
  const handleSpan = L.w * 0.24;
  const topY = L.footH + L.h;
  for (const sx of [-1, 1]) {
    const hCap = makeMesh(`amp_handle_cap_${sx > 0 ? 'l' : 'r'}`, handleCapGeo, matChrome);
    hCap.position.set(sx * handleSpan, topY + 0.004 * S, L.d * 0.5);
    animGroup.add(hCap);
  }
  handleCapGeo.dispose();

  const handleStrapGeo = makeTaperedTube([
    [-handleSpan, topY + 0.004 * S, L.d * 0.5],
    [-handleSpan * 0.65, topY + 0.020 * S, L.d * 0.5],
    [0, topY + 0.024 * S, L.d * 0.5],
    [handleSpan * 0.65, topY + 0.020 * S, L.d * 0.5],
    [handleSpan, topY + 0.004 * S, L.d * 0.5]
  ], 0.0075 * S, 14, 8, { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] });
  const handleStrap = markNamedPart(makeMesh('amp_top_handle', handleStrapGeo, matRubber));
  animGroup.add(handleStrap);
  handleStrapGeo.dispose();

  // Back 3/4 Polish: Wall-Mount Bracket + Keyhole Slots + Technical Spec Decal
  const rearBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w * 0.78, L.h * 0.62, 0.008 * S, 0.003 * S, 1, 2.8));
  const rearBracket = markNamedPart(makeMesh('amp_rear_bracket', rearBracketGeo, matChrome));
  rearBracket.position.set(0, L.footH + L.h * 0.5, 0.004 * S);
  animGroup.add(rearBracket);
  rearBracketGeo.dispose();

  const keyholeGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.004 * S, 10);
  for (const sx of [-1, 1]) {
    const kh = makeMesh(`amp_rear_keyhole_${sx > 0 ? 'l' : 'r'}`, keyholeGeo, matRubber, false);
    kh.rotation.x = Math.PI * 0.5;
    kh.position.set(sx * L.w * 0.28, L.footH + L.h * 0.64, 0.0005 * S);
    animGroup.add(kh);
  }
  keyholeGeo.dispose();

  const matRearSpec = makeCanvasDecal('mat_amp_rear_spec', (ctx2d, cw, ch) => {
    ctx2d.fillStyle = '#1E2128';
    ctx2d.fillRect(0, 0, cw, ch);
    ctx2d.strokeStyle = '#C4CED8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, cw - 20, ch - 20);
    ctx2d.fillStyle = '#E8EDF2';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MODEL JR-40 · JACK RACK', cw * 0.5, ch * 0.36, cw - 48);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('4-CH WALL KEY AMP · OPENPOLY3D', cw * 0.5, ch * 0.68, cw - 48);
  }, { width: 384, height: 128, roughness: 0.36, metalness: 0.28, transparent: false });

  mountSurfaceDecal('amp_rear_spec_plate', rearBracket, matRearSpec, [L.w * 0.46, L.h * 0.32], {
    face: '-z',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // Plugged-In 1/4-Inch Guitar Plug Keychains (Structure Knob: 0..4)
  if (L.pluggedCount > 0) {
    const shaftGeo = makeLatheProfile([
      [0, -0.022 * S], [0.0032 * S, -0.019 * S], [0.0036 * S, -0.014 * S],
      [0.0036 * S, 0.002 * S], [0, 0.002 * S]
    ], 10);
    const barrelGeo = makeLatheProfile([
      [0, 0], [0.0068 * S, 0], [0.0074 * S, 0.004 * S], [0.0074 * S, 0.032 * S],
      [0.0056 * S, 0.036 * S], [0, 0.036 * S]
    ], 12);
    const bootGeo = makeLatheProfile([
      [0, 0.034 * S], [0.0058 * S, 0.034 * S], [0.0036 * S, 0.048 * S], [0, 0.048 * S]
    ], 10);
    const rRing = 0.0115 * S;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.0018 * S, 8, 14);
    const pickGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, 0.014 * S], [0.011 * S, 0.007 * S], [0.009 * S, -0.006 * S],
      [0, -0.016 * S], [-0.009 * S, -0.006 * S], [-0.011 * S, 0.007 * S]
    ], 0.0035 * S, 0.001 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }));

    for (let i = 0; i < L.pluggedCount; i++) {
      const jx = L.jackXs[i];
      const jy = L.faceY - 0.004 * S;
      let plugHost = animGroup;
      let baseZ = L.faceFrontZ + 0.0075 * S;

      if (i === 0) {
        const plug1Pivot = markNamedPart(mountPivotAtLocal('plug_1_pivot', animGroup, [jx, jy, baseZ], {
          role: 'plug_slide',
          kind: 'prismatic_slide',
          axes: ['z'],
          limitsMeters: { z: [0, L.plugStroke] },
          defaultOpenRatio: plugPull
        }));
        plugHost = makeOffsetGroup(plug1Pivot, 'plug_1_slide_offset', { pos: [0, 0, plugPull * L.plugStroke] });
        baseZ = 0;
      }

      const ox = i === 0 ? 0 : jx;
      const oy = i === 0 ? 0 : jy;

      const shaft = makeMesh(`amp_plug_shaft_${i + 1}`, shaftGeo, matBrass);
      shaft.rotation.x = Math.PI * 0.5;
      shaft.position.set(ox, oy, baseZ);

      const barrel = markNamedPart(makeMesh(`amp_plug_barrel_${i + 1}`, barrelGeo, matChrome));
      barrel.rotation.x = Math.PI * 0.5;
      barrel.position.set(ox, oy, baseZ);

      const boot = makeMesh(`amp_plug_boot_${i + 1}`, bootGeo, matRubber);
      boot.rotation.x = Math.PI * 0.5;
      boot.position.set(ox, oy, baseZ);

      const ring = makeMesh(`amp_plug_keyring_${i + 1}`, ringGeo, matChrome);
      ring.rotation.y = Math.PI * 0.35 + (rand() - 0.5) * 0.25;
      ring.position.set(ox, oy - rRing * 0.85, baseZ + 0.050 * S);

      const fob = makeMesh(`amp_plug_fob_${i + 1}`, pickGeo, i % 2 === 0 ? matFob : matPiping);
      fob.position.set(ox, oy - rRing * 1.9 - 0.010 * S, baseZ + 0.050 * S);
      fob.rotation.set(0.08, (rand() - 0.5) * 0.35, (rand() - 0.5) * 0.18);

      plugHost.add(shaft, barrel, boot, ring, fob);
    }

    shaftGeo.dispose();
    barrelGeo.dispose();
    bootGeo.dispose();
    ringGeo.dispose();
    pickGeo.dispose();
  }

  // Standard Sockets & Analytical Collider
  addSocket('slot_1', animGroup, [L.jackXs[0], L.faceY - 0.004 * S, L.faceFrontZ + 0.010 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.jackXs[1], L.faceY - 0.004 * S, L.faceFrontZ + 0.010 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_3', animGroup, [L.jackXs[2], L.faceY - 0.004 * S, L.faceFrontZ + 0.010 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.footH + L.h, L.d * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_jack_rack_body',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}