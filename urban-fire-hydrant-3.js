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
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_prop', 'water_source', 'customizable_colorway'],
  sceneTags: ['urban', 'city', 'street', 'hydrant', 'fire', 'industrial', 'destructible', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top pentagon operating nut for wrench attachment or status signifiers',
    front_port: 'Front pumper nozzle outlet for fire hose coupling or water spray VFX',
    slot_1: 'Left side hose nozzle outlet for secondary hose coupling or spray VFX',
    slot_2: 'Right side hose nozzle outlet for secondary hose coupling or spray VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_red',
      options: ['classic_red', 'municipal_yellow', 'industrial_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hydrantHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.72,
      max: 1.12,
      step: 0.04
    },
    hasGuardBollards: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasNozzleChains: {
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
      label: 'Classic Street Hydrant',
      values: {
        colorway: 'classic_red',
        accentColor: '',
        hydrantHeight: 0.88,
        hasGuardBollards: true,
        hasNozzleChains: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Alley Hydrant',
      values: {
        colorway: 'industrial_teal',
        accentColor: '',
        hydrantHeight: 0.72,
        hasGuardBollards: false,
        hasNozzleChains: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Heavy High-Pressure Hydrant',
      values: {
        colorway: 'municipal_yellow',
        accentColor: '',
        hydrantHeight: 1.12,
        hasGuardBollards: true,
        hasNozzleChains: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Reflective Hydrant',
      values: {
        colorway: 'classic_red',
        accentColor: '#00E5FF',
        hydrantHeight: 0.92,
        hasGuardBollards: true,
        hasNozzleChains: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Unchained Curb Hydrant',
      values: {
        colorway: 'municipal_yellow',
        accentColor: '#FF9E2C',
        hydrantHeight: 0.96,
        hasGuardBollards: true,
        hasNozzleChains: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'urban_traffic_cone_set',
    'street_steel_bollard',
    'cast_iron_manhole_cover',
    'sidewalk_trash_receptacle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_red', 'municipal_yellow', 'industrial_teal'], 'classic_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hydrantHeight = clamp(options.hydrantHeight, 0.72, 1.12, 0.88);
  const hasGuardBollards = options.hasGuardBollards !== undefined ? Boolean(options.hasGuardBollards) : true;
  const hasNozzleChains = options.hasNozzleChains !== undefined ? Boolean(options.hasNozzleChains) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hydrantHeight, hasGuardBollards, hasNozzleChains, nightMode, scale: scaleVal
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
      body: '#C9353B',
      iron: '#38404A',
      brass: '#D4A24C',
      concrete: '#8A8F96',
      reflective: '#F4F1E8',
      glow: '#FF9E2C',
      bollard: '#E2A829'
    },
    municipal_yellow: {
      body: '#E2A829',
      iron: '#343B44',
      brass: '#C9983E',
      concrete: '#828890',
      reflective: '#F5F7FA',
      glow: '#00E5FF',
      bollard: '#C9353B'
    },
    industrial_teal: {
      body: '#2E7D82',
      iron: '#363E48',
      brass: '#D4A24C',
      concrete: '#7D848D',
      reflective: '#ECF2F5',
      glow: '#FF9E2C',
      bollard: '#D99B2B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthH = 0.068 * S;
  const plinthW = (hasGuardBollards ? 0.96 : 0.56) * S;
  const plinthD = 0.58 * S;
  const barrelBaseY = plinthH - 0.010 * S;
  const barrelH = hydrantHeight * S;
  const rBaseFlange = 0.215 * S;
  const rBaseCollar = 0.162 * S;
  const rWaist = 0.132 * S;
  const rBelly = 0.146 * S;
  const rNeck = 0.128 * S;
  const rBonnetFlange = 0.172 * S;
  const rDomeBase = 0.144 * S;
  const rTopLanding = 0.056 * S;

  const baseFlangeTopY = barrelBaseY + 0.048 * S;
  const waistStartY = barrelBaseY + 0.10 * S;
  const nozzleY = barrelBaseY + barrelH * 0.54;
  const sideNozzleY = barrelBaseY + barrelH * 0.58;
  const neckBandY = barrelBaseY + barrelH * 0.74;
  const bonnetFlangeY = barrelBaseY + barrelH * 0.80;
  const topNutY = barrelBaseY + barrelH - 0.006 * S;
  const nutH = 0.058 * S;

  const rNozzleFront = 0.082 * S;
  const frontNozzleLen = 0.105 * S;
  const frontNozzleTipZ = rBelly + frontNozzleLen - 0.018 * S;

  const rNozzleSide = 0.060 * S;
  const sideNozzleLen = 0.095 * S;
  const sideNozzleTipX = rBelly + sideNozzleLen - 0.016 * S;

  const rGauge = 0.044 * S;
  const rBolt = 0.015 * S;
  const rBollard = 0.042 * S;
  const bollardX = Math.max(sideNozzleTipX + rBollard + 0.095 * S, 0.36 * S);
  const bollardZ = 0.02 * S;
  const bollardH = barrelH * 0.76;

  const L = strictLayout({
    S, plinthH, plinthW, plinthD, barrelBaseY, barrelH,
    rBaseFlange, rBaseCollar, rWaist, rBelly, rNeck, rBonnetFlange, rDomeBase, rTopLanding,
    baseFlangeTopY, waistStartY, nozzleY, sideNozzleY, neckBandY, bonnetFlangeY, topNutY, nutH,
    rNozzleFront, frontNozzleLen, frontNozzleTipZ,
    rNozzleSide, sideNozzleLen, sideNozzleTipX,
    rGauge, rBolt, rBollard, bollardX, bollardZ, bollardH,
    hasGuardBollards, hasNozzleChains
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const segRad = lodSeg(22, 14);

  const matConcrete = makeMat('mat_hydrant_concrete', 'stone_mineral', {
    color: pal.concrete,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matBody = makeMat('mat_hydrant_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.42,
    metalness: 0.14,
    hdrMetalness: 0.32,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_hydrant_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_hydrant_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matBollard = makeMat('mat_hydrant_bollard', 'cloth_accent', {
    color: pal.bollard,
    roughness: 0.44,
    metalness: 0.16,
    hdrMetalness: 0.36,
    weathering: 'subtle'
  });
  const matReflective = makeMat('mat_hydrant_reflective', 'emissive_core', {
    color: pal.reflective,
    roughness: 0.18,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.20 : 0.10,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.20,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_hydrant_glass', 'glass_clear', {
    color: '#AEE4FA',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });

  const matMedallionDecal = makeCanvasDecal('mat_hydrant_medallion_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.48;
    ctx2d.fillStyle = '#3B2B14';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E5B95C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 10, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F7E3B5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('H-42', cx, cy - 18, w * 0.68);
    ctx2d.fillStyle = '#E5B95C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('150 PSI', cx, cy + 36, w * 0.64);
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.30,
    metalness: 0.35
  });

  const matGaugeDecal = makeCanvasDecal('mat_hydrant_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.47;
    ctx2d.fillStyle = '#19222C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 6, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i <= 8; i++) {
      const ang = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
      ctx2d.strokeStyle = i >= 6 ? '#FF4D4F' : '#DCE6F2';
      ctx2d.lineWidth = i % 2 === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * (r * 0.62), cy + Math.sin(ang) * (r * 0.62));
      ctx2d.lineTo(cx + Math.cos(ang) * (r * 0.82), cy + Math.sin(ang) * (r * 0.82));
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#FF5252';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.52, cy - r * 0.36);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6C16C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#9BD8F4';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BAR', cx, cy + r * 0.46, w * 0.45);
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.22,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.95 : 0.08,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matStencilDecal = makeCanvasDecal('mat_hydrant_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5B23A';
    ctx2d.fillRect(0, 0, 22, h);
    ctx2d.fillRect(w - 22, 0, 22, h);
    ctx2d.fillStyle = '#F2EFE6';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FD-07  MAIN', w * 0.5, h * 0.5, w * 0.72);
  }, {
    width: 256,
    height: 64,
    roughness: 0.55,
    metalness: 0.08
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hydrant_body) matByName.mat_hydrant_body.color.set(p.body);
    if (matByName.mat_hydrant_iron) matByName.mat_hydrant_iron.color.set(p.iron);
    if (matByName.mat_hydrant_brass) matByName.mat_hydrant_brass.color.set(p.brass);
    if (matByName.mat_hydrant_concrete) matByName.mat_hydrant_concrete.color.set(p.concrete);
    if (matByName.mat_hydrant_bollard) matByName.mat_hydrant_bollard.color.set(p.bollard);
    if (matByName.mat_hydrant_reflective) {
      matByName.mat_hydrant_reflective.color.set(p.reflective);
      setDayEmissive(matByName.mat_hydrant_reflective, gHex, 0.10);
      setNightEmissive(matByName.mat_hydrant_reflective, gHex, 1.20);
    }
    if (matByName.mat_hydrant_gauge_decal) {
      setDayEmissive(matByName.mat_hydrant_gauge_decal, gHex, 0.08);
      setNightEmissive(matByName.mat_hydrant_gauge_decal, gHex, 0.95);
    }
  });

  // 1. Concrete Sidewalk Plinth & Curb Grate
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, {
    segments: 2,
    smoothness: smoothVal,
    taper: 0.95
  }));
  const plinthMesh = markNamedPart(makeMesh('hydrant_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  mountSurfaceDecal('hydrant_plinth_stencil', plinthMesh, matStencilDecal, [0.22 * S, 0.044 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const grateFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.014 * S, 0.10 * S, 0.004 * S, 1, 2.8));
  const grateFrame = makeMesh('hydrant_rear_grate', grateFrameGeo, matIron);
  grateFrame.position.set(0.11 * S, L.plinthH + 0.003 * S, -L.plinthD * 0.30);
  animGroup.add(grateFrame);
  grateFrameGeo.dispose();

  // 2. Main Sculpted Cast-Iron Hydrant Barrel & Domed Bonnet
  const barrelPairs = [
    [0, 0],
    [L.rBaseFlange, 0],
    [L.rBaseFlange, 0.040 * S],
    [L.rBaseFlange * 0.94, 0.052 * S],
    [L.rBaseCollar, 0.062 * S],
    [L.rBaseCollar * 0.96, 0.105 * S],
    [L.rWaist, 0.145 * S],
    [L.rWaist * 1.03, L.barrelH * 0.34],
    [L.rBelly, L.barrelH * 0.50],
    [L.rBelly * 1.01, L.barrelH * 0.62],
    [L.rNeck, L.barrelH * 0.70],
    [L.rNeck, L.barrelH * 0.77],
    [L.rBonnetFlange, L.barrelH * 0.79],
    [L.rBonnetFlange, L.barrelH * 0.835],
    [L.rDomeBase, L.barrelH * 0.855],
    [L.rDomeBase * 0.92, L.barrelH * 0.915],
    [L.rDomeBase * 0.72, L.barrelH * 0.965],
    [L.rTopLanding, L.barrelH * 0.992],
    [L.rTopLanding * 0.85, L.barrelH],
    [0, L.barrelH]
  ];
  const barrelGeo = makeLatheProfile(barrelPairs, segRad, null, 38);
  const barrelMesh = markNamedPart(makeMesh('hydrant_barrel', barrelGeo, matBody));
  barrelMesh.position.set(0, L.barrelBaseY, 0);
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  // Base iron mounting skirt ring (stepped cleanly above plinth)
  const skirtPairs = [
    [0, 0],
    [L.rBaseFlange + 0.012 * S, 0],
    [L.rBaseFlange + 0.012 * S, 0.028 * S],
    [L.rBaseFlange + 0.004 * S, 0.038 * S],
    [0, 0.038 * S]
  ];
  const skirtGeo = bakeConvexEdgeHighlight(makeLatheProfile(skirtPairs, segRad, null, 35));
  const skirtMesh = makeMesh('hydrant_base_skirt', skirtGeo, matIron);
  skirtMesh.position.set(0, L.barrelBaseY + 0.002 * S, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  // 3. Vertical Cast-Iron Fluting Ribs (Lower Barrel Rhythm)
  const ribH = L.barrelH * 0.28;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, ribH, 0.024 * S, 0.008 * S, {
    segments: 2,
    smoothness: 2.35
  }));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rib = makeMesh(`hydrant_barrel_rib_${i}`, ribGeo, matBody);
    const rPlace = L.rWaist - 0.002 * S;
    rib.position.set(Math.sin(ang) * rPlace, L.barrelBaseY + L.barrelH * 0.25, Math.cos(ang) * rPlace);
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 4. Flange Bolts (Base & Bonnet)
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.024 * S, 6);
  const bonnetBoltGeo = new THREE.CylinderGeometry(L.rBolt * 0.85, L.rBolt * 0.85, 0.020 * S, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const rBaseBolt = L.rBaseFlange - 0.024 * S;
    const baseBolt = makeMesh(`hydrant_base_bolt_${i}`, boltGeo, matBrass);
    baseBolt.position.set(Math.sin(ang) * rBaseBolt, L.baseFlangeTopY + 0.002 * S, Math.cos(ang) * rBaseBolt);
    animGroup.add(baseBolt);

    const angBon = ang + Math.PI / 6;
    const rBonBolt = L.rBonnetFlange - 0.016 * S;
    const bonBolt = makeMesh(`hydrant_bonnet_bolt_${i}`, bonnetBoltGeo, matIron);
    bonBolt.position.set(Math.sin(angBon) * rBonBolt, L.barrelBaseY + L.barrelH * 0.842, Math.cos(angBon) * rBonBolt);
    animGroup.add(bonBolt);
  }
  boltGeo.dispose();
  bonnetBoltGeo.dispose();

  // 5. Localized Reflective Safety Collar Band (< 5% surface area)
  const bandPairs = [
    [0, 0],
    [L.rNeck + 0.009 * S, 0],
    [L.rNeck + 0.011 * S, 0.018 * S],
    [L.rNeck + 0.011 * S, 0.044 * S],
    [L.rNeck + 0.009 * S, 0.052 * S],
    [0, 0.052 * S]
  ];
  const bandGeo = makeLatheProfile(bandPairs, segRad, null, 35);
  const bandMesh = markNamedPart(makeMesh('hydrant_reflective_band', bandGeo, matReflective, false));
  bandMesh.position.set(0, L.neckBandY - 0.026 * S, 0);
  animGroup.add(bandMesh);
  bandGeo.dispose();

  // 6. Front Pumper Nozzle (+Z) with Brass Cap, Wrench Lug & Circular Medallion
  const frontCollarPairs = [
    [0, 0],
    [L.rNozzleFront * 1.18, 0],
    [L.rNozzleFront * 1.14, 0.024 * S],
    [L.rNozzleFront * 0.98, 0.040 * S],
    [L.rNozzleFront * 0.98, 0.068 * S],
    [0, 0.068 * S]
  ];
  const frontCollarGeo = makeLatheProfile(frontCollarPairs, lodSeg(18, 12), null, 35);
  const frontCollar = markNamedPart(makeMesh('nozzle_front_collar', frontCollarGeo, matBody));
  frontCollar.rotation.x = Math.PI * 0.5;
  frontCollar.position.set(0, L.nozzleY, L.rBelly - 0.028 * S);
  animGroup.add(frontCollar);
  frontCollarGeo.dispose();

  const frontCapPairs = [
    [0, 0],
    [L.rNozzleFront * 1.06, 0],
    [L.rNozzleFront * 1.06, 0.028 * S],
    [L.rNozzleFront * 0.94, 0.042 * S],
    [L.rNozzleFront * 0.88, 0.048 * S],
    [0, 0.048 * S]
  ];
  const frontCapGeo = bakeConvexEdgeHighlight(makeLatheProfile(frontCapPairs, lodSeg(18, 12), null, 35));
  const frontCap = markNamedPart(makeMesh('nozzle_front_cap', frontCapGeo, matBrass));
  frontCap.rotation.x = Math.PI * 0.5;
  frontCap.position.set(0, L.nozzleY, L.rBelly + 0.032 * S);
  animGroup.add(frontCap);
  frontCapGeo.dispose();

  const frontLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const frontLug = makeMesh('nozzle_front_lug', frontLugGeo, matIron);
  frontLug.position.set(0, L.nozzleY, L.rBelly + 0.082 * S);
  animGroup.add(frontLug);
  frontLugGeo.dispose();

  // Front circular medallion on lower chest below main nozzle
  const medPlateGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.056 * S, 0.014 * S], [0.050 * S, 0.018 * S], [0, 0.018 * S]
  ], lodSeg(16, 12), null, 35);
  const medPlate = makeMesh('hydrant_front_medallion', medPlateGeo, matBrass);
  medPlate.rotation.x = Math.PI * 0.5;
  medPlate.position.set(0, L.barrelBaseY + L.barrelH * 0.33, L.rWaist - 0.004 * S);
  animGroup.add(medPlate);
  medPlateGeo.dispose();

  mountSurfaceDecal('hydrant_medallion_art', medPlate, matMedallionDecal, [0.088 * S, 0.088 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Side Hose Nozzles (+X Left & -X Right)
  const sideCollarPairs = [
    [0, 0],
    [L.rNozzleSide * 1.18, 0],
    [L.rNozzleSide * 1.12, 0.022 * S],
    [L.rNozzleSide * 0.96, 0.036 * S],
    [L.rNozzleSide * 0.96, 0.060 * S],
    [0, 0.060 * S]
  ];
  const sideCollarGeo = makeLatheProfile(sideCollarPairs, lodSeg(16, 10), null, 35);
  const sideCapPairs = [
    [0, 0],
    [L.rNozzleSide * 1.08, 0],
    [L.rNozzleSide * 1.08, 0.024 * S],
    [L.rNozzleSide * 0.92, 0.038 * S],
    [0, 0.038 * S]
  ];
  const sideCapGeo = bakeConvexEdgeHighlight(makeLatheProfile(sideCapPairs, lodSeg(16, 10), null, 35));
  const sideLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.030 * S, 0.030 * S, 0.005 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sCollar = markNamedPart(makeMesh(`nozzle_side_${tag}_collar`, sideCollarGeo, matBody));
    sCollar.rotation.z = -sx * Math.PI * 0.5;
    sCollar.position.set(sx * (L.rBelly - 0.026 * S), L.sideNozzleY, 0);
    animGroup.add(sCollar);

    const sCap = markNamedPart(makeMesh(`nozzle_side_${tag}_cap`, sideCapGeo, matBrass));
    sCap.rotation.z = -sx * Math.PI * 0.5;
    sCap.position.set(sx * (L.rBelly + 0.028 * S), L.sideNozzleY, 0);
    animGroup.add(sCap);

    const sLug = makeMesh(`nozzle_side_${tag}_lug`, sideLugGeo, matIron);
    sLug.position.set(sx * (L.rBelly + 0.070 * S), L.sideNozzleY, 0);
    animGroup.add(sLug);
  }
  sideCollarGeo.dispose();
  sideCapGeo.dispose();
  sideLugGeo.dispose();

  // 8. Rear Inspection Boss & Pressure Gauge (-Z Back-3/4 Polish)
  const rearBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.145 * S, 0.044 * S, 0.012 * S, {
    segments: 2,
    smoothness: 2.35
  }));
  const rearBoss = markNamedPart(makeMesh('hydrant_rear_boss', rearBossGeo, matIron));
  rearBoss.position.set(0, L.nozzleY + 0.01 * S, -(L.rBelly - 0.006 * S));
  animGroup.add(rearBoss);
  rearBossGeo.dispose();

  const gaugeBezelGeo = makeLatheProfile([
    [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.022 * S], [L.rGauge * 0.96, 0.028 * S], [0, 0.028 * S]
  ], lodSeg(16, 12), null, 35);
  const gaugeBezel = markNamedPart(makeMesh('hydrant_rear_gauge', gaugeBezelGeo, matBrass));
  gaugeBezel.rotation.x = -Math.PI * 0.5;
  gaugeBezel.position.set(0, L.nozzleY + 0.01 * S, -(L.rBelly + 0.012 * S));
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  mountSurfaceDecal('hydrant_rear_gauge_dial', gaugeBezel, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const gaugeGlassGeo = new THREE.SphereGeometry(L.rGauge * 0.88, lodSeg(14, 10), 8, 0, Math.PI * 2, 0, Math.PI * 0.42);
  const gaugeGlass = makeMesh('hydrant_rear_gauge_glass', gaugeGlassGeo, matGlass, false);
  gaugeGlass.rotation.x = -Math.PI * 0.5;
  gaugeGlass.position.set(0, L.nozzleY + 0.01 * S, -(L.rBelly + 0.036 * S));
  animGroup.add(gaugeGlass);
  gaugeGlassGeo.dispose();

  // 9. Articulated Top Pentagon Operating Nut (Zeroed Rotary Pivot)
  const valveNutPivot = markNamedPart(mountPivotAtLocal('valve_nut_pivot', animGroup, [0, L.topNutY, 0], {
    role: 'valve_stem',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const washerGeo = makeLatheProfile([
    [0, 0], [0.054 * S, 0], [0.054 * S, 0.014 * S], [0.046 * S, 0.018 * S], [0, 0.018 * S]
  ], lodSeg(16, 10), null, 35);
  const washerMesh = makeMesh('hydrant_top_washer', washerGeo, matIron);
  valveNutPivot.add(washerMesh);
  washerGeo.dispose();

  const pentPts = [];
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI * 0.5;
    pentPts.push([Math.cos(a) * 0.038 * S, Math.sin(a) * 0.038 * S]);
  }
  const pentNutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pentPts, L.nutH, 0.005 * S, {
    axis: 'y',
    cornerRadius: 0.005 * S,
    bevelSegments: 1
  }));
  const pentNut = markNamedPart(makeMesh('hydrant_operating_nut', pentNutGeo, matBrass));
  pentNut.position.set(0, L.nutH * 0.5 + 0.010 * S, 0);
  valveNutPivot.add(pentNut);
  pentNutGeo.dispose();

  const stemPinGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.016 * S, 8);
  const stemPin = makeMesh('hydrant_stem_pin', stemPinGeo, matIron);
  stemPin.position.set(0, L.nutH + 0.016 * S, 0);
  valveNutPivot.add(stemPin);
  stemPinGeo.dispose();

  // 10. Optional Hanging Brass Security Chains & Asymmetric Inspection Tag
  if (L.hasNozzleChains) {
    const neckRingGeo = new THREE.TorusGeometry(L.rNeck + 0.012 * S, 0.008 * S, 8, lodSeg(20, 14));
    const neckRing = markNamedPart(makeMesh('hydrant_chain_collar', neckRingGeo, matBrass));
    neckRing.rotation.x = Math.PI * 0.5;
    neckRing.position.set(0, L.barrelBaseY + L.barrelH * 0.705, 0);
    animGroup.add(neckRing);
    neckRingGeo.dispose();

    const chainRingY = L.barrelBaseY + L.barrelH * 0.705;
    const frontChainPts = [
      [0.032 * S, chainRingY, L.rNeck + 0.012 * S],
      [0.048 * S, chainRingY - 0.072 * S, L.rBelly + 0.055 * S],
      [0.036 * S, L.nozzleY - 0.032 * S, L.rBelly + 0.088 * S],
      [0.008 * S, L.nozzleY - 0.006 * S, L.rBelly + 0.082 * S]
    ];
    const frontChainGeo = makeTaperedTube(frontChainPts, 0.0065 * S, lodSeg(12, 8), 6, { capEnds: true });
    const frontChain = makeMesh('hydrant_chain_front', frontChainGeo, matBrass);
    animGroup.add(frontChain);
    frontChainGeo.dispose();

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const sideChainPts = [
        [sx * (L.rNeck + 0.012 * S), chainRingY, 0.024 * S],
        [sx * (L.rBelly + 0.046 * S), chainRingY - 0.060 * S, 0.042 * S],
        [sx * (L.rBelly + 0.072 * S), L.sideNozzleY - 0.036 * S, 0.030 * S],
        [sx * (L.rBelly + 0.070 * S), L.sideNozzleY - 0.008 * S, 0.006 * S]
      ];
      const sideChainGeo = makeTaperedTube(sideChainPts, 0.006 * S, lodSeg(12, 8), 6, { capEnds: true });
      const sideChain = makeMesh(`hydrant_chain_${tag}`, sideChainGeo, matBrass);
      animGroup.add(sideChain);
      sideChainGeo.dispose();
    }

    // Asymmetric hanging brass inspection tag on right side (-X)
    const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.056 * S, 0.036 * S, 0.003 * S, 1, 2.6));
    const inspectTag = markNamedPart(makeMesh('hydrant_inspect_tag', tagGeo, matBrass));
    inspectTag.position.set(-(L.rBelly + 0.060 * S), L.sideNozzleY - 0.060 * S, 0.036 * S);
    inspectTag.rotation.set(0.08, -0.22, -0.14);
    animGroup.add(inspectTag);
    tagGeo.dispose();
  }

  // 11. Optional Twin Steel Protective Guard Bollards (Structure Knob)
  let bollardLMesh = null;
  let bollardRMesh = null;
  if (L.hasGuardBollards) {
    const bPairs = [
      [0, 0],
      [L.rBollard * 1.48, 0],
      [L.rBollard * 1.48, 0.024 * S],
      [L.rBollard * 1.06, 0.036 * S],
      [L.rBollard, 0.055 * S],
      [L.rBollard * 0.98, L.bollardH - L.rBollard],
      [L.rBollard * 0.84, L.bollardH - L.rBollard * 0.42],
      [L.rBollard * 0.46, L.bollardH - L.rBollard * 0.08],
      [0, L.bollardH]
    ];
    const bollardGeo = makeLatheProfile(bPairs, lodSeg(16, 10), null, 36);
    const bStripeGeo = makeLatheProfile([
      [0, 0],
      [L.rBollard + 0.0045 * S, 0],
      [L.rBollard + 0.0045 * S, 0.048 * S],
      [0, 0.048 * S]
    ], lodSeg(16, 10), null, 35);
    const bFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBollard * 3.1, 0.022 * S, L.rBollard * 3.1, 0.006 * S, 1, 2.8));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const bx = sx * L.bollardX;

      const bFoot = makeMesh(`hydrant_bollard_plate_${tag}`, bFootGeo, matIron);
      bFoot.position.set(bx, L.plinthH + 0.003 * S, L.bollardZ);
      animGroup.add(bFoot);

      const bPost = markNamedPart(makeMesh(`hydrant_bollard_${tag}`, bollardGeo, matBollard));
      bPost.position.set(bx, L.plinthH - 0.004 * S, L.bollardZ);
      animGroup.add(bPost);
      if (sx > 0) bollardLMesh = bPost;
      else bollardRMesh = bPost;

      const bStripe = makeMesh(`hydrant_bollard_stripe_${tag}`, bStripeGeo, matReflective, false);
      bStripe.position.set(bx, L.plinthH + L.bollardH * 0.72, L.bollardZ);
      animGroup.add(bStripe);
    }
    bollardGeo.dispose();
    bStripeGeo.dispose();
    bFootGeo.dispose();
  }

  // 12. Sockets & Analytical Colliders
  addSocket('top_stack', valveNutPivot, [0, L.nutH + 0.022 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_port', animGroup, [0, L.nozzleY, L.frontNozzleTipZ], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_muzzle', 'vfx_status'],
    provides: 'pipe_port'
  });
  addSocket('slot_1', animGroup, [L.sideNozzleTipX, L.sideNozzleY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'vfx_muzzle'],
    provides: 'pipe_port'
  });
  addSocket('slot_2', animGroup, [-L.sideNozzleTipX, L.sideNozzleY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'vfx_muzzle'],
    provides: 'pipe_port'
  });

  addAutoCollider(barrelMesh, {
    name: 'col_hydrant_barrel',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(plinthMesh, {
    name: 'col_hydrant_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (bollardLMesh && bollardRMesh) {
    addAutoCollider(bollardLMesh, {
      name: 'col_bollard_l',
      type: 'capsule',
      parentNode: animGroup,
      layer: 'prop'
    });
    addAutoCollider(bollardRMesh, {
      name: 'col_bollard_r',
      type: 'capsule',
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