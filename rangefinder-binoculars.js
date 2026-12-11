// Asset: rangefinder_binoculars | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Dual-barrel 10x42 laser rangefinder binoculars with OLED telemetry HUD, knurled focus wheel,
// flip-up objective caps, asymmetric CR2 battery cap, and optional studio display cradle.

export const meta = {
  id: 'rangefinder_binoculars',
  name: 'Rangefinder Binoculars',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'optical_instrument', 'laser_rangefinder', 'customizable_colorway'],
  sceneTags: ['binoculars', 'rangefinder', 'optics', 'laser', 'outdoor', 'gadget', 'product', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 30, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above top telemetry hump for product callouts or HUD status badges',
    optic_rail: 'Top rear bridge accessory mount for micro red-dot or rangefinder beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tactical_olive',
      options: ['tactical_olive', 'alpine_slate', 'safari_sand']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelLength: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.78,
      max: 1.10,
      step: 0.04
    },
    hasSunshades: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDisplayStand: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tactical Olive LRF 10x42',
      values: { colorway: 'tactical_olive', accentColor: '', barrelLength: 0.92, hasSunshades: true, hasDisplayStand: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Alpine Pocket LRF',
      values: { colorway: 'alpine_slate', accentColor: '', barrelLength: 0.78, hasSunshades: false, hasDisplayStand: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Safari Expedition Showcase',
      values: { colorway: 'safari_sand', accentColor: '', barrelLength: 1.10, hasSunshades: true, hasDisplayStand: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Vision Laser Active',
      values: { colorway: 'tactical_olive', accentColor: '#00E5FF', barrelLength: 0.96, hasSunshades: true, hasDisplayStand: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Alpine Studio Cradle Edition',
      values: { colorway: 'alpine_slate', accentColor: '#FF9E2C', barrelLength: 0.84, hasSunshades: false, hasDisplayStand: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'field_compass_brass',
    'tactical_tripod_head',
    'rugged_gps_handheld',
    'hard_shell_optics_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tactical_olive', 'alpine_slate', 'safari_sand'], 'tactical_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelLength = clamp(options.barrelLength, 0.78, 1.10, 0.92);
  const hasSunshades = options.hasSunshades !== undefined ? Boolean(options.hasSunshades) : true;
  const hasDisplayStand = Boolean(options.hasDisplayStand);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelLength, hasSunshades, hasDisplayStand, nightMode, scale: S
  });

  const PALETTES = {
    tactical_olive: {
      armor: '#455947',
      chassis: '#2B323C',
      knurl: '#353C46',
      trim: '#D4A24C',
      lensTint: '#36C9A8',
      lensCore: '#0F2A2A',
      plinth: '#232830',
      glow: '#00E5FF'
    },
    alpine_slate: {
      armor: '#5B6673',
      chassis: '#262C36',
      knurl: '#323945',
      trim: '#B8C4D0',
      lensTint: '#48A8F0',
      lensCore: '#102138',
      plinth: '#20252E',
      glow: '#00E5FF'
    },
    safari_sand: {
      armor: '#C6AC80',
      chassis: '#4A3A2C',
      knurl: '#3B2F25',
      trim: '#D8A84E',
      lensTint: '#52C48A',
      lensCore: '#172920',
      plinth: '#2B241E',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tactical_olive;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const lenZ = barrelLength * S;
  const rObjOuter = 0.165 * S;
  const rObjInner = 0.132 * S;
  const rMid = 0.136 * S;
  const rOcular = 0.108 * S;
  const rEyeOuter = 0.114 * S;
  const rFocus = 0.072 * S;
  const rBatCap = 0.056 * S;
  const barrelX = 0.228 * S;
  const standLiftY = hasDisplayStand ? 0.175 * S : 0;
  const barrelY = standLiftY + rObjOuter + 0.012 * S;
  const rearZ = -lenZ * 0.50;
  const frontZ = lenZ * 0.50;
  const hoodLen = hasSunshades ? 0.095 * S : 0;
  const bridgeFrontZ = lenZ * 0.12;
  const bridgeRearZ = -lenZ * 0.16;
  const bridgeTopY = barrelY + 0.075 * S;
  const lrfW = 0.255 * S;
  const lrfH = 0.145 * S;
  const lrfD = 0.34 * S;
  const lrfY = bridgeTopY + lrfH * 0.44;
  const lrfZ = 0.03 * S;
  const lrfFrontZ = lrfZ + lrfD * 0.5;
  const focusZ = -lenZ * 0.22;
  const plinthW = 0.78 * S;
  const plinthH = 0.115 * S;
  const plinthD = 0.62 * S;

  const L = strictLayout({
    S, lenZ, rObjOuter, rObjInner, rMid, rOcular, rEyeOuter, rFocus, rBatCap,
    barrelX, standLiftY, barrelY, rearZ, frontZ, hoodLen,
    bridgeFrontZ, bridgeRearZ, bridgeTopY, lrfW, lrfH, lrfD, lrfY, lrfZ, lrfFrontZ, focusZ,
    plinthW, plinthH, plinthD
  });

  const matArmor = makeMat('mat_bino_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matChassis = makeMat('mat_bino_chassis', 'secondary_trim', {
    color: pal.chassis, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.86
  });
  const matKnurl = makeMat('mat_bino_knurl', 'secondary_trim', {
    color: pal.knurl, roughness: 0.74, metalness: 0.12, microKind: 'knurled_grip'
  });
  const matTrim = makeMat('mat_bino_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLensCore = makeMat('mat_bino_lens_core', 'secondary_trim', {
    color: pal.lensCore, roughness: 0.10, metalness: 0.42, hdrMetalness: 0.72
  });
  const matLensGlass = makeMat('mat_bino_lens_glass', 'glass_clear', {
    color: pal.lensTint, roughness: 0.08, metalness: 0.18,
    transparent: true, opacity: 0.56, depthWrite: false, transparentLayer: 'outer'
  });
  const matPlinth = makeMat('mat_bino_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_bino_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bino_armor) matByName.mat_bino_armor.color.set(p.armor);
    if (matByName.mat_bino_chassis) matByName.mat_bino_chassis.color.set(p.chassis);
    if (matByName.mat_bino_knurl) matByName.mat_bino_knurl.color.set(p.knurl);
    if (matByName.mat_bino_trim) matByName.mat_bino_trim.color.set(p.trim);
    if (matByName.mat_bino_lens_core) matByName.mat_bino_lens_core.color.set(p.lensCore);
    if (matByName.mat_bino_lens_glass) matByName.mat_bino_lens_glass.color.set(p.lensTint);
    if (matByName.mat_bino_plinth) matByName.mat_bino_plinth.color.set(p.plinth);
    if (matByName.mat_bino_glow) {
      matByName.mat_bino_glow.color.set(g);
      setDayEmissive(matByName.mat_bino_glow, g, 0.28);
      setNightEmissive(matByName.mat_bino_glow, g, 1.45);
    }
    if (matByName.mat_bino_oled_decal) {
      setDayEmissive(matByName.mat_bino_oled_decal, g, 0.35);
      setNightEmissive(matByName.mat_bino_oled_decal, g, 1.35);
    }
    if (matByName.mat_bino_plaque_decal) {
      setDayEmissive(matByName.mat_bino_plaque_decal, g, 0.22);
      setNightEmissive(matByName.mat_bino_plaque_decal, g, 1.15);
    }
  });

  const segLathe = lodSeg(24, 14);
  const segSmall = lodSeg(16, 10);

  // Sculpted optical barrel profile (lathe +Y maps to +Z via rotation.x = Math.PI / 2)
  const barrelProfile = [
    [0, L.rearZ],
    [L.rOcular * 0.92, L.rearZ],
    [L.rOcular, L.rearZ + 0.015 * S],
    [L.rOcular * 1.04, L.rearZ + L.lenZ * 0.14],
    [L.rMid * 0.96, L.rearZ + L.lenZ * 0.22],
    [L.rMid, L.rearZ + L.lenZ * 0.52],
    [L.rObjOuter * 0.92, L.rearZ + L.lenZ * 0.68],
    [L.rObjOuter, L.rearZ + L.lenZ * 0.76],
    [L.rObjOuter, L.frontZ - 0.022 * S],
    [L.rObjOuter * 0.94, L.frontZ],
    [L.rObjInner, L.frontZ],
    [L.rObjInner * 0.94, L.frontZ - 0.055 * S],
    [0, L.frontZ - 0.055 * S]
  ];
  const barrelGeo = makeLatheProfile(barrelProfile, segLathe, null, 38);

  const objGlassGeo = makeLatheProfile([
    [0, 0.026 * S],
    [L.rObjInner * 0.45, 0.022 * S],
    [L.rObjInner * 0.85, 0.010 * S],
    [L.rObjInner * 0.97, 0],
    [0, 0]
  ], segLathe, null, 45);

  const objBackGeo = makeLatheProfile([
    [0, 0],
    [L.rObjInner * 0.96, 0],
    [L.rObjInner * 0.96, 0.016 * S],
    [0, 0.016 * S]
  ], segSmall, null, 35);

  const eyecupGeo = makeLatheProfile([
    [0, -0.095 * S],
    [L.rOcular * 0.68, -0.095 * S],
    [L.rOcular * 0.72, -0.128 * S],
    [L.rEyeOuter * 0.94, -0.132 * S],
    [L.rEyeOuter, -0.120 * S],
    [L.rEyeOuter, -0.045 * S],
    [L.rOcular * 1.02, -0.028 * S],
    [L.rOcular * 0.98, 0.018 * S],
    [0, 0.018 * S]
  ], segLathe, null, 35);

  const eyeLensGeo = makeLatheProfile([
    [0, -0.016 * S],
    [L.rOcular * 0.55, -0.012 * S],
    [L.rOcular * 0.70, 0],
    [0, 0]
  ], segSmall, null, 45);

  const trimRingGeo = new THREE.TorusGeometry(L.rObjOuter + 0.002 * S, 0.011 * S, 8, segLathe);
  const midBandGeo = new THREE.TorusGeometry(L.rMid + 0.003 * S, 0.009 * S, 8, segLathe);
  const gripPadGeo = makeRoundedBox(0.056 * S, L.rMid * 1.48, L.lenZ * 0.34, 0.018 * S, 2, roleProfile.smoothness);
  const lugBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.052 * S, 0.048 * S, 0.008 * S, 2, 2.5));
  const lugRingGeo = new THREE.TorusGeometry(0.028 * S, 0.007 * S, 8, 14);
  const hoodGeo = hasSunshades ? makeLatheProfile([
    [0, 0],
    [L.rObjOuter * 0.96, 0],
    [L.rObjOuter * 1.03, 0.012 * S],
    [L.rObjOuter * 1.05, L.hoodLen - 0.014 * S],
    [L.rObjOuter * 1.00, L.hoodLen],
    [L.rObjInner * 1.02, L.hoodLen],
    [L.rObjInner * 0.98, 0.012 * S],
    [0, 0.012 * S]
  ], segLathe, null, 35) : null;
  const capDiscGeo = hasSunshades ? makeLatheProfile([
    [0, 0],
    [L.rObjOuter * 1.02, 0],
    [L.rObjOuter * 1.05, 0.010 * S],
    [L.rObjOuter * 1.02, 0.026 * S],
    [L.rObjOuter * 0.84, 0.032 * S],
    [0, 0.032 * S]
  ], segSmall, null, 32) : null;
  const capHingeGeo = hasSunshades ? makeRoundedBox(0.054 * S, 0.024 * S, 0.028 * S, 0.006 * S, 2, 2.4) : null;

  let leftBarrelMesh = null;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bx = sx * L.barrelX;

    const barrel = markNamedPart(makeMesh(`bino_barrel_${tag}`, barrelGeo, matArmor));
    barrel.rotation.x = Math.PI * 0.5;
    barrel.position.set(bx, L.barrelY, 0);
    animGroup.add(barrel);
    if (sx > 0) leftBarrelMesh = barrel;

    const objBack = makeMesh(`bino_obj_core_${tag}`, objBackGeo, matLensCore, false);
    objBack.rotation.x = Math.PI * 0.5;
    objBack.position.set(bx, L.barrelY, L.frontZ - 0.056 * S);
    animGroup.add(objBack);

    const objGlass = markNamedPart(makeMesh(`bino_obj_lens_${tag}`, objGlassGeo, matLensGlass, false));
    objGlass.rotation.x = Math.PI * 0.5;
    objGlass.position.set(bx, L.barrelY, L.frontZ - 0.042 * S);
    animGroup.add(objGlass);

    const trimRing = makeMesh(`bino_obj_trim_${tag}`, trimRingGeo, matTrim);
    trimRing.position.set(bx, L.barrelY, L.frontZ - 0.068 * S);
    animGroup.add(trimRing);

    const midBand = makeMesh(`bino_mid_band_${tag}`, midBandGeo, matChassis);
    midBand.position.set(bx, L.barrelY, L.rearZ + L.lenZ * 0.24);
    animGroup.add(midBand);

    const gripPad = makeMesh(`bino_grip_pad_${tag}`, gripPadGeo, matKnurl);
    gripPad.position.set(bx + sx * (L.rMid - 0.012 * S), L.barrelY, L.rearZ + L.lenZ * 0.44);
    animGroup.add(gripPad);

    const eyecup = markNamedPart(makeMesh(`bino_eyecup_${tag}`, eyecupGeo, matKnurl));
    eyecup.rotation.x = Math.PI * 0.5;
    eyecup.position.set(bx, L.barrelY, L.rearZ);
    animGroup.add(eyecup);

    const eyeLens = makeMesh(`bino_eye_lens_${tag}`, eyeLensGeo, matLensGlass, false);
    eyeLens.rotation.x = Math.PI * 0.5;
    eyeLens.position.set(bx, L.barrelY, L.rearZ - 0.094 * S);
    animGroup.add(eyeLens);

    const lugBoss = makeMesh(`bino_strap_boss_${tag}`, lugBossGeo, matChassis);
    lugBoss.position.set(bx + sx * (L.rMid + 0.004 * S), L.barrelY + 0.012 * S, L.rearZ + L.lenZ * 0.20);
    animGroup.add(lugBoss);

    const lugRing = makeMesh(`bino_strap_ring_${tag}`, lugRingGeo, matTrim);
    lugRing.rotation.y = Math.PI * 0.5;
    lugRing.position.set(bx + sx * (L.rMid + 0.028 * S), L.barrelY + 0.012 * S, L.rearZ + L.lenZ * 0.20);
    animGroup.add(lugRing);

    if (hasSunshades && hoodGeo && capDiscGeo && capHingeGeo) {
      const hood = markNamedPart(makeMesh(`bino_sunshade_${tag}`, hoodGeo, matArmor));
      hood.rotation.x = Math.PI * 0.5;
      hood.position.set(bx, L.barrelY, L.frontZ - 0.018 * S);
      animGroup.add(hood);

      const capPivot = markNamedPart(mountPivotAtLocal(`lens_cap_${tag}_pivot`, animGroup, [
        bx, L.barrelY + L.rObjOuter * 1.05 + 0.008 * S, L.frontZ + L.hoodLen - 0.026 * S
      ], {
        role: 'lens_cap_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-220, 0] },
        defaultOpenRatio: 0.92
      }));
      const capOffset = makeOffsetGroup(capPivot, `lens_cap_${tag}_offset`, { rot: [-3.62, 0, 0] });

      const capHinge = makeMesh(`bino_cap_hinge_${tag}`, capHingeGeo, matChassis);
      capHinge.position.set(0, -0.004 * S, 0.006 * S);
      capOffset.add(capHinge);

      const capDisc = makeMesh(`bino_cap_disc_${tag}`, capDiscGeo, matKnurl);
      capDisc.rotation.x = Math.PI * 0.5;
      capDisc.position.set(0, -L.rObjOuter * 1.05 - 0.008 * S, 0.012 * S);
      capOffset.add(capDisc);
    }
  }
  barrelGeo.dispose(); objGlassGeo.dispose(); objBackGeo.dispose();
  eyecupGeo.dispose(); eyeLensGeo.dispose(); trimRingGeo.dispose();
  midBandGeo.dispose(); gripPadGeo.dispose(); lugBossGeo.dispose(); lugRingGeo.dispose();
  if (hoodGeo) hoodGeo.dispose();
  if (capDiscGeo) capDiscGeo.dispose();
  if (capHingeGeo) capHingeGeo.dispose();

  // Asymmetric right ocular diopter ring (-X)
  const diopterGeo = makeLatheProfile([
    [0, 0],
    [L.rOcular * 1.12, 0],
    [L.rOcular * 1.14, 0.010 * S],
    [L.rOcular * 1.14, 0.042 * S],
    [L.rOcular * 1.10, 0.052 * S],
    [0, 0.052 * S]
  ], segSmall, null, 35);
  const diopterRing = markNamedPart(makeMesh('bino_diopter_ring_r', diopterGeo, matTrim));
  diopterRing.rotation.x = Math.PI * 0.5;
  diopterRing.position.set(-L.barrelX, L.barrelY, L.rearZ - 0.036 * S);
  animGroup.add(diopterRing);
  diopterGeo.dispose();

  // Asymmetric CR2 slotted battery cap on right outer flank (-X)
  const batCapGeo = makeLatheProfile([
    [0, 0],
    [L.rBatCap, 0],
    [L.rBatCap, 0.022 * S],
    [L.rBatCap * 0.88, 0.032 * S],
    [0, 0.032 * S]
  ], segSmall, null, 32);
  const batCap = markNamedPart(makeMesh('bino_battery_cap_r', batCapGeo, matTrim));
  batCap.rotation.z = Math.PI * 0.5;
  batCap.position.set(-L.barrelX - L.rMid + 0.006 * S, L.barrelY + 0.015 * S, L.bridgeFrontZ - 0.02 * S);
  animGroup.add(batCap);
  batCapGeo.dispose();

  const batSlot = makeMesh('bino_battery_slot_r', makeRoundedBox(0.012 * S, 0.012 * S, L.rBatCap * 1.35, 0.003 * S, 1, 2.4), matChassis);
  batSlot.position.set(-L.barrelX - L.rMid - 0.024 * S, L.barrelY + 0.015 * S, L.bridgeFrontZ - 0.02 * S);
  animGroup.add(batSlot);

  // Asymmetric USB-C / ballistic sync port cover on left outer flank (+X)
  const portCover = makeMesh('bino_sync_port_l', makeRoundedBox(0.024 * S, 0.058 * S, 0.088 * S, 0.008 * S, 2, 2.5), matChassis);
  portCover.position.set(L.barrelX + L.rMid - 0.002 * S, L.barrelY + 0.014 * S, L.bridgeFrontZ - 0.02 * S);
  animGroup.add(portCover);

  // Dual central chassis bridges connecting left and right barrels
  const bridgeFront = markNamedPart(makeMesh(
    'bino_bridge_front',
    bakeConvexEdgeHighlight(makeRoundedBox(L.barrelX * 1.65, 0.135 * S, 0.165 * S, 0.024 * S, 3, roleProfile.smoothness)),
    matChassis
  ));
  bridgeFront.position.set(0, L.barrelY + 0.012 * S, L.bridgeFrontZ);
  animGroup.add(bridgeFront);

  const bridgeRear = markNamedPart(makeMesh(
    'bino_bridge_rear',
    bakeConvexEdgeHighlight(makeRoundedBox(L.barrelX * 1.52, 0.112 * S, 0.135 * S, 0.022 * S, 2, roleProfile.smoothness)),
    matChassis
  ));
  bridgeRear.position.set(0, L.barrelY + 0.014 * S, L.bridgeRearZ);
  animGroup.add(bridgeRear);

  // Central hinge axle bar connecting front & rear bridges
  const hingeShaftGeo = makeLatheProfile([
    [0, -L.lenZ * 0.34],
    [0.044 * S, -L.lenZ * 0.34],
    [0.044 * S, L.lenZ * 0.28],
    [0, L.lenZ * 0.28]
  ], segSmall, null, 35);
  const hingeShaft = makeMesh('bino_hinge_shaft', hingeShaftGeo, matChassis);
  hingeShaft.rotation.x = Math.PI * 0.5;
  hingeShaft.position.set(0, L.barrelY + 0.016 * S, 0);
  animGroup.add(hingeShaft);
  hingeShaftGeo.dispose();

  // Brass 1/4-20 tripod socket cap on front bridge underside
  const tripodCapGeo = makeLatheProfile([
    [0, 0],
    [0.042 * S, 0],
    [0.042 * S, 0.022 * S],
    [0.032 * S, 0.028 * S],
    [0, 0.028 * S]
  ], segSmall, null, 30);
  const tripodCap = makeMesh('bino_tripod_cap', tripodCapGeo, matTrim);
  tripodCap.rotation.x = Math.PI;
  tripodCap.position.set(0, L.barrelY - 0.052 * S, L.bridgeFrontZ);
  animGroup.add(tripodCap);
  tripodCapGeo.dispose();

  // Central knurled focus wheel (rotating around Z)
  const focusPivot = markNamedPart(mountPivotAtLocal('focus_wheel_pivot', animGroup, [0, L.barrelY + 0.026 * S, L.focusZ], {
    role: 'focus_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const focusWheelGeo = makeLatheProfile([
    [0, -0.072 * S],
    [L.rFocus * 0.84, -0.072 * S],
    [L.rFocus, -0.058 * S],
    [L.rFocus, 0.058 * S],
    [L.rFocus * 0.84, 0.072 * S],
    [0, 0.072 * S]
  ], segLathe, null, 35);
  const focusWheel = makeMesh('bino_focus_wheel', focusWheelGeo, matKnurl);
  focusWheel.rotation.x = Math.PI * 0.5;
  focusPivot.add(focusWheel);
  focusWheelGeo.dispose();

  const ribGeo = makeRoundedBox(0.012 * S, 0.014 * S, 0.112 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const rib = makeMesh(`bino_focus_rib_${i + 1}`, ribGeo, matChassis);
    rib.position.set(Math.cos(ang) * (L.rFocus + 0.003 * S), Math.sin(ang) * (L.rFocus + 0.003 * S), 0);
    rib.rotation.z = ang;
    focusPivot.add(rib);
  }
  ribGeo.dispose();

  const focusCap = makeMesh('bino_focus_cap', makeLatheProfile([
    [0, 0], [L.rFocus * 0.58, 0], [L.rFocus * 0.58, 0.014 * S], [0, 0.014 * S]
  ], segSmall, null, 30), matTrim);
  focusCap.rotation.x = -Math.PI * 0.5;
  focusCap.position.set(0, 0, -0.070 * S);
  focusPivot.add(focusCap);

  // Raised Laser Rangefinder (LRF) top telemetry hump
  const lrfHousing = markNamedPart(makeMesh(
    'bino_lrf_housing',
    bakeConvexEdgeHighlight(makeRoundedBox(L.lrfW, L.lrfH, L.lrfD, 0.028 * S, 3, roleProfile.smoothness)),
    matChassis
  ));
  lrfHousing.position.set(0, L.lrfY, L.lrfZ);
  animGroup.add(lrfHousing);

  // Front recessed laser emitter / receiver optical bay (+Z)
  const lrfFrontBay = markNamedPart(makeMesh(
    'bino_lrf_front_bay',
    makeRecessedPanel(L.lrfW * 0.78, L.lrfH * 0.68, 0.042 * S, 0.022 * S, 0.024 * S, 0.007 * S, { upAxis: '+z' }),
    matKnurl
  ));
  lrfFrontBay.position.set(0, L.lrfY, L.lrfFrontZ - 0.010 * S);
  animGroup.add(lrfFrontBay);

  // core_pivot at laser emitter aperture
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [-0.044 * S, L.lrfY, L.lrfFrontZ + 0.006 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    idleMotion: { spinRpm: 0, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));
  const laserEmitterRing = makeMesh('bino_laser_emitter_ring', new THREE.TorusGeometry(0.024 * S, 0.006 * S, 8, 16), matGlow, false);
  corePivot.add(laserEmitterRing);
  const laserDiode = makeMesh('bino_laser_diode', makeLatheProfile([
    [0, 0], [0.019 * S, 0], [0.019 * S, 0.012 * S], [0, 0.016 * S]
  ], 12, null, 35), matLensCore, false);
  laserDiode.rotation.x = Math.PI * 0.5;
  laserDiode.position.set(0, 0, -0.006 * S);
  corePivot.add(laserDiode);

  // Receiver photodiode lens beside emitter
  const lrfReceiver = makeMesh('bino_laser_receiver', makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.028 * S, 0.016 * S], [0, 0.022 * S]
  ], 14, null, 35), matLensGlass, false);
  lrfReceiver.rotation.x = Math.PI * 0.5;
  lrfReceiver.position.set(0.044 * S, L.lrfY, L.lrfFrontZ - 0.006 * S);
  animGroup.add(lrfReceiver);

  // Top recessed OLED telemetry HUD screen (+Y)
  const oledBezel = markNamedPart(makeMesh(
    'bino_oled_bezel',
    makeRecessedPanel(L.lrfW * 0.72, 0.026 * S, L.lrfD * 0.44, 0.018 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' }),
    matKnurl
  ));
  oledBezel.position.set(0, L.lrfY + L.lrfH * 0.5 - 0.002 * S, L.lrfZ + 0.042 * S);
  animGroup.add(oledBezel);

  const matOledDecal = makeCanvasDecal('mat_bino_oled_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#091118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 92px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('842 M', w * 0.5, h * 0.52, w - 48);
    ctx2d.fillStyle = '#DCE8F5';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('10x42 LRF  +12 DEG', w * 0.5, h * 0.80, w - 48);
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.14, metalness: 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
  });
  mountSurfaceDecal('bino_oled_screen', oledBezel, matOledDecal, [L.lrfW * 0.56, L.lrfD * 0.30], {
    face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Top tactile RANGE & MODE buttons + status LED
  const btnRange = markNamedPart(makeMesh('bino_btn_range', makeRoundedBox(0.068 * S, 0.022 * S, 0.056 * S, 0.007 * S, 2, 2.4), matArmor));
  btnRange.position.set(-0.048 * S, L.lrfY + L.lrfH * 0.5 + 0.008 * S, L.lrfZ - 0.095 * S);
  const btnMode = makeMesh('bino_btn_mode', makeRoundedBox(0.052 * S, 0.018 * S, 0.048 * S, 0.006 * S, 2, 2.4), matKnurl);
  btnMode.position.set(0.044 * S, L.lrfY + L.lrfH * 0.5 + 0.006 * S, L.lrfZ - 0.095 * S);
  const statusLed = makeMesh('bino_status_led', new THREE.SphereGeometry(0.010 * S, 8, 6), matGlow, false);
  statusLed.position.set(0.092 * S, L.lrfY + L.lrfH * 0.5 + 0.004 * S, L.lrfZ - 0.095 * S);
  animGroup.add(btnRange, btnMode, statusLed);

  // Rear LRF housing badge (-Z) for back-3/4 polish
  const rearBadge = makeMesh('bino_lrf_rear_plate', makeRoundedBox(L.lrfW * 0.58, L.lrfH * 0.44, 0.018 * S, 0.005 * S, 2, 2.4), matTrim);
  rearBadge.position.set(0, L.lrfY, L.lrfZ - L.lrfD * 0.5 - 0.003 * S);
  animGroup.add(rearBadge);

  // Subtle side calibration stencil decal on left barrel (+X)
  if (leftBarrelMesh) {
    const matSideMark = makeCanvasDecal('mat_bino_side_mark', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = '#181E26';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.trim;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#F2F6FA';
      ctx2d.font = 'bold 40px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('CLASS 1 LASER', w * 0.5, h * 0.62, w - 24);
    }, { width: 256, height: 80, roughness: 0.34, metalness: 0.20 });
    mountSurfaceDecal('bino_laser_class_decal', portCover, matSideMark, [0.068 * S, 0.032 * S], {
      face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // Optional low-profile studio display stand + front spec plaque
  if (hasDisplayStand) {
    const plinth = markNamedPart(makeMesh(
      'bino_display_plinth',
      makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
      matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.135 * S, 0.24 * S, 0.020 * S, 2, roleProfile.smoothness));
    for (const sx of [-1, 1]) {
      const cradle = makeMesh(`bino_stand_cradle_${sx > 0 ? 'l' : 'r'}`, cradleGeo, matChassis);
      cradle.position.set(sx * L.barrelX, L.plinthH + 0.048 * S, 0.02 * S);
      animGroup.add(cradle);
    }
    cradleGeo.dispose();

    const plaqueBezel = markNamedPart(makeMesh(
      'bino_plaque_bezel',
      bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.082 * S, 0.034 * S, 0.010 * S, 2, 2.5)),
      matTrim
    ));
    mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_bino_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#121720';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 48px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('LRF 10x42 OPTICS', w * 0.5, h * 0.48, w - 44);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 28px monospace';
      ctx2d.fillText('LASER RANGEFINDER', w * 0.5, h * 0.80, w - 44);
    }, {
      width: 512, height: 144, transparent: false, roughness: 0.24, metalness: 0.18,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('bino_plaque_face', plaqueBezel, matPlaque, [0.31 * S, 0.058 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  addSocket('label_anchor', animGroup, [0, L.lrfY + L.lrfH * 0.5 + 0.14 * S, L.lrfZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('optic_rail', animGroup, [0, L.lrfY + L.lrfH * 0.5 + 0.012 * S, L.lrfZ - 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_binoculars_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'equipment'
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