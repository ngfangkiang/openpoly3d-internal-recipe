// Asset: blood_swamp_floating_lantern | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Water-floating dark-fantasy blood swamp lantern on a gnarled cypress lotus raft with forged-iron cage,
// pulsing crimson soul-wisp core (core_pivot), asymmetric bog roots, glowing swamp mushrooms, and hanging rune charms.

export const meta = {
  id: 'blood_swamp_floating_lantern',
  name: 'Blood Swamp Floating Lantern',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'water_floating', 'customizable_colorway'],
  sceneTags: ['swamp', 'lantern', 'lamp', 'blood', 'floating', 'dark_fantasy', 'marsh', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the lantern chamber for swapping soul wisps, candles, or relic cores',
    top_stack: 'Top finial ring for hanging chains, wisps, or small perched familiars',
    slot_1: 'Front-left cypress raft rim slot for small offerings, vials, or swamp charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_bog',
      options: ['crimson_bog', 'ashen_mire', 'venom_fen']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lanternHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.85,
      max: 1.55,
      step: 0.05
    },
    hasRuneCharms: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    petalCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 0,
      max: 8,
      step: 2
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Bog Lantern',
      values: {
        colorway: 'crimson_bog', accentColor: '', lanternHeight: 1.15,
        hasRuneCharms: true, petalCount: 6, nightMode: false, scale: 1.0
      }
    },
    compact_min: {
      label: 'Bare Swamp Buoy Lamp',
      values: {
        colorway: 'ashen_mire', accentColor: '', lanternHeight: 0.85,
        hasRuneCharms: false, petalCount: 0, nightMode: false, scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Blood-Lotus Shrine',
      values: {
        colorway: 'crimson_bog', accentColor: '#FF2A55', lanternHeight: 1.55,
        hasRuneCharms: true, petalCount: 8, nightMode: false, scale: 1.3
      }
    },
    night_or_state: {
      label: 'Midnight Soul-Wisp Glow',
      values: {
        colorway: 'ashen_mire', accentColor: '#FF3B6B', lanternHeight: 1.25,
        hasRuneCharms: true, petalCount: 6, nightMode: true, scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Venom Fen Spire',
      values: {
        colorway: 'venom_fen', accentColor: '#39FF88', lanternHeight: 1.40,
        hasRuneCharms: false, petalCount: 4, nightMode: false, scale: 0.95
      }
    }
  },
  relatedAssets: [
    'swamp_cypress_dock_post',
    'blood_marsh_lily_cluster',
    'iron_bog_brazier',
    'cursed_swamp_signpost'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_bog', 'ashen_mire', 'venom_fen'], 'crimson_bog');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lanternHeight = clamp(options.lanternHeight, 0.85, 1.55, 1.15);
  const hasRuneCharms = options.hasRuneCharms !== undefined ? Boolean(options.hasRuneCharms) : true;
  const petalCount = clampInt(options.petalCount, 0, 8, 6);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, lanternHeight, hasRuneCharms, petalCount, nightMode, scale: scaleVal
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
    crimson_bog: {
      wood: '#5C3D2E', iron: '#343840', brass: '#C48B45',
      petal: '#8F2436', moss: '#3E5E3A', glass: '#D96B78', core: '#FF3B5C', shroom: '#FF6B7E'
    },
    ashen_mire: {
      wood: '#4B4542', iron: '#2A2F38', brass: '#9E9689',
      petal: '#6E2B44', moss: '#47574B', glass: '#A882A8', core: '#FF4F7B', shroom: '#D46AFF'
    },
    venom_fen: {
      wood: '#4A4331', iron: '#2D3834', brass: '#B89B49',
      petal: '#3B6E4C', moss: '#4D7838', glass: '#7FD9A8', core: '#39FF88', shroom: '#72FFB0'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_bog;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const totalH = lanternHeight * S;
  const floatH = 0.13 * S;
  const rFloat = 0.34 * S;
  const stemH = Math.max(0.16 * S, totalH * 0.22);
  const cageBotY = floatH + stemH;
  const cageH = Math.max(0.28 * S, totalH * 0.34);
  const cageTopY = cageBotY + cageH;
  const rCage = 0.185 * S;
  const rGlass = 0.142 * S;
  const roofH = Math.max(0.18 * S, totalH * 0.21);
  const roofTopY = cageTopY + roofH;
  const rRoof = 0.295 * S;
  const finialH = 0.14 * S;
  const finialTopY = roofTopY + finialH;
  const coreY = cageBotY + cageH * 0.50;
  const rCore = 0.068 * S;

  const L = strictLayout({
    S, totalH, floatH, rFloat, stemH, cageBotY, cageH, cageTopY,
    rCage, rGlass, roofH, roofTopY, rRoof, finialH, finialTopY, coreY, rCore,
    hasRuneCharms, petalCount
  });

  const weatherMode = roleProfile.weatheringPreset || 'subtle';

  const matWood = makeMat('mat_swamp_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.03,
    microTexture: true, microKind: 'bark', weathering: weatherMode
  });
  const matIron = makeMat('mat_swamp_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88,
    weathering: weatherMode
  });
  const matBrass = makeMat('mat_swamp_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    weathering: weatherMode
  });
  const matPetal = makeMat('mat_blood_petal', 'organic_skin', {
    color: pal.petal, roughness: 0.48, metalness: 0.04,
    aoMode: 'warm'
  });
  const matMoss = makeMat('mat_swamp_moss', 'cloth_accent', {
    color: pal.moss, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.14,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.10,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.38,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matShroom = makeMat('mat_swamp_shroom', 'emissive_core', {
    color: pal.shroom, roughness: 0.38, metalness: 0.02,
    emissive: coreHex, emissiveIntensity: nightMode ? 0.92 : 0.14,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.14,
    nightEmissive: coreHex, nightEmissiveIntensity: 0.92,
    nightUseAccent: true
  });

  registerMaterialEffect(matCore, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.25] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_bog;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_swamp_wood) matByName.mat_swamp_wood.color.set(p.wood);
    if (matByName.mat_swamp_iron) matByName.mat_swamp_iron.color.set(p.iron);
    if (matByName.mat_swamp_brass) matByName.mat_swamp_brass.color.set(p.brass);
    if (matByName.mat_blood_petal) matByName.mat_blood_petal.color.set(p.petal);
    if (matByName.mat_swamp_moss) matByName.mat_swamp_moss.color.set(p.moss);
    if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(cHex);
      setDayEmissive(matByName.mat_lantern_core, cHex, 0.38);
      setNightEmissive(matByName.mat_lantern_core, cHex, 1.55);
    }
    if (matByName.mat_swamp_shroom) {
      matByName.mat_swamp_shroom.color.set(p.shroom);
      setDayEmissive(matByName.mat_swamp_shroom, cHex, 0.14);
      setNightEmissive(matByName.mat_swamp_shroom, cHex, 0.92);
    }
  });

  // 1. Primary Floating Cypress Raft Hull & Iron Tension Band
  const hullGeo = makeLatheProfile([
    [0, 0],
    [L.rFloat * 0.72, 0],
    [L.rFloat * 0.96, L.floatH * 0.32],
    [L.rFloat, L.floatH * 0.68],
    [L.rFloat * 0.92, L.floatH],
    [L.rFloat * 0.68, L.floatH * 0.94],
    [0, L.floatH * 0.94]
  ], 14, null, 38);
  const hullMesh = markNamedPart(makeMesh('swamp_float_hull', hullGeo, matWood));
  animGroup.add(hullMesh);
  hullGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rFloat * 0.97, L.floatH * 0.42],
    [L.rFloat + 0.014 * S, L.floatH * 0.46],
    [L.rFloat + 0.014 * S, L.floatH * 0.74],
    [L.rFloat * 0.95, L.floatH * 0.78],
    [L.rFloat * 0.95, L.floatH * 0.42]
  ], 14, null, 28));
  const bandMesh = markNamedPart(makeMesh('swamp_float_iron_band', bandGeo, matIron));
  animGroup.add(bandMesh);
  bandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rv = makeMesh(`float_band_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(Math.cos(ang) * (L.rFloat + 0.016 * S), L.floatH * 0.60, Math.sin(ang) * (L.rFloat + 0.016 * S));
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // 2. Sculpted Blood-Lotus Petals around Floating Buoy (Structure Knob)
  if (L.petalCount > 0) {
    const petalPts = [
      [0, 0],
      [0.068 * S, 0.042 * S],
      [0.088 * S, 0.125 * S],
      [0.054 * S, 0.205 * S],
      [0, 0.255 * S],
      [-0.054 * S, 0.205 * S],
      [-0.088 * S, 0.125 * S],
      [-0.068 * S, 0.042 * S]
    ];
    const petalGeo = makeBeveledExtrude(petalPts, 0.018 * S, 0.006 * S, {
      axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
    });
    for (let i = 0; i < L.petalCount; i++) {
      const ang = (i / L.petalCount) * Math.PI * 2 + 0.22;
      const tiltJitter = (rand() - 0.5) * 0.08;
      const petal = makeMesh(`blood_lotus_petal_${i + 1}`, petalGeo, matPetal);
      const rAnchor = L.rFloat * 0.86;
      petal.position.set(Math.cos(ang) * rAnchor, L.floatH * 0.78, Math.sin(ang) * rAnchor);
      petal.rotation.order = 'YXZ';
      petal.rotation.y = Math.atan2(Math.cos(ang), Math.sin(ang));
      petal.rotation.x = 1.08 + tiltJitter;
      animGroup.add(petal);
    }
    petalGeo.dispose();
  }

  // 3. Carved Bog-Wood Pedestal Stem & Forged-Iron Claw Struts
  const stemGeo = makeLatheProfile([
    [0, L.floatH - 0.02 * S],
    [0.145 * S, L.floatH - 0.02 * S],
    [0.118 * S, L.floatH + L.stemH * 0.24],
    [0.072 * S, L.floatH + L.stemH * 0.56],
    [0.095 * S, L.floatH + L.stemH * 0.78],
    [0.135 * S, L.cageBotY + 0.018 * S],
    [0, L.cageBotY + 0.018 * S]
  ], 10, null, 34);
  const stemMesh = markNamedPart(makeMesh('swamp_pedestal_stem', stemGeo, matWood));
  animGroup.add(stemMesh);
  stemGeo.dispose();

  const stemRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0.070 * S, L.floatH + L.stemH * 0.48],
    [0.094 * S, L.floatH + L.stemH * 0.52],
    [0.094 * S, L.floatH + L.stemH * 0.62],
    [0.070 * S, L.floatH + L.stemH * 0.66]
  ], 10, null, 24));
  const stemRing = makeMesh('pedestal_brass_collar', stemRingGeo, matBrass);
  animGroup.add(stemRing);
  stemRingGeo.dispose();

  // 4. Forged-Iron Lantern Cage (Base Sill, Upper Crown, 4 Corner Pillars & 4 Claw Ribs)
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.cageBotY - 0.028 * S],
    [L.rCage * 0.86, L.cageBotY - 0.028 * S],
    [L.rCage * 1.12, L.cageBotY + 0.008 * S],
    [L.rCage * 1.06, L.cageBotY + 0.042 * S],
    [0, L.cageBotY + 0.042 * S]
  ], 8, null, 26));
  const plinthMesh = markNamedPart(makeMesh('cage_base_plinth', plinthGeo, matIron));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.cageTopY - 0.032 * S],
    [L.rCage * 1.04, L.cageTopY - 0.032 * S],
    [L.rCage * 1.16, L.cageTopY + 0.006 * S],
    [L.rCage * 0.96, L.cageTopY + 0.032 * S],
    [0, L.cageTopY + 0.032 * S]
  ], 8, null, 26));
  const crownMesh = markNamedPart(makeMesh('cage_top_crown', crownGeo, matIron));
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.034 * S, L.cageH + 0.022 * S, 0.034 * S, 0.008 * S, 2, 2.5
  ));
  const collarStudGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const cx = Math.cos(ang);
    const cz = Math.sin(ang);

    const pillar = makeMesh(`cage_pillar_${i + 1}`, pillarGeo, matIron);
    pillar.position.set(cx * (L.rCage * 0.95), L.cageBotY + L.cageH * 0.5, cz * (L.rCage * 0.95));
    pillar.rotation.y = -ang;
    animGroup.add(pillar);

    const stud = makeMesh(`cage_crown_stud_${i + 1}`, collarStudGeo, matBrass);
    stud.position.set(cx * (L.rCage * 1.14), L.cageTopY - 0.008 * S, cz * (L.rCage * 1.14));
    animGroup.add(stud);

    const clawPts = [
      [cx * (L.rFloat * 0.78), L.floatH * 0.80, cz * (L.rFloat * 0.78)],
      [cx * (L.rFloat * 0.86), L.floatH + L.stemH * 0.45, cz * (L.rFloat * 0.86)],
      [cx * (L.rCage * 1.12), L.cageBotY - 0.01 * S, cz * (L.rCage * 1.12)],
      [cx * (L.rCage * 0.96), L.cageBotY + 0.025 * S, cz * (L.rCage * 0.96)]
    ];
    const clawGeo = makeTaperedTube(clawPts, [0.024 * S, 0.020 * S, 0.016 * S, 0.012 * S], 10, 7);
    const claw = makeMesh(`iron_claw_rib_${i + 1}`, clawGeo, matIron);
    animGroup.add(claw);
    clawGeo.dispose();
  }
  pillarGeo.dispose();
  collarStudGeo.dispose();

  // 5. Front Bronze Medallion & Blood-Swamp Sigil Decal
  const medallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S],
    [0.056 * S, -0.012 * S],
    [0.056 * S, 0.008 * S],
    [0.048 * S, 0.014 * S],
    [0, 0.014 * S]
  ], 14, null, 24));
  const medallion = markNamedPart(makeMesh('lantern_front_medallion', medallionGeo, matBrass));
  medallion.rotation.x = Math.PI / 2;
  medallion.position.set(0, L.cageBotY + 0.004 * S, L.rCage * 1.08);
  animGroup.add(medallion);
  medallionGeo.dispose();

  const matSigilDecal = makeCanvasDecal('mat_swamp_sigil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1418';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF3B5C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.quadraticCurveTo(w * 0.72, h * 0.56, w * 0.5, h * 0.78);
    ctx2d.quadraticCurveTo(w * 0.28, h * 0.56, w * 0.5, h * 0.18);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFD37A';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.34, h * 0.52);
    ctx2d.lineTo(w * 0.66, h * 0.52);
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.22 });

  mountSurfaceDecal('lantern_front_sigil', medallion, matSigilDecal, [0.086 * S, 0.086 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Smoky Crimson Glass Chamber
  const glassGeo = makeLatheProfile([
    [0, L.cageBotY + 0.032 * S],
    [L.rGlass * 0.86, L.cageBotY + 0.032 * S],
    [L.rGlass, L.cageBotY + L.cageH * 0.50],
    [L.rGlass * 0.88, L.cageTopY - 0.024 * S],
    [0, L.cageTopY - 0.024 * S]
  ], 8, null, 28);
  const glassMesh = markNamedPart(makeMesh('lantern_glass_chamber', glassGeo, matGlass, false));
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 7. Pulsing Blood-Wisp Soul Core (core_pivot Standard Energy Core)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.02 * S, bobHz: 0.85 }
  }));

  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const coreCrystal = markNamedPart(makeMesh('core_blood_crystal', coreCrystalGeo, matCore, false));
  coreCrystal.scale.set(0.86, 1.38, 0.86);
  coreCrystal.userData.allowFloat = true;
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const wispHaloGeo = makeSmoothBlob(L.rCore * 0.62, {
    wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: 0.9, scaleY: 1.55, scaleZ: 0.9, seed: 19
  });
  const wispHalo = makeMesh('core_wisp_flame', wispHaloGeo, matCore, false);
  wispHalo.position.set(0, L.rCore * 0.72, 0);
  wispHalo.userData.allowFloat = true;
  corePivot.add(wispHalo);
  wispHaloGeo.dispose();

  // 8. Flared Gothic-Pagoda Swamp Roof, Upturned Eave Hooks & Finial Bail
  const roofGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.cageTopY + 0.015 * S],
    [L.rRoof, L.cageTopY + 0.008 * S],
    [L.rRoof * 0.84, L.cageTopY + L.roofH * 0.24],
    [L.rRoof * 0.56, L.cageTopY + L.roofH * 0.58],
    [L.rRoof * 0.34, L.roofTopY - 0.018 * S],
    [0, L.roofTopY]
  ], 8, null, 28));
  const roofMesh = markNamedPart(makeMesh('lantern_roof_eaves', roofGeo, matIron));
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.roofTopY - 0.015 * S],
    [0.095 * S, L.roofTopY - 0.015 * S],
    [0.072 * S, L.roofTopY + 0.036 * S],
    [0.036 * S, L.roofTopY + 0.068 * S],
    [0, L.roofTopY + 0.074 * S]
  ], 10, null, 24));
  const capMesh = markNamedPart(makeMesh('lantern_roof_cap', capGeo, matBrass));
  animGroup.add(capMesh);
  capGeo.dispose();

  const finialRingGeo = new THREE.TorusGeometry(0.044 * S, 0.011 * S, 8, 16);
  const finialRing = markNamedPart(makeMesh('lantern_finial_ring', finialRingGeo, matIron));
  finialRing.position.set(0, L.roofTopY + 0.095 * S, 0);
  animGroup.add(finialRing);
  finialRingGeo.dispose();

  const spikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.roofTopY + 0.052 * S],
    [0.022 * S, L.roofTopY + 0.052 * S],
    [0.012 * S, L.roofTopY + 0.092 * S],
    [0, L.finialTopY]
  ], 6, null, 20));
  const spikeMesh = makeMesh('lantern_finial_spike', spikeGeo, matBrass);
  animGroup.add(spikeMesh);
  spikeGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const cx = Math.cos(ang);
    const cz = Math.sin(ang);
    const hornPts = [
      [cx * (L.rRoof * 0.78), L.cageTopY + 0.024 * S, cz * (L.rRoof * 0.78)],
      [cx * (L.rRoof * 1.02), L.cageTopY + 0.018 * S, cz * (L.rRoof * 1.02)],
      [cx * (L.rRoof * 1.14), L.cageTopY + 0.078 * S, cz * (L.rRoof * 1.14)]
    ];
    const hornGeo = makeTaperedTube(hornPts, [0.018 * S, 0.014 * S, 0.006 * S], 8, 6);
    const horn = makeMesh(`roof_eave_horn_${i + 1}`, hornGeo, matBrass);
    animGroup.add(horn);
    hornGeo.dispose();
  }

  // 9. Asymmetric Swamp Moss Cushions & Glowing Bog Mushrooms (Back-3/4 & Top-Down Detail)
  const mossGeo1 = makeSmoothBlob(0.088 * S, {
    wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.35, scaleY: 0.42, scaleZ: 0.95, seed: 31
  });
  const moss1 = markNamedPart(makeMesh('swamp_moss_pad_1', mossGeo1, matMoss));
  moss1.position.set(0.14 * S, L.floatH * 0.96, -0.11 * S);
  moss1.rotation.y = 0.45;
  animGroup.add(moss1);
  mossGeo1.dispose();

  const mossGeo2 = makeSmoothBlob(0.068 * S, {
    wSeg: 10, hSeg: 8, amp: 0.15, freq: 3.4, scaleX: 1.15, scaleY: 0.38, scaleZ: 0.85, seed: 47
  });
  const moss2 = makeMesh('swamp_moss_pad_2', mossGeo2, matMoss);
  moss2.position.set(-0.15 * S, L.floatH * 0.95, 0.09 * S);
  moss2.rotation.y = -0.6;
  animGroup.add(moss2);
  mossGeo2.dispose();

  const shroomSpecs = [
    { x: 0.16 * S, z: -0.10 * S, h: 0.075 * S, rCap: 0.038 * S, tiltZ: -0.14 },
    { x: 0.11 * S, z: -0.15 * S, h: 0.056 * S, rCap: 0.028 * S, tiltZ: 0.12 },
    { x: -0.16 * S, z: 0.11 * S, h: 0.050 * S, rCap: 0.026 * S, tiltZ: 0.16 }
  ];
  for (let i = 0; i < shroomSpecs.length; i++) {
    const sp = shroomSpecs[i];
    const stGeo = makeLatheProfile([
      [0, -0.015 * S],
      [sp.rCap * 0.34, -0.015 * S],
      [sp.rCap * 0.24, sp.h * 0.65],
      [sp.rCap * 0.30, sp.h],
      [0, sp.h]
    ], 8);
    const stMesh = makeMesh(`swamp_shroom_stem_${i + 1}`, stGeo, matWood);
    stMesh.position.set(sp.x, L.floatH * 0.94, sp.z);
    stMesh.rotation.z = sp.tiltZ;
    animGroup.add(stMesh);
    stGeo.dispose();

    const cpGeo = makeLatheProfile([
      [0, sp.h * 0.88],
      [sp.rCap, sp.h * 0.88],
      [sp.rCap * 0.82, sp.h * 1.18],
      [sp.rCap * 0.36, sp.h * 1.38],
      [0, sp.h * 1.42]
    ], 10);
    const cpMesh = makeMesh(`swamp_shroom_cap_${i + 1}`, cpGeo, matShroom, false);
    cpMesh.position.set(sp.x, L.floatH * 0.94, sp.z);
    cpMesh.rotation.z = sp.tiltZ;
    animGroup.add(cpMesh);
    cpGeo.dispose();
  }

  // 10. Hanging Arcane Rune Charms & Asymmetric Climbing Bog Roots (Structure Knob)
  if (L.hasRuneCharms) {
    const matCharmDecal = makeCanvasDecal('mat_rune_charm_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3B2820';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#C48B45';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FF3B5C';
      ctx2d.font = 'bold 42px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('BLOOD', w * 0.5, h * 0.32, w - 28);
      ctx2d.strokeStyle = '#FF3B5C';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.48);
      ctx2d.lineTo(w * 0.5, h * 0.82);
      ctx2d.moveTo(w * 0.30, h * 0.62);
      ctx2d.lineTo(w * 0.70, h * 0.62);
      ctx2d.stroke();
    }, { width: 128, height: 256, roughness: 0.62, metalness: 0.08 });

    const charmAngles = [0.68, 2.75, -1.25];
    const charmW = 0.056 * S;
    const charmH = 0.118 * S;
    const charmD = 0.012 * S;
    const charmGeo = makeRoundedBox(charmW, charmH, charmD, 0.004 * S, 1, 2.4);

    for (let i = 0; i < charmAngles.length; i++) {
      const ang = charmAngles[i];
      const rHang = L.rRoof * 0.90;
      const hx = Math.cos(ang) * rHang;
      const hz = Math.sin(ang) * rHang;
      const topY = L.cageTopY + 0.014 * S;
      const tagY = topY - 0.085 * S;

      makeStrutBetween(`charm_chain_${i + 1}`, [hx, topY, hz], [hx, tagY + charmH * 0.46, hz], 0.0055 * S, matIron, {
        embed: 0.012 * S, radialSeg: 6, parent: animGroup
      });

      const charm = markNamedPart(makeMesh(`rune_charm_tag_${i + 1}`, charmGeo, matBrass));
      charm.position.set(hx, tagY, hz);
      charm.rotation.y = Math.atan2(hx, hz);
      charm.rotation.x = 0.06 * (i % 2 === 0 ? 1 : -1);
      animGroup.add(charm);

      mountSurfaceDecal(`rune_charm_script_${i + 1}`, charm, matCharmDecal, [charmW * 0.86, charmH * 0.86], {
        face: '+z',
        surfaceOffset: 0.0035 * S,
        parent: animGroup
      });
    }
    charmGeo.dispose();

    const root1Pts = [
      [-0.22 * S, L.floatH * 0.76, -0.14 * S],
      [-0.14 * S, L.floatH + L.stemH * 0.42, -0.12 * S],
      [-0.16 * S, L.cageBotY + 0.02 * S, -0.14 * S],
      [-0.19 * S, L.cageBotY + L.cageH * 0.48, -0.12 * S],
      [-0.15 * S, L.cageBotY + L.cageH * 0.82, -0.17 * S]
    ];
    const root1Geo = makeTaperedTube(root1Pts, [0.024 * S, 0.020 * S, 0.017 * S, 0.013 * S, 0.007 * S], 14, 7);
    const root1 = markNamedPart(makeMesh('climbing_bog_root_1', root1Geo, matWood));
    animGroup.add(root1);
    root1Geo.dispose();

    const root2Pts = [
      [0.24 * S, L.floatH * 0.72, 0.08 * S],
      [0.16 * S, L.floatH + L.stemH * 0.25, 0.14 * S],
      [0.08 * S, L.floatH + L.stemH * 0.72, 0.11 * S],
      [-0.04 * S, L.cageBotY + 0.01 * S, 0.13 * S]
    ];
    const root2Geo = makeTaperedTube(root2Pts, [0.022 * S, 0.017 * S, 0.013 * S, 0.008 * S], 12, 7);
    const root2 = makeMesh('climbing_bog_root_2', root2Geo, matWood);
    animGroup.add(root2);
    root2Geo.dispose();
  }

  // 11. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.coreY, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.rFloat * 0.56, L.floatH, L.rFloat * 0.42], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_blood_swamp_lantern',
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