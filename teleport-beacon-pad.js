// Asset: teleport_beacon_pad | Pack: world_signifier_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | Zero-Flicker Cel-MASK + Volumetric Core

export const meta = {
  id: 'teleport_beacon_pad',
  name: 'Teleport Beacon Pad',
  pack: 'world_signifier_pack',
  archetype: 'vfx_signifier',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'teleport_pad', 'rotary_beacon', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['scifi', 'teleport', 'beacon', 'pad', 'waypoint', 'signifier', 'vfx', 'portal'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 32, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_origin: 'Center teleport beam origin above the emitter deck for warp particles or status VFX',
    top_stack: 'Center pad deck surface where a player or pickup stands to initiate teleport',
    port_a: 'Left-side power conduit port on the lower plinth',
    port_b: 'Right-side power conduit port on the lower plinth'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_cyan',
      options: ['orbital_cyan', 'solar_transit', 'void_magenta']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    radius: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.80,
      max: 1.40,
      step: 0.15
    },
    pylonCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasBeaconBeam: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Orbital Transit Pad',
      values: { colorway: 'orbital_cyan', accentColor: '', radius: 1.05, pylonCount: 4, hasBeaconBeam: true, nightMode: false }
    },
    compact_min: {
      label: 'Compact Standby Pad',
      values: { colorway: 'solar_transit', accentColor: '', radius: 0.80, pylonCount: 3, hasBeaconBeam: false, nightMode: false }
    },
    grand_max: {
      label: 'Grand Void Relay',
      values: { colorway: 'void_magenta', accentColor: '', radius: 1.40, pylonCount: 6, hasBeaconBeam: true, nightMode: false }
    },
    night_or_state: {
      label: 'Night Active Beacon',
      values: { colorway: 'orbital_cyan', accentColor: '#00E5FF', radius: 1.10, pylonCount: 4, hasBeaconBeam: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Six-Pylon Solar Dock',
      values: { colorway: 'solar_transit', accentColor: '#FF9E2C', radius: 1.25, pylonCount: 6, hasBeaconBeam: false, nightMode: false }
    }
  },
  relatedAssets: [
    'hologram_waypoint_post',
    'orbital_supply_crate',
    'energy_conduit_pylon',
    'portal_arch_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeErodedVortexGeo,
    makeCanvasDecal, mountSurfaceDecal,
    registerMaterialEffect, registerStyleUpdater, markNamedPart,
    addSocket, addCollider, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_cyan', 'solar_transit', 'void_magenta'], 'orbital_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const radius = clamp(options.radius, 0.80, 1.40, 1.05);
  const pylonCount = clampInt(options.pylonCount, 3, 6, 4);
  const hasBeaconBeam = options.hasBeaconBeam !== undefined ? Boolean(options.hasBeaconBeam) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, radius, pylonCount, hasBeaconBeam, nightMode });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    hostRoleTrack: 'scifi_trooper'
  });

  const PALETTES = {
    orbital_cyan: {
      chassis: '#DCE4EE', frame: '#363F4D', hardware: '#B8C4D0', brass: '#D4A24C',
      glow: '#00E5FF', ramp: ['#FFFFFF', '#99F6FF', '#00A8FF', '#0B2447']
    },
    solar_transit: {
      chassis: '#E8DEC8', frame: '#3E3934', hardware: '#C4BBA8', brass: '#E2A83B',
      glow: '#FF9E2C', ramp: ['#FFFFFF', '#FFF0A6', '#FF9E2C', '#5C2408']
    },
    void_magenta: {
      chassis: '#D5CFE3', frame: '#2E2A3D', hardware: '#A7A1BC', brass: '#D99B52',
      glow: '#FF3B6B', ramp: ['#FFF0F6', '#FF85B3', '#C9186A', '#2B0826']
    }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_cyan;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = radius / 1.05;
  const L = strictLayout({
    S,
    rPad: radius,
    rDeck: radius * 0.78,
    rInnerRing: radius * 0.50,
    rOuterRing: radius * 0.74,
    rPylonOrbit: radius * 0.90,
    rCore: radius * 0.17,
    rBeamBot: radius * 0.34,
    rBeamTop: radius * 0.62,
    padH: 0.085 * S,
    deckY: 0.145 * S,
    pylonH: 0.68 * S,
    beamH: 1.55 * S,
    ringOuterY: 0.165 * S,
    ringInnerY: 0.34 * S,
    coreY: hasBeaconBeam ? 0.86 * S : 0.62 * S,
    pylonCount,
    hasBeaconBeam
  });

  const texRune = makeVfxAlphaGradient('rune_ring', { size: 256, steps: 4, colorRamp: pal.ramp });
  const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 256, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
  const texBeam = makeVfxAlphaGradient('stylized_flame', { size: 256, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

  const matBacking = makeMat('mat_pad_backing', 'stone_mineral', {
    color: '#1D222C', roughness: 0.88, metalness: 0.06
  });
  const matChassis = makeMat('mat_pad_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines'
  });
  const matFrame = makeMat('mat_pad_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.56, metalness: 0.32, hdrMetalness: 0.65
  });
  const matHardware = makeMat('mat_pad_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_pad_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matLens = makeMat('mat_pad_lens', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.24,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_pad_led', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matRuneMask = makeMat('mat_vfx_rune_mask', 'emissive_core', {
    color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
    roughness: 0.20, metalness: 0.0,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.80,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.80,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.60,
    nightUseAccent: true
  });
  const matGlyphMask = makeMat('mat_vfx_glyph_mask', 'emissive_core', {
    color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
    roughness: 0.20, metalness: 0.0,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.72,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.72,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });
  const matBeamMask = makeMat('mat_vfx_beam_mask', 'emissive_core', {
    color: '#FFFFFF', map: texBeam, alphaTest: 0.35, side: THREE.DoubleSide,
    roughness: 0.22, metalness: 0.0,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.68,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.68,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matCoreSolid = makeMat('mat_vfx_core_solid', 'emissive_core', {
    color: '#FFFFFF', roughness: 0.10, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.92,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.92,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });
  const matHaloBlend = makeMat('mat_vfx_halo_blend', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.60,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.60,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });

  registerMaterialEffect(matGlyphMask, {
    scrollUV: [0.35, 0],
    pulseHz: roleProfile.materialEffects ? roleProfile.materialEffects.pulseHz : 1.5,
    pulseAmpRange: [0.75, 1.30]
  });
  registerMaterialEffect(matBeamMask, {
    scrollUV: [0, -1.4],
    pulseHz: 1.8,
    pulseAmpRange: [0.72, 1.35]
  });

  const matDeckDecal = makeCanvasDecal('mat_pad_deck_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1E2532';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.setLineDash([22, 14]);
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
      const hx = cx + Math.cos(a) * w * 0.25;
      const hy = cy + Math.sin(a) * w * 0.25;
      if (i === 0) ctx2d.moveTo(hx, hy);
      else ctx2d.lineTo(hx, hy);
    }
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.fillStyle = '#F2B83B';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy + w * 0.39);
    ctx2d.lineTo(cx - 20, cy + w * 0.33);
    ctx2d.lineTo(cx + 20, cy + w * 0.33);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#DCE4EE';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('WARP-01', cx, cy - w * 0.29, w * 0.44);
  }, {
    width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.72,
    nightUseAccent: true
  });

  const matConsoleDecal = makeCanvasDecal('mat_pad_console_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1520';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('LINK: READY', 20, 44, w - 40);
    ctx2d.fillStyle = '#DCE4EE';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('SEC-04 // LOCK', 20, 78, w - 40);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(20, 94, w - 40, 12);
  }, {
    width: 256, height: 128, transparent: false, roughness: 0.16, metalness: 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_cyan;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pad_chassis) matByName.mat_pad_chassis.color.set(p.chassis);
    if (matByName.mat_pad_frame) matByName.mat_pad_frame.color.set(p.frame);
    if (matByName.mat_pad_hardware) matByName.mat_pad_hardware.color.set(p.hardware);
    if (matByName.mat_pad_brass) matByName.mat_pad_brass.color.set(p.brass);
    if (matByName.mat_pad_led) matByName.mat_pad_led.color.set(g);
    if (matByName.mat_vfx_halo_blend) matByName.mat_vfx_halo_blend.color.set(g);
    for (const [mName, dInt, nInt] of [
      ['mat_pad_lens', 0.28, 0.85],
      ['mat_pad_led', 0.42, 1.55],
      ['mat_vfx_rune_mask', 0.80, 1.60],
      ['mat_vfx_glyph_mask', 0.72, 1.50],
      ['mat_vfx_beam_mask', 0.68, 1.45],
      ['mat_vfx_core_solid', 0.92, 1.75],
      ['mat_vfx_halo_blend', 0.60, 1.30],
      ['mat_pad_deck_decal', 0.18, 0.72],
      ['mat_pad_console_decal', 0.45, 1.25]
    ]) {
      if (matByName[mName]) {
        setDayEmissive(matByName[mName], g, dInt);
        setNightEmissive(matByName[mName], g, nInt);
      }
    }
  });

  // 1. Primary Base Plinth & Emitter Deck (Daylight Dark-Backing + Stepped Ceramic Chassis)
  const backingGeo = makeLatheProfile([
    [0, 0],
    [L.rPad * 1.06, 0],
    [L.rPad * 1.04, L.padH * 0.58],
    [L.rPad * 0.96, L.padH],
    [0, L.padH]
  ], 24);
  const backingMesh = markNamedPart(makeMesh('pad_daylight_backing', backingGeo, matBacking));
  animGroup.add(backingMesh);
  backingGeo.dispose();

  const deckGeo = makeLatheProfile([
    [0, L.padH - 0.008 * S],
    [L.rPad * 0.90, L.padH - 0.008 * S],
    [L.rPad * 0.87, L.deckY - 0.014 * S],
    [L.rDeck, L.deckY],
    [0, L.deckY]
  ], 24);
  const deckMesh = markNamedPart(makeMesh('pad_emitter_deck', deckGeo, matChassis));
  animGroup.add(deckMesh);
  deckGeo.dispose();

  mountSurfaceDecal('pad_deck_decal', deckMesh, matDeckDecal, [L.rDeck * 1.68, L.rDeck * 1.68], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const lensRingGeo = makeLatheProfile([
    [0, L.deckY - 0.012 * S],
    [L.rDeck * 0.30, L.deckY - 0.012 * S],
    [L.rDeck * 0.28, L.deckY + 0.018 * S],
    [L.rDeck * 0.22, L.deckY + 0.022 * S],
    [0, L.deckY + 0.012 * S]
  ], 20);
  const lensRing = markNamedPart(makeMesh('pad_center_bezel', lensRingGeo, matHardware));
  animGroup.add(lensRing);
  lensRingGeo.dispose();

  const lensCapGeo = makeLatheProfile([
    [0, L.deckY + 0.008 * S],
    [L.rDeck * 0.205, L.deckY + 0.008 * S],
    [L.rDeck * 0.19, L.deckY + 0.028 * S],
    [0, L.deckY + 0.036 * S]
  ], 18);
  const lensCap = markNamedPart(makeMesh('pad_center_lens', lensCapGeo, matLens));
  animGroup.add(lensCap);
  lensCapGeo.dispose();

  // 2. Front Entry Ramp (+Z) & Rear Cooling Power Cell (-Z Back-3/4 Polish)
  const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.14 * S, 0],
    [0.14 * S, 0],
    [0.12 * S, L.deckY - 0.012 * S],
    [-0.14 * S, 0.026 * S]
  ], 0.44 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }));
  const rampMesh = markNamedPart(makeMesh('pad_entry_ramp', rampGeo, matFrame));
  rampMesh.position.set(0, 0, L.rPad * 0.96);
  rampMesh.rotation.y = Math.PI;
  animGroup.add(rampMesh);
  rampGeo.dispose();

  const rampStripGeo = makeRoundedBox(0.32 * S, 0.014 * S, 0.032 * S, 0.004 * S, 1, 2.5);
  const rampStrip = makeMesh('pad_ramp_led', rampStripGeo, matLed, false);
  rampStrip.position.set(0, L.padH * 0.85, L.rPad * 0.98);
  animGroup.add(rampStrip);
  rampStripGeo.dispose();

  const rearPackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.16 * S, 0.22 * S, 0.024 * S, 2, 2.4));
  const rearPack = markNamedPart(makeMesh('pad_rear_power_pack', rearPackGeo, matFrame));
  rearPack.position.set(0, 0.08 * S, -L.rPad * 0.96);
  animGroup.add(rearPack);
  rearPackGeo.dispose();

  const cellGeo = makeLatheProfile([
    [0, -0.14 * S], [0.052 * S, -0.14 * S], [0.058 * S, -0.11 * S],
    [0.058 * S, 0.11 * S], [0.052 * S, 0.14 * S], [0, 0.14 * S]
  ], 14);
  for (const [ci, cx] of [[1, -0.12 * S], [2, 0.12 * S]]) {
    const cell = makeMesh(`pad_rear_cell_${ci}`, cellGeo, matHardware);
    cell.rotation.z = Math.PI * 0.5;
    cell.position.set(cx, 0.175 * S, -L.rPad * 0.96);
    animGroup.add(cell);
  }
  cellGeo.dispose();

  const cableGeo = makeTaperedTube([
    [-0.14 * S, 0.16 * S, -L.rPad * 0.94],
    [-0.16 * S, 0.24 * S, -L.rPad * 0.84],
    [-0.10 * S, 0.12 * S, -L.rPad * 0.72]
  ], 0.022 * S, 10, 8, { profile: 'round' });
  const cableMesh = makeMesh('pad_rear_conduit', cableGeo, matBrass);
  animGroup.add(cableMesh);
  cableGeo.dispose();

  // 3. Side Power Conduit Ports (Left +X port_a & Right -X port_b)
  const portHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.11 * S, 0.22 * S, 0.016 * S, 2, 2.5));
  const portCollarGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.044 * S, 0.055 * S], [0.032 * S, 0.065 * S], [0, 0.065 * S]
  ], 14);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const pHouse = markNamedPart(makeMesh(`pad_port_housing_${sideTag}`, portHousingGeo, matFrame));
    pHouse.position.set(sx * (L.rPad * 0.96), 0.055 * S, 0);
    animGroup.add(pHouse);

    const pCollar = makeMesh(`pad_port_collar_${sideTag}`, portCollarGeo, matBrass);
    pCollar.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    pCollar.position.set(sx * (L.rPad * 1.01), 0.058 * S, 0);
    animGroup.add(pCollar);
  }
  portHousingGeo.dispose();
  portCollarGeo.dispose();

  // 4. Radial Emitter Pylons (Structure Knob: pylonCount = 3..6)
  const pylonFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.12 * S, 0.22 * S, 0.022 * S, 2, 2.4));
  const pylonMastGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.085 * S, 0],
    [0.085 * S, 0],
    [0.055 * S, L.pylonH * 0.86],
    [-0.045 * S, L.pylonH],
    [-0.095 * S, L.pylonH * 0.72]
  ], 0.12 * S, 0.014 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }));
  const pylonEmitterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.16 * S, 0.048 * S, 0.012 * S, 1, 2.6));
  const pylonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.055 * S, 0.13 * S, 0.012 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

  for (let i = 0; i < L.pylonCount; i++) {
    const ang = (i / L.pylonCount) * Math.PI * 2 + Math.PI * 0.25;
    const cosA = Math.cos(ang);
    const sinA = Math.sin(ang);
    const px = cosA * L.rPylonOrbit;
    const pz = sinA * L.rPylonOrbit;
    const faceInwardYaw = Math.atan2(-px, -pz);

    const foot = makeMesh(`pad_pylon_foot_${i + 1}`, pylonFootGeo, matFrame);
    foot.position.set(px, 0.06 * S, pz);
    foot.rotation.y = faceInwardYaw;
    animGroup.add(foot);

    const mast = markNamedPart(makeMesh(`pad_pylon_mast_${i + 1}`, pylonMastGeo, matChassis));
    mast.position.set(px, 0.09 * S, pz);
    mast.rotation.y = faceInwardYaw;
    animGroup.add(mast);

    const emitter = makeMesh(`pad_pylon_emitter_${i + 1}`, pylonEmitterGeo, matLed, false);
    emitter.position.set(cosA * (L.rPylonOrbit - 0.068 * S), L.pylonH * 0.72, sinA * (L.rPylonOrbit - 0.068 * S));
    emitter.rotation.y = faceInwardYaw;
    animGroup.add(emitter);

    const cap = makeMesh(`pad_pylon_cap_${i + 1}`, pylonCapGeo, matHardware);
    cap.position.set(cosA * (L.rPylonOrbit - 0.018 * S), L.pylonH + 0.075 * S, sinA * (L.rPylonOrbit - 0.018 * S));
    cap.rotation.y = faceInwardYaw;
    animGroup.add(cap);

    const rivet = makeMesh(`pad_pylon_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(cosA * (L.rPylonOrbit + 0.072 * S), L.pylonH * 0.48, sinA * (L.rPylonOrbit + 0.072 * S));
    animGroup.add(rivet);

    makeStrutBetween(
      `pad_pylon_strut_${i + 1}`,
      [cosA * (L.rPylonOrbit - 0.02 * S), L.pylonH * 0.34, sinA * (L.rPylonOrbit - 0.02 * S)],
      [cosA * (L.rDeck * 0.94), L.deckY * 0.78, sinA * (L.rDeck * 0.94)],
      [0.022 * S, 0.028 * S],
      matHardware,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
  }
  pylonFootGeo.dispose();
  pylonMastGeo.dispose();
  pylonEmitterGeo.dispose();
  pylonCapGeo.dispose();
  rivetGeo.dispose();

  // 5. Hero Asymmetry: Front-Right Telemetry Console Pedestal (Clear of Rotary Sweep)
  const consoleAng = -0.62;
  const consoleX = Math.sin(consoleAng) * (L.rPad * 1.02);
  const consoleZ = Math.cos(consoleAng) * (L.rPad * 1.02);
  const consoleYaw = consoleAng;

  const conBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.09 * S, 0.18 * S, 0.018 * S, 2, 2.4));
  const conBase = makeMesh('pad_console_base', conBaseGeo, matFrame);
  conBase.position.set(consoleX, 0.045 * S, consoleZ);
  conBase.rotation.y = consoleYaw;
  animGroup.add(conBase);
  conBaseGeo.dispose();

  const conPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.44 * S, 0.095 * S, 0.016 * S, 2, 2.4));
  const conPost = makeMesh('pad_console_post', conPostGeo, matChassis);
  conPost.position.set(consoleX, 0.29 * S, consoleZ);
  conPost.rotation.y = consoleYaw;
  animGroup.add(conPost);
  conPostGeo.dispose();

  const conHeadGeo = makeRecessedPanel(0.28 * S, 0.18 * S, 0.085 * S, 0.024 * S, 0.022 * S, 0.012 * S, { upAxis: '+z' });
  const conHead = markNamedPart(makeMesh('pad_console_head', conHeadGeo, matFrame));
  conHead.position.set(consoleX, 0.54 * S, consoleZ);
  conHead.rotation.order = 'YXZ';
  conHead.rotation.y = consoleYaw;
  conHead.rotation.x = -0.38;
  animGroup.add(conHead);
  conHeadGeo.dispose();

  mountSurfaceDecal('pad_console_screen', conHead, matConsoleDecal, [0.22 * S, 0.125 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.022 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Rotary VFX & Holographic Core Hierarchy (Zeroed Rest Pose + Pure-Data idleMotion)
  const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.ringOuterY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const outerDiscGeo = new THREE.RingGeometry(L.rInnerRing * 0.68, L.rOuterRing, 28);
  outerDiscGeo.rotateX(-Math.PI * 0.5);
  const outerDisc = markNamedPart(makeMesh('vfx_pad_rune_disc', outerDiscGeo, matRuneMask, false));
  outerDisc.userData.allowFloat = true;
  ringOuterPivot.add(outerDisc);
  outerDiscGeo.dispose();

  for (let a = 0; a < 3; a++) {
    const arcGeo = makeShockwaveRingGeo(L.rOuterRing * 0.86, L.rOuterRing * 1.02, 0.10 * S, {
      arcDeg: 92, startDeg: a * 120, waveCount: 3
    });
    const arcMesh = makeMesh(`vfx_outer_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
    arcMesh.position.set(0, 0.05 * S, 0);
    arcMesh.userData.allowFloat = true;
    ringOuterPivot.add(arcMesh);
    arcGeo.dispose();
  }

  const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.ringInnerY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: -20, spinAxis: 'y', bobAmpMeters: 0.04, bobHz: 0.85 }
  }));

  const focusPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    focusPts.push([Math.cos(a) * L.rInnerRing, 0, Math.sin(a) * L.rInnerRing]);
  }
  const focusRingGeo = makeTaperedTube(focusPts, 0.022 * S, 24, 8, { closed: true, profile: 'd_trim' });
  const focusRing = markNamedPart(makeMesh('vfx_focus_ring', focusRingGeo, matHardware));
  focusRing.userData.allowFloat = true;
  ringInnerPivot.add(focusRing);
  focusRingGeo.dispose();

  const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.058 * S, 0)));
  for (let n = 0; n < 4; n++) {
    const na = (n / 4) * Math.PI * 2;
    const node = makeMesh(`vfx_focus_node_${n + 1}`, nodeGeo, matLed, false);
    node.position.set(Math.cos(na) * L.rInnerRing, 0, Math.sin(na) * L.rInnerRing);
    node.rotation.set(0.25, na, 0.25);
    node.userData.allowFloat = true;
    ringInnerPivot.add(node);
  }
  nodeGeo.dispose();

  if (L.hasBeaconBeam) {
    const beamGeo = makeErodedVortexGeo(L.rBeamBot, L.rBeamTop, L.beamH, {
      radialSeg: 20, heightSeg: 8, twistTurns: 1.15, waistPinch: 0.24
    });
    const beamMesh = markNamedPart(makeMesh('vfx_beacon_beam', beamGeo, matBeamMask, false));
    beamMesh.position.set(0, -0.14 * S, 0);
    beamMesh.userData.allowFloat = true;
    ringInnerPivot.add(beamMesh);
    beamGeo.dispose();

    for (let u = 0; u < 3; u++) {
      const upperArcGeo = makeShockwaveRingGeo(L.rInnerRing * 0.88, L.rInnerRing * 1.12, 0.14 * S, {
        arcDeg: 96, startDeg: u * 120 + 40, waveCount: 2
      });
      const upperArc = makeMesh(`vfx_upper_scan_arc_${u + 1}`, upperArcGeo, matGlyphMask, false);
      upperArc.position.set(0, L.beamH * 0.62, 0);
      upperArc.userData.allowFloat = true;
      ringInnerPivot.add(upperArc);
      upperArcGeo.dispose();
    }
  }

  const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
    role: 'vfx_bobber',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-0.08, 0.08] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.055, bobHz: 0.9 }
  }));

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const coreOrbGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1));
  const corePair = makeVolumetricShellPair('vfx_beacon_core', coreOrbGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
  corePair.coreMesh.userData.allowFloat = true;
  corePair.haloMesh.userData.allowFloat = true;
  corePivot.add(corePair.group);
  coreOrbGeo.dispose();

  const gyroGeo = new THREE.TorusGeometry(L.rCore * 1.48, 0.015 * S, 8, 20);
  const gyroA = makeMesh('vfx_core_gyro_a', gyroGeo, matBrass);
  gyroA.rotation.set(0.65, 0.3, 0);
  gyroA.userData.allowFloat = true;
  corePivot.add(gyroA);

  const gyroB = makeMesh('vfx_core_gyro_b', gyroGeo, matBrass);
  gyroB.rotation.set(-0.65, -0.3, Math.PI * 0.5);
  gyroB.userData.allowFloat = true;
  corePivot.add(gyroB);
  gyroGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('top_stack', animGroup, [0, L.deckY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('port_a', animGroup, [L.rPad * 1.06, 0.058 * S, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [-L.rPad * 1.06, 0.058 * S, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(backingMesh, {
    name: 'col_pad_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_pad_perimeter',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.pylonH * 0.5, 0],
    radius: L.rPylonOrbit + 0.10 * S,
    height: L.pylonH,
    axis: 'y',
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}