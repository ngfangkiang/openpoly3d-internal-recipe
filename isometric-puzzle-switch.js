// Asset: isometric_puzzle_switch | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'isometric_puzzle_switch',
  name: 'Isometric Puzzle Switch',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'puzzle_mechanism', 'customizable_colorway'],
  sceneTags: ['isometric', 'puzzle', 'switch', 'lever', 'trigger', 'dungeon', 'mechanism'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the recessed lever channel for activation sparks or status VFX',
    top_stack: 'Tip of the articulated puzzle lever for glowing beacon VFX or small charms',
    slot_1: 'Rear power conduit port for linking floor cables or signal relays'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'temple_stone',
      options: ['temple_stone', 'gilded_ruin', 'cyber_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.14,
      step: 0.04
    },
    hasGuardRails: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    triggered: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Temple Stone Switch',
      values: { colorway: 'temple_stone', accentColor: '', pedestalWidth: 0.86, hasGuardRails: true, triggered: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Slate Toggle',
      values: { colorway: 'cyber_slate', accentColor: '', pedestalWidth: 0.68, hasGuardRails: false, triggered: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Gilded Master Switch',
      values: { colorway: 'gilded_ruin', accentColor: '', pedestalWidth: 1.12, hasGuardRails: true, triggered: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Activated Arcane Relay',
      values: { colorway: 'cyber_slate', accentColor: '#00E5FF', pedestalWidth: 0.90, hasGuardRails: true, triggered: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Unshielded Lever',
      values: { colorway: 'gilded_ruin', accentColor: '#FF9E2C', pedestalWidth: 1.04, hasGuardRails: false, triggered: 0.5, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'isometric_pressure_plate',
    'puzzle_floor_conduit',
    'arcane_locked_gate',
    'sliding_rune_block'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['temple_stone', 'gilded_ruin', 'cyber_slate'], 'temple_stone');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalWidth = clamp(options.pedestalWidth, 0.68, 1.14, 0.86);
  const hasGuardRails = options.hasGuardRails !== undefined ? Boolean(options.hasGuardRails) : true;
  const triggered = clamp(options.triggered, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pedestalWidth, hasGuardRails, triggered, nightMode, scale: scaleVal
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
    temple_stone: { stone: '#7C8592', trim: '#535B68', brass: '#D4A24C', iron: '#3A414A', grip: '#C93B4B', core: '#00E5FF', glass: '#8FD3F4' },
    gilded_ruin:  { stone: '#948673', trim: '#6A5E4E', brass: '#E2B44B', iron: '#433A32', grip: '#2F6FD6', core: '#FF9E2C', glass: '#B5E4FA' },
    cyber_slate:  { stone: '#464F5D', trim: '#2E343F', brass: '#B8C4D0', iron: '#262C35', grip: '#FF3B6B', core: '#00E5FF', glass: '#8FD3F4' }
  };
  const pal = PALETTES[colorway] || PALETTES.temple_stone;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const baseW = pedestalWidth * S;
  const baseD = Math.max(0.62 * S, pedestalWidth * 0.84 * S);
  const footH = 0.042 * S;
  const plinthH = 0.14 * S;
  const upperW = baseW - 0.09 * S;
  const upperD = baseD - 0.09 * S;
  const upperH = 0.19 * S;
  const deckW = upperW - 0.10 * S;
  const deckD = upperD - 0.08 * S;
  const deckH = 0.075 * S;
  const deckTopY = footH + plinthH + upperH + deckH;
  const axleY = deckTopY + 0.068 * S;
  const cheekSpanX = Math.min(0.14 * S, deckW * 0.24);
  const leverLen = 0.44 * S;
  const leverAngleRad = (-0.58 + triggered * 1.16);
  const rAxle = 0.036 * S;
  const rShaft = 0.026 * S;
  const rGrip = 0.046 * S;
  const rRivet = 0.012 * S;
  const rBeacon = 0.042 * S;
  const rCable = 0.022 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, baseW, baseD, footH, plinthH, upperW, upperD, upperH,
    deckW, deckD, deckH, deckTopY, axleY, cheekSpanX, leverLen,
    leverAngleRad, rAxle, rShaft, rGrip, rRivet, rBeacon, rCable, smoothness
  });

  const matStone = makeMat('mat_switch_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_switch_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.68, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_switch_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_switch_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGrip = makeMat('mat_switch_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.50, metalness: 0.04,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_switch_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.14,
    transparent: true, opacity: 0.38, depthWrite: false
  });
  const matCore = makeMat('mat_switch_core', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.12,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : (0.20 + triggered * 0.45),
    dayEmissive: coreHex, dayEmissiveIntensity: 0.20 + triggered * 0.45,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.temple_stone;
    const cHex = rHex(applied.accentColor, p.core);
    const trig = typeof applied.triggered === 'number' ? applied.triggered : triggered;
    if (matByName.mat_switch_stone) matByName.mat_switch_stone.color.set(p.stone);
    if (matByName.mat_switch_trim) matByName.mat_switch_trim.color.set(p.trim);
    if (matByName.mat_switch_brass) matByName.mat_switch_brass.color.set(p.brass);
    if (matByName.mat_switch_iron) matByName.mat_switch_iron.color.set(p.iron);
    if (matByName.mat_switch_grip) matByName.mat_switch_grip.color.set(p.grip);
    if (matByName.mat_switch_glass) matByName.mat_switch_glass.color.set(p.glass);
    if (matByName.mat_switch_core) {
      matByName.mat_switch_core.color.set(cHex);
      setDayEmissive(matByName.mat_switch_core, cHex, 0.20 + trig * 0.45);
      setNightEmissive(matByName.mat_switch_core, cHex, 1.45);
    }
  });

  // --- Primary Base Plinth & Stepped Housing ---
  const plinthGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.baseW, L.plinthH, L.baseD, 0.024 * S, 2, L.smoothness, 0.96)
  );
  const plinthMesh = markNamedPart(makeMesh('switch_plinth_base', plinthGeo, matStone));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const upperGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.upperW, L.upperH + 0.014 * S, L.upperD, 0.022 * S, 2, L.smoothness, 0.94)
  );
  const upperMesh = markNamedPart(makeMesh('switch_pedestal_body', upperGeo, matTrim));
  upperMesh.position.set(0, L.footH + L.plinthH + L.upperH * 0.5 - 0.007 * S, 0);
  animGroup.add(upperMesh);
  upperGeo.dispose();

  const deckGeo = makeRecessedPanel(
    L.deckW, L.deckH + 0.012 * S, L.deckD,
    Math.max(0.065 * S, (L.deckW - L.cheekSpanX * 2.0) * 0.36),
    L.deckH * 0.72, 0.012 * S, { upAxis: '+y' }
  );
  const deckMesh = markNamedPart(makeMesh('switch_recessed_deck', deckGeo, matStone));
  deckMesh.position.set(0, L.footH + L.plinthH + L.upperH + L.deckH * 0.5 - 0.006 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // --- Corner Feet, Brass Brackets & Chunky Rivets ---
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.footH + 0.012 * S, 0.14 * S, 0.014 * S, 1, 2.6));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.upperH * 0.88, 0.068 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`switch_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.075 * S), L.footH * 0.5 + 0.004 * S, sz * (L.baseD * 0.5 - 0.075 * S));
      animGroup.add(foot);

      const bracket = makeMesh(`switch_corner_bracket_${tag}`, bracketGeo, matBrass);
      bracket.position.set(sx * (L.upperW * 0.5 - 0.022 * S), L.footH + L.plinthH + L.upperH * 0.48, sz * (L.upperD * 0.5 - 0.022 * S));
      animGroup.add(bracket);

      const rivetTop = makeMesh(`switch_rivet_top_${tag}`, rivetGeo, matBrass);
      rivetTop.position.set(sx * (L.upperW * 0.5 - 0.022 * S), L.footH + L.plinthH + L.upperH * 0.82, sz * (L.upperD * 0.5 + 0.012 * S));
      animGroup.add(rivetTop);

      const rivetBot = makeMesh(`switch_rivet_bot_${tag}`, rivetGeo, matIron);
      rivetBot.position.set(sx * (L.baseW * 0.5 - 0.055 * S), L.footH + L.plinthH * 0.52, sz * (L.baseD * 0.5 - 0.002 * S));
      animGroup.add(rivetBot);
    }
  }
  footGeo.dispose();
  bracketGeo.dispose();
  rivetGeo.dispose();

  // --- Sculpted Side Trunnion Cheeks & Brass Bushings ---
  const cheekPts = [
    [-0.125 * S, -0.025 * S],
    [0.125 * S, -0.025 * S],
    [0.092 * S, 0.095 * S],
    [0.042 * S, 0.132 * S],
    [-0.042 * S, 0.132 * S],
    [-0.092 * S, 0.095 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.044 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const bushingGeo = makeLatheProfile([
    [0, 0], [L.rAxle * 1.48, 0], [L.rAxle * 1.48, 0.018 * S],
    [L.rAxle * 1.18, 0.026 * S], [L.rAxle * 1.18, 0.038 * S], [0, 0.038 * S]
  ], 14);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`switch_trunnion_cheek_${sideTag}`, cheekGeo, matIron));
    cheek.position.set(sx * L.cheekSpanX, L.deckTopY - 0.012 * S, 0);
    animGroup.add(cheek);

    const bushing = makeMesh(`switch_axle_bushing_${sideTag}`, bushingGeo, matBrass);
    bushing.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    bushing.position.set(sx * (L.cheekSpanX + 0.014 * S), L.axleY, 0);
    animGroup.add(bushing);
  }
  cheekGeo.dispose();
  bushingGeo.dispose();

  // --- Front Indicator Plate, Emissive Strip & Isometric Rune Decal ---
  const frontPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.upperW * 0.52, L.upperH * 0.62, 0.026 * S, 0.008 * S, 1, 2.6));
  const frontPlate = markNamedPart(makeMesh('switch_front_plate', frontPlateGeo, matIron));
  frontPlate.position.set(0, L.footH + L.plinthH + L.upperH * 0.50, L.upperD * 0.5 + 0.006 * S);
  animGroup.add(frontPlate);
  frontPlateGeo.dispose();

  const frontStripGeo = makeRoundedBox(L.upperW * 0.34, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.4);
  const frontStrip = makeMesh('switch_front_status_bar', frontStripGeo, matCore, false);
  frontStrip.position.set(0, L.footH + L.plinthH + L.upperH * 0.72, L.upperD * 0.5 + 0.016 * S);
  animGroup.add(frontStrip);
  frontStripGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_switch_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.20);
    ctx2d.lineTo(w * 0.68, h * 0.50);
    ctx2d.lineTo(w * 0.5, h * 0.80);
    ctx2d.lineTo(w * 0.32, h * 0.50);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(triggered >= 0.5 ? 'ON' : 'OFF', w * 0.5, h * 0.50, w - 48);
  }, {
    width: 256, height: 128, roughness: 0.32, metalness: 0.20,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.14,
    nightEmissive: coreHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  mountSurfaceDecal('switch_front_rune_decal', frontPlate, matRuneDecal, [L.upperW * 0.42, L.upperH * 0.44], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Rear Power Junction & Floor Conduit Cables (Back-3/4 Polish) ---
  const rearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.upperW * 0.44, L.upperH * 0.68, 0.075 * S, 0.012 * S, 1, 2.5));
  const rearBox = markNamedPart(makeMesh('switch_rear_junction', rearBoxGeo, matIron));
  rearBox.position.set(0, L.footH + L.plinthH + L.upperH * 0.46, -(L.upperD * 0.5 + 0.022 * S));
  animGroup.add(rearBox);
  rearBoxGeo.dispose();

  const rearCollarGeo = makeRoundedBox(L.upperW * 0.28, 0.036 * S, 0.032 * S, 0.008 * S, 1, 2.4);
  const rearCollar = makeMesh('switch_rear_port_collar', rearCollarGeo, matBrass);
  rearCollar.position.set(0, L.footH + L.plinthH + L.upperH * 0.66, -(L.upperD * 0.5 + 0.052 * S));
  animGroup.add(rearCollar);
  rearCollarGeo.dispose();

  for (const sx of [-1, 1]) {
    const cablePts = [
      [sx * 0.065 * S, L.footH + L.plinthH + L.upperH * 0.36, -(L.upperD * 0.5 + 0.042 * S)],
      [sx * 0.085 * S, L.footH + L.plinthH * 0.85, -(L.baseD * 0.5 + 0.045 * S)],
      [sx * 0.105 * S, L.footH + 0.018 * S, -(L.baseD * 0.5 + 0.012 * S)],
      [sx * 0.105 * S, L.footH + 0.018 * S, -(L.baseD * 0.5 - 0.045 * S)]
    ];
    const cableGeo = makeTaperedTube(cablePts, [L.rCable, L.rCable * 0.94, L.rCable * 0.94, L.rCable], 14, 8);
    const cable = makeMesh(`switch_rear_conduit_${sx > 0 ? 'l' : 'r'}`, cableGeo, matBrass);
    animGroup.add(cable);
    cableGeo.dispose();
  }

  // --- Articulated Lever Rig (Zeroed Rest Pose + Preview Offset) ---
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.axleY, 0], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-42, 42] },
    defaultOpenRatio: triggered
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', { rot: [L.leverAngleRad, 0, 0] });

  const axleHalfSpan = L.cheekSpanX + 0.016 * S;
  const axleGeo = makeLatheProfile([
    [0, -axleHalfSpan], [L.rAxle, -axleHalfSpan], [L.rAxle, axleHalfSpan], [0, axleHalfSpan]
  ], 14);
  const axleMesh = markNamedPart(makeMesh('lever_axle_drum', axleGeo, matIron));
  axleMesh.rotation.z = -Math.PI * 0.5;
  leverOffset.add(axleMesh);
  axleGeo.dispose();

  const yokeCollarY = 0.11 * S;
  for (const sx of [-1, 1]) {
    const yokeArm = makeStrutBetween(
      `lever_yoke_arm_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.cheekSpanX * 0.52), 0, 0],
      [sx * (L.rShaft * 0.72), yokeCollarY, 0],
      [0.018 * S, 0.016 * S],
      matBrass,
      { embed: 0.016 * S, radialSeg: 8, parent: leverOffset }
    );
    yokeArm.castShadow = true;
  }

  const shaftGeo = makeLatheProfile([
    [0, yokeCollarY - 0.02 * S],
    [L.rShaft * 1.65, yokeCollarY - 0.02 * S],
    [L.rShaft * 1.65, yokeCollarY + 0.032 * S],
    [L.rShaft * 1.12, yokeCollarY + 0.048 * S],
    [L.rShaft * 0.92, L.leverLen * 0.68],
    [L.rShaft * 1.32, L.leverLen - 0.035 * S],
    [L.rShaft * 1.32, L.leverLen],
    [0, L.leverLen]
  ], 14);
  const shaftMesh = markNamedPart(makeMesh('lever_main_shaft', shaftGeo, matIron));
  leverOffset.add(shaftMesh);
  shaftGeo.dispose();

  const gripBarW = 0.24 * S;
  const gripGeo = makeRoundedBox(gripBarW, L.rGrip * 1.72, L.rGrip * 1.72, L.rGrip * 0.52, 2, 2.2);
  const gripMesh = markNamedPart(makeMesh('lever_handle_grip', gripGeo, matGrip));
  gripMesh.position.set(0, L.leverLen + L.rGrip * 0.32, 0);
  leverOffset.add(gripMesh);
  gripGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0], [L.rGrip * 0.92, 0], [L.rGrip * 0.92, 0.022 * S],
    [L.rGrip * 0.68, 0.036 * S], [0, 0.036 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`lever_grip_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (gripBarW * 0.5 - 0.008 * S), L.leverLen + L.rGrip * 0.32, 0);
    leverOffset.add(cap);
  }
  capGeo.dispose();

  // --- Standard core_pivot Energy Crystal at Lever Crown ---
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', leverOffset, [0, L.leverLen + L.rGrip * 1.28, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0.0 }
  }));

  const bezelGeo = makeLatheProfile([
    [0, -0.028 * S], [0.044 * S, -0.028 * S], [0.052 * S, -0.006 * S],
    [0.038 * S, 0.008 * S], [0, 0.008 * S]
  ], 12);
  const coreBezel = makeMesh('lever_core_bezel', bezelGeo, matBrass);
  corePivot.add(coreBezel);
  bezelGeo.dispose();

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.048 * S, 0)));
  const crystalMesh = markNamedPart(makeMesh('lever_energy_crystal', crystalGeo, matCore, false));
  crystalMesh.scale.set(0.88, 1.24, 0.88);
  crystalMesh.position.set(0, 0.042 * S, 0);
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  // --- Optional Structure: Side Bumper Guard Rails & Twin Status Beacons ---
  if (hasGuardRails) {
    const railX = L.baseW * 0.5 - 0.042 * S;
    const railBaseY = L.footH + L.plinthH - 0.014 * S;
    const railTopY = L.deckTopY + 0.028 * S;
    const railHalfZ = L.upperD * 0.36;
    const flangeGeo = makeRoundedBox(0.064 * S, 0.026 * S, 0.064 * S, 0.008 * S, 1, 2.5);
    const beaconBaseGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 1.25, 0], [L.rBeacon * 1.15, 0.026 * S],
      [L.rBeacon * 0.96, 0.042 * S], [0, 0.042 * S]
    ], 12);
    const beaconCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeacon * 0.52, 0)));
    const beaconDomeGeo = new THREE.SphereGeometry(L.rBeacon * 0.88, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.62);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const railPts = [
        [sx * railX, railBaseY, -railHalfZ],
        [sx * railX, railTopY, -railHalfZ * 0.82],
        [sx * railX, railTopY, railHalfZ * 0.82],
        [sx * railX, railBaseY, railHalfZ]
      ];
      const railGeo = makeTaperedTube(railPts, 0.018 * S, 16, 8);
      const railMesh = markNamedPart(makeMesh(`switch_guard_rail_${sideTag}`, railGeo, matIron));
      animGroup.add(railMesh);
      railGeo.dispose();

      for (const sz of [-1, 1]) {
        const flange = makeMesh(`switch_rail_flange_${sideTag}_${sz > 0 ? 'f' : 'b'}`, flangeGeo, matBrass);
        flange.position.set(sx * railX, railBaseY + 0.018 * S, sz * railHalfZ);
        animGroup.add(flange);
      }

      const bX = sx * (L.upperW * 0.5 - 0.072 * S);
      const bZ = L.upperD * 0.5 - 0.068 * S;
      const bY = L.footH + L.plinthH + L.upperH - 0.008 * S;

      const bBase = makeMesh(`switch_beacon_base_${sideTag}`, beaconBaseGeo, matBrass);
      bBase.position.set(bX, bY, bZ);
      animGroup.add(bBase);

      const bCore = makeMesh(`switch_beacon_core_${sideTag}`, beaconCoreGeo, matCore, false);
      bCore.position.set(bX, bY + 0.056 * S, bZ);
      animGroup.add(bCore);

      const bDome = makeMesh(`switch_beacon_dome_${sideTag}`, beaconDomeGeo, matGlass, false);
      bDome.position.set(bX, bY + 0.044 * S, bZ);
      animGroup.add(bDome);
    }
    flangeGeo.dispose();
    beaconBaseGeo.dispose();
    beaconCoreGeo.dispose();
    beaconDomeGeo.dispose();
  }

  // --- Standard Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, L.deckTopY - 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', leverOffset, [0, L.leverLen + L.rGrip * 1.95, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.footH + L.plinthH + L.upperH * 0.66, -(L.upperD * 0.5 + 0.068 * S)], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_switch_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(leverOffset, {
    name: 'col_switch_lever',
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