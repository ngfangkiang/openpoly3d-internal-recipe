// Asset: vintage_tube_guitar_amp | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Rig: hinge_mechanism (rear drop-down tube service hatch `lid_pivot`) | Pivot: bottom-center
// Modes: Half-stack (`hasAmpHead: true`) vs Compact Combo (`hasAmpHead: false`)

export const meta = {
  id: 'vintage_tube_guitar_amp',
  name: 'Vintage Tube Guitar Amp',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_service_panel', 'stage_audio_equipment', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'guitar', 'amplifier', 'tube_amp', 'audio', 'retro', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top center of the amplifier cabinet or head for stacking pedals, tuners, or stage props',
    top_stack: 'Top stacking mount for guitar pedals, metronomes, or compact accessories',
    interior_socket: 'Rear vacuum tube service bay for tube swaps or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_tweed',
      options: ['classic_tweed', 'british_stack', 'midnight_studio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.54,
      max: 0.94,
      step: 0.05
    },
    hasAmpHead: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Tweed Half-Stack',
      values: { colorway: 'classic_tweed', accentColor: '', cabWidth: 0.72, hasAmpHead: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Practice Combo',
      values: { colorway: 'midnight_studio', accentColor: '', cabWidth: 0.54, hasAmpHead: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand British Arena Stack',
      values: { colorway: 'british_stack', accentColor: '', cabWidth: 0.94, hasAmpHead: true, openAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Stage Glow Tube Bay',
      values: { colorway: 'british_stack', accentColor: '#FF9E2C', cabWidth: 0.76, hasAmpHead: true, openAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Studio Combo',
      values: { colorway: 'midnight_studio', accentColor: '#00E5FF', cabWidth: 0.84, hasAmpHead: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'electric_guitar_stand',
    'stage_effects_pedalboard',
    'vintage_stage_microphone',
    'studio_monitor_wedge'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_tweed', 'british_stack', 'midnight_studio'], 'classic_tweed');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabWidth = clamp(options.cabWidth, 0.54, 0.94, 0.72);
  const hasAmpHead = options.hasAmpHead !== undefined ? Boolean(options.hasAmpHead) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, cabWidth, hasAmpHead, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    classic_tweed: {
      tolex: '#C89B54',
      grille: '#7A3E2A',
      piping: '#FFF6E5',
      hardware: '#D4A24C',
      darkMetal: '#343A42',
      rubber: '#2A2D34',
      faceplate: '#D9AE5F',
      glow: '#FF6B2C'
    },
    british_stack: {
      tolex: '#262A30',
      grille: '#3D4148',
      piping: '#F4F1EA',
      hardware: '#E0B454',
      darkMetal: '#1F2329',
      rubber: '#1C1F24',
      faceplate: '#CFA246',
      glow: '#FF3B3B'
    },
    midnight_studio: {
      tolex: '#2B3B52',
      grille: '#647082',
      piping: '#DDE6F0',
      hardware: '#B8C4D0',
      darkMetal: '#252C36',
      rubber: '#1E232B',
      faceplate: '#333C4A',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_tweed;
  const glowHex = resolveHex(accentColor, pal.glow);

  const cabW = cabWidth * S;
  const cabH = (hasAmpHead ? 0.56 : 0.62) * S;
  const cabD = 0.34 * S;
  const footH = 0.036 * S;
  const rFoot = 0.032 * S;
  const cabCenterY = footH + cabH * 0.5;
  const cabTopY = footH + cabH;

  const frontBezelD = 0.044 * S;
  const frontBezelW = cabW - 0.06 * S;
  const frontBezelH = (hasAmpHead ? cabH - 0.07 * S : cabH - 0.18 * S);
  const frontBezelY = hasAmpHead ? cabCenterY : (footH + 0.035 * S + frontBezelH * 0.5);

  const headFootH = 0.022 * S;
  const headW = cabW * 0.92;
  const headH = 0.23 * S;
  const headD = cabD * 0.84;
  const headBaseY = cabTopY + headFootH;
  const headCenterY = headBaseY + headH * 0.5;
  const headTopY = headBaseY + headH;

  const topSurfaceY = hasAmpHead ? headTopY : cabTopY;
  const rearBayW = cabW * 0.66;
  const rearBayH = 0.21 * S;
  const rearBayD = 0.074 * S;
  const rearBayY = footH + cabH * 0.62;
  const rearBayZ = -cabD * 0.5 - rearBayD * 0.5 + 0.012 * S;
  const rearRimZ = -cabD * 0.5 - rearBayD + 0.012 * S;

  const rKnob = 0.020 * S;
  const rTube = 0.014 * S;
  const rSpeaker = Math.min(frontBezelW * 0.21, frontBezelH * 0.36);

  const L = strictLayout({
    S, cabW, cabH, cabD, footH, rFoot, cabCenterY, cabTopY,
    frontBezelD, frontBezelW, frontBezelH, frontBezelY,
    headFootH, headW, headH, headD, headBaseY, headCenterY, headTopY,
    topSurfaceY, rearBayW, rearBayH, rearBayD, rearBayY, rearBayZ, rearRimZ,
    rKnob, rTube, rSpeaker
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const matTolex = makeMat('mat_amp_tolex', 'primary_surface', {
    color: pal.tolex, roughness: 0.78, metalness: 0.02, microKind: 'leather', weathering: 'subtle'
  });
  const matGrille = makeMat('mat_amp_grille', 'cloth_accent', {
    color: pal.grille, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
  });
  const matPiping = makeMat('mat_amp_piping', 'secondary_trim', {
    color: pal.piping, roughness: 0.44, metalness: 0.04
  });
  const matHardware = makeMat('mat_amp_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_amp_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.80
  });
  const matRubber = makeMat('mat_amp_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_amp_tube_glass', 'glass_clear', {
    color: '#D8EEFF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_amp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_tweed;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_amp_tolex) matByName.mat_amp_tolex.color.set(p.tolex);
    if (matByName.mat_amp_grille) matByName.mat_amp_grille.color.set(p.grille);
    if (matByName.mat_amp_piping) matByName.mat_amp_piping.color.set(p.piping);
    if (matByName.mat_amp_hardware) matByName.mat_amp_hardware.color.set(p.hardware);
    if (matByName.mat_amp_dark_metal) matByName.mat_amp_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_amp_rubber) matByName.mat_amp_rubber.color.set(p.rubber);
    if (matByName.mat_amp_glow) {
      matByName.mat_amp_glow.color.set(g);
      setDayEmissive(matByName.mat_amp_glow, g, 0.28);
      setNightEmissive(matByName.mat_amp_glow, g, 1.65);
    }
  });

  // 1. Rubber isolation feet
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.82, 0],
    [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.92, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`amp_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.cabW * 0.5 - 0.075 * S), 0, sz * (L.cabD * 0.5 - 0.065 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Main speaker cabinet enclosure
  const cabGeo = makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.026 * S, 2, smoothVal);
  const cabMesh = markNamedPart(makeMesh('amp_cabinet_body', cabGeo, matTolex));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // 3. Front recessed speaker bezel, piping, grille cloth & twin speaker cones
  const frontBezelGeo = makeRecessedPanel(L.frontBezelW, L.frontBezelH, L.frontBezelD, 0.024 * S, L.frontBezelD * 0.62, 0.008 * S, { upAxis: '+z' });
  const frontBezel = markNamedPart(makeMesh('amp_speaker_bezel', frontBezelGeo, matPiping));
  frontBezel.position.set(0, L.frontBezelY, L.cabD * 0.5 + L.frontBezelD * 0.5 - 0.012 * S);
  animGroup.add(frontBezel);
  frontBezelGeo.dispose();

  const grilleW = L.frontBezelW - 0.056 * S;
  const grilleH = L.frontBezelH - 0.056 * S;
  const grilleZ = L.cabD * 0.5 + L.frontBezelD - 0.012 * S - L.frontBezelD * 0.42;
  const grilleGeo = makeRoundedBox(grilleW, grilleH, 0.016 * S, 0.006 * S, 1, 2.6);
  const grilleMesh = markNamedPart(makeMesh('amp_grille_cloth', grilleGeo, matGrille));
  grilleMesh.position.set(0, L.frontBezelY, grilleZ);
  animGroup.add(grilleMesh);
  grilleGeo.dispose();

  const speakerRingGeo = new THREE.TorusGeometry(L.rSpeaker, 0.010 * S, 8, 20);
  const speakerCapGeo = makeLatheProfile([
    [0, 0],
    [L.rSpeaker * 0.36, 0],
    [L.rSpeaker * 0.32, 0.014 * S],
    [0, 0.020 * S]
  ], 12);
  const speakerXPositions = L.cabW >= 0.66 * S ? [-grilleW * 0.24, grilleW * 0.24] : [0];
  for (const [si, spX] of speakerXPositions.entries()) {
    const ring = makeMesh(`amp_speaker_ring_${si + 1}`, speakerRingGeo, matDarkMetal);
    ring.position.set(spX, L.frontBezelY, grilleZ + 0.005 * S);
    const cap = makeMesh(`amp_speaker_cap_${si + 1}`, speakerCapGeo, matDarkMetal);
    cap.rotation.x = Math.PI * 0.5;
    cap.position.set(spX, L.frontBezelY, grilleZ + 0.002 * S);
    animGroup.add(ring, cap);
  }
  speakerRingGeo.dispose();
  speakerCapGeo.dispose();

  // Brand badge plaque mounted proud of grille cloth
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.052 * S, 0.014 * S, 0.005 * S, 1, 2.8));
  const badgeMesh = markNamedPart(makeMesh('amp_brand_badge', badgeGeo, matHardware));
  mountOnBounds(badgeMesh, grilleMesh, '+z', 0.002 * S, [0, grilleH * 0.31, 0], animGroup);
  badgeGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_amp_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2024';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6BA5C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TUBE-PRO', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 80, roughness: 0.28, metalness: 0.35 });
  mountSurfaceDecal('amp_brand_logo', badgeMesh, matBadgeDecal, [0.165 * S, 0.044 * S], {
    face: '+z', surfaceOffset: 0.0035 * S, parent: animGroup
  });

  // 4. Corner protector bumpers + rivets on main cabinet
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.064 * S, 0.064 * S, 0.014 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'k'}`;
        const c = makeMesh(`amp_cab_corner_${tag}`, cornerGeo, matHardware);
        c.position.set(
          sx * (L.cabW * 0.5 - 0.022 * S),
          L.cabCenterY + sy * (L.cabH * 0.5 - 0.022 * S),
          sz * (L.cabD * 0.5 - 0.022 * S)
        );
        animGroup.add(c);

        if (sz > 0) {
          const rv = makeMesh(`amp_cab_rivet_${tag}`, rivetGeo, matDarkMetal);
          rv.position.set(
            sx * (L.cabW * 0.5 - 0.018 * S),
            L.cabCenterY + sy * (L.cabH * 0.5 - 0.018 * S),
            L.cabD * 0.5 + 0.011 * S
          );
          animGroup.add(rv);
        }
      }
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // 5. Rear recessed tube service bay (`-Z`), glowing vacuum tubes & hinged drop-down hatch (`lid_pivot`)
  const rearBayGeo = makeRecessedPanel(L.rearBayW, L.rearBayH, L.rearBayD, 0.022 * S, 0.052 * S, 0.007 * S, { upAxis: '-z' });
  const rearBayMesh = markNamedPart(makeMesh('amp_rear_tube_bay', rearBayGeo, matDarkMetal));
  rearBayMesh.position.set(0, L.rearBayY, L.rearBayZ);
  animGroup.add(rearBayMesh);
  rearBayGeo.dispose();

  const tubeBaseGeo = makeLatheProfile([[0, 0], [L.rTube * 1.12, 0], [L.rTube * 1.12, 0.018 * S], [0, 0.018 * S]], 10);
  const tubeFilGeo = makeLatheProfile([[0, 0], [L.rTube * 0.42, 0], [L.rTube * 0.38, 0.044 * S], [0, 0.048 * S]], 8);
  const tubeGlassGeo = makeLatheProfile([
    [0, 0],
    [L.rTube, 0],
    [L.rTube, 0.054 * S],
    [L.rTube * 0.72, 0.068 * S],
    [L.rTube * 0.25, 0.074 * S],
    [0, 0.076 * S]
  ], 12);

  const tubeFloorY = L.rearBayY - L.rearBayH * 0.5 + 0.024 * S;
  const tubeZ = L.rearRimZ + 0.032 * S;
  const tubeXs = [-0.11 * S, -0.055 * S, 0.0 * S, 0.055 * S];
  for (const [ti, tx] of tubeXs.entries()) {
    const tBase = makeMesh(`amp_tube_base_${ti + 1}`, tubeBaseGeo, matHardware);
    tBase.position.set(tx, tubeFloorY, tubeZ);
    const tFil = makeMesh(`amp_tube_filament_${ti + 1}`, tubeFilGeo, matGlow, false);
    tFil.position.set(tx, tubeFloorY + 0.014 * S, tubeZ);
    const tGlass = makeMesh(`amp_tube_glass_${ti + 1}`, tubeGlassGeo, matGlass, false);
    tGlass.position.set(tx, tubeFloorY + 0.014 * S, tubeZ);
    animGroup.add(tBase, tFil, tGlass);
  }
  tubeBaseGeo.dispose();
  tubeFilGeo.dispose();
  tubeGlassGeo.dispose();

  const xformerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.082 * S, 0.040 * S, 0.008 * S, 1, 2.8));
  const xformer = makeMesh('amp_power_transformer', xformerGeo, matDarkMetal);
  xformer.position.set(L.rearBayW * 0.28, tubeFloorY + 0.042 * S, tubeZ + 0.002 * S);
  animGroup.add(xformer);
  xformerGeo.dispose();

  // Rear spec plate decal below the tube bay
  const rearSpecPlate = makeMesh('amp_rear_spec_plate', makeRoundedBox(0.24 * S, 0.075 * S, 0.012 * S, 0.004 * S, 1, 2.8), matDarkMetal);
  rearSpecPlate.position.set(0, L.footH + L.cabH * 0.24, -L.cabD * 0.5 - 0.004 * S);
  animGroup.add(rearSpecPlate);
  const matRearDecal = makeCanvasDecal('mat_amp_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CLASS-A 50W · 8 OHM', w * 0.5, h * 0.36, w - 28);
    ctx2d.fillStyle = '#D8E2EC';
    ctx2d.font = '20px sans-serif';
    ctx2d.fillText('SPEAKER OUT   AC 240V', w * 0.5, h * 0.70, w - 28);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('amp_rear_spec_label', rearSpecPlate, matRearDecal, [0.22 * S, 0.064 * S], {
    face: '-z', surfaceOffset: 0.0035 * S, parent: animGroup
  });

  // Hinged drop-down rear service hatch (`lid_pivot` at bottom of rear bay, opens outward around -X)
  const doorW = L.rearBayW - 0.020 * S;
  const doorH = L.rearBayH - 0.020 * S;
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rearBayY - doorH * 0.5, L.rearRimZ - 0.004 * S], {
    role: 'service_hatch_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, 0.016 * S, 0.006 * S, 1, 2.8));
  const hatchMesh = markNamedPart(makeMesh('amp_rear_service_door', hatchGeo, matTolex));
  hatchMesh.position.set(0, doorH * 0.5, -0.008 * S);
  lidOffset.add(hatchMesh);
  hatchGeo.dispose();

  const louverGeo = makeRoundedBox(doorW * 0.76, 0.014 * S, 0.010 * S, 0.003 * S, 1, 2.6);
  for (const [li, lyFrac] of [0.28, 0.50, 0.72].entries()) {
    const louver = makeMesh(`amp_rear_louver_${li + 1}`, louverGeo, matDarkMetal);
    louver.position.set(0, doorH * lyFrac, -0.017 * S);
    lidOffset.add(louver);
  }
  louverGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.020 * S, 0.016 * S, 0.004 * S, 1, 2.8));
  const latch = makeMesh('amp_rear_door_latch', latchGeo, matHardware);
  latch.position.set(0, doorH - 0.018 * S, -0.020 * S);
  lidOffset.add(latch);
  latchGeo.dispose();

  // 6. Control panel helper (shared for amp head or integrated combo deck)
  const knobGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob, 0],
    [L.rKnob * 0.94, 0.008 * S],
    [L.rKnob * 0.76, 0.028 * S],
    [0, 0.030 * S]
  ], 12);
  const knobPointerGeo = makeRoundedBox(0.005 * S, 0.012 * S, 0.012 * S, 0.002 * S, 1, 2.6);
  const jackGeo = makeLatheProfile([
    [0, 0],
    [0.013 * S, 0],
    [0.013 * S, 0.014 * S],
    [0.008 * S, 0.016 * S],
    [0.008 * S, 0.004 * S],
    [0, 0.004 * S]
  ], 8);
  const switchGeo = makeLatheProfile([
    [0, 0],
    [0.009 * S, 0],
    [0.009 * S, 0.010 * S],
    [0.004 * S, 0.028 * S],
    [0.006 * S, 0.032 * S],
    [0, 0.034 * S]
  ], 8);
  const jewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));

  const buildControlDeck = (deckW, deckH, deckY, deckZ, knobCount) => {
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(deckW, deckH, 0.018 * S, 0.005 * S, 1, 2.8));
    const plateMesh = markNamedPart(makeMesh('amp_control_faceplate', plateGeo, matHardware));
    plateMesh.position.set(0, deckY, deckZ);
    animGroup.add(plateMesh);
    plateGeo.dispose();

    const matCtrlDecal = makeCanvasDecal('mat_amp_control_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.faceplate;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#1E2228';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#16191E';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      const labels = ['IN', 'GAIN', 'BASS', 'MID', 'TREB', 'VOL', 'PWR'];
      const stepX = (w - 40) / labels.length;
      for (let i = 0; i < labels.length; i++) {
        ctx2d.fillText(labels[i], 20 + stepX * (i + 0.5), h * 0.80, stepX - 6);
      }
    }, { width: 512, height: 96, roughness: 0.30, metalness: 0.42 });
    mountSurfaceDecal('amp_control_labels', plateMesh, matCtrlDecal, [deckW - 0.014 * S, deckH - 0.010 * S], {
      face: '+z', surfaceOffset: 0.0035 * S, parent: animGroup
    });

    const usableW = deckW - 0.08 * S;
    const xStart = -usableW * 0.5;
    const jackMesh = makeMesh('amp_input_jack', jackGeo, matDarkMetal);
    jackMesh.rotation.x = Math.PI * 0.5;
    jackMesh.position.set(xStart + 0.014 * S, deckY + 0.004 * S, deckZ + 0.008 * S);
    animGroup.add(jackMesh);

    const knobAreaStart = xStart + 0.075 * S;
    const knobAreaEnd = usableW * 0.5 - 0.11 * S;
    const knobStep = knobCount > 1 ? (knobAreaEnd - knobAreaStart) / (knobCount - 1) : 0;
    for (let i = 0; i < knobCount; i++) {
      const kx = knobAreaStart + i * knobStep;
      const kAng = (rand() - 0.5) * 2.2;
      const knob = makeMesh(`amp_knob_${i + 1}`, knobGeo, matRubber);
      knob.rotation.x = Math.PI * 0.5;
      knob.position.set(kx, deckY + 0.006 * S, deckZ + 0.008 * S);
      const ptr = makeMesh(`amp_knob_ptr_${i + 1}`, knobPointerGeo, matPiping);
      ptr.position.set(
        kx + Math.sin(kAng) * (L.rKnob * 0.55),
        deckY + 0.006 * S + Math.cos(kAng) * (L.rKnob * 0.55),
        deckZ + 0.032 * S
      );
      animGroup.add(knob, ptr);
    }

    const pwrSw = makeMesh('amp_power_switch', switchGeo, matHardware);
    pwrSw.rotation.x = Math.PI * 0.5 - 0.25;
    pwrSw.position.set(usableW * 0.5 - 0.056 * S, deckY + 0.006 * S, deckZ + 0.008 * S);
    const stbySw = makeMesh('amp_standby_switch', switchGeo, matHardware);
    stbySw.rotation.x = Math.PI * 0.5 + 0.22;
    stbySw.position.set(usableW * 0.5 - 0.026 * S, deckY + 0.006 * S, deckZ + 0.008 * S);
    const jewel = markNamedPart(makeMesh('amp_pilot_jewel', jewelGeo, matGlow, false));
    jewel.position.set(usableW * 0.5 + 0.008 * S, deckY + 0.006 * S, deckZ + 0.018 * S);
    animGroup.add(pwrSw, stbySw, jewel);
  };

  if (hasAmpHead) {
    // Stacked Tube Amp Head
    const headFootGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.024 * S, L.headFootH + 0.008 * S], [0, L.headFootH + 0.008 * S]], 10);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const hf = makeMesh(`amp_head_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, headFootGeo, matRubber);
        hf.position.set(sx * (L.headW * 0.5 - 0.065 * S), L.cabTopY - 0.004 * S, sz * (L.headD * 0.5 - 0.052 * S));
        animGroup.add(hf);
      }
    }
    headFootGeo.dispose();

    const headGeo = makeRoundedBox(L.headW, L.headH, L.headD, 0.022 * S, 2, smoothVal);
    const headMesh = markNamedPart(makeMesh('amp_head_chassis', headGeo, matTolex));
    headMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(headMesh);
    headGeo.dispose();

    const headBezelGeo = makeRecessedPanel(L.headW - 0.06 * S, L.headH - 0.055 * S, 0.036 * S, 0.016 * S, 0.022 * S, 0.006 * S, { upAxis: '+z' });
    const headBezel = makeMesh('amp_head_bezel', headBezelGeo, matPiping);
    headBezel.position.set(0, L.headCenterY, L.headD * 0.5 + 0.006 * S);
    animGroup.add(headBezel);
    headBezelGeo.dispose();

    buildControlDeck(L.headW - 0.098 * S, L.headH - 0.095 * S, L.headCenterY, L.headD * 0.5 + 0.011 * S, 6);

    // Top recessed heat vent on amp head
    const topVentGeo = makeRecessedPanel(L.headW * 0.52, 0.018 * S, L.headD * 0.36, 0.014 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' });
    const topVent = makeMesh('amp_head_top_vent', topVentGeo, matDarkMetal);
    topVent.position.set(0, L.headTopY + 0.002 * S, -L.headD * 0.16);
    animGroup.add(topVent);
    topVentGeo.dispose();

    // Rear speaker link cable from head to cabinet
    const linkCableGeo = makeTaperedTube([
      [L.headW * 0.24, L.headCenterY - 0.02 * S, -L.headD * 0.5 + 0.006 * S],
      [L.headW * 0.28, L.headCenterY - 0.06 * S, -L.cabD * 0.5 - 0.055 * S],
      [L.headW * 0.22, L.cabTopY - 0.08 * S, -L.cabD * 0.5 - 0.065 * S],
      [L.headW * 0.18, L.footH + L.cabH * 0.24, -L.cabD * 0.5 + 0.004 * S]
    ], 0.009 * S, 14, 8);
    const linkCable = markNamedPart(makeMesh('amp_rear_link_cable', linkCableGeo, matRubber));
    animGroup.add(linkCable);
    linkCableGeo.dispose();
  } else {
    // Integrated combo control panel above speaker grille
    const comboDeckY = L.cabTopY - 0.072 * S;
    buildControlDeck(L.cabW - 0.11 * S, 0.088 * S, comboDeckY, L.cabD * 0.5 + 0.006 * S, 5);
  }

  knobGeo.dispose();
  knobPointerGeo.dispose();
  jackGeo.dispose();
  switchGeo.dispose();
  jewelGeo.dispose();

  // 7. Top leather carry handle + chrome anchor caps
  const handleSpan = 0.24 * S;
  const handleZ = hasAmpHead ? L.headD * 0.16 : 0;
  const handleGeo = makeTaperedTube([
    [-handleSpan * 0.5, L.topSurfaceY - 0.004 * S, handleZ],
    [-handleSpan * 0.34, L.topSurfaceY + 0.044 * S, handleZ],
    [0, L.topSurfaceY + 0.054 * S, handleZ],
    [handleSpan * 0.34, L.topSurfaceY + 0.044 * S, handleZ],
    [handleSpan * 0.5, L.topSurfaceY - 0.004 * S, handleZ]
  ], 0.015 * S, 14, 8, { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] });
  const handleMesh = markNamedPart(makeMesh('amp_carry_handle', handleGeo, matRubber));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.022 * S, 0.044 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`amp_handle_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matHardware);
    cap.position.set(sx * handleSpan * 0.5, L.topSurfaceY + 0.008 * S, handleZ);
    animGroup.add(cap);
  }
  capGeo.dispose();

  // 8. Standard Sockets & Analytical Collider
  addSocket('tabletop_center', animGroup, [0, L.topSurfaceY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.topSurfaceY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.rearBayY, L.rearRimZ + 0.032 * S], [0, Math.PI, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_amp_main',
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