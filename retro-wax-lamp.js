// Asset: retro_wax_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Mid-century tapered molten wax motion lamp with glowing glass vessel,
// sculpted floating wax blobs, front rotary dimmer plinth, and optional braided cord switch.

export const meta = {
  id: 'retro_wax_lamp',
  name: 'Retro Wax Lamp',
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
  affordances: ['placeable_tabletop', 'toggleable_light', 'ambient_luminaire', 'customizable_colorway'],
  sceneTags: ['lamp', 'wax_lamp', 'lava_lamp', 'lighting', 'retro', 'tabletop', 'luminaire'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of molten wax chamber for ambient heat glow or sparkle VFX',
    top_stack: 'Top finial apex for subtle rising heat shimmer or status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunset_amber',
      options: ['sunset_amber', 'cosmic_magenta', 'ocean_cyan']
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
      max: 0.62,
      step: 0.02
    },
    waxBlobCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasCordSwitch: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sunset Amber Wax Lamp',
      values: { colorway: 'sunset_amber', accentColor: '', lampHeight: 0.48, waxBlobCount: 5, hasCordSwitch: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Desk Wax Lamp',
      values: { colorway: 'ocean_cyan', accentColor: '', lampHeight: 0.36, waxBlobCount: 3, hasCordSwitch: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Tall Lounge Wax Tower',
      values: { colorway: 'cosmic_magenta', accentColor: '', lampHeight: 0.62, waxBlobCount: 7, hasCordSwitch: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Glow Wax Lamp',
      values: { colorway: 'sunset_amber', accentColor: '#FF5E1A', lampHeight: 0.50, waxBlobCount: 6, hasCordSwitch: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Cordless Studio Column',
      values: { colorway: 'ocean_cyan', accentColor: '#00E5FF', lampHeight: 0.54, waxBlobCount: 4, hasCordSwitch: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_brass_desk_lamp',
    'neon_tube_bar_sign',
    'glass_oil_lantern',
    'ceramic_table_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunset_amber', 'cosmic_magenta', 'ocean_cyan'], 'sunset_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lampHeight = clamp(options.lampHeight, 0.36, 0.62, 0.48);
  const waxBlobCount = clampInt(options.waxBlobCount, 3, 7, 5);
  const hasCordSwitch = options.hasCordSwitch !== undefined ? Boolean(options.hasCordSwitch) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, lampHeight, waxBlobCount, hasCordSwitch, nightMode, scale: scaleVal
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
    sunset_amber:   { base: '#D4A24C', trim: '#4A3A2E', accent: '#E8BC66', wax: '#FF8424', bulb: '#FFD166', glass: '#FFE4BC', switchCap: '#C93B4B' },
    cosmic_magenta: { base: '#B8C4D0', trim: '#3A414A', accent: '#D6E0EA', wax: '#FF3B6B', bulb: '#FF8AB5', glass: '#DFC5FA', switchCap: '#FF3B6B' },
    ocean_cyan:     { base: '#5B8EA6', trim: '#2B3B48', accent: '#B8C4D0', wax: '#00D8F5', bulb: '#9BF6FF', glass: '#AEE8F8', switchCap: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.sunset_amber;
  const waxHex = resolveHex(accentColor, pal.wax);
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const totalH = lampHeight * S;
  const footH = 0.014 * S;
  const baseH = totalH * 0.29;
  const baseTopY = footH + baseH;
  const vesselH = totalH * 0.54;
  const vesselBotY = baseTopY - 0.012 * S;
  const vesselTopY = vesselBotY + vesselH;
  const capH = totalH - vesselTopY + 0.010 * S;

  const rBaseBot = 0.088 * S;
  const rWaist = 0.044 * S;
  const rCupRim = 0.068 * S;
  const rGlassBelly = 0.074 * S;
  const rGlassTop = 0.040 * S;
  const rCapTop = 0.026 * S;
  const rCord = 0.0045 * S;
  const switchW = 0.036 * S;
  const switchH = 0.020 * S;
  const switchD = 0.064 * S;

  const L = strictLayout({
    S, totalH, footH, baseH, baseTopY, vesselH, vesselBotY, vesselTopY, capH,
    rBaseBot, rWaist, rCupRim, rGlassBelly, rGlassTop, rCapTop, rCord,
    switchW, switchH, switchD, waxBlobCount, hasCordSwitch
  });

  const matRubber = makeMat('mat_lamp_rubber', 'secondary_trim', {
    color: '#2E333B', roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matBase = makeMat('mat_lamp_base', 'primary_surface', {
    color: pal.base, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_lamp_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_lamp_accent', 'metal_hardware', {
    color: pal.accent, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSwitchCap = makeMat('mat_switch_cap', 'cloth_accent', {
    color: pal.switchCap, roughness: 0.44, metalness: 0.06
  });
  const matWax = makeMat('mat_wax_blob', 'emissive_core', {
    color: waxHex, roughness: 0.24, metalness: 0.04,
    emissive: waxHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
    dayEmissive: waxHex, dayEmissiveIntensity: 0.28,
    nightEmissive: waxHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matBulb = makeMat('mat_bulb_core', 'emissive_core', {
    color: bulbHex, roughness: 0.14, metalness: 0.08,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.38,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false,
    side: THREE.FrontSide, renderOrder: 10, transparentLayer: 'outer'
  });

  const matBadgeDecal = makeCanvasDecal('mat_lamp_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A231E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7E3B5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ASTRO WAX', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.28 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunset_amber;
    const wHex = rHex(applied.accentColor, p.wax);
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_lamp_base) matByName.mat_lamp_base.color.set(p.base);
    if (matByName.mat_lamp_trim) matByName.mat_lamp_trim.color.set(p.trim);
    if (matByName.mat_lamp_accent) matByName.mat_lamp_accent.color.set(p.accent);
    if (matByName.mat_switch_cap) matByName.mat_switch_cap.color.set(p.switchCap);
    if (matByName.mat_lamp_glass) matByName.mat_lamp_glass.color.set(p.glass);
    if (matByName.mat_wax_blob) {
      matByName.mat_wax_blob.color.set(wHex);
      setDayEmissive(matByName.mat_wax_blob, wHex, 0.28);
      setNightEmissive(matByName.mat_wax_blob, wHex, 1.35);
    }
    if (matByName.mat_bulb_core) {
      matByName.mat_bulb_core.color.set(bHex);
      setDayEmissive(matByName.mat_bulb_core, bHex, 0.38);
      setNightEmissive(matByName.mat_bulb_core, bHex, 1.65);
    }
  });

  const radialSeg = lodSeg(26, 16);

  // 1. Rubber foot pad & 4 corner bumpers
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rBaseBot * 0.96, 0],
    [L.rBaseBot * 1.02, L.footH * 0.45],
    [L.rBaseBot * 0.98, L.footH],
    [0, L.footH]
  ], radialSeg);
  const footMesh = markNamedPart(makeMesh('lamp_foot_pad', footGeo, matRubber));
  animGroup.add(footMesh);
  footGeo.dispose();

  const bumperGeo = makeRoundedBox(0.022 * S, 0.010 * S, 0.022 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const bumper = makeMesh(`lamp_bumper_${i + 1}`, bumperGeo, matTrim);
    bumper.position.set(Math.cos(ang) * L.rBaseBot * 0.91, L.footH * 0.55, Math.sin(ang) * L.rBaseBot * 0.91);
    bumper.rotation.y = -ang;
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  // 2. Sculpted hourglass tapered metal base
  const baseProfile = [
    [0, L.footH - 0.004 * S],
    [L.rBaseBot * 0.97, L.footH - 0.004 * S],
    [L.rBaseBot, L.footH + L.baseH * 0.08],
    [L.rBaseBot * 0.84, L.footH + L.baseH * 0.34],
    [L.rWaist * 1.12, L.footH + L.baseH * 0.58],
    [L.rWaist, L.footH + L.baseH * 0.70],
    [L.rCupRim * 0.92, L.footH + L.baseH * 0.86],
    [L.rCupRim, L.baseTopY],
    [L.rCupRim * 0.88, L.baseTopY + 0.004 * S],
    [0, L.baseTopY - 0.010 * S]
  ];
  const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile(baseProfile, radialSeg));
  const baseMesh = markNamedPart(makeMesh('lamp_base_body', baseGeo, matBase));
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Secondary collars on base waist & cup lip
  const waistCollarGeo = new THREE.TorusGeometry(L.rWaist + 0.004 * S, 0.0065 * S, 10, radialSeg);
  const waistCollar = markNamedPart(makeMesh('lamp_waist_collar', waistCollarGeo, matBrass));
  waistCollar.rotation.x = Math.PI * 0.5;
  waistCollar.position.y = L.footH + L.baseH * 0.69;
  animGroup.add(waistCollar);
  waistCollarGeo.dispose();

  const cupRimGeo = new THREE.TorusGeometry(L.rCupRim + 0.002 * S, 0.0055 * S, 10, radialSeg);
  const cupRim = markNamedPart(makeMesh('lamp_cup_rim', cupRimGeo, matTrim));
  cupRim.rotation.x = Math.PI * 0.5;
  cupRim.position.y = L.baseTopY;
  animGroup.add(cupRim);
  cupRimGeo.dispose();

  // Rear & side cooling louver vents on lower base
  const ventGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.5));
  const ventAngles = [Math.PI * 0.62, Math.PI, -Math.PI * 0.62];
  for (let i = 0; i < ventAngles.length; i++) {
    const a = ventAngles[i];
    const ventY = L.footH + L.baseH * 0.24;
    const rAtVent = L.rBaseBot * 0.88;
    const vent = makeMesh(`lamp_vent_${i + 1}`, ventGeo, matTrim);
    vent.position.set(Math.sin(a) * rAtVent, ventY, Math.cos(a) * rAtVent);
    vent.rotation.y = a;
    animGroup.add(vent);
  }
  ventGeo.dispose();

  // Front control plinth (+Z) with rotary dimmer knob, indicator jewel, and badge decal
  const plinthW = 0.068 * S;
  const plinthH = 0.040 * S;
  const plinthD = 0.036 * S;
  const plinthY = L.footH + plinthH * 0.5 + 0.004 * S;
  const plinthZ = L.rBaseBot * 0.86;
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(plinthW, plinthH, plinthD, 0.006 * S, 2, 2.5));
  const plinthMesh = markNamedPart(makeMesh('lamp_control_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, plinthY, plinthZ);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0],
    [0.011 * S, 0],
    [0.012 * S, 0.005 * S],
    [0.0095 * S, 0.014 * S],
    [0.0075 * S, 0.016 * S],
    [0, 0.016 * S]
  ], lodSeg(16, 10));
  const knobMesh = markNamedPart(makeMesh('lamp_dimmer_knob', knobGeo, matBrass));
  knobMesh.rotation.x = Math.PI * 0.5;
  knobMesh.position.set(-0.015 * S, plinthY + 0.002 * S, plinthZ + plinthD * 0.5 - 0.003 * S);
  animGroup.add(knobMesh);
  knobGeo.dispose();

  const jewelGeo = new THREE.SphereGeometry(0.0055 * S, 10, 8);
  const jewelMesh = makeMesh('lamp_power_jewel', jewelGeo, matBulb, false);
  jewelMesh.position.set(0.018 * S, plinthY + 0.002 * S, plinthZ + plinthD * 0.5 + 0.001 * S);
  animGroup.add(jewelMesh);
  jewelGeo.dispose();

  mountSurfaceDecal('lamp_brand_plate', plinthMesh, matBadgeDecal, [0.052 * S, 0.013 * S], {
    face: '+z',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // 3. Energy core pivot: heating coil, glowing bulb dome, wax pool, and floating wax blobs
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.vesselBotY + 0.018 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 0.35 }
  }));

  const coilGeo = new THREE.TorusGeometry(L.rCupRim * 0.56, 0.005 * S, 8, lodSeg(18, 12));
  const coilMesh = makeMesh('lamp_heat_coil', coilGeo, matBrass, false);
  coilMesh.rotation.x = Math.PI * 0.5;
  coilMesh.position.y = 0.006 * S;
  corePivot.add(coilMesh);
  coilGeo.dispose();

  const bulbGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.026 * S, 0.014 * S],
    [0.018 * S, 0.028 * S],
    [0, 0.032 * S]
  ], lodSeg(16, 10));
  const bulbMesh = markNamedPart(makeMesh('lamp_bulb_core', bulbGeo, matBulb, false));
  bulbMesh.position.y = 0.004 * S;
  corePivot.add(bulbMesh);
  bulbGeo.dispose();

  const poolGeo = makeSmoothBlob(L.rCupRim * 0.62, {
    wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.6, scaleX: 1.0, scaleY: 0.44, scaleZ: 1.0, seed: 11
  });
  const poolMesh = markNamedPart(makeMesh('lamp_wax_pool', poolGeo, matWax, false));
  poolMesh.position.y = 0.026 * S;
  corePivot.add(poolMesh);
  poolGeo.dispose();

  // Analytical inner glass radius along vessel height u in [0, 1]
  const evalInnerVesselR = (u) => {
    const rOuter = u < 0.22
      ? L.rCupRim * 0.94 + (L.rGlassBelly - L.rCupRim * 0.94) * (u / 0.22)
      : L.rGlassBelly + (L.rGlassTop - L.rGlassBelly) * ((u - 0.22) / 0.78);
    return Math.max(0.016 * S, rOuter - 0.012 * S);
  };

  for (let i = 0; i < L.waxBlobCount; i++) {
    const u = 0.18 + (i / Math.max(1, L.waxBlobCount - 1)) * 0.66;
    const yLocal = u * L.vesselH - 0.018 * S;
    const innerR = evalInnerVesselR(u);
    const rBlob = Math.min(innerR * 0.56, (0.026 - 0.002 * (i % 3)) * S);
    const radialOffset = Math.max(0, (innerR - rBlob - 0.006 * S) * (i % 2 === 0 ? 0.48 : 0.34));
    const theta = i * 2.18 + 0.45;
    const blobGeo = makeSmoothBlob(rBlob, {
      wSeg: 12,
      hSeg: 10,
      amp: 0.16,
      freq: 2.4 + (i % 3) * 0.35,
      scaleX: 0.94,
      scaleY: 1.24 + (i % 2) * 0.16,
      scaleZ: 0.92,
      seed: 31 + i * 17
    });
    const blobMesh = makeMesh(`lamp_wax_blob_${i + 1}`, blobGeo, matWax, false);
    blobMesh.position.set(Math.cos(theta) * radialOffset, yLocal, Math.sin(theta) * radialOffset);
    blobMesh.rotation.set(0.12 * (i % 3 - 1), theta, 0.10 * ((i + 1) % 3 - 1));
    corePivot.add(blobMesh);
    blobGeo.dispose();
  }

  // Two small rising wax satellite droplets
  const dropGeo = makeSmoothBlob(0.010 * S, {
    wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.8, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.85, seed: 91
  });
  for (let d = 0; d < 2; d++) {
    const uD = 0.36 + d * 0.34;
    const rIn = evalInnerVesselR(uD);
    const angD = 1.15 + d * 2.9;
    const drop = makeMesh(`lamp_wax_droplet_${d + 1}`, dropGeo, matWax, false);
    drop.position.set(Math.cos(angD) * rIn * 0.42, uD * L.vesselH - 0.018 * S, Math.sin(angD) * rIn * 0.42);
    corePivot.add(drop);
  }
  dropGeo.dispose();

  // 4. Tapered conical glass vessel
  const glassProfile = [
    [0, L.vesselBotY],
    [L.rCupRim * 0.88, L.vesselBotY],
    [L.rCupRim * 0.94, L.vesselBotY + L.vesselH * 0.04],
    [L.rGlassBelly, L.vesselBotY + L.vesselH * 0.22],
    [L.rGlassBelly * 0.86, L.vesselBotY + L.vesselH * 0.52],
    [L.rGlassTop * 1.18, L.vesselBotY + L.vesselH * 0.84],
    [L.rGlassTop, L.vesselTopY],
    [0, L.vesselTopY]
  ];
  const glassGeo = makeLatheProfile(glassProfile, radialSeg);
  const glassMesh = markNamedPart(makeMesh('lamp_glass_vessel', glassGeo, matGlass, false));
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 5. Top metal cap, collar ring, finial apex & 4 top-down accent studs
  const neckCollarGeo = new THREE.TorusGeometry(L.rGlassTop + 0.002 * S, 0.005 * S, 10, radialSeg);
  const neckCollar = makeMesh('lamp_neck_collar', neckCollarGeo, matTrim);
  neckCollar.rotation.x = Math.PI * 0.5;
  neckCollar.position.y = L.vesselTopY - 0.006 * S;
  animGroup.add(neckCollar);
  neckCollarGeo.dispose();

  const capBotY = L.vesselTopY - 0.008 * S;
  const capTopY = L.totalH - 0.010 * S;
  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, capBotY],
    [L.rGlassTop * 1.04, capBotY],
    [L.rGlassTop * 1.02, capBotY + L.capH * 0.14],
    [L.rCapTop * 1.18, capBotY + L.capH * 0.72],
    [L.rCapTop, capTopY],
    [0, capTopY]
  ], radialSeg));
  const capMesh = markNamedPart(makeMesh('lamp_top_cap', capGeo, matBase));
  animGroup.add(capMesh);
  capGeo.dispose();

  const capRingGeo = new THREE.TorusGeometry(L.rCapTop * 0.92, 0.004 * S, 8, lodSeg(20, 12));
  const capRing = makeMesh('lamp_cap_ring', capRingGeo, matBrass);
  capRing.rotation.x = Math.PI * 0.5;
  capRing.position.y = capTopY + 0.002 * S;
  animGroup.add(capRing);
  capRingGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, capTopY - 0.002 * S],
    [L.rCapTop * 0.56, capTopY - 0.002 * S],
    [L.rCapTop * 0.52, capTopY + 0.006 * S],
    [L.rCapTop * 0.34, L.totalH],
    [0, L.totalH]
  ], lodSeg(16, 10)));
  const finialMesh = markNamedPart(makeMesh('lamp_top_finial', finialGeo, matTrim));
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.0038 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI * 0.5;
    const stud = makeMesh(`lamp_cap_stud_${i + 1}`, studGeo, matBrass);
    stud.position.set(Math.cos(a) * L.rCapTop * 0.72, capTopY + 0.002 * S, Math.sin(a) * L.rCapTop * 0.72);
    animGroup.add(stud);
  }
  studGeo.dispose();

  // 6. Optional rear braided power cord & inline rocker switch box
  let switchBox = null;
  if (L.hasCordSwitch) {
    const grommetGeo = makeRoundedBox(0.020 * S, 0.018 * S, 0.024 * S, 0.004 * S, 1, 2.4);
    const grommet = makeMesh('lamp_cord_grommet', grommetGeo, matRubber);
    grommet.position.set(0, L.footH + 0.012 * S, -L.rBaseBot * 0.94);
    animGroup.add(grommet);
    grommetGeo.dispose();

    const switchX = -0.105 * S;
    const switchZ = -L.rBaseBot - 0.068 * S;
    const cordPts = [
      [0, L.footH + 0.010 * S, -L.rBaseBot * 0.90],
      [0, L.rCord + 0.003 * S, -L.rBaseBot - 0.030 * S],
      [-0.036 * S, L.rCord + 0.001 * S, -L.rBaseBot - 0.068 * S],
      [switchX + L.switchW * 0.42, L.rCord + 0.002 * S, switchZ]
    ];
    const cordGeo = makeTaperedTube(cordPts, L.rCord, 14, 8, { profile: 'round' });
    const cordMesh = markNamedPart(makeMesh('lamp_power_cord', cordGeo, matRubber));
    animGroup.add(cordMesh);
    cordGeo.dispose();

    const switchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.switchW, L.switchH, L.switchD, 0.0045 * S, 2, 2.4));
    switchBox = markNamedPart(makeMesh('lamp_switch_box', switchGeo, matTrim));
    switchBox.position.set(switchX, L.switchH * 0.5, switchZ);
    switchBox.rotation.y = 0.28;
    animGroup.add(switchBox);
    switchGeo.dispose();

    const rockerGeo = makeRoundedBox(L.switchW * 0.52, 0.011 * S, L.switchD * 0.44, 0.0025 * S, 1, 2.5);
    const rocker = makeMesh('lamp_switch_rocker', rockerGeo, matSwitchCap);
    rocker.position.set(switchX, L.switchH + 0.002 * S, switchZ);
    rocker.rotation.set(nightMode ? -0.22 : 0.22, 0.28, 0);
    animGroup.add(rocker);
    rockerGeo.dispose();
  }

  // 7. Sockets & analytical colliders
  addSocket('interior_socket', corePivot, [0, L.vesselH * 0.44, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([footMesh, baseMesh, glassMesh, capMesh, finialMesh], {
    name: 'col_lamp_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (switchBox) {
    addAutoCollider(switchBox, {
      name: 'col_lamp_switch',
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