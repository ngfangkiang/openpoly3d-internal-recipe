// Asset: military_field_radio | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Tactical manpack field transceiver with hinged armored top bay, backlit frequency readout, analog VU meter, and optional H-250/U handset + telescopic whip antenna.

export const meta = {
  id: 'military_field_radio',
  name: 'Military Field Radio',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'tactical_comms', 'customizable_colorway'],
  sceneTags: ['military', 'radio', 'tactical', 'comms', 'retro_tech', 'field_gear', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top battery and crypto bay for spare cells or cipher modules',
    top_stack: 'Top center of closed armored lid for stacking field maps, compasses, or beacons',
    slot_1: 'Front accessory mounting rail for status beacons or tactical markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'desert_tan', 'arctic_ops']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    radioWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.42,
      max: 0.68,
      step: 0.02
    },
    hasHandsetAndAntenna: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Olive Drab PRC Field Radio',
      values: { colorway: 'olive_drab', accentColor: '', radioWidth: 0.52, hasHandsetAndAntenna: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Base Transceiver',
      values: { colorway: 'desert_tan', accentColor: '', radioWidth: 0.42, hasHandsetAndAntenna: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Command Comms Rig',
      values: { colorway: 'olive_drab', accentColor: '', radioWidth: 0.66, hasHandsetAndAntenna: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arctic Night Ops Relay',
      values: { colorway: 'arctic_ops', accentColor: '#00E5FF', radioWidth: 0.54, hasHandsetAndAntenna: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Desert Relay Core Unit',
      values: { colorway: 'desert_tan', accentColor: '#FF9E2C', radioWidth: 0.60, hasHandsetAndAntenna: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tactical_ammo_crate',
    'field_generator_unit',
    'military_map_table',
    'portable_radar_dish'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'arctic_ops'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const radioWidth = clamp(options.radioWidth, 0.42, 0.68, 0.52);
  const hasHandsetAndAntenna = options.hasHandsetAndAntenna !== undefined ? Boolean(options.hasHandsetAndAntenna) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, radioWidth, hasHandsetAndAntenna, openAmount, nightMode, scale: scaleVal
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
    olive_drab: {
      chassis: '#4C5A3D',
      trim: '#353C33',
      metal: '#6A737D',
      brass: '#C99A49',
      rubber: '#2B2F34',
      strap: '#6E6348',
      led: '#52FF7A',
      screenBg: '#12261A',
      screenFg: '#5CFF8A'
    },
    desert_tan: {
      chassis: '#A8926C',
      trim: '#5C503E',
      metal: '#7D8287',
      brass: '#D4A24C',
      rubber: '#34322E',
      strap: '#806F53',
      led: '#FF9E2C',
      screenBg: '#261C10',
      screenFg: '#FFB347'
    },
    arctic_ops: {
      chassis: '#BFC9D1',
      trim: '#46525E',
      metal: '#8A98A6',
      brass: '#B8C4D0',
      rubber: '#2C333B',
      strap: '#6B7785',
      led: '#00E5FF',
      screenBg: '#0E202B',
      screenFg: '#4CE8FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = radioWidth * S;
  const bodyD = 0.28 * S;
  const footH = 0.028 * S;
  const lowerH = 0.30 * S;
  const upperH = 0.095 * S;
  const lidW = bodyW - 0.012 * S;
  const lidD = bodyD - 0.012 * S;
  const lidH = 0.044 * S;
  const lidArchH = 0.026 * S;
  const lidHingeY = footH + lowerH + upperH - 0.008 * S;
  const lidHingeZ = -lidD * 0.5;
  const rFoot = 0.026 * S;
  const rKnob = 0.028 * S;
  const rMeter = 0.036 * S;
  const rAntenna = 0.016 * S;
  const rCord = 0.0085 * S;
  const rRivet = 0.0075 * S;
  const spkW = bodyW * 0.38;
  const spkH = lowerH * 0.54;
  const scrW = bodyW * 0.36;
  const scrH = lowerH * 0.28;

  const L = strictLayout({
    S, bodyW, bodyD, footH, lowerH, upperH,
    lidW, lidD, lidH, lidArchH, lidHingeY, lidHingeZ,
    rFoot, rKnob, rMeter, rAntenna, rCord, rRivet,
    spkW, spkH, scrW, scrH
  });

  const matChassis = makeMat('mat_radio_chassis', 'primary_surface', {
    color: pal.chassis,
    roughness: 0.52,
    metalness: 0.16,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_radio_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.44,
    metalness: 0.28,
    microKind: 'panel_lines'
  });
  const matMetal = makeMat('mat_radio_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_radio_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_radio_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matStrap = makeMat('mat_radio_strap', 'cloth_accent', {
    color: pal.strap,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_radio_glass', 'glass_clear', {
    color: '#A7DCED',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false
  });
  const matLed = makeMat('mat_radio_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.26,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.26,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_radio_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.screenFg;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.screenFg;
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('148.500', 22, 64, w - 110);
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('MHz', w - 78, 60, 62);
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('CH-04  FM-ENC  TX', 22, 102, w - 44);
    for (let i = 0; i < 10; i++) {
      ctx2d.fillStyle = i < 7 ? pal.screenFg : 'rgba(255,255,255,0.18)';
      ctx2d.fillRect(22 + i * 21, 114, 15, 10);
    }
  }, {
    width: 256,
    height: 128,
    transparent: false,
    roughness: 0.22,
    metalness: 0.05,
    emissive: pal.screenFg,
    emissiveIntensity: nightMode ? 0.95 : 0.18,
    dayEmissive: pal.screenFg,
    dayEmissiveIntensity: 0.18,
    nightEmissive: pal.screenFg,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matMeterDecal = makeCanvasDecal('mat_radio_meter_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#EAE4CE';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2C3136';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#263029';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + 28, w * 0.34, Math.PI * 1.18, Math.PI * 1.65);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + 28, w * 0.34, Math.PI * 1.65, Math.PI * 1.84);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D93B3B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy + 34);
    ctx2d.lineTo(cx + 46, cy - 38);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B2F34';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + 34, 14, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SIG dB', cx, cy + 82, w * 0.65);
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.32,
    metalness: 0.05
  });

  const matStencilDecal = makeCanvasDecal('mat_radio_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8DFB8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8DFB8';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('AN/PRC-77M', w * 0.5, 56, w - 36);
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('VHF TACTICAL COMMS', w * 0.5, 92, w - 36);
  }, {
    width: 256,
    height: 128,
    roughness: 0.58,
    metalness: 0.04
  });

  const matSpecPlateDecal = makeCanvasDecal('mat_radio_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#24292E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#DCE3EA';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('SN: 8842-OP3D', 20, 46, w - 40);
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('PWR: 24V DC  IP67', 20, 78, w - 40);
    ctx2d.fillText('CAUTION: RF OUTPUT', 20, 106, w - 40);
  }, {
    width: 256,
    height: 128,
    transparent: false,
    roughness: 0.36,
    metalness: 0.30
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_radio_chassis) matByName.mat_radio_chassis.color.set(p.chassis);
    if (matByName.mat_radio_trim) matByName.mat_radio_trim.color.set(p.trim);
    if (matByName.mat_radio_metal) matByName.mat_radio_metal.color.set(p.metal);
    if (matByName.mat_radio_brass) matByName.mat_radio_brass.color.set(p.brass);
    if (matByName.mat_radio_rubber) matByName.mat_radio_rubber.color.set(p.rubber);
    if (matByName.mat_radio_strap) matByName.mat_radio_strap.color.set(p.strap);
    if (matByName.mat_radio_led) {
      matByName.mat_radio_led.color.set(lHex);
      setDayEmissive(matByName.mat_radio_led, lHex, 0.26);
      setNightEmissive(matByName.mat_radio_led, lHex, 1.45);
    }
    if (matByName.mat_radio_screen_decal) {
      setDayEmissive(matByName.mat_radio_screen_decal, p.screenFg, 0.18);
      setNightEmissive(matByName.mat_radio_screen_decal, lHex, 0.95);
    }
  });

  // 1. Primary Massing: Shock-Absorbing Feet + Armored Lower Chassis + Recessed Upper Battery/Crypto Bay
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 0.96, L.footH * 0.45],
    [L.rFoot * 0.82, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`radio_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.045 * S), 0, sz * (L.bodyD * 0.5 - 0.042 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const lowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.lowerH, L.bodyD, 0.018 * S, 2, 2.5));
  const lowerMesh = markNamedPart(makeMesh('radio_chassis_lower', lowerGeo, matChassis));
  lowerMesh.position.set(0, L.footH + L.lowerH * 0.5, 0);
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  const upperBayGeo = makeRecessedPanel(L.lidW, L.upperH, L.lidD, 0.036 * S, L.upperH * 0.72, 0.009 * S, { upAxis: '+y' });
  const upperBayMesh = markNamedPart(makeMesh('radio_upper_bay', upperBayGeo, matTrim));
  upperBayMesh.position.set(0, L.footH + L.lowerH + L.upperH * 0.5 - 0.008 * S, 0);
  animGroup.add(upperBayMesh);
  upperBayGeo.dispose();

  // Corner Rubber Bumpers & Fastener Rivets
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.lowerH - 0.024 * S, 0.038 * S, 0.010 * S, 1, 2.4));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`radio_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.bodyW * 0.5 - 0.006 * S), L.footH + L.lowerH * 0.5, sz * (L.bodyD * 0.5 - 0.006 * S));
      animGroup.add(bumper);

      const rivet = makeMesh(`radio_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
      rivet.position.set(sx * (L.bodyW * 0.5 - 0.036 * S), L.footH + L.lowerH - 0.022 * S, sz * (L.bodyD * 0.5 + 0.004 * S));
      animGroup.add(rivet);
    }
  }
  bumperGeo.dispose();
  rivetGeo.dispose();

  // 2. Interior Battery & Crypto Bay Contents (Visible when Lid Opens)
  const cellW = Math.min(0.11 * S, (L.lidW - 0.14 * S) * 0.42);
  const cellGeo = bakeConvexEdgeHighlight(makeRoundedBox(cellW, 0.056 * S, L.lidD * 0.56, 0.008 * S, 1, 2.4));
  const termGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.012 * S, 8);
  for (const [idx, cx] of [[1, -cellW * 0.62], [2, cellW * 0.62]]) {
    const cell = makeMesh(`radio_battery_cell_${idx}`, cellGeo, matChassis);
    cell.position.set(cx, L.lidHingeY - 0.036 * S, 0);
    animGroup.add(cell);

    const term = makeMesh(`radio_battery_term_${idx}`, termGeo, matBrass);
    term.position.set(cx, L.lidHingeY - 0.005 * S, L.lidD * 0.16);
    animGroup.add(term);
  }
  cellGeo.dispose();
  termGeo.dispose();

  const cryptoLed = makeMesh('radio_bay_crypto_led', new THREE.SphereGeometry(0.011 * S, 8, 6), matLed, false);
  cryptoLed.position.set(0, L.lidHingeY - 0.024 * S, -L.lidD * 0.22);
  animGroup.add(cryptoLed);

  // 3. Front Tactical Control Face (+Z): Speaker Grille, Backlit Display, Analog VU Meter, Knobs, Guards & LED
  const frontZ = L.bodyD * 0.5;
  const spkX = -L.bodyW * 0.22;
  const spkY = L.footH + L.lowerH * 0.50;
  const spkFrameGeo = makeRecessedPanel(L.spkW, L.spkH, 0.028 * S, 0.014 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' });
  const spkFrame = markNamedPart(makeMesh('radio_speaker_frame', spkFrameGeo, matTrim));
  spkFrame.position.set(spkX, spkY, frontZ + 0.008 * S);
  animGroup.add(spkFrame);
  spkFrameGeo.dispose();

  const slatGeo = makeRoundedBox(L.spkW - 0.034 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.2);
  for (let i = 0; i < 5; i++) {
    const sy = spkY - L.spkH * 0.30 + i * (L.spkH * 0.15);
    const slat = makeMesh(`radio_speaker_slat_${i + 1}`, slatGeo, matRubber);
    slat.position.set(spkX, sy, frontZ + 0.014 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // Backlit Frequency Screen + Protective Glass
  const scrX = L.bodyW * 0.20;
  const scrY = L.footH + L.lowerH * 0.68;
  const scrBezelGeo = makeRecessedPanel(L.scrW, L.scrH, 0.024 * S, 0.012 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' });
  const scrBezel = markNamedPart(makeMesh('radio_screen_bezel', scrBezelGeo, matTrim));
  scrBezel.position.set(scrX, scrY, frontZ + 0.008 * S);
  animGroup.add(scrBezel);
  scrBezelGeo.dispose();

  const scrPlateGeo = makeRoundedBox(L.scrW - 0.028 * S, L.scrH - 0.026 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  const scrPlate = makeMesh('radio_screen_plate', scrPlateGeo, matRubber);
  scrPlate.position.set(scrX, scrY, frontZ + 0.009 * S);
  animGroup.add(scrPlate);
  scrPlateGeo.dispose();

  mountSurfaceDecal('radio_screen_display', scrPlate, matScreenDecal, [L.scrW - 0.032 * S, L.scrH - 0.030 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const scrGlassGeo = makeRoundedBox(L.scrW - 0.026 * S, L.scrH - 0.024 * S, 0.004 * S, 0.002 * S, 1, 2.2);
  const scrGlass = makeMesh('radio_screen_glass', scrGlassGeo, matGlass, false);
  scrGlass.position.set(scrX, scrY, frontZ + 0.020 * S);
  animGroup.add(scrGlass);
  scrGlassGeo.dispose();

  // Round Analog VU Signal Meter
  const meterX = L.bodyW * 0.11;
  const meterY = L.footH + L.lowerH * 0.29;
  const meterHousingGeo = makeLatheProfile([
    [0, 0],
    [L.rMeter, 0],
    [L.rMeter, 0.020 * S],
    [L.rMeter * 0.86, 0.024 * S],
    [0, 0.024 * S]
  ], 18);
  const meterHousing = markNamedPart(makeMesh('radio_vu_meter', meterHousingGeo, matTrim));
  meterHousing.rotation.x = Math.PI * 0.5;
  meterHousing.position.set(meterX, meterY, frontZ - 0.004 * S);
  animGroup.add(meterHousing);
  meterHousingGeo.dispose();

  mountSurfaceDecal('radio_vu_dial', meterHousing, matMeterDecal, [L.rMeter * 1.56, L.rMeter * 1.56], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Chunky Knurled Rotary Tuning & Volume Dials
  const knobGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 1.12, 0],
    [L.rKnob * 1.12, 0.010 * S],
    [L.rKnob * 0.92, 0.014 * S],
    [L.rKnob * 0.86, 0.036 * S],
    [L.rKnob * 0.72, 0.042 * S],
    [0, 0.042 * S]
  ], 14);
  const knobPtrGeo = makeRoundedBox(0.006 * S, L.rKnob * 0.65, 0.006 * S, 0.002 * S, 1, 2.2);
  for (const [kIdx, kx, ky] of [
    [1, L.bodyW * 0.30, L.footH + L.lowerH * 0.36],
    [2, L.bodyW * 0.30, L.footH + L.lowerH * 0.17]
  ]) {
    const knob = markNamedPart(makeMesh(`radio_tuning_knob_${kIdx}`, knobGeo, matRubber));
    knob.rotation.x = Math.PI * 0.5;
    knob.position.set(kx, ky, frontZ - 0.004 * S);
    animGroup.add(knob);

    const ptr = makeMesh(`radio_knob_indicator_${kIdx}`, knobPtrGeo, matBrass);
    ptr.position.set(kx, ky + L.rKnob * 0.24, frontZ + 0.039 * S);
    animGroup.add(ptr);
  }
  knobGeo.dispose();
  knobPtrGeo.dispose();

  // Status TX/PWR LED + Protective Roll-Cage Bumpers on Front Face
  const txBezel = makeMesh('radio_tx_bezel', new THREE.CylinderGeometry(0.013 * S, 0.015 * S, 0.014 * S, 10), matBrass);
  txBezel.rotation.x = Math.PI * 0.5;
  txBezel.position.set(spkX + L.spkW * 0.36, L.footH + L.lowerH * 0.86, frontZ + 0.004 * S);
  animGroup.add(txBezel);

  const txLed = markNamedPart(makeMesh('radio_tx_led', new THREE.SphereGeometry(0.010 * S, 10, 8), matLed, false));
  txLed.position.set(spkX + L.spkW * 0.36, L.footH + L.lowerH * 0.86, frontZ + 0.012 * S);
  animGroup.add(txLed);

  const guardRailGeo = makeTaperedTube([
    [0, -L.lowerH * 0.36, 0],
    [0, -L.lowerH * 0.36, 0.036 * S],
    [0, L.lowerH * 0.36, 0.036 * S],
    [0, L.lowerH * 0.36, 0]
  ], 0.0085 * S, 14, 8);
  for (const sx of [-1, 1]) {
    const guard = makeMesh(`radio_front_guard_${sx > 0 ? 'l' : 'r'}`, guardRailGeo, matMetal);
    guard.position.set(sx * (L.bodyW * 0.5 - 0.028 * S), L.footH + L.lowerH * 0.5, frontZ - 0.006 * S);
    animGroup.add(guard);
  }
  guardRailGeo.dispose();

  // 4. Back (-Z) 4-View Detail: Heatsink Fins, Pack-Frame Webbing Loops & Spec Plate
  const backZ = -L.bodyD * 0.5;
  const finGeo = makeRoundedBox(L.bodyW * 0.62, 0.012 * S, 0.022 * S, 0.003 * S, 1, 2.2);
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`radio_heatsink_fin_${i + 1}`, finGeo, matTrim);
    fin.position.set(0, L.footH + L.lowerH * (0.24 + i * 0.11), backZ - 0.006 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const specPlateGeo = makeRoundedBox(L.bodyW * 0.42, 0.072 * S, 0.010 * S, 0.003 * S, 1, 2.2);
  const specPlate = makeMesh('radio_back_spec_plate', specPlateGeo, matTrim);
  specPlate.position.set(0, L.footH + L.lowerH * 0.78, backZ - 0.004 * S);
  animGroup.add(specPlate);
  specPlateGeo.dispose();

  mountSurfaceDecal('radio_spec_decal', specPlate, matSpecPlateDecal, [L.bodyW * 0.38, 0.062 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const strapLoopGeo = makeRoundedBox(0.036 * S, L.lowerH * 0.66, 0.016 * S, 0.005 * S, 1, 2.2);
  const dRingGeo = new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 8, 12);
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`radio_pack_strap_${sx > 0 ? 'l' : 'r'}`, strapLoopGeo, matStrap);
    strap.position.set(sx * (L.bodyW * 0.39), L.footH + L.lowerH * 0.50, backZ - 0.006 * S);
    animGroup.add(strap);

    const ring = makeMesh(`radio_pack_dring_${sx > 0 ? 'l' : 'r'}`, dRingGeo, matBrass);
    ring.position.set(sx * (L.bodyW * 0.39), L.footH + L.lowerH * 0.84, backZ - 0.014 * S);
    animGroup.add(ring);
  }
  strapLoopGeo.dispose();
  dRingGeo.dispose();

  // 5. Articulated Hinged Armored Top Lid (lid_pivot at upper-rear rim, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.lidW, L.lidW * 0.96, L.lidH, L.lidD, L.lidD * 0.96, L.lidArchH, {
    hollow: true,
    wallThickness: 0.020 * S
  });
  const lidMesh = markNamedPart(makeMesh('radio_armored_lid', lidGeo, matChassis));
  lidMesh.position.set(0, L.lidH * 0.5, L.lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Twin Reinforcement Ribs + Carry Handle + Front Draw Latch on Lid
  const ribGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(0.036 * S, 0.038 * S, L.lidH + 0.010 * S, L.lidD + 0.012 * S, L.lidD + 0.014 * S, L.lidArchH + 0.008 * S, {
    hollow: true,
    wallThickness: 0.016 * S
  }));
  for (const [rIdx, rx] of [[1, -L.lidW * 0.32], [2, L.lidW * 0.32]]) {
    const rib = makeMesh(`radio_lid_rib_${rIdx}`, ribGeo, matTrim);
    rib.position.set(rx, L.lidH * 0.5, L.lidD * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const handleGeo = makeTaperedTube([
    [-L.lidW * 0.20, 0, 0],
    [-L.lidW * 0.18, 0.056 * S, 0],
    [L.lidW * 0.18, 0.056 * S, 0],
    [L.lidW * 0.20, 0, 0]
  ], 0.011 * S, 16, 8);
  const handleMesh = markNamedPart(makeMesh('radio_carry_handle', handleGeo, matRubber));
  handleMesh.position.set(0, L.lidH + L.lidArchH - 0.008 * S, L.lidD * 0.5);
  lidOffset.add(handleMesh);
  handleGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.024 * S, 0.030 * S], [0.024 * S, 0.030 * S], [0.018 * S, -0.042 * S], [-0.018 * S, -0.042 * S]],
    0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const latchMesh = markNamedPart(makeMesh('radio_lid_latch', latchGeo, matBrass));
  latchMesh.position.set(0, 0.002 * S, L.lidD + 0.008 * S);
  lidOffset.add(latchMesh);
  latchGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.055 * S, 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`radio_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * L.lidW * 0.32, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  mountSurfaceDecal('radio_lid_stencil', lidMesh, matStencilDecal, [L.lidW * 0.48, L.lidD * 0.44], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 6. Optional Structure: Telescopic Whip Antenna (+X Side) & H-250/U Tactical Handset + Coiled Cord (-X Side)
  if (hasHandsetAndAntenna) {
    // Coaxial Side Mount Bracket (+X side, clear of lid sweep arc)
    const antBracketX = L.bodyW * 0.5 + 0.028 * S;
    const antBracketY = L.footH + L.lowerH * 0.80;
    const antBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.064 * S, 0.008 * S, 1, 2.4));
    const antBracket = markNamedPart(makeMesh('radio_antenna_bracket', antBracketGeo, matTrim));
    antBracket.position.set(antBracketX - 0.008 * S, antBracketY, -0.02 * S);
    animGroup.add(antBracket);
    antBracketGeo.dispose();

    const antSpringGeo = makeLatheProfile([
      [0, 0],
      [L.rAntenna * 1.15, 0],
      [L.rAntenna * 1.15, 0.022 * S],
      [L.rAntenna * 0.90, 0.032 * S],
      [L.rAntenna * 1.05, 0.052 * S],
      [L.rAntenna * 0.88, 0.072 * S],
      [L.rAntenna * 0.72, 0.092 * S],
      [0, 0.092 * S]
    ], 12);
    const antSpring = makeMesh('radio_antenna_spring', antSpringGeo, matBrass);
    antSpring.position.set(antBracketX, antBracketY + 0.024 * S, -0.02 * S);
    animGroup.add(antSpring);
    antSpringGeo.dispose();

    const whipH = 0.58 * S;
    const whipGeo = makeLatheProfile([
      [0, 0],
      [L.rAntenna * 0.56, 0],
      [L.rAntenna * 0.46, whipH * 0.35],
      [L.rAntenna * 0.30, whipH * 0.72],
      [L.rAntenna * 0.18, whipH - 0.014 * S],
      [L.rAntenna * 0.44, whipH - 0.006 * S],
      [L.rAntenna * 0.44, whipH],
      [0, whipH]
    ], 10);
    const whipMesh = markNamedPart(makeMesh('radio_whip_antenna', whipGeo, matMetal));
    whipMesh.position.set(antBracketX, antBracketY + 0.106 * S, -0.02 * S);
    animGroup.add(whipMesh);
    whipGeo.dispose();

    // H-250/U Tactical Handset & Cradle (-X side, clear of lid sweep arc)
    const hsX = -L.bodyW * 0.5 - 0.042 * S;
    const hsY = L.footH + L.lowerH * 0.54;
    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.028 * S, 0.044 * S, 0.006 * S, 1, 2.2));
    for (const [cIdx, cy] of [[1, hsY + 0.068 * S], [2, hsY - 0.068 * S]]) {
      const clip = makeMesh(`radio_handset_clip_${cIdx}`, clipGeo, matMetal);
      clip.position.set(-L.bodyW * 0.5 - 0.016 * S, cy, 0.015 * S);
      animGroup.add(clip);
    }
    clipGeo.dispose();

    const hsGripGeo = makeTaperedTube([
      [0, -0.105 * S, 0],
      [-0.012 * S, -0.045 * S, 0],
      [-0.012 * S, 0.045 * S, 0],
      [0, 0.105 * S, 0]
    ], [0.020 * S, 0.017 * S, 0.017 * S, 0.020 * S], 14, 10);
    const hsGrip = markNamedPart(makeMesh('radio_handset_body', hsGripGeo, matRubber));
    hsGrip.position.set(hsX, hsY, 0.015 * S);
    animGroup.add(hsGrip);
    hsGripGeo.dispose();

    const cupGeo = makeLatheProfile([
      [0, 0],
      [0.028 * S, 0],
      [0.032 * S, 0.018 * S],
      [0.024 * S, 0.032 * S],
      [0, 0.032 * S]
    ], 12);
    for (const [eIdx, ey] of [[1, hsY + 0.098 * S], [2, hsY - 0.098 * S]]) {
      const cup = makeMesh(`radio_handset_cup_${eIdx}`, cupGeo, matRubber);
      cup.rotation.z = -Math.PI * 0.5;
      cup.position.set(hsX - 0.008 * S, ey, 0.015 * S);
      animGroup.add(cup);
    }
    cupGeo.dispose();

    const pttBtn = makeMesh('radio_handset_ptt', makeRoundedBox(0.016 * S, 0.052 * S, 0.020 * S, 0.004 * S, 1, 2.2), matTrim);
    pttBtn.position.set(hsX - 0.018 * S, hsY + 0.012 * S, 0.015 * S);
    animGroup.add(pttBtn);

    // U-229 Audio Jack & Curved Cord connecting Handset Base to Lower Chassis
    const jackGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.024 * S, 10);
    const jackMesh = makeMesh('radio_audio_jack', jackGeo, matBrass);
    jackMesh.rotation.z = Math.PI * 0.5;
    jackMesh.position.set(-L.bodyW * 0.5 - 0.008 * S, L.footH + 0.056 * S, 0.068 * S);
    animGroup.add(jackMesh);
    jackGeo.dispose();

    const cordGeo = makeTaperedTube([
      [hsX, hsY - 0.105 * S, 0.015 * S],
      [hsX - 0.024 * S, L.footH + 0.032 * S, 0.035 * S],
      [hsX + 0.008 * S, L.footH + 0.024 * S, 0.072 * S],
      [-L.bodyW * 0.5 - 0.004 * S, L.footH + 0.056 * S, 0.068 * S]
    ], L.rCord, 18, 8);
    const cordMesh = makeMesh('radio_handset_cord', cordGeo, matRubber);
    animGroup.add(cordMesh);
    cordGeo.dispose();

    // Mechanical tie-strut anchoring the antenna bracket flush into the side wall
    makeStrutBetween('radio_antenna_tie', [L.bodyW * 0.5 - 0.02 * S, antBracketY, -0.02 * S], [antBracketX, antBracketY, -0.02 * S], 0.012 * S, matMetal, {
      embed: 0.012 * S,
      parent: animGroup
    });
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.lidHingeY - 0.018 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH + 0.052 * S, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.footH + L.lowerH * 0.88, frontZ + 0.016 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_radio_chassis',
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