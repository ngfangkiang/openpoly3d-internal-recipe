// Asset: giant_beverage_can | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'giant_beverage_can',
  name: 'Giant Beverage Can',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway', 'night_glow'],
  sceneTags: ['beverage', 'soda', 'can', 'giant', 'minigame', 'pop_art', 'obstacle', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the giant can rim for stacking mini props or powerups',
    interior_socket: 'Inside the recessed drinking aperture for fizz VFX or collectibles',
    slot_1: 'Tip of the hinged pull-tab for attaching status effects or charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_cola',
      options: ['crimson_cola', 'citrus_spark', 'neon_berry']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.15,
      min: 1.70,
      max: 2.65,
      step: 0.05
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    topAccessory: {
      type: 'select',
      group: 'structure',
      default: 'full_party',
      options: ['full_party', 'straw_and_fizz', 'coaster_only', 'clean_can']
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.4,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Mega Fizz Hero Can',
      values: {
        colorway: 'crimson_cola',
        accentColor: '',
        canHeight: 2.15,
        scale: 1.0,
        topAccessory: 'full_party',
        openAmount: 0.4,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Clean Citrus Can',
      values: {
        colorway: 'citrus_spark',
        accentColor: '',
        canHeight: 1.70,
        scale: 0.75,
        topAccessory: 'clean_can',
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Colossal Party Berry Can',
      values: {
        colorway: 'neon_berry',
        accentColor: '',
        canHeight: 2.65,
        scale: 1.30,
        topAccessory: 'full_party',
        openAmount: 0.85,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Neon Night Fizz Can',
      values: {
        colorway: 'neon_berry',
        accentColor: '#00E5FF',
        canHeight: 2.25,
        scale: 1.05,
        topAccessory: 'straw_and_fizz',
        openAmount: 0.65,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Coaster Citrus Display Can',
      values: {
        colorway: 'citrus_spark',
        accentColor: '#FFD13B',
        canHeight: 1.95,
        scale: 0.95,
        topAccessory: 'coaster_only',
        openAmount: 0.25,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'giant_donut_bumper',
    'giant_milk_carton',
    'soda_fountain_dispenser',
    'giant_ice_cube_block'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
    makeBeveledExtrude, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_cola', 'citrus_spark', 'neon_berry'], 'crimson_cola');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canHeight = clamp(options.canHeight, 1.70, 2.65, 2.15);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
  const topAccessory = pick(options.topAccessory, ['full_party', 'straw_and_fizz', 'coaster_only', 'clean_can'], 'full_party');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.4);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, canHeight, scale: scaleVal, topAccessory, openAmount, nightMode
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
    crimson_cola: {
      body: '#D62839',
      trim: '#FFF4E0',
      metal: '#C8D2DC',
      metalDark: '#6C7886',
      coaster: '#8F623B',
      rubber: '#343B46',
      foam: '#FFF7EA',
      liquid: '#4E1A10',
      glow: '#FF9E2C',
      brandTitle: 'MEGA FIZZ',
      brandSub: 'SUPER COLA',
      brandBadge: '500L'
    },
    citrus_spark: {
      body: '#32A846',
      trim: '#FFE047',
      metal: '#CCD6E0',
      metalDark: '#657380',
      coaster: '#8C6842',
      rubber: '#2E3D35',
      foam: '#F6FFE8',
      liquid: '#1E6B2E',
      glow: '#A6FF2E',
      brandTitle: 'ZEST POP',
      brandSub: 'TURBO LIME',
      brandBadge: '500L'
    },
    neon_berry: {
      body: '#3B4CE8',
      trim: '#FF3B8D',
      metal: '#C4D0DE',
      metalDark: '#5E6B7E',
      coaster: '#6B4F78',
      rubber: '#282E42',
      foam: '#F8EEFF',
      liquid: '#231654',
      glow: '#00E5FF',
      brandTitle: 'HYPER BERRY',
      brandSub: 'ZERO-G FIZZ',
      brandBadge: '500L'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_cola;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const hasCoaster = topAccessory === 'full_party' || topAccessory === 'coaster_only';
  const hasStraw = topAccessory === 'full_party' || topAccessory === 'straw_and_fizz';
  const hasDroplets = topAccessory !== 'clean_can';

  const coasterH = hasCoaster ? 0.095 * S : 0.0;
  const canBaseY = coasterH;
  const canH = canHeight * S;
  const canTopY = canBaseY + canH;
  const topDeckY = canTopY - 0.046 * S;
  const rBody = 0.54 * S;
  const rChime = 0.45 * S;
  const rBaseFoot = 0.44 * S;
  const rLidDeck = 0.425 * S;
  const rCoaster = rBody * 1.24;
  const rStraw = 0.044 * S;
  const tabHingeY = topDeckY + 0.022 * S;
  const tabHingeZ = -0.14 * S;
  const apertureZ = 0.19 * S;

  const L = strictLayout({
    S, hasCoaster, hasStraw, hasDroplets,
    coasterH, canBaseY, canH, canTopY, topDeckY,
    rBody, rChime, rBaseFoot, rLidDeck, rCoaster, rStraw,
    tabHingeY, tabHingeZ, apertureZ
  });

  const matBody = makeMat('mat_can_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.34,
    metalness: 0.14,
    hdrMetalness: 0.38,
    clearcoat: 0.45,
    clearcoatRoughness: 0.24,
    aoMode: 'warm'
  });
  const matTrim = makeMat('mat_can_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.46,
    metalness: 0.04
  });
  const matMetal = makeMat('mat_can_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matMetalDark = makeMat('mat_can_metal_dark', 'metal_hardware', {
    color: pal.metalDark,
    roughness: 0.32,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matCoaster = makeMat('mat_can_coaster', 'wood_natural', {
    color: pal.coaster,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork'
  });
  const matRubber = makeMat('mat_can_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matFoam = makeMat('mat_can_foam', 'cloth_accent', {
    color: pal.foam,
    roughness: 0.42,
    metalness: 0.02
  });
  const matGlass = makeMat('mat_can_droplet', 'glass_clear', {
    color: '#D8F3FF',
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.72,
    depthWrite: false
  });
  const matLiquid = makeMat('mat_can_liquid', 'emissive_core', {
    color: pal.liquid,
    roughness: 0.12,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.85 : 0.08,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  const matEmissive = makeMat('mat_can_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_cola;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_can_body) matByName.mat_can_body.color.set(p.body);
    if (matByName.mat_can_trim) matByName.mat_can_trim.color.set(p.trim);
    if (matByName.mat_can_metal) matByName.mat_can_metal.color.set(p.metal);
    if (matByName.mat_can_metal_dark) matByName.mat_can_metal_dark.color.set(p.metalDark);
    if (matByName.mat_can_coaster) matByName.mat_can_coaster.color.set(p.coaster);
    if (matByName.mat_can_rubber) matByName.mat_can_rubber.color.set(p.rubber);
    if (matByName.mat_can_foam) matByName.mat_can_foam.color.set(p.foam);
    if (matByName.mat_can_liquid) {
      matByName.mat_can_liquid.color.set(p.liquid);
      setDayEmissive(matByName.mat_can_liquid, gHex, 0.08);
      setNightEmissive(matByName.mat_can_liquid, gHex, 0.85);
    }
    if (matByName.mat_can_glow) {
      matByName.mat_can_glow.color.set(gHex);
      setDayEmissive(matByName.mat_can_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_can_glow, gHex, 1.45);
    }
  });

  const radialSeg = lodSeg(28, 18);

  // 1. Optional Coaster Plinth Base
  if (L.hasCoaster) {
    const coasterGeo = makeLatheProfile([
      [0, 0],
      [L.rCoaster * 0.96, 0],
      [L.rCoaster, 0.018 * S],
      [L.rCoaster, L.coasterH - 0.018 * S],
      [L.rCoaster * 0.96, L.coasterH],
      [L.rCoaster * 0.80, L.coasterH],
      [L.rCoaster * 0.78, L.coasterH - 0.008 * S],
      [0, L.coasterH - 0.008 * S]
    ], radialSeg, null, 34);
    const coasterMesh = markNamedPart(makeMesh('can_coaster_base', coasterGeo, matCoaster));
    animGroup.add(coasterMesh);
    coasterGeo.dispose();

    const bumperGeo = new THREE.TorusGeometry(L.rCoaster + 0.004 * S, 0.022 * S, 8, radialSeg);
    const bumperMesh = makeMesh('can_coaster_bumper', bumperGeo, matRubber);
    bumperMesh.rotation.x = Math.PI / 2;
    bumperMesh.position.set(0, L.coasterH * 0.5, 0);
    animGroup.add(bumperMesh);
    bumperGeo.dispose();

    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.coasterH * 0.72, 0.055 * S, 0.012 * S, 1, roleProfile.smoothness));
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const cleat = makeMesh(`can_coaster_cleat_${i + 1}`, cleatGeo, matRubber);
      cleat.position.set(Math.sin(ang) * (L.rCoaster - 0.004 * S), L.coasterH * 0.44, Math.cos(ang) * (L.rCoaster - 0.004 * S));
      cleat.rotation.y = ang;
      animGroup.add(cleat);
    }
    cleatGeo.dispose();

    const puddleGeo = makeSmoothBlob(0.14 * S, {
      wSeg: 12, hSeg: 8, amp: 0.14, freq: 2.6, scaleX: 1.35, scaleY: 0.12, scaleZ: 0.95, seed: 19
    });
    const puddleMesh = makeMesh('can_coaster_puddle', puddleGeo, matGlass, false);
    puddleMesh.position.set(-L.rBody * 0.88, L.coasterH + 0.004 * S, L.rBody * 0.58);
    puddleMesh.rotation.y = 0.52;
    animGroup.add(puddleMesh);
    puddleGeo.dispose();
  }

  // 2. Primary Can Silhouette (Watertight 3-Part Lathe: Metallic Heel + Painted Barrel + Metallic Shoulder/Chime)
  const baseRimGeo = makeLatheProfile([
    [0, L.canBaseY + 0.024 * S],
    [L.rBaseFoot * 0.76, L.canBaseY + 0.018 * S],
    [L.rBaseFoot, L.canBaseY],
    [L.rBaseFoot + 0.022 * S, L.canBaseY + 0.012 * S],
    [L.rBody * 0.94, L.canBaseY + 0.088 * S],
    [L.rBody * 0.985, L.canBaseY + 0.165 * S],
    [0, L.canBaseY + 0.165 * S]
  ], radialSeg, null, 38);
  const baseRimMesh = markNamedPart(makeMesh('can_base_rim', baseRimGeo, matMetal));
  animGroup.add(baseRimMesh);
  baseRimGeo.dispose();

  const barrelY0 = L.canBaseY + 0.152 * S;
  const barrelY1 = L.canTopY - 0.185 * S;
  const barrelMidY = (barrelY0 + barrelY1) * 0.5;
  const barrelGeo = makeLatheProfile([
    [0, barrelY0],
    [L.rBody * 0.988, barrelY0],
    [L.rBody, barrelY0 + 0.045 * S],
    [L.rBody * 1.012, barrelMidY],
    [L.rBody, barrelY1 - 0.045 * S],
    [L.rBody * 0.982, barrelY1],
    [0, barrelY1]
  ], radialSeg, null, 42);
  const barrelMesh = markNamedPart(makeMesh('can_painted_barrel', barrelGeo, matBody));
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  const shoulderGeo = makeLatheProfile([
    [0, barrelY1 - 0.015 * S],
    [L.rBody * 0.972, barrelY1 - 0.015 * S],
    [L.rBody * 0.955, L.canTopY - 0.145 * S],
    [L.rChime + 0.032 * S, L.canTopY - 0.085 * S],
    [L.rChime + 0.008 * S, L.canTopY - 0.042 * S],
    [L.rChime + 0.018 * S, L.canTopY - 0.012 * S],
    [L.rChime + 0.006 * S, L.canTopY],
    [L.rChime - 0.014 * S, L.canTopY],
    [L.rLidDeck, L.canTopY - 0.022 * S],
    [L.rLidDeck - 0.006 * S, L.topDeckY],
    [0, L.topDeckY]
  ], radialSeg, null, 36);
  const shoulderMesh = markNamedPart(makeMesh('can_top_shoulder', shoulderGeo, matMetal));
  animGroup.add(shoulderMesh);
  shoulderGeo.dispose();

  // 3. Secondary Graphic Bands, Neon Collar & Mechanical Details
  const makeBandRing = (name, yCenter, bandH, rOuter, mat) => {
    const geo = makeLatheProfile([
      [rOuter - 0.016 * S, yCenter - bandH * 0.5],
      [rOuter, yCenter - bandH * 0.38],
      [rOuter + 0.006 * S, yCenter],
      [rOuter, yCenter + bandH * 0.38],
      [rOuter - 0.016 * S, yCenter + bandH * 0.5]
    ], radialSeg, null, 36);
    const mesh = makeMesh(name, geo, mat);
    animGroup.add(mesh);
    geo.dispose();
    return mesh;
  };

  makeBandRing('can_stripe_lower', barrelY0 + 0.11 * S, 0.095 * S, L.rBody + 0.008 * S, matTrim);
  makeBandRing('can_stripe_upper', barrelY1 - 0.11 * S, 0.095 * S, L.rBody + 0.008 * S, matTrim);

  const heelBeadGeo = new THREE.TorusGeometry(L.rBody * 0.992, 0.012 * S, 8, radialSeg);
  const heelBead = makeMesh('can_heel_bead', heelBeadGeo, matMetalDark);
  heelBead.rotation.x = Math.PI / 2;
  heelBead.position.set(0, barrelY0 + 0.008 * S, 0);
  animGroup.add(heelBead);
  heelBeadGeo.dispose();

  const neonRimGeo = new THREE.TorusGeometry(L.rChime + 0.044 * S, 0.015 * S, 10, radialSeg);
  const neonRim = markNamedPart(makeMesh('can_neon_rim', neonRimGeo, matEmissive, false));
  neonRim.rotation.x = Math.PI / 2;
  neonRim.position.set(0, L.canTopY - 0.092 * S, 0);
  animGroup.add(neonRim);
  neonRimGeo.dispose();

  const shoulderStudGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const stud = makeMesh(`can_shoulder_rivet_${i + 1}`, shoulderStudGeo, matMetalDark);
    stud.position.set(Math.sin(ang) * (L.rChime + 0.024 * S), L.canTopY - 0.064 * S, Math.cos(ang) * (L.rChime + 0.024 * S));
    animGroup.add(stud);
  }
  shoulderStudGeo.dispose();

  // 4. Top-Down Lid Deck Details: Bead Ring, Recessed Drinking Aperture & Scored Flap
  const lidBeadGeo = new THREE.TorusGeometry(L.rLidDeck * 0.84, 0.010 * S, 8, radialSeg);
  const lidBead = makeMesh('can_lid_bead', lidBeadGeo, matMetalDark);
  lidBead.rotation.x = Math.PI / 2;
  lidBead.position.set(0, L.topDeckY + 0.004 * S, 0);
  animGroup.add(lidBead);
  lidBeadGeo.dispose();

  const makeOvalPts = (rx, rz, count) => {
    const pts = [];
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      pts.push([Math.cos(a) * rx, Math.sin(a) * rz]);
    }
    return pts;
  };
  const apOuterPts = makeOvalPts(0.155 * S, 0.125 * S, 18);
  const apInnerPts = makeOvalPts(0.128 * S, 0.098 * S, 16).reverse();
  const apRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(apOuterPts, 0.018 * S, 0.004 * S, {
    axis: 'y', bevelSegments: 1, holes: [apInnerPts]
  }));
  const apRimMesh = markNamedPart(makeMesh('can_aperture_rim', apRimGeo, matMetalDark));
  apRimMesh.position.set(0, L.topDeckY + 0.003 * S, L.apertureZ);
  animGroup.add(apRimMesh);
  apRimGeo.dispose();

  const apLiquidGeo = makeBeveledExtrude(makeOvalPts(0.130 * S, 0.100 * S, 16), 0.010 * S, 0.002 * S, {
    axis: 'y', bevelSegments: 1
  });
  const apLiquidMesh = makeMesh('can_aperture_liquid', apLiquidGeo, matLiquid, false);
  apLiquidMesh.position.set(0, L.topDeckY + 0.001 * S, L.apertureZ);
  animGroup.add(apLiquidMesh);
  apLiquidGeo.dispose();

  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.012 * S, 0.12 * S, 0.004 * S, 1, 2.4));
  const flapMesh = makeMesh('can_score_flap', flapGeo, matMetal);
  flapMesh.position.set(0, L.topDeckY + 0.006 * S - openAmount * 0.014 * S, L.apertureZ - 0.03 * S);
  flapMesh.rotation.x = 0.06 + openAmount * 0.36;
  animGroup.add(flapMesh);
  flapGeo.dispose();

  // 5. Hinged Giant Pull-Tab (`lid_pivot` — Zeroed Rest Pose, opens upward around -X)
  const rivetGeo = makeLatheProfile([
    [0, L.topDeckY - 0.006 * S],
    [0.044 * S, L.topDeckY - 0.006 * S],
    [0.044 * S, L.topDeckY + 0.016 * S],
    [0.036 * S, L.topDeckY + 0.028 * S],
    [0.022 * S, L.topDeckY + 0.034 * S],
    [0, L.topDeckY + 0.034 * S]
  ], 14, null, 34);
  const rivetMesh = markNamedPart(makeMesh('can_tab_rivet', rivetGeo, matMetalDark));
  rivetMesh.position.set(0, 0, L.tabHingeZ);
  animGroup.add(rivetMesh);
  rivetGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.tabHingeY, L.tabHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.18, 0, 0] });

  const tabOuterPts = [
    [-0.088 * S, -0.045 * S],
    [0.088 * S, -0.045 * S],
    [0.108 * S, 0.085 * S],
    [0.095 * S, 0.245 * S],
    [0.045 * S, 0.275 * S],
    [-0.045 * S, 0.275 * S],
    [-0.095 * S, 0.245 * S],
    [-0.108 * S, 0.085 * S]
  ];
  const tabHolePts = [
    [-0.056 * S, 0.075 * S],
    [-0.052 * S, 0.210 * S],
    [0.052 * S, 0.210 * S],
    [0.056 * S, 0.075 * S]
  ];
  const tabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tabOuterPts, 0.022 * S, 0.006 * S, {
    axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2, holes: [tabHolePts]
  }));
  const tabMesh = markNamedPart(makeMesh('can_pull_tab', tabGeo, matMetal));
  tabMesh.position.set(0, 0.008 * S, 0);
  lidOffset.add(tabMesh);
  tabGeo.dispose();

  const gripLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.026 * S, 0.042 * S, 0.009 * S, 1, 2.4));
  const gripLip = makeMesh('can_tab_grip_lip', gripLipGeo, matMetalDark);
  gripLip.position.set(0, 0.018 * S, 0.252 * S);
  lidOffset.add(gripLip);
  gripLipGeo.dispose();

  const tabBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.016 * S, 0.052 * S, 0.006 * S, 1, 2.4));
  const tabBadge = makeMesh('can_tab_badge', tabBadgeGeo, matEmissive, false);
  tabBadge.position.set(0, 0.024 * S, 0.025 * S);
  lidOffset.add(tabBadge);
  tabBadgeGeo.dispose();

  // 6. Optional Giant Bendy Straw & Fizzy Foam Crown
  if (L.hasStraw) {
    const strawPts = [
      [0.04 * S, L.topDeckY - 0.025 * S, L.apertureZ + 0.03 * S],
      [0.05 * S, L.canTopY + 0.14 * S, L.apertureZ + 0.04 * S],
      [0.07 * S, L.canTopY + 0.36 * S, L.apertureZ + 0.06 * S],
      [0.14 * S, L.canTopY + 0.49 * S, L.apertureZ + 0.13 * S],
      [0.27 * S, L.canTopY + 0.53 * S, L.apertureZ + 0.24 * S],
      [0.40 * S, L.canTopY + 0.51 * S, L.apertureZ + 0.34 * S]
    ];
    const strawGeo = makeTaperedTube(strawPts, L.rStraw, lodSeg(22, 14), lodSeg(14, 10), {
      profile: 'round', openEnded: false, capEnds: true
    });
    const strawMesh = markNamedPart(makeMesh('can_straw_tube', strawGeo, matFoam));
    animGroup.add(strawMesh);
    strawGeo.dispose();

    const flexRingGeo = new THREE.TorusGeometry(L.rStraw * 1.14, 0.010 * S, 8, 14);
    for (let i = 0; i < 4; i++) {
      const t = i / 3;
      const fx = (0.085 + t * 0.075) * S;
      const fy = L.canTopY + (0.40 + t * 0.105) * S;
      const fz = L.apertureZ + (0.075 + t * 0.072) * S;
      const ring = makeMesh(`can_straw_flex_${i + 1}`, flexRingGeo, matTrim);
      ring.position.set(fx, fy, fz);
      ring.rotation.set(0.35 + t * 0.65, 0.55, -0.25 - t * 0.32);
      animGroup.add(ring);
    }
    flexRingGeo.dispose();

    const strawStripePts = [
      [0.04 * S + L.rStraw * 0.96, L.topDeckY + 0.04 * S, L.apertureZ + 0.03 * S],
      [0.05 * S - L.rStraw * 0.35, L.canTopY + 0.12 * S, L.apertureZ + 0.04 * S + L.rStraw * 0.92],
      [0.06 * S - L.rStraw * 0.92, L.canTopY + 0.24 * S, L.apertureZ + 0.05 * S - L.rStraw * 0.32],
      [0.07 * S + L.rStraw * 0.30, L.canTopY + 0.35 * S, L.apertureZ + 0.06 * S - L.rStraw * 0.92]
    ];
    const stripeGeo = makeTaperedTube(strawStripePts, 0.011 * S, 14, 8, { profile: 'strap', aspect: 0.45 });
    const stripeMesh = makeMesh('can_straw_stripe', stripeGeo, matBody);
    animGroup.add(stripeMesh);
    stripeGeo.dispose();

    const fizzSpecs = [
      [1, -0.10, 0.042, 0.22, 0.075],
      [2, -0.16, 0.030, 0.15, 0.062],
      [3, 0.14, 0.036, 0.24, 0.068],
      [4, 0.02, 0.054, 0.29, 0.056],
      [5, -0.06, 0.076, 0.28, 0.048],
      [6, 0.19, 0.020, 0.17, 0.050],
      [7, -0.21, 0.016, 0.24, 0.046]
    ];
    for (const [idx, fx, fy, fz, fr] of fizzSpecs) {
      const fGeo = makeSmoothBlob(fr * S, { wSeg: 10, hSeg: 8, amp: 0.09, freq: 2.8, seed: 30 + idx });
      const bubble = makeMesh(`can_fizz_bubble_${idx}`, fGeo, matFoam);
      bubble.position.set(fx * S, L.topDeckY + fy * S, fz * S);
      animGroup.add(bubble);
      fGeo.dispose();
    }
  }

  // 7. Condensation Droplets (Front, Sides & Back-3/4 Polish)
  if (L.hasDroplets) {
    const dropletGeo = makeSmoothBlob(0.026 * S, {
      wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.0, scaleX: 0.82, scaleY: 1.32, scaleZ: 0.72, seed: 41
    });
    const dropletLayout = [
      [0.42, 0.72], [-0.55, 0.64], [1.18, 0.56], [-1.25, 0.76],
      [2.15, 0.68], [-2.35, 0.52], [0.85, 0.32], [-0.95, 0.28]
    ];
    for (let i = 0; i < dropletLayout.length; i++) {
      const [ang, hFrac] = dropletLayout[i];
      const dy = barrelY0 + (barrelY1 - barrelY0) * hFrac;
      const drop = makeMesh(`can_droplet_${i + 1}`, dropletGeo, matGlass, false);
      const rSurf = L.rBody * 1.004;
      drop.position.set(Math.sin(ang) * rSurf, dy, Math.cos(ang) * rSurf);
      drop.rotation.set(0, ang, (rand() - 0.5) * 0.18);
      animGroup.add(drop);
    }
    dropletGeo.dispose();
  }

  // 8. Front Hero Brand Label & Back Nutrition Facts Decals
  const matFrontDecal = makeCanvasDecal('mat_can_front_label', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.save();
    ctx2d.translate(w * 0.5, h * 0.5);
    ctx2d.rotate(-0.14);
    ctx2d.fillStyle = pal.trim;
    ctx2d.fillRect(-w * 0.46, -h * 0.22, w * 0.92, h * 0.44);
    ctx2d.strokeStyle = '#1E242E';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(-w * 0.44, -h * 0.20, w * 0.88, h * 0.40);

    ctx2d.fillStyle = pal.body;
    ctx2d.font = '900 72px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.brandTitle, 0, -18, w * 0.78);

    ctx2d.fillStyle = '#1E242E';
    ctx2d.font = '800 32px sans-serif';
    ctx2d.fillText(pal.brandSub, 0, 48, w * 0.74);
    ctx2d.restore();

    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.82, h * 0.80, 46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#1E242E';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.fillStyle = '#141820';
    ctx2d.font = '900 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.brandBadge, w * 0.82, h * 0.80, 74);
  }, { width: 512, height: 512, roughness: 0.34, metalness: 0.08 });

  mountSurfaceDecal('can_front_label', barrelMesh, matFrontDecal, [L.rBody * 1.48, (barrelY1 - barrelY0) * 0.58], {
    face: '+z',
    surfaceOffset: 0.0055 * S,
    conformToSurface: 'auto',
    conformSegX: 12,
    conformSegY: 4,
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_can_back_nutrition', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF9EE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1D222B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#1D222B';
    ctx2d.font = '900 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('FIZZ FACTS', 22, 46, w - 44);
    ctx2d.fillRect(20, 58, w - 40, 8);

    ctx2d.font = '700 18px sans-serif';
    const rows = [
      ['ENERGY BOOST', '999%'],
      ['CARBONATION', 'MAX'],
      ['SUGAR SPARK', '42g'],
      ['GIANT SIZE', '500L']
    ];
    for (let i = 0; i < rows.length; i++) {
      const ry = 94 + i * 38;
      ctx2d.fillText(rows[i][0], 22, ry, w * 0.58);
      ctx2d.textAlign = 'right';
      ctx2d.fillText(rows[i][1], w - 22, ry, w * 0.28);
      ctx2d.textAlign = 'left';
      ctx2d.fillRect(20, ry + 12, w - 40, 3);
    }

    const bx0 = 26;
    const by0 = h - 98;
    const barPattern = [4, 2, 6, 2, 3, 5, 2, 4, 2, 6, 3, 2, 5, 3, 4, 2, 6, 2, 3, 4];
    let cx = bx0;
    for (let i = 0; i < barPattern.length; i++) {
      const bw = barPattern[i] * 2.4;
      if (i % 2 === 0 && cx + bw < w - 26) {
        ctx2d.fillRect(cx, by0, bw, 66);
      }
      cx += bw + 2.5;
    }
  }, { width: 256, height: 384, roughness: 0.42, metalness: 0.04 });

  mountSurfaceDecal('can_back_nutrition', barrelMesh, matBackDecal, [L.rBody * 0.92, (barrelY1 - barrelY0) * 0.50], {
    face: '-z',
    surfaceOffset: 0.0055 * S,
    conformToSurface: 'auto',
    conformSegX: 10,
    conformSegY: 4,
    parent: animGroup
  });

  // 9. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.canTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.topDeckY, L.apertureZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', lidOffset, [0, 0.024 * S, 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([baseRimMesh, barrelMesh, shoulderMesh], {
    name: 'col_can_body',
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