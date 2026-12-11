// Asset: window_air_conditioner | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized retro-modern window AC with oscillating louver, slide-out filter drawer, vent lever, condenser fan, and expandable accordion wings.

export const meta = {
  id: 'window_air_conditioner',
  name: 'Window Air Conditioner',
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
  affordances: ['placeable_floor', 'wall_mountable', 'interactive_mechanism', 'customizable_colorway'],
  sceneTags: ['appliance', 'air_conditioner', 'window', 'retro_tech', 'cooling', 'hvac', 'urban'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top chassis deck for small potted plants, remotes, or small props',
    wall_mount: 'Window-sash mounting plane for snapping into building window frames',
    vfx_exhaust: 'Upper front discharge louver outlet for cool mist or airflow VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_cream',
      options: ['classic_cream', 'mint_retro', 'industrial_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    unitWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.50,
      max: 0.78,
      step: 0.02
    },
    hasWindowWings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      label: 'Classic Cream Window AC',
      values: { colorway: 'classic_cream', accentColor: '', unitWidth: 0.62, hasWindowWings: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Bedroom Unit',
      values: { colorway: 'mint_retro', accentColor: '', unitWidth: 0.50, hasWindowWings: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy-Duty Slate Commercial AC',
      values: { colorway: 'industrial_slate', accentColor: '', unitWidth: 0.78, hasWindowWings: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Eco Cooling Mode',
      values: { colorway: 'classic_cream', accentColor: '#00E5FF', unitWidth: 0.64, hasWindowWings: true, openAmount: 0.50, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Bare-Chassis Mint Unit',
      values: { colorway: 'mint_retro', accentColor: '#FF9E2C', unitWidth: 0.70, hasWindowWings: false, openAmount: 0.65, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wall_power_outlet',
    'ac_remote_control',
    'metal_window_frame',
    'portable_desk_fan'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_cream', 'mint_retro', 'industrial_slate'], 'classic_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const unitWidth = clamp(options.unitWidth, 0.50, 0.78, 0.62);
  const hasWindowWings = options.hasWindowWings !== undefined ? Boolean(options.hasWindowWings) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, unitWidth, hasWindowWings, openAmount, nightMode, scale: scaleVal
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
    classic_cream: {
      body: '#EAE3D2',
      sleeve: '#C6C2B8',
      dark: '#353B45',
      metal: '#B4C0CC',
      copper: '#C87645',
      wing: '#DFDACD',
      led: '#00E5FF',
      leverTip: '#D94B4B'
    },
    mint_retro: {
      body: '#9FD3C7',
      sleeve: '#79A89E',
      dark: '#2F3A40',
      metal: '#C2CCD4',
      copper: '#D48A4E',
      wing: '#E5EFEA',
      led: '#4DFF88',
      leverTip: '#FF8A4C'
    },
    industrial_slate: {
      body: '#5E6875',
      sleeve: '#48505B',
      dark: '#272C33',
      metal: '#A2AEB8',
      copper: '#C27442',
      wing: '#3D444E',
      led: '#FF9E2C',
      leverTip: '#E6B84C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_cream;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = unitWidth * S;
  const bodyH = 0.39 * S;
  const bodyD = 0.52 * S;
  const footH = 0.022 * S;
  const rearD = bodyD * 0.74;
  const frontD = bodyD * 0.29;
  const frontW = bodyW + 0.022 * S;
  const frontH = bodyH + 0.020 * S;
  const rearCenterZ = -bodyD * 0.5 + rearD * 0.5;
  const frontCenterZ = bodyD * 0.5 - frontD * 0.5;
  const frontZ = frontCenterZ + frontD * 0.5;
  const rearZ = -bodyD * 0.5;
  const sashZ = frontCenterZ - frontD * 0.5 - 0.012 * S;
  const bodyCenterY = footH + bodyH * 0.5;
  const wingW = 0.165 * S;
  const leftZoneW = frontW * 0.62;
  const leftZoneX = -frontW * 0.5 + 0.028 * S + leftZoneW * 0.5;
  const ctrlZoneW = frontW * 0.25;
  const ctrlZoneX = frontW * 0.5 - 0.028 * S - ctrlZoneW * 0.5;
  const upperBayH = frontH * 0.30;
  const upperBayY = bodyCenterY + frontH * 0.25;
  const lowerBayH = frontH * 0.42;
  const lowerBayY = bodyCenterY - frontH * 0.19;
  const filterSlide = Math.max(0, (openAmount - 0.35) / 0.65) * 0.11 * S;
  const louverOpenRad = -openAmount * 0.78;
  const leverTiltRad = (openAmount - 0.5) * 0.92;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, rearD, frontD, frontW, frontH,
    rearCenterZ, frontCenterZ, frontZ, rearZ, sashZ, bodyCenterY,
    wingW, leftZoneW, leftZoneX, ctrlZoneW, ctrlZoneX,
    upperBayH, upperBayY, lowerBayH, lowerBayY,
    filterSlide, louverOpenRad, leverTiltRad,
    hasWindowWings
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matBody = makeMat('mat_ac_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04, weathering: 'subtle'
  });
  const matSleeve = makeMat('mat_ac_sleeve', 'secondary_trim', {
    color: pal.sleeve, roughness: 0.56, metalness: 0.26, hdrMetalness: 0.48,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matDark = makeMat('mat_ac_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matWing = makeMat('mat_ac_wing', 'cloth_accent', {
    color: pal.wing, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matMetal = makeMat('mat_ac_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matCopper = makeMat('mat_ac_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeverTip = makeMat('mat_ac_lever_tip', 'cloth_accent', {
    color: pal.leverTip, roughness: 0.46, metalness: 0.04
  });
  const matGlass = makeMat('mat_ac_glass', 'glass_clear', {
    color: '#A9D6E5', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false
  });
  const matLed = makeMat('mat_ac_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDisplayDecal = makeCanvasDecal('mat_ac_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1821';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#25394A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 74px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('21°C', w * 0.5, h * 0.44, w - 34);
    ctx2d.fillStyle = '#8CD8E8';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('COOL  •  AUTO', w * 0.5, h * 0.80, w - 36);
  }, {
    width: 256, height: 192, roughness: 0.20, metalness: 0.08,
    transparent: false,
    emissive: ledHex, emissiveIntensity: nightMode ? 0.95 : 0.18,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matBadgeDecal = makeCanvasDecal('mat_ac_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C8D4DE';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FROST-AIR', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.26, metalness: 0.40 });

  const matSpecDecal = makeCanvasDecal('mat_ac_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D5DCE2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#363E48';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1E232A';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'top';
    ctx2d.fillText('BTU: 8000', 18, 16, w - 36);
    ctx2d.fillText('230V ~ 50Hz', 18, 50, w - 36);
    ctx2d.fillStyle = '#B8442C';
    ctx2d.fillText('R-32 COOLANT', 18, 86, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.30 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_cream;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_ac_body) matByName.mat_ac_body.color.set(p.body);
    if (matByName.mat_ac_sleeve) matByName.mat_ac_sleeve.color.set(p.sleeve);
    if (matByName.mat_ac_dark) matByName.mat_ac_dark.color.set(p.dark);
    if (matByName.mat_ac_wing) matByName.mat_ac_wing.color.set(p.wing);
    if (matByName.mat_ac_metal) matByName.mat_ac_metal.color.set(p.metal);
    if (matByName.mat_ac_copper) matByName.mat_ac_copper.color.set(p.copper);
    if (matByName.mat_ac_lever_tip) matByName.mat_ac_lever_tip.color.set(p.leverTip);
    if (matByName.mat_ac_led) {
      matByName.mat_ac_led.color.set(gHex);
      setDayEmissive(matByName.mat_ac_led, gHex, 0.22);
      setNightEmissive(matByName.mat_ac_led, gHex, 1.45);
    }
    if (matByName.mat_ac_display_decal) {
      setDayEmissive(matByName.mat_ac_display_decal, gHex, 0.18);
      setNightEmissive(matByName.mat_ac_display_decal, gHex, 0.95);
    }
  });

  // 1. Primary Outdoor Sleeve & Indoor Front Fascia
  const sleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.rearD, 0.018 * S, { segments: 2, smoothness: smoothVal }));
  const sleeveMesh = markNamedPart(makeMesh('ac_rear_sleeve', sleeveGeo, matSleeve));
  sleeveMesh.position.set(0, L.bodyCenterY, L.rearCenterZ);
  animGroup.add(sleeveMesh);
  sleeveGeo.dispose();

  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frontW, L.frontH, L.frontD, 0.026 * S, { segments: 2, smoothness: 2.25 }));
  const fasciaMesh = markNamedPart(makeMesh('ac_front_fascia', fasciaGeo, matBody));
  fasciaMesh.position.set(0, L.bodyCenterY, L.frontCenterZ);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  // Rubber anti-vibration feet
  const footGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.026 * S, L.footH * 0.65], [0.022 * S, L.footH], [0, L.footH]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`ac_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
      foot.position.set(sx * (L.bodyW * 0.42), 0, sz * (L.bodyD * 0.36));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Top deck stamped stiffening ribs & sash-stop rail (Top-down detail)
  const topRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.80, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.8));
  for (let i = 0; i < 3; i++) {
    const rib = makeMesh(`ac_top_rib_${i + 1}`, topRibGeo, matSleeve);
    rib.position.set(0, L.footH + L.bodyH + 0.004 * S, L.rearZ + 0.075 * S + i * 0.092 * S);
    animGroup.add(rib);
  }
  topRibGeo.dispose();

  const topSashRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frontW * 0.96, 0.026 * S, 0.022 * S, 0.005 * S, 1, 2.8));
  const topSashRail = markNamedPart(makeMesh('ac_top_sash_rail', topSashRailGeo, matMetal));
  topSashRail.position.set(0, L.footH + L.bodyH + 0.014 * S, L.sashZ);
  animGroup.add(topSashRail);
  topSashRailGeo.dispose();

  // Side exhaust louver bays (Left & Right)
  const sideBayH = L.bodyH * 0.60;
  const sideBayD = L.rearD * 0.56;
  const sideBayZ = L.rearCenterZ - 0.02 * S;
  const sideSlatGeo = makeRoundedBox(0.014 * S, 0.010 * S, sideBayD - 0.036 * S, 0.003 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sideBayGeo = makeRecessedPanel(0.026 * S, sideBayH, sideBayD, 0.018 * S, 0.016 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' });
    const sideBay = markNamedPart(makeMesh(`ac_side_vent_${tag}`, sideBayGeo, matSleeve));
    sideBay.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.bodyCenterY, sideBayZ);
    animGroup.add(sideBay);
    sideBayGeo.dispose();

    for (let sIdx = 0; sIdx < 5; sIdx++) {
      const slat = makeMesh(`ac_side_slat_${tag}_${sIdx + 1}`, sideSlatGeo, matDark);
      const sy = L.bodyCenterY - sideBayH * 0.34 + sIdx * (sideBayH * 0.17);
      slat.position.set(sx * (L.bodyW * 0.5 + 0.008 * S), sy, sideBayZ);
      slat.rotation.z = sx * 0.28;
      animGroup.add(slat);
    }
  }
  sideSlatGeo.dispose();

  // 2. Rear Condenser Coil, Copper U-Bends, Spinning Fan & Drain Plug (Back-3/4 Hero Detail)
  const rearBayW = L.bodyW * 0.84;
  const rearBayH = L.bodyH * 0.78;
  const rearBayGeo = makeRecessedPanel(rearBayW, rearBayH, 0.034 * S, 0.024 * S, 0.024 * S, 0.006 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('ac_rear_condenser_bay', rearBayGeo, matDark));
  rearBay.position.set(0, L.bodyCenterY + 0.006 * S, L.rearZ - 0.005 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  // Condenser horizontal aluminum fin bars
  const finGeo = makeRoundedBox(rearBayW - 0.06 * S, 0.009 * S, 0.012 * S, 0.002 * S, 1, 2.5);
  for (let f = 0; f < 9; f++) {
    const fin = makeMesh(`ac_condenser_fin_${f + 1}`, finGeo, matMetal);
    const fy = L.bodyCenterY + 0.006 * S - rearBayH * 0.36 + f * (rearBayH * 0.09);
    fin.position.set(0, fy, L.rearZ - 0.009 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // Copper refrigerant U-bend return pipes on rear-left
  const rPipe = 0.0085 * S;
  for (let p = 0; p < 3; p++) {
    const py = L.bodyCenterY - 0.075 * S + p * 0.078 * S;
    const pipeGeo = makeTaperedTube([
      [-rearBayW * 0.42, py - 0.018 * S, L.rearZ + 0.002 * S],
      [-rearBayW * 0.44, py - 0.016 * S, L.rearZ - 0.018 * S],
      [-rearBayW * 0.44, py + 0.016 * S, L.rearZ - 0.018 * S],
      [-rearBayW * 0.42, py + 0.018 * S, L.rearZ + 0.002 * S]
    ], rPipe, 10, 8);
    const pipe = makeMesh(`ac_copper_ubend_${p + 1}`, pipeGeo, matCopper);
    animGroup.add(pipe);
    pipeGeo.dispose();
  }

  // Spinning rear condenser fan + guard ring
  const fanCenterX = rearBayW * 0.06;
  const fanCenterY = L.bodyCenterY + 0.006 * S;
  const fanPivot = markNamedPart(mountPivotAtLocal('fan_pivot', animGroup, [fanCenterX, fanCenterY, L.rearZ - 0.012 * S], {
    role: 'condenser_fan',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 160, spinAxis: 'z' }
  }));

  const rFanHub = 0.032 * S;
  const hubGeo = makeLatheProfile([
    [0, -0.012 * S], [rFanHub, -0.012 * S], [rFanHub * 0.85, 0.010 * S], [0, 0.014 * S]
  ], 12);
  const fanHub = makeMesh('ac_fan_hub', hubGeo, matDark);
  fanHub.rotation.x = -Math.PI / 2;
  fanPivot.add(fanHub);
  hubGeo.dispose();

  const bladeLen = Math.min(rearBayW, rearBayH) * 0.34;
  const bladeGeo = makeBeveledExtrude([
    [-0.014 * S, 0], [0.014 * S, 0], [0.028 * S, bladeLen * 0.72],
    [0.016 * S, bladeLen], [-0.016 * S, bladeLen], [-0.024 * S, bladeLen * 0.72]
  ], 0.006 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 });
  for (let b = 0; b < 5; b++) {
    const ang = (b / 5) * Math.PI * 2;
    const holder = new THREE.Group();
    holder.rotation.z = ang;
    const blade = makeMesh(`ac_fan_blade_${b + 1}`, bladeGeo, matMetal);
    blade.position.set(0, rFanHub * 0.75, 0);
    blade.rotation.y = 0.36;
    holder.add(blade);
    fanPivot.add(holder);
  }
  bladeGeo.dispose();

  const guardRing = makeMesh('ac_fan_guard_ring', new THREE.TorusGeometry(bladeLen + 0.022 * S, 0.0065 * S, 8, 24), matDark);
  guardRing.position.set(fanCenterX, fanCenterY, L.rearZ - 0.022 * S);
  animGroup.add(guardRing);

  // Brass condensate drain plug at rear bottom
  const rDrain = 0.011 * S;
  const drainGeo = makeLatheProfile([
    [0, 0], [rDrain * 1.4, 0], [rDrain * 1.4, 0.008 * S], [rDrain, 0.010 * S],
    [rDrain, 0.026 * S], [0, 0.026 * S]
  ], 10);
  const drainPlug = makeMesh('ac_drain_plug', drainGeo, matCopper);
  drainPlug.rotation.x = -Math.PI / 2;
  drainPlug.position.set(L.bodyW * 0.34, L.footH + 0.028 * S, L.rearZ - 0.004 * S);
  animGroup.add(drainPlug);
  drainGeo.dispose();

  // Rear spec nameplate decal on upper-right side wall
  mountSurfaceDecal('ac_spec_plate', sleeveMesh, matSpecDecal, [0.11 * S, 0.056 * S], {
    face: '-x',
    offsetUV: [0.08 * S, 0.11 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Coiled power cord + 3-prong plug exiting lower-right side
  const rCord = 0.0075 * S;
  const cordGeo = makeTaperedTube([
    [-L.bodyW * 0.5 + 0.008 * S, L.footH + 0.048 * S, L.frontCenterZ - 0.03 * S],
    [-L.bodyW * 0.5 - 0.032 * S, L.footH + 0.042 * S, L.frontCenterZ - 0.04 * S],
    [-L.bodyW * 0.5 - 0.048 * S, L.footH + 0.018 * S, L.frontCenterZ - 0.09 * S],
    [-L.bodyW * 0.5 - 0.038 * S, L.footH + 0.016 * S, L.frontCenterZ - 0.16 * S]
  ], rCord, 14, 8);
  const cordMesh = markNamedPart(makeMesh('ac_power_cord', cordGeo, matDark));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const plugBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.026 * S, 0.038 * S, 0.006 * S, 1, 2.6));
  const plugMesh = makeMesh('ac_power_plug', plugBodyGeo, matDark);
  plugMesh.position.set(-L.bodyW * 0.5 - 0.038 * S, L.footH + 0.016 * S, L.frontCenterZ - 0.178 * S);
  animGroup.add(plugMesh);
  plugBodyGeo.dispose();

  // 3. Front Upper Air-Discharge Bay & Oscillating Louver Flap (louver_pivot)
  const upperBayGeo = makeRecessedPanel(L.leftZoneW, L.upperBayH, 0.030 * S, 0.014 * S, 0.022 * S, 0.005 * S, { upAxis: '+z' });
  const upperBay = markNamedPart(makeMesh('ac_discharge_bay', upperBayGeo, matDark));
  upperBay.position.set(L.leftZoneX, L.upperBayY, L.frontZ - 0.006 * S);
  animGroup.add(upperBay);
  upperBayGeo.dispose();

  // Inner vertical air-guide vanes
  const vVaneGeo = makeRoundedBox(0.006 * S, L.upperBayH - 0.034 * S, 0.018 * S, 0.002 * S, 1, 2.4);
  for (let v = 0; v < 4; v++) {
    const vx = L.leftZoneX - L.leftZoneW * 0.30 + v * (L.leftZoneW * 0.20);
    const vane = makeMesh(`ac_guide_vane_${v + 1}`, vVaneGeo, matDark);
    vane.position.set(vx, L.upperBayY, L.frontZ - 0.008 * S);
    animGroup.add(vane);
  }
  vVaneGeo.dispose();

  // Subtle cool-air LED accent strip along top inner lip of discharge bay
  const ledStripGeo = makeRoundedBox(L.leftZoneW - 0.044 * S, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const ledStrip = makeMesh('ac_discharge_led_strip', ledStripGeo, matLed, false);
  ledStrip.position.set(L.leftZoneX, L.upperBayY + L.upperBayH * 0.36, L.frontZ - 0.004 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  // Hinged oscillating air-deflector louver (Zeroed Rest Pose -> offset group)
  const louverHingeY = L.upperBayY + L.upperBayH * 0.38;
  const louverPivot = markNamedPart(mountPivotAtLocal('louver_pivot', animGroup, [L.leftZoneX, louverHingeY, L.frontZ + 0.006 * S], {
    role: 'louver_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-52, 8] },
    defaultOpenRatio: openAmount
  }));
  const louverOffset = makeOffsetGroup(louverPivot, 'louver_open_offset', { rot: [L.louverOpenRad, 0, 0] });

  const flapH = L.upperBayH * 0.72;
  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leftZoneW - 0.032 * S, flapH, 0.014 * S, 0.005 * S, 1, 2.8));
  const flapMesh = markNamedPart(makeMesh('ac_louver_flap', flapGeo, matBody));
  flapMesh.position.set(0, -flapH * 0.46, 0.004 * S);
  louverOffset.add(flapMesh);
  flapGeo.dispose();

  const flapTrimGeo = makeRoundedBox(L.leftZoneW - 0.048 * S, 0.009 * S, 0.008 * S, 0.003 * S, 1, 2.6);
  const flapTrim = makeMesh('ac_louver_trim', flapTrimGeo, matMetal);
  flapTrim.position.set(0, -flapH * 0.82, 0.011 * S);
  louverOffset.add(flapTrim);
  flapTrimGeo.dispose();

  // Front brand badge above discharge bay
  mountSurfaceDecal('ac_brand_badge', fasciaMesh, matBadgeDecal, [0.115 * S, 0.028 * S], {
    face: '+z',
    offsetUV: [L.leftZoneX - L.leftZoneW * 0.28, L.frontH * 0.43],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Front Lower Return-Air Intake Bay & Slide-Out Washable Filter Drawer (drawer_filter_pivot)
  const lowerBayGeo = makeRecessedPanel(L.leftZoneW, L.lowerBayH, 0.030 * S, 0.014 * S, 0.024 * S, 0.005 * S, { upAxis: '+z' });
  const lowerBay = markNamedPart(makeMesh('ac_intake_bay', lowerBayGeo, matDark));
  lowerBay.position.set(L.leftZoneX, L.lowerBayY, L.frontZ - 0.006 * S);
  animGroup.add(lowerBay);
  lowerBayGeo.dispose();

  const drawerFilterPivot = markNamedPart(mountPivotAtLocal('drawer_filter_pivot', animGroup, [L.leftZoneX, L.lowerBayY, L.frontZ], {
    role: 'filter_drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.14 * S] },
    defaultOpenRatio: Math.max(0, (openAmount - 0.35) / 0.65)
  }));
  const drawerFilterOffset = makeOffsetGroup(drawerFilterPivot, 'drawer_filter_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, L.filterSlide]
  });

  // Inner washable mesh filter cassette behind intake grille
  const filterTrayW = L.leftZoneW - 0.036 * S;
  const filterTrayH = L.lowerBayH - 0.034 * S;
  const filterTrayD = 0.125 * S;
  const filterFrameGeo = makeRecessedPanel(filterTrayW, filterTrayH, filterTrayD, 0.014 * S, filterTrayD * 0.72, 0.004 * S, { upAxis: '+y' });
  const filterFrame = markNamedPart(makeMesh('ac_filter_cassette', filterFrameGeo, matMetal));
  filterFrame.position.set(0, 0, -filterTrayD * 0.5 + 0.004 * S);
  drawerFilterOffset.add(filterFrame);
  filterFrameGeo.dispose();

  // Front louvered intake panel + slats + finger pull handle
  const intakePanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leftZoneW - 0.026 * S, L.lowerBayH - 0.026 * S, 0.016 * S, 0.006 * S, 1, 2.6));
  const intakePanel = markNamedPart(makeMesh('ac_intake_grille_frame', intakePanelGeo, matBody));
  intakePanel.position.set(0, 0, 0.006 * S);
  drawerFilterOffset.add(intakePanel);
  intakePanelGeo.dispose();

  const intakeSlatGeo = makeRoundedBox(L.leftZoneW - 0.052 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.5);
  for (let i = 0; i < 6; i++) {
    const sy = -filterTrayH * 0.38 + i * (filterTrayH * 0.152);
    const slat = makeMesh(`ac_intake_slat_${i + 1}`, intakeSlatGeo, matDark);
    slat.position.set(0, sy, 0.013 * S);
    slat.rotation.x = 0.22;
    drawerFilterOffset.add(slat);
  }
  intakeSlatGeo.dispose();

  const pullTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.8));
  const pullTab = makeMesh('ac_filter_pull_tab', pullTabGeo, matMetal);
  pullTab.position.set(0, filterTrayH * 0.42, 0.016 * S);
  drawerFilterOffset.add(pullTab);
  pullTabGeo.dispose();

  // 5. Right Tactile Control Panel Pod (LED Display + Rotary Knobs + Buttons + Vent Lever)
  const ctrlBayH = L.frontH * 0.78;
  const ctrlBayGeo = makeRecessedPanel(L.ctrlZoneW, ctrlBayH, 0.028 * S, 0.014 * S, 0.016 * S, 0.005 * S, { upAxis: '+z' });
  const ctrlBay = markNamedPart(makeMesh('ac_control_pod', ctrlBayGeo, matDark));
  ctrlBay.position.set(L.ctrlZoneX, L.bodyCenterY + 0.004 * S, L.frontZ - 0.004 * S);
  animGroup.add(ctrlBay);
  ctrlBayGeo.dispose();

  // Digital temperature LED screen behind clear glass cover
  const screenW = L.ctrlZoneW - 0.036 * S;
  const screenH = ctrlBayH * 0.26;
  const screenY = L.bodyCenterY + ctrlBayH * 0.28;
  const screenBackingGeo = makeRoundedBox(screenW, screenH, 0.010 * S, 0.003 * S, 1, 2.4);
  const screenBacking = makeMesh('ac_display_backing', screenBackingGeo, matDark);
  screenBacking.position.set(L.ctrlZoneX, screenY, L.frontZ - 0.002 * S);
  animGroup.add(screenBacking);
  screenBackingGeo.dispose();

  mountSurfaceDecal('ac_led_display', screenBacking, matDisplayDecal, [screenW * 0.92, screenH * 0.88], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const screenGlassGeo = makeRoundedBox(screenW * 0.96, screenH * 0.94, 0.005 * S, 0.002 * S, 1, 2.4);
  const screenGlass = makeMesh('ac_display_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(L.ctrlZoneX, screenY, L.frontZ + 0.009 * S);
  animGroup.add(screenGlass);
  screenGlassGeo.dispose();

  // Two chunky tactile rotary dials (Mode & Temp)
  const rKnob = Math.min(L.ctrlZoneW * 0.24, 0.026 * S);
  const knobGeo = makeLatheProfile([
    [0, 0], [rKnob, 0], [rKnob, 0.012 * S], [rKnob * 0.86, 0.022 * S], [0, 0.024 * S]
  ], 16);
  const knobPointerGeo = makeRoundedBox(0.006 * S, rKnob * 0.85, 0.008 * S, 0.002 * S, 1, 2.5);
  const knobCols = [
    { name: 'mode', y: L.bodyCenterY + 0.012 * S, rotZ: -0.45 },
    { name: 'temp', y: L.bodyCenterY - 0.056 * S, rotZ: 0.55 }
  ];
  for (const kDef of knobCols) {
    const knobCollar = makeMesh(`ac_knob_collar_${kDef.name}`, new THREE.TorusGeometry(rKnob * 1.06, 0.004 * S, 8, 18), matMetal);
    knobCollar.position.set(L.ctrlZoneX, kDef.y, L.frontZ + 0.005 * S);
    animGroup.add(knobCollar);

    const knob = markNamedPart(makeMesh(`ac_knob_${kDef.name}`, knobGeo, matBody));
    knob.rotation.x = Math.PI / 2;
    knob.position.set(L.ctrlZoneX, kDef.y, L.frontZ + 0.004 * S);
    animGroup.add(knob);

    const ptr = makeMesh(`ac_knob_ptr_${kDef.name}`, knobPointerGeo, matDark);
    ptr.position.set(L.ctrlZoneX, kDef.y, L.frontZ + 0.026 * S);
    ptr.rotation.z = kDef.rotZ;
    animGroup.add(ptr);
  }
  knobGeo.dispose();
  knobPointerGeo.dispose();

  // Tactile push buttons + power indicator LED
  const btnGeo = makeRoundedBox(0.018 * S, 0.011 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  for (let bi = 0; bi < 3; bi++) {
    const bx = L.ctrlZoneX + (bi - 1) * (L.ctrlZoneW * 0.24);
    const btn = makeMesh(`ac_ctrl_btn_${bi + 1}`, btnGeo, bi === 0 ? matLeverTip : matMetal);
    btn.position.set(bx, L.bodyCenterY + ctrlBayH * 0.11, L.frontZ + 0.006 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const powerLed = makeMesh('ac_power_led', new THREE.SphereGeometry(0.0055 * S, 8, 6), matLed, false);
  powerLed.position.set(L.ctrlZoneX - L.ctrlZoneW * 0.24, L.bodyCenterY + ctrlBayH * 0.15, L.frontZ + 0.008 * S);
  animGroup.add(powerLed);

  // Fresh-Air Vent Lever (lever_pivot) at lower control pod
  const leverY = L.bodyCenterY - ctrlBayH * 0.34;
  const leverSlotGeo = makeRoundedBox(0.016 * S, 0.044 * S, 0.010 * S, 0.004 * S, 1, 2.4);
  const leverSlot = makeMesh('ac_vent_lever_slot', leverSlotGeo, matMetal);
  leverSlot.position.set(L.ctrlZoneX, leverY, L.frontZ + 0.002 * S);
  animGroup.add(leverSlot);
  leverSlotGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.ctrlZoneX, leverY, L.frontZ + 0.004 * S], {
    role: 'vent_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_tilt_offset', { rot: [L.leverTiltRad, 0, 0] });

  const leverStem = makeStrutBetween('ac_lever_stem', [0, 0, -0.004 * S], [0, 0, 0.028 * S], 0.0045 * S, matMetal, { embed: 0.003 * S, parent: leverOffset });
  const leverTipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const leverTip = makeMesh('ac_lever_knob', leverTipGeo, matLeverTip);
  leverTip.position.set(0, 0, 0.030 * S);
  leverOffset.add(leverTip);
  leverTipGeo.dispose();

  // 6. Optional Expandable Accordion Window Mounting Side Wings & Support Brackets
  let wingsGroup = null;
  if (L.hasWindowWings) {
    wingsGroup = new THREE.Group();
    wingsGroup.name = 'ac_window_wings';
    animGroup.add(wingsGroup);

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wingW + 0.016 * S, 0.022 * S, 0.028 * S, 0.005 * S, 1, 2.8));
    const outerJambGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, L.bodyH - 0.006 * S, 0.032 * S, 0.005 * S, 1, 2.8));
    const pleatGeo = makeRoundedBox(L.wingW / 5.4, L.bodyH - 0.036 * S, 0.014 * S, 0.003 * S, 1, 2.4);
    const screwGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const wingStartX = sx * (L.bodyW * 0.5 - 0.006 * S);
      const wingCenterX = sx * (L.bodyW * 0.5 + L.wingW * 0.5 - 0.004 * S);
      const wingOuterX = sx * (L.bodyW * 0.5 + L.wingW);

      const topRail = makeMesh(`ac_wing_top_rail_${tag}`, railGeo, matMetal);
      topRail.position.set(wingCenterX, L.footH + L.bodyH - 0.010 * S, L.sashZ);
      wingsGroup.add(topRail);

      const botRail = makeMesh(`ac_wing_bot_rail_${tag}`, railGeo, matMetal);
      botRail.position.set(wingCenterX, L.footH + 0.012 * S, L.sashZ);
      wingsGroup.add(botRail);

      const outerJamb = markNamedPart(makeMesh(`ac_wing_jamb_${tag}`, outerJambGeo, matMetal));
      outerJamb.position.set(wingOuterX, L.bodyCenterY, L.sashZ);
      wingsGroup.add(outerJamb);

      for (const sy of [L.bodyCenterY + L.bodyH * 0.34, L.bodyCenterY - L.bodyH * 0.34]) {
        const screw = makeMesh(`ac_wing_screw_${tag}_${sy > L.bodyCenterY ? 't' : 'b'}`, screwGeo, matDark);
        screw.position.set(wingOuterX, sy, L.sashZ + 0.017 * S);
        wingsGroup.add(screw);
      }

      // 5 pleated accordion bellows folds
      for (let p = 0; p < 5; p++) {
        const px = wingStartX + sx * ((p + 0.5) * (L.wingW / 5));
        const pleat = makeMesh(`ac_wing_pleat_${tag}_${p + 1}`, pleatGeo, matWing);
        pleat.position.set(px, L.bodyCenterY, L.sashZ);
        pleat.rotation.y = (p % 2 === 0 ? 1 : -1) * 0.38;
        wingsGroup.add(pleat);
      }

      // Heavy-duty steel under-sill support bracket under rear housing
      const brkX = sx * (L.bodyW * 0.36);
      const brkTopBar = makeStrutBetween(
        `ac_support_rail_${tag}`,
        [brkX, L.footH + 0.008 * S, L.sashZ],
        [brkX, L.footH + 0.008 * S, L.rearZ + 0.05 * S],
        0.009 * S, matMetal, { embed: 0.008 * S, parent: wingsGroup }
      );
      const brkWallDrop = makeStrutBetween(
        `ac_support_drop_${tag}`,
        [brkX, L.footH + 0.008 * S, L.sashZ],
        [brkX, L.footH * 0.35, L.sashZ],
        0.009 * S, matMetal, { embed: 0.006 * S, parent: wingsGroup }
      );
      if (brkTopBar && brkWallDrop) {
        brkTopBar.castShadow = true;
      }
    }

    railGeo.dispose();
    outerJambGeo.dispose();
    pleatGeo.dispose();
    screwGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.footH + L.bodyH + 0.014 * S, L.rearCenterZ + 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('wall_mount', animGroup, [0, L.bodyCenterY, L.sashZ], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['prop_small']
  });
  addSocket('vfx_exhaust', louverOffset, [0, -flapH * 0.45, 0.032 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider([sleeveMesh, fasciaMesh], {
    name: 'col_ac_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (wingsGroup) {
    addAutoCollider(wingsGroup, {
      name: 'col_ac_window_wings',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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