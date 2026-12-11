// Asset: retro_lava_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Blueprint: Retro atomic-age spun-metal lava lamp with borosilicate glass vessel, rising glowing wax blobs, dimmer dial, optional rocket fins, and rear braided cord.

export const meta = {
  id: 'retro_lava_lamp',
  name: 'Retro Lava Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'light_source', 'dimmer_control', 'customizable_colorway'],
  sceneTags: ['lamp', 'lava_lamp', 'lighting', 'retro', 'tabletop', 'cozy', 'neon', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the glass vessel for subtle heat-shimmer or ambient glow VFX',
    top_stack: 'Crown finial apex of the lamp cap for small decorative toppers or status icons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunset_magenta',
      options: ['sunset_magenta', 'cosmic_cyan', 'emerald_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lampHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.40,
      max: 0.72,
      step: 0.02
    },
    blobCount: {
      type: 'integer',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasRocketFins: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Retro Sunset Lava Lamp',
      values: {
        colorway: 'sunset_magenta',
        accentColor: '',
        lampHeight: 0.54,
        blobCount: 5,
        hasRocketFins: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Desk Lava Lamp',
      values: {
        colorway: 'cosmic_cyan',
        accentColor: '',
        lampHeight: 0.40,
        blobCount: 3,
        hasRocketFins: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Atomic Lava Lamp',
      values: {
        colorway: 'emerald_gold',
        accentColor: '',
        lampHeight: 0.72,
        blobCount: 7,
        hasRocketFins: true,
        nightMode: false,
        scale: 1.30
      }
    },
    night_or_state: {
      label: 'Midnight Neon Glow',
      values: {
        colorway: 'cosmic_cyan',
        accentColor: '#FF3B6B',
        lampHeight: 0.56,
        blobCount: 6,
        hasRocketFins: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Sleek Studio Cylinder',
      values: {
        colorway: 'emerald_gold',
        accentColor: '#FF9E2C',
        lampHeight: 0.62,
        blobCount: 4,
        hasRocketFins: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'retro_desk_lamp',
    'vintage_vinyl_turntable',
    'neon_tabletop_sign',
    'midcentury_side_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeImplicitBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunset_magenta', 'cosmic_cyan', 'emerald_gold'], 'sunset_magenta');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lampHeight = clamp(options.lampHeight, 0.40, 0.72, 0.54);
  const blobCount = clampInt(options.blobCount, 3, 7, 5);
  const hasRocketFins = options.hasRocketFins !== undefined ? Boolean(options.hasRocketFins) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, lampHeight, blobCount, hasRocketFins, nightMode, scale: scaleVal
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
    sunset_magenta: {
      metal: '#C8CFD8',
      trim: '#D4A24C',
      housing: '#3B3F4C',
      rubber: '#2B2E35',
      glassTint: '#FFB6C8',
      wax: '#FF3B6B',
      bulb: '#FF9E2C'
    },
    cosmic_cyan: {
      metal: '#3C4759',
      trim: '#B8C4D0',
      housing: '#262D38',
      rubber: '#232730',
      glassTint: '#8FD3F4',
      wax: '#00E5FF',
      bulb: '#64B5F6'
    },
    emerald_gold: {
      metal: '#2E6F5E',
      trim: '#D4A24C',
      housing: '#243D36',
      rubber: '#2A2F2D',
      glassTint: '#A5F0C5',
      wax: '#FF9E2C',
      bulb: '#FFD166'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sunset_magenta;
  const waxHex = resolveHex(accentColor, pal.wax);

  const S = scaleVal;
  const totalH = lampHeight * S;
  const footH = 0.014 * S;
  const baseH = totalH * 0.29;
  const glassH = totalH * 0.54;
  const capH = totalH - footH - baseH - glassH;
  const baseTopY = footH + baseH;
  const glassTopY = baseTopY + glassH;
  const glassMidY = baseTopY + glassH * 0.5;

  const rBaseBot = totalH * 0.168;
  const rFoot = rBaseBot * 0.96;
  const rWaist = totalH * 0.088;
  const rCollar = totalH * 0.126;
  const rGlassBot = rCollar * 0.91;
  const rGlassBelly = totalH * 0.146;
  const rGlassNeck = totalH * 0.078;
  const rCapBot = rGlassNeck * 1.07;
  const rCapTop = totalH * 0.048;
  const rFinial = totalH * 0.022;
  const rCord = 0.0065 * S;
  const switchW = 0.058 * S;
  const switchH = 0.044 * S;
  const switchD = 0.030 * S;
  const smoothK = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, totalH, footH, baseH, glassH, capH, baseTopY, glassTopY, glassMidY,
    rBaseBot, rFoot, rWaist, rCollar, rGlassBot, rGlassBelly, rGlassNeck,
    rCapBot, rCapTop, rFinial, rCord, switchW, switchH, switchD, smoothK,
    blobCount, hasRocketFins
  });

  const matMetal = makeMat('mat_lamp_metal', 'primary_surface', {
    color: pal.metal, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88,
    aoAxis: 'y', aoBottom: 0.78, aoTop: 1.04
  });
  const matTrim = makeMat('mat_lamp_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matHousing = makeMat('mat_lamp_housing', 'secondary_trim', {
    color: pal.housing, roughness: 0.66, metalness: 0.08
  });
  const matRubber = makeMat('mat_lamp_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: pal.glassTint, roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false,
    side: THREE.FrontSide, renderOrder: 20, transparentLayer: 'outer'
  });
  const matWax = makeMat('mat_lamp_wax', 'emissive_core', {
    color: waxHex, roughness: 0.22, metalness: 0.04,
    emissive: waxHex, emissiveIntensity: nightMode ? 1.35 : 0.32,
    dayEmissive: waxHex, dayEmissiveIntensity: 0.32,
    nightEmissive: waxHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matBulb = makeMat('mat_lamp_bulb', 'emissive_core', {
    color: pal.bulb, roughness: 0.14, metalness: 0.06,
    emissive: pal.bulb, emissiveIntensity: nightMode ? 1.55 : 0.26,
    dayEmissive: pal.bulb, dayEmissiveIntensity: 0.26,
    nightEmissive: pal.bulb, nightEmissiveIntensity: 1.55
  });
  const matLed = makeMat('mat_lamp_led', 'emissive_core', {
    color: waxHex, roughness: 0.12, metalness: 0.10,
    emissive: waxHex, emissiveIntensity: nightMode ? 1.50 : 0.22,
    dayEmissive: waxHex, dayEmissiveIntensity: 0.22,
    nightEmissive: waxHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  const matBadgeDecal = makeCanvasDecal('mat_lamp_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ASTRO', w * 0.5, h * 0.38, w - 34);
    ctx2d.fillStyle = '#E0E6EE';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('LAVA · 1968', w * 0.5, h * 0.72, w - 34);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.35, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunset_magenta;
    const wHex = rHex(applied.accentColor, p.wax);
    if (matByName.mat_lamp_metal) matByName.mat_lamp_metal.color.set(p.metal);
    if (matByName.mat_lamp_trim) matByName.mat_lamp_trim.color.set(p.trim);
    if (matByName.mat_lamp_housing) matByName.mat_lamp_housing.color.set(p.housing);
    if (matByName.mat_lamp_rubber) matByName.mat_lamp_rubber.color.set(p.rubber);
    if (matByName.mat_lamp_glass) matByName.mat_lamp_glass.color.set(p.glassTint);
    if (matByName.mat_lamp_wax) {
      matByName.mat_lamp_wax.color.set(wHex);
      setDayEmissive(matByName.mat_lamp_wax, wHex, 0.32);
      setNightEmissive(matByName.mat_lamp_wax, wHex, 1.35);
    }
    if (matByName.mat_lamp_bulb) {
      matByName.mat_lamp_bulb.color.set(p.bulb);
      setDayEmissive(matByName.mat_lamp_bulb, p.bulb, 0.26);
      setNightEmissive(matByName.mat_lamp_bulb, p.bulb, 1.55);
    }
    if (matByName.mat_lamp_led) {
      matByName.mat_lamp_led.color.set(wHex);
      setDayEmissive(matByName.mat_lamp_led, wHex, 0.22);
      setNightEmissive(matByName.mat_lamp_led, wHex, 1.50);
    }
  });

  const latheSegs = lodSeg(26, 16);
  const baseGroup = makeGroup('lamp_base_assembly');
  animGroup.add(baseGroup);

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.98, 0],
    [L.rFoot, L.footH * 0.42],
    [L.rFoot * 0.97, L.footH],
    [0, L.footH]
  ], latheSegs);
  const footMesh = markNamedPart(makeMesh('lamp_rubber_foot', footGeo, matRubber));
  baseGroup.add(footMesh);
  footGeo.dispose();

  const baseGeo = makeLatheProfile([
    [0, L.footH - 0.002 * S],
    [L.rBaseBot, L.footH - 0.002 * S],
    [L.rBaseBot * 0.99, L.footH + L.baseH * 0.10],
    [L.rBaseBot * 0.86, L.footH + L.baseH * 0.28],
    [L.rWaist * 1.12, L.footH + L.baseH * 0.56],
    [L.rWaist, L.footH + L.baseH * 0.72],
    [L.rCollar * 0.96, L.footH + L.baseH * 0.88],
    [L.rCollar, L.baseTopY],
    [L.rCollar * 0.88, L.baseTopY + 0.004 * S],
    [0, L.baseTopY + 0.004 * S]
  ], latheSegs);
  const baseMesh = markNamedPart(makeMesh('lamp_spun_base', baseGeo, matMetal));
  baseGroup.add(baseMesh);
  baseGeo.dispose();

  const waistRingGeo = new THREE.TorusGeometry(L.rWaist + 0.004 * S, 0.0075 * S, 8, latheSegs);
  const waistRing = markNamedPart(makeMesh('lamp_waist_ring', waistRingGeo, matTrim));
  waistRing.rotation.x = Math.PI * 0.5;
  waistRing.position.set(0, L.footH + L.baseH * 0.72, 0);
  baseGroup.add(waistRing);
  waistRingGeo.dispose();

  const collarRingGeo = new THREE.TorusGeometry(L.rCollar + 0.002 * S, 0.0085 * S, 8, latheSegs);
  const collarRing = markNamedPart(makeMesh('lamp_collar_ring', collarRingGeo, matTrim));
  collarRing.rotation.x = Math.PI * 0.5;
  collarRing.position.set(0, L.baseTopY - 0.002 * S, 0);
  baseGroup.add(collarRing);
  collarRingGeo.dispose();

  const rimRivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rv = makeMesh(`lamp_base_rivet_${i + 1}`, rimRivetGeo, matTrim);
    rv.position.set(Math.sin(ang) * (L.rBaseBot * 0.94), L.footH + L.baseH * 0.14, Math.cos(ang) * (L.rBaseBot * 0.94));
    baseGroup.add(rv);
  }
  rimRivetGeo.dispose();

  const switchZ = L.rBaseBot * 0.84;
  const switchY = L.footH + L.baseH * 0.25;
  const switchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.switchW, L.switchH, L.switchD, 0.006 * S, 2, L.smoothK));
  const switchMesh = markNamedPart(makeMesh('lamp_switch_housing', switchGeo, matHousing));
  switchMesh.position.set(0, switchY, switchZ);
  baseGroup.add(switchMesh);
  switchGeo.dispose();

  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.switchW * 0.86, 0.022 * S, 0.008 * S, 0.0025 * S, 1, 2.8));
  const badgePlate = markNamedPart(makeMesh('lamp_front_badge_plate', badgePlateGeo, matTrim));
  badgePlate.position.set(0, L.footH + L.baseH * 0.56, L.rWaist * 1.09);
  badgePlate.rotation.x = -0.18;
  baseGroup.add(badgePlate);
  badgePlateGeo.dispose();

  mountSurfaceDecal('lamp_brand_decal', badgePlate, matBadgeDecal, [L.switchW * 0.78, 0.018 * S], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: badgePlate
  });

  const dimmerPivot = markNamedPart(mountPivotAtLocal('dimmer_knob_pivot', baseGroup, [
    -L.switchW * 0.14, switchY, switchZ + L.switchD * 0.5 + 0.003 * S
  ], {
    role: 'rotary_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-135, 135] }
  }));
  const dimmerOffset = makeOffsetGroup(dimmerPivot, 'dimmer_knob_offset', { rot: [0, 0, nightMode ? -0.85 : 0.45] });
  const knobGeo = makeLatheProfile([
    [0, 0],
    [0.0135 * S, 0],
    [0.0135 * S, 0.011 * S],
    [0.011 * S, 0.014 * S],
    [0, 0.014 * S]
  ], lodSeg(14, 10));
  const knobMesh = markNamedPart(makeMesh('lamp_dimmer_dial', knobGeo, matTrim));
  knobMesh.rotation.x = Math.PI * 0.5;
  dimmerOffset.add(knobMesh);
  knobGeo.dispose();

  const knobMarkerGeo = makeRoundedBox(0.0032 * S, 0.009 * S, 0.004 * S, 0.001 * S, 1, 2.5);
  const knobMarker = makeMesh('lamp_dimmer_pointer', knobMarkerGeo, matHousing);
  knobMarker.position.set(0, 0.0045 * S, 0.0135 * S);
  dimmerOffset.add(knobMarker);
  knobMarkerGeo.dispose();

  const ledBezelGeo = new THREE.TorusGeometry(0.0062 * S, 0.0018 * S, 6, 12);
  const ledBezel = makeMesh('lamp_power_led_bezel', ledBezelGeo, matTrim);
  ledBezel.position.set(L.switchW * 0.24, switchY, switchZ + L.switchD * 0.5 + 0.001 * S);
  baseGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.0052 * S, 10, 8);
  const ledMesh = markNamedPart(makeMesh('lamp_power_led', ledGeo, matLed, false));
  ledMesh.position.set(L.switchW * 0.24, switchY, switchZ + L.switchD * 0.5 + 0.002 * S);
  baseGroup.add(ledMesh);
  ledGeo.dispose();

  if (L.hasRocketFins) {
    const finPts = [
      [0, 0],
      [0.064 * S, -0.010 * S],
      [0.072 * S, 0.022 * S],
      [0.044 * S, L.baseH * 0.58],
      [0.012 * S, L.baseH * 0.88],
      [-0.014 * S, L.baseH * 0.80],
      [-0.014 * S, 0.010 * S]
    ];
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.014 * S, 0.0035 * S, {
      axis: 'x',
      cornerRadius: 0.006 * S,
      bevelSegments: 2
    }));
    const finShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.016 * S, 0.024 * S, 0.004 * S, 1, 2.6));
    const finAngles = [Math.PI * 0.34, Math.PI, -Math.PI * 0.34];
    for (let fi = 0; fi < finAngles.length; fi++) {
      const ang = finAngles[fi];
      const finHolder = makeGroup(`lamp_rocket_fin_mount_${fi + 1}`);
      finHolder.rotation.y = ang;
      baseGroup.add(finHolder);

      const finMesh = markNamedPart(makeMesh(`lamp_rocket_fin_${fi + 1}`, finGeo, matTrim));
      finMesh.position.set(0, L.footH + 0.012 * S, L.rBaseBot * 0.78);
      finHolder.add(finMesh);

      const shoeMesh = makeMesh(`lamp_rocket_fin_shoe_${fi + 1}`, finShoeGeo, matRubber);
      shoeMesh.position.set(0, L.footH * 0.65, L.rBaseBot * 0.78 + 0.062 * S);
      finHolder.add(shoeMesh);
    }
    finGeo.dispose();
    finShoeGeo.dispose();
  }

  const grommetGeo = makeLatheProfile([
    [0, 0],
    [0.013 * S, 0],
    [0.011 * S, 0.014 * S],
    [0.0085 * S, 0.020 * S],
    [0, 0.020 * S]
  ], 12);
  const grommet = markNamedPart(makeMesh('lamp_cord_grommet', grommetGeo, matRubber));
  grommet.rotation.x = -Math.PI * 0.5;
  grommet.position.set(0.026 * S, L.footH + L.baseH * 0.19, -L.rBaseBot * 0.88);
  baseGroup.add(grommet);
  grommetGeo.dispose();

  const cordPts = [
    [0.026 * S, L.footH + L.baseH * 0.19, -L.rBaseBot * 0.86],
    [0.030 * S, L.footH + L.baseH * 0.15, -L.rBaseBot * 1.12],
    [0.048 * S, L.rCord + 0.003 * S, -L.rBaseBot * 1.32],
    [0.082 * S, L.rCord + 0.001 * S, -L.rBaseBot * 1.18],
    [0.108 * S, L.rCord + 0.001 * S, -L.rBaseBot * 0.86]
  ];
  const cordGeo = makeTaperedTube(cordPts, L.rCord, lodSeg(16, 10), 8, { capEnds: true });
  const cordMesh = markNamedPart(makeMesh('lamp_power_cord', cordGeo, matRubber));
  baseGroup.add(cordMesh);
  cordGeo.dispose();

  const inlineSwitchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.018 * S, 0.046 * S, 0.004 * S, 1, 2.5));
  const inlineSwitch = markNamedPart(makeMesh('lamp_inline_switch', inlineSwitchGeo, matHousing));
  inlineSwitch.position.set(0.095 * S, 0.0095 * S, -L.rBaseBot * 1.02);
  inlineSwitch.rotation.y = 0.58;
  baseGroup.add(inlineSwitch);
  inlineSwitchGeo.dispose();

  const inlineWheelGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.005 * S, 10);
  const inlineWheel = makeMesh('lamp_inline_wheel', inlineWheelGeo, matTrim);
  inlineWheel.rotation.z = Math.PI * 0.5;
  inlineWheel.position.set(0.095 * S, 0.018 * S, -L.rBaseBot * 1.02);
  baseGroup.add(inlineWheel);
  inlineWheelGeo.dispose();

  const vesselGroup = makeGroup('lamp_vessel_assembly');
  animGroup.add(vesselGroup);

  const bulbLensGeo = makeLatheProfile([
    [0, L.baseTopY - 0.002 * S],
    [L.rGlassBot * 0.72, L.baseTopY - 0.002 * S],
    [L.rGlassBot * 0.64, L.baseTopY + 0.012 * S],
    [L.rGlassBot * 0.34, L.baseTopY + 0.019 * S],
    [0, L.baseTopY + 0.021 * S]
  ], lodSeg(18, 12));
  const bulbLens = markNamedPart(makeMesh('lamp_bulb_diffuser', bulbLensGeo, matBulb, false));
  vesselGroup.add(bulbLens);
  bulbLensGeo.dispose();

  const coilGeo = new THREE.TorusGeometry(L.rGlassBot * 0.74, 0.0055 * S, 8, lodSeg(18, 12));
  const coilMesh = makeMesh('lamp_heating_coil', coilGeo, matTrim);
  coilMesh.rotation.x = Math.PI * 0.5;
  coilMesh.position.set(0, L.baseTopY + 0.010 * S, 0);
  vesselGroup.add(coilMesh);
  coilGeo.dispose();

  const waxPoolGeo = makeLatheProfile([
    [0, L.baseTopY + 0.008 * S],
    [L.rGlassBot * 0.84, L.baseTopY + 0.010 * S],
    [L.rGlassBelly * 0.76, L.baseTopY + L.glassH * 0.12],
    [L.rGlassBelly * 0.58, L.baseTopY + L.glassH * 0.20],
    [L.rGlassBelly * 0.24, L.baseTopY + L.glassH * 0.24],
    [0, L.baseTopY + L.glassH * 0.25]
  ], lodSeg(18, 12));
  const waxPool = markNamedPart(makeMesh('lamp_wax_reservoir', waxPoolGeo, matWax, false));
  vesselGroup.add(waxPool);
  waxPoolGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', vesselGroup, [0, L.glassMidY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 3.5, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.35 }
  }));

  const heroBlobGeo = makeImplicitBlob([
    { pos: [0, -L.glassH * 0.10, 0.004 * S], r: L.rGlassBelly * 0.44 },
    { pos: [0.010 * S, L.glassH * 0.05, -0.006 * S], r: L.rGlassBelly * 0.34 },
    { pos: [-0.008 * S, L.glassH * 0.16, 0.008 * S], r: L.rGlassBelly * 0.26 }
  ], { resolution: 18, blend: 0.042 * S, noiseAmp: 0.003 * S, noiseFreq: 4.5, seed: 11 });
  const heroBlob = markNamedPart(makeMesh('lamp_wax_hero_column', heroBlobGeo, matWax, false));
  heroBlob.userData.allowFloat = true;
  corePivot.add(heroBlob);
  heroBlobGeo.dispose();

  const blobSpecs = [
    { x: -0.030, y: -0.02, z: 0.022, r: 0.22, sx: 1.05, sy: 1.25, sz: 0.98, seed: 21 },
    { x: 0.028, y: 0.18, z: -0.018, r: 0.19, sx: 0.96, sy: 1.32, sz: 1.02, seed: 31 },
    { x: -0.018, y: 0.28, z: -0.020, r: 0.16, sx: 1.12, sy: 0.94, sz: 1.06, seed: 41 },
    { x: 0.024, y: -0.14, z: 0.024, r: 0.17, sx: 1.08, sy: 1.16, sz: 0.95, seed: 51 },
    { x: -0.022, y: 0.09, z: -0.024, r: 0.14, sx: 0.94, sy: 1.28, sz: 1.04, seed: 61 },
    { x: 0.014, y: 0.34, z: 0.014, r: 0.13, sx: 1.10, sy: 0.88, sz: 1.08, seed: 71 },
    { x: -0.010, y: -0.20, z: -0.016, r: 0.15, sx: 1.15, sy: 0.92, sz: 1.02, seed: 81 }
  ];
  for (let bi = 0; bi < L.blobCount; bi++) {
    const sp = blobSpecs[bi];
    const bGeo = makeSmoothBlob(L.rGlassBelly * sp.r, {
      wSeg: 12,
      hSeg: 9,
      amp: 0.11,
      freq: 2.6,
      scaleX: sp.sx,
      scaleY: sp.sy,
      scaleZ: sp.sz,
      seed: sp.seed
    });
    const bMesh = makeMesh(`lamp_wax_blob_${bi + 1}`, bGeo, matWax, false);
    bMesh.position.set(sp.x * S, L.glassH * sp.y, sp.z * S);
    bMesh.userData.allowFloat = true;
    corePivot.add(bMesh);
    bGeo.dispose();
  }

  const glassGeo = makeLatheProfile([
    [0, L.baseTopY - 0.006 * S],
    [L.rGlassBot, L.baseTopY - 0.006 * S],
    [L.rGlassBelly * 0.94, L.baseTopY + L.glassH * 0.14],
    [L.rGlassBelly, L.baseTopY + L.glassH * 0.28],
    [L.rGlassBelly * 0.92, L.baseTopY + L.glassH * 0.50],
    [L.rGlassBelly * 0.74, L.baseTopY + L.glassH * 0.76],
    [L.rGlassNeck, L.glassTopY + 0.008 * S],
    [0, L.glassTopY + 0.008 * S]
  ], latheSegs);
  const glassMesh = markNamedPart(makeMesh('lamp_glass_vessel', glassGeo, matGlass, false));
  vesselGroup.add(glassMesh);
  glassGeo.dispose();

  const neckRingGeo = new THREE.TorusGeometry(L.rCapBot + 0.001 * S, 0.0065 * S, 8, latheSegs);
  const neckRing = markNamedPart(makeMesh('lamp_neck_trim_ring', neckRingGeo, matTrim));
  neckRing.rotation.x = Math.PI * 0.5;
  neckRing.position.set(0, L.glassTopY + 0.002 * S, 0);
  vesselGroup.add(neckRing);
  neckRingGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, L.glassTopY - 0.004 * S],
    [L.rCapBot, L.glassTopY - 0.004 * S],
    [L.rCapBot * 0.96, L.glassTopY + L.capH * 0.24],
    [L.rCapTop * 1.18, L.glassTopY + L.capH * 0.72],
    [L.rCapTop, L.totalH - 0.014 * S],
    [L.rCapTop * 0.84, L.totalH - 0.010 * S],
    [0, L.totalH - 0.010 * S]
  ], latheSegs);
  const capMesh = markNamedPart(makeMesh('lamp_metal_cap', capGeo, matMetal));
  vesselGroup.add(capMesh);
  capGeo.dispose();

  const crownRingGeo = new THREE.TorusGeometry(L.rCapTop * 0.88, 0.0045 * S, 8, lodSeg(18, 12));
  const crownRing = markNamedPart(makeMesh('lamp_cap_crown_ring', crownRingGeo, matTrim));
  crownRing.rotation.x = Math.PI * 0.5;
  crownRing.position.set(0, L.totalH - 0.012 * S, 0);
  vesselGroup.add(crownRing);
  crownRingGeo.dispose();

  const ventStudGeo = makeRoundedBox(0.005 * S, 0.006 * S, 0.011 * S, 0.0015 * S, 1, 2.4);
  for (let vi = 0; vi < 6; vi++) {
    const vang = (vi / 6) * Math.PI * 2;
    const vent = makeMesh(`lamp_cap_vent_${vi + 1}`, ventStudGeo, matHousing);
    vent.position.set(
      Math.sin(vang) * (L.rCapTop * 0.62),
      L.totalH - 0.011 * S,
      Math.cos(vang) * (L.rCapTop * 0.62)
    );
    vent.rotation.y = vang;
    vesselGroup.add(vent);
  }
  ventStudGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, L.totalH - 0.012 * S],
    [L.rFinial * 0.65, L.totalH - 0.012 * S],
    [L.rFinial, L.totalH - 0.005 * S],
    [L.rFinial * 0.72, L.totalH],
    [0, L.totalH]
  ], lodSeg(14, 10));
  const finialMesh = markNamedPart(makeMesh('lamp_cap_finial', finialGeo, matTrim));
  vesselGroup.add(finialMesh);
  finialGeo.dispose();

  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(baseGroup, {
    name: 'col_lamp_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(vesselGroup, {
    name: 'col_lamp_vessel',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}