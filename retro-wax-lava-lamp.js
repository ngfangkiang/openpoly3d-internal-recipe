// Asset: retro_wax_lava_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Mid-century spun-metal hourglass lava lamp with suspended organic wax blobs,
// rotary dimmer dial, starlight vent ring, and braided fabric power cord.

export const meta = {
  id: 'retro_wax_lava_lamp',
  name: 'Retro Wax Lava Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'light_source', 'dimmer_control', 'customizable_colorway'],
  sceneTags: ['lamp', 'retro', 'lava_lamp', 'lighting', 'decor', 'mid_century', 'ambient'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top finial crown anchor for ambient status icons or small decorative toppers',
    interior_socket: 'Center of the liquid chamber for subtle rising bubble or glow VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'psychedelic_sunset',
      options: ['psychedelic_sunset', 'astro_chrome_cyan', 'copper_amber_70s', 'midnight_violet']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lampHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.64,
      step: 0.02
    },
    blobCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasStarlightBase: {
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Psychedelic Sunset Hero',
      values: {
        colorway: 'psychedelic_sunset',
        accentColor: '',
        lampHeight: 0.48,
        blobCount: 4,
        hasStarlightBase: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Chrome Desk',
      values: {
        colorway: 'astro_chrome_cyan',
        accentColor: '',
        lampHeight: 0.36,
        blobCount: 2,
        hasStarlightBase: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand 70s Copper Tower',
      values: {
        colorway: 'copper_amber_70s',
        accentColor: '',
        lampHeight: 0.64,
        blobCount: 6,
        hasStarlightBase: true,
        nightMode: false,
        scale: 1.35
      }
    },
    night_or_state: {
      label: 'Midnight Violet Glow',
      values: {
        colorway: 'midnight_violet',
        accentColor: '#FF3B6B',
        lampHeight: 0.50,
        blobCount: 5,
        hasStarlightBase: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Tall Minimal Astro',
      values: {
        colorway: 'astro_chrome_cyan',
        accentColor: '#00E5FF',
        lampHeight: 0.56,
        blobCount: 3,
        hasStarlightBase: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'retro_vinyl_turntable',
    'mid_century_desk_lamp',
    'vintage_cassette_boombox',
    'neon_desk_clock'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg, rand,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
    makeSmoothBlob, makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(
    options.colorway,
    ['psychedelic_sunset', 'astro_chrome_cyan', 'copper_amber_70s', 'midnight_violet'],
    'psychedelic_sunset'
  );
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lampHeight = clamp(options.lampHeight, 0.36, 0.64, 0.48);
  const blobCount = clampInt(options.blobCount, 2, 6, 4);
  const hasStarlightBase = options.hasStarlightBase !== undefined ? Boolean(options.hasStarlightBase) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.5, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    lampHeight,
    blobCount,
    hasStarlightBase,
    nightMode,
    scale: scaleVal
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
    psychedelic_sunset: {
      metal: '#C8A252',
      trim: '#E8C97A',
      glass: '#FFB870',
      wax: '#FF4B2B',
      rubber: '#2B2E36',
      cord: '#6E3B2E',
      badgeBg: '#2C1E18'
    },
    astro_chrome_cyan: {
      metal: '#B8C4D0',
      trim: '#DCE6F0',
      glass: '#8FD3F4',
      wax: '#00E5FF',
      rubber: '#262B33',
      cord: '#3A424E',
      badgeBg: '#1D2733'
    },
    copper_amber_70s: {
      metal: '#B86B43',
      trim: '#D99B52',
      glass: '#FFD27D',
      wax: '#FF8C1A',
      rubber: '#2D241E',
      cord: '#5A3A22',
      badgeBg: '#321E14'
    },
    midnight_violet: {
      metal: '#3E4254',
      trim: '#C9B3E6',
      glass: '#A47CF3',
      wax: '#FF3B9A',
      rubber: '#1E2028',
      cord: '#2F2A3D',
      badgeBg: '#1D1829'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.psychedelic_sunset;
  const waxHex = resolveHex(accentColor, pal.wax);

  const S = scaleVal;
  const H = lampHeight * S;
  const footH = 0.016 * S;
  const baseH = H * 0.30;
  const baseTopY = footH + baseH;
  const rBaseBot = H * 0.165;
  const rWaist = H * 0.088;
  const rCupRim = H * 0.128;
  const waistY = footH + baseH * 0.64;

  const glassBotY = baseTopY - 0.018 * S;
  const glassH = H * 0.56;
  const glassTopY = glassBotY + glassH;
  const rGlassBot = rCupRim * 0.89;
  const rGlassBelly = H * 0.146;
  const rGlassNeck = H * 0.072;
  const glassBellyY = glassBotY + glassH * 0.24;

  const capBotY = glassTopY - 0.016 * S;
  const capH = H * 0.155;
  const capTopY = capBotY + capH;
  const rCapBot = rGlassNeck + 0.007 * S;
  const rCapTop = H * 0.044;
  const finialH = 0.014 * S;

  const rCord = 0.0055 * S;
  const coreCenterY = glassBotY + glassH * 0.48;

  const L = strictLayout({
    S, H, footH, baseH, baseTopY, rBaseBot, rWaist, rCupRim, waistY,
    glassBotY, glassH, glassTopY, rGlassBot, rGlassBelly, rGlassNeck, glassBellyY,
    capBotY, capH, capTopY, rCapBot, rCapTop, finialH,
    rCord, coreCenterY, blobCount, hasStarlightBase
  });

  const evalGlassInnerR = (y) => {
    const t = Math.max(0, Math.min(1, (y - L.glassBotY) / L.glassH));
    let rOuter;
    if (t <= 0.24) {
      const u = t / 0.24;
      const ease = u * (2 - u);
      rOuter = L.rGlassBot + (L.rGlassBelly - L.rGlassBot) * ease;
    } else {
      const u = (t - 0.24) / 0.76;
      rOuter = L.rGlassBelly + (L.rGlassNeck - L.rGlassBelly) * u;
    }
    return Math.max(0.015 * S, rOuter - 0.008 * S);
  };

  const evalSkirtR = (y) => {
    const u = Math.max(0, Math.min(1, (y - L.footH) / (L.waistY - L.footH)));
    return L.rBaseBot + (L.rWaist - L.rBaseBot) * u;
  };

  const matMetalBase = makeMat('mat_lamp_metal', 'primary_surface', {
    color: pal.metal,
    roughness: Math.min(0.30, roleProfile.roughnessLadder.metal),
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_lamp_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.94
  });
  const matRubber = makeMat('mat_lamp_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matCord = makeMat('mat_lamp_cord', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth'
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.27,
    depthWrite: false,
    side: THREE.FrontSide,
    transparentLayer: 'outer',
    renderOrder: 12,
    clearcoat: 0.85,
    clearcoatRoughness: 0.08
  });
  const matWax = makeMat('mat_lava_wax', 'emissive_core', {
    color: waxHex,
    roughness: 0.16,
    metalness: 0.04,
    emissive: waxHex,
    emissiveIntensity: nightMode ? 1.42 : 0.42,
    dayEmissive: waxHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: waxHex,
    nightEmissiveIntensity: 1.42,
    nightUseAccent: true
  });
  const matBulbCore = makeMat('mat_bulb_core', 'emissive_core', {
    color: '#FFF2CC',
    roughness: 0.14,
    metalness: 0.05,
    emissive: '#FFD07A',
    emissiveIntensity: nightMode ? 1.65 : 0.55,
    dayEmissive: '#FFD07A',
    dayEmissiveIntensity: 0.55,
    nightEmissive: '#FFE299',
    nightEmissiveIntensity: 1.65
  });
  const matPilotLed = makeMat('mat_pilot_led', 'emissive_core', {
    color: waxHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: waxHex,
    emissiveIntensity: nightMode ? 1.50 : 0.28,
    dayEmissive: waxHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: waxHex,
    nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });
  const matCoil = makeMat('mat_heating_coil', 'metal_hardware', {
    color: '#6E7885',
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });

  registerMaterialEffect(matWax, { pulseHz: 0.35, pulseAmpRange: [0.88, 1.14] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.psychedelic_sunset;
    const wHex = rHex(applied.accentColor, p.wax);
    if (matByName.mat_lamp_metal) matByName.mat_lamp_metal.color.set(p.metal);
    if (matByName.mat_lamp_trim) matByName.mat_lamp_trim.color.set(p.trim);
    if (matByName.mat_lamp_rubber) matByName.mat_lamp_rubber.color.set(p.rubber);
    if (matByName.mat_lamp_cord) matByName.mat_lamp_cord.color.set(p.cord);
    if (matByName.mat_lamp_glass) matByName.mat_lamp_glass.color.set(p.glass);
    if (matByName.mat_lava_wax) {
      matByName.mat_lava_wax.color.set(wHex);
      setDayEmissive(matByName.mat_lava_wax, wHex, 0.42);
      setNightEmissive(matByName.mat_lava_wax, wHex, 1.42);
    }
    if (matByName.mat_bulb_core) {
      setDayEmissive(matByName.mat_bulb_core, '#FFD07A', 0.55);
      setNightEmissive(matByName.mat_bulb_core, '#FFE299', 1.65);
    }
    if (matByName.mat_pilot_led) {
      matByName.mat_pilot_led.color.set(wHex);
      setDayEmissive(matByName.mat_pilot_led, wHex, 0.28);
      setNightEmissive(matByName.mat_pilot_led, wHex, 1.50);
    }
  });

  const latheSeg = lodSeg(24, 16);

  // 1. Anti-slip rubber foot plinth
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rBaseBot * 0.96, 0],
    [L.rBaseBot * 1.01, L.footH * 0.35],
    [L.rBaseBot * 0.99, L.footH],
    [0, L.footH]
  ], latheSeg);
  const footMesh = markNamedPart(makeMesh('lamp_foot_pad', footGeo, matRubber));
  animGroup.add(footMesh);
  footGeo.dispose();

  // 2. Spun metal hourglass base
  const baseProfile = [
    [0, 0],
    [L.rBaseBot, 0],
    [L.rBaseBot * 0.985, L.baseH * 0.08],
    [L.rBaseBot * 0.84, L.baseH * 0.28],
    [L.rBaseBot * 0.66, L.baseH * 0.50],
    [L.rWaist, L.baseH * 0.64],
    [L.rWaist * 1.04, L.baseH * 0.72],
    [L.rCupRim * 0.94, L.baseH * 0.88],
    [L.rCupRim, L.baseH * 0.97],
    [L.rCupRim * 0.94, L.baseH],
    [L.rGlassBot * 0.92, L.baseH - 0.012 * S],
    [0, L.baseH - 0.012 * S]
  ];
  const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile(baseProfile, latheSeg));
  const baseMesh = markNamedPart(makeMesh('lamp_base_skirt', baseGeo, matMetalBase));
  baseMesh.position.set(0, L.footH, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Waist & cup rim decorative machined rings
  const waistRingGeo = new THREE.TorusGeometry(L.rWaist + 0.004 * S, 0.0055 * S, 8, latheSeg);
  waistRingGeo.rotateX(Math.PI / 2);
  const waistRing = markNamedPart(makeMesh('lamp_waist_ring', waistRingGeo, matTrim));
  waistRing.position.set(0, L.waistY, 0);
  animGroup.add(waistRing);
  waistRingGeo.dispose();

  const cupLipGeo = new THREE.TorusGeometry(L.rCupRim, 0.0052 * S, 8, latheSeg);
  cupLipGeo.rotateX(Math.PI / 2);
  const cupLip = markNamedPart(makeMesh('lamp_cup_lip', cupLipGeo, matTrim));
  cupLip.position.set(0, L.baseTopY - 0.002 * S, 0);
  animGroup.add(cupLip);
  cupLipGeo.dispose();

  // 3. Front retro brand badge decal
  const matBrandDecal = makeCanvasDecal('mat_lamp_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.trim;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ASTRO 68', w * 0.5, h * 0.42, w - 36);
    ctx2d.fillStyle = waxHex;
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('LAVA LUX', w * 0.5, h * 0.74, w - 40);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.25 });

  mountSurfaceDecal('base_brand_decal', baseMesh, matBrandDecal, [L.rBaseBot * 0.62, L.baseH * 0.20], {
    face: '+z',
    offsetUV: [0, -L.baseH * 0.22],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 4. Rotary dimmer dial + pilot LED (front-right skirt)
  const dialY = L.footH + L.baseH * 0.28;
  const rSkirtDial = evalSkirtR(dialY);
  const skirtSlopeRad = Math.atan2(L.rBaseBot - L.rWaist, L.waistY - L.footH);
  const dialAzRad = 0.56;
  const dialMount = makeGroup('dimmer_mount_group');
  dialMount.position.set(
    Math.sin(dialAzRad) * (rSkirtDial - 0.004 * S),
    dialY,
    Math.cos(dialAzRad) * (rSkirtDial - 0.004 * S)
  );
  dialMount.rotation.order = 'YXZ';
  dialMount.rotation.set(-skirtSlopeRad, dialAzRad, 0);
  animGroup.add(dialMount);

  const rDial = 0.015 * S;
  const bezelGeo = makeLatheProfile([
    [0, 0],
    [rDial * 1.28, 0],
    [rDial * 1.18, 0.008 * S],
    [0, 0.008 * S]
  ], 14);
  bezelGeo.rotateX(Math.PI / 2);
  const dialBezel = makeMesh('dimmer_bezel', bezelGeo, matRubber);
  dialMount.add(dialBezel);
  bezelGeo.dispose();

  const dimmerPivot = markNamedPart(mountPivotAtLocal('dimmer_dial_pivot', dialMount, [0, 0, 0.007 * S], {
    role: 'rotary_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-135, 135] }
  }));

  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rDial, 0],
    [rDial * 0.96, 0.014 * S],
    [rDial * 0.78, 0.017 * S],
    [0, 0.017 * S]
  ], 14));
  knobGeo.rotateX(Math.PI / 2);
  const knobMesh = makeMesh('dimmer_knob', knobGeo, matTrim);
  dimmerPivot.add(knobMesh);
  knobGeo.dispose();

  const tickGeo = makeRoundedBox(0.0032 * S, rDial * 0.65, 0.004 * S, 0.001 * S, 1, 2.8);
  const tickMesh = makeMesh('dimmer_tick', tickGeo, matRubber);
  tickMesh.position.set(0, rDial * 0.32, 0.016 * S);
  dimmerPivot.add(tickMesh);
  tickGeo.dispose();

  const ledBezelGeo = new THREE.CylinderGeometry(0.0062 * S, 0.0072 * S, 0.008 * S, 10);
  ledBezelGeo.rotateX(Math.PI / 2);
  const ledBezel = makeMesh('pilot_led_bezel', ledBezelGeo, matTrim);
  ledBezel.position.set(rDial * 1.65, 0.006 * S, 0.002 * S);
  dialMount.add(ledBezel);
  ledBezelGeo.dispose();

  const ledJewelGeo = makeFaceted(new THREE.OctahedronGeometry(0.0048 * S, 0));
  const ledJewel = makeMesh('pilot_led_jewel', ledJewelGeo, matPilotLed, false);
  ledJewel.position.set(rDial * 1.65, 0.006 * S, 0.0065 * S);
  dialMount.add(ledJewel);
  ledJewelGeo.dispose();

  // 5. Optional retro starlight pinhole vents around base skirt (structure knob)
  if (L.hasStarlightBase) {
    const starY = L.footH + L.baseH * 0.45;
    const rSkirtStar = evalSkirtR(starY);
    const starAnglesDeg = [72, 114, 156, 204, 246, 288];
    const starRingGeo = new THREE.TorusGeometry(0.0075 * S, 0.0022 * S, 6, 12);
    const starDotGeo = new THREE.SphereGeometry(0.0056 * S, 8, 6);

    for (const [idx, deg] of starAnglesDeg.entries()) {
      const rad = (deg * Math.PI) / 180;
      const sx = Math.sin(rad) * (rSkirtStar - 0.001 * S);
      const sz = Math.cos(rad) * (rSkirtStar - 0.001 * S);

      const starHolder = makeGroup(`starlight_port_${idx + 1}`);
      starHolder.position.set(sx, starY, sz);
      starHolder.rotation.order = 'YXZ';
      starHolder.rotation.set(-skirtSlopeRad, rad, 0);
      animGroup.add(starHolder);

      const ringM = makeMesh(`starlight_bezel_${idx + 1}`, starRingGeo, matTrim);
      ringM.position.set(0, 0, 0.0015 * S);
      starHolder.add(ringM);

      const dotM = makeMesh(`starlight_lens_${idx + 1}`, starDotGeo, matPilotLed, false);
      dotM.position.set(0, 0, 0.001 * S);
      starHolder.add(dotM);
    }
    starRingGeo.dispose();
    starDotGeo.dispose();
  }

  // 6. Internal heating coil & glowing halogen bulb core
  const coilPts = [];
  const coilSegs = 20;
  const rCoilRing = L.rGlassBot * 0.64;
  for (let i = 0; i < coilSegs; i++) {
    const a = (i / coilSegs) * Math.PI * 2;
    coilPts.push([Math.cos(a) * rCoilRing, L.glassBotY + 0.012 * S, Math.sin(a) * rCoilRing]);
  }
  const coilGeo = makeTaperedTube(coilPts, 0.0042 * S, 24, 6, { closed: true });
  const coilMesh = markNamedPart(makeMesh('lamp_heating_coil', coilGeo, matCoil));
  animGroup.add(coilMesh);
  coilGeo.dispose();

  const bulbGeo = makeLatheProfile([
    [0, 0],
    [L.rGlassBot * 0.34, 0],
    [L.rGlassBot * 0.36, 0.014 * S],
    [L.rGlassBot * 0.24, 0.028 * S],
    [0, 0.032 * S]
  ], 14);
  const bulbMesh = markNamedPart(makeMesh('lamp_bulb_core', bulbGeo, matBulbCore, false));
  bulbMesh.position.set(0, L.glassBotY + 0.004 * S, 0);
  animGroup.add(bulbMesh);
  bulbGeo.dispose();

  // 7. Molten wax pool + floating organic wax blobs inside core_pivot
  const waxPoolGeo = makeLatheProfile([
    [0, 0],
    [L.rGlassBot * 0.82, 0],
    [L.rGlassBot * 0.88, 0.016 * S],
    [L.rGlassBot * 0.72, 0.036 * S],
    [L.rGlassBot * 0.38, 0.048 * S],
    [0, 0.052 * S]
  ], 18);
  const waxPool = markNamedPart(makeMesh('wax_pool_base', waxPoolGeo, matWax, false));
  waxPool.position.set(0, L.glassBotY + 0.008 * S, 0);
  animGroup.add(waxPool);
  waxPoolGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.35 }
  }));

  // Hero rising teardrop metaball blob
  const heroWorldY = L.glassBotY + L.glassH * 0.34;
  const rHero = Math.min(evalGlassInnerR(heroWorldY) * 0.50, 0.036 * S);
  const heroBlobGeo = makeImplicitBlob([
    { pos: [0, -rHero * 0.65, 0], r: rHero * 1.02 },
    { pos: [rHero * 0.16, rHero * 0.28, rHero * 0.12], r: rHero * 0.78 },
    { pos: [-rHero * 0.10, rHero * 1.05, -rHero * 0.08], r: rHero * 0.50 }
  ], { resolution: lodSeg(18, 12), blend: rHero * 0.82, noiseAmp: 0.03, noiseFreq: 2.4, seed: 11 });
  const heroBlob = markNamedPart(makeMesh('wax_blob_hero', heroBlobGeo, matWax, false));
  heroBlob.position.set(-rHero * 0.12, heroWorldY - L.coreCenterY, rHero * 0.10);
  heroBlob.userData.allowFloat = true;
  corePivot.add(heroBlob);
  heroBlobGeo.dispose();

  // Secondary mid-upper stretched lava blob
  const midWorldY = L.glassBotY + L.glassH * 0.62;
  const rMid = Math.min(evalGlassInnerR(midWorldY) * 0.44, 0.028 * S);
  const midBlobGeo = makeImplicitBlob([
    { pos: [0, -rMid * 0.42, 0], r: rMid * 0.94 },
    { pos: [-rMid * 0.18, rMid * 0.52, rMid * 0.12], r: rMid * 0.68 }
  ], { resolution: lodSeg(14, 10), blend: rMid * 0.75, noiseAmp: 0.035, noiseFreq: 2.8, seed: 23 });
  const midBlob = markNamedPart(makeMesh('wax_blob_mid', midBlobGeo, matWax, false));
  midBlob.position.set(rMid * 0.45, midWorldY - L.coreCenterY, -rMid * 0.25);
  midBlob.userData.allowFloat = true;
  corePivot.add(midBlob);
  midBlobGeo.dispose();

  // Additional satellite blobs controlled by blobCount (3..6)
  const extraSpecs = [
    { fracY: 0.78, az: 2.35, rFrac: 0.34, radOff: 0.22, sY: 1.18, seed: 31 },
    { fracY: 0.46, az: -1.45, rFrac: 0.28, radOff: 0.42, sY: 1.24, seed: 43 },
    { fracY: 0.86, az: 0.65, rFrac: 0.26, radOff: 0.16, sY: 0.95, seed: 57 },
    { fracY: 0.22, az: 3.65, rFrac: 0.24, radOff: 0.48, sY: 1.12, seed: 67 }
  ];
  const extraCount = Math.max(0, L.blobCount - 2);
  for (let i = 0; i < extraCount && i < extraSpecs.length; i++) {
    const sp = extraSpecs[i];
    const wy = L.glassBotY + L.glassH * sp.fracY;
    const rInner = evalGlassInnerR(wy);
    const rSat = Math.min(rInner * sp.rFrac, 0.022 * S);
    const orbitR = Math.max(0, (rInner - rSat - 0.008 * S) * sp.radOff);
    const satGeo = makeSmoothBlob(rSat, {
      wSeg: 12, hSeg: 10, amp: 0.07, freq: 2.5, scaleX: 0.92, scaleY: sp.sY, scaleZ: 0.96, seed: sp.seed
    });
    const satMesh = makeMesh(`wax_blob_sat_${i + 1}`, satGeo, matWax, false);
    satMesh.position.set(Math.cos(sp.az) * orbitR, wy - L.coreCenterY, Math.sin(sp.az) * orbitR);
    satMesh.rotation.set((rand() - 0.5) * 0.18, sp.az, (rand() - 0.5) * 0.18);
    satMesh.userData.allowFloat = true;
    corePivot.add(satMesh);
    satGeo.dispose();
  }

  // 8. Tapered borosilicate glass bottle
  const glassProfile = [
    [0, 0],
    [L.rGlassBot, 0],
    [L.rGlassBot + (L.rGlassBelly - L.rGlassBot) * 0.62, L.glassH * 0.10],
    [L.rGlassBelly, L.glassH * 0.24],
    [L.rGlassBelly * 0.94, L.glassH * 0.38],
    [L.rGlassBelly * 0.78, L.glassH * 0.62],
    [L.rGlassBelly * 0.61, L.glassH * 0.84],
    [L.rGlassNeck, L.glassH],
    [0, L.glassH]
  ];
  const glassGeo = makeLatheProfile(glassProfile, latheSeg);
  const glassMesh = markNamedPart(makeMesh('lamp_glass_bottle', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.glassBotY, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 9. Spun metal top cap + collar + top-down vent detail + finial
  const capProfile = [
    [0, 0],
    [L.rCapBot, 0],
    [L.rCapBot * 0.98, L.capH * 0.12],
    [L.rCapBot * 0.84, L.capH * 0.45],
    [L.rCapTop * 1.12, L.capH * 0.86],
    [L.rCapTop, L.capH],
    [L.rCapTop * 0.72, L.capH + 0.002 * S],
    [0, L.capH + 0.002 * S]
  ];
  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile(capProfile, latheSeg));
  const capMesh = markNamedPart(makeMesh('lamp_top_cap', capGeo, matMetalBase));
  capMesh.position.set(0, L.capBotY, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const capCollarGeo = new THREE.TorusGeometry(L.rCapBot + 0.0015 * S, 0.0042 * S, 8, latheSeg);
  capCollarGeo.rotateX(Math.PI / 2);
  const capCollar = makeMesh('lamp_cap_collar', capCollarGeo, matTrim);
  capCollar.position.set(0, L.capBotY + 0.004 * S, 0);
  animGroup.add(capCollar);
  capCollarGeo.dispose();

  const ventRingGeo = new THREE.TorusGeometry(L.rCapTop * 0.76, 0.0032 * S, 6, 18);
  ventRingGeo.rotateX(Math.PI / 2);
  const ventRing = makeMesh('lamp_cap_vent_ring', ventRingGeo, matTrim);
  ventRing.position.set(0, L.capTopY + 0.003 * S, 0);
  animGroup.add(ventRing);
  ventRingGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCapTop * 0.44, 0],
    [L.rCapTop * 0.48, L.finialH * 0.45],
    [L.rCapTop * 0.30, L.finialH * 0.88],
    [0, L.finialH]
  ], 16));
  const finialMesh = markNamedPart(makeMesh('lamp_cap_finial', finialGeo, matTrim));
  finialMesh.position.set(0, L.capTopY + 0.001 * S, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  // 10. Rear strain-relief grommet + braided power cord + inline rocker switch (back_34 detail)
  const grommetY = L.footH + 0.012 * S;
  const rSkirtRear = evalSkirtR(grommetY);
  const grommetGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.010 * S, 0.010 * S],
    [0.0075 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 10);
  grommetGeo.rotateX(-Math.PI / 2);
  const grommetMesh = markNamedPart(makeMesh('rear_cord_grommet', grommetGeo, matRubber));
  grommetMesh.position.set(0, grommetY, -(rSkirtRear - 0.006 * S));
  animGroup.add(grommetMesh);
  grommetGeo.dispose();

  const cordStartZ = -(rSkirtRear + 0.012 * S);
  const cordPts = [
    [0, grommetY, cordStartZ + 0.008 * S],
    [0.012 * S, L.rCord + 0.006 * S, cordStartZ - 0.032 * S],
    [0.055 * S, L.rCord, cordStartZ - 0.068 * S],
    [0.115 * S, L.rCord, cordStartZ - 0.052 * S],
    [0.155 * S, L.rCord, cordStartZ + 0.010 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, L.rCord, 20, 8, { closed: false });
  const cordMesh = markNamedPart(makeMesh('power_cord_cable', cordGeo, matCord));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const switchGroup = makeGroup('inline_switch_group');
  switchGroup.position.set(0.115 * S, 0, cordStartZ - 0.052 * S);
  switchGroup.rotation.y = 0.72;
  animGroup.add(switchGroup);

  const swW = 0.024 * S;
  const swH = 0.016 * S;
  const swD = 0.054 * S;
  const swBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(swW, swH, swD, 0.004 * S, 1, 2.6));
  const swBox = markNamedPart(makeMesh('cord_switch_housing', swBoxGeo, matRubber));
  swBox.position.set(0, swH * 0.5, 0);
  switchGroup.add(swBox);
  swBoxGeo.dispose();

  const rockerGeo = bakeConvexEdgeHighlight(makeRoundedBox(swW * 0.54, 0.008 * S, swD * 0.36, 0.002 * S, 1, 2.4));
  const rockerMesh = makeMesh('cord_switch_rocker', rockerGeo, matTrim);
  rockerMesh.position.set(0, swH + 0.002 * S, 0);
  rockerMesh.rotation.x = nightMode ? -0.22 : 0.22;
  switchGroup.add(rockerMesh);
  rockerGeo.dispose();

  const screwGeo = new THREE.CylinderGeometry(0.0024 * S, 0.0024 * S, 0.002 * S, 6);
  for (const [sIdx, sz] of [-swD * 0.34, swD * 0.34].entries()) {
    const sc = makeMesh(`cord_switch_screw_${sIdx + 1}`, screwGeo, matTrim);
    sc.position.set(0, swH + 0.0008 * S, sz);
    switchGroup.add(sc);
  }
  screwGeo.dispose();

  // Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.capTopY + L.finialH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([footMesh, baseMesh, glassMesh, capMesh, finialMesh], {
    name: 'col_lamp_body',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(swBox, {
    name: 'col_cord_switch',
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