// Asset: glass_lava_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Mid-century spun-metal & borosilicate glass lava lamp with sculpted molten wax blobs and inline rotary dimmer.
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'glass_lava_lamp',
  name: 'Glass Lava Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_table', 'light_source', 'ambient_decor', 'customizable_colorway'],
  sceneTags: ['lamp', 'lava_lamp', 'lighting', 'retro', 'glass', 'interior', 'luminaire'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the glass vessel for ambient glow or status VFX',
    top_stack: 'Apex finial of the lamp cap for tiny charms or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'retro_sunset',
      options: ['retro_sunset', 'cyber_cyan', 'aurora_violet']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lampHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.78,
      step: 0.04
    },
    waxBlobCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasPowerCordAndSwitch: {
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
      max: 1.45,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Retro Sunset Lava Lamp',
      values: {
        colorway: 'retro_sunset',
        accentColor: '',
        lampHeight: 0.56,
        waxBlobCount: 4,
        hasPowerCordAndSwitch: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Desk Cyan Lamp',
      values: {
        colorway: 'cyber_cyan',
        accentColor: '',
        lampHeight: 0.42,
        waxBlobCount: 2,
        hasPowerCordAndSwitch: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Aurora Lounge Lamp',
      values: {
        colorway: 'aurora_violet',
        accentColor: '',
        lampHeight: 0.78,
        waxBlobCount: 6,
        hasPowerCordAndSwitch: true,
        nightMode: false,
        scale: 1.35
      }
    },
    night_or_state: {
      label: 'Midnight Magma Glow',
      values: {
        colorway: 'retro_sunset',
        accentColor: '#FF3B6B',
        lampHeight: 0.60,
        waxBlobCount: 5,
        hasPowerCordAndSwitch: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Tall Cordless Cyber Column',
      values: {
        colorway: 'cyber_cyan',
        accentColor: '#00E5FF',
        lampHeight: 0.72,
        waxBlobCount: 3,
        hasPowerCordAndSwitch: false,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'retro_rotary_desk_phone',
    'neon_table_sign',
    'vintage_vinyl_turntable',
    'brass_banker_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeImplicitBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['retro_sunset', 'cyber_cyan', 'aurora_violet'], 'retro_sunset');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lampHeight = clamp(options.lampHeight, 0.42, 0.78, 0.56);
  const waxBlobCount = clampInt(options.waxBlobCount, 2, 6, 4);
  const hasPowerCordAndSwitch = options.hasPowerCordAndSwitch !== undefined ? Boolean(options.hasPowerCordAndSwitch) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.45, 1.0);

  setAppliedOptions({
    colorway, accentColor, lampHeight, waxBlobCount, hasPowerCordAndSwitch, nightMode, scale: scaleVal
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
    retro_sunset: {
      metal: '#C2C9D2',
      brass: '#D4A24C',
      rubber: '#2B3038',
      glass: '#FFE6C8',
      wax: '#FF5A2C',
      heater: '#FF9E2C',
      cord: '#4A3628'
    },
    cyber_cyan: {
      metal: '#404856',
      brass: '#9FB0C4',
      rubber: '#232830',
      glass: '#B8ECFF',
      wax: '#00E5FF',
      heater: '#52F2FF',
      cord: '#2F3642'
    },
    aurora_violet: {
      metal: '#B8A9C9',
      brass: '#E2B45C',
      rubber: '#2C2636',
      glass: '#E6D4FF',
      wax: '#FF3B9A',
      heater: '#C96BFF',
      cord: '#3C2D4A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.retro_sunset;
  const waxHex = resolveHex(accentColor, pal.wax);
  const heaterHex = resolveHex(accentColor, pal.heater);

  const S = scaleVal;
  const totalH = lampHeight * S;
  const footH = 0.014 * S;
  const baseH = totalH * 0.27;
  const vesselH = totalH * 0.56;
  const capH = totalH - footH - baseH - vesselH;
  const rBaseBot = 0.088 * S;
  const rBaseWaist = 0.044 * S;
  const rBaseTop = 0.064 * S;
  const rVesselBelly = 0.078 * S;
  const rVesselNeck = 0.040 * S;
  const rCapTop = 0.024 * S;
  const baseTopY = footH + baseH;
  const vesselBotY = baseTopY - 0.010 * S;
  const vesselTopY = baseTopY + vesselH + 0.010 * S;
  const vesselMidY = baseTopY + vesselH * 0.50;
  const capBotY = baseTopY + vesselH;
  const capTopY = totalH;
  const rCord = 0.0055 * S;
  const dimmerW = 0.056 * S;
  const dimmerH = 0.024 * S;
  const dimmerD = 0.088 * S;

  const L = strictLayout({
    S,
    totalH,
    footH,
    baseH,
    vesselH,
    capH,
    rBaseBot,
    rBaseWaist,
    rBaseTop,
    rVesselBelly,
    rVesselNeck,
    rCapTop,
    baseTopY,
    vesselBotY,
    vesselTopY,
    vesselMidY,
    capBotY,
    capTopY,
    rCord,
    dimmerW,
    dimmerH,
    dimmerD,
    waxBlobCount,
    hasPowerCordAndSwitch
  });

  const matMetal = makeMat('mat_lamp_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_lamp_brass', 'secondary_trim', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_lamp_rubber', 'primary_surface', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matCord = makeMat('mat_lamp_cord', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide,
    transparentLayer: 'outer',
    renderOrder: 6
  });
  const matWax = makeMat('mat_lamp_wax', 'emissive_core', {
    color: waxHex,
    roughness: 0.18,
    metalness: 0.04,
    emissive: waxHex,
    emissiveIntensity: nightMode ? 1.30 : 0.24,
    dayEmissive: waxHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: waxHex,
    nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });
  const matHeater = makeMat('mat_lamp_heater', 'emissive_core', {
    color: heaterHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: heaterHex,
    emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: heaterHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: heaterHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.retro_sunset;
    const wHex = rHex(applied.accentColor, p.wax);
    const hHex = rHex(applied.accentColor, p.heater);
    if (matByName.mat_lamp_metal) matByName.mat_lamp_metal.color.set(p.metal);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_rubber) matByName.mat_lamp_rubber.color.set(p.rubber);
    if (matByName.mat_lamp_cord) matByName.mat_lamp_cord.color.set(p.cord);
    if (matByName.mat_lamp_glass) matByName.mat_lamp_glass.color.set(p.glass);
    if (matByName.mat_lamp_wax) {
      matByName.mat_lamp_wax.color.set(wHex);
      setDayEmissive(matByName.mat_lamp_wax, wHex, 0.24);
      setNightEmissive(matByName.mat_lamp_wax, wHex, 1.30);
    }
    if (matByName.mat_lamp_heater) {
      matByName.mat_lamp_heater.color.set(hHex);
      setDayEmissive(matByName.mat_lamp_heater, hHex, 0.32);
      setNightEmissive(matByName.mat_lamp_heater, hHex, 1.55);
    }
  });

  const radialSeg = lodSeg(28, 16);

  // 1. Matte Rubber Non-Slip Foot Pad
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rBaseBot * 0.94, 0],
    [L.rBaseBot * 0.98, L.footH * 0.45],
    [L.rBaseBot * 0.96, L.footH],
    [0, L.footH]
  ], radialSeg);
  const footMesh = markNamedPart(makeMesh('lamp_foot_pad', footGeo, matRubber));
  animGroup.add(footMesh);
  footGeo.dispose();

  // 2. Mid-Century Spun-Metal Hourglass Base
  const waistY = L.footH + L.baseH * 0.62;
  const baseGeo = makeLatheProfile([
    [0, L.footH - 0.002 * S],
    [L.rBaseBot, L.footH - 0.002 * S],
    [L.rBaseBot * 1.02, L.footH + L.baseH * 0.09],
    [L.rBaseBot * 0.88, L.footH + L.baseH * 0.22],
    [L.rBaseWaist * 1.20, L.footH + L.baseH * 0.46],
    [L.rBaseWaist, waistY],
    [L.rBaseTop * 0.88, L.footH + L.baseH * 0.82],
    [L.rBaseTop, L.baseTopY],
    [L.rBaseTop * 0.86, L.baseTopY + 0.004 * S],
    [0, L.baseTopY - 0.012 * S]
  ], radialSeg);
  const baseMesh = markNamedPart(makeMesh('lamp_base_body', baseGeo, matMetal));
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 3. Brass Waist Collar & Cradle Trim Rim
  const waistRingGeo = makeLatheProfile([
    [0, waistY - 0.009 * S],
    [L.rBaseWaist + 0.005 * S, waistY - 0.009 * S],
    [L.rBaseWaist + 0.008 * S, waistY],
    [L.rBaseWaist + 0.005 * S, waistY + 0.009 * S],
    [0, waistY + 0.009 * S]
  ], radialSeg);
  const waistRing = markNamedPart(makeMesh('lamp_waist_ring', waistRingGeo, matBrass));
  animGroup.add(waistRing);
  waistRingGeo.dispose();

  const cradleRimGeo = makeLatheProfile([
    [0, L.baseTopY - 0.010 * S],
    [L.rBaseTop + 0.004 * S, L.baseTopY - 0.010 * S],
    [L.rBaseTop + 0.007 * S, L.baseTopY],
    [L.rBaseTop + 0.002 * S, L.baseTopY + 0.008 * S],
    [0, L.baseTopY + 0.008 * S]
  ], radialSeg);
  const cradleRim = markNamedPart(makeMesh('lamp_cradle_rim', cradleRimGeo, matBrass));
  animGroup.add(cradleRim);
  cradleRimGeo.dispose();

  // 4. Radial Heat-Vent Louver Pips around Lower Base Skirt
  const ventGeo = makeRoundedBox(0.018 * S, 0.007 * S, 0.012 * S, 0.0025 * S, 1, 2.5);
  const ventY = L.footH + L.baseH * 0.14;
  const rVentRing = L.rBaseBot * 0.94;
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const vent = makeMesh(`lamp_base_vent_${i + 1}`, ventGeo, matRubber, false);
    vent.position.set(Math.sin(ang) * rVentRing, ventY, Math.cos(ang) * rVentRing);
    vent.rotation.y = ang;
    animGroup.add(vent);
  }
  ventGeo.dispose();

  // 5. Front Retro Escutcheon Nameplate + Decal
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.022 * S, 0.012 * S, 0.003 * S, 1, 2.4));
  const plateMesh = markNamedPart(makeMesh('lamp_front_badge_plate', plateGeo, matBrass));
  plateMesh.position.set(0, L.footH + L.baseH * 0.28, L.rBaseBot * 0.78);
  plateMesh.rotation.x = -0.34;
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_lamp_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E222A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ASTRO 68', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('lamp_front_badge_decal', plateMesh, matBadgeDecal, [0.040 * S, 0.016 * S], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: plateMesh
  });

  // 6. Internal Heater Bulb Dome, Heating Coil & Bottom Molten Wax Pool
  const heaterBulbGeo = makeLatheProfile([
    [0, L.baseTopY - 0.006 * S],
    [L.rBaseTop * 0.42, L.baseTopY - 0.006 * S],
    [L.rBaseTop * 0.40, L.baseTopY + 0.012 * S],
    [L.rBaseTop * 0.24, L.baseTopY + 0.026 * S],
    [0, L.baseTopY + 0.030 * S]
  ], lodSeg(16, 10));
  const heaterBulb = markNamedPart(makeMesh('lamp_heater_bulb', heaterBulbGeo, matHeater, false));
  animGroup.add(heaterBulb);
  heaterBulbGeo.dispose();

  const coilPts = [];
  const rCoil = L.rBaseTop * 0.56;
  for (let i = 0; i <= 18; i++) {
    const t = i / 18;
    const ang = t * Math.PI * 2;
    coilPts.push([Math.cos(ang) * rCoil, L.baseTopY + 0.008 * S + Math.sin(ang * 6) * 0.002 * S, Math.sin(ang) * rCoil]);
  }
  const coilGeo = makeTaperedTube(coilPts, 0.0032 * S, lodSeg(24, 14), 6, { closed: true });
  const coilMesh = markNamedPart(makeMesh('lamp_heater_coil', coilGeo, matBrass, false));
  animGroup.add(coilMesh);
  coilGeo.dispose();

  const waxPoolH = L.vesselH * 0.14;
  const waxPoolGeo = makeLatheProfile([
    [0, L.baseTopY + 0.002 * S],
    [L.rBaseTop * 0.78, L.baseTopY + 0.004 * S],
    [L.rVesselBelly * 0.76, L.baseTopY + waxPoolH * 0.55],
    [L.rVesselBelly * 0.64, L.baseTopY + waxPoolH * 0.92],
    [L.rVesselBelly * 0.36, L.baseTopY + waxPoolH * 1.12],
    [0, L.baseTopY + waxPoolH * 1.18]
  ], lodSeg(20, 12));
  const waxPool = markNamedPart(makeMesh('lamp_wax_pool', waxPoolGeo, matWax, false));
  animGroup.add(waxPool);
  waxPoolGeo.dispose();

  // 7. Sculpted Floating Molten Wax Blobs (1 Hero Implicit Pinching Pair + N-1 Buoyant Globules)
  const evalVesselInnerR = (fracY) => {
    if (fracY < 0.24) {
      const t = fracY / 0.24;
      return (L.rBaseTop * 0.86 + (L.rVesselBelly - L.rBaseTop * 0.86) * t) - 0.008 * S;
    }
    const t = (fracY - 0.24) / 0.76;
    return (L.rVesselBelly + (L.rVesselNeck - L.rVesselBelly) * t) - 0.008 * S;
  };

  const heroBlobY = L.baseTopY + L.vesselH * 0.42;
  const rHero = 0.024 * S;
  const heroImplicitGeo = makeImplicitBlob([
    { pos: [0, -0.022 * S, 0], r: rHero * 1.05 },
    { pos: [0.004 * S, 0.004 * S, 0.003 * S], r: rHero * 0.72 },
    { pos: [-0.003 * S, 0.028 * S, -0.002 * S], r: rHero * 0.92 }
  ], { resolution: 18, blend: 0.016 * S, noiseAmp: 0.002 * S, noiseFreq: 8.0, seed: 11 });
  const heroBlob = markNamedPart(makeMesh('lamp_wax_blob_1', heroImplicitGeo, matWax, false));
  heroBlob.position.set(0.004 * S, heroBlobY, 0.003 * S);
  heroBlob.userData.allowFloat = true;
  animGroup.add(heroBlob);
  heroImplicitGeo.dispose();

  const blobSlots = [
    { fracY: 0.68, ang: 0.6, rFrac: 0.34, rMul: 0.92, sy: 1.24 },
    { fracY: 0.26, ang: 2.5, rFrac: 0.42, rMul: 1.08, sy: 0.86 },
    { fracY: 0.80, ang: 4.3, rFrac: 0.26, rMul: 0.76, sy: 1.15 },
    { fracY: 0.54, ang: 3.7, rFrac: 0.44, rMul: 0.82, sy: 1.32 },
    { fracY: 0.34, ang: 5.4, rFrac: 0.46, rMul: 0.74, sy: 0.92 }
  ];

  for (let i = 1; i < L.waxBlobCount; i++) {
    const slot = blobSlots[(i - 1) % blobSlots.length];
    const rLimit = evalVesselInnerR(slot.fracY);
    const rBlob = Math.min(0.019 * S * slot.rMul, rLimit * 0.56);
    const orbitR = Math.max(0, (rLimit - rBlob - 0.004 * S) * slot.rFrac);
    const blobGeo = makeSmoothBlob(rBlob, {
      wSeg: 14,
      hSeg: 10,
      amp: 0.14,
      freq: 2.4,
      scaleX: 0.96,
      scaleY: slot.sy,
      scaleZ: 0.92,
      seed: 21 + i * 7
    });
    const blob = markNamedPart(makeMesh(`lamp_wax_blob_${i + 1}`, blobGeo, matWax, false));
    blob.position.set(
      Math.cos(slot.ang) * orbitR,
      L.baseTopY + L.vesselH * slot.fracY,
      Math.sin(slot.ang) * orbitR
    );
    blob.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI, (rand() - 0.5) * 0.25);
    blob.userData.allowFloat = true;
    animGroup.add(blob);
    blobGeo.dispose();
  }

  // 8. Tapered Borosilicate Glass Rocket Vessel (Outer Translucent Shell)
  const glassGeo = makeLatheProfile([
    [0, L.vesselBotY],
    [L.rBaseTop * 0.90, L.vesselBotY],
    [L.rBaseTop * 0.96, L.baseTopY + L.vesselH * 0.04],
    [L.rVesselBelly, L.baseTopY + L.vesselH * 0.24],
    [L.rVesselBelly * 0.96, L.baseTopY + L.vesselH * 0.34],
    [L.rVesselBelly * 0.78, L.baseTopY + L.vesselH * 0.62],
    [L.rVesselNeck * 1.12, L.baseTopY + L.vesselH * 0.90],
    [L.rVesselNeck, L.vesselTopY],
    [0, L.vesselTopY]
  ], radialSeg);
  const glassMesh = markNamedPart(makeMesh('lamp_glass_vessel', glassGeo, matGlass, false));
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 9. Spun-Metal Rocket Cap, Brass Collar & Finial Crown
  const capCollarGeo = makeLatheProfile([
    [0, L.capBotY - 0.008 * S],
    [L.rVesselNeck + 0.004 * S, L.capBotY - 0.008 * S],
    [L.rVesselNeck + 0.007 * S, L.capBotY],
    [L.rVesselNeck + 0.004 * S, L.capBotY + 0.008 * S],
    [0, L.capBotY + 0.008 * S]
  ], radialSeg);
  const capCollar = markNamedPart(makeMesh('lamp_cap_collar', capCollarGeo, matBrass));
  animGroup.add(capCollar);
  capCollarGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, L.capBotY],
    [L.rVesselNeck + 0.003 * S, L.capBotY],
    [L.rVesselNeck * 0.92, L.capBotY + L.capH * 0.34],
    [L.rCapTop * 1.18, L.capBotY + L.capH * 0.76],
    [L.rCapTop, L.capTopY - 0.012 * S],
    [L.rCapTop * 0.72, L.capTopY - 0.008 * S],
    [0, L.capTopY - 0.010 * S]
  ], radialSeg);
  const capMesh = markNamedPart(makeMesh('lamp_top_cap', capGeo, matMetal));
  animGroup.add(capMesh);
  capGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, L.capTopY - 0.014 * S],
    [L.rCapTop * 0.56, L.capTopY - 0.014 * S],
    [L.rCapTop * 0.64, L.capTopY - 0.005 * S],
    [L.rCapTop * 0.42, L.capTopY],
    [0, L.capTopY + 0.002 * S]
  ], lodSeg(18, 12));
  const finialMesh = markNamedPart(makeMesh('lamp_cap_finial', finialGeo, matBrass));
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const capVentGeo = makeRoundedBox(0.007 * S, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.2);
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const rCv = L.rCapTop * 0.86;
    const cv = makeMesh(`lamp_cap_vent_${i + 1}`, capVentGeo, matRubber, false);
    cv.position.set(Math.sin(ang) * rCv, L.capTopY - 0.012 * S, Math.cos(ang) * rCv);
    cv.rotation.y = ang;
    animGroup.add(cv);
  }
  capVentGeo.dispose();

  // 10. Optional Rear Braided Power Cord, Strain-Relief Grommet & Inline Rotary Dimmer Switch
  const colliderTargets = [footMesh, baseMesh, glassMesh, capMesh, finialMesh];
  if (L.hasPowerCordAndSwitch) {
    const grommetGeo = makeLatheProfile([
      [0, 0],
      [0.012 * S, 0],
      [0.010 * S, 0.014 * S],
      [0.0075 * S, 0.022 * S],
      [0, 0.022 * S]
    ], lodSeg(12, 8));
    const grommet = markNamedPart(makeMesh('lamp_cord_grommet', grommetGeo, matRubber));
    grommet.rotation.x = -Math.PI * 0.5;
    grommet.position.set(0, L.footH + 0.014 * S, -L.rBaseBot * 0.90);
    animGroup.add(grommet);
    grommetGeo.dispose();

    const dimmerX = L.rBaseBot + 0.072 * S;
    const dimmerZ = -L.rBaseBot * 0.72;
    const cordPts = [
      [0, L.footH + 0.014 * S, -L.rBaseBot * 0.92],
      [0.004 * S, L.footH + 0.008 * S, -L.rBaseBot * 1.24],
      [L.rBaseBot * 0.58, L.rCord, -L.rBaseBot * 1.30],
      [dimmerX - 0.012 * S, L.rCord, dimmerZ - L.dimmerD * 0.52],
      [dimmerX, L.dimmerH * 0.45, dimmerZ - L.dimmerD * 0.40]
    ];
    const cordGeo = makeTaperedTube(cordPts, L.rCord, lodSeg(22, 12), 8);
    const cordMesh = markNamedPart(makeMesh('lamp_power_cord', cordGeo, matCord));
    animGroup.add(cordMesh);
    cordGeo.dispose();

    const dimmerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dimmerW, L.dimmerH, L.dimmerD, 0.006 * S, 2, 2.3));
    const dimmerMesh = markNamedPart(makeMesh('lamp_dimmer_box', dimmerGeo, matRubber));
    dimmerMesh.position.set(dimmerX, L.dimmerH * 0.5, dimmerZ);
    animGroup.add(dimmerMesh);
    dimmerGeo.dispose();

    const knobGeo = makeLatheProfile([
      [0, 0],
      [0.016 * S, 0],
      [0.017 * S, 0.005 * S],
      [0.015 * S, 0.014 * S],
      [0.012 * S, 0.016 * S],
      [0, 0.016 * S]
    ], lodSeg(16, 10));
    const knobMesh = markNamedPart(makeMesh('lamp_dimmer_knob', knobGeo, matBrass));
    knobMesh.position.set(dimmerX, L.dimmerH - 0.002 * S, dimmerZ + 0.006 * S);
    animGroup.add(knobMesh);
    knobGeo.dispose();

    const matDialDecal = makeCanvasDecal('mat_lamp_dimmer_dial', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#252A34';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#FFF6E5';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.5);
      ctx2d.lineTo(w * 0.5, h * 0.16);
      ctx2d.stroke();
    }, { width: 128, height: 128, roughness: 0.28, metalness: 0.20, clipCircle: true });
    mountSurfaceDecal('lamp_dimmer_dial_decal', knobMesh, matDialDecal, [0.022 * S, 0.022 * S], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.003 * S,
      parent: knobMesh
    });

    const ledGeo = new THREE.SphereGeometry(0.0036 * S, 8, 6);
    const ledMesh = makeMesh('lamp_dimmer_led', ledGeo, matHeater, false);
    ledMesh.position.set(dimmerX, L.dimmerH + 0.001 * S, dimmerZ - 0.024 * S);
    animGroup.add(ledMesh);
    ledGeo.dispose();

    const tailPts = [
      [dimmerX, L.dimmerH * 0.45, dimmerZ + L.dimmerD * 0.42],
      [dimmerX + 0.008 * S, L.rCord, dimmerZ + L.dimmerD * 0.72],
      [dimmerX + 0.026 * S, L.rCord, dimmerZ + L.dimmerD * 1.05]
    ];
    const tailGeo = makeTaperedTube(tailPts, L.rCord, lodSeg(12, 8), 8);
    const tailMesh = makeMesh('lamp_cord_tail', tailGeo, matCord);
    animGroup.add(tailMesh);
    tailGeo.dispose();

    const plugGeo = makeRoundedBox(0.024 * S, 0.018 * S, 0.032 * S, 0.004 * S, 1, 2.4);
    const plugMesh = markNamedPart(makeMesh('lamp_power_plug', plugGeo, matRubber));
    plugMesh.position.set(dimmerX + 0.032 * S, 0.009 * S, dimmerZ + L.dimmerD * 1.18);
    plugMesh.rotation.y = 0.28;
    animGroup.add(plugMesh);
    plugGeo.dispose();

    const prongGeo = makeRoundedBox(0.0025 * S, 0.006 * S, 0.014 * S, 0.0008 * S, 1, 2.0);
    for (const sx of [-1, 1]) {
      const prong = makeMesh(`lamp_plug_prong_${sx > 0 ? 'l' : 'r'}`, prongGeo, matBrass, false);
      prong.position.set(sx * 0.0055 * S, 0, 0.020 * S);
      plugMesh.add(prong);
    }
    prongGeo.dispose();

    addAutoCollider(dimmerMesh, {
      name: 'col_lamp_dimmer',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  // Sockets & Primary Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.vesselMidY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.capTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(colliderTargets, {
    name: 'col_lava_lamp_body',
    type: 'capsule',
    axis: 'y',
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