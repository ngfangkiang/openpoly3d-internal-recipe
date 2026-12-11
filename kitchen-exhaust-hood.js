// Asset: kitchen_exhaust_hood | Pack: interior | OpenPoly3D V1.0 Recipe
// Wall-mounted range hood with telescopic slide-out glass visor, recessed baffle plenum, and optional utensil rail.
// Rig: hinge_mechanism (prismatic visor slide + rotary blower impeller) | Align: bottom-only

export const meta = {
  id: 'kitchen_exhaust_hood',
  name: 'Kitchen Exhaust Hood',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mounted_appliance', 'telescopic_visor', 'task_lighting', 'customizable_colorway'],
  sceneTags: ['kitchen', 'hood', 'exhaust', 'appliance', 'interior', 'cooking', 'stainless'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Upper exhaust duct collar for ceiling vent pipes or steam VFX',
    interior_socket: 'Underside intake plenum for cooking steam or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_stainless',
      options: ['brushed_stainless', 'matte_obsidian', 'cream_retro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hoodWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.90,
      min: 0.60,
      max: 1.20,
      step: 0.15
    },
    hasUtensilRail: {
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
      min: 0.80,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pro Stainless 90cm',
      values: { colorway: 'brushed_stainless', accentColor: '', hoodWidth: 0.90, hasUtensilRail: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Obsidian 60cm',
      values: { colorway: 'matte_obsidian', accentColor: '', hoodWidth: 0.60, hasUtensilRail: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Chef Island 120cm Extended',
      values: { colorway: 'brushed_stainless', accentColor: '', hoodWidth: 1.20, hasUtensilRail: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Cooking Mode',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', hoodWidth: 0.90, hasUtensilRail: true, openAmount: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Retro Cream Clean Hood',
      values: { colorway: 'cream_retro', accentColor: '#FF9E2C', hoodWidth: 1.05, hasUtensilRail: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'kitchen_gas_range_stove',
    'kitchen_prep_island_counter',
    'wall_mounted_spice_rack',
    'stainless_copper_cookware_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_stainless', 'matte_obsidian', 'cream_retro'], 'brushed_stainless');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hoodWidth = clamp(options.hoodWidth, 0.60, 1.20, 0.90);
  const hasUtensilRail = options.hasUtensilRail !== undefined ? Boolean(options.hasUtensilRail) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, hoodWidth, hasUtensilRail, openAmount, nightMode, scale: S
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
    brushed_stainless: { body: '#C2CCD6', trim: '#DCE4EC', hardware: '#D4A24C', dark: '#343A44', rubber: '#22262E', glass: '#8FD3F4', led: '#FFF2CC', ui: '#00E5FF', copper: '#C97A4B' },
    matte_obsidian:    { body: '#2E333B', trim: '#8E99A8', hardware: '#B8C4D0', dark: '#1D2128', rubber: '#181B20', glass: '#6AA4C8', led: '#FFE9B8', ui: '#00E5FF', copper: '#C28A52' },
    cream_retro:       { body: '#EFE5D2', trim: '#D4A24C', hardware: '#C9953E', dark: '#4A423A', rubber: '#2B2622', glass: '#A4D8EC', led: '#FFE4A8', ui: '#FF9E2C', copper: '#C46D3B' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_stainless;
  const uiHex = resolveHex(accentColor, pal.ui);
  const ledHex = resolveHex(accentColor, pal.led);

  const canopyW = hoodWidth * S;
  const canopyD = 0.50 * S;
  const apronH = 0.098 * S;
  const crownH = 0.165 * S;
  const chimneyW = Math.min(0.32 * S, canopyW * 0.42);
  const chimneyD = 0.25 * S;
  const chimneyLowH = 0.40 * S;
  const chimneyUpH = 0.34 * S;
  const chimneyBaseY = apronH + crownH - 0.022 * S;
  const chimneyTopY = chimneyBaseY + chimneyLowH + chimneyUpH - 0.016 * S;
  const chimneyZ = -canopyD * 0.5 + chimneyD * 0.5 + 0.014 * S;
  const visorW = canopyW - 0.072 * S;
  const visorD = 0.24 * S;
  const visorStroke = 0.17 * S;
  const filterCount = hoodWidth >= 1.05 ? 3 : 2;
  const dispW = Math.min(0.24 * S, canopyW * 0.36);
  const dispH = 0.044 * S;
  const rSpigot = Math.min(0.078 * S, chimneyD * 0.34);
  const rFanHub = 0.036 * S;
  const rLamp = 0.024 * S;

  const L = strictLayout({
    S, canopyW, canopyD, apronH, crownH,
    chimneyW, chimneyD, chimneyLowH, chimneyUpH, chimneyBaseY, chimneyTopY, chimneyZ,
    visorW, visorD, visorStroke, filterCount, dispW, dispH,
    rSpigot, rFanHub, rLamp,
    smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
  });

  const bodyRough = colorway === 'brushed_stainless' ? 0.28 : 0.44;
  const bodyMetal = colorway === 'brushed_stainless' ? 0.54 : 0.18;
  const matBody = makeMat('mat_hood_body', 'primary_surface', {
    color: pal.body, roughness: bodyRough, metalness: bodyMetal,
    hdrMetalness: colorway === 'brushed_stainless' ? 0.88 : 0.35,
    microKind: 'metal'
  });
  const matTrim = makeMat('mat_hood_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matHardware = makeMat('mat_hood_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.25, metalness: 0.55, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_hood_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.54, metalness: 0.32, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_hood_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matCopper = makeMat('mat_hood_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_hood_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_hood_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.04,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: false
  });
  const matStatusLed = makeMat('mat_hood_status_led', 'emissive_core', {
    color: uiHex, roughness: 0.14, metalness: 0.08,
    emissive: uiHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: uiHex, dayEmissiveIntensity: 0.28,
    nightEmissive: uiHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matControlDecal = makeCanvasDecal('mat_hood_control_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141920';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A4656';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);

    ctx2d.strokeStyle = uiHex;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(48, h * 0.5, 16, 0.35 * Math.PI, 1.65 * Math.PI);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(48, h * 0.5 - 20);
    ctx2d.lineTo(48, h * 0.5 - 4);
    ctx2d.stroke();

    ctx2d.fillStyle = '#E6F4FA';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('19:45', w * 0.36, h * 0.52, 130);

    for (let i = 0; i < 4; i++) {
      const bx = w * 0.56 + i * 24;
      const bh = 16 + i * 10;
      ctx2d.fillStyle = i < 3 ? uiHex : '#323D4A';
      ctx2d.fillRect(bx, h * 0.72 - bh, 14, bh);
    }

    ctx2d.fillStyle = '#FFE8A3';
    ctx2d.beginPath();
    ctx2d.arc(w - 52, h * 0.5, 11, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFE8A3';
    ctx2d.lineWidth = 3;
    for (let a = 0; a < 8; a++) {
      const rad = (a * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(w - 52 + Math.cos(rad) * 15, h * 0.5 + Math.sin(rad) * 15);
      ctx2d.lineTo(w - 52 + Math.cos(rad) * 21, h * 0.5 + Math.sin(rad) * 21);
      ctx2d.stroke();
    }
  }, {
    width: 512, height: 128, roughness: 0.16, metalness: 0.10,
    transparent: false,
    dayEmissive: '#3C5468', dayEmissiveIntensity: 0.18,
    nightEmissive: uiHex, nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_stainless;
    const uHex = rHex(applied.accentColor, p.ui);
    const lHex = rHex(applied.accentColor, p.led);
    const isSteel = applied.colorway === 'brushed_stainless';
    if (matByName.mat_hood_body) {
      matByName.mat_hood_body.color.set(p.body);
      setBasePbr(matByName.mat_hood_body, {
        roughness: isSteel ? 0.28 : 0.44,
        metalness: isSteel ? 0.54 : 0.18,
        hdrMetalness: isSteel ? 0.88 : 0.35
      });
    }
    if (matByName.mat_hood_trim) matByName.mat_hood_trim.color.set(p.trim);
    if (matByName.mat_hood_hardware) matByName.mat_hood_hardware.color.set(p.hardware);
    if (matByName.mat_hood_dark) matByName.mat_hood_dark.color.set(p.dark);
    if (matByName.mat_hood_rubber) matByName.mat_hood_rubber.color.set(p.rubber);
    if (matByName.mat_hood_copper) matByName.mat_hood_copper.color.set(p.copper);
    if (matByName.mat_hood_glass) matByName.mat_hood_glass.color.set(p.glass);
    if (matByName.mat_hood_led) {
      matByName.mat_hood_led.color.set(lHex);
      setDayEmissive(matByName.mat_hood_led, lHex, 0.22);
      setNightEmissive(matByName.mat_hood_led, lHex, 1.55);
    }
    if (matByName.mat_hood_status_led) {
      matByName.mat_hood_status_led.color.set(uHex);
      setDayEmissive(matByName.mat_hood_status_led, uHex, 0.28);
      setNightEmissive(matByName.mat_hood_status_led, uHex, 1.45);
    }
    if (matByName.mat_hood_control_decal) {
      setDayEmissive(matByName.mat_hood_control_decal, '#3C5468', 0.18);
      setNightEmissive(matByName.mat_hood_control_decal, uHex, 1.05);
    }
  });

  // ---- Primary Canopy & Chimney Groups ----
  const canopyGroup = makeGroup('hood_canopy_group');
  animGroup.add(canopyGroup);

  const apronGeo = makeRecessedPanel(L.canopyW, L.apronH, L.canopyD, 0.052 * S, L.apronH * 0.72, 0.012 * S, { upAxis: '-y' });
  const apronMesh = markNamedPart(makeMesh('hood_canopy_apron', apronGeo, matBody));
  apronMesh.position.set(0, L.apronH * 0.5, 0);
  canopyGroup.add(apronMesh);
  apronGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.canopyW - 0.016 * S, L.crownH, L.canopyD - 0.016 * S, 0.018 * S,
    { segments: 2, smoothness: L.smooth, taper: 0.46, taperAnchor: 'bottom' }
  ));
  const crownMesh = markNamedPart(makeMesh('hood_pyramid_crown', crownGeo, matBody));
  crownMesh.position.set(0, L.apronH + L.crownH * 0.5 - 0.008 * S, -0.018 * S);
  canopyGroup.add(crownMesh);
  crownGeo.dispose();

  const dripLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW + 0.012 * S, 0.014 * S, L.canopyD + 0.012 * S, 0.005 * S, 1, 2.6));
  const dripLip = makeMesh('hood_lower_trim_lip', dripLipGeo, matTrim);
  dripLip.position.set(0, L.apronH - 0.004 * S, 0);
  canopyGroup.add(dripLip);
  dripLipGeo.dispose();

  // ---- Underside Recessed Grease Baffle Filters & Rotary Fan ----
  const plenumInnerW = L.canopyW - 0.118 * S;
  const plenumInnerD = L.canopyD - 0.125 * S;
  const filterGap = 0.014 * S;
  const filterW = (plenumInnerW - filterGap * (L.filterCount - 1)) / L.filterCount;
  const filterFrameGeo = makeRecessedPanel(filterW, 0.018 * S, plenumInnerD, 0.016 * S, 0.012 * S, 0.004 * S, { upAxis: '-y' });
  const slatGeo = makeRoundedBox(filterW - 0.036 * S, 0.005 * S, 0.022 * S, 0.002 * S, 1, 2.6);
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.6));

  for (let i = 0; i < L.filterCount; i++) {
    const fx = -plenumInnerW * 0.5 + filterW * 0.5 + i * (filterW + filterGap);
    const frame = markNamedPart(makeMesh(`hood_baffle_filter_${i + 1}`, filterFrameGeo, matTrim));
    frame.position.set(fx, 0.028 * S, -0.006 * S);
    canopyGroup.add(frame);

    const slatCount = 5;
    for (let s = 0; s < slatCount; s++) {
      const sz = -plenumInnerD * 0.36 + (s / (slatCount - 1)) * plenumInnerD * 0.72 - 0.006 * S;
      const slat = makeMesh(`hood_baffle_slat_${i + 1}_${s + 1}`, slatGeo, matDark);
      slat.position.set(fx, 0.027 * S, sz);
      slat.rotation.x = 0.24;
      canopyGroup.add(slat);
    }

    const latch = makeMesh(`hood_filter_latch_${i + 1}`, latchGeo, matHardware);
    latch.position.set(fx, 0.018 * S, plenumInnerD * 0.42);
    canopyGroup.add(latch);
  }
  filterFrameGeo.dispose();
  slatGeo.dispose();
  latchGeo.dispose();

  const fanPivot = markNamedPart(mountPivotAtLocal('fan_rotor_pivot', canopyGroup, [0, 0.056 * S, -0.018 * S], {
    role: 'fan_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 60, spinAxis: 'y' }
  }));
  const fanHubGeo = makeLatheProfile([[0, -0.012 * S], [L.rFanHub, -0.012 * S], [L.rFanHub * 0.92, 0.014 * S], [0, 0.016 * S]], 12);
  const fanHub = makeMesh('hood_fan_hub', fanHubGeo, matDark);
  fanPivot.add(fanHub);
  fanHubGeo.dispose();

  const bladeGeo = makeRoundedBox(0.088 * S, 0.006 * S, 0.032 * S, 0.002 * S, 1, 2.5);
  for (let b = 0; b < 6; b++) {
    const ang = (b * Math.PI * 2) / 6;
    const blade = makeMesh(`hood_fan_blade_${b + 1}`, bladeGeo, matTrim);
    blade.position.set(Math.cos(ang) * 0.064 * S, 0, Math.sin(ang) * 0.064 * S);
    blade.rotation.set(0.32, -ang, 0);
    fanPivot.add(blade);
  }
  bladeGeo.dispose();

  // ---- Underside LED Task Spotlights ----
  const lampBezelGeo = makeLatheProfile([[L.rLamp * 1.24, 0], [L.rLamp * 1.18, 0.014 * S], [L.rLamp * 0.85, 0.014 * S], [L.rLamp * 0.85, 0.004 * S], [0, 0.004 * S]], 12);
  const lampLensGeo = new THREE.CylinderGeometry(L.rLamp * 0.84, L.rLamp * 0.84, 0.006 * S, 12);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const lx = sgn * (L.canopyW * 0.34);
    const lz = -L.canopyD * 0.5 + 0.034 * S;
    const bezel = markNamedPart(makeMesh(`hood_led_bezel_${tag}`, lampBezelGeo, matTrim));
    bezel.position.set(lx, 0.002 * S, lz);
    const lens = makeMesh(`hood_led_lens_${tag}`, lampLensGeo, matLed, false);
    lens.position.set(lx, 0.004 * S, lz);
    canopyGroup.add(bezel, lens);
  }
  lampBezelGeo.dispose();
  lampLensGeo.dispose();

  // ---- Front Control Fascia, Touch Display & Buttons ----
  const fasciaW = Math.min(L.canopyW * 0.62, 0.46 * S);
  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(fasciaW, 0.064 * S, 0.018 * S, 0.007 * S, 2, 2.5));
  const fasciaMesh = markNamedPart(makeMesh('hood_control_fascia', fasciaGeo, matDark));
  fasciaMesh.position.set(0, L.apronH * 0.56, L.canopyD * 0.5 + 0.006 * S);
  canopyGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  mountSurfaceDecal('hood_control_display', fasciaMesh, matControlDecal, [L.dispW, L.dispH], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: canopyGroup
  });

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, 0.012 * S, 0.005 * S, 1, 2.5));
  const btnOffsets = [-L.dispW * 0.5 - 0.056 * S, -L.dispW * 0.5 - 0.026 * S, L.dispW * 0.5 + 0.026 * S, L.dispW * 0.5 + 0.056 * S];
  for (let i = 0; i < btnOffsets.length; i++) {
    const btn = makeMesh(`hood_tactile_btn_${i + 1}`, btnGeo, matTrim);
    btn.position.set(btnOffsets[i], L.apronH * 0.56, L.canopyD * 0.5 + 0.016 * S);
    canopyGroup.add(btn);
  }
  btnGeo.dispose();

  const statusPip = makeMesh('hood_power_status_pip', new THREE.SphereGeometry(0.0065 * S, 8, 6), matStatusLed, false);
  statusPip.position.set(-L.dispW * 0.5 - 0.056 * S, L.apronH * 0.78, L.canopyD * 0.5 + 0.015 * S);
  canopyGroup.add(statusPip);

  // ---- Telescopic Pull-Out Glass Fume Visor (Prismatic Slide) ----
  const visorPivot = markNamedPart(mountPivotAtLocal('drawer_visor_pivot', canopyGroup, [0, 0.022 * S, L.canopyD * 0.5 - 0.014 * S], {
    role: 'visor_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.visorStroke] },
    defaultOpenRatio: openAmount
  }));
  const visorOffset = makeOffsetGroup(visorPivot, 'drawer_visor_offset', { pos: [0, 0, openAmount * L.visorStroke] });

  const visorBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.visorW + 0.016 * S, 0.022 * S, 0.024 * S, 0.007 * S, 2, 2.5));
  const visorBar = markNamedPart(makeMesh('hood_visor_front_bar', visorBarGeo, matTrim));
  visorBar.position.set(0, 0, 0.026 * S);
  visorOffset.add(visorBar);
  visorBarGeo.dispose();

  const visorGlassGeo = makeRoundedBox(L.visorW - 0.012 * S, 0.009 * S, L.visorD, 0.003 * S, 1, 2.6);
  const visorGlass = markNamedPart(makeMesh('hood_visor_glass', visorGlassGeo, matGlass, false));
  visorGlass.position.set(0, 0, -L.visorD * 0.5 + 0.018 * S);
  visorOffset.add(visorGlass);
  visorGlassGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.014 * S, L.visorD + 0.06 * S, 0.004 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const rail = makeMesh(`hood_visor_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matDark);
    rail.position.set(sgn * (L.visorW * 0.5 - 0.006 * S), 0, -L.visorD * 0.5 - 0.012 * S);
    visorOffset.add(rail);
  }
  railGeo.dispose();

  // ---- Two-Stage Telescopic Chimney Flue & Top Duct Collar ----
  const chimneyGroup = makeGroup('hood_chimney_group');
  animGroup.add(chimneyGroup);

  const chimLowGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chimneyW, L.chimneyLowH, L.chimneyD, 0.014 * S, 2, L.smooth));
  const chimLow = markNamedPart(makeMesh('hood_chimney_lower', chimLowGeo, matBody));
  chimLow.position.set(0, L.chimneyBaseY + L.chimneyLowH * 0.5, L.chimneyZ);
  chimneyGroup.add(chimLow);
  chimLowGeo.dispose();

  const seamY = L.chimneyBaseY + L.chimneyLowH;
  const seamCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chimneyW + 0.014 * S, 0.016 * S, L.chimneyD + 0.014 * S, 0.005 * S, 1, 2.6));
  const seamCollar = makeMesh('hood_chimney_seam_collar', seamCollarGeo, matTrim);
  seamCollar.position.set(0, seamY, L.chimneyZ);
  chimneyGroup.add(seamCollar);
  seamCollarGeo.dispose();

  const chimUpW = L.chimneyW - 0.016 * S;
  const chimUpD = L.chimneyD - 0.016 * S;
  const chimUpGeo = bakeConvexEdgeHighlight(makeRoundedBox(chimUpW, L.chimneyUpH, chimUpD, 0.012 * S, 2, L.smooth));
  const chimUp = markNamedPart(makeMesh('hood_chimney_upper', chimUpGeo, matBody));
  chimUp.position.set(0, seamY + L.chimneyUpH * 0.5 - 0.016 * S, L.chimneyZ);
  chimneyGroup.add(chimUp);
  chimUpGeo.dispose();

  const ventSlotGeo = makeRoundedBox(0.008 * S, 0.012 * S, chimUpD * 0.56, 0.003 * S, 1, 2.6);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    for (let v = 0; v < 4; v++) {
      const slot = makeMesh(`hood_recirc_vent_${tag}_${v + 1}`, ventSlotGeo, matDark);
      slot.position.set(sgn * (chimUpW * 0.5 + 0.002 * S), L.chimneyTopY - 0.068 * S - v * 0.024 * S, L.chimneyZ);
      chimneyGroup.add(slot);
    }
  }
  ventSlotGeo.dispose();

  const ceilCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(chimUpW + 0.026 * S, 0.020 * S, chimUpD + 0.026 * S, 0.006 * S, 1, 2.6));
  const ceilCollar = markNamedPart(makeMesh('hood_ceiling_collar', ceilCollarGeo, matTrim));
  ceilCollar.position.set(0, L.chimneyTopY - 0.006 * S, L.chimneyZ);
  chimneyGroup.add(ceilCollar);
  ceilCollarGeo.dispose();

  const spigotGeo = makeLatheProfile([
    [L.rSpigot, 0],
    [L.rSpigot * 1.06, 0.012 * S],
    [L.rSpigot, 0.056 * S],
    [L.rSpigot * 0.88, 0.056 * S],
    [L.rSpigot * 0.88, 0.006 * S],
    [0, 0.006 * S]
  ], 14);
  const spigot = markNamedPart(makeMesh('hood_exhaust_spigot', spigotGeo, matDark));
  spigot.position.set(0, L.chimneyTopY + 0.002 * S, L.chimneyZ);
  chimneyGroup.add(spigot);
  spigotGeo.dispose();

  const damperGeo = new THREE.CylinderGeometry(L.rSpigot * 0.80, L.rSpigot * 0.80, 0.006 * S, 12);
  const damper = makeMesh('hood_backdraft_damper', damperGeo, matTrim);
  damper.position.set(0, L.chimneyTopY + 0.030 * S, L.chimneyZ);
  damper.rotation.x = 0.28;
  chimneyGroup.add(damper);
  damperGeo.dispose();

  // ---- Rear Wall-Mount Cleat, Service Panel & Power Conduit (Back 3/4 Polish) ----
  const rearWallZ = -L.canopyD * 0.5;
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW * 0.72, 0.044 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  const cleat = markNamedPart(makeMesh('hood_wall_cleat', cleatGeo, matTrim));
  cleat.position.set(0, L.apronH * 0.68, rearWallZ - 0.006 * S);
  canopyGroup.add(cleat);
  cleatGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.012 * S, 6);
  for (const bx of [-L.canopyW * 0.28, -L.canopyW * 0.10, L.canopyW * 0.10, L.canopyW * 0.28]) {
    const bolt = makeMesh(`hood_cleat_bolt_${bx > 0 ? 'l' : 'r'}_${Math.abs(Math.round(bx * 100))}`, boltGeo, matHardware);
    bolt.rotation.x = Math.PI / 2;
    bolt.position.set(bx, L.apronH * 0.68, rearWallZ - 0.014 * S);
    canopyGroup.add(bolt);
  }
  boltGeo.dispose();

  const padGeo = makeRoundedBox(0.036 * S, 0.026 * S, 0.014 * S, 0.005 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const py of [0.026 * S, L.apronH - 0.016 * S]) {
      const pad = makeMesh(`hood_wall_damper_pad_${sx > 0 ? 'l' : 'r'}_${py > 0.05 * S ? 't' : 'b'}`, padGeo, matRubber);
      pad.position.set(sx * (L.canopyW * 0.44), py, rearWallZ - 0.005 * S);
      canopyGroup.add(pad);
    }
  }
  padGeo.dispose();

  const rearServiceGeo = makeRecessedPanel(L.chimneyW * 0.76, L.chimneyLowH * 0.56, 0.018 * S, 0.018 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' });
  const rearService = markNamedPart(makeMesh('hood_rear_service_panel', rearServiceGeo, matDark));
  rearService.position.set(0, L.chimneyBaseY + L.chimneyLowH * 0.52, L.chimneyZ - L.chimneyD * 0.5 - 0.004 * S);
  chimneyGroup.add(rearService);
  rearServiceGeo.dispose();

  const powerBoxGeo = makeRoundedBox(0.068 * S, 0.072 * S, 0.026 * S, 0.006 * S, 1, 2.5);
  const powerBox = makeMesh('hood_rear_power_box', powerBoxGeo, matDark);
  powerBox.position.set(L.chimneyW * 0.24, L.apronH + L.crownH * 0.62, rearWallZ - 0.004 * S);
  canopyGroup.add(powerBox);
  powerBoxGeo.dispose();

  const cordPts = [
    [L.chimneyW * 0.24, L.apronH + L.crownH * 0.72, rearWallZ - 0.012 * S],
    [L.chimneyW * 0.30, L.apronH + L.crownH * 1.10, rearWallZ - 0.016 * S],
    [L.chimneyW * 0.16, L.chimneyBaseY + L.chimneyLowH * 0.42, rearWallZ - 0.014 * S],
    [L.chimneyW * 0.06, L.chimneyBaseY + L.chimneyLowH * 0.48, rearWallZ + 0.006 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.0075 * S, 12, 8);
  const cordMesh = makeMesh('hood_power_conduit', cordGeo, matRubber);
  canopyGroup.add(cordMesh);
  cordGeo.dispose();

  // ---- Optional Chef Utensil Rail & Hanging Tools (Structure Knob) ----
  if (hasUtensilRail) {
    const railY = L.apronH + 0.026 * S;
    const frontRailZ = L.canopyD * 0.5 + 0.032 * S;
    const frontRailHalfW = L.canopyW * 0.42;

    makeStrutBetween('hood_front_guard_rail', [-frontRailHalfW, railY, frontRailZ], [frontRailHalfW, railY, frontRailZ], 0.0085 * S, matHardware, { parent: canopyGroup, embed: 0.006 * S });
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const px = sgn * frontRailHalfW;
      makeStrutBetween(`hood_front_rail_post_${tag}`, [px, railY, frontRailZ], [px, L.apronH + 0.012 * S, L.canopyD * 0.5 - 0.022 * S], 0.0075 * S, matHardware, { parent: canopyGroup, embed: 0.010 * S });

      const sideX = sgn * (L.canopyW * 0.5 + 0.034 * S);
      const sideY = L.apronH * 0.52;
      const sideZ0 = -L.canopyD * 0.32;
      const sideZ1 = L.canopyD * 0.32;
      makeStrutBetween(`hood_side_rail_${tag}`, [sideX, sideY, sideZ0], [sideX, sideY, sideZ1], 0.008 * S, matHardware, { parent: canopyGroup, embed: 0.006 * S });
      for (const sz of [sideZ0, sideZ1]) {
        makeStrutBetween(`hood_side_standoff_${tag}_${sz > 0 ? 'f' : 'b'}`, [sideX, sideY, sz], [sgn * (L.canopyW * 0.5 - 0.008 * S), sideY, sz], 0.007 * S, matHardware, { parent: canopyGroup, embed: 0.008 * S });
      }
    }

    // Asymmetric hanging copper ladle on left side rail (+X)
    const ladleX = L.canopyW * 0.5 + 0.036 * S;
    const ladleZ = 0.04 * S;
    const ladleStem = makeStrutBetween('hood_hanging_ladle_stem', [ladleX, L.apronH * 0.52, ladleZ], [ladleX + 0.006 * S, 0.016 * S, ladleZ + 0.008 * S], 0.0055 * S, matCopper, { parent: canopyGroup, embed: 0.004 * S });
    void ladleStem;
    const ladleBowlGeo = makeLatheProfile([[0, 0], [0.024 * S, 0.004 * S], [0.030 * S, 0.020 * S], [0.025 * S, 0.022 * S], [0.018 * S, 0.008 * S], [0, 0.006 * S]], 10);
    const ladleBowl = markNamedPart(makeMesh('hood_hanging_ladle_bowl', ladleBowlGeo, matCopper));
    ladleBowl.position.set(ladleX + 0.008 * S, 0.006 * S, ladleZ + 0.010 * S);
    ladleBowl.rotation.z = -0.18;
    canopyGroup.add(ladleBowl);
    ladleBowlGeo.dispose();

    // Asymmetric hanging slotted spatula on right side rail (-X)
    const spatX = -L.canopyW * 0.5 - 0.036 * S;
    const spatZ = -0.05 * S;
    makeStrutBetween('hood_hanging_spatula_stem', [spatX, L.apronH * 0.52, spatZ], [spatX - 0.004 * S, 0.044 * S, spatZ - 0.006 * S], 0.0055 * S, matTrim, { parent: canopyGroup, embed: 0.004 * S });
    const spatHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.024 * S, 0.028 * S], [0.024 * S, 0.028 * S], [0.028 * S, -0.030 * S], [-0.028 * S, -0.030 * S]],
      0.006 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));
    const spatHead = markNamedPart(makeMesh('hood_hanging_spatula_head', spatHeadGeo, matTrim));
    spatHead.position.set(spatX - 0.005 * S, 0.034 * S, spatZ - 0.006 * S);
    spatHead.rotation.z = 0.08;
    canopyGroup.add(spatHead);
    spatHeadGeo.dispose();
  }

  // ---- Sockets & Analytical Colliders ----
  addSocket('top_stack', chimneyGroup, [0, L.chimneyTopY + 0.058 * S, L.chimneyZ], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });
  addSocket('interior_socket', canopyGroup, [0, 0.012 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(canopyGroup, {
    name: 'col_hood_canopy',
    type: 'box',
    parentNode: canopyGroup,
    layer: 'prop'
  });
  addAutoCollider(chimneyGroup, {
    name: 'col_hood_chimney',
    type: 'box',
    parentNode: chimneyGroup,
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