// Asset: stacked_speaker_array | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Ground-stacked concert line-array speaker tower with dual-18" subwoofer base, articulated tilt cradle,
// modular mid-high cabinets, rear DSP amplifier bay, and optional overhead rigging fly-bumper.

export const meta = {
  id: 'stacked_speaker_array',
  name: 'Stacked Speaker Array',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['stage_audio', 'tiltable_array', 'modular_stack', 'customizable_colorway'],
  sceneTags: ['speaker', 'concert', 'stage', 'audio', 'line_array', 'music', 'festival', 'dj'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top deck of the subwoofer cabinet for placing mixers or stage monitors',
    top_stack: 'Top center of the tilted line-array stack for mounting stage lights or beacons',
    vfx_emitter: 'Front acoustic projection center of the line-array stack for sound-wave VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tour_matte',
      options: ['tour_matte', 'studio_chrome', 'neon_festival']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.78,
      max: 1.18,
      step: 0.05
    },
    arrayTiers: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasFlyBumper: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      label: 'Touring Line Array',
      values: { colorway: 'tour_matte', accentColor: '', cabinetWidth: 0.96, arrayTiers: 3, hasFlyBumper: true, tiltAmount: 0.25, nightMode: false }
    },
    compact_min: {
      label: 'Compact Club Stack',
      values: { colorway: 'studio_chrome', accentColor: '', cabinetWidth: 0.78, arrayTiers: 2, hasFlyBumper: false, tiltAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Mainstage Festival Tower',
      values: { colorway: 'neon_festival', accentColor: '', cabinetWidth: 1.18, arrayTiers: 4, hasFlyBumper: true, tiltAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Live Show Night Mode',
      values: { colorway: 'neon_festival', accentColor: '#00E5FF', cabinetWidth: 1.02, arrayTiers: 3, hasFlyBumper: true, tiltAmount: 0.6, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Studio Reference',
      values: { colorway: 'studio_chrome', accentColor: '#FF9E2C', cabinetWidth: 1.10, arrayTiers: 2, hasFlyBumper: true, tiltAmount: 0.15, nightMode: false }
    }
  },
  relatedAssets: [
    'dj_turntable_booth',
    'stage_truss_spotlight',
    'stage_wedge_monitor',
    'concert_mixing_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tour_matte', 'studio_chrome', 'neon_festival'], 'tour_matte');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.78, 1.18, 0.96);
  const arrayTiers = clampInt(options.arrayTiers, 2, 4, 3);
  const hasFlyBumper = options.hasFlyBumper !== undefined ? Boolean(options.hasFlyBumper) : true;
  const tiltAmount = clamp(options.tiltAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, arrayTiers, hasFlyBumper, tiltAmount, nightMode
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
    tour_matte: {
      shell: '#2B3038',
      grille: '#3A414C',
      hardware: '#B8C4D0',
      cone: '#383E48',
      dustcap: '#1C2026',
      rubber: '#1E2228',
      accent: '#D4A24C',
      glow: '#FF9E2C'
    },
    studio_chrome: {
      shell: '#424A56',
      grille: '#596372',
      hardware: '#D2DCE6',
      cone: '#2C333D',
      dustcap: '#20262E',
      rubber: '#252A32',
      accent: '#2F6FD6',
      glow: '#00E5FF'
    },
    neon_festival: {
      shell: '#252836',
      grille: '#34394D',
      hardware: '#B4C0D4',
      cone: '#2F3346',
      dustcap: '#181A24',
      rubber: '#1A1C26',
      accent: '#FF3B6B',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tour_matte;
  const accentHex = resolveHex(accentColor, pal.accent);
  const glowHex = resolveHex(accentColor, pal.glow);

  const subW = cabinetWidth;
  const subH = 0.62;
  const subD = 0.68;
  const footH = 0.045;
  const subTopY = footH + subH;
  const cradleBaseH = 0.032;
  const cradleRiserH = 0.095;
  const cradlePivotY = subTopY + cradleBaseH + cradleRiserH;
  const cradlePivotZ = 0.02;

  const modW = subW * 0.94;
  const modH = 0.295;
  const modD = 0.50;
  const modGap = 0.016;
  const bumperH = hasFlyBumper ? 0.145 : 0;
  const stackH = arrayTiers * modH + (arrayTiers - 1) * modGap;
  const stackTopLocalY = stackH + bumperH;
  const stackMidLocalY = stackH * 0.5;
  const tiltRad = (-4 + tiltAmount * 14) * (Math.PI / 180);

  const rSubCone = Math.min(subW * 0.205, subH * 0.34);
  const rMidCone = Math.min(modW * 0.125, modH * 0.33);
  const rPin = 0.014;
  const rShackle = 0.036;
  const rKnob = 0.016;
  const rPort = 0.028;

  const L = strictLayout({
    subW, subH, subD, footH, subTopY,
    cradleBaseH, cradleRiserH, cradlePivotY, cradlePivotZ,
    modW, modH, modD, modGap, bumperH,
    stackH, stackTopLocalY, stackMidLocalY, tiltRad,
    rSubCone, rMidCone, rPin, rShackle, rKnob, rPort,
    arrayTiers, hasFlyBumper: hasFlyBumper ? 1 : 0,
    smooth: Math.min(2.6, Math.max(2.25, roleProfile.smoothness || 2.45))
  });

  const matShell = makeMat('mat_cab_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.84, metalness: 0.04, microKind: 'rubber', weathering: 'subtle'
  });
  const matGrille = makeMat('mat_grille_steel', 'secondary_trim', {
    color: pal.grille, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, microKind: 'panel_lines'
  });
  const matHardware = makeMat('mat_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCone = makeMat('mat_cone_paper', 'cloth_accent', {
    color: pal.cone, roughness: 0.72, metalness: 0.04, microKind: 'carbon_weave'
  });
  const matDustcap = makeMat('mat_dustcap_gloss', 'secondary_trim', {
    color: pal.dustcap, roughness: 0.16, metalness: 0.12
  });
  const matRubber = makeMat('mat_rubber_foot', 'secondary_trim', {
    color: pal.rubber, roughness: 0.90, metalness: 0.02, microKind: 'rubber'
  });
  const matAccent = makeMat('mat_accent_trim', 'metal_hardware', {
    color: accentHex, roughness: 0.28, metalness: 0.50, hdrMetalness: 0.82
  });
  const matGlow = makeMat('mat_led_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tour_matte;
    const aHex = rHex(applied.accentColor, p.accent);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cab_shell) matByName.mat_cab_shell.color.set(p.shell);
    if (matByName.mat_grille_steel) matByName.mat_grille_steel.color.set(p.grille);
    if (matByName.mat_hardware) matByName.mat_hardware.color.set(p.hardware);
    if (matByName.mat_cone_paper) matByName.mat_cone_paper.color.set(p.cone);
    if (matByName.mat_dustcap_gloss) matByName.mat_dustcap_gloss.color.set(p.dustcap);
    if (matByName.mat_rubber_foot) matByName.mat_rubber_foot.color.set(p.rubber);
    if (matByName.mat_accent_trim) matByName.mat_accent_trim.color.set(aHex);
    if (matByName.mat_led_glow) {
      matByName.mat_led_glow.color.set(gHex);
      setDayEmissive(matByName.mat_led_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_led_glow, gHex, 1.45);
    }
  });

  // ---- 1. Subwoofer Base Cabinet, Feet, Drivers, Handles & Rear Amp Bay ----
  const subBodyGeo = makeRecessedPanel(L.subW, L.subH, L.subD, 0.056, 0.072, 0.020, { upAxis: '+z' });
  const subBody = markNamedPart(makeMesh('sub_cabinet_body', subBodyGeo, matShell));
  subBody.position.set(0, L.footH + L.subH * 0.5, 0);
  animGroup.add(subBody);
  subBodyGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.052, 0], [0.056, 0.012], [0.048, L.footH], [0, L.footH]
  ], 12);
  const cornerBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.088, 0.088, 0.016, 2, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(0.009, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`sub_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.subW * 0.5 - 0.095), 0, sz * (L.subD * 0.5 - 0.095));
      animGroup.add(foot);

      for (const sy of [-1, 1]) {
        const bumper = makeMesh(`sub_bumper_${tag}_${sy > 0 ? 't' : 'b'}`, cornerBumperGeo, matRubber);
        bumper.position.set(
          sx * (L.subW * 0.5 - 0.032),
          L.footH + L.subH * 0.5 + sy * (L.subH * 0.5 - 0.032),
          sz * (L.subD * 0.5 - 0.032)
        );
        animGroup.add(bumper);
      }

      const rivet = makeMesh(`sub_rivet_${tag}`, rivetGeo, matHardware);
      rivet.position.set(sx * (L.subW * 0.5 - 0.028), L.footH + L.subH - 0.028, sz * (L.subD * 0.5 + 0.012));
      animGroup.add(rivet);
    }

    const sideTag = sx > 0 ? 'l' : 'r';
    const handlePocketGeo = makeRecessedPanel(0.042, 0.16, 0.22, 0.022, 0.026, 0.006, { upAxis: sx > 0 ? '+x' : '-x' });
    const handlePocket = makeMesh(`sub_handle_pocket_${sideTag}`, handlePocketGeo, matGrille);
    handlePocket.position.set(sx * (L.subW * 0.5 - 0.006), L.footH + L.subH * 0.52, 0);
    animGroup.add(handlePocket);
    handlePocketGeo.dispose();

    makeStrutBetween(
      `sub_handle_bar_${sideTag}`,
      [sx * (L.subW * 0.5 + 0.002), L.footH + L.subH * 0.52, -0.072],
      [sx * (L.subW * 0.5 + 0.002), L.footH + L.subH * 0.52, 0.072],
      0.013, matHardware, { parent: animGroup, embed: 0.012 }
    );
  }
  footGeo.dispose();
  cornerBumperGeo.dispose();

  // Dual Subwoofer Cones + Dust Caps + Surround Rings
  const subConeGeo = makeLatheProfile([
    [0, 0],
    [L.rSubCone * 0.34, 0.006],
    [L.rSubCone * 0.84, 0.056],
    [L.rSubCone * 0.94, 0.068],
    [L.rSubCone, 0.060],
    [L.rSubCone, 0.048],
    [L.rSubCone * 0.86, 0.044],
    [0, 0]
  ], 18);
  const subCapGeo = makeLatheProfile([
    [0, 0.006],
    [L.rSubCone * 0.34, 0.006],
    [L.rSubCone * 0.28, 0.032],
    [L.rSubCone * 0.14, 0.046],
    [0, 0.050]
  ], 14);
  const subRimGeo = new THREE.TorusGeometry(L.rSubCone * 0.96, 0.011, 8, 22);

  const subBaffleZ = L.subD * 0.5 - 0.070;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cx = sx * (L.subW * 0.235);
    const cy = L.footH + L.subH * 0.54;

    const cone = markNamedPart(makeMesh(`sub_woofer_cone_${tag}`, subConeGeo, matCone));
    cone.rotation.x = Math.PI * 0.5;
    cone.position.set(cx, cy, subBaffleZ);
    animGroup.add(cone);

    const cap = makeMesh(`sub_woofer_cap_${tag}`, subCapGeo, matDustcap);
    cap.rotation.x = Math.PI * 0.5;
    cap.position.set(cx, cy, subBaffleZ);
    animGroup.add(cap);

    const rim = makeMesh(`sub_woofer_rim_${tag}`, subRimGeo, matRubber);
    rim.position.set(cx, cy, subBaffleZ + 0.056);
    animGroup.add(rim);
  }
  subConeGeo.dispose();
  subCapGeo.dispose();
  subRimGeo.dispose();

  // Bass Reflex Ports & Protective Front Grille Bars
  const portGeo = makeRoundedBox(L.subW * 0.24, 0.046, 0.045, 0.012, 1, 2.4);
  for (const sx of [-1, 1]) {
    const port = makeMesh(`sub_bass_port_${sx > 0 ? 'l' : 'r'}`, portGeo, matDustcap);
    port.position.set(sx * (L.subW * 0.22), L.footH + 0.088, subBaffleZ + 0.018);
    animGroup.add(port);
  }
  portGeo.dispose();

  const subGrilleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.subW - 0.12, 0.014, 0.012, 0.004, 1, 2.6));
  for (const [idx, yFrac] of [0.26, 0.44, 0.62, 0.80].entries()) {
    const bar = makeMesh(`sub_grille_bar_${idx + 1}`, subGrilleBarGeo, matGrille);
    bar.position.set(0, L.footH + L.subH * yFrac, L.subD * 0.5 - 0.002);
    animGroup.add(bar);
  }
  subGrilleBarGeo.dispose();

  const subLedStrip = makeMesh('sub_front_led_bar', makeRoundedBox(L.subW * 0.26, 0.012, 0.010, 0.004, 1, 2.5), matGlow, false);
  subLedStrip.position.set(0, L.footH + 0.032, L.subD * 0.5 + 0.004);
  animGroup.add(subLedStrip);

  // Rear DSP Amplifier Plate, Heatsink Fins, Knobs, Connectors & Decal (-Z Face)
  const ampW = L.subW * 0.62;
  const ampH = L.subH * 0.68;
  const ampPlateGeo = makeRecessedPanel(ampW, ampH, 0.036, 0.022, 0.018, 0.006, { upAxis: '-z' });
  const ampPlate = markNamedPart(makeMesh('sub_rear_amp_plate', ampPlateGeo, matGrille));
  ampPlate.position.set(0, L.footH + L.subH * 0.50, -L.subD * 0.5 - 0.002);
  animGroup.add(ampPlate);
  ampPlateGeo.dispose();

  const ampBackPlate = makeMesh('sub_rear_amp_decal_host', makeRoundedBox(ampW * 0.58, ampH * 0.78, 0.012, 0.003, 1, 2.6), matDustcap);
  ampBackPlate.position.set(-ampW * 0.14, L.footH + L.subH * 0.50, -L.subD * 0.5 - 0.010);
  animGroup.add(ampBackPlate);

  const matAmpDecal = makeCanvasDecal('mat_amp_panel_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6C788C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(16, 16, w - 32, 30);
    ctx2d.fillStyle = '#141820';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DSP-4800 PRO AMP', w * 0.5, 38, w - 44);
    ctx2d.fillStyle = '#DCE4EE';
    ctx2d.font = 'bold 15px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CH-A GAIN', 24, 78, 160);
    ctx2d.fillText('CH-B GAIN', 24, 128, 160);
    ctx2d.fillText('SPEAKON OUT', 24, 188, 180);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(24, 212, 110, 14);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(144, 212, 52, 14);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(206, 212, 34, 14);
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.fillRect(250, 212, 22, 14);
  }, { width: 320, height: 256, roughness: 0.30, metalness: 0.15, transparent: false });

  mountSurfaceDecal('sub_rear_amp_label', ampBackPlate, matAmpDecal, [ampW * 0.54, ampH * 0.72], {
    face: '-z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const finGeo = makeRoundedBox(0.010, ampH * 0.78, 0.026, 0.002, 1, 2.6);
  for (let fi = 0; fi < 6; fi++) {
    const fin = makeMesh(`sub_amp_heatsink_${fi + 1}`, finGeo, matHardware);
    fin.position.set(ampW * 0.19 + fi * 0.022, L.footH + L.subH * 0.50, -L.subD * 0.5 - 0.016);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const knobGeo = makeLatheProfile([[0, 0], [L.rKnob, 0], [L.rKnob * 0.9, 0.022], [0, 0.022]], 10);
  const portRingGeo = makeLatheProfile([[0, 0], [L.rPort * 0.75, 0], [L.rPort * 0.75, 0.016], [0, 0.016]], 10);
  for (const [ki, ky] of [0.06, -0.02].entries()) {
    const knob = makeMesh(`sub_amp_knob_${ki + 1}`, knobGeo, matHardware);
    knob.rotation.x = -Math.PI * 0.5;
    knob.position.set(-ampW * 0.02, L.footH + L.subH * 0.50 + ky, -L.subD * 0.5 - 0.014);
    animGroup.add(knob);
  }
  for (const [pi, px] of [-0.05, 0.03].entries()) {
    const spkPort = makeMesh(`sub_amp_speakon_${pi + 1}`, portRingGeo, matAccent);
    spkPort.rotation.x = -Math.PI * 0.5;
    spkPort.position.set(-ampW * 0.14 + px, L.footH + L.subH * 0.50 - 0.10, -L.subD * 0.5 - 0.014);
    animGroup.add(spkPort);
  }
  knobGeo.dispose();
  portRingGeo.dispose();

  const rearLed = makeMesh('sub_rear_pwr_led', makeRoundedBox(0.085, 0.014, 0.010, 0.003, 1, 2.5), matGlow, false);
  rearLed.position.set(-ampW * 0.14, L.footH + L.subH * 0.50 - 0.145, -L.subD * 0.5 - 0.016);
  animGroup.add(rearLed);

  // ---- 2. Ground-Stack Steel Cradle & Articulated Tilt Pivot ----
  const cradlePlate = markNamedPart(makeMesh(
    'stack_cradle_base',
    bakeConvexEdgeHighlight(makeRoundedBox(L.subW * 0.92, L.cradleBaseH, L.subD * 0.84, 0.008, 2, L.smooth)),
    matGrille
  ));
  cradlePlate.position.set(0, L.subTopY + L.cradleBaseH * 0.5, 0);
  animGroup.add(cradlePlate);

  const cheekShape = [
    [-0.14, 0], [0.16, 0], [0.11, L.cradleRiserH + 0.025], [-0.09, L.cradleRiserH + 0.025]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekShape, 0.028, 0.005, { axis: 'x', cornerRadius: 0.010, bevelSegments: 1 }));
  const pivotAxleGeo = makeLatheProfile([[0, 0], [0.020, 0], [0.020, 0.048], [0, 0.048]], 10);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cheek = makeMesh(`cradle_trunnion_${tag}`, cheekGeo, matHardware);
    cheek.position.set(sx * (L.modW * 0.5 + 0.022), L.subTopY + L.cradleBaseH - 0.006, L.cradlePivotZ);
    animGroup.add(cheek);

    const axlePin = makeMesh(`cradle_pivot_pin_${tag}`, pivotAxleGeo, matAccent);
    axlePin.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    axlePin.position.set(sx * (L.modW * 0.5 + 0.004), L.cradlePivotY, L.cradlePivotZ);
    animGroup.add(axlePin);
  }
  cheekGeo.dispose();
  pivotAxleGeo.dispose();

  const arrayTiltPivot = markNamedPart(mountPivotAtLocal('array_tilt_pivot', animGroup, [0, L.cradlePivotY, L.cradlePivotZ], {
    role: 'array_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-10, 12] },
    defaultOpenRatio: tiltAmount
  }));
  const arrayTiltOffset = makeOffsetGroup(arrayTiltPivot, 'array_tilt_offset', { rot: [L.tiltRad, 0, 0] });

  // ---- 3. Modular Mid-High Line-Array Cabinets (2 to 4 Tiers) ----
  const modBodyGeo = makeRecessedPanel(L.modW, L.modH, L.modD, 0.036, 0.056, 0.016, { upAxis: '+z' });
  const modConeGeo = makeLatheProfile([
    [0, 0], [L.rMidCone * 0.34, 0.004], [L.rMidCone * 0.85, 0.038],
    [L.rMidCone, 0.044], [L.rMidCone, 0.034], [0, 0]
  ], 14);
  const modCapGeo = makeLatheProfile([
    [0, 0.004], [L.rMidCone * 0.34, 0.004], [L.rMidCone * 0.18, 0.026], [0, 0.030]
  ], 10);
  const hornGeo = makeRecessedPanel(L.modW * 0.24, L.modH * 0.68, 0.044, 0.018, 0.032, 0.006, { upAxis: '+z' });
  const rigPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, L.modH + L.modGap * 0.75, 0.14, 0.005, 1, 2.6));
  const pinGeo = new THREE.SphereGeometry(L.rPin, 8, 6);
  const modGrilleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.modW - 0.085, 0.011, 0.010, 0.003, 1, 2.6));
  const modLedGeo = makeRoundedBox(L.modW * 0.22, 0.008, 0.008, 0.003, 1, 2.5);
  const rearJackGeo = makeRoundedBox(0.095, 0.068, 0.018, 0.004, 1, 2.6);

  let topModMesh = null;

  for (let ti = 0; ti < L.arrayTiers; ti++) {
    const tierY = ti * (L.modH + L.modGap) + L.modH * 0.5;
    const modMesh = markNamedPart(makeMesh(`array_module_${ti + 1}`, modBodyGeo, matShell));
    modMesh.position.set(0, tierY, 0);
    arrayTiltOffset.add(modMesh);
    if (ti === L.arrayTiers - 1) topModMesh = modMesh;

    const horn = makeMesh(`array_horn_${ti + 1}`, hornGeo, matDustcap);
    horn.position.set(0, tierY, L.modD * 0.5 - 0.032);
    arrayTiltOffset.add(horn);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const cone = makeMesh(`array_mid_${ti + 1}_${sideTag}`, modConeGeo, matCone);
      cone.rotation.x = Math.PI * 0.5;
      cone.position.set(sx * (L.modW * 0.295), tierY, L.modD * 0.5 - 0.052);
      arrayTiltOffset.add(cone);

      const cap = makeMesh(`array_mid_cap_${ti + 1}_${sideTag}`, modCapGeo, matDustcap);
      cap.rotation.x = Math.PI * 0.5;
      cap.position.set(sx * (L.modW * 0.295), tierY, L.modD * 0.5 - 0.052);
      arrayTiltOffset.add(cap);

      const rigPlate = makeMesh(`array_rig_plate_${ti + 1}_${sideTag}`, rigPlateGeo, matHardware);
      rigPlate.position.set(sx * (L.modW * 0.5 + 0.008), tierY, 0.05);
      arrayTiltOffset.add(rigPlate);

      const pin = makeMesh(`array_rig_pin_${ti + 1}_${sideTag}`, pinGeo, matAccent);
      pin.position.set(sx * (L.modW * 0.5 + 0.022), tierY + L.modH * 0.30, 0.09);
      arrayTiltOffset.add(pin);
    }

    for (const [gi, yOff] of [-0.068, 0.068].entries()) {
      const gBar = makeMesh(`array_grille_${ti + 1}_${gi + 1}`, modGrilleGeo, matGrille);
      gBar.position.set(0, tierY + yOff, L.modD * 0.5 - 0.002);
      arrayTiltOffset.add(gBar);
    }

    const tierLed = makeMesh(`array_led_${ti + 1}`, modLedGeo, matGlow, false);
    tierLed.position.set(0, tierY - L.modH * 0.42, L.modD * 0.5 + 0.004);
    arrayTiltOffset.add(tierLed);

    const rearJack = makeMesh(`array_rear_jack_${ti + 1}`, rearJackGeo, matGrille);
    rearJack.position.set(0, tierY, -L.modD * 0.5 - 0.006);
    arrayTiltOffset.add(rearJack);

    if (ti > 0) {
      const prevY = (ti - 1) * (L.modH + L.modGap) + L.modH * 0.5;
      makeStrutBetween(
        `array_rear_splay_bar_${ti}`,
        [0, prevY + 0.04, -L.modD * 0.5 - 0.028],
        [0, tierY - 0.04, -L.modD * 0.5 - 0.028],
        0.011, matHardware, { parent: arrayTiltOffset, embed: 0.012 }
      );
    }
  }

  modBodyGeo.dispose();
  modConeGeo.dispose();
  modCapGeo.dispose();
  hornGeo.dispose();
  rigPlateGeo.dispose();
  pinGeo.dispose();
  modGrilleGeo.dispose();
  modLedGeo.dispose();
  rearJackGeo.dispose();

  // Front Top Nameplate & VU Graphic Decal
  const badgeHost = makeMesh('array_front_badge_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.modW * 0.30, 0.056, 0.014, 0.004, 1, 2.6)), matDustcap);
  badgeHost.position.set(0, L.stackH - 0.028, L.modD * 0.5 + 0.008);
  arrayTiltOffset.add(badgeHost);

  const matBadgeDecal = makeCanvasDecal('mat_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PRO-ARRAY V10', w * 0.5, 34, w - 24);
    for (let bi = 0; bi < 10; bi++) {
      ctx2d.fillStyle = bi < 6 ? '#3FB950' : (bi < 8 ? '#FF9E2C' : '#FF3B6B');
      ctx2d.fillRect(28 + bi * 20, 44, 14, 10);
    }
  }, { width: 256, height: 64, roughness: 0.28, metalness: 0.20, transparent: false });

  mountSurfaceDecal('array_front_badge_decal', badgeHost, matBadgeDecal, [L.modW * 0.28, 0.048], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: arrayTiltOffset
  });

  // ---- 4. Optional Top Steel Rigging Fly-Bumper ----
  if (hasFlyBumper && topModMesh) {
    const bumperBaseY = L.stackH + 0.036;
    const spineMesh = markNamedPart(makeMesh(
      'fly_bumper_spine',
      bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.068, L.modD + 0.14, 0.010, 2, L.smooth)),
      matGrille
    ));
    spineMesh.position.set(0, bumperBaseY + 0.034, 0.02);
    arrayTiltOffset.add(spineMesh);

    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.modW + 0.05, 0.048, 0.062, 0.008, 1, L.smooth));
    for (const [bi, bz] of [0.16, -0.14].entries()) {
      const bar = makeMesh(`fly_bumper_crossbar_${bi + 1}`, barGeo, matHardware);
      bar.position.set(0, bumperBaseY + 0.024, bz);
      arrayTiltOffset.add(bar);
    }
    barGeo.dispose();

    for (const sx of [-1, 1]) {
      for (const [si, sz] of [0.16, -0.14].entries()) {
        makeStrutBetween(
          `fly_bumper_link_${sx > 0 ? 'l' : 'r'}_${si + 1}`,
          [sx * (L.modW * 0.48), L.stackH - 0.01, sz],
          [sx * (L.modW * 0.48), bumperBaseY + 0.024, sz],
          0.013, matAccent, { parent: arrayTiltOffset, embed: 0.012 }
        );
      }
    }

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.056, 0.26, 0.006, 1, 2.5));
    const fin = makeMesh('fly_bumper_pickup_fin', finGeo, matHardware);
    fin.position.set(0, bumperBaseY + 0.088, 0.01);
    arrayTiltOffset.add(fin);
    finGeo.dispose();

    const shackle = makeMesh('fly_bumper_shackle', new THREE.TorusGeometry(L.rShackle, 0.010, 8, 16), matAccent);
    shackle.rotation.y = Math.PI * 0.5;
    shackle.position.set(0, bumperBaseY + 0.125, 0.01);
    arrayTiltOffset.add(shackle);

    const beaconLed = makeMesh('fly_bumper_beacon', makeRoundedBox(0.062, 0.016, 0.012, 0.004, 1, 2.4), matGlow, false);
    beaconLed.position.set(0, bumperBaseY + 0.036, L.modD * 0.5 + 0.094);
    arrayTiltOffset.add(beaconLed);
  }

  rivetGeo.dispose();

  // ---- 5. Standard Sockets & Analytical Colliders ----
  addSocket('tabletop_center', animGroup, [0, L.subTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', arrayTiltOffset, [0, L.stackTopLocalY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('vfx_emitter', arrayTiltOffset, [0, L.stackMidLocalY, L.modD * 0.5 + 0.04], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addCollider({
    name: 'col_sub_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.footH + L.subH + L.cradleBaseH) * 0.5, 0],
    halfExtents: [L.subW * 0.52, (L.footH + L.subH + L.cradleBaseH) * 0.5, L.subD * 0.52],
    layer: 'prop'
  });
  addCollider({
    name: 'col_array_stack',
    type: 'box',
    parentNode: arrayTiltOffset,
    center: [0, L.stackTopLocalY * 0.5, 0],
    halfExtents: [L.modW * 0.54, L.stackTopLocalY * 0.5, L.modD * 0.54],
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