// Asset: analog_modular_synth | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Portable clamshell Eurorack analog modular synth with hinged upper patchbay, OLED scope, sequencer & optional mini-keyboard.
// Rig: hinge_mechanism (lid_pivot at upper-rear rim) | Align: bottom-only

export const meta = {
  id: 'analog_modular_synth',
  name: 'Analog Modular Synthesizer',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_console', 'openable_container', 'customizable_colorway'],
  sceneTags: ['retro', 'synth', 'modular', 'eurorack', 'music', 'analog', 'studio', 'tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Outer top surface of the hinged Eurorack lid for stacking small studio props when closed',
    interior_socket: 'Center lower sequencer deck for status VFX or audio visualizer pickups',
    slot_1: 'Right-side master audio output jack bay for patch cables or studio monitor links'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_vintage',
      options: ['walnut_vintage', 'stealth_studio', 'mint_teenage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.02,
      step: 0.04
    },
    hasPatchCables: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMiniKeyboard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.82,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut Studio Synth',
      values: {
        colorway: 'walnut_vintage',
        accentColor: '',
        rackWidth: 0.78,
        hasPatchCables: true,
        hasMiniKeyboard: true,
        openAmount: 0.82,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Closed Travel Case',
      values: {
        colorway: 'stealth_studio',
        accentColor: '',
        rackWidth: 0.58,
        hasPatchCables: false,
        hasMiniKeyboard: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand 104HP Rig',
      values: {
        colorway: 'mint_teenage',
        accentColor: '',
        rackWidth: 1.02,
        hasPatchCables: true,
        hasMiniKeyboard: true,
        openAmount: 0.92,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Midnight Patch Session',
      values: {
        colorway: 'stealth_studio',
        accentColor: '#00E5FF',
        rackWidth: 0.82,
        hasPatchCables: true,
        hasMiniKeyboard: true,
        openAmount: 0.85,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Desktop Skiff Console',
      values: {
        colorway: 'mint_teenage',
        accentColor: '#FF9E2C',
        rackWidth: 0.90,
        hasPatchCables: true,
        hasMiniKeyboard: false,
        openAmount: 0.72,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'reel_to_reel_tape_deck',
    'analog_drum_machine',
    'vintage_studio_monitor',
    'retro_crt_oscilloscope'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_vintage', 'stealth_studio', 'mint_teenage'], 'walnut_vintage');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.58, 1.02, 0.78);
  const hasPatchCables = options.hasPatchCables !== undefined ? Boolean(options.hasPatchCables) : true;
  const hasMiniKeyboard = options.hasMiniKeyboard !== undefined ? Boolean(options.hasMiniKeyboard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.82);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, rackWidth, hasPatchCables, hasMiniKeyboard, openAmount, nightMode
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
    walnut_vintage: {
      caseColor: '#7E4E2B',
      panel: '#B8C2CC',
      trim: '#353B45',
      metal: '#D4A24C',
      knob: '#2C313A',
      keyWhite: '#F6F1E4',
      keyBlack: '#272B33',
      cableA: '#E05A47',
      cableB: '#2A9D8F',
      ledPrimary: '#00E5FF',
      ledWarm: '#FF9E2C'
    },
    stealth_studio: {
      caseColor: '#2E343E',
      panel: '#474F5C',
      trim: '#20242B',
      metal: '#A9B6C4',
      knob: '#1E2229',
      keyWhite: '#E6ECF2',
      keyBlack: '#1B1E24',
      cableA: '#FF3B6B',
      cableB: '#38B6FF',
      ledPrimary: '#FF3B6B',
      ledWarm: '#00E5FF'
    },
    mint_teenage: {
      caseColor: '#E8E3D5',
      panel: '#C4D7CC',
      trim: '#46525C',
      metal: '#C8D0D8',
      knob: '#3B444E',
      keyWhite: '#FFFDF7',
      keyBlack: '#303740',
      cableA: '#FF7A2F',
      cableB: '#2F6FD6',
      ledPrimary: '#3FB950',
      ledWarm: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_vintage;
  const ledPrimaryHex = resolveHex(accentColor, pal.ledPrimary);

  const baseW = rackWidth;
  const baseD = hasMiniKeyboard ? 0.44 : 0.34;
  const baseH = 0.145;
  const footH = 0.028;
  const lidH = 0.115;
  const wallThick = 0.036;
  const baseRecess = 0.042;
  const lidRecess = 0.052;
  const innerW = baseW - wallThick * 2 - 0.012;
  const innerD = baseD - wallThick * 2 - 0.012;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const deckY = footH + baseH - baseRecess + 0.005;
  const rFoot = 0.026;
  const rKnob = 0.017;
  const rSmallKnob = 0.011;
  const rJack = 0.0082;
  const rCable = 0.0046;
  const smoothK = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    baseW, baseD, baseH, footH, lidH, wallThick, baseRecess, lidRecess,
    innerW, innerD, lidHingeY, lidHingeZ, deckY,
    rFoot, rKnob, rSmallKnob, rJack, rCable, smoothK,
    hasPatchCables, hasMiniKeyboard
  });

  const matCase = makeMat('mat_synth_case', 'wood_natural', {
    color: pal.caseColor, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: colorway === 'walnut_vintage' ? 'wood' : 'leather'
  });
  const matPanel = makeMat('mat_synth_panel', 'primary_surface', {
    color: pal.panel, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84,
    microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_synth_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.80, metalness: 0.05,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_synth_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matKnob = makeMat('mat_synth_knob', 'secondary_trim', {
    color: pal.knob, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matKeyWhite = makeMat('mat_synth_key_white', 'primary_surface', {
    color: pal.keyWhite, roughness: 0.28, metalness: 0.02
  });
  const matKeyBlack = makeMat('mat_synth_key_black', 'secondary_trim', {
    color: pal.keyBlack, roughness: 0.48, metalness: 0.04
  });
  const matCableA = makeMat('mat_synth_cable_a', 'cloth_accent', {
    color: pal.cableA, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'cloth'
  });
  const matCableB = makeMat('mat_synth_cable_b', 'cloth_accent', {
    color: pal.cableB, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'cloth'
  });
  const matGlass = makeMat('mat_synth_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false
  });
  const matLedPrimary = makeMat('mat_synth_led_primary', 'emissive_core', {
    color: ledPrimaryHex, roughness: 0.14, metalness: 0.10,
    emissive: ledPrimaryHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: ledPrimaryHex, dayEmissiveIntensity: 0.35,
    nightEmissive: ledPrimaryHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLedWarm = makeMat('mat_synth_led_warm', 'emissive_core', {
    color: pal.ledWarm, roughness: 0.14, metalness: 0.10,
    emissive: pal.ledWarm, emissiveIntensity: nightMode ? 1.35 : 0.28,
    dayEmissive: pal.ledWarm, dayEmissiveIntensity: 0.28,
    nightEmissive: pal.ledWarm, nightEmissiveIntensity: 1.35
  });

  const matScopeDecal = makeCanvasDecal('mat_synth_scope_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#09181D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.22)';
    ctx2d.lineWidth = 2;
    for (let gx = 1; gx < 6; gx++) {
      ctx2d.beginPath();
      ctx2d.moveTo((w * gx) / 6, 8);
      ctx2d.lineTo((w * gx) / 6, h - 8);
      ctx2d.stroke();
    }
    for (let gy = 1; gy < 4; gy++) {
      ctx2d.beginPath();
      ctx2d.moveTo(8, (h * gy) / 4);
      ctx2d.lineTo(w - 8, (h * gy) / 4);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    for (let px = 12; px <= w - 12; px += 4) {
      const t = (px - 12) / (w - 24);
      const py = h * 0.52 - Math.sin(t * Math.PI * 4) * (h * 0.26) - Math.sin(t * Math.PI * 12) * (h * 0.06);
      if (px === 12) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();
    ctx2d.fillStyle = '#9CF6FF';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('VCO 440Hz // SAW', 14, 24, w - 28);
  }, {
    width: 256, height: 160, roughness: 0.22, metalness: 0.05,
    transparent: false,
    dayEmissive: '#00C8E0', dayEmissiveIntensity: 0.42,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matRearPlateDecal = makeCanvasDecal('mat_synth_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242931';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F6F1E4';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('POLY-MOD 84 ANALOG', w * 0.5, h * 0.44, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('CV/GATE · 12V DC · STEREO OUT', w * 0.5, h * 0.74, w - 36);
  }, { width: 320, height: 112, roughness: 0.36, metalness: 0.22 });

  const matLidBadgeDecal = makeCanvasDecal('mat_synth_lid_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B303A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MODULAR LAB', w * 0.5, h * 0.62, w - 36);
  }, { width: 256, height: 84, roughness: 0.30, metalness: 0.28 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_vintage;
    const lpHex = rHex(applied.accentColor, p.ledPrimary);
    if (matByName.mat_synth_case) matByName.mat_synth_case.color.set(p.caseColor);
    if (matByName.mat_synth_panel) matByName.mat_synth_panel.color.set(p.panel);
    if (matByName.mat_synth_trim) matByName.mat_synth_trim.color.set(p.trim);
    if (matByName.mat_synth_metal) matByName.mat_synth_metal.color.set(p.metal);
    if (matByName.mat_synth_knob) matByName.mat_synth_knob.color.set(p.knob);
    if (matByName.mat_synth_key_white) matByName.mat_synth_key_white.color.set(p.keyWhite);
    if (matByName.mat_synth_key_black) matByName.mat_synth_key_black.color.set(p.keyBlack);
    if (matByName.mat_synth_cable_a) matByName.mat_synth_cable_a.color.set(p.cableA);
    if (matByName.mat_synth_cable_b) matByName.mat_synth_cable_b.color.set(p.cableB);
    if (matByName.mat_synth_led_primary) {
      matByName.mat_synth_led_primary.color.set(lpHex);
      setDayEmissive(matByName.mat_synth_led_primary, lpHex, 0.35);
      setNightEmissive(matByName.mat_synth_led_primary, lpHex, 1.55);
    }
    if (matByName.mat_synth_led_warm) {
      matByName.mat_synth_led_warm.color.set(p.ledWarm);
      setDayEmissive(matByName.mat_synth_led_warm, p.ledWarm, 0.28);
      setNightEmissive(matByName.mat_synth_led_warm, p.ledWarm, 1.35);
    }
    if (matByName.mat_synth_scope_decal) {
      setDayEmissive(matByName.mat_synth_scope_decal, lpHex, 0.42);
      setNightEmissive(matByName.mat_synth_scope_decal, lpHex, 1.25);
    }
  });

  const segRound = lodSeg(12, 8);
  const segSmall = lodSeg(10, 6);

  // ---- 1. LOWER CONSOLE BASE ----
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.baseRecess, 0.014, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('synth_base_chassis', baseGeo, matCase));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot, L.footH * 0.52],
    [L.rFoot * 0.84, L.footH * 0.72], [L.rFoot * 0.84, L.footH + 0.008], [0, L.footH + 0.008]
  ], segRound);
  const cornerBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, L.baseH * 0.72, 0.044, 0.009, 2, L.smoothK));
  const rivetGeo = new THREE.SphereGeometry(0.0065, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`synth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.baseW * 0.5 - 0.056), 0, sz * (L.baseD * 0.5 - 0.052));
      animGroup.add(foot);

      const bumper = makeMesh(`synth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBumperGeo, matMetal);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.012), L.footH + L.baseH * 0.48, sz * (L.baseD * 0.5 - 0.012));
      animGroup.add(bumper);

      const rivet = makeMesh(`synth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.004), L.footH + L.baseH * 0.72, sz * (L.baseD * 0.5 + 0.009));
      animGroup.add(rivet);
    }

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, L.baseH * 0.84, L.baseD * 0.74, 0.006, 2, L.smoothK));
    const cheek = makeMesh(`synth_side_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matCase);
    cheek.position.set(sx * (L.baseW * 0.5 + 0.004), L.footH + L.baseH * 0.5, 0);
    animGroup.add(cheek);
    cheekGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.042, 0.014, 0.004, 1, 2.6));
    const clasp = makeMesh(`synth_front_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matMetal);
    clasp.position.set(sx * (L.baseW * 0.30), L.footH + L.baseH * 0.78, L.baseD * 0.5 + 0.005);
    animGroup.add(clasp);
    claspGeo.dispose();
  }
  footGeo.dispose();
  cornerBumperGeo.dispose();
  rivetGeo.dispose();

  // Front carry handle (+Z)
  const handlePts = [
    [-0.088, 0, -0.010], [-0.088, 0, 0.032], [-0.052, 0, 0.048],
    [0.052, 0, 0.048], [0.088, 0, 0.032], [0.088, 0, -0.010]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.0105, lodSeg(18, 12), segSmall, { profile: 'strap', aspect: 0.72 });
  const handleMesh = markNamedPart(makeMesh('synth_carry_handle', handleGeo, matTrim));
  handleMesh.position.set(0, L.footH + L.baseH * 0.44, L.baseD * 0.5);
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.032, 0.018, 0.005, 1, 2.6));
  for (const sx of [-1, 1]) {
    const hm = makeMesh(`synth_handle_mount_${sx > 0 ? 'l' : 'r'}`, handleMountGeo, matMetal);
    hm.position.set(sx * 0.088, L.footH + L.baseH * 0.44, L.baseD * 0.5 + 0.004);
    animGroup.add(hm);
  }
  handleMountGeo.dispose();

  // Rear I/O panel (-Z back_34 detail)
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.78, L.baseH * 0.64, 0.014, 0.005, 1, 2.6));
  const rearPlate = markNamedPart(makeMesh('synth_rear_io_plate', rearPlateGeo, matPanel));
  rearPlate.position.set(0, L.footH + L.baseH * 0.48, -L.baseD * 0.5 - 0.003);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  mountSurfaceDecal('synth_rear_spec_plate', rearPlate, matRearPlateDecal, [L.baseW * 0.34, L.baseH * 0.44], {
    face: '-z',
    offsetUV: [-L.baseW * 0.14, 0],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const rearJackGeo = makeLatheProfile([
    [0, 0], [0.011, 0], [0.011, 0.010], [0.0085, 0.012], [0.0085, 0.018], [0, 0.018]
  ], segSmall);
  for (const [jIdx, jx] of [0.10, 0.16, 0.22].entries()) {
    const rj = makeMesh(`synth_rear_jack_${jIdx + 1}`, rearJackGeo, matMetal);
    rj.rotation.x = -Math.PI * 0.5;
    rj.position.set(jx * (L.baseW / 0.78), L.footH + L.baseH * 0.48, -L.baseD * 0.5 - 0.005);
    animGroup.add(rj);
  }
  rearJackGeo.dispose();

  const powerSwitchGeo = makeRoundedBox(0.024, 0.032, 0.018, 0.004, 1, 2.6);
  const powerSwitch = makeMesh('synth_rear_power_switch', powerSwitchGeo, matLedPrimary, false);
  powerSwitch.position.set(L.baseW * 0.33, L.footH + L.baseH * 0.48, -L.baseD * 0.5 - 0.008);
  animGroup.add(powerSwitch);
  powerSwitchGeo.dispose();

  // Right-side master audio output block (-X side)
  const sideOutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016, 0.048, 0.088, 0.005, 1, 2.6));
  const sideOut = markNamedPart(makeMesh('synth_side_output_bay', sideOutGeo, matMetal));
  sideOut.position.set(-L.baseW * 0.5 - 0.008, L.footH + L.baseH * 0.52, -0.02);
  animGroup.add(sideOut);
  sideOutGeo.dispose();

  // ---- 2. LOWER DECK: SEQUENCER + FADERS + OPTIONAL MINI-KEYBOARD ----
  const lowerDeckGeo = makeRoundedBox(L.innerW, 0.010, L.innerD, 0.004, 1, 2.4);
  const lowerDeck = markNamedPart(makeMesh('synth_lower_deck', lowerDeckGeo, matPanel));
  lowerDeck.position.set(0, L.deckY, 0);
  animGroup.add(lowerDeck);
  lowerDeckGeo.dispose();

  const seqZ = L.hasMiniKeyboard ? -L.innerD * 0.26 : -L.innerD * 0.16;
  const padStep = (L.innerW * 0.58) / 8;
  const padW = padStep * 0.76;
  const padGeo = makeRoundedBox(padW, 0.014, 0.036, 0.004, 1, 2.4);
  for (let i = 0; i < 8; i++) {
    const px = -L.innerW * 0.44 + padStep * (i + 0.5);
    const isLit = (i === 0 || i === 2 || i === 5 || i === 6);
    const padMat = isLit ? (i === 0 || i === 5 ? matLedPrimary : matLedWarm) : matTrim;
    const pad = makeMesh(`synth_seq_pad_${i + 1}`, padGeo, padMat, !isLit);
    pad.position.set(px, L.deckY + 0.010, seqZ);
    animGroup.add(pad);
  }
  padGeo.dispose();

  // 4 Performance Faders on right side of lower deck
  const faderSlotGeo = makeRoundedBox(0.009, 0.006, 0.086, 0.002, 1, 2.4);
  const faderCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.016, 0.014, 0.003, 1, 2.6));
  const faderOffsets = [0.026, -0.014, 0.018, -0.024];
  for (let f = 0; f < 4; f++) {
    const fx = L.innerW * 0.19 + f * (L.innerW * 0.082);
    const slot = makeMesh(`synth_fader_slot_${f + 1}`, faderSlotGeo, matTrim);
    slot.position.set(fx, L.deckY + 0.006, seqZ);
    animGroup.add(slot);

    const cap = makeMesh(`synth_fader_cap_${f + 1}`, faderCapGeo, f === 0 ? matMetal : matKnob);
    cap.position.set(fx, L.deckY + 0.015, seqZ + faderOffsets[f]);
    animGroup.add(cap);
  }
  faderSlotGeo.dispose();
  faderCapGeo.dispose();

  if (L.hasMiniKeyboard) {
    const kbZ = L.innerD * 0.22;
    const kbW = L.innerW * 0.78;
    const kbX0 = L.innerW * 0.08;
    const kbBedGeo = makeRoundedBox(kbW + 0.020, 0.012, 0.145, 0.005, 1, 2.4);
    const kbBed = markNamedPart(makeMesh('synth_keyboard_bed', kbBedGeo, matTrim));
    kbBed.position.set(kbX0, L.deckY + 0.008, kbZ);
    animGroup.add(kbBed);
    kbBedGeo.dispose();

    const whiteCount = 14;
    const keyPitch = kbW / whiteCount;
    const whiteKeyGeo = makeRoundedBox(keyPitch * 0.88, 0.016, 0.128, 0.003, 1, 2.4);
    const blackKeyGeo = makeRoundedBox(keyPitch * 0.56, 0.016, 0.076, 0.0025, 1, 2.4);
    const blackPattern = [1, 1, 0, 1, 1, 1, 0];

    for (let k = 0; k < whiteCount; k++) {
      const kx = kbX0 - kbW * 0.5 + keyPitch * (k + 0.5);
      const wk = makeMesh(`synth_key_w_${k + 1}`, whiteKeyGeo, matKeyWhite);
      wk.position.set(kx, L.deckY + 0.019, kbZ + 0.004);
      animGroup.add(wk);

      if (k < whiteCount - 1 && blackPattern[k % 7] === 1) {
        const bk = makeMesh(`synth_key_b_${k + 1}`, blackKeyGeo, matKeyBlack);
        bk.position.set(kx + keyPitch * 0.5, L.deckY + 0.029, kbZ - 0.024);
        animGroup.add(bk);
      }
    }
    whiteKeyGeo.dispose();
    blackKeyGeo.dispose();

    // Pitch & Modulation thumbwheels on left of keyboard
    const wheelGeo = makeLatheProfile([
      [0, -0.008], [0.020, -0.008], [0.022, -0.005], [0.022, 0.005], [0.020, 0.008], [0, 0.008]
    ], segRound);
    for (const [wIdx, wx] of [-L.innerW * 0.43, -L.innerW * 0.37].entries()) {
      const wheel = makeMesh(`synth_mod_wheel_${wIdx + 1}`, wheelGeo, matKnob);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(wx, L.deckY + 0.014, kbZ + 0.010);
      animGroup.add(wheel);
    }
    wheelGeo.dispose();
  } else {
    // Compact capacitive touch-plate ribbon controller
    const touchStripGeo = makeRoundedBox(L.innerW * 0.86, 0.010, 0.072, 0.004, 1, 2.4);
    const touchStrip = markNamedPart(makeMesh('synth_touch_ribbon', touchStripGeo, matTrim));
    touchStrip.position.set(0, L.deckY + 0.009, L.innerD * 0.24);
    animGroup.add(touchStrip);
    touchStripGeo.dispose();

    const plateStep = (L.innerW * 0.80) / 6;
    const touchPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateStep * 0.78, 0.006, 0.052, 0.002, 1, 2.4));
    for (let t = 0; t < 6; t++) {
      const tp = makeMesh(`synth_touch_plate_${t + 1}`, touchPadGeo, matMetal);
      tp.position.set(-L.innerW * 0.40 + plateStep * (t + 0.5), L.deckY + 0.016, L.innerD * 0.24);
      animGroup.add(tp);
    }
    touchPadGeo.dispose();
  }

  // ---- 3. HINGED UPPER EURORACK MODULE CASE (lid_pivot -> lid_open_offset) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-98, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.50, 0, 0] });

  // Twin rear brass barrel hinges bridging base & lid
  const hingeGeo = makeLatheProfile([
    [0, -0.026], [0.011, -0.026], [0.011, 0.026], [0, 0.026]
  ], segSmall);
  for (const sx of [-1, 1]) {
    const hinge = makeMesh(`synth_rear_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matMetal);
    hinge.rotation.z = Math.PI * 0.5;
    hinge.position.set(sx * (L.baseW * 0.34), L.lidHingeY, L.lidHingeZ - 0.005);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  const lidShellGeo = makeRecessedPanel(L.baseW, L.lidH, L.baseD, L.wallThick, L.lidRecess, 0.014, { upAxis: '-y' });
  const lidShell = markNamedPart(makeMesh('synth_lid_shell', lidShellGeo, matCase));
  lidShell.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidShell);
  lidShellGeo.dispose();

  // Outer top case ribs, bumpers & logo badge (+Y face of lidShell for back_34 / closed views)
  const topRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.82, 0.012, 0.028, 0.004, 1, 2.4));
  for (const [rIdx, rz] of [L.baseD * 0.22, L.baseD * 0.78].entries()) {
    const rib = makeMesh(`synth_lid_rib_${rIdx + 1}`, topRibGeo, matTrim);
    rib.position.set(0, L.lidH + 0.003, rz);
    lidOffset.add(rib);
  }
  topRibGeo.dispose();

  const lidCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, L.lidH * 0.72, 0.044, 0.009, 2, L.smoothK));
  for (const sx of [-1, 1]) {
    for (const sz of [0.012, L.baseD - 0.012]) {
      const lc = makeMesh(`synth_lid_corner_${sx > 0 ? 'l' : 'r'}_${sz < 0.1 ? 'b' : 'f'}`, lidCornerGeo, matMetal);
      lc.position.set(sx * (L.baseW * 0.5 - 0.012), L.lidH * 0.54, sz);
      lidOffset.add(lc);
    }
  }
  lidCornerGeo.dispose();

  mountSurfaceDecal('synth_lid_top_badge', lidShell, matLidBadgeDecal, [L.baseW * 0.36, 0.072], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045,
    parent: lidOffset
  });

  // ---- 4. EURORACK 3-MODULE FACEPLATE (Recessed inside -Y cavity of lidShell) ----
  const faceY = L.lidRecess - 0.004;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW, 0.008, 0.016, 0.002, 1, 2.4));
  for (const [rlIdx, rlz] of [L.wallThick + 0.014, L.baseD - L.wallThick - 0.014].entries()) {
    const rail = makeMesh(`synth_euro_rail_${rlIdx + 1}`, railGeo, matMetal);
    rail.position.set(0, faceY - 0.002, rlz);
    lidOffset.add(rail);
  }
  railGeo.dispose();

  const modGap = 0.008;
  const modW = (L.innerW - modGap * 2) / 3;
  const modD = L.innerD - 0.028;
  const modPlateGeo = makeRoundedBox(modW, 0.008, modD, 0.003, 1, 2.4);
  const modXs = [modW + modGap, 0, -(modW + modGap)];

  for (let m = 0; m < 3; m++) {
    const mp = markNamedPart(makeMesh(`synth_module_plate_${m + 1}`, modPlateGeo, m === 1 ? matTrim : matPanel));
    mp.position.set(modXs[m], faceY, L.baseD * 0.5);
    lidOffset.add(mp);
  }
  modPlateGeo.dispose();

  // Shared knob & jack geometries (watertight lathes along +Y, rotated PI around X to protrude toward -Y)
  const knobGeo = makeLatheProfile([
    [0, 0], [L.rKnob, 0], [L.rKnob, 0.016], [L.rKnob * 0.84, 0.022], [0, 0.022]
  ], segRound);
  const heroKnobGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 1.48, 0], [L.rKnob * 1.48, 0.018], [L.rKnob * 1.24, 0.025], [0, 0.025]
  ], segRound);
  const smallKnobGeo = makeLatheProfile([
    [0, 0], [L.rSmallKnob, 0], [L.rSmallKnob, 0.014], [L.rSmallKnob * 0.82, 0.019], [0, 0.019]
  ], segSmall);
  const knobCapGeo = makeRoundedBox(0.004, 0.004, L.rKnob * 0.72, 0.001, 1, 2.2);
  const jackGeo = makeLatheProfile([
    [0, 0], [L.rJack * 1.25, 0], [L.rJack * 1.25, 0.006], [L.rJack, 0.007], [L.rJack, 0.012], [0, 0.012]
  ], segSmall);

  // Helper anchor list for patch jacks in lidOffset space
  const jackCoords = [];

  // Module 1 (+X): OLED Oscilloscope + VCO Knobs + 4 CV Jacks
  const m1x = modXs[0];
  const scopeW = modW * 0.82;
  const scopeD = modD * 0.34;
  const scopeZ = L.baseD * 0.66;
  const scopeBezelGeo = makeRecessedPanel(scopeW, 0.016, scopeD, 0.010, 0.008, 0.003, { upAxis: '-y' });
  const scopeBezel = markNamedPart(makeMesh('synth_scope_bezel', scopeBezelGeo, matTrim));
  scopeBezel.position.set(m1x, faceY - 0.008, scopeZ);
  lidOffset.add(scopeBezel);
  scopeBezelGeo.dispose();

  const scopeBackingGeo = makeRoundedBox(scopeW - 0.022, 0.006, scopeD - 0.022, 0.002, 1, 2.2);
  const scopeBacking = makeMesh('synth_scope_screen_block', scopeBackingGeo, matTrim);
  scopeBacking.position.set(m1x, faceY - 0.007, scopeZ);
  lidOffset.add(scopeBacking);
  scopeBackingGeo.dispose();

  mountSurfaceDecal('synth_scope_display', scopeBacking, matScopeDecal, [scopeW - 0.026, scopeD - 0.026], {
    face: '-y',
    surfaceOffset: 0.0035,
    parent: lidOffset
  });

  const scopeGlassGeo = makeRoundedBox(scopeW - 0.016, 0.004, scopeD - 0.016, 0.002, 1, 2.2);
  const scopeGlass = makeMesh('synth_scope_glass', scopeGlassGeo, matGlass, false);
  scopeGlass.position.set(m1x, faceY - 0.015, scopeZ);
  lidOffset.add(scopeGlass);
  scopeGlassGeo.dispose();

  for (const [kIdx, kxOff] of [-modW * 0.24, modW * 0.24].entries()) {
    const kMesh = makeMesh(`synth_vco_knob_${kIdx + 1}`, knobGeo, matKnob);
    kMesh.rotation.x = Math.PI;
    kMesh.position.set(m1x + kxOff, faceY - 0.003, L.baseD * 0.38);
    lidOffset.add(kMesh);

    const ptr = makeMesh(`synth_vco_ptr_${kIdx + 1}`, knobCapGeo, matKeyWhite);
    ptr.position.set(m1x + kxOff, faceY - 0.025, L.baseD * 0.38 + 0.004);
    lidOffset.add(ptr);
  }

  for (let j = 0; j < 4; j++) {
    const jx = m1x + (j - 1.5) * (modW * 0.21);
    const jz = L.baseD * 0.22;
    const jm = makeMesh(`synth_vco_jack_${j + 1}`, jackGeo, matMetal);
    jm.rotation.x = Math.PI;
    jm.position.set(jx, faceY - 0.003, jz);
    lidOffset.add(jm);
    jackCoords.push([jx, faceY - 0.014, jz]);
  }

  // Module 2 (Center): Hero VCF Cutoff Dial + Resonance/ADSR Knobs + VU LEDs + 6 Jacks
  const m2x = modXs[1];
  const heroKnob = markNamedPart(makeMesh('synth_vcf_cutoff_dial', heroKnobGeo, matMetal));
  heroKnob.rotation.x = Math.PI;
  heroKnob.position.set(m2x, faceY - 0.003, L.baseD * 0.68);
  lidOffset.add(heroKnob);

  const heroPtr = makeMesh('synth_vcf_cutoff_ptr', knobCapGeo, matLedPrimary, false);
  heroPtr.position.set(m2x, faceY - 0.028, L.baseD * 0.68 + 0.008);
  lidOffset.add(heroPtr);

  for (const [kIdx, kxOff] of [-modW * 0.26, modW * 0.26].entries()) {
    const kMesh = makeMesh(`synth_vcf_knob_${kIdx + 1}`, knobGeo, matKnob);
    kMesh.rotation.x = Math.PI;
    kMesh.position.set(m2x + kxOff, faceY - 0.003, L.baseD * 0.44);
    lidOffset.add(kMesh);
  }

  const vuGeo = makeRoundedBox(0.014, 0.008, 0.008, 0.002, 1, 2.2);
  for (let v = 0; v < 5; v++) {
    const vx = m2x + (v - 2) * 0.022;
    const vuMat = v >= 3 ? matLedWarm : matLedPrimary;
    const vu = makeMesh(`synth_vu_led_${v + 1}`, vuGeo, vuMat, false);
    vu.position.set(vx, faceY - 0.007, L.baseD * 0.55);
    lidOffset.add(vu);
  }
  vuGeo.dispose();

  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 3; c++) {
      const jx = m2x + (c - 1) * (modW * 0.26);
      const jz = L.baseD * (0.20 + r * 0.11);
      const jm = makeMesh(`synth_vcf_jack_${r * 3 + c + 1}`, jackGeo, matMetal);
      jm.rotation.x = Math.PI;
      jm.position.set(jx, faceY - 0.003, jz);
      lidOffset.add(jm);
      jackCoords.push([jx, faceY - 0.014, jz]);
    }
  }

  // Module 3 (-X): LFO / Mixer Knobs + Toggle Switches + 4 Jacks
  const m3x = modXs[2];
  for (let k = 0; k < 3; k++) {
    const kz = L.baseD * (0.74 - k * 0.16);
    const sk = makeMesh(`synth_lfo_knob_${k + 1}`, smallKnobGeo, matKnob);
    sk.rotation.x = Math.PI;
    sk.position.set(m3x + modW * 0.22, faceY - 0.003, kz);
    lidOffset.add(sk);
  }

  const toggleGeo = makeLatheProfile([
    [0, 0], [0.0042, 0], [0.0032, 0.016], [0.0055, 0.020], [0, 0.020]
  ], segSmall);
  for (let sw = 0; sw < 3; sw++) {
    const swz = L.baseD * (0.74 - sw * 0.16);
    const tog = makeMesh(`synth_lfo_toggle_${sw + 1}`, toggleGeo, matMetal);
    tog.rotation.set(Math.PI + (sw === 1 ? -0.32 : 0.32), 0, 0);
    tog.position.set(m3x - modW * 0.20, faceY - 0.003, swz);
    lidOffset.add(tog);
  }
  toggleGeo.dispose();

  for (let j = 0; j < 4; j++) {
    const jx = m3x + (j - 1.5) * (modW * 0.21);
    const jz = L.baseD * 0.22;
    const jm = makeMesh(`synth_lfo_jack_${j + 1}`, jackGeo, matMetal);
    jm.rotation.x = Math.PI;
    jm.position.set(jx, faceY - 0.003, jz);
    lidOffset.add(jm);
    jackCoords.push([jx, faceY - 0.014, jz]);
  }

  knobGeo.dispose();
  heroKnobGeo.dispose();
  smallKnobGeo.dispose();
  knobCapGeo.dispose();
  jackGeo.dispose();

  // ---- 5. CONDITIONAL 3D BRAIDED PATCH CABLES ----
  if (L.hasPatchCables && jackCoords.length >= 14) {
    const plugGeo = makeLatheProfile([
      [0, 0], [0.0068, 0], [0.0068, 0.016], [0.0052, 0.020], [0, 0.020]
    ], segSmall);

    const cablePairs = [
      [0, 5, matCableA, 0.026, -0.022],
      [2, 8, matCableB, 0.032, -0.030],
      [4, 11, matCableA, 0.030, -0.026],
      [7, 13, matCableB, 0.028, -0.020]
    ];

    for (const [cIdx, pair] of cablePairs.entries()) {
      const [idxA, idxB, cMat, archY, droopZ] = pair;
      const pA = jackCoords[idxA];
      const pB = jackCoords[idxB];

      const plugA = makeMesh(`synth_patch_plug_${cIdx + 1}_a`, plugGeo, matKnob);
      plugA.rotation.x = Math.PI;
      plugA.position.set(pA[0], pA[1] + 0.004, pA[2]);
      lidOffset.add(plugA);

      const plugB = makeMesh(`synth_patch_plug_${cIdx + 1}_b`, plugGeo, matKnob);
      plugB.rotation.x = Math.PI;
      plugB.position.set(pB[0], pB[1] + 0.004, pB[2]);
      lidOffset.add(plugB);

      const midX = (pA[0] + pB[0]) * 0.5;
      const midZ = (pA[2] + pB[2]) * 0.5 + droopZ;
      const peakY = Math.max(0.007, pA[1] - archY);
      const cPts = [
        [pA[0], pA[1] - 0.012, pA[2]],
        [pA[0] * 0.72 + pB[0] * 0.28, peakY, pA[2] * 0.65 + midZ * 0.35],
        [midX, peakY - 0.002, midZ],
        [pA[0] * 0.28 + pB[0] * 0.72, peakY, pB[2] * 0.65 + midZ * 0.35],
        [pB[0], pB[1] - 0.012, pB[2]]
      ];
      const cGeo = makeTaperedTube(cPts, L.rCable, lodSeg(16, 10), lodSeg(8, 6), { profile: 'round' });
      const cMesh = markNamedPart(makeMesh(`synth_patch_cable_${cIdx + 1}`, cGeo, cMat));
      lidOffset.add(cMesh);
      cGeo.dispose();
    }
    plugGeo.dispose();
  }

  // ---- 6. SOCKETS & ANALYTICAL COLLIDERS ----
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.008, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.deckY + 0.025, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.5 - 0.016, L.footH + L.baseH * 0.52, -0.02], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(baseMesh, {
    name: 'col_synth_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidShell, {
    name: 'col_synth_lid',
    type: 'box',
    parentNode: lidOffset,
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