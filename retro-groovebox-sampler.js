// Asset: retro_groovebox_sampler | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Sculpted desktop groovebox music sampler with 4x4 velocity pads, hinged OLED display, knurled encoders, and rear I/O bay.
export const meta = {
  id: 'retro_groovebox_sampler',
  name: 'Retro Groovebox Music Sampler',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_prop', 'hinged_screen', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'groovebox', 'sampler', 'synthesizer', 'music', 'drum_machine', 'studio'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed media bay beneath the hinged OLED screen for SD cards or status VFX',
    top_stack: 'Top outer surface of the hinged display hood for stacking small studio props',
    slot_1: 'Rear audio output bay anchor for studio patch cables'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_mpc',
      options: ['classic_mpc', 'midnight_studio', 'cyber_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chassisWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.62,
      max: 0.92,
      step: 0.06
    },
    hasSideCheeksAndStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    screenTilt: {
      type: 'number',
      group: 'state',
      default: 0.80,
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Studio Sampler',
      values: { colorway: 'classic_mpc', accentColor: '', chassisWidth: 0.76, hasSideCheeksAndStand: true, screenTilt: 0.80, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Portable Beatbox',
      values: { colorway: 'midnight_studio', accentColor: '', chassisWidth: 0.62, hasSideCheeksAndStand: false, screenTilt: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Master Producer Console',
      values: { colorway: 'cyber_amber', accentColor: '', chassisWidth: 0.92, hasSideCheeksAndStand: true, screenTilt: 0.90, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Live Club Session',
      values: { colorway: 'midnight_studio', accentColor: '#00E5FF', chassisWidth: 0.76, hasSideCheeksAndStand: true, screenTilt: 0.80, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Flat Desktop Synth',
      values: { colorway: 'cyber_amber', accentColor: '#FF3B6B', chassisWidth: 0.86, hasSideCheeksAndStand: false, screenTilt: 0.30, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'studio_monitor_speaker',
    'retro_cassette_deck',
    'analog_modular_synth',
    'dj_turntable_mixer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_mpc', 'midnight_studio', 'cyber_amber'], 'classic_mpc');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chassisWidth = clamp(options.chassisWidth, 0.62, 0.92, 0.76);
  const hasSideCheeksAndStand = options.hasSideCheeksAndStand !== undefined ? Boolean(options.hasSideCheeksAndStand) : true;
  const screenTilt = clamp(options.screenTilt, 0.0, 1.0, 0.80);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, chassisWidth, hasSideCheeksAndStand, screenTilt, nightMode, scale: scaleVal
  });

  const PALETTES = {
    classic_mpc: { chassis: '#DDD6C7', deck: '#343942', wood: '#8C5630', rubber: '#4A505A', metal: '#C4CDD6', darkMetal: '#2B3038', glow: '#FF7A2F' },
    midnight_studio: { chassis: '#2C313A', deck: '#1E222A', wood: '#3E4654', rubber: '#363C46', metal: '#B8C4D0', darkMetal: '#1A1E24', glow: '#00E5FF' },
    cyber_amber: { chassis: '#4E5750', deck: '#282D32', wood: '#9C6B3F', rubber: '#3B4148', metal: '#D4A24C', darkMetal: '#262A30', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_mpc;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const bodyW = chassisWidth * S;
  const bodyH = 0.125 * S;
  const bodyD = 0.52 * S;
  const footH = 0.022 * S;
  const deckH = 0.028 * S;
  const deckTopY = footH + bodyH + deckH * 0.5;
  const screenW = bodyW * 0.42;
  const screenD = 0.185 * S;
  const screenThick = 0.024 * S;
  const screenX = bodyW * 0.21;
  const screenHingeY = deckTopY + 0.008 * S;
  const screenHingeZ = -bodyD * 0.38;
  const faderX = bodyW * 0.37;
  const faderZ = bodyD * 0.21;
  const faderLen = 0.135 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, deckH, deckTopY,
    screenW, screenD, screenThick, screenX, screenHingeY, screenHingeZ,
    faderX, faderZ, faderLen
  });

  const matChassis = makeMat('mat_sampler_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.44, metalness: 0.14, hdrClearcoat: 0.25
  });
  const matDeck = makeMat('mat_sampler_deck', 'secondary_trim', {
    color: pal.deck, roughness: 0.56, metalness: 0.20, microKind: 'panel_lines'
  });
  const matWood = makeMat('mat_sampler_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matRubber = makeMat('mat_sampler_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_sampler_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_sampler_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82
  });
  const matRec = makeMat('mat_sampler_rec', 'cloth_accent', { color: '#C93B4B', roughness: 0.36, metalness: 0.04 });
  const matPlay = makeMat('mat_sampler_play', 'cloth_accent', { color: '#3B8C5A', roughness: 0.36, metalness: 0.04 });
  const matGlow = makeMat('mat_sampler_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_mpc;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sampler_chassis) matByName.mat_sampler_chassis.color.set(p.chassis);
    if (matByName.mat_sampler_deck) matByName.mat_sampler_deck.color.set(p.deck);
    if (matByName.mat_sampler_wood) matByName.mat_sampler_wood.color.set(p.wood);
    if (matByName.mat_sampler_rubber) matByName.mat_sampler_rubber.color.set(p.rubber);
    if (matByName.mat_sampler_metal) matByName.mat_sampler_metal.color.set(p.metal);
    if (matByName.mat_sampler_dark_metal) matByName.mat_sampler_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_sampler_glow) {
      matByName.mat_sampler_glow.color.set(gHex);
      setDayEmissive(matByName.mat_sampler_glow, gHex, 0.35);
      setNightEmissive(matByName.mat_sampler_glow, gHex, 1.55);
    }
  });

  const chassisGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.022 * S, 3, roleProfile.smoothness);
  const chassisMesh = markNamedPart(makeMesh('sampler_chassis', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const deckGeo = makeRecessedPanel(L.bodyW * 0.92, L.deckH, L.bodyD * 0.88, 0.020 * S, 0.010 * S, 0.006 * S, { upAxis: '+y' });
  const deckMesh = markNamedPart(makeMesh('sampler_control_deck', deckGeo, matDeck));
  deckMesh.position.set(0, L.footH + L.bodyH, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const rFoot = 0.032 * S;
  const footGeo = makeLatheProfile([[0, 0], [rFoot, 0], [rFoot * 0.92, L.footH * 0.72], [rFoot * 0.78, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`sampler_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.40), 0, sz * (L.bodyD * 0.38));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  if (hasSideCheeksAndStand) {
    const cheekPts = [
      [-L.bodyD * 0.50, 0],
      [L.bodyD * 0.50, 0],
      [L.bodyD * 0.48, L.bodyH * 0.88],
      [-L.bodyD * 0.46, L.bodyH * 1.24],
      [-L.bodyD * 0.50, L.bodyH * 1.12]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.032 * S, 0.008 * S, {
      axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
    }));
    const rScrew = 0.009 * S;
    const screwGeo = new THREE.CylinderGeometry(rScrew, rScrew, 0.012 * S, 6);
    screwGeo.rotateZ(Math.PI / 2);

    for (const sx of [-1, 1]) {
      const cheek = markNamedPart(makeMesh(`sampler_side_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matWood));
      cheek.position.set(sx * (L.bodyW * 0.5 + 0.010 * S), L.footH - 0.004 * S, 0);
      animGroup.add(cheek);

      for (const sz of [-1, 1]) {
        const screw = makeMesh(`sampler_cheek_screw_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, screwGeo, matMetal);
        screw.position.set(sx * (L.bodyW * 0.5 + 0.028 * S), L.footH + L.bodyH * 0.52, sz * (L.bodyD * 0.34));
        animGroup.add(screw);
      }
    }
    cheekGeo.dispose();
    screwGeo.dispose();

    const standLeft = [-L.bodyW * 0.36, L.footH + 0.016 * S, -L.bodyD * 0.46];
    const standRight = [L.bodyW * 0.36, L.footH + 0.016 * S, -L.bodyD * 0.46];
    makeStrutBetween('sampler_rear_riser_bar', standLeft, standRight, 0.012 * S, matMetal, { embed: 0.010 * S, radialSeg: 8, parent: animGroup });
    for (const sx of [-1, 1]) {
      const pTop = [sx * L.bodyW * 0.36, L.footH + L.bodyH * 0.48, -L.bodyD * 0.48];
      const pBot = [sx * L.bodyW * 0.36, L.footH + 0.014 * S, -L.bodyD * 0.46];
      makeStrutBetween(`sampler_riser_leg_${sx > 0 ? 'l' : 'r'}`, pTop, pBot, 0.010 * S, matDarkMetal, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });
    }
  }

  const padAreaW = L.bodyW * 0.42;
  const padAreaD = L.bodyD * 0.68;
  const padOriginX = -L.bodyW * 0.22;
  const padOriginZ = L.bodyD * 0.04;
  const padBayGeo = makeRecessedPanel(padAreaW + 0.024 * S, 0.016 * S, padAreaD + 0.024 * S, 0.012 * S, 0.008 * S, 0.004 * S, { upAxis: '+y' });
  const padBay = markNamedPart(makeMesh('sampler_pad_bay', padBayGeo, matDarkMetal));
  padBay.position.set(padOriginX, L.deckTopY - 0.004 * S, padOriginZ);
  animGroup.add(padBay);
  padBayGeo.dispose();

  const padStepX = padAreaW / 4;
  const padStepZ = padAreaD / 4;
  const padW = padStepX * 0.80;
  const padD = padStepZ * 0.80;
  const padH = 0.018 * S;
  const padGeo = makeRoundedBox(padW, padH, padD, 0.006 * S, 2, 2.3);
  const padRimGeo = makeRoundedBox(padW + 0.008 * S, 0.008 * S, padD + 0.008 * S, 0.005 * S, 1, 2.5);
  const activePads = new Set(['0_3', '1_2', '2_3', '3_1']);

  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      const px = padOriginX + (col - 1.5) * padStepX;
      const pz = padOriginZ + (row - 1.5) * padStepZ;
      const pad = makeMesh(`sampler_pad_${row + 1}_${col + 1}`, padGeo, matRubber);
      pad.position.set(px, L.deckTopY + padH * 0.36, pz);
      animGroup.add(pad);

      if (activePads.has(`${col}_${row}`)) {
        const rim = makeMesh(`sampler_pad_led_${row + 1}_${col + 1}`, padRimGeo, matGlow, false);
        rim.position.set(px, L.deckTopY + 0.001 * S, pz);
        animGroup.add(rim);
      }
    }
  }
  padGeo.dispose();
  padRimGeo.dispose();

  const screenBayGeo = makeRecessedPanel(L.screenW + 0.022 * S, 0.024 * S, L.screenD + 0.018 * S, 0.014 * S, 0.016 * S, 0.005 * S, { upAxis: '+y' });
  const screenBay = markNamedPart(makeMesh('sampler_screen_bay', screenBayGeo, matDarkMetal));
  screenBay.position.set(L.screenX, L.deckTopY - 0.006 * S, L.screenHingeZ + L.screenD * 0.5);
  animGroup.add(screenBay);
  screenBayGeo.dispose();

  const sdSlotGeo = makeRoundedBox(0.052 * S, 0.008 * S, 0.016 * S, 0.003 * S, 1, 2.5);
  const sdSlot = makeMesh('sampler_sd_slot', sdSlotGeo, matMetal);
  sdSlot.position.set(L.screenX - L.screenW * 0.25, L.deckTopY - 0.011 * S, L.screenHingeZ + L.screenD * 0.52);
  animGroup.add(sdSlot);
  sdSlotGeo.dispose();

  const vuBarGeo = makeRoundedBox(0.012 * S, 0.007 * S, 0.010 * S, 0.002 * S, 1, 2.5);
  for (let i = 0; i < 5; i++) {
    const vu = makeMesh(`sampler_vu_led_${i + 1}`, vuBarGeo, i < 4 ? matGlow : matRec, false);
    vu.position.set(L.screenX + (i - 1.2) * 0.020 * S, L.deckTopY - 0.011 * S, L.screenHingeZ + L.screenD * 0.52);
    animGroup.add(vu);
  }
  vuBarGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.036 * S, 10);
  hingeKnuckleGeo.rotateZ(Math.PI / 2);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`sampler_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
    knuckle.position.set(L.screenX + sx * (L.screenW * 0.34), L.screenHingeY, L.screenHingeZ);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.screenX, L.screenHingeY, L.screenHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: screenTilt
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-screenTilt * 1.76, 0, 0] });

  const screenHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.screenW, L.screenThick, L.screenD, 0.009 * S, 2, 2.5));
  const screenHousing = markNamedPart(makeMesh('sampler_screen_hood', screenHousingGeo, matChassis));
  screenHousing.position.set(0, L.screenThick * 0.5, L.screenD * 0.5);
  lidOffset.add(screenHousing);
  screenHousingGeo.dispose();

  const lidBadgeGeo = makeRoundedBox(L.screenW * 0.42, 0.006 * S, 0.028 * S, 0.003 * S, 1, 2.5);
  const lidBadge = makeMesh('sampler_hood_badge', lidBadgeGeo, matMetal);
  lidBadge.position.set(0, L.screenThick + 0.001 * S, L.screenD * 0.5);
  lidOffset.add(lidBadge);
  lidBadgeGeo.dispose();

  const matOledDecal = makeCanvasDecal('mat_sampler_oled_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1018';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#142030';
    ctx2d.fillRect(20, 20, w - 40, 48);
    ctx2d.fillStyle = '#E8F2FF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('BPM 124.0  |  BANK A', 34, 54, w - 68);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    for (let x = 24; x < w - 24; x += 6) {
      const t = (x - 24) / (w - 48);
      const env = Math.sin(t * Math.PI);
      const amp = (Math.sin(t * 28) * 0.65 + Math.cos(t * 11) * 0.35) * env * 66;
      const y = h * 0.54 + amp;
      if (x === 24) ctx2d.moveTo(x, y);
      else ctx2d.lineTo(x, y);
    }
    ctx2d.stroke();
    for (let s = 0; s < 16; s++) {
      const sx = 24 + s * ((w - 48) / 16);
      const active = s % 4 === 0 || s === 6 || s === 10 || s === 14;
      ctx2d.fillStyle = active ? glowHex : '#1E2A38';
      ctx2d.fillRect(sx + 2, h - 54, (w - 48) / 16 - 6, 30);
    }
  }, {
    width: 512, height: 320, transparent: false, roughness: 0.14, metalness: 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  mountSurfaceDecal('sampler_oled_screen', screenHousing, matOledDecal, [L.screenW * 0.86, L.screenD * 0.80], {
    face: '-y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const rKnob = 0.022 * S;
  const knobH = 0.032 * S;
  const knobGeo = makeLatheProfile([
    [0, 0], [rKnob * 1.12, 0], [rKnob * 1.08, 0.006 * S],
    [rKnob * 0.94, 0.008 * S], [rKnob * 0.90, knobH * 0.86],
    [rKnob * 0.78, knobH], [0, knobH]
  ], 14);
  const knobCapGeo = makeRoundedBox(0.005 * S, 0.006 * S, rKnob * 0.72, 0.002 * S, 1, 2.5);
  const knobBaseX = L.bodyW * 0.075;
  const knobStepX = L.bodyW * 0.095;
  const knobZRow = [L.bodyD * 0.12, L.bodyD * 0.25];

  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 2; c++) {
      const kx = knobBaseX + c * knobStepX;
      const kz = knobZRow[r];
      const knob = markNamedPart(makeMesh(`sampler_encoder_${r * 2 + c + 1}`, knobGeo, matMetal));
      knob.position.set(kx, L.deckTopY - 0.002 * S, kz);
      animGroup.add(knob);

      const indicator = makeMesh(`sampler_encoder_mark_${r * 2 + c + 1}`, knobCapGeo, matDarkMetal);
      indicator.position.set(kx, L.deckTopY + knobH - 0.001 * S, kz - rKnob * 0.26);
      animGroup.add(indicator);
    }
  }
  knobGeo.dispose();
  knobCapGeo.dispose();

  const faderTrackGeo = makeRecessedPanel(0.044 * S, 0.016 * S, L.faderLen, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' });
  const faderTrack = markNamedPart(makeMesh('sampler_fader_track', faderTrackGeo, matDarkMetal));
  faderTrack.position.set(L.faderX, L.deckTopY - 0.004 * S, L.faderZ);
  animGroup.add(faderTrack);
  faderTrackGeo.dispose();

  const faderPivot = markNamedPart(mountPivotAtLocal('fader_pivot', animGroup, [L.faderX, L.deckTopY + 0.008 * S, L.faderZ], {
    role: 'fader_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-0.042 * S, 0.042 * S] },
    defaultOpenRatio: 0.5
  }));
  const faderOffset = makeOffsetGroup(faderPivot, 'fader_pos_offset', [0, 0, 0], [0, 0, -0.014 * S]);
  const faderCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.024 * S, 0.005 * S, 2, 2.4));
  faderOffset.add(makeMesh('sampler_fader_cap', faderCapGeo, matMetal));
  faderCapGeo.dispose();

  const btnGeo = makeRoundedBox(0.036 * S, 0.014 * S, 0.024 * S, 0.004 * S, 1, 2.4);
  const transportMats = [matPlay, matDarkMetal, matRec, matMetal];
  for (let i = 0; i < 4; i++) {
    const btn = makeMesh(`sampler_transport_btn_${i + 1}`, btnGeo, transportMats[i]);
    btn.position.set(knobBaseX + i * 0.046 * S, L.deckTopY + 0.004 * S, L.bodyD * 0.36);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const rJack = 0.012 * S;
  const jackGeo = makeLatheProfile([[0, 0], [rJack, 0], [rJack, 0.018 * S], [rJack * 0.70, 0.022 * S], [0, 0.022 * S]], 10);
  jackGeo.rotateX(Math.PI / 2);

  for (let i = 0; i < 2; i++) {
    const fJack = makeMesh(`sampler_front_jack_${i + 1}`, jackGeo, matMetal);
    fJack.position.set(-L.bodyW * 0.32 + i * 0.042 * S, L.footH + L.bodyH * 0.44, L.bodyD * 0.5 - 0.004 * S);
    animGroup.add(fJack);
  }

  const matBrandDecal = makeCanvasDecal('mat_sampler_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1A1E26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('POLY-BOX MK.II', 24, h * 0.64, w - 48);
  }, { width: 256, height: 64, roughness: 0.32, metalness: 0.25 });
  mountSurfaceDecal('sampler_front_brand', chassisMesh, matBrandDecal, [0.18 * S, 0.042 * S], {
    face: '+z',
    offsetUV: [L.bodyW * 0.16, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearBayGeo = makeRecessedPanel(L.bodyW * 0.78, L.bodyH * 0.56, 0.022 * S, 0.014 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('sampler_rear_io_bay', rearBayGeo, matDarkMetal));
  rearBay.position.set(0, L.footH + L.bodyH * 0.52, -L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const rearJackGeo = makeLatheProfile([[0, 0], [rJack, 0], [rJack, 0.020 * S], [rJack * 0.72, 0.024 * S], [0, 0.024 * S]], 10);
  rearJackGeo.rotateX(-Math.PI / 2);
  for (let i = 0; i < 6; i++) {
    const rj = makeMesh(`sampler_rear_jack_${i + 1}`, rearJackGeo, i < 2 ? matDarkMetal : matMetal);
    rj.position.set(-L.bodyW * 0.28 + i * (L.bodyW * 0.088), L.footH + L.bodyH * 0.52, -L.bodyD * 0.5 + 0.004 * S);
    animGroup.add(rj);
  }
  jackGeo.dispose();
  rearJackGeo.dispose();

  const powerSwitchGeo = makeRoundedBox(0.032 * S, 0.024 * S, 0.022 * S, 0.004 * S, 1, 2.4);
  const powerSwitch = makeMesh('sampler_power_switch', powerSwitchGeo, matRec);
  powerSwitch.position.set(L.bodyW * 0.28, L.footH + L.bodyH * 0.52, -L.bodyD * 0.5 - 0.002 * S);
  animGroup.add(powerSwitch);
  powerSwitchGeo.dispose();

  const ventFinGeo = makeRoundedBox(0.010 * S, 0.010 * S, L.bodyD * 0.14, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 5; i++) {
    const fin = makeMesh(`sampler_top_vent_${i + 1}`, ventFinGeo, matDarkMetal);
    fin.position.set(-L.bodyW * 0.34 + i * 0.024 * S, L.deckTopY + 0.001 * S, -L.bodyD * 0.34);
    animGroup.add(fin);
  }
  ventFinGeo.dispose();

  addSocket('interior_socket', animGroup, [L.screenX, L.deckTopY + 0.005 * S, L.screenHingeZ + L.screenD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.screenThick, L.screenD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.footH + L.bodyH * 0.52, -L.bodyD * 0.52], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_groovebox_body',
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