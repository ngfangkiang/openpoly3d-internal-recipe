// Asset: urban_fire_hydrant | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'urban_fire_hydrant',
  name: 'Urban Fire Hydrant',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'destructible_obstacle', 'water_source', 'customizable_colorway'],
  sceneTags: ['urban', 'city', 'street', 'hydrant', 'fire', 'industrial', 'prop', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown above valve nut for small street props or status VFX',
    slot_1: 'Front steamer pumper port (+Z) for fire hose coupling or water jet VFX',
    slot_2: 'Left side hose port (+X) for hose coupling or spray VFX',
    slot_3: 'Right side hose port (-X) for hose coupling or spray VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_red',
      options: ['classic_red', 'municipal_yellow', 'coastal_chrome']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hydrantHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.72,
      max: 1.08,
      step: 0.04
    },
    hasBollards: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasChainsAndGauge: {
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
      label: 'Classic City Hydrant',
      values: {
        colorway: 'classic_red',
        accentColor: '',
        hydrantHeight: 0.86,
        hasBollards: true,
        hasChainsAndGauge: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Curb Hydrant',
      values: {
        colorway: 'municipal_yellow',
        accentColor: '',
        hydrantHeight: 0.72,
        hasBollards: false,
        hasChainsAndGauge: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Heavy Industrial Hydrant',
      values: {
        colorway: 'municipal_yellow',
        accentColor: '#FF9E2C',
        hydrantHeight: 1.04,
        hasBollards: true,
        hasChainsAndGauge: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Beacon Hydrant',
      values: {
        colorway: 'classic_red',
        accentColor: '#00E5FF',
        hydrantHeight: 0.9,
        hasBollards: true,
        hasChainsAndGauge: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Bare Chrome Standpipe',
      values: {
        colorway: 'coastal_chrome',
        accentColor: '#FF3B6B',
        hydrantHeight: 0.96,
        hasBollards: false,
        hasChainsAndGauge: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'urban_traffic_cone',
    'street_utility_box',
    'sidewalk_trash_bin',
    'cast_iron_manhole_cover'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_red', 'municipal_yellow', 'coastal_chrome'], 'classic_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hydrantHeight = clamp(options.hydrantHeight, 0.72, 1.08, 0.86);
  const hasBollards = options.hasBollards !== undefined ? Boolean(options.hasBollards) : true;
  const hasChainsAndGauge = options.hasChainsAndGauge !== undefined ? Boolean(options.hasChainsAndGauge) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hydrantHeight, hasBollards, hasChainsAndGauge, nightMode, scale: scaleVal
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
    classic_red: {
      body: '#C93B4B',
      bonnet: '#E8EDF2',
      iron: '#3A414A',
      brass: '#D4A24C',
      concrete: '#7A828E',
      bollard: '#E5A93C',
      reflect: '#FFF6E5'
    },
    municipal_yellow: {
      body: '#E0A42B',
      bonnet: '#3A414A',
      iron: '#2E333B',
      brass: '#C9973E',
      concrete: '#6F7782',
      bollard: '#C93B4B',
      reflect: '#FF9E2C'
    },
    coastal_chrome: {
      body: '#5D8AA8',
      bonnet: '#B8C4D0',
      iron: '#343C46',
      brass: '#D4A24C',
      concrete: '#828A96',
      bollard: '#3A414A',
      reflect: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_red;
  const reflectHex = resolveHex(accentColor, pal.reflect);

  const S = scaleVal;
  const totalH = hydrantHeight * S;
  const padH = 0.068 * S;
  const padW = (hasBollards ? 0.94 : 0.44) * S;
  const padD = (hasBollards ? 0.48 : 0.44) * S;
  const bodyBaseY = padH - 0.008 * S;
  const barrelH = totalH * 0.70;
  const bonnetH = totalH * 0.175;
  const nutH = 0.048 * S;
  const bonnetBaseY = bodyBaseY + barrelH - 0.010 * S;
  const nutBaseY = bonnetBaseY + bonnetH - 0.006 * S;
  const topY = nutBaseY + nutH;
  const rBase = 0.195 * S;
  const rBarrel = 0.142 * S;
  const rFlange = 0.174 * S;
  const rSteamer = 0.074 * S;
  const rSideNozzle = 0.052 * S;
  const steamerLen = 0.088 * S;
  const sideNozzleLen = 0.078 * S;
  const nozzleY = bodyBaseY + barrelH * 0.68;
  const sideNozzleY = bodyBaseY + barrelH * 0.70;
  const bandY = bodyBaseY + barrelH * 0.36;
  const rBollard = 0.046 * S;
  const bollardH = totalH * 0.64;
  const bollardX = rBase + 0.185 * S;
  const bollardZ = 0.015 * S;
  const rGauge = 0.044 * S;
  const gaugeX = rBarrel + 0.078 * S;
  const gaugeY = sideNozzleY + 0.125 * S;
  const gaugeZ = -0.025 * S;
  const steamerTipZ = rBarrel - 0.018 * S + steamerLen + 0.028 * S;
  const sideTipX = rBarrel - 0.016 * S + sideNozzleLen + 0.024 * S;

  const L = strictLayout({
    S, totalH, padH, padW, padD, bodyBaseY, barrelH, bonnetH, nutH,
    bonnetBaseY, nutBaseY, topY, rBase, rBarrel, rFlange,
    rSteamer, rSideNozzle, steamerLen, sideNozzleLen,
    nozzleY, sideNozzleY, bandY,
    rBollard, bollardH, bollardX, bollardZ,
    rGauge, gaugeX, gaugeY, gaugeZ, steamerTipZ, sideTipX,
    hasBollards, hasChainsAndGauge
  });

  const matConcrete = makeMat('mat_hydrant_concrete', 'stone_mineral', {
    color: pal.concrete,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matBody = makeMat('mat_hydrant_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.42,
    metalness: 0.14,
    hdrMetalness: 0.28,
    clearcoat: 0.25,
    clearcoatRoughness: 0.35,
    weathering: 'subtle'
  });
  const matBonnet = makeMat('mat_hydrant_bonnet', 'secondary_trim', {
    color: pal.bonnet,
    roughness: 0.36,
    metalness: 0.22,
    hdrMetalness: 0.42,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_hydrant_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_hydrant_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBollard = makeMat('mat_hydrant_bollard', 'secondary_trim', {
    color: pal.bollard,
    roughness: 0.44,
    metalness: 0.16,
    hdrMetalness: 0.32,
    weathering: 'subtle'
  });
  const matReflect = makeMat('mat_hydrant_reflect', 'emissive_core', {
    color: reflectHex,
    roughness: 0.22,
    metalness: 0.12,
    emissive: reflectHex,
    emissiveIntensity: nightMode ? 1.25 : 0.12,
    dayEmissive: reflectHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: reflectHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_hydrant_glass', 'glass_clear', {
    color: '#D6F0FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_red;
    const rCol = rHex(applied.accentColor, p.reflect);
    if (matByName.mat_hydrant_concrete) matByName.mat_hydrant_concrete.color.set(p.concrete);
    if (matByName.mat_hydrant_body) matByName.mat_hydrant_body.color.set(p.body);
    if (matByName.mat_hydrant_bonnet) matByName.mat_hydrant_bonnet.color.set(p.bonnet);
    if (matByName.mat_hydrant_iron) matByName.mat_hydrant_iron.color.set(p.iron);
    if (matByName.mat_hydrant_brass) matByName.mat_hydrant_brass.color.set(p.brass);
    if (matByName.mat_hydrant_bollard) matByName.mat_hydrant_bollard.color.set(p.bollard);
    if (matByName.mat_hydrant_reflect) {
      matByName.mat_hydrant_reflect.color.set(rCol);
      setDayEmissive(matByName.mat_hydrant_reflect, rCol, 0.12);
      setNightEmissive(matByName.mat_hydrant_reflect, rCol, 1.25);
    }
  });

  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.padW, L.padH, L.padD, 0.020 * S, {
    segments: 2,
    smoothness: roleProfile.smoothness,
    taper: 0.96
  }));
  const padMesh = markNamedPart(makeMesh('hydrant_curb_pad', padGeo, matConcrete));
  padMesh.position.set(0, L.padH * 0.5, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  const barrelPts = [
    [0, 0],
    [L.rBase, 0],
    [L.rBase, 0.036 * S],
    [L.rBase * 0.94, 0.052 * S],
    [L.rBarrel * 1.10, 0.072 * S],
    [L.rBarrel * 1.03, L.barrelH * 0.24],
    [L.rBarrel * 0.97, L.barrelH * 0.44],
    [L.rBarrel * 1.02, L.barrelH * 0.56],
    [L.rBarrel * 1.05, L.barrelH * 0.84],
    [L.rFlange, L.barrelH * 0.88],
    [L.rFlange, L.barrelH * 0.96],
    [L.rBarrel * 0.96, L.barrelH],
    [0, L.barrelH]
  ];
  const barrelGeo = makeLatheProfile(barrelPts, lodSeg(24, 16));
  const barrelMesh = markNamedPart(makeMesh('hydrant_barrel', barrelGeo, matBody));
  barrelMesh.position.set(0, L.bodyBaseY, 0);
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  const bandGeo = makeLatheProfile([
    [L.rBarrel * 0.95, -0.022 * S],
    [L.rBarrel * 1.07, -0.018 * S],
    [L.rBarrel * 1.07, 0.018 * S],
    [L.rBarrel * 0.95, 0.022 * S]
  ], lodSeg(24, 16));
  const bandMesh = markNamedPart(makeMesh('hydrant_reflect_band', bandGeo, matReflect, false));
  bandMesh.position.set(0, L.bandY, 0);
  animGroup.add(bandMesh);
  bandGeo.dispose();

  const bonnetPts = [
    [0, 0],
    [L.rFlange * 0.96, 0],
    [L.rFlange * 0.96, L.bonnetH * 0.16],
    [L.rBarrel * 0.96, L.bonnetH * 0.30],
    [L.rBarrel * 0.82, L.bonnetH * 0.62],
    [L.rBarrel * 0.56, L.bonnetH * 0.86],
    [L.rBarrel * 0.34, L.bonnetH * 0.96],
    [0, L.bonnetH]
  ];
  const bonnetGeo = makeLatheProfile(bonnetPts, lodSeg(22, 14));
  const bonnetMesh = markNamedPart(makeMesh('hydrant_bonnet', bonnetGeo, matBonnet));
  bonnetMesh.position.set(0, L.bonnetBaseY, 0);
  animGroup.add(bonnetMesh);
  bonnetGeo.dispose();

  const valvePivot = markNamedPart(mountPivotAtLocal('valve_nut_pivot', animGroup, [0, L.nutBaseY, 0], {
    role: 'valve_stem',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const washerGeo = makeLatheProfile([
    [0, 0],
    [0.048 * S, 0],
    [0.048 * S, 0.012 * S],
    [0.036 * S, 0.016 * S],
    [0, 0.016 * S]
  ], lodSeg(16, 12));
  const washerMesh = makeMesh('hydrant_valve_washer', washerGeo, matIron);
  valvePivot.add(washerMesh);
  washerGeo.dispose();

  const pentaPts = [];
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI * 0.5;
    pentaPts.push([Math.cos(a) * 0.034 * S, Math.sin(a) * 0.034 * S]);
  }
  const nutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pentaPts, L.nutH, 0.005 * S, {
    axis: 'y',
    cornerRadius: 0.004 * S,
    bevelSegments: 2
  }));
  const nutMesh = markNamedPart(makeMesh('hydrant_valve_nut', nutGeo, matBrass));
  nutMesh.position.set(0, L.nutH * 0.5 + 0.008 * S, 0);
  valvePivot.add(nutMesh);
  nutGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.018 * S, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const baseBolt = makeMesh(`hydrant_base_bolt_${i + 1}`, boltGeo, matIron);
    baseBolt.position.set(
      Math.cos(ang) * (L.rBase - 0.022 * S),
      L.bodyBaseY + 0.040 * S,
      Math.sin(ang) * (L.rBase - 0.022 * S)
    );
    animGroup.add(baseBolt);

    const flangeBolt = makeMesh(`hydrant_flange_bolt_${i + 1}`, boltGeo, matBrass);
    flangeBolt.position.set(
      Math.cos(ang) * (L.rFlange - 0.018 * S),
      L.bonnetBaseY + L.bonnetH * 0.19,
      Math.sin(ang) * (L.rFlange - 0.018 * S)
    );
    animGroup.add(flangeBolt);
  }
  boltGeo.dispose();

  const steamerCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rSteamer * 1.12, 0],
    [L.rSteamer * 1.12, L.steamerLen * 0.32],
    [L.rSteamer, L.steamerLen * 0.42],
    [L.rSteamer, L.steamerLen * 0.85],
    [L.rSteamer * 0.92, L.steamerLen],
    [0, L.steamerLen]
  ], lodSeg(18, 12));
  const steamerCollar = markNamedPart(makeMesh('hydrant_steamer_nozzle', steamerCollarGeo, matBrass));
  steamerCollar.rotation.x = Math.PI * 0.5;
  steamerCollar.position.set(0, L.nozzleY, L.rBarrel - 0.018 * S);
  animGroup.add(steamerCollar);
  steamerCollarGeo.dispose();

  const steamerCapGeo = makeLatheProfile([
    [0, 0],
    [L.rSteamer * 1.06, 0],
    [L.rSteamer * 1.06, 0.018 * S],
    [L.rSteamer * 0.86, 0.032 * S],
    [0, 0.036 * S]
  ], lodSeg(18, 12));
  const steamerCap = markNamedPart(makeMesh('hydrant_steamer_cap', steamerCapGeo, matBonnet));
  steamerCap.rotation.x = Math.PI * 0.5;
  steamerCap.position.set(0, L.nozzleY, L.rBarrel - 0.018 * S + L.steamerLen - 0.006 * S);
  animGroup.add(steamerCap);
  steamerCapGeo.dispose();

  const lugPts = [];
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI * 0.5;
    lugPts.push([Math.cos(a) * 0.022 * S, Math.sin(a) * 0.022 * S]);
  }
  const frontLugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lugPts, 0.022 * S, 0.004 * S, {
    axis: 'z',
    cornerRadius: 0.003 * S,
    bevelSegments: 2
  }));
  const steamerLug = makeMesh('hydrant_steamer_nut', frontLugGeo, matBrass);
  steamerLug.position.set(0, L.nozzleY, L.rBarrel - 0.018 * S + L.steamerLen + 0.028 * S);
  animGroup.add(steamerLug);
  frontLugGeo.dispose();

  const sideCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rSideNozzle * 1.14, 0],
    [L.rSideNozzle * 1.14, L.sideNozzleLen * 0.34],
    [L.rSideNozzle, L.sideNozzleLen * 0.44],
    [L.rSideNozzle, L.sideNozzleLen * 0.86],
    [L.rSideNozzle * 0.90, L.sideNozzleLen],
    [0, L.sideNozzleLen]
  ], lodSeg(16, 12));
  const sideCapGeo = makeLatheProfile([
    [0, 0],
    [L.rSideNozzle * 1.08, 0],
    [L.rSideNozzle * 1.08, 0.016 * S],
    [L.rSideNozzle * 0.84, 0.028 * S],
    [0, 0.032 * S]
  ], lodSeg(16, 12));
  const sideLugPts = lugPts.map(([px, py]) => [px * 0.82, py * 0.82]);
  const sideLugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sideLugPts, 0.020 * S, 0.0035 * S, {
    axis: 'x',
    cornerRadius: 0.0025 * S,
    bevelSegments: 2
  }));

  for (const [idx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const collar = markNamedPart(makeMesh(`hydrant_side_nozzle_${tag}`, sideCollarGeo, matBrass));
    collar.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    collar.position.set(sx * (L.rBarrel - 0.016 * S), L.sideNozzleY, 0);
    animGroup.add(collar);

    const cap = markNamedPart(makeMesh(`hydrant_side_cap_${tag}`, sideCapGeo, matBonnet));
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (L.rBarrel - 0.016 * S + L.sideNozzleLen - 0.006 * S), L.sideNozzleY, 0);
    animGroup.add(cap);

    const lug = makeMesh(`hydrant_side_nut_${tag}`, sideLugGeo, matBrass);
    lug.position.set(sx * (L.rBarrel - 0.016 * S + L.sideNozzleLen + 0.022 * S), L.sideNozzleY, 0);
    animGroup.add(lug);

    if (idx >= 0 && L.hasChainsAndGauge) {
      const eyeRing = makeMesh(`hydrant_chain_eye_${tag}`, new THREE.TorusGeometry(0.013 * S, 0.0038 * S, 6, 12), matIron);
      eyeRing.position.set(sx * (L.rBarrel - 0.016 * S + L.sideNozzleLen + 0.016 * S), L.sideNozzleY - 0.018 * S, 0);
      animGroup.add(eyeRing);

      const chainPts = [
        [sx * (L.rBarrel * 0.88), L.bonnetBaseY - 0.006 * S, -0.028 * S],
        [sx * (L.rBarrel + 0.048 * S), L.sideNozzleY + 0.032 * S, -0.018 * S],
        [sx * (L.rBarrel + 0.068 * S), L.sideNozzleY - 0.056 * S, -0.008 * S],
        [sx * (L.rBarrel - 0.016 * S + L.sideNozzleLen + 0.012 * S), L.sideNozzleY - 0.018 * S, 0]
      ];
      const chainGeo = makeTaperedTube(chainPts, 0.0062 * S, 10, 6, { profile: 'round' });
      const chainMesh = makeMesh(`hydrant_chain_${tag}`, chainGeo, matIron);
      animGroup.add(chainMesh);
      chainGeo.dispose();
    }
  }
  sideCollarGeo.dispose();
  sideCapGeo.dispose();
  sideLugGeo.dispose();

  const backRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.barrelH * 0.54, 0.036 * S, 0.008 * S, 1, 2.6));
  const backRib = makeMesh('hydrant_back_rib', backRibGeo, matBody);
  backRib.position.set(0, L.bodyBaseY + L.barrelH * 0.44, -(L.rBarrel - 0.004 * S));
  animGroup.add(backRib);
  backRibGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.072 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('hydrant_back_plaque', plaqueGeo, matIron));
  plaqueMesh.position.set(0, L.sideNozzleY, -(L.rBarrel + 0.006 * S));
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matBackPlaqueDecal = makeCanvasDecal('mat_hydrant_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FD-042', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('150 PSI', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 144, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('hydrant_back_decal', plaqueMesh, matBackPlaqueDecal, [0.104 * S, 0.058 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const drainPlugGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.022 * S, 0.024 * S],
    [0.015 * S, 0.032 * S],
    [0, 0.032 * S]
  ], 10);
  const drainPlug = makeMesh('hydrant_back_drain_plug', drainPlugGeo, matBrass);
  drainPlug.rotation.x = -Math.PI * 0.5;
  drainPlug.position.set(0, L.bodyBaseY + 0.11 * S, -(L.rBarrel - 0.006 * S));
  animGroup.add(drainPlug);
  drainPlugGeo.dispose();

  if (L.hasChainsAndGauge) {
    const frontEye = makeMesh('hydrant_chain_eye_front', new THREE.TorusGeometry(0.014 * S, 0.004 * S, 6, 12), matIron);
    frontEye.rotation.y = Math.PI * 0.5;
    frontEye.position.set(0, L.nozzleY - 0.024 * S, L.rBarrel - 0.018 * S + L.steamerLen + 0.018 * S);
    animGroup.add(frontEye);

    const frontChainPts = [
      [0.042 * S, L.bonnetBaseY - 0.008 * S, L.rBarrel * 0.86],
      [0.032 * S, L.nozzleY + 0.028 * S, L.rBarrel + 0.056 * S],
      [0.018 * S, L.nozzleY - 0.068 * S, L.rBarrel + 0.072 * S],
      [0, L.nozzleY - 0.024 * S, L.rBarrel - 0.018 * S + L.steamerLen + 0.014 * S]
    ];
    const frontChainGeo = makeTaperedTube(frontChainPts, 0.0065 * S, 10, 6, { profile: 'round' });
    const frontChain = makeMesh('hydrant_chain_front', frontChainGeo, matIron);
    animGroup.add(frontChain);
    frontChainGeo.dispose();

    makeStrutBetween(
      'hydrant_gauge_stem',
      [L.rBarrel - 0.022 * S, L.gaugeY - 0.032 * S, L.gaugeZ],
      [L.gaugeX, L.gaugeY, L.gaugeZ],
      0.013 * S,
      matBrass,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );

    const gaugeBezelGeo = makeLatheProfile([
      [0, -0.018 * S],
      [L.rGauge, -0.018 * S],
      [L.rGauge * 1.04, 0.012 * S],
      [L.rGauge * 0.94, 0.020 * S],
      [0, 0.020 * S]
    ], lodSeg(18, 12));
    const gaugeBezel = markNamedPart(makeMesh('hydrant_gauge_bezel', gaugeBezelGeo, matBrass));
    gaugeBezel.rotation.x = Math.PI * 0.5;
    gaugeBezel.position.set(L.gaugeX, L.gaugeY, L.gaugeZ);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_hydrant_gauge_dial', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rad = w * 0.46;
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#3A414A';
      ctx2d.lineWidth = 8;
      ctx2d.stroke();
      for (let t = 0; t <= 8; t++) {
        const a = Math.PI * 0.78 + (t / 8) * Math.PI * 1.44;
        ctx2d.strokeStyle = t >= 6 ? '#C93B4B' : '#2E333B';
        ctx2d.lineWidth = t % 2 === 0 ? 6 : 4;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * rad * 0.68, cy + Math.sin(a) * rad * 0.68);
        ctx2d.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
        ctx2d.stroke();
      }
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 7;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + rad * 0.56, cy - rad * 0.34);
      ctx2d.stroke();
      ctx2d.fillStyle = '#2E333B';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('PSI', cx, cy + rad * 0.54, rad * 1.1);
    }, {
      width: 256,
      height: 256,
      clipCircle: true,
      roughness: 0.34,
      metalness: 0.05,
      dayEmissive: '#FFF6E5',
      dayEmissiveIntensity: 0.08,
      nightEmissive: '#FFE8B8',
      nightEmissiveIntensity: 0.85
    });

    mountSurfaceDecal('hydrant_gauge_dial', gaugeBezel, matGaugeDial, [L.rGauge * 1.68, L.rGauge * 1.68], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const lensGeo = makeLatheProfile([
      [0, 0],
      [L.rGauge * 0.88, 0],
      [L.rGauge * 0.88, 0.006 * S],
      [0, 0.010 * S]
    ], lodSeg(16, 12));
    const lensMesh = makeMesh('hydrant_gauge_glass', lensGeo, matGlass, false);
    lensMesh.rotation.x = Math.PI * 0.5;
    lensMesh.position.set(L.gaugeX, L.gaugeY, L.gaugeZ + 0.022 * S);
    animGroup.add(lensMesh);
    lensGeo.dispose();
  }

  if (L.hasBollards) {
    const bollardBaseGeo = makeLatheProfile([
      [0, 0],
      [L.rBollard * 1.42, 0],
      [L.rBollard * 1.42, 0.022 * S],
      [L.rBollard * 1.16, 0.036 * S],
      [0, 0.036 * S]
    ], lodSeg(16, 12));
    const bollardPostGeo = makeLatheProfile([
      [0, 0],
      [L.rBollard, 0],
      [L.rBollard * 0.98, L.bollardH * 0.88],
      [L.rBollard * 0.82, L.bollardH * 0.96],
      [0, L.bollardH]
    ], lodSeg(16, 12));
    const bollardBandGeo = makeLatheProfile([
      [L.rBollard * 0.94, -0.024 * S],
      [L.rBollard * 1.07, -0.020 * S],
      [L.rBollard * 1.07, 0.020 * S],
      [L.rBollard * 0.94, 0.024 * S]
    ], lodSeg(16, 12));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const bx = sx * L.bollardX;
      const bBase = makeMesh(`hydrant_bollard_base_${tag}`, bollardBaseGeo, matIron);
      bBase.position.set(bx, L.bodyBaseY, L.bollardZ);
      animGroup.add(bBase);

      const bPost = markNamedPart(makeMesh(`hydrant_bollard_post_${tag}`, bollardPostGeo, matBollard));
      bPost.position.set(bx, L.bodyBaseY + 0.018 * S, L.bollardZ);
      animGroup.add(bPost);

      const bBand = makeMesh(`hydrant_bollard_band_${tag}`, bollardBandGeo, matReflect, false);
      bBand.position.set(bx, L.bodyBaseY + L.bollardH * 0.76, L.bollardZ);
      animGroup.add(bBand);
    }
    bollardBaseGeo.dispose();
    bollardPostGeo.dispose();
    bollardBandGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.topY + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.nozzleY, L.steamerTipZ], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_muzzle']
  });
  addSocket('slot_2', animGroup, [L.sideTipX, L.sideNozzleY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'vfx_muzzle']
  });
  addSocket('slot_3', animGroup, [-L.sideTipX, L.sideNozzleY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'vfx_muzzle']
  });

  addAutoCollider([barrelMesh, bonnetMesh], {
    name: 'col_hydrant_body',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(padMesh, {
    name: 'col_hydrant_pad',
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