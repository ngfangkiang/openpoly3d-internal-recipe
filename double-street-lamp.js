// Asset: double_street_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama
// Sculpted cast-iron boulevard twin street lamp with scroll arms, faceted lanterns, optional flower baskets & street plaque.

export const meta = {
  id: 'double_street_lamp',
  name: 'Double Street Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'day_night_emissive', 'customizable_colorway'],
  sceneTags: ['street', 'lamp', 'lantern', 'boulevard', 'urban', 'lighting', 'park', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    lamp_head_l: 'Left lantern bulb core for attaching point lights or night glow VFX',
    lamp_head_r: 'Right lantern bulb core for attaching point lights or night glow VFX',
    top_stack: 'Crown finial apex for perching birds or small decorative signifiers',
    wall_mount: 'Front mid-post bracket point for attaching municipal posters or badges'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heritage_cast_iron',
      options: ['heritage_cast_iron', 'verdigris_park', 'boulevard_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lampHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.4,
      min: 2.6,
      max: 4.2,
      step: 0.2
    },
    armSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.24,
      min: 0.90,
      max: 1.60,
      step: 0.10
    },
    hasHangingBaskets: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStreetSign: {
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
      label: 'Heritage Boulevard Lamp',
      values: {
        colorway: 'heritage_cast_iron',
        accentColor: '',
        lampHeight: 3.4,
        armSpan: 1.24,
        hasHangingBaskets: true,
        hasStreetSign: true,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Park Lantern',
      values: {
        colorway: 'verdigris_park',
        accentColor: '',
        lampHeight: 2.6,
        armSpan: 0.90,
        hasHangingBaskets: false,
        hasStreetSign: false,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Promenade Lamp',
      values: {
        colorway: 'boulevard_brass',
        accentColor: '',
        lampHeight: 4.2,
        armSpan: 1.60,
        hasHangingBaskets: true,
        hasStreetSign: true,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Twilight Boulevard Glow',
      values: {
        colorway: 'heritage_cast_iron',
        accentColor: '#FF9E2C',
        lampHeight: 3.6,
        armSpan: 1.30,
        hasHangingBaskets: true,
        hasStreetSign: false,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Signpost Twin Lantern',
      values: {
        colorway: 'verdigris_park',
        accentColor: '#00E5FF',
        lampHeight: 3.2,
        armSpan: 1.10,
        hasHangingBaskets: false,
        hasStreetSign: true,
        nightMode: true
      }
    }
  },
  relatedAssets: [
    'cast_iron_park_bench',
    'bollard_post_chain',
    'vintage_mail_pillar_box',
    'street_corner_trash_bin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['heritage_cast_iron', 'verdigris_park', 'boulevard_brass'], 'heritage_cast_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lampHeight = clamp(options.lampHeight, 2.6, 4.2, 3.4);
  const armSpan = clamp(options.armSpan, 0.90, 1.60, 1.24);
  const hasHangingBaskets = options.hasHangingBaskets !== undefined ? Boolean(options.hasHangingBaskets) : true;
  const hasStreetSign = options.hasStreetSign !== undefined ? Boolean(options.hasStreetSign) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, lampHeight, armSpan, hasHangingBaskets, hasStreetSign, nightMode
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
    heritage_cast_iron: {
      iron: '#343B44',
      brass: '#D4A24C',
      stone: '#7A828E',
      glass: '#D6ECFA',
      glow: '#FFAE42',
      basket: '#8F623B',
      foliage: '#3B8C5A',
      blossom: '#E05A6D',
      signBg: '#263445',
      signBorder: '#D4A24C'
    },
    verdigris_park: {
      iron: '#3A5A54',
      brass: '#C99E52',
      stone: '#838A8F',
      glass: '#D4F2EC',
      glow: '#FFD07B',
      basket: '#7E5636',
      foliage: '#469A52',
      blossom: '#F29F4B',
      signBg: '#23423C',
      signBorder: '#D8B46A'
    },
    boulevard_brass: {
      iron: '#453A34',
      brass: '#DFB158',
      stone: '#8E857A',
      glass: '#E8F2FA',
      glow: '#FFC266',
      basket: '#96683E',
      foliage: '#3D844B',
      blossom: '#D94B5C',
      signBg: '#3A2E26',
      signBorder: '#E6BE68'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.heritage_cast_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const curbH = 0.14;
  const rCurb = 0.34;
  const pedH = 0.72;
  const pedBaseY = curbH - 0.015;
  const pedTopY = pedBaseY + pedH;
  const rPedBot = 0.25;
  const rPedTop = 0.105;
  const rColBot = 0.095;
  const rColMid = 0.072;
  const rColTop = 0.056;
  const armHalfSpan = armSpan * 0.5;
  const armHubY = lampHeight - 0.56;
  const crownBaseY = armHubY + 0.12;
  const crownTopY = lampHeight;
  const lanternRoofTopY = armHubY + 0.38;
  const lanternBodyH = 0.36;
  const lanternCenterY = lanternRoofTopY - 0.14 - lanternBodyH * 0.5;
  const rLanternTop = 0.155;
  const rLanternBot = 0.105;
  const rBulb = 0.048;
  const signY = pedTopY + (armHubY - pedTopY) * 0.62;
  const basketHubY = pedTopY + (armHubY - pedTopY) * 0.44;
  const basketOutX = Math.min(armHalfSpan * 0.72, 0.46);
  const rBasket = 0.135;

  const L = strictLayout({
    curbH, rCurb, pedH, pedBaseY, pedTopY, rPedBot, rPedTop,
    rColBot, rColMid, rColTop, armHalfSpan, armHubY, crownBaseY, crownTopY,
    lanternRoofTopY, lanternBodyH, lanternCenterY, rLanternTop, rLanternBot, rBulb,
    signY, basketHubY, basketOutX, rBasket, lampHeight, hasHangingBaskets, hasStreetSign
  });

  const matStone = makeMat('mat_lamp_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_lamp_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide, renderOrder: 4
  });
  const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matBasket = makeMat('mat_lamp_basket', 'wood_natural', {
    color: pal.basket, roughness: 0.78, metalness: 0.02, microKind: 'woven_basket'
  });
  const matSoil = makeMat('mat_lamp_soil', 'stone_mineral', {
    color: '#473628', roughness: 0.90, metalness: 0.01
  });
  const matFoliage = makeMat('mat_lamp_foliage', 'secondary_trim', {
    color: pal.foliage, roughness: 0.70, metalness: 0.02
  });
  const matBlossom = makeMat('mat_lamp_blossom', 'cloth_accent', {
    color: pal.blossom, roughness: 0.52, metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heritage_cast_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lamp_stone) matByName.mat_lamp_stone.color.set(p.stone);
    if (matByName.mat_lamp_iron) matByName.mat_lamp_iron.color.set(p.iron);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_glass) matByName.mat_lamp_glass.color.set(p.glass);
    if (matByName.mat_lamp_basket) matByName.mat_lamp_basket.color.set(p.basket);
    if (matByName.mat_lamp_foliage) matByName.mat_lamp_foliage.color.set(p.foliage);
    if (matByName.mat_lamp_blossom) matByName.mat_lamp_blossom.color.set(p.blossom);
    if (matByName.mat_lamp_glow) {
      matByName.mat_lamp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_lamp_glow, gHex, 1.65);
    }
  });

  // 1. Stone Curb Plinth & Cast-Iron Pedestal
  const curbGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rCurb, 0],
    [L.rCurb, L.curbH * 0.72],
    [L.rCurb * 0.90, L.curbH],
    [0, L.curbH]
  ], 8)));
  const curbMesh = markNamedPart(makeMesh('lamp_curb_pad', curbGeo, matStone));
  animGroup.add(curbMesh);
  curbGeo.dispose();

  const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.pedBaseY],
    [L.rPedBot, L.pedBaseY],
    [L.rPedBot, L.pedBaseY + 0.06],
    [L.rPedBot * 0.84, L.pedBaseY + 0.11],
    [L.rPedBot * 0.76, L.pedBaseY + 0.24],
    [L.rPedBot * 0.68, L.pedBaseY + 0.44],
    [L.rPedBot * 0.74, L.pedBaseY + 0.50],
    [L.rPedBot * 0.58, L.pedBaseY + 0.58],
    [L.rPedTop * 1.18, L.pedBaseY + 0.66],
    [L.rPedTop, L.pedTopY],
    [0, L.pedTopY]
  ], 12));
  const pedMesh = markNamedPart(makeMesh('lamp_pedestal', pedGeo, matIron));
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(0.020, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const bolt = makeMesh(`lamp_anchor_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.scale.set(1.0, 0.65, 1.0);
    bolt.position.set(Math.cos(ang) * (L.rPedBot * 0.90), L.pedBaseY + 0.062, Math.sin(ang) * (L.rPedBot * 0.90));
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // Service Access Hatch & Municipal Badge Decal on Pedestal (+Z front)
  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, 0.22, 0.036, 0.010, 2, 2.4));
  const hatchMesh = markNamedPart(makeMesh('lamp_access_hatch', hatchGeo, matIron));
  hatchMesh.position.set(0, L.pedBaseY + 0.31, L.rPedBot * 0.70);
  hatchMesh.rotation.x = -0.14;
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  const latchKnob = makeMesh('lamp_hatch_latch', new THREE.SphereGeometry(0.014, 8, 6), matBrass);
  latchKnob.position.set(0.038, L.pedBaseY + 0.31, L.rPedBot * 0.70 + 0.022);
  animGroup.add(latchKnob);

  const matBadgeDecal = makeCanvasDecal('mat_lamp_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 42', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 128, roughness: 0.35, metalness: 0.30 });
  mountSurfaceDecal('lamp_badge_plate', hatchMesh, matBadgeDecal, [0.095, 0.048], {
    face: '+z',
    offsetUV: [0, 0.03],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 2. Tapered Main Column, Collars & Central Crown Finial
  const colGeo = makeLatheProfile([
    [0, L.pedTopY - 0.03],
    [L.rColBot, L.pedTopY - 0.03],
    [L.rColMid, L.pedTopY + (L.armHubY - L.pedTopY) * 0.52],
    [L.rColTop, L.armHubY + 0.04],
    [0, L.armHubY + 0.04]
  ], 12);
  const colMesh = markNamedPart(makeMesh('lamp_column', colGeo, matIron));
  animGroup.add(colMesh);
  colGeo.dispose();

  const makeCollarAt = (name, yPos, rInner, mat) => {
    const cGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, yPos - 0.032],
      [rInner * 1.15, yPos - 0.032],
      [rInner * 1.38, yPos - 0.012],
      [rInner * 1.42, yPos],
      [rInner * 1.38, yPos + 0.012],
      [rInner * 1.15, yPos + 0.032],
      [0, yPos + 0.032]
    ], 12));
    const m = makeMesh(name, cGeo, mat);
    animGroup.add(m);
    cGeo.dispose();
    return m;
  };
  makeCollarAt('lamp_collar_base', L.pedTopY + 0.02, L.rColBot, matBrass);
  makeCollarAt('lamp_collar_mid', L.pedTopY + (L.armHubY - L.pedTopY) * 0.50, L.rColMid, matBrass);
  makeCollarAt('lamp_collar_upper', L.armHubY - 0.16, L.rColTop * 1.08, matBrass);

  const yokeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.armHubY - 0.09],
    [L.rColTop * 1.35, L.armHubY - 0.09],
    [L.rColTop * 1.72, L.armHubY - 0.03],
    [L.rColTop * 1.78, L.armHubY + 0.03],
    [L.rColTop * 1.48, L.armHubY + 0.09],
    [L.rColTop * 1.10, L.crownBaseY + 0.02],
    [0, L.crownBaseY + 0.02]
  ], 12));
  const yokeMesh = markNamedPart(makeMesh('lamp_yoke_hub', yokeGeo, matIron));
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  const crownH = L.crownTopY - L.crownBaseY;
  const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.crownBaseY - 0.015],
    [0.068, L.crownBaseY - 0.015],
    [0.088, L.crownBaseY + crownH * 0.16],
    [0.052, L.crownBaseY + crownH * 0.34],
    [0.074, L.crownBaseY + crownH * 0.56],
    [0.046, L.crownBaseY + crownH * 0.76],
    [0.018, L.crownBaseY + crownH * 0.92],
    [0, L.crownTopY]
  ], 10));
  const crownMesh = markNamedPart(makeMesh('lamp_crown_finial', crownGeo, matBrass));
  animGroup.add(crownMesh);
  crownGeo.dispose();

  // 3. Twin Sweeping Scroll Arms & Faceted Lantern Heads (Left +X, Right -X)
  for (const sgn of [1, -1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const xTip = sgn * L.armHalfSpan;

    // Swan-neck primary arm curve
    const armPts = [
      [sgn * 0.03, L.armHubY, 0],
      [sgn * (L.armHalfSpan * 0.34), L.armHubY + 0.06, 0],
      [sgn * (L.armHalfSpan * 0.66), L.armHubY + 0.25, 0],
      [sgn * (L.armHalfSpan * 0.90), L.lanternRoofTopY + 0.10, 0],
      [xTip, L.lanternRoofTopY + 0.04, 0]
    ];
    const armGeo = makeTaperedTube(armPts, [0.036, 0.032, 0.028, 0.025, 0.024], 16, 10, { capEnds: true });
    const armMesh = markNamedPart(makeMesh(`lamp_arm_${tag}`, armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();

    // Decorative underside C-scroll brace connecting upper column collar to arm mid-belly
    const scrollPts = [
      [sgn * 0.04, L.armHubY - 0.30, 0],
      [sgn * (L.armHalfSpan * 0.26), L.armHubY - 0.24, 0],
      [sgn * (L.armHalfSpan * 0.48), L.armHubY - 0.06, 0],
      [sgn * (L.armHalfSpan * 0.56), L.armHubY + 0.16, 0]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, [0.020, 0.018, 0.017, 0.018], 14, 8, { capEnds: true });
    const scrollMesh = makeMesh(`lamp_scroll_${tag}`, scrollGeo, matIron);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();

    // Brass clamp collar at scroll-to-arm junction
    const clampRing = makeMesh(`lamp_arm_clamp_${tag}`, new THREE.TorusGeometry(0.033, 0.010, 8, 12), matBrass);
    clampRing.position.set(sgn * (L.armHalfSpan * 0.56), L.armHubY + 0.18, 0);
    clampRing.rotation.y = Math.PI * 0.5;
    clampRing.rotation.x = sgn * 0.42;
    animGroup.add(clampRing);

    // Suspension stem bridging arm tip into lantern roof
    const hanger = makeStrutBetween(
      `lantern_hanger_${tag}`,
      [xTip, L.lanternRoofTopY + 0.05, 0],
      [xTip, L.lanternRoofTopY - 0.04, 0],
      [0.022, 0.026],
      matBrass,
      { embed: 0.018, radialSeg: 8 }
    );
    animGroup.add(hanger);

    // Flared Hexagonal Lantern Cupola Roof
    const yRoofBase = L.lanternRoofTopY - 0.14;
    const roofGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, yRoofBase],
      [L.rLanternTop * 1.24, yRoofBase],
      [L.rLanternTop * 1.18, yRoofBase + 0.025],
      [L.rLanternTop * 0.72, yRoofBase + 0.085],
      [L.rLanternTop * 0.34, L.lanternRoofTopY - 0.01],
      [0, L.lanternRoofTopY]
    ], 6)));
    const roofMesh = markNamedPart(makeMesh(`lantern_roof_${tag}`, roofGeo, matIron));
    roofMesh.position.set(xTip, 0, 0);
    animGroup.add(roofMesh);
    roofGeo.dispose();

    // Lantern Top Ring & Bottom Base Ring
    const yRingBot = yRoofBase - L.lanternBodyH;
    const topRingGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, yRoofBase - 0.034],
      [L.rLanternTop * 1.06, yRoofBase - 0.034],
      [L.rLanternTop * 1.12, yRoofBase - 0.015],
      [L.rLanternTop * 1.08, yRoofBase + 0.010],
      [0, yRoofBase + 0.010]
    ], 6)));
    const topRing = makeMesh(`lantern_ring_top_${tag}`, topRingGeo, matBrass);
    topRing.position.set(xTip, 0, 0);
    animGroup.add(topRing);
    topRingGeo.dispose();

    const botRingGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, yRingBot - 0.065],
      [0.032, yRingBot - 0.048],
      [L.rLanternBot * 0.96, yRingBot - 0.015],
      [L.rLanternBot * 1.12, yRingBot + 0.012],
      [L.rLanternBot * 1.04, yRingBot + 0.032],
      [0, yRingBot + 0.032]
    ], 6)));
    const botRing = markNamedPart(makeMesh(`lantern_ring_bot_${tag}`, botRingGeo, matIron));
    botRing.position.set(xTip, 0, 0);
    animGroup.add(botRing);
    botRingGeo.dispose();

    // Brass drop finial underneath lantern base
    const dropFinial = makeMesh(`lantern_drop_finial_${tag}`, new THREE.SphereGeometry(0.024, 8, 6), matBrass);
    dropFinial.scale.set(0.85, 1.35, 0.85);
    dropFinial.position.set(xTip, yRingBot - 0.072, 0);
    animGroup.add(dropFinial);

    // 6 Angled Corner Mullion Ribs framing the hexagonal glass cage
    for (let k = 0; k < 6; k++) {
      const ang = (k * Math.PI) / 3;
      const pTop = [xTip + Math.cos(ang) * (L.rLanternTop * 1.02), yRoofBase - 0.020, Math.sin(ang) * (L.rLanternTop * 1.02)];
      const pBot = [xTip + Math.cos(ang) * (L.rLanternBot * 1.02), yRingBot + 0.016, Math.sin(ang) * (L.rLanternBot * 1.02)];
      animGroup.add(makeStrutBetween(`lantern_rib_${tag}_${k + 1}`, pTop, pBot, 0.011, matIron, { embed: 0.014, radialSeg: 6 }));
    }

    // Inner Glowing Filament Bulb & Brass Socket Cup
    const cupGeo = makeLatheProfile([
      [0, yRoofBase - 0.11],
      [0.034, yRoofBase - 0.11],
      [0.042, yRoofBase - 0.05],
      [0.036, yRoofBase - 0.02],
      [0, yRoofBase - 0.02]
    ], 10);
    const cupMesh = makeMesh(`lantern_bulb_cup_${tag}`, cupGeo, matBrass);
    cupMesh.position.set(xTip, 0, 0);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const bulbGeo = makeLatheProfile([
      [0, L.lanternCenterY - 0.072],
      [L.rBulb * 0.72, L.lanternCenterY - 0.056],
      [L.rBulb, L.lanternCenterY - 0.010],
      [L.rBulb * 0.82, L.lanternCenterY + 0.048],
      [L.rBulb * 0.50, yRoofBase - 0.10],
      [0, yRoofBase - 0.10]
    ], 10);
    const bulbMesh = markNamedPart(makeMesh(`lantern_bulb_${tag}`, bulbGeo, matGlow, false));
    bulbMesh.position.set(xTip, 0, 0);
    animGroup.add(bulbMesh);
    bulbGeo.dispose();

    // Translucent Hexagonal Glass Pane Enclosure
    const glassGeo = makeFaceted(makeLatheProfile([
      [0, yRingBot + 0.018],
      [L.rLanternBot * 0.94, yRingBot + 0.018],
      [L.rLanternTop * 0.94, yRoofBase - 0.022],
      [0, yRoofBase - 0.022]
    ], 6));
    const glassMesh = markNamedPart(makeMesh(`lantern_glass_${tag}`, glassGeo, matGlass, false));
    glassMesh.position.set(xTip, 0, 0);
    animGroup.add(glassMesh);
    glassGeo.dispose();
  }

  // 4. Optional Structure: Twin Hanging Flower Baskets (hasHangingBaskets)
  if (L.hasHangingBaskets) {
    makeCollarAt('lamp_basket_collar', L.basketHubY, L.rColMid * 1.04, matIron);

    for (const sgn of [1, -1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const xHook = sgn * L.basketOutX;
      const yHook = L.basketHubY + 0.06;

      // Scroll bracket arm
      const bArmPts = [
        [sgn * 0.04, L.basketHubY, 0],
        [sgn * (L.basketOutX * 0.52), L.basketHubY + 0.07, 0],
        [xHook, yHook, 0]
      ];
      const bArmGeo = makeTaperedTube(bArmPts, [0.018, 0.015, 0.013], 10, 8, { capEnds: true });
      animGroup.add(makeMesh(`basket_arm_${tag}`, bArmGeo, matIron));
      bArmGeo.dispose();

      // Diagonal under-brace strut
      animGroup.add(makeStrutBetween(
        `basket_brace_${tag}`,
        [sgn * 0.04, L.basketHubY - 0.16, 0],
        [sgn * (L.basketOutX * 0.68), L.basketHubY + 0.05, 0],
        0.011,
        matIron,
        { embed: 0.015, radialSeg: 6 }
      ));

      // Planter bowl suspended below hook
      const yRim = yHook - 0.24;
      const yBot = yRim - 0.15;
      const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, yBot],
        [L.rBasket * 0.56, yBot + 0.02],
        [L.rBasket * 0.92, yBot + 0.09],
        [L.rBasket, yRim - 0.015],
        [L.rBasket * 1.06, yRim],
        [L.rBasket * 0.94, yRim + 0.012],
        [0, yRim + 0.012]
      ], 10));
      const bowlMesh = markNamedPart(makeMesh(`basket_bowl_${tag}`, bowlGeo, matBasket));
      bowlMesh.position.set(xHook, 0, 0);
      animGroup.add(bowlMesh);
      bowlGeo.dispose();

      // 3 Suspension Chains bridging hook into basket rim
      for (let c = 0; c < 3; c++) {
        const ang = (c * Math.PI * 2) / 3 + (sgn > 0 ? 0.3 : -0.3);
        const pRim = [xHook + Math.cos(ang) * (L.rBasket * 0.96), yRim, Math.sin(ang) * (L.rBasket * 0.96)];
        animGroup.add(makeStrutBetween(`basket_chain_${tag}_${c + 1}`, [xHook, yHook - 0.005, 0], pRim, 0.007, matBrass, { embed: 0.012, radialSeg: 6 }));
      }

      // Soil mound + stylized foliage bush + 4 blossoms
      const soilGeo = makeSmoothBlob(L.rBasket * 0.84, { wSeg: 10, hSeg: 6, amp: 0.05, freq: 2.5, scaleX: 1.0, scaleY: 0.36, scaleZ: 1.0, seed: sgn > 0 ? 11 : 17 });
      const soilMesh = makeMesh(`basket_soil_${tag}`, soilGeo, matSoil);
      soilMesh.position.set(xHook, yRim + 0.015, 0);
      animGroup.add(soilMesh);
      soilGeo.dispose();

      const foliageGeo = makeSmoothBlob(L.rBasket * 0.98, { wSeg: 12, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.12, seed: sgn > 0 ? 23 : 31 });
      const foliageMesh = markNamedPart(makeMesh(`basket_foliage_${tag}`, foliageGeo, matFoliage));
      foliageMesh.position.set(xHook, yRim + 0.075, 0);
      foliageMesh.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
      animGroup.add(foliageMesh);
      foliageGeo.dispose();

      const blossomGeo = new THREE.SphereGeometry(0.028, 7, 5);
      for (let b = 0; b < 4; b++) {
        const bAng = (b * Math.PI * 0.5) + 0.45;
        const flower = makeMesh(`basket_blossom_${tag}_${b + 1}`, blossomGeo, matBlossom);
        flower.position.set(
          xHook + Math.cos(bAng) * (L.rBasket * 0.78),
          yRim + 0.09 + (b % 2) * 0.032,
          Math.sin(bAng) * (L.rBasket * 0.78)
        );
        animGroup.add(flower);
      }
      blossomGeo.dispose();
    }
  }

  // 5. Optional Structure: Asymmetric Directional Street Name Plaque (hasStreetSign)
  if (L.hasStreetSign) {
    makeCollarAt('lamp_sign_collar', L.signY, L.rColMid * 0.98, matBrass);

    const signW = 0.46;
    const signH = 0.145;
    const signD = 0.034;
    const signCenterX = L.rColMid + 0.06 + signW * 0.5;

    // Upper & lower horizontal mounting bars embedding into column and sign frame
    for (const [idx, dy] of [[1, 0.048], [2, -0.048]]) {
      animGroup.add(makeStrutBetween(
        `sign_bracket_${idx}`,
        [0.02, L.signY + dy, 0],
        [signCenterX - signW * 0.42, L.signY + dy, 0],
        0.012,
        matIron,
        { embed: 0.016, radialSeg: 6 }
      ));
    }

    const signFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, signD, 0.014, 2, 2.5));
    const signFrame = markNamedPart(makeMesh('lamp_street_sign', signFrameGeo, matIron));
    signFrame.position.set(signCenterX, L.signY, 0);
    animGroup.add(signFrame);
    signFrameGeo.dispose();

    const signFinial = makeMesh('lamp_sign_finial', new THREE.SphereGeometry(0.022, 8, 6), matBrass);
    signFinial.position.set(signCenterX + signW * 0.5 + 0.012, L.signY, 0);
    animGroup.add(signFinial);

    const makeStreetDecal = (decalName, labelText) => makeCanvasDecal(decalName, (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.signBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.signBorder;
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(labelText, w * 0.5, h * 0.52, w - 48);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.12 });

    const matSignFront = makeStreetDecal('mat_sign_front_decal', 'GRAND BLVD');
    const matSignBack = makeStreetDecal('mat_sign_back_decal', 'PARK AVE');

    mountSurfaceDecal('sign_decal_front', signFrame, matSignFront, [signW * 0.88, signH * 0.78], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });
    mountSurfaceDecal('sign_decal_back', signFrame, matSignBack, [signW * 0.88, signH * 0.78], {
      face: '-z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('lamp_head_l', animGroup, [L.armHalfSpan, L.lanternCenterY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('lamp_head_r', animGroup, [-L.armHalfSpan, L.lanternCenterY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.crownTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.signY, L.rColMid + 0.018], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_lamp_post',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.lampHeight * 0.5, 0],
    radius: L.rPedBot,
    height: L.lampHeight,
    axis: 'y',
    layer: 'prop'
  });
  addCollider({
    name: 'col_lamp_arms',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.lanternCenterY + 0.08, 0],
    halfExtents: [L.armHalfSpan + L.rLanternTop * 1.2, 0.34, L.rLanternTop * 1.2],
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