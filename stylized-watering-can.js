// Asset: stylized_watering_can | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'stylized_watering_can',
  name: 'Stylized Garden Watering Can',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'water_dispenser', 'customizable_colorway'],
  sceneTags: ['garden', 'watering_can', 'outdoor', 'cozy', 'prop', 'craft', 'tool'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top fill chamber for water level, flower sprigs, or small pickups',
    top_stack: 'Top of hinged fill lid for tiny charm or bird placement',
    custom_spout_fx: 'Nozzle tip of spout or shower rose for pouring water stream or sparkle VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sage_enamel',
      options: ['sage_enamel', 'vintage_copper', 'sunflower_tin']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.46,
      step: 0.02
    },
    hasShowerRose: {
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
      step: 0.1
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
      label: 'Sage Enamel Can',
      values: { colorway: 'sage_enamel', accentColor: '', canHeight: 0.36, hasShowerRose: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sunflower Tin',
      values: { colorway: 'sunflower_tin', accentColor: '', canHeight: 0.28, hasShowerRose: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Copper Estate Can',
      values: { colorway: 'vintage_copper', accentColor: '', canHeight: 0.46, hasShowerRose: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Dewdrop Can',
      values: { colorway: 'sage_enamel', accentColor: '#00E5FF', canHeight: 0.38, hasShowerRose: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Long-Spout Copper Pitcher',
      values: { colorway: 'vintage_copper', accentColor: '#FF9E2C', canHeight: 0.42, hasShowerRose: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'terracotta_flower_pot',
    'garden_hand_trowel',
    'wooden_seed_crate',
    'cozy_potting_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeTaperedTube, makeRoundedBox, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sage_enamel', 'vintage_copper', 'sunflower_tin'], 'sage_enamel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canHeight = clamp(options.canHeight, 0.28, 0.46, 0.36);
  const hasShowerRose = options.hasShowerRose !== undefined ? Boolean(options.hasShowerRose) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, canHeight, hasShowerRose, openAmount, nightMode, scale: scaleVal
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
    sage_enamel:    { body: '#4F8B6C', brass: '#D4A24C', iron: '#3A414A', wood: '#9C6B3F', leather: '#6E4726', water: '#4ECDF5', crestBg: '#2F5744' },
    vintage_copper: { body: '#B8643B', brass: '#E2B45C', iron: '#383230', wood: '#7D4E2A', leather: '#5A3620', water: '#66E0FF', crestBg: '#6B341C' },
    sunflower_tin:  { body: '#E6AF3C', brass: '#C98E38', iron: '#434A54', wood: '#8F5E34', leather: '#5E3B22', water: '#38D6B5', crestBg: '#8A5F16' }
  };
  const pal = PALETTES[colorway] || PALETTES.sage_enamel;
  const waterHex = resolveHex(accentColor, pal.water);

  const S = scaleVal;
  const bodyH = canHeight * S;
  const footH = 0.018 * S;
  const rBot = 0.132 * S;
  const rBelly = 0.146 * S;
  const rTop = 0.114 * S;
  const rWell = 0.068 * S;
  const wellDepth = Math.min(0.085 * S, bodyH * 0.28);
  const bodyTopY = footH + bodyH;
  const rLid = rWell + 0.014 * S;
  const lidCenterZ = -0.014 * S;
  const lidHingeY = bodyTopY + 0.012 * S;
  const lidHingeZ = lidCenterZ - rLid;
  const rSpoutBase = 0.032 * S;
  const rSpoutTip = 0.016 * S;
  const rRose = 0.056 * S;
  const roseLen = 0.072 * S;
  const rEmblem = 0.044 * S;
  const gaugeX = -(rBelly + 0.008 * S);

  const L = strictLayout({
    S, bodyH, footH, rBot, rBelly, rTop, rWell, wellDepth,
    bodyTopY, rLid, lidCenterZ, lidHingeY, lidHingeZ,
    rSpoutBase, rSpoutTip, rRose, roseLen, rEmblem, gaugeX
  });

  const bodyMetal = colorway === 'vintage_copper' ? 0.50 : 0.14;
  const bodyRough = colorway === 'vintage_copper' ? 0.34 : 0.44;
  const matBody = makeMat('mat_can_body', 'primary_surface', {
    color: pal.body, roughness: bodyRough, metalness: bodyMetal,
    hdrMetalness: colorway === 'vintage_copper' ? 0.84 : 0.22,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_can_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_can_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
  });
  const matWood = makeMat('mat_can_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matLeather = makeMat('mat_can_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather'
  });
  const matWater = makeMat('mat_can_water', 'emissive_core', {
    color: waterHex, roughness: 0.12, metalness: 0.10,
    emissive: waterHex, emissiveIntensity: nightMode ? 1.25 : 0.16,
    dayEmissive: waterHex, dayEmissiveIntensity: 0.16,
    nightEmissive: waterHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_can_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sage_enamel;
    const wHex = rHex(applied.accentColor, p.water);
    const isCopper = applied.colorway === 'vintage_copper';
    if (matByName.mat_can_body) {
      matByName.mat_can_body.color.set(p.body);
      setBasePbr(matByName.mat_can_body, {
        roughness: isCopper ? 0.34 : 0.44,
        metalness: isCopper ? 0.50 : 0.14,
        hdrMetalness: isCopper ? 0.84 : 0.22
      });
    }
    if (matByName.mat_can_brass) matByName.mat_can_brass.color.set(p.brass);
    if (matByName.mat_can_iron) matByName.mat_can_iron.color.set(p.iron);
    if (matByName.mat_can_wood) matByName.mat_can_wood.color.set(p.wood);
    if (matByName.mat_can_leather) matByName.mat_can_leather.color.set(p.leather);
    if (matByName.mat_can_water) {
      matByName.mat_can_water.color.set(wHex);
      setDayEmissive(matByName.mat_can_water, wHex, 0.16);
      setNightEmissive(matByName.mat_can_water, wHex, 1.25);
    }
  });

  const radialSeg = lodSeg(28, 16);

  // 1. Primary Vessel Body (Watertight Lathe with Recessed Top Fill Chamber)
  const vesselProfile = [
    [0, 0],
    [L.rBot * 0.94, 0],
    [L.rBot * 1.02, L.footH * 0.65],
    [L.rBot * 0.98, L.footH],
    [L.rBelly, L.footH + L.bodyH * 0.34],
    [L.rBelly * 0.96, L.footH + L.bodyH * 0.68],
    [L.rTop, L.bodyTopY - 0.014 * S],
    [L.rTop + 0.010 * S, L.bodyTopY - 0.004 * S],
    [L.rTop + 0.008 * S, L.bodyTopY + 0.008 * S],
    [L.rTop - 0.006 * S, L.bodyTopY + 0.010 * S],
    [L.rWell + 0.008 * S, L.bodyTopY + 0.008 * S],
    [L.rWell, L.bodyTopY - 0.004 * S],
    [L.rWell * 0.96, L.bodyTopY - L.wellDepth],
    [0, L.bodyTopY - L.wellDepth]
  ];
  const bodyGeo = makeLatheProfile(vesselProfile, radialSeg);
  const bodyMesh = markNamedPart(makeMesh('can_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Base protective rim & twin brass reinforcing hoops
  const baseRingGeo = makeLatheProfile([
    [L.rBot * 0.96, 0.002 * S],
    [L.rBot + 0.011 * S, 0.002 * S],
    [L.rBot + 0.013 * S, L.footH * 0.85],
    [L.rBot + 0.006 * S, L.footH * 1.15],
    [L.rBot * 0.96, L.footH * 1.15]
  ], radialSeg);
  const baseRing = markNamedPart(makeMesh('can_base_ring', baseRingGeo, matIron));
  animGroup.add(baseRing);
  baseRingGeo.dispose();

  const makeBand = (name, yCenter, rOuter, bandH) => {
    const geo = makeLatheProfile([
      [rOuter - 0.008 * S, yCenter - bandH * 0.5],
      [rOuter + 0.007 * S, yCenter - bandH * 0.35],
      [rOuter + 0.009 * S, yCenter],
      [rOuter + 0.007 * S, yCenter + bandH * 0.35],
      [rOuter - 0.008 * S, yCenter + bandH * 0.5]
    ], radialSeg);
    const mesh = makeMesh(name, geo, matBrass);
    animGroup.add(mesh);
    geo.dispose();
    return mesh;
  };
  makeBand('can_belly_band_lower', L.footH + L.bodyH * 0.16, L.rBot + 0.007 * S, 0.022 * S);
  makeBand('can_belly_band_upper', L.footH + L.bodyH * 0.86, L.rTop + 0.008 * S, 0.020 * S);

  // Recessed interior water meniscus disc
  const waterY = L.bodyTopY - L.wellDepth * 0.42;
  const waterGeo = makeLatheProfile([
    [0, waterY - 0.008 * S],
    [L.rWell - 0.004 * S, waterY - 0.008 * S],
    [L.rWell - 0.004 * S, waterY + 0.004 * S],
    [L.rWell * 0.55, waterY + 0.001 * S],
    [0, waterY + 0.003 * S]
  ], lodSeg(20, 12));
  const waterMesh = markNamedPart(makeMesh('can_water_surface', waterGeo, matWater, false));
  animGroup.add(waterMesh);
  waterGeo.dispose();

  // 2. Curved Tapered Spout + Root Flange + Support Strut (+Z front)
  const spoutPts = [
    [0, L.footH + L.bodyH * 0.22, L.rBot * 0.62],
    [0, L.footH + L.bodyH * 0.26, L.rBelly + 0.045 * S],
    [0, L.footH + L.bodyH * 0.54, L.rBelly + 0.125 * S],
    [0, L.bodyTopY - 0.010 * S, L.rBelly + 0.190 * S],
    [0, L.bodyTopY + 0.052 * S, L.rBelly + 0.245 * S]
  ];
  const spoutRadii = [L.rSpoutBase * 1.12, L.rSpoutBase, L.rSpoutBase * 0.78, L.rSpoutTip * 1.20, L.rSpoutTip];
  const spoutGeo = makeTaperedTube(spoutPts, spoutRadii, lodSeg(18, 12), lodSeg(14, 10), { capEnds: true });
  const spoutMesh = markNamedPart(makeMesh('can_spout', spoutGeo, matBody));
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, 0],
    [L.rSpoutBase * 1.52, 0],
    [L.rSpoutBase * 1.46, 0.018 * S],
    [L.rSpoutBase * 1.15, 0.026 * S],
    [0, 0.026 * S]
  ], lodSeg(18, 12));
  const flangeMesh = markNamedPart(makeMesh('can_spout_flange', flangeGeo, matBrass));
  flangeMesh.rotation.x = Math.PI * 0.44;
  flangeMesh.position.set(0, L.footH + L.bodyH * 0.24, L.rBelly - 0.014 * S);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  // Diagonal brass support brace between upper front shoulder and spout
  const braceAnchorA = [0, L.bodyTopY - 0.042 * S, L.rTop * 0.86];
  const braceAnchorB = [0, L.bodyTopY - 0.010 * S, L.rBelly + 0.188 * S];
  const braceMesh = markNamedPart(makeStrutBetween('can_spout_brace', braceAnchorA, braceAnchorB, [0.009 * S, 0.008 * S], matBrass, {
    embedA: 0.016 * S, embedB: 0.014 * S, radialSeg: 10, parent: animGroup
  }));

  const spoutCollarGeo = makeLatheProfile([
    [L.rSpoutTip * 1.05, -0.014 * S],
    [L.rSpoutTip * 1.42, -0.010 * S],
    [L.rSpoutTip * 1.42, 0.010 * S],
    [L.rSpoutTip * 1.05, 0.014 * S]
  ], lodSeg(16, 10));
  const spoutCollar = makeMesh('can_spout_brace_collar', spoutCollarGeo, matBrass);
  const pMidPrev = spoutPts[2];
  const pMidNext = spoutPts[3];
  spoutCollar.position.set(0, braceAnchorB[1], braceAnchorB[2]);
  spoutCollar.rotation.x = Math.atan2(pMidNext[2] - pMidPrev[2], pMidNext[1] - pMidPrev[1]);
  animGroup.add(spoutCollar);
  spoutCollarGeo.dispose();

  // 3. Spout Tip Assembly: Detachable Brass Shower Rose (Structure Knob) or Rolled Nozzle Lip
  const pTipPrev = spoutPts[3];
  const pTip = spoutPts[4];
  const tipPitchX = Math.atan2(pTip[2] - pTipPrev[2], pTip[1] - pTipPrev[1]);
  const nozzleGroup = makeGroup('can_nozzle_group');
  nozzleGroup.position.set(pTip[0], pTip[1], pTip[2]);
  nozzleGroup.rotation.x = tipPitchX;
  animGroup.add(nozzleGroup);

  if (hasShowerRose) {
    const roseCollarGeo = makeLatheProfile([
      [0, -0.014 * S],
      [L.rSpoutTip * 1.38, -0.014 * S],
      [L.rSpoutTip * 1.44, 0.006 * S],
      [L.rSpoutTip * 1.24, 0.018 * S],
      [0, 0.018 * S]
    ], lodSeg(18, 12));
    const roseCollar = makeMesh('can_rose_collar', roseCollarGeo, matIron);
    nozzleGroup.add(roseCollar);
    roseCollarGeo.dispose();

    const roseConeGeo = makeLatheProfile([
      [0, 0.012 * S],
      [L.rSpoutTip * 1.18, 0.012 * S],
      [L.rRose * 0.76, L.roseLen * 0.56],
      [L.rRose, L.roseLen * 0.86],
      [L.rRose * 1.03, L.roseLen],
      [L.rRose * 0.92, L.roseLen + 0.006 * S],
      [0, L.roseLen + 0.006 * S]
    ], lodSeg(22, 14));
    const roseCone = markNamedPart(makeMesh('can_rose_cone', roseConeGeo, matBrass));
    nozzleGroup.add(roseCone);
    roseConeGeo.dispose();

    const roseFaceGeo = makeLatheProfile([
      [0, L.roseLen + 0.004 * S],
      [L.rRose * 0.90, L.roseLen + 0.004 * S],
      [L.rRose * 0.86, L.roseLen + 0.013 * S],
      [L.rRose * 0.45, L.roseLen + 0.016 * S],
      [0, L.roseLen + 0.017 * S]
    ], lodSeg(22, 14));
    const roseFace = markNamedPart(makeMesh('can_rose_face', roseFaceGeo, matBrass));
    nozzleGroup.add(roseFace);
    roseFaceGeo.dispose();

    const matRoseDecal = makeCanvasDecal('mat_can_rose_holes', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#B88435';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#6E4718';
      ctx2d.lineWidth = 6;
      ctx2d.stroke();
      ctx2d.fillStyle = '#251B12';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 7, 0, Math.PI * 2);
      ctx2d.fill();
      for (const [ringR, count] of [[w * 0.16, 6], [w * 0.30, 12], [w * 0.40, 16]]) {
        for (let i = 0; i < count; i++) {
          const ang = (i / count) * Math.PI * 2;
          ctx2d.beginPath();
          ctx2d.arc(cx + Math.cos(ang) * ringR, cy + Math.sin(ang) * ringR, 5.5, 0, Math.PI * 2);
          ctx2d.fill();
        }
      }
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.42 });
    mountSurfaceDecal('can_rose_perforations', roseFace, matRoseDecal, [L.rRose * 1.56, L.rRose * 1.56], {
      face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: nozzleGroup
    });

    addSocket('custom_spout_fx', nozzleGroup, [0, L.roseLen + 0.020 * S, 0], [-Math.PI * 0.5, 0, 0], {
      accepts: ['vfx_muzzle', 'vfx_status']
    });
  } else {
    const lipGeo = makeLatheProfile([
      [0, -0.012 * S],
      [L.rSpoutTip * 1.18, -0.012 * S],
      [L.rSpoutTip * 1.32, 0.008 * S],
      [L.rSpoutTip * 1.10, 0.020 * S],
      [0, 0.016 * S]
    ], lodSeg(18, 12));
    const lipMesh = markNamedPart(makeMesh('can_spout_nozzle_lip', lipGeo, matBrass));
    nozzleGroup.add(lipMesh);
    lipGeo.dispose();

    addSocket('custom_spout_fx', nozzleGroup, [0, 0.022 * S, 0], [-Math.PI * 0.5, 0, 0], {
      accepts: ['vfx_muzzle', 'vfx_status']
    });
  }

  // 4. Rear Sculpted Pouring Handle + Riveted Lugs + Leather Grip (-Z Back Detail)
  const rearTopY = L.footH + L.bodyH * 0.84;
  const rearBotY = L.footH + L.bodyH * 0.16;
  const rearHandlePts = [
    [0, rearTopY, -(L.rTop - 0.014 * S)],
    [0, rearTopY + 0.018 * S, -(L.rBelly + 0.062 * S)],
    [0, L.footH + L.bodyH * 0.50, -(L.rBelly + 0.095 * S)],
    [0, rearBotY - 0.014 * S, -(L.rBelly + 0.056 * S)],
    [0, rearBotY, -(L.rBot - 0.014 * S)]
  ];
  const rearHandleGeo = makeTaperedTube(rearHandlePts, 0.013 * S, lodSeg(18, 12), lodSeg(10, 8), {
    profile: 'strap', aspect: 1.45, normalHint: [1, 0, 0], capEnds: true
  });
  const rearHandle = markNamedPart(makeMesh('can_rear_handle', rearHandleGeo, matBrass));
  animGroup.add(rearHandle);
  rearHandleGeo.dispose();

  const rearGripPts = [
    [0, L.footH + L.bodyH * 0.72, -(L.rBelly + 0.084 * S)],
    [0, L.footH + L.bodyH * 0.50, -(L.rBelly + 0.096 * S)],
    [0, L.footH + L.bodyH * 0.28, -(L.rBelly + 0.080 * S)]
  ];
  const rearGripGeo = makeTaperedTube(rearGripPts, [0.017 * S, 0.020 * S, 0.017 * S], lodSeg(12, 8), lodSeg(12, 8), { capEnds: true });
  const rearGrip = markNamedPart(makeMesh('can_rear_grip', rearGripGeo, matLeather));
  animGroup.add(rearGrip);
  rearGripGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const [lName, ly, lz] of [['top', rearTopY, -(L.rTop + 0.002 * S)], ['bot', rearBotY, -(L.rBot + 0.002 * S)]]) {
    const lug = makeMesh(`can_rear_lug_${lName}`, lugGeo, matIron);
    lug.position.set(0, ly, lz);
    animGroup.add(lug);
    for (const sx of [-1, 1]) {
      const rv = makeMesh(`can_rear_rivet_${lName}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      rv.position.set(sx * 0.013 * S, ly, lz - 0.010 * S);
      animGroup.add(rv);
    }
  }
  lugGeo.dispose();

  // 5. Overhead Arched Carry Handle (Positioned Forward of Lid for 100% Hinge Clearance)
  const archBaseY = L.bodyTopY - 0.024 * S;
  const archBaseZ = 0.042 * S;
  const archPeakY = L.bodyTopY + 0.145 * S;
  const archPeakZ = 0.082 * S;
  const archPts = [
    [-(L.rTop + 0.002 * S), archBaseY, archBaseZ],
    [-(L.rTop + 0.016 * S), L.bodyTopY + 0.075 * S, archBaseZ + 0.024 * S],
    [-0.048 * S, archPeakY, archPeakZ],
    [0.048 * S, archPeakY, archPeakZ],
    [L.rTop + 0.016 * S, L.bodyTopY + 0.075 * S, archBaseZ + 0.024 * S],
    [L.rTop + 0.002 * S, archBaseY, archBaseZ]
  ];
  const archGeo = makeTaperedTube(archPts, 0.0095 * S, lodSeg(20, 12), lodSeg(10, 8), { capEnds: true });
  const archHandle = markNamedPart(makeMesh('can_top_handle', archGeo, matIron));
  animGroup.add(archHandle);
  archGeo.dispose();

  const woodGripGeo = makeLatheProfile([
    [0, -0.056 * S],
    [0.014 * S, -0.054 * S],
    [0.019 * S, -0.032 * S],
    [0.021 * S, 0],
    [0.019 * S, 0.032 * S],
    [0.014 * S, 0.054 * S],
    [0, 0.056 * S]
  ], lodSeg(16, 10));
  const woodGrip = markNamedPart(makeMesh('can_top_wood_grip', woodGripGeo, matWood));
  woodGrip.rotation.z = Math.PI * 0.5;
  woodGrip.position.set(0, archPeakY, archPeakZ);
  animGroup.add(woodGrip);
  woodGripGeo.dispose();

  const sideEarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, -0.016 * S], [0.018 * S, -0.016 * S], [0.012 * S, 0.024 * S], [-0.012 * S, 0.024 * S]],
    0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const ear = makeMesh(`can_top_lug_${sx > 0 ? 'l' : 'r'}`, sideEarGeo, matBrass);
    ear.position.set(sx * (L.rTop + 0.004 * S), archBaseY, archBaseZ);
    animGroup.add(ear);
    const pin = makeMesh(`can_top_pin_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matIron);
    pin.position.set(sx * (L.rTop + 0.014 * S), archBaseY + 0.008 * S, archBaseZ);
    animGroup.add(pin);
  }
  sideEarGeo.dispose();

  // 6. Hinged Fill Lid Assembly (Zeroed Rest Pose, Rear Rim Z <= 0, Opens -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.024 * S],
    [0.011 * S, -0.024 * S],
    [0.011 * S, 0.024 * S],
    [0, 0.024 * S]
  ], lodSeg(12, 8));
  const hingeKnuckle = makeMesh('can_lid_hinge_knuckle', hingeKnuckleGeo, matBrass);
  hingeKnuckle.rotation.z = Math.PI * 0.5;
  lidPivot.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const lidDomeGeo = makeLatheProfile([
    [0, -0.004 * S],
    [L.rLid * 0.94, -0.004 * S],
    [L.rLid, 0.004 * S],
    [L.rLid * 0.96, 0.014 * S],
    [L.rLid * 0.62, 0.028 * S],
    [L.rLid * 0.24, 0.034 * S],
    [0, 0.036 * S]
  ], lodSeg(22, 14));
  const lidMesh = markNamedPart(makeMesh('can_lid_dome', lidDomeGeo, matBrass));
  lidMesh.position.set(0, 0, L.rLid);
  lidOffset.add(lidMesh);
  lidDomeGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.008 * S, 0.010 * S],
    [0.018 * S, 0.022 * S],
    [0.014 * S, 0.030 * S],
    [0, 0.032 * S]
  ], lodSeg(14, 10));
  const lidKnob = markNamedPart(makeMesh('can_lid_knob', knobGeo, matIron));
  lidKnob.position.set(0, 0.032 * S, L.rLid);
  lidOffset.add(lidKnob);
  knobGeo.dispose();

  const lidGem = makeMesh('can_lid_dewdrop_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0))), matWater, false);
  lidGem.position.set(0, 0.066 * S, L.rLid);
  lidOffset.add(lidGem);

  // 7. Side Detail & Asymmetric Accents (+X Botanical Medallion, -X Water Sight Gauge)
  const emblemPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    emblemPts.push([Math.cos(a) * L.rEmblem, Math.sin(a) * L.rEmblem]);
  }
  const emblemGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(emblemPts, 0.016 * S, 0.004 * S, { axis: 'x', bevelSegments: 1 }));
  const emblemMesh = markNamedPart(makeMesh('can_emblem_bezel', emblemGeo, matBrass));
  emblemMesh.position.set(L.rBelly - 0.004 * S, L.footH + L.bodyH * 0.52, 0);
  animGroup.add(emblemMesh);
  emblemGeo.dispose();

  const matEmblemDecal = makeCanvasDecal('mat_can_botanical_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.crestBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.47, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E8C468';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#A8E6A1';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy + 56);
    ctx2d.quadraticCurveTo(cx - 8, cy, cx, cy - 52);
    ctx2d.stroke();
    ctx2d.fillStyle = '#7ED982';
    ctx2d.beginPath();
    ctx2d.ellipse(cx - 28, cy - 8, 24, 12, -0.55, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.ellipse(cx + 28, cy - 22, 24, 12, 0.55, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FLORA', cx, cy + 84, w * 0.64);
  }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('can_botanical_decal', emblemMesh, matEmblemDecal, [L.rEmblem * 1.72, L.rEmblem * 1.72], {
    face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // -X Asymmetric Water-Level Sight Glass Gauge
  const gaugeH = L.bodyH * 0.48;
  const gaugeMidY = L.footH + L.bodyH * 0.50;
  const gaugeBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.028 * S, 0.005 * S, 1, 2.6));
  for (const [gTag, gy] of [['top', gaugeMidY + gaugeH * 0.5], ['bot', gaugeMidY - gaugeH * 0.5]]) {
    const brk = makeMesh(`can_gauge_bracket_${gTag}`, gaugeBracketGeo, matBrass);
    brk.position.set(L.gaugeX + 0.008 * S, gy, 0);
    animGroup.add(brk);
  }
  gaugeBracketGeo.dispose();

  const gaugeTubeGeo = makeLatheProfile([
    [0, -gaugeH * 0.5],
    [0.012 * S, -gaugeH * 0.5],
    [0.012 * S, gaugeH * 0.5],
    [0, gaugeH * 0.5]
  ], lodSeg(14, 10));
  const gaugeGlass = markNamedPart(makeMesh('can_gauge_glass', gaugeTubeGeo, matGlass, false));
  gaugeGlass.position.set(L.gaugeX - 0.002 * S, gaugeMidY, 0);
  animGroup.add(gaugeGlass);
  gaugeTubeGeo.dispose();

  const gaugeColH = gaugeH * 0.72;
  const gaugeWaterGeo = makeLatheProfile([
    [0, -gaugeH * 0.46],
    [0.008 * S, -gaugeH * 0.46],
    [0.008 * S, -gaugeH * 0.46 + gaugeColH],
    [0, -gaugeH * 0.46 + gaugeColH]
  ], lodSeg(12, 8));
  const gaugeWater = makeMesh('can_gauge_water_col', gaugeWaterGeo, matWater, false);
  gaugeWater.position.set(L.gaugeX - 0.002 * S, gaugeMidY, 0);
  animGroup.add(gaugeWater);
  gaugeWaterGeo.dispose();

  rivetGeo.dispose();

  // 8. Standard Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.bodyTopY - L.wellDepth * 0.25, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.082 * S, L.rLid], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([bodyMesh, rearHandle, archHandle], {
    name: 'col_watering_can_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([spoutMesh, braceMesh, nozzleGroup], {
    name: 'col_watering_can_spout',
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