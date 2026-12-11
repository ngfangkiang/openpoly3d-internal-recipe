// Asset: size_shrink_portal | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Walkthrough shrink-field portal with articulated emitter baffles, spinning chevron ring, and optional calibration console.
export const meta = {
  id: 'size_shrink_portal',
  name: 'Size Shrink Portal',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'gameplay_trigger', 'interactive_gate', 'customizable_colorway'],
  sceneTags: ['portal', 'shrink', 'trigger', 'gate', 'arcade', 'scifi', 'minigame', 'interactive'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of floor emitter pad for walkthrough trigger zones or status VFX',
    top_stack: 'Top center of portal crown header for beacons, flags, or small props',
    slot_1: 'Center of shrink energy aperture for auxiliary vortex or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'quantum_cyan',
      options: ['quantum_cyan', 'arcade_magenta', 'arcane_emerald']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    portalWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.2,
      min: 1.7,
      max: 2.8,
      step: 0.1
    },
    hasControlConsole: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Quantum Shrink Gate',
      values: { colorway: 'quantum_cyan', accentColor: '', portalWidth: 2.2, hasControlConsole: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lane Arch',
      values: { colorway: 'arcade_magenta', accentColor: '', portalWidth: 1.7, hasControlConsole: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Overdrive Portal',
      values: { colorway: 'arcane_emerald', accentColor: '', portalWidth: 2.8, hasControlConsole: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Active Shrink Field',
      values: { colorway: 'quantum_cyan', accentColor: '#FF3B6B', portalWidth: 2.3, hasControlConsole: true, openAmount: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Standalone Archway',
      values: { colorway: 'arcade_magenta', accentColor: '#FF9E2C', portalWidth: 2.5, hasControlConsole: false, openAmount: 0.45, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'size_grow_portal',
    'speed_boost_pad',
    'gravity_flip_gate',
    'checkpoint_beacon_arch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeShockwaveRingGeo, makeFaceted, bakeConvexEdgeHighlight,
    makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['quantum_cyan', 'arcade_magenta', 'arcane_emerald'], 'quantum_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const portalWidth = clamp(options.portalWidth, 1.7, 2.8, 2.2);
  const hasControlConsole = options.hasControlConsole !== undefined ? Boolean(options.hasControlConsole) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, portalWidth, hasControlConsole, openAmount, nightMode, scale: scaleVal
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
    quantum_cyan:   { frame: '#DCE6F2', trim: '#394556', plinth: '#505966', metal: '#B8C4D0', brass: '#D4A24C', core: '#00E5FF', glass: '#8FD3F4' },
    arcade_magenta: { frame: '#F2E8F5', trim: '#3D314A', plinth: '#4A4458', metal: '#C4CAD6', brass: '#F2B83B', core: '#FF3B6B', glass: '#F49AC2' },
    arcane_emerald: { frame: '#D8E3DC', trim: '#2E3D36', plinth: '#555E58', metal: '#A8B8B0', brass: '#D4A24C', core: '#2EE68A', glass: '#8CE6BE' }
  };
  const pal = PALETTES[colorway] || PALETTES.quantum_cyan;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const plinthW = (portalWidth + 0.74) * S;
  const plinthH = 0.14 * S;
  const plinthD = 1.04 * S;
  const rampD = 0.22 * S;
  const pylonW = 0.34 * S;
  const pylonD = 0.56 * S;
  const pylonX = (portalWidth * 0.5) * S + pylonW * 0.5 - 0.04 * S;
  const pylonH = (portalWidth * 0.86 + 0.58) * S;
  const pylonBaseY = plinthH - 0.02 * S;
  const crownW = pylonX * 2 + pylonW + 0.14 * S;
  const crownH = 0.40 * S;
  const crownD = pylonD + 0.08 * S;
  const crownY = pylonBaseY + pylonH + crownH * 0.5 - 0.03 * S;
  const crownTopY = crownY + crownH * 0.5;
  const apertureY = plinthH + (pylonH - 0.06 * S) * 0.5;
  const rAperture = Math.min(portalWidth * 0.43 * S, pylonH * 0.41);
  const rOuterRing = rAperture + 0.055 * S;
  const rOuterTube = 0.052 * S;
  const rInnerRing = rAperture * 0.80;
  const rInnerTube = 0.026 * S;
  const baffleHingeX = pylonX - pylonW * 0.44;
  const baffleHingeZ = pylonD * 0.34;
  const baffleH = rAperture * 1.08;
  const baffleLen = rAperture * 0.34;
  const baffleThick = 0.052 * S;
  const consoleX = pylonX + pylonW * 0.5 + 0.30 * S;
  const consoleZ = 0.08 * S;
  const consoleW = 0.34 * S;
  const consoleD = 0.36 * S;
  const consoleH = 0.94 * S;
  const consoleLeverY = consoleH * 0.78;
  const consoleLeverZ = consoleZ;
  const rDial = 0.105 * S;
  const rRivet = 0.015 * S;
  const rConduit = 0.024 * S;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, rampD,
    pylonW, pylonD, pylonX, pylonH, pylonBaseY,
    crownW, crownH, crownD, crownY, crownTopY,
    apertureY, rAperture, rOuterRing, rOuterTube, rInnerRing, rInnerTube,
    baffleHingeX, baffleHingeZ, baffleH, baffleLen, baffleThick,
    consoleX, consoleZ, consoleW, consoleD, consoleH, consoleLeverY, consoleLeverZ,
    rDial, rRivet, rConduit, hasControlConsole
  });

  const matPlinth = makeMat('mat_portal_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matFrame = makeMat('mat_portal_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.35, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_portal_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.62, metalness: 0.14,
    microTexture: true, microKind: 'rubber', normalScale: 0.30
  });
  const matMetal = makeMat('mat_portal_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_portal_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_portal_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matCore = makeMat('mat_portal_core', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.12,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.42,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const vortexTex = makeVfxAlphaGradient('rune_ring', {
    size: 256, steps: 5, seed: 42, colorRamp: [pal.trim, coreHex, '#FFFFFF', coreHex]
  });
  const matVortex = makeMat('mat_portal_vortex', 'emissive_core', {
    color: coreHex, map: vortexTex, emissiveMap: vortexTex,
    roughness: 0.16, metalness: 0.06,
    alphaTest: 0.35, transparent: false, side: THREE.DoubleSide,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.35 : 0.50,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.50,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  registerMaterialEffect(matVortex, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.25] });

  const matSignDecal = makeCanvasDecal('mat_portal_sign_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1C222D';
    ctx2d.beginPath();
    ctx2d.roundRect(6, 6, w - 12, h - 12, 16);
    ctx2d.fill();
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 6;
    ctx2d.stroke();

    ctx2d.fillStyle = coreHex;
    for (const dir of [-1, 1]) {
      const cx = w * 0.5 + dir * 168;
      for (const off of [-20, 12]) {
        const ax = cx + dir * off;
        ctx2d.beginPath();
        ctx2d.moveTo(ax - dir * 18, h * 0.5);
        ctx2d.lineTo(ax + dir * 12, h * 0.26);
        ctx2d.lineTo(ax + dir * 24, h * 0.26);
        ctx2d.lineTo(ax - dir * 6, h * 0.5);
        ctx2d.lineTo(ax + dir * 24, h * 0.74);
        ctx2d.lineTo(ax + dir * 12, h * 0.74);
        ctx2d.closePath();
        ctx2d.fill();
      }
    }

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SHRINK 0.5x', w * 0.5, h * 0.52, w - 180);
  }, {
    width: 512, height: 128, roughness: 0.28, metalness: 0.15,
    alphaTest: 0.35,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.16,
    nightEmissive: coreHex, nightEmissiveIntensity: 0.72,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_portal_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.45;
    ctx2d.fillStyle = '#18202B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();

    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.76, Math.PI * 0.75, Math.PI * 1.95);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('0.5x', cx, cy + 28, w * 0.55);

    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx - r * 0.48, cy - r * 0.36);
    ctx2d.stroke();

    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, roughness: 0.26, metalness: 0.12,
    clipCircle: true,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.12,
    nightEmissive: coreHex, nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.quantum_cyan;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_portal_plinth) matByName.mat_portal_plinth.color.set(p.plinth);
    if (matByName.mat_portal_frame) matByName.mat_portal_frame.color.set(p.frame);
    if (matByName.mat_portal_trim) matByName.mat_portal_trim.color.set(p.trim);
    if (matByName.mat_portal_metal) matByName.mat_portal_metal.color.set(p.metal);
    if (matByName.mat_portal_brass) matByName.mat_portal_brass.color.set(p.brass);
    if (matByName.mat_portal_glass) matByName.mat_portal_glass.color.set(p.glass);
    if (matByName.mat_portal_core) {
      matByName.mat_portal_core.color.set(cHex);
      setDayEmissive(matByName.mat_portal_core, cHex, 0.42);
      setNightEmissive(matByName.mat_portal_core, cHex, 1.45);
    }
    if (matByName.mat_portal_vortex) {
      matByName.mat_portal_vortex.color.set(cHex);
      setDayEmissive(matByName.mat_portal_vortex, cHex, 0.50);
      setNightEmissive(matByName.mat_portal_vortex, cHex, 1.35);
    }
    if (matByName.mat_portal_sign_decal) {
      setDayEmissive(matByName.mat_portal_sign_decal, cHex, 0.16);
      setNightEmissive(matByName.mat_portal_sign_decal, cHex, 0.72);
    }
    if (matByName.mat_portal_dial_decal) {
      setDayEmissive(matByName.mat_portal_dial_decal, cHex, 0.12);
      setNightEmissive(matByName.mat_portal_dial_decal, cHex, 0.65);
    }
  });

  // 1. Primary Plinth, Recessed Floor Emitter Pad & Dual Walkthrough Ramps
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, 2.4));
  const plinthMesh = markNamedPart(makeMesh('portal_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const floorPadGeo = makeRecessedPanel(L.plinthW * 0.62, 0.045 * S, L.plinthD * 0.64, 0.055 * S, 0.022 * S, 0.008 * S, { upAxis: '+y' });
  const floorPad = markNamedPart(makeMesh('portal_floor_pad', floorPadGeo, matTrim));
  floorPad.position.set(0, L.plinthH + 0.012 * S, 0);
  animGroup.add(floorPad);
  floorPadGeo.dispose();

  const floorGlowGeo = makeRoundedBox(L.plinthW * 0.44, 0.014 * S, 0.055 * S, 0.004 * S, 1, 2.6);
  for (const [idx, rz] of [[-1, -L.plinthD * 0.22], [1, L.plinthD * 0.22]]) {
    const strip = makeMesh(`portal_floor_strip_${idx > 0 ? 'f' : 'b'}`, floorGlowGeo, matCore, false);
    strip.position.set(0, L.plinthH + 0.015 * S, rz);
    animGroup.add(strip);
  }
  floorGlowGeo.dispose();

  const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [L.rampD, 0], [0, L.plinthH * 0.88]],
    L.plinthW * 0.68, 0.010 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  for (const sz of [-1, 1]) {
    const ramp = makeMesh(`portal_ramp_${sz > 0 ? 'f' : 'b'}`, rampGeo, matTrim);
    ramp.position.set(0, 0, sz * (L.plinthD * 0.5 - 0.018 * S));
    if (sz < 0) ramp.rotation.y = Math.PI;
    animGroup.add(ramp);
  }
  rampGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.plinthH * 1.15, 0.18 * S, 0.016 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`portal_anchor_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.06 * S), L.plinthH * 0.575, sz * (L.plinthD * 0.5 - 0.06 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Twin Sculpted Emitter Pylons, Recessed Side Vents, Rear Capacitor Packs & Hardware
  const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW, L.pylonH, L.pylonD, 0.036 * S, 2, 2.35, 0.90));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW + 0.056 * S, 0.10 * S, L.pylonD + 0.056 * S, 0.018 * S, 2, 2.5));
  const ventGeoL = makeRecessedPanel(0.05 * S, L.pylonH * 0.44, L.pylonD * 0.56, 0.035 * S, 0.028 * S, 0.008 * S, { upAxis: '+x' });
  const ventGeoR = makeRecessedPanel(0.05 * S, L.pylonH * 0.44, L.pylonD * 0.56, 0.035 * S, 0.028 * S, 0.008 * S, { upAxis: '-x' });
  const capPodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.062 * S, 0], [0.072 * S, 0.06 * S], [0.072 * S, 0.34 * S],
    [0.056 * S, 0.40 * S], [0, 0.42 * S]
  ], 14));
  const pylonStripGeo = makeRoundedBox(0.036 * S, L.pylonH * 0.62, 0.028 * S, 0.008 * S, 1, 2.6);
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.pylonX;
    const pylon = markNamedPart(makeMesh(`portal_pylon_${tag}`, pylonGeo, matFrame));
    pylon.position.set(px, L.pylonBaseY + L.pylonH * 0.5, 0);
    animGroup.add(pylon);

    for (const [cIdx, frac] of [[1, 0.10], [2, 0.52], [3, 0.92]]) {
      const collar = makeMesh(`portal_pylon_collar_${tag}_${cIdx}`, collarGeo, matTrim);
      collar.position.set(px, L.pylonBaseY + L.pylonH * frac, 0);
      animGroup.add(collar);
    }

    const vent = makeMesh(`portal_pylon_vent_${tag}`, sx > 0 ? ventGeoL : ventGeoR, matMetal);
    vent.position.set(px + sx * (L.pylonW * 0.46), L.pylonBaseY + L.pylonH * 0.54, 0);
    animGroup.add(vent);

    for (const sz of [-1, 1]) {
      const strip = makeMesh(`portal_pylon_strip_${tag}_${sz > 0 ? 'f' : 'b'}`, pylonStripGeo, matCore, false);
      strip.position.set(px, L.pylonBaseY + L.pylonH * 0.50, sz * (L.pylonD * 0.485));
      animGroup.add(strip);

      const rivet = makeMesh(`portal_pylon_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(px + sx * (L.pylonW * 0.36), L.pylonBaseY + L.pylonH * 0.88, sz * (L.pylonD * 0.50));
      animGroup.add(rivet);
    }

    // Back-3/4 Mechanical Detail: Twin vertical capacitor pods + bridge conduits on rear face
    const capPod = makeMesh(`portal_rear_capacitor_${tag}`, capPodGeo, matBrass);
    capPod.position.set(px - sx * 0.04 * S, L.pylonBaseY + L.pylonH * 0.24, -L.pylonD * 0.54);
    animGroup.add(capPod);

    makeStrutBetween(
      `portal_rear_bracket_bot_${tag}`,
      [px - sx * 0.04 * S, L.pylonBaseY + L.pylonH * 0.28, -L.pylonD * 0.38],
      [px - sx * 0.04 * S, L.pylonBaseY + L.pylonH * 0.28, -L.pylonD * 0.54],
      0.022 * S, matTrim, { embed: 0.015 * S, parent: animGroup }
    );
    makeStrutBetween(
      `portal_rear_bracket_top_${tag}`,
      [px - sx * 0.04 * S, L.pylonBaseY + L.pylonH * 0.44, -L.pylonD * 0.38],
      [px - sx * 0.04 * S, L.pylonBaseY + L.pylonH * 0.44, -L.pylonD * 0.54],
      0.022 * S, matTrim, { embed: 0.015 * S, parent: animGroup }
    );
  }
  pylonGeo.dispose(); collarGeo.dispose(); ventGeoL.dispose(); ventGeoR.dispose();
  capPodGeo.dispose(); pylonStripGeo.dispose(); rivetGeo.dispose();

  // 3. Arch Crown Header, Top-Down Radiator Fins, Power Conduits & Front/Back Decals
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownW, L.crownH, L.crownD, 0.036 * S, 2, 2.35, 0.94));
  const crownMesh = markNamedPart(makeMesh('portal_arch_crown', crownGeo, matFrame));
  crownMesh.position.set(0, L.crownY, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const crownCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownW * 0.86, 0.065 * S, L.crownD * 0.78, 0.016 * S, 2, 2.4));
  const crownCap = makeMesh('portal_crown_cap', crownCapGeo, matTrim);
  crownCap.position.set(0, L.crownTopY + 0.018 * S, 0);
  animGroup.add(crownCap);
  crownCapGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.075 * S, L.crownD * 0.58, 0.008 * S, 1, 2.6));
  for (let i = -3; i <= 3; i++) {
    if (i === 0) continue;
    const fin = makeMesh(`portal_top_fin_${i + 4}`, finGeo, matMetal);
    fin.position.set(i * (L.crownW * 0.095), L.crownTopY + 0.062 * S, 0);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const beaconBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.11 * S, 0], [0.10 * S, 0.05 * S], [0.07 * S, 0.075 * S], [0, 0.08 * S]
  ], 14));
  const beaconBase = makeMesh('portal_top_beacon_base', beaconBaseGeo, matBrass);
  beaconBase.position.set(0, L.crownTopY + 0.035 * S, 0);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconGem = makeMesh('portal_top_beacon_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0))), matCore, false);
  beaconGem.position.set(0, L.crownTopY + 0.135 * S, 0);
  animGroup.add(beaconGem);

  const signW = Math.min(L.crownW * 0.62, 1.48 * S);
  const signH = L.crownH * 0.66;
  mountSurfaceDecal('portal_sign_front', crownMesh, matSignDecal, [signW, signH], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('portal_sign_back', crownMesh, matSignDecal, [signW, signH], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4. Outer Containment Ring & Solid Structural Clamps to Pylons, Plinth & Crown
  const outerRingGeo = new THREE.TorusGeometry(L.rOuterRing, L.rOuterTube, 12, 32);
  const outerRing = markNamedPart(makeMesh('portal_outer_ring', outerRingGeo, matTrim));
  outerRing.position.set(0, L.apertureY, 0);
  animGroup.add(outerRing);
  outerRingGeo.dispose();

  const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, (L.crownY - L.crownH * 0.5) - (L.apertureY + L.rOuterRing) + 0.12 * S, 0.22 * S, 0.018 * S, 2, 2.5));
  const keystone = makeMesh('portal_crown_keystone', keystoneGeo, matMetal);
  keystone.position.set(0, ((L.crownY - L.crownH * 0.5) + (L.apertureY + L.rOuterRing)) * 0.5, 0);
  animGroup.add(keystone);
  keystoneGeo.dispose();

  const cradleH = Math.max(0.14 * S, (L.apertureY - L.rOuterRing) - L.plinthH + 0.10 * S);
  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, cradleH, 0.24 * S, 0.018 * S, 2, 2.5));
  const cradle = makeMesh('portal_lower_cradle', cradleGeo, matMetal);
  cradle.position.set(0, L.plinthH + cradleH * 0.5 - 0.02 * S, 0);
  animGroup.add(cradle);
  cradleGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    for (const angDeg of [-28, 28]) {
      const ang = (angDeg * Math.PI) / 180;
      const rx = sx * L.rOuterRing * Math.cos(ang);
      const ry = L.apertureY + L.rOuterRing * Math.sin(ang);
      makeStrutBetween(
        `portal_ring_clamp_${tag}_${angDeg > 0 ? 'top' : 'bot'}`,
        [sx * (L.pylonX - L.pylonW * 0.35), ry, 0],
        [rx, ry, 0],
        [0.038 * S, 0.032 * S], matBrass, { embed: 0.025 * S, parent: animGroup }
      );
    }
  }

  // 5. Rotating Inner Shrink Chevron Ring (ring_inner_pivot)
  const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.apertureY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'z' }
  }));

  const innerRingGeo = new THREE.TorusGeometry(L.rInnerRing, L.rInnerTube, 10, 28);
  const innerRingMesh = makeMesh('portal_inner_ring', innerRingGeo, matMetal);
  ringInnerPivot.add(innerRingMesh);
  innerRingGeo.dispose();

  const chevronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.072 * S], [0.16 * S, 0], [0, -0.072 * S], [0.055 * S, 0]],
    0.044 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const chev = makeMesh(`portal_shrink_chevron_${i + 1}`, chevronGeo, matCore, false);
    chev.position.set(Math.cos(ang) * (L.rInnerRing - 0.02 * S), Math.sin(ang) * (L.rInnerRing - 0.02 * S), 0);
    chev.rotation.z = ang + Math.PI;
    ringInnerPivot.add(chev);
  }
  chevronGeo.dispose();

  // 6. Central Shrink Energy Core Vortex (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.apertureY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: -16, spinAxis: 'z' }
  }));

  const vortexDiskGeo = new THREE.CircleGeometry(L.rInnerRing * 0.90, 28);
  const vortexDisk = markNamedPart(makeMesh('portal_vortex_membrane', vortexDiskGeo, matVortex, false));
  corePivot.add(vortexDisk);
  vortexDiskGeo.dispose();

  const rippleGeo = makeShockwaveRingGeo(L.rInnerRing * 0.44, L.rInnerRing * 0.86, 0.036 * S, {
    radialSeg: 28, ringSeg: 4, waveCount: 6, waveAmp: 0.012 * S
  });
  const rippleMesh = makeMesh('portal_vortex_ripple', rippleGeo, matGlass, false);
  rippleMesh.rotation.x = Math.PI * 0.5;
  corePivot.add(rippleMesh);
  rippleGeo.dispose();

  // 7. Articulated Compression Baffle Gates (door_l_pivot, door_r_pivot — hinge_mechanism)
  const knuckleGeo = new THREE.CylinderGeometry(0.032 * S, 0.032 * S, L.baffleH * 0.88, 10);
  const baffleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baffleLen, L.baffleH, L.baffleThick, 0.014 * S, 2, 2.5));
  const lensGeo = makeRoundedBox(L.baffleLen * 0.58, L.baffleH * 0.62, L.baffleThick + 0.014 * S, 0.010 * S, 1, 2.6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [sx * L.baffleHingeX, L.apertureY, L.baffleHingeZ], {
      role: 'baffle_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: sx > 0 ? { y: [0, 65] } : { y: [-65, 0] },
      defaultOpenRatio: openAmount
    }));
    const doorOffset = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, {
      rot: [0, sx * openAmount * 0.95, 0]
    });

    const knuckle = makeMesh(`portal_baffle_knuckle_${tag}`, knuckleGeo, matBrass);
    doorOffset.add(knuckle);

    const blade = markNamedPart(makeMesh(`portal_baffle_wing_${tag}`, baffleGeo, matFrame));
    blade.position.set(-sx * L.baffleLen * 0.46, 0, 0);
    doorOffset.add(blade);

    const lens = makeMesh(`portal_baffle_lens_${tag}`, lensGeo, matGlass, false);
    lens.position.set(-sx * L.baffleLen * 0.52, 0, 0);
    doorOffset.add(lens);
  }
  knuckleGeo.dispose(); baffleGeo.dispose(); lensGeo.dispose();

  // 8. Optional Side Calibration Console & Lever (hasControlConsole structural knob)
  if (L.hasControlConsole) {
    const pedH = L.consoleH * 0.62;
    const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW * 0.84, pedH, L.consoleD * 0.84, 0.022 * S, 2, 2.4, 0.88));
    const consolePed = markNamedPart(makeMesh('portal_console_base', pedGeo, matPlinth));
    consolePed.position.set(L.consoleX, pedH * 0.5, L.consoleZ);
    animGroup.add(consolePed);
    pedGeo.dispose();

    const headH = L.consoleH * 0.42;
    const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW, headH, L.consoleD, 0.026 * S, 2, 2.35));
    const consoleHead = markNamedPart(makeMesh('portal_console_head', headGeo, matFrame));
    consoleHead.position.set(L.consoleX, pedH + headH * 0.5 - 0.02 * S, L.consoleZ);
    animGroup.add(consoleHead);
    headGeo.dispose();

    const bezelGeo = makeRecessedPanel(L.consoleW * 0.78, headH * 0.72, 0.05 * S, 0.026 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' });
    const bezel = makeMesh('portal_console_bezel', bezelGeo, matTrim);
    bezel.position.set(L.consoleX, pedH + headH * 0.5 - 0.02 * S, L.consoleZ + L.consoleD * 0.5 - 0.012 * S);
    animGroup.add(bezel);
    bezelGeo.dispose();

    mountSurfaceDecal('portal_console_dial', bezel, matDialDecal, [L.rDial * 1.80, L.rDial * 1.80], {
      face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    makeStrutBetween(
      'portal_console_conduit_a',
      [L.pylonX + L.pylonW * 0.36, L.plinthH + 0.24 * S, L.consoleZ - 0.05 * S],
      [L.consoleX - L.consoleW * 0.34, L.plinthH + 0.24 * S, L.consoleZ - 0.05 * S],
      L.rConduit, matBrass, { embed: 0.025 * S, parent: animGroup }
    );
    makeStrutBetween(
      'portal_console_conduit_b',
      [L.pylonX + L.pylonW * 0.36, L.plinthH + 0.42 * S, L.consoleZ + 0.05 * S],
      [L.consoleX - L.consoleW * 0.34, L.plinthH + 0.42 * S, L.consoleZ + 0.05 * S],
      L.rConduit, matMetal, { embed: 0.025 * S, parent: animGroup }
    );

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.consoleX + L.consoleW * 0.48, L.consoleLeverY, L.consoleLeverZ], {
      role: 'calibration_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-40, 40] },
      defaultOpenRatio: openAmount
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', {
      rot: [(openAmount - 0.5) * 1.05, 0, 0]
    });

    const leverHubGeo = new THREE.CylinderGeometry(0.032 * S, 0.032 * S, 0.055 * S, 10);
    const leverHub = makeMesh('portal_lever_hub', leverHubGeo, matMetal);
    leverHub.rotation.z = Math.PI * 0.5;
    leverOffset.add(leverHub);
    leverHubGeo.dispose();

    const leverRodGeo = new THREE.CylinderGeometry(0.012 * S, 0.015 * S, 0.22 * S, 8);
    const leverRod = makeMesh('portal_lever_rod', leverRodGeo, matBrass);
    leverRod.position.set(0.025 * S, 0.11 * S, 0);
    leverOffset.add(leverRod);
    leverRodGeo.dispose();

    const leverKnobGeo = new THREE.SphereGeometry(0.034 * S, 12, 10);
    const leverKnob = makeMesh('portal_lever_knob', leverKnobGeo, matCore, false);
    leverKnob.position.set(0.025 * S, 0.225 * S, 0);
    leverOffset.add(leverKnob);
    leverKnobGeo.dispose();
  }

  // 9. Sockets & Walkthrough-Safe Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.plinthH + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.crownTopY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addCollider({
    name: 'col_portal_plinth',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthH * 0.5, 0],
    halfExtents: [L.plinthW * 0.5, L.plinthH * 0.5, (L.plinthD + L.rampD * 2) * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_portal_pylon_l',
    type: 'box',
    parentNode: animGroup,
    center: [L.pylonX, L.pylonBaseY + L.pylonH * 0.5, 0],
    halfExtents: [L.pylonW * 0.5, L.pylonH * 0.5, L.pylonD * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_portal_pylon_r',
    type: 'box',
    parentNode: animGroup,
    center: [-L.pylonX, L.pylonBaseY + L.pylonH * 0.5, 0],
    halfExtents: [L.pylonW * 0.5, L.pylonH * 0.5, L.pylonD * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_portal_crown',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.crownY, 0],
    halfExtents: [L.crownW * 0.5, L.crownH * 0.5, L.crownD * 0.5],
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