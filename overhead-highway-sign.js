// Asset: overhead_highway_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Truss gantry overhead highway sign with concrete footings, modular lane panels, catwalk, floodlights & night illumination

export const meta = {
  id: 'overhead_highway_sign',
  name: 'Overhead Highway Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 3.4,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'wayfinding_signage', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['highway', 'sign', 'gantry', 'road', 'city', 'signage', 'billboard', 'traffic'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of overhead truss for traffic cameras, radar sensors, or antennas',
    slot_1: 'Left gantry tower cap mount for auxiliary signal beacons or sensors',
    slot_2: 'Right gantry tower cap mount for auxiliary signal beacons or sensors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'interstate_green',
      options: ['interstate_green', 'expressway_blue', 'urban_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spanWidth: {
      type: 'number',
      group: 'proportion',
      default: 5.6,
      min: 4.4,
      max: 7.2,
      step: 0.4
    },
    panelCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasCatwalkAndLights: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Interstate Dual-Lane Gantry',
      values: { colorway: 'interstate_green', accentColor: '', spanWidth: 5.6, panelCount: 2, hasCatwalkAndLights: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Single-Sign Span',
      values: { colorway: 'expressway_blue', accentColor: '', spanWidth: 4.4, panelCount: 1, hasCatwalkAndLights: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Three-Lane Highway Gantry',
      values: { colorway: 'interstate_green', accentColor: '', spanWidth: 7.2, panelCount: 3, hasCatwalkAndLights: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Expressway Night Illuminated',
      values: { colorway: 'expressway_blue', accentColor: '#00E5FF', spanWidth: 6.0, panelCount: 2, hasCatwalkAndLights: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Urban Detour Triple-Panel',
      values: { colorway: 'urban_amber', accentColor: '#FF9E2C', spanWidth: 5.2, panelCount: 3, hasCatwalkAndLights: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'highway_speed_camera_pole',
    'toll_plaza_canopy_sign',
    'digital_variable_message_sign',
    'exit_ramp_chevron_board'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeStrutBetween,
    makeTaperedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['interstate_green', 'expressway_blue', 'urban_amber'], 'interstate_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spanWidth = clamp(options.spanWidth, 4.4, 7.2, 5.6);
  const panelCount = clampInt(options.panelCount, 1, 3, 2);
  const hasCatwalkAndLights = options.hasCatwalkAndLights !== undefined ? Boolean(options.hasCatwalkAndLights) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, spanWidth, panelCount, hasCatwalkAndLights, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: 'interactive_prop', sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    interstate_green: {
      signBg: '#196B46', signBack: '#2D5A47', signText: '#F7FAFC', badgeBg: '#2359A8', badgeTop: '#C93B4B',
      steel: '#A9B6C4', darkIron: '#3B4450', concrete: '#8A919B', hazard: '#E8B838',
      lampGlow: '#FFF2CC', beacon: '#FF9E2C', routeCode: 'I-95'
    },
    expressway_blue: {
      signBg: '#1B5CA8', signBack: '#2A4E7A', signText: '#F8FBFF', badgeBg: '#1C8A52', badgeTop: '#F2C94C',
      steel: '#BAC6D2', darkIron: '#363E4A', concrete: '#939AA4', hazard: '#E5A932',
      lampGlow: '#E0F7FF', beacon: '#00E5FF', routeCode: 'E-40'
    },
    urban_amber: {
      signBg: '#D6821E', signBack: '#6E4B23', signText: '#1D222B', badgeBg: '#2E3440', badgeTop: '#E63946',
      steel: '#8C97A4', darkIron: '#323842', concrete: '#7D838C', hazard: '#F2C94C',
      lampGlow: '#FFE6B0', beacon: '#FF9E2C', routeCode: 'M-1'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.interstate_green;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const lampHex = resolveHex(accentColor, pal.lampGlow);

  const S = scaleVal;
  const halfSpan = spanWidth * 0.5 * S;
  const footingW = 0.62 * S;
  const footingH = 0.56 * S;
  const footingD = 0.96 * S;
  const plateH = 0.055 * S;
  const colHalfD = 0.24 * S;
  const rCol = 0.068 * S;
  const rChord = 0.056 * S;
  const rBrace = 0.028 * S;
  const clearanceH = 2.68 * S;
  const trussH = 0.62 * S;
  const trussBotY = clearanceH;
  const trussTopY = clearanceH + trussH;
  const trussHalfD = colHalfD;
  const ribD = 0.075 * S;
  const signH = 1.04 * S;
  const signD = 0.068 * S;
  const signCenterY = trussBotY + trussH * 0.54;
  const signCenterZ = trussHalfD + rChord + ribD * 0.72 + signD * 0.5;
  const catwalkD = 0.44 * S;
  const catwalkY = trussBotY - 0.14 * S;
  const catwalkZ = signCenterZ + signD * 0.5 + catwalkD * 0.5 + 0.06 * S;

  const L = strictLayout({
    S, halfSpan, footingW, footingH, footingD, plateH, colHalfD,
    rCol, rChord, rBrace, clearanceH, trussH, trussBotY, trussTopY,
    trussHalfD, ribD, signH, signD, signCenterY, signCenterZ,
    catwalkD, catwalkY, catwalkZ
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matConcrete = makeMat('mat_gantry_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matSteel = makeMat('mat_gantry_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal'
  });
  const matDarkIron = makeMat('mat_gantry_dark_iron', 'metal_hardware', {
    color: pal.darkIron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82
  });
  const matSignBody = makeMat('mat_sign_body', 'primary_surface', {
    color: pal.signBack, roughness: 0.46, metalness: 0.14
  });
  const matTrimWhite = makeMat('mat_sign_trim', 'secondary_trim', {
    color: '#EEF3F7', roughness: 0.40, metalness: 0.08
  });
  const matHazard = makeMat('mat_gantry_hazard', 'secondary_trim', {
    color: pal.hazard, roughness: 0.48, metalness: 0.06
  });
  const matLampGlow = makeMat('mat_sign_lamp_glow', 'emissive_core', {
    color: lampHex, roughness: 0.14, metalness: 0.08,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.18,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matBeacon = makeMat('mat_sign_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.24,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.interstate_green;
    const bHex = rHex(applied.accentColor, p.beacon);
    const lHex = rHex(applied.accentColor, p.lampGlow);
    if (matByName.mat_gantry_concrete) matByName.mat_gantry_concrete.color.set(p.concrete);
    if (matByName.mat_gantry_steel) matByName.mat_gantry_steel.color.set(p.steel);
    if (matByName.mat_gantry_dark_iron) matByName.mat_gantry_dark_iron.color.set(p.darkIron);
    if (matByName.mat_sign_body) matByName.mat_sign_body.color.set(p.signBack);
    if (matByName.mat_gantry_hazard) matByName.mat_gantry_hazard.color.set(p.hazard);
    if (matByName.mat_sign_lamp_glow) {
      matByName.mat_sign_lamp_glow.color.set(lHex);
      setDayEmissive(matByName.mat_sign_lamp_glow, lHex, 0.18);
      setNightEmissive(matByName.mat_sign_lamp_glow, lHex, 1.55);
    }
    if (matByName.mat_sign_beacon) {
      matByName.mat_sign_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_sign_beacon, bHex, 0.24);
      setNightEmissive(matByName.mat_sign_beacon, bHex, 1.65);
    }
  });

  // 1. Concrete Footings, Baseplates & Twin Truss Towers
  const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footingW, L.footingH, L.footingD, 0.035 * S, {
    segments: 2, smoothness: smooth, taper: 0.84, taperAnchor: 'bottom'
  }));
  const hazardCollarGeo = makeRoundedBox(L.footingW * 0.94, 0.085 * S, L.footingD * 0.94, 0.015 * S, 1, smooth);
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footingW * 0.72, L.plateH, L.footingD * 0.76, 0.012 * S, 1, smooth));
  const boltGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.048 * S, 6);
  const colCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rCol * 2.5, 0.07 * S, L.colHalfD * 2 + L.rCol * 2.6, 0.014 * S, 1, smooth));
  const towerTopY = L.trussTopY + L.rChord * 1.1;

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const tx = sgn * L.halfSpan;

    const footing = markNamedPart(makeMesh(`gantry_footing_${tag}`, footingGeo, matConcrete));
    footing.position.set(tx, L.footingH * 0.5, 0);
    animGroup.add(footing);

    const collar = makeMesh(`gantry_footing_stripe_${tag}`, hazardCollarGeo, matHazard);
    collar.position.set(tx, L.footingH * 0.32, 0);
    animGroup.add(collar);

    const plate = markNamedPart(makeMesh(`gantry_baseplate_${tag}`, plateGeo, matDarkIron));
    plate.position.set(tx, L.footingH + L.plateH * 0.42, 0);
    animGroup.add(plate);

    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`gantry_bolt_${tag}_${bx > 0 ? 'a' : 'b'}_${bz > 0 ? 'f' : 'r'}`, boltGeo, matSteel);
        bolt.position.set(tx + bx * L.footingW * 0.26, L.footingH + L.plateH + 0.012 * S, bz * L.footingD * 0.28);
        animGroup.add(bolt);
      }
    }

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const post = markNamedPart(makeStrutBetween(
        `gantry_tower_post_${tag}_${zTag}`,
        [tx, L.footingH + L.plateH * 0.4, sz * L.colHalfD],
        [tx, towerTopY, sz * L.colHalfD],
        L.rCol, matSteel, { embed: 0.03 * S, radialSeg: 8 }
      ));
      animGroup.add(post);
    }

    const cap = makeMesh(`gantry_tower_cap_${tag}`, colCapGeo, matDarkIron);
    cap.position.set(tx, towerTopY + 0.025 * S, 0);
    animGroup.add(cap);

    const colBays = 4;
    const colStartY = L.footingH + L.plateH + 0.14 * S;
    const colSpanY = L.trussBotY - colStartY;
    for (let i = 0; i <= colBays; i++) {
      const yCur = colStartY + (colSpanY * i) / colBays;
      const rung = makeStrutBetween(
        `gantry_tower_rung_${tag}_${i}`,
        [tx, yCur, -L.colHalfD], [tx, yCur, L.colHalfD],
        L.rBrace * 1.05, matSteel, { embed: 0.025 * S, radialSeg: 6 }
      );
      animGroup.add(rung);
      if (i < colBays) {
        const yNext = colStartY + (colSpanY * (i + 1)) / colBays;
        const zA = i % 2 === 0 ? -L.colHalfD : L.colHalfD;
        const zB = -zA;
        const diag = makeStrutBetween(
          `gantry_tower_diag_${tag}_${i}`,
          [tx, yCur, zA], [tx, yNext, zB],
          L.rBrace * 0.9, matSteel, { embed: 0.022 * S, radialSeg: 6 }
        );
        animGroup.add(diag);
      }
    }
  }
  footingGeo.dispose(); hazardCollarGeo.dispose(); plateGeo.dispose(); boltGeo.dispose(); colCapGeo.dispose();

  // Asymmetric Electrical Control Cabinet on Right (-X) Tower
  const cabW = 0.28 * S;
  const cabH = 0.46 * S;
  const cabD = 0.24 * S;
  const cabX = -L.halfSpan - L.rCol - cabW * 0.44;
  const cabY = L.footingH + 0.88 * S;
  const cabGeo = makeRecessedPanel(cabW, cabH, cabD, 0.032 * S, 0.036 * S, 0.012 * S, { upAxis: '+z' });
  const cabinet = markNamedPart(makeMesh('gantry_control_cabinet', cabGeo, matDarkIron));
  cabinet.position.set(cabX, cabY, 0);
  animGroup.add(cabinet);
  cabGeo.dispose();

  const cabStripe = makeMesh('gantry_cabinet_stripe', makeRoundedBox(cabW * 0.72, 0.055 * S, 0.014 * S, 0.004 * S, 1, smooth), matHazard);
  cabStripe.position.set(cabX, cabY + cabH * 0.22, cabD * 0.5 - 0.024 * S);
  animGroup.add(cabStripe);

  const cabLed = makeMesh('gantry_cabinet_led', new THREE.SphereGeometry(0.018 * S, 8, 6), matBeacon, false);
  cabLed.position.set(cabX + cabW * 0.24, cabY + cabH * 0.34, cabD * 0.5 - 0.020 * S);
  animGroup.add(cabLed);

  const conduitGeo = makeTaperedTube([
    [cabX + cabW * 0.28, cabY + cabH * 0.46, 0],
    [cabX + cabW * 0.32, cabY + cabH * 0.72, -L.colHalfD * 0.4],
    [-L.halfSpan, L.trussBotY - 0.10 * S, -L.colHalfD]
  ], 0.020 * S, 10, 6);
  const conduit = makeMesh('gantry_power_conduit', conduitGeo, matDarkIron);
  animGroup.add(conduit);
  conduitGeo.dispose();

  // 2. Overhead Box-Truss Span (4 Main Chords + Warren Bracing)
  const chordStartX = -L.halfSpan - L.rCol * 1.1;
  const chordEndX = L.halfSpan + L.rCol * 1.1;
  const chordDefs = [
    ['ft', L.trussTopY, L.trussHalfD],
    ['fb', L.trussBotY, L.trussHalfD],
    ['rt', L.trussTopY, -L.trussHalfD],
    ['rb', L.trussBotY, -L.trussHalfD]
  ];
  for (const [cTag, cy, cz] of chordDefs) {
    const chord = markNamedPart(makeStrutBetween(
      `gantry_truss_chord_${cTag}`,
      [chordStartX, cy, cz], [chordEndX, cy, cz],
      L.rChord, matSteel, { embed: 0.02 * S, radialSeg: 8 }
    ));
    animGroup.add(chord);
  }

  const bayCount = Math.max(6, Math.round(spanWidth * 1.35));
  const bayW = (L.halfSpan * 2) / bayCount;
  for (let i = 0; i <= bayCount; i++) {
    const bx = -L.halfSpan + i * bayW;
    if (i > 0 && i < bayCount) {
      for (const sz of [-1, 1]) {
        const vPost = makeStrutBetween(
          `truss_vert_${sz > 0 ? 'f' : 'r'}_${i}`,
          [bx, L.trussBotY, sz * L.trussHalfD], [bx, L.trussTopY, sz * L.trussHalfD],
          L.rBrace, matSteel, { embed: 0.022 * S, radialSeg: 6 }
        );
        animGroup.add(vPost);
      }
      for (const sy of [L.trussBotY, L.trussTopY]) {
        const hTie = makeStrutBetween(
          `truss_tie_${sy === L.trussTopY ? 't' : 'b'}_${i}`,
          [bx, sy, -L.trussHalfD], [bx, sy, L.trussHalfD],
          L.rBrace, matSteel, { embed: 0.022 * S, radialSeg: 6 }
        );
        animGroup.add(hTie);
      }
    }
    if (i < bayCount) {
      const bxNext = -L.halfSpan + (i + 1) * bayW;
      const yA = i % 2 === 0 ? L.trussBotY : L.trussTopY;
      const yB = i % 2 === 0 ? L.trussTopY : L.trussBotY;
      for (const sz of [-1, 1]) {
        const fDiag = makeStrutBetween(
          `truss_diag_${sz > 0 ? 'f' : 'r'}_${i}`,
          [bx, yA, sz * L.trussHalfD], [bxNext, yB, sz * L.trussHalfD],
          L.rBrace * 0.92, matSteel, { embed: 0.022 * S, radialSeg: 6 }
        );
        animGroup.add(fDiag);
      }
      const zA = i % 2 === 0 ? -L.trussHalfD : L.trussHalfD;
      const zB = -zA;
      const topDiag = makeStrutBetween(
        `truss_top_diag_${i}`,
        [bx, L.trussTopY, zA], [bxNext, L.trussTopY, zB],
        L.rBrace * 0.85, matSteel, { embed: 0.022 * S, radialSeg: 6 }
      );
      animGroup.add(topDiag);
    }
  }

  // 3. Overhead Highway Sign Panels + High-Res Decals + Rear Stiffeners + Exit Tab
  const usableSpan = L.halfSpan * 2 - 0.56 * S;
  const panelGap = 0.22 * S;
  const maxPanelW = panelCount === 1 ? Math.min(usableSpan * 0.68, 3.1 * S) : (usableSpan - panelGap * (panelCount - 1)) / panelCount;
  const panelW = clamp(maxPanelW, 1.32 * S, 3.1 * S, 1.9 * S);
  const totalPanelsW = panelCount * panelW + (panelCount - 1) * panelGap;
  const firstPanelX = -totalPanelsW * 0.5 + panelW * 0.5;

  const PANEL_COPY = [
    { title: 'METRO CENTER', sub: 'NORTH  ·  2 KM', arrow: 'down', shield: pal.routeCode },
    { title: 'AIRPORT / PORT', sub: 'EXIT 14B  ·  500 M', arrow: 'right', shield: 'EXIT' },
    { title: 'EXPRESS LANE', sub: 'OPEN  ·  TOLL FREE', arrow: 'down', shield: 'EXP' }
  ];

  const signPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(panelW, L.signH, L.signD, 0.022 * S, 2, smooth));
  const ribGeo = makeRoundedBox(0.064 * S, L.signH * 0.92, L.ribD, 0.010 * S, 1, smooth);
  const rearBarGeo = makeRoundedBox(panelW * 0.92, 0.044 * S, 0.032 * S, 0.008 * S, 1, smooth);

  for (let pIdx = 0; pIdx < panelCount; pIdx++) {
    const px = firstPanelX + pIdx * (panelW + panelGap);
    const copy = PANEL_COPY[pIdx % PANEL_COPY.length];

    const panelMesh = markNamedPart(makeMesh(`highway_sign_panel_${pIdx + 1}`, signPanelGeo, matSignBody));
    panelMesh.position.set(px, L.signCenterY, L.signCenterZ);
    animGroup.add(panelMesh);

    for (const rOff of [-panelW * 0.30, panelW * 0.30]) {
      const rib = makeMesh(`sign_mount_rib_${pIdx + 1}_${rOff > 0 ? 'l' : 'r'}`, ribGeo, matDarkIron);
      rib.position.set(px + rOff, L.signCenterY, L.trussHalfD + L.rChord + L.ribD * 0.36);
      animGroup.add(rib);
    }

    for (const barY of [L.signCenterY - L.signH * 0.28, L.signCenterY + L.signH * 0.28]) {
      const rearBar = makeMesh(`sign_rear_bar_${pIdx + 1}_${barY > L.signCenterY ? 't' : 'b'}`, rearBarGeo, matSteel);
      rearBar.position.set(px, barY, L.signCenterZ - L.signD * 0.5 - 0.014 * S);
      animGroup.add(rearBar);
    }

    const matFaceDecal = makeCanvasDecal(`mat_sign_face_${pIdx + 1}`, (ctx, w, h) => {
      ctx.fillStyle = pal.signBg;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = pal.signText;
      ctx.lineWidth = 12;
      ctx.strokeRect(14, 14, w - 28, h - 28);

      // Route shield badge
      const bx = 42;
      const by = 34;
      const bw = 98;
      const bh = 74;
      ctx.fillStyle = pal.badgeBg;
      ctx.fillRect(bx, by, bw, bh);
      ctx.fillStyle = pal.badgeTop;
      ctx.fillRect(bx, by, bw, 20);
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 4;
      ctx.strokeRect(bx, by, bw, bh);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 28px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(copy.shield, bx + bw * 0.5, by + bh * 0.65, bw - 14);

      // Main destination typography
      ctx.fillStyle = pal.signText;
      ctx.textAlign = 'left';
      ctx.font = 'bold 42px sans-serif';
      ctx.fillText(copy.title, 162, 74, w - 196);

      ctx.font = 'bold 24px sans-serif';
      ctx.fillText(copy.sub, 162, 124, w - 196);

      // Horizontal divider rule
      ctx.fillStyle = pal.signText;
      ctx.fillRect(42, 152, w - 84, 5);

      // Lane direction arrow
      ctx.fillStyle = pal.signText;
      const ax = w * 0.5;
      const ay = 204;
      ctx.beginPath();
      if (copy.arrow === 'right') {
        ctx.moveTo(ax - 36, ay + 14);
        ctx.lineTo(ax + 16, ay - 22);
        ctx.lineTo(ax + 6, ay - 32);
        ctx.lineTo(ax + 44, ay - 32);
        ctx.lineTo(ax + 34, ay + 6);
        ctx.lineTo(ax + 24, ay - 6);
        ctx.lineTo(ax - 24, ay + 26);
      } else {
        ctx.moveTo(ax - 12, ay - 34);
        ctx.lineTo(ax + 12, ay - 34);
        ctx.lineTo(ax + 12, ay + 4);
        ctx.lineTo(ax + 30, ay + 4);
        ctx.lineTo(ax, ay + 36);
        ctx.lineTo(ax - 30, ay + 4);
        ctx.lineTo(ax - 12, ay + 4);
      }
      ctx.closePath();
      ctx.fill();
    }, {
      width: 512, height: 256, roughness: 0.36, metalness: 0.06,
      emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.34 : 0.0,
      dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.0,
      nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.34
    });

    mountSurfaceDecal(`highway_sign_decal_${pIdx + 1}`, panelMesh, matFaceDecal, [panelW * 0.94, L.signH * 0.92], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  signPanelGeo.dispose(); ribGeo.dispose(); rearBarGeo.dispose();

  // Asymmetric Top-Right "EXIT 14" Auxiliary Rider Tab
  const tabW = 0.72 * S;
  const tabH = 0.28 * S;
  const tabX = firstPanelX + (panelCount - 1) * (panelW + panelGap) + panelW * 0.5 - tabW * 0.52;
  const tabY = L.signCenterY + L.signH * 0.5 + tabH * 0.5 + 0.04 * S;
  const tabMesh = markNamedPart(makeMesh(
    'sign_exit_tab',
    bakeConvexEdgeHighlight(makeRoundedBox(tabW, tabH, L.signD * 0.85, 0.015 * S, 1, smooth)),
    matSignBody
  ));
  tabMesh.position.set(tabX, tabY, L.signCenterZ);
  animGroup.add(tabMesh);

  for (const sOff of [-tabW * 0.28, tabW * 0.28]) {
    const strap = makeStrutBetween(
      `exit_tab_strap_${sOff > 0 ? 'l' : 'r'}`,
      [tabX + sOff, tabY, L.signCenterZ - L.signD * 0.48],
      [tabX + sOff, L.signCenterY + L.signH * 0.35, L.signCenterZ - L.signD * 0.48],
      0.018 * S, matDarkIron, { embed: 0.02 * S, radialSeg: 6 }
    );
    animGroup.add(strap);
  }

  const matTabDecal = makeCanvasDecal('mat_sign_exit_tab', (ctx, w, h) => {
    ctx.fillStyle = pal.signBg;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = pal.signText;
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = pal.signText;
    ctx.font = 'bold 54px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('EXIT 14', w * 0.5, h * 0.52, w - 36);
  }, {
    width: 256, height: 128, roughness: 0.36, metalness: 0.06,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.34 : 0.0,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.34
  });
  mountSurfaceDecal('sign_exit_tab_decal', tabMesh, matTabDecal, [tabW * 0.92, tabH * 0.88], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Optional Maintenance Catwalk, Overhead Floodlights & Top Warning Beacons
  if (hasCatwalkAndLights) {
    const walkW = totalPanelsW + 0.32 * S;
    const walkDeckGeo = makeRecessedPanel(walkW, 0.065 * S, L.catwalkD, 0.042 * S, 0.028 * S, 0.008 * S, { upAxis: '+y' });
    const walkDeck = markNamedPart(makeMesh('gantry_catwalk_deck', walkDeckGeo, matDarkIron));
    walkDeck.position.set(0, L.catwalkY, L.catwalkZ);
    animGroup.add(walkDeck);
    walkDeckGeo.dispose();

    const bracketCount = Math.max(3, panelCount + 1);
    const railTopY = L.catwalkY + 0.56 * S;
    const railFrontZ = L.catwalkZ + L.catwalkD * 0.5 - 0.025 * S;

    for (let b = 0; b < bracketCount; b++) {
      const bx = -walkW * 0.44 + (walkW * 0.88 * b) / (bracketCount - 1);
      const hArm = makeStrutBetween(
        `catwalk_arm_${b + 1}`,
        [bx, L.catwalkY - 0.01 * S, L.trussHalfD],
        [bx, L.catwalkY - 0.01 * S, L.catwalkZ + L.catwalkD * 0.45],
        0.024 * S, matSteel, { embed: 0.025 * S, radialSeg: 6 }
      );
      animGroup.add(hArm);

      const brace = makeStrutBetween(
        `catwalk_brace_${b + 1}`,
        [bx, L.trussBotY + 0.24 * S, L.trussHalfD],
        [bx, L.catwalkY, L.catwalkZ + L.catwalkD * 0.22],
        0.020 * S, matSteel, { embed: 0.025 * S, radialSeg: 6 }
      );
      animGroup.add(brace);

      const stanchion = makeStrutBetween(
        `catwalk_rail_post_${b + 1}`,
        [bx, L.catwalkY, railFrontZ],
        [bx, railTopY, railFrontZ],
        0.018 * S, matSteel, { embed: 0.02 * S, radialSeg: 6 }
      );
      animGroup.add(stanchion);
    }

    const topRail = markNamedPart(makeStrutBetween(
      'catwalk_handrail_top',
      [-walkW * 0.46, railTopY, railFrontZ],
      [walkW * 0.46, railTopY, railFrontZ],
      0.020 * S, matSteel, { embed: 0.02 * S, radialSeg: 6 }
    ));
    animGroup.add(topRail);

    const midRail = makeStrutBetween(
      'catwalk_handrail_mid',
      [-walkW * 0.46, L.catwalkY + 0.28 * S, railFrontZ],
      [walkW * 0.46, L.catwalkY + 0.28 * S, railFrontZ],
      0.016 * S, matSteel, { embed: 0.02 * S, radialSeg: 6 }
    );
    animGroup.add(midRail);

    // Sign-Washer Floodlights mounted along the Catwalk
    const lampCount = Math.max(2, panelCount);
    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.11 * S, 0.16 * S, 0.018 * S, 1, smooth));
    const lensGeo = makeRoundedBox(0.22 * S, 0.055 * S, 0.028 * S, 0.008 * S, 1, smooth);

    for (let li = 0; li < lampCount; li++) {
      const lx = lampCount === 1 ? 0 : -totalPanelsW * 0.34 + (totalPanelsW * 0.68 * li) / (lampCount - 1);
      const lampY = L.catwalkY + 0.18 * S;
      const lampZ = L.catwalkZ + L.catwalkD * 0.32;

      const armGeo = makeTaperedTube([
        [lx, L.catwalkY + 0.01 * S, L.catwalkZ + 0.04 * S],
        [lx, lampY + 0.02 * S, lampZ + 0.08 * S],
        [lx, lampY, lampZ]
      ], 0.018 * S, 8, 6);
      animGroup.add(makeMesh(`sign_floodlight_arm_${li + 1}`, armGeo, matDarkIron));
      armGeo.dispose();

      const housing = markNamedPart(makeMesh(`sign_floodlight_head_${li + 1}`, housingGeo, matDarkIron));
      housing.position.set(lx, lampY, lampZ);
      housing.rotation.x = -0.52;
      animGroup.add(housing);

      const lens = makeMesh(`sign_floodlight_lens_${li + 1}`, lensGeo, matLampGlow, false);
      lens.position.set(lx, lampY + 0.022 * S, lampZ - 0.072 * S);
      lens.rotation.x = -0.52;
      animGroup.add(lens);
    }
    housingGeo.dispose(); lensGeo.dispose();

    // Twin Top Corner Warning Beacons
    const beaconBaseGeo = new THREE.CylinderGeometry(0.068 * S, 0.082 * S, 0.09 * S, 8);
    const beaconDomeGeo = new THREE.SphereGeometry(0.062 * S, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.65);
    const beaconCapGeo = new THREE.CylinderGeometry(0.052 * S, 0.056 * S, 0.024 * S, 8);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const bx = sgn * L.halfSpan;
      const by = towerTopY + 0.095 * S;

      const bBase = makeMesh(`gantry_beacon_base_${tag}`, beaconBaseGeo, matDarkIron);
      bBase.position.set(bx, by, 0);
      animGroup.add(bBase);

      const bDome = markNamedPart(makeMesh(`gantry_beacon_dome_${tag}`, beaconDomeGeo, matBeacon, false));
      bDome.position.set(bx, by + 0.042 * S, 0);
      animGroup.add(bDome);

      const bCap = makeMesh(`gantry_beacon_cap_${tag}`, beaconCapGeo, matTrimWhite);
      bCap.position.set(bx, by + 0.105 * S, 0);
      animGroup.add(bCap);
    }
    beaconBaseGeo.dispose(); beaconDomeGeo.dispose(); beaconCapGeo.dispose();
  }

  // 5. Sockets & Roadway-Clear Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.trussTopY + L.rChord, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.halfSpan, towerTopY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-L.halfSpan, towerTopY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  const towerH = towerTopY + 0.12 * S;
  addCollider({
    name: 'col_tower_l',
    type: 'box',
    parentNode: animGroup,
    center: [L.halfSpan, towerH * 0.5, 0],
    halfExtents: [L.footingW * 0.52, towerH * 0.5, L.footingD * 0.52],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_tower_r',
    type: 'box',
    parentNode: animGroup,
    center: [-L.halfSpan - 0.12 * S, towerH * 0.5, 0],
    halfExtents: [L.footingW * 0.52 + 0.14 * S, towerH * 0.5, L.footingD * 0.52],
    layer: 'architecture'
  });
  const beamMinY = hasCatwalkAndLights ? L.catwalkY - 0.05 * S : L.signCenterY - L.signH * 0.5;
  const beamMaxY = tabY + tabH * 0.5;
  const beamMaxZ = hasCatwalkAndLights ? L.catwalkZ + L.catwalkD * 0.5 : L.signCenterZ + L.signD * 0.5;
  const beamMinZ = -L.trussHalfD - L.rChord;
  addCollider({
    name: 'col_overhead_beam',
    type: 'box',
    parentNode: animGroup,
    center: [0, (beamMinY + beamMaxY) * 0.5, (beamMinZ + beamMaxZ) * 0.5],
    halfExtents: [L.halfSpan + L.rCol * 1.2, (beamMaxY - beamMinY) * 0.5, (beamMaxZ - beamMinZ) * 0.5],
    layer: 'architecture'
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