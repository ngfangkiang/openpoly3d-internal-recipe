// Asset: music_stage_mixing_console | Pack: music_stage | OpenPoly3D V1.0 Recipe
// FOH Live Mixing Console with Z-stand, motorized faders, 512px touchscreen, sliding patch drawer, and hinged meter bridge.
export const meta = {
  id: 'music_stage_mixing_console',
  name: 'Music Stage Mixing Console',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_desk', 'openable_drawer', 'hinged_meter_bridge', 'stage_audio_control'],
  sceneTags: ['music_stage', 'mixing_console', 'soundboard', 'audio', 'concert', 'foh', 'workstation'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Primary fader deck surface for scripts, tablets, or small stage props',
    interior_socket: 'Inside sliding patch-cable drawer for adapters, mics, or pickup items',
    top_stack: 'Top center of the hinged meter bridge or rear hood for stacking small monitors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'touring_obsidian',
      options: ['touring_obsidian', 'studio_walnut', 'neon_festival']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.36,
      min: 1.04,
      max: 1.68,
      step: 0.08
    },
    hasMeterBridge: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Touring FOH Console',
      values: { colorway: 'touring_obsidian', accentColor: '', widthSpan: 1.36, hasMeterBridge: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Club Mixer',
      values: { colorway: 'studio_walnut', accentColor: '', widthSpan: 1.04, hasMeterBridge: false, openAmount: 0.0, nightMode: false, scale: 0.88 }
    },
    grand_max: {
      label: 'Festival Arena Desk',
      values: { colorway: 'neon_festival', accentColor: '', widthSpan: 1.68, hasMeterBridge: true, openAmount: 0.7, nightMode: false, scale: 1.12 }
    },
    night_or_state: {
      label: 'Live Show Night Mode',
      values: { colorway: 'touring_obsidian', accentColor: '#00E5FF', widthSpan: 1.44, hasMeterBridge: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low-Profile Studio Desk',
      values: { colorway: 'studio_walnut', accentColor: '#FF9E2C', widthSpan: 1.52, hasMeterBridge: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stage_line_array_speaker',
    'concert_truss_spotlight_rig',
    'stage_monitor_wedge',
    'roadie_flight_case_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['touring_obsidian', 'studio_walnut', 'neon_festival'], 'touring_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 1.04, 1.68, 1.36);
  const hasMeterBridge = options.hasMeterBridge !== undefined ? Boolean(options.hasMeterBridge) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, widthSpan, hasMeterBridge, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    touring_obsidian: { chassis: '#313742', cheek: '#232830', leather: '#2A2F38', metal: '#B8C4D0', master: '#C93B4B', accent: '#00E5FF', lamp: '#FF9E2C' },
    studio_walnut:    { chassis: '#3B424E', cheek: '#7D4F2A', leather: '#4C3322', metal: '#D4A24C', master: '#D9534F', accent: '#FF9E2C', lamp: '#FFE08A' },
    neon_festival:    { chassis: '#292F3B', cheek: '#3C4658', leather: '#242933', metal: '#C6D2DE', master: '#FF3B6B', accent: '#00E5FF', lamp: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.touring_obsidian;
  const accentHex = resolveHex(accentColor, pal.accent);

  const consoleW = widthSpan * S;
  const consoleD = 0.78 * S;
  const deckH = 0.14 * S;
  const standTopY = 0.66 * S;
  const deckTopY = standTopY + deckH;
  const cheekW = 0.056 * S;
  const innerW = consoleW - cheekW * 2;
  const channelCount = Math.max(6, Math.min(10, Math.round((widthSpan - 0.36) / 0.12)));
  const drawerW = Math.min(0.54 * S, innerW * 0.46);
  const drawerH = 0.105 * S;
  const drawerD = 0.48 * S;
  const drawerStroke = 0.28 * S;
  const bridgeW = innerW - 0.04 * S;
  const bridgeH = 0.19 * S;
  const bridgeD = 0.11 * S;
  const hingeY = deckTopY + 0.012 * S;
  const hingeZ = -consoleD * 0.5 + 0.055 * S;

  const L = strictLayout({
    S, consoleW, consoleD, deckH, standTopY, deckTopY, cheekW, innerW,
    channelCount, drawerW, drawerH, drawerD, drawerStroke,
    bridgeW, bridgeH, bridgeD, hingeY, hingeZ, hasMeterBridge
  });

  const matChassis = makeMat('mat_console_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.38, metalness: 0.42, hdrMetalness: 0.72, microKind: 'panel_lines'
  });
  const matCheek = makeMat('mat_console_cheek', colorway === 'studio_walnut' ? 'wood_natural' : 'secondary_trim', {
    color: pal.cheek, roughness: 0.74, metalness: 0.04
  });
  const matLeather = makeMat('mat_console_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.80, metalness: 0.02, microKind: 'leather'
  });
  const matRubber = makeMat('mat_console_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_console_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkSteel = makeMat('mat_console_dark_steel', 'metal_hardware', {
    color: '#2C323C', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matMasterCap = makeMat('mat_console_master', 'cloth_accent', {
    color: pal.master, roughness: 0.36, metalness: 0.06
  });
  const matLed = makeMat('mat_console_led', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.32,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLampBulb = makeMat('mat_console_lamp_bulb', 'emissive_core', {
    color: pal.lamp, roughness: 0.12, metalness: 0.06,
    emissive: pal.lamp, emissiveIntensity: nightMode ? 1.70 : 0.24,
    dayEmissive: pal.lamp, dayEmissiveIntensity: 0.24,
    nightEmissive: pal.lamp, nightEmissiveIntensity: 1.70
  });

  const matScreenDecal = makeCanvasDecal('mat_console_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E324A';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#152233';
    ctx2d.fillRect(18, 18, w - 36, 36);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('FOH LIVE MIX · SCENE 04', 28, 43, w - 180);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillText('124 BPM', w - 125, 43, 100);
    ctx2d.strokeStyle = '#1D334A';
    ctx2d.lineWidth = 1.5;
    for (let gx = 28; gx < w - 28; gx += 44) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 66); ctx2d.lineTo(gx, 168); ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(28, 148);
    ctx2d.bezierCurveTo(120, 78, 220, 152, 330, 88);
    ctx2d.bezierCurveTo(395, 68, 440, 134, w - 28, 126);
    ctx2d.stroke();
    const bars = [0.68, 0.82, 0.54, 0.90, 0.74, 0.62, 0.86, 0.78, 0.48, 0.70, 0.84, 0.92];
    const bw = (w - 64) / bars.length;
    for (let i = 0; i < bars.length; i++) {
      const bh = bars[i] * 54;
      const bx = 32 + i * bw;
      ctx2d.fillStyle = bars[i] > 0.84 ? '#FF3B6B' : (bars[i] > 0.65 ? '#FF9E2C' : '#3FB950');
      ctx2d.fillRect(bx + 4, 236 - bh, bw - 8, bh);
    }
  }, {
    width: 512, height: 256, roughness: 0.14, metalness: 0.08, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.22,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });

  const matMeterDecal = makeCanvasDecal('mat_console_meters', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1018';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A384A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    const cols = 16;
    const cw = (w - 40) / cols;
    const levels = [0.55, 0.72, 0.64, 0.88, 0.46, 0.80, 0.92, 0.60, 0.74, 0.66, 0.84, 0.52, 0.78, 0.90, 0.86, 0.82];
    for (let c = 0; c < cols; c++) {
      const segs = 10;
      const active = Math.round(levels[c] * segs);
      for (let s = 0; s < segs; s++) {
        const sy = h - 22 - s * 9.2;
        ctx2d.fillStyle = s >= active ? '#1A2432' : (s >= 8 ? '#FF3B6B' : (s >= 6 ? '#FF9E2C' : '#3FB950'));
        ctx2d.fillRect(22 + c * cw, sy, cw - 6, 6.5);
      }
    }
  }, {
    width: 512, height: 128, roughness: 0.16, metalness: 0.06, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.05 : 0.25,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.25,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.05
  });

  const matRearIoDecal = makeCanvasDecal('mat_console_rear_io', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8FA0B2';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6EDF5';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('AES50 · STAGEBOX XLR IN 1-16 · MAIN OUT L/R', 20, 38, w - 40);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('48V PHANTOM · 100-240V AC POWERCON', 20, 68, w - 40);
  }, { width: 512, height: 96, roughness: 0.45, metalness: 0.15 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.touring_obsidian;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_console_chassis) matByName.mat_console_chassis.color.set(p.chassis);
    if (matByName.mat_console_cheek) matByName.mat_console_cheek.color.set(p.cheek);
    if (matByName.mat_console_leather) matByName.mat_console_leather.color.set(p.leather);
    if (matByName.mat_console_metal) matByName.mat_console_metal.color.set(p.metal);
    if (matByName.mat_console_master) matByName.mat_console_master.color.set(p.master);
    if (matByName.mat_console_led) {
      matByName.mat_console_led.color.set(aHex);
      setDayEmissive(matByName.mat_console_led, aHex, 0.32);
      setNightEmissive(matByName.mat_console_led, aHex, 1.55);
    }
    if (matByName.mat_console_lamp_bulb) {
      matByName.mat_console_lamp_bulb.color.set(p.lamp);
      setDayEmissive(matByName.mat_console_lamp_bulb, p.lamp, 0.24);
      setNightEmissive(matByName.mat_console_lamp_bulb, p.lamp, 1.70);
    }
    if (matByName.mat_console_screen) {
      setDayEmissive(matByName.mat_console_screen, '#FFFFFF', 0.22);
      setNightEmissive(matByName.mat_console_screen, '#FFFFFF', 0.95);
    }
    if (matByName.mat_console_meters) {
      setDayEmissive(matByName.mat_console_meters, '#FFFFFF', 0.25);
      setNightEmissive(matByName.mat_console_meters, '#FFFFFF', 1.05);
    }
  });

  // 1. Heavy-duty Stage Z-Stand & Footing
  const standGroup = markNamedPart(new THREE.Group());
  standGroup.name = 'console_z_stand';
  animGroup.add(standGroup);

  const legX = L.consoleW * 0.42;
  const footH = 0.028 * S;
  const footSkidH = 0.044 * S;
  const footPadGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.032 * S, footH], [0, footH]], 10);
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, footSkidH, L.consoleD * 0.88, 0.012 * S, 2, roleProfile.smoothness));
  const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.042 * S, L.consoleD * 0.82, 0.010 * S, 2, 2.5));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const xPos = sgn * legX;
    const skid = markNamedPart(makeMesh(`stand_skid_${tag}`, skidGeo, matDarkSteel));
    skid.position.set(xPos, footH + footSkidH * 0.5 - 0.004 * S, 0);
    standGroup.add(skid);

    const topRail = makeMesh(`stand_top_rail_${tag}`, topRailGeo, matDarkSteel);
    topRail.position.set(xPos, L.standTopY - 0.012 * S, 0);
    standGroup.add(topRail);

    for (const sz of [-1, 1]) {
      const pad = makeMesh(`stand_foot_${tag}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matRubber);
      pad.position.set(xPos, 0, sz * (L.consoleD * 0.36));
      standGroup.add(pad);
    }

    makeStrutBetween(`stand_z_diag_${tag}`,
      [xPos, footH + footSkidH * 0.6, L.consoleD * 0.30],
      [xPos, L.standTopY - 0.015 * S, -L.consoleD * 0.28],
      0.028 * S, matDarkSteel, { parent: standGroup, embed: 0.02 * S });
    makeStrutBetween(`stand_post_rear_${tag}`,
      [xPos, footH + footSkidH * 0.6, -L.consoleD * 0.30],
      [xPos, L.standTopY - 0.015 * S, -L.consoleD * 0.28],
      0.020 * S, matMetal, { parent: standGroup, embed: 0.02 * S });
  }
  footPadGeo.dispose(); skidGeo.dispose(); topRailGeo.dispose();

  makeStrutBetween('stand_crossbar_low', [-legX, 0.22 * S, -L.consoleD * 0.26], [legX, 0.22 * S, -L.consoleD * 0.26], 0.022 * S, matDarkSteel, { parent: standGroup, embed: 0.02 * S });
  makeStrutBetween('stand_crossbar_mid', [-legX, 0.44 * S, -L.consoleD * 0.27], [legX, 0.44 * S, -L.consoleD * 0.27], 0.018 * S, matMetal, { parent: standGroup, embed: 0.02 * S });

  // 2. Main Console Chassis, Side Cheek Bolsters & Leather Wrist Rest
  const chassisGeo = makeRecessedPanel(L.innerW, L.deckH, L.consoleD - 0.05 * S, 0.042 * S, 0.028 * S, 0.012 * S, { upAxis: '+y' });
  const chassisMesh = markNamedPart(makeMesh('console_chassis', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.standTopY + L.deckH * 0.5, -0.02 * S);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekW, L.deckH + 0.032 * S, L.consoleD + 0.01 * S, 0.018 * S, 2, roleProfile.smoothness));
  const boltGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cx = sgn * (L.innerW * 0.5 + L.cheekW * 0.5 - 0.006 * S);
    const cheek = markNamedPart(makeMesh(`console_cheek_${tag}`, cheekGeo, matCheek));
    cheek.position.set(cx, L.standTopY + L.deckH * 0.5 + 0.008 * S, 0);
    animGroup.add(cheek);

    for (const sz of [-0.30, 0.0, 0.30]) {
      const bolt = makeMesh(`console_cheek_bolt_${tag}_${sz > 0 ? 'f' : (sz < 0 ? 'b' : 'm')}`, boltGeo, matMetal);
      bolt.position.set(cx + sgn * (L.cheekW * 0.5 + 0.002 * S), L.standTopY + L.deckH * 0.55, sz * L.consoleD);
      animGroup.add(bolt);
    }
  }
  cheekGeo.dispose(); boltGeo.dispose();

  const wristGeo = makeRoundedBox(L.innerW + 0.012 * S, 0.046 * S, 0.072 * S, 0.018 * S, 2, 2.2);
  const wristMesh = markNamedPart(makeMesh('console_wrist_rest', wristGeo, matLeather));
  wristMesh.position.set(0, L.deckTopY - 0.014 * S, L.consoleD * 0.5 - 0.032 * S);
  animGroup.add(wristMesh);
  wristGeo.dispose();

  // 3. Control Surface: Faders, Master Section, Rotary EQ Knobs & Recessed Touchscreen
  const recessFloorY = L.deckTopY - 0.026 * S;
  const faderAreaW = L.innerW * 0.66;
  const faderStartX = -L.innerW * 0.44;
  const faderStepX = faderAreaW / Math.max(1, L.channelCount - 1);
  const faderZCenter = 0.14 * S;

  const slotGeo = makeRoundedBox(0.012 * S, 0.006 * S, 0.16 * S, 0.002 * S, 1, 2.6);
  const faderCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.022 * S, 0.036 * S, 0.005 * S, 1, 2.6));
  const ledPadGeo = makeRoundedBox(0.022 * S, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.5);
  const knobGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.015 * S, 0.018 * S], [0.013 * S, 0.026 * S], [0, 0.026 * S]
  ], 10);

  for (let i = 0; i < L.channelCount; i++) {
    const fx = faderStartX + i * faderStepX;
    const slot = makeMesh(`fader_slot_${i + 1}`, slotGeo, matRubber);
    slot.position.set(fx, recessFloorY + 0.003 * S, faderZCenter);
    animGroup.add(slot);

    const waveOffset = Math.sin(i * 0.95 + 0.4) * 0.052 * S;
    const cap = makeMesh(`fader_cap_${i + 1}`, faderCapGeo, i % 4 === 0 ? matMetal : matRubber);
    cap.position.set(fx, recessFloorY + 0.014 * S, faderZCenter + waveOffset);
    animGroup.add(cap);

    const muteLed = makeMesh(`channel_led_${i + 1}`, ledPadGeo, matLed, false);
    muteLed.position.set(fx, recessFloorY + 0.005 * S, faderZCenter - 0.105 * S);
    animGroup.add(muteLed);

    for (let row = 0; row < 3; row++) {
      const kz = -0.02 * S - row * 0.072 * S;
      const knob = makeMesh(`eq_knob_${i + 1}_${row + 1}`, knobGeo, row === 0 ? matMetal : matDarkSteel);
      knob.position.set(fx, recessFloorY + 0.002 * S, kz);
      animGroup.add(knob);
    }
  }

  // Master L/R Faders & Transport Bank on right side
  const masterBaseX = L.innerW * 0.30;
  for (let m = 0; m < 2; m++) {
    const mx = masterBaseX + m * 0.064 * S;
    const mSlot = makeMesh(`master_slot_${m + 1}`, slotGeo, matRubber);
    mSlot.position.set(mx, recessFloorY + 0.003 * S, faderZCenter);
    const mCap = markNamedPart(makeMesh(`master_fader_${m + 1}`, faderCapGeo, matMasterCap));
    mCap.position.set(mx, recessFloorY + 0.015 * S, faderZCenter - 0.032 * S + m * 0.018 * S);
    animGroup.add(mSlot, mCap);
  }
  slotGeo.dispose(); faderCapGeo.dispose(); ledPadGeo.dispose(); knobGeo.dispose();

  // Angled Central/Right Touchscreen Display Pod
  const screenW = Math.min(0.38 * S, L.innerW * 0.34);
  const screenH = 0.20 * S;
  const screenPod = markNamedPart(makeMesh('console_touchscreen_pod',
    makeRecessedPanel(screenW, screenH, 0.034 * S, 0.018 * S, 0.014 * S, 0.008 * S, { upAxis: '+z' }), matDarkSteel));
  screenPod.position.set(L.innerW * 0.28, L.deckTopY + 0.042 * S, -0.14 * S);
  screenPod.rotation.x = -0.78;
  animGroup.add(screenPod);
  mountSurfaceDecal('console_touchscreen_ui', screenPod, matScreenDecal, [screenW - 0.044 * S, screenH - 0.044 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.011 * S,
    surfaceOffset: 0.003 * S,
    parent: screenPod
  });

  // Hero Asymmetry: Left Talkback Gooseneck Mic & Right Headphone Hook
  const micPts = [
    [-L.innerW * 0.44, L.deckTopY - 0.012 * S, -L.consoleD * 0.30],
    [-L.innerW * 0.46, L.deckTopY + 0.14 * S, -L.consoleD * 0.28],
    [-L.innerW * 0.42, L.deckTopY + 0.24 * S, -L.consoleD * 0.16],
    [-L.innerW * 0.38, L.deckTopY + 0.25 * S, -L.consoleD * 0.08]
  ];
  const micStemGeo = makeTaperedTube(micPts, [0.009 * S, 0.007 * S, 0.006 * S, 0.006 * S], 12, 8);
  const micStem = markNamedPart(makeMesh('console_talkback_mic', micStemGeo, matDarkSteel));
  const micCapGeo = makeLatheProfile([[0, 0], [0.016 * S, 0.008 * S], [0.020 * S, 0.028 * S], [0.014 * S, 0.048 * S], [0, 0.054 * S]], 10);
  const micCap = makeMesh('console_talkback_capsule', micCapGeo, matRubber);
  micCap.position.set(-L.innerW * 0.38, L.deckTopY + 0.25 * S, -L.consoleD * 0.08);
  micCap.rotation.x = Math.PI * 0.42;
  animGroup.add(micStem, micCap);
  micStemGeo.dispose(); micCapGeo.dispose();

  const hookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.018 * S, 0.042 * S, 0.005 * S, 1, 2.6));
  const hpHook = makeMesh('console_headphone_hook', hookGeo, matMetal);
  hpHook.position.set(L.consoleW * 0.5 + 0.016 * S, L.standTopY + 0.032 * S, L.consoleD * 0.22);
  animGroup.add(hpHook);
  hookGeo.dispose();

  // 4. Rear Service & XLR Stagebox Patchbay (-Z Back 3/4 Polish)
  const rearBayW = L.innerW * 0.84;
  const rearBayH = L.deckH * 0.72;
  const rearBay = markNamedPart(makeMesh('console_rear_patchbay',
    makeRecessedPanel(rearBayW, rearBayH, 0.032 * S, 0.018 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' }), matDarkSteel));
  rearBay.position.set(0, L.standTopY + L.deckH * 0.5, -L.consoleD * 0.5 + 0.006 * S);
  animGroup.add(rearBay);

  const xlrGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.014 * S], [0.010 * S, 0.016 * S], [0, 0.016 * S]], 10);
  const xlrCols = Math.min(8, L.channelCount);
  for (let x = 0; x < xlrCols; x++) {
    const ux = -rearBayW * 0.38 + (x / Math.max(1, xlrCols - 1)) * (rearBayW * 0.56);
    const xlr = makeMesh(`rear_xlr_${x + 1}`, xlrGeo, matMetal);
    xlr.rotation.x = -Math.PI * 0.5;
    xlr.position.set(ux, L.standTopY + L.deckH * 0.44, -L.consoleD * 0.5 - 0.004 * S);
    animGroup.add(xlr);
  }
  xlrGeo.dispose();

  const louverGeo = makeRoundedBox(rearBayW * 0.20, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.5);
  for (let lv = 0; lv < 3; lv++) {
    const slat = makeMesh(`rear_vent_louver_${lv + 1}`, louverGeo, matMetal);
    slat.position.set(rearBayW * 0.32, L.standTopY + L.deckH * (0.34 + lv * 0.14), -L.consoleD * 0.5 - 0.006 * S);
    animGroup.add(slat);
  }
  louverGeo.dispose();

  mountSurfaceDecal('console_rear_io_label', rearBay, matRearIoDecal, [rearBayW * 0.56, 0.026 * S], {
    face: '-z',
    offsetUV: [-rearBayW * 0.08, rearBayH * 0.24],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Under-Console Sliding Patch & Cable Drawer (prismatic_slide)
  const drawerX = -L.innerW * 0.16;
  const drawerY = L.standTopY - L.drawerH * 0.5 + 0.004 * S;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_patch_pivot', animGroup, [drawerX, drawerY, L.consoleD * 0.36], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('console_patch_drawer', drawerBoxGeo, matDarkSteel));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFront = makeMesh('console_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.012 * S, 0.022 * S, 0.007 * S, 2, 2.5)), matChassis);
  drawerFront.position.set(0, 0, 0.008 * S);
  const drawerHandle = makeMesh('console_drawer_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.6)), matMetal);
  drawerHandle.position.set(0, 0, 0.024 * S);
  const cableCoil = makeMesh('drawer_xlr_coil', new THREE.TorusGeometry(0.062 * S, 0.012 * S, 8, 16), matRubber);
  cableCoil.rotation.x = Math.PI * 0.5;
  cableCoil.position.set(-0.08 * S, -L.drawerH * 0.22, -L.drawerD * 0.45);
  drawerOff.add(drawerBox, drawerFront, drawerHandle, cableCoil);
  drawerBoxGeo.dispose();

  // 6. Hinged Rear Meter Bridge / Dust Hood (lid_pivot at upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.65, 0, 0] });

  if (L.hasMeterBridge) {
    const bridgeGeo = makeRecessedPanel(L.bridgeW, L.bridgeH, L.bridgeD, 0.024 * S, 0.018 * S, 0.012 * S, { upAxis: '+z' });
    const bridgeMesh = markNamedPart(makeMesh('console_meter_bridge', bridgeGeo, matChassis));
    bridgeMesh.position.set(0, L.bridgeH * 0.5, L.bridgeD * 0.36);
    bridgeMesh.rotation.x = -0.18;
    lidOffset.add(bridgeMesh);
    bridgeGeo.dispose();

    mountSurfaceDecal('console_vu_meters', bridgeMesh, matMeterDecal, [L.bridgeW - 0.06 * S, L.bridgeH - 0.055 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.015 * S,
      surfaceOffset: 0.003 * S,
      parent: bridgeMesh
    });

    const brkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.bridgeH + 0.018 * S, L.bridgeD + 0.014 * S, 0.008 * S, 1, 2.6));
    for (const sgn of [-1, 1]) {
      const brk = makeMesh(`meter_bridge_bracket_${sgn > 0 ? 'l' : 'r'}`, brkGeo, matCheek);
      brk.position.set(sgn * (L.bridgeW * 0.5 + 0.010 * S), L.bridgeH * 0.5, L.bridgeD * 0.36);
      brk.rotation.x = -0.18;
      lidOffset.add(brk);

      const lx = sgn * (L.bridgeW * 0.34);
      const lampPts = [
        [lx, L.bridgeH - 0.006 * S, L.bridgeD * 0.30],
        [lx, L.bridgeH + 0.12 * S, L.bridgeD * 0.34],
        [lx, L.bridgeH + 0.16 * S, L.bridgeD * 0.96],
        [lx, L.bridgeH + 0.12 * S, L.bridgeD * 1.45]
      ];
      const neckGeo = makeTaperedTube(lampPts, [0.010 * S, 0.008 * S, 0.007 * S, 0.007 * S], 12, 8);
      const neck = makeMesh(`stage_lamp_neck_${sgn > 0 ? 'l' : 'r'}`, neckGeo, matDarkSteel);
      const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.026 * S, 0.044 * S, 0.008 * S, 1, 2.5));
      const hood = makeMesh(`stage_lamp_hood_${sgn > 0 ? 'l' : 'r'}`, hoodGeo, matMetal);
      hood.position.set(lx, L.bridgeH + 0.115 * S, L.bridgeD * 1.56);
      hood.rotation.x = 0.42;
      const bulb = makeMesh(`stage_lamp_bulb_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.048 * S, 0.010 * S, 0.022 * S, 0.004 * S, 1, 2.5), matLampBulb, false);
      bulb.position.set(lx, L.bridgeH + 0.102 * S, L.bridgeD * 1.58);
      bulb.rotation.x = 0.42;
      lidOffset.add(neck, hood, bulb);
      neckGeo.dispose(); hoodGeo.dispose();
    }
    brkGeo.dispose();
  } else {
    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, 0.044 * S, 0.10 * S, 0.012 * S, 2, 2.5));
    const rearHood = markNamedPart(makeMesh('console_rear_hood', hoodGeo, matChassis));
    rearHood.position.set(0, 0.022 * S, 0.042 * S);
    const ledBar = makeMesh('console_hood_led_strip', makeRoundedBox(L.bridgeW * 0.72, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.5), matLed, false);
    ledBar.position.set(0, 0.024 * S, 0.094 * S);
    lidOffset.add(rearHood, ledBar);
    hoodGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.deckTopY, 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.012 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.hasMeterBridge ? L.bridgeH : 0.046 * S, L.hasMeterBridge ? L.bridgeD * 0.36 : 0.042 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([chassisMesh], { name: 'col_console_deck', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider([standGroup], { name: 'col_console_stand', type: 'box', parentNode: animGroup, layer: 'prop' });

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