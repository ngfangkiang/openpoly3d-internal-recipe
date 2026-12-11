// Asset: wooden_cable_reel | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Upright industrial wooden cable spool with planked flanges, steel axle hubs, wound cable layers, wheel chocks & clip-on hazard beacon.

export const meta = {
  id: 'wooden_cable_reel',
  name: 'Wooden Cable Reel',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'cover_prop', 'cable_source', 'customizable_colorway'],
  sceneTags: ['construction', 'industrial', 'cable', 'reel', 'wood', 'prop', 'debris'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top rim of the wooden cable reel for placing tools, lamps, or small props',
    exit_port: 'Front cable lead termination anchor for attaching cables or power conduits',
    slot_1: 'Front timber chock resting perch for small hand tools or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'site_pine',
      options: ['site_pine', 'weathered_cedar', 'hazard_timber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    reelDiameter: {
      type: 'number',
      group: 'proportion',
      default: 1.10,
      min: 0.75,
      max: 1.45,
      step: 0.05
    },
    hasChockAndLead: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    cableFill: {
      type: 'number',
      group: 'structure',
      default: 0.78,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Site Power Reel',
      values: { colorway: 'site_pine', accentColor: '', reelDiameter: 1.10, hasChockAndLead: true, cableFill: 0.78, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Drum',
      values: { colorway: 'weathered_cedar', accentColor: '', reelDiameter: 0.75, hasChockAndLead: false, cableFill: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Trunk Spool',
      values: { colorway: 'hazard_timber', accentColor: '', reelDiameter: 1.45, hasChockAndLead: true, cableFill: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Hazard Reel',
      values: { colorway: 'hazard_timber', accentColor: '#FF9E2C', reelDiameter: 1.15, hasChockAndLead: true, cableFill: 0.80, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Half-Wound Service Reel',
      values: { colorway: 'weathered_cedar', accentColor: '#00E5FF', reelDiameter: 1.00, hasChockAndLead: false, cableFill: 0.45, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_shipping_pallet',
    'traffic_safety_cone',
    'hazard_steel_drum',
    'construction_sawhorse_barrier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['site_pine', 'weathered_cedar', 'hazard_timber'], 'site_pine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const reelDiameter = clamp(options.reelDiameter, 0.75, 1.45, 1.10);
  const hasChockAndLead = options.hasChockAndLead !== undefined ? Boolean(options.hasChockAndLead) : true;
  const cableFill = clamp(options.cableFill, 0.0, 1.0, 0.78);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, reelDiameter, hasChockAndLead, cableFill, nightMode, scale: scaleVal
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
    site_pine:       { wood: '#B07D4B', woodDark: '#7C5330', steel: '#B4C0CC', iron: '#3A414A', cable: '#2C313A', trim: '#E0A43B', beacon: '#FF9E2C' },
    weathered_cedar: { wood: '#8B5D3C', woodDark: '#5E3D26', steel: '#9AA5B2', iron: '#343A42', cable: '#333942', trim: '#C94A38', beacon: '#00E5FF' },
    hazard_timber:   { wood: '#9C6B3F', woodDark: '#6A4423', steel: '#BFC8D2', iron: '#2F353E', cable: '#262A32', trim: '#F2B830', beacon: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.site_pine;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const rFlange = reelDiameter * 0.5 * S;
  const flangeThick = 0.068 * S;
  const barrelW = Math.max(0.34 * S, reelDiameter * 0.44 * S);
  const rBarrel = rFlange * 0.46;
  const flangeCenterX = barrelW * 0.5 + flangeThick * 0.5;
  const flangeOuterX = barrelW * 0.5 + flangeThick;
  const axleY = rFlange;
  const rHub = rFlange * 0.24;
  const rBore = rFlange * 0.105;
  const rBoltRing = rFlange * 0.58;
  const rCable = 0.023 * S;
  const maxCoilRadius = rFlange - 0.052 * S;
  const coilSpan = Math.max(0.02 * S, maxCoilRadius - rBarrel);
  const rOuterCoil = cableFill > 0.05
    ? Math.min(maxCoilRadius, rBarrel + rCable + (coilSpan - rCable) * cableFill)
    : rBarrel;
  const chockW = barrelW + flangeThick * 2.15;
  const chockH = Math.min(0.14 * S, rFlange * 0.24);
  const chockD = Math.min(0.18 * S, rFlange * 0.30);
  const chockZ = rFlange * 0.54;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const L = strictLayout({
    S, rFlange, flangeThick, barrelW, rBarrel, flangeCenterX, flangeOuterX,
    axleY, rHub, rBore, rBoltRing, rCable, maxCoilRadius, rOuterCoil,
    chockW, chockH, chockD, chockZ, smooth
  });

  const matWoodMain = makeMat('mat_reel_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_reel_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_reel_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_reel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matCable = makeMat('mat_reel_cable', 'primary_surface', {
    color: pal.cable, roughness: 0.48, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matTrim = makeMat('mat_reel_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.42, metalness: 0.08
  });
  const matBeaconGlass = makeMat('mat_reel_beacon_glass', 'glass_clear', {
    color: beaconHex, roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.68, depthWrite: false, transparentLayer: 'outer'
  });
  const matBeaconCore = makeMat('mat_reel_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.20,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.site_pine;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_reel_wood) matByName.mat_reel_wood.color.set(p.wood);
    if (matByName.mat_reel_wood_dark) matByName.mat_reel_wood_dark.color.set(p.woodDark);
    if (matByName.mat_reel_steel) matByName.mat_reel_steel.color.set(p.steel);
    if (matByName.mat_reel_iron) matByName.mat_reel_iron.color.set(p.iron);
    if (matByName.mat_reel_cable) matByName.mat_reel_cable.color.set(p.cable);
    if (matByName.mat_reel_trim) matByName.mat_reel_trim.color.set(p.trim);
    if (matByName.mat_reel_beacon_glass) matByName.mat_reel_beacon_glass.color.set(bHex);
    if (matByName.mat_reel_beacon_core) {
      matByName.mat_reel_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_reel_beacon_core, bHex, 0.20);
      setNightEmissive(matByName.mat_reel_beacon_core, bHex, 1.45);
    }
  });

  const radialSeg = lodSeg(28, 16);
  const halfT = L.flangeThick * 0.5;
  const bevelT = 0.012 * S;
  const flangeProfile = [
    [0, -halfT],
    [L.rFlange - bevelT, -halfT],
    [L.rFlange, -halfT + bevelT],
    [L.rFlange, halfT - bevelT],
    [L.rFlange - bevelT, halfT],
    [0, halfT]
  ];
  const flangeGeo = makeLatheProfile(flangeProfile, radialSeg, null, 38);

  const hubProfile = [
    [0, 0],
    [L.rHub, 0],
    [L.rHub, 0.016 * S],
    [L.rHub * 0.86, 0.022 * S],
    [L.rBore * 1.18, 0.022 * S],
    [L.rBore * 1.18, 0.032 * S],
    [L.rBore, 0.032 * S],
    [L.rBore, 0.006 * S],
    [0, 0.006 * S]
  ];
  const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile(hubProfile, lodSeg(20, 12), null, 35));

  const boreCupGeo = makeLatheProfile([
    [0, 0],
    [L.rBore * 0.96, 0],
    [L.rBore * 0.96, 0.018 * S],
    [0, 0.018 * S]
  ], lodSeg(16, 10), null, 30);

  const hexPts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    hexPts.push([Math.cos(a) * 0.026 * S, Math.sin(a) * 0.026 * S]);
  }
  const boltNutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.022 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  const washerGeo = makeLatheProfile([
    [0, 0],
    [0.044 * S, 0],
    [0.044 * S, 0.009 * S],
    [0.038 * S, 0.011 * S],
    [0, 0.011 * S]
  ], 14, null, 35);

  const rimStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flangeThick + 0.016 * S, 0.026 * S, 0.095 * S, 0.006 * S, 2, L.smooth));
  const plankSeamGeo = makeRoundedBox(0.010 * S, L.rFlange * 1.66, 0.008 * S, 0.003 * S, 1, 2.4);

  const matStencilDecal = makeCanvasDecal('mat_reel_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B2219';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#2B2219';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('400V CABLE', w * 0.5, h * 0.36, w - 44);
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('ROLL ->', w * 0.5, h * 0.72, w - 44);
  }, { width: 256, height: 128, roughness: 0.78, metalness: 0.02, alphaTest: 0.25 });

  const flanges = {};
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const flange = markNamedPart(makeMesh(`reel_flange_${sideTag}`, flangeGeo, matWoodMain));
    flange.rotation.z = -sx * Math.PI * 0.5;
    flange.position.set(sx * L.flangeCenterX, L.axleY, 0);
    animGroup.add(flange);
    flanges[sideTag] = flange;

    const hub = markNamedPart(makeMesh(`reel_hub_${sideTag}`, hubGeo, matSteel));
    hub.rotation.z = -sx * Math.PI * 0.5;
    hub.position.set(sx * (L.flangeOuterX - 0.004 * S), L.axleY, 0);
    animGroup.add(hub);

    const boreCup = makeMesh(`reel_bore_${sideTag}`, boreCupGeo, matIron);
    boreCup.rotation.z = -sx * Math.PI * 0.5;
    boreCup.position.set(sx * (L.flangeOuterX + 0.002 * S), L.axleY, 0);
    animGroup.add(boreCup);

    for (const [si, zOff] of [[1, -L.rFlange * 0.34], [2, L.rFlange * 0.34]]) {
      const seam = makeMesh(`reel_plank_rib_${sideTag}_${si}`, plankSeamGeo, matWoodDark);
      seam.position.set(sx * (L.flangeOuterX - 0.001 * S), L.axleY, zOff);
      animGroup.add(seam);
    }

    for (let bi = 0; bi < 4; bi++) {
      const ang = (bi * 0.5 + 0.25) * Math.PI;
      const by = L.axleY + Math.sin(ang) * L.rBoltRing;
      const bz = Math.cos(ang) * L.rBoltRing;

      const washer = makeMesh(`reel_washer_${sideTag}_${bi + 1}`, washerGeo, matSteel);
      washer.rotation.z = -sx * Math.PI * 0.5;
      washer.position.set(sx * (L.flangeOuterX - 0.002 * S), by, bz);
      animGroup.add(washer);

      const nut = makeMesh(`reel_bolt_${sideTag}_${bi + 1}`, boltNutGeo, matIron);
      nut.position.set(sx * (L.flangeOuterX + 0.011 * S), by, bz);
      animGroup.add(nut);
    }

    for (let ri = 0; ri < 4; ri++) {
      const ang = ri * Math.PI * 0.5;
      const strap = makeMesh(`reel_rim_clamp_${sideTag}_${ri + 1}`, rimStrapGeo, matSteel);
      strap.position.set(sx * L.flangeCenterX, L.axleY + Math.sin(ang) * (L.rFlange - 0.004 * S), Math.cos(ang) * (L.rFlange - 0.004 * S));
      strap.rotation.x = -ang;
      animGroup.add(strap);
    }

    mountSurfaceDecal(`reel_stencil_${sideTag}`, flange, matStencilDecal, [L.rFlange * 0.44, L.rFlange * 0.20], {
      face: sx > 0 ? '+x' : '-x',
      offsetUV: [0, L.rFlange * 0.54],
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });
  }
  flangeGeo.dispose(); hubGeo.dispose(); boreCupGeo.dispose();
  boltNutGeo.dispose(); washerGeo.dispose(); rimStrapGeo.dispose(); plankSeamGeo.dispose();

  const barrelCoreLen = L.barrelW + 0.03 * S;
  const barrelCoreGeo = makeLatheProfile([
    [0, -barrelCoreLen * 0.5],
    [L.rBarrel - 0.018 * S, -barrelCoreLen * 0.5],
    [L.rBarrel - 0.018 * S, barrelCoreLen * 0.5],
    [0, barrelCoreLen * 0.5]
  ], lodSeg(20, 12), null, 35);
  const barrelCore = markNamedPart(makeMesh('reel_barrel_core', barrelCoreGeo, matWoodDark));
  barrelCore.rotation.z = Math.PI * 0.5;
  barrelCore.position.set(0, L.axleY, 0);
  animGroup.add(barrelCore);
  barrelCoreGeo.dispose();

  const staveCount = 12;
  const staveThick = 0.022 * S;
  const staveArcW = (2 * Math.PI * L.rBarrel) / staveCount * 0.88;
  const staveGeo = makeRoundedBox(L.barrelW + 0.02 * S, staveThick, staveArcW, 0.005 * S, 1, L.smooth);
  for (let i = 0; i < staveCount; i++) {
    const ang = (i / staveCount) * Math.PI * 2;
    const tiltJitter = (rand() - 0.5) * 0.02;
    const stave = makeMesh(`reel_barrel_stave_${i + 1}`, staveGeo, i % 2 === 0 ? matWoodMain : matWoodDark);
    stave.position.set(0, L.axleY + Math.sin(ang) * (L.rBarrel - staveThick * 0.45), Math.cos(ang) * (L.rBarrel - staveThick * 0.45));
    stave.rotation.x = -ang + Math.PI * 0.5 + tiltJitter;
    animGroup.add(stave);
  }
  staveGeo.dispose();

  if (cableFill > 0.05) {
    if (L.rOuterCoil > L.rBarrel + L.rCable * 1.45) {
      const rInnerBed = L.rOuterCoil - L.rCable * 0.72;
      const bedGeo = makeLatheProfile([
        [0, -L.barrelW * 0.5],
        [rInnerBed, -L.barrelW * 0.5],
        [rInnerBed, L.barrelW * 0.5],
        [0, L.barrelW * 0.5]
      ], lodSeg(24, 14), null, 35);
      const bedMesh = markNamedPart(makeMesh('reel_cable_inner_bed', bedGeo, matCable));
      bedMesh.rotation.z = Math.PI * 0.5;
      bedMesh.position.set(0, L.axleY, 0);
      animGroup.add(bedMesh);
      bedGeo.dispose();
    }

    const usableW = L.barrelW - L.rCable * 2.1;
    const turnCount = Math.max(5, Math.min(13, Math.floor(usableW / (L.rCable * 1.88)) + 1));
    const coilGeo = new THREE.TorusGeometry(L.rOuterCoil - L.rCable * 0.85, L.rCable, lodSeg(8, 6), lodSeg(24, 14));
    for (let ti = 0; ti < turnCount; ti++) {
      const u = turnCount === 1 ? 0.5 : ti / (turnCount - 1);
      const tx = -usableW * 0.5 + u * usableW;
      const wobble = (rand() - 0.5) * 0.025;
      const coil = makeMesh(`reel_cable_coil_${ti + 1}`, coilGeo, matCable);
      coil.rotation.set(wobble, Math.PI * 0.5 + 0.018, 0);
      coil.position.set(tx, L.axleY, 0);
      animGroup.add(coil);
    }
    coilGeo.dispose();

    const strapPts = [];
    const strapR = L.rOuterCoil + 0.006 * S;
    for (let si = 0; si <= 10; si++) {
      const a = -0.35 + (si / 10) * 1.9;
      strapPts.push([0, L.axleY + Math.sin(a) * strapR, -Math.cos(a) * strapR]);
    }
    const strapGeo = makeTaperedTube(strapPts, 0.018 * S, 14, 8, { profile: 'strap', aspect: 0.35, normalHint: [1, 0, 0] });
    const strapMesh = markNamedPart(makeMesh('reel_retention_strap', strapGeo, matTrim));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.046 * S, 0.006 * S, 1, L.smooth));
    const buckle = makeMesh('reel_strap_buckle', buckleGeo, matSteel);
    buckle.position.set(0, L.axleY + strapR * Math.sin(0.65), -strapR * Math.cos(0.65));
    buckle.rotation.x = 0.65;
    animGroup.add(buckle);
    buckleGeo.dispose();
  }

  const beaconAng = 1.08;
  const beaconBaseY = L.axleY + Math.sin(beaconAng) * (L.rFlange - 0.008 * S);
  const beaconBaseZ = Math.cos(beaconAng) * (L.rFlange - 0.008 * S);
  const beaconClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flangeThick + 0.028 * S, 0.056 * S, 0.068 * S, 0.008 * S, 2, L.smooth));
  const beaconClamp = markNamedPart(makeMesh('reel_beacon_clamp', beaconClampGeo, matIron));
  beaconClamp.position.set(L.flangeCenterX, beaconBaseY, beaconBaseZ);
  beaconClamp.rotation.x = -(beaconAng - Math.PI * 0.5);
  animGroup.add(beaconClamp);
  beaconClampGeo.dispose();

  const beaconPosY = L.axleY + Math.sin(beaconAng) * (L.rFlange + 0.034 * S);
  const beaconPosZ = Math.cos(beaconAng) * (L.rFlange + 0.034 * S);
  const beaconCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 1));
  const beaconCore = makeMesh('reel_beacon_emitter', beaconCoreGeo, matBeaconCore, false);
  beaconCore.position.set(L.flangeCenterX, beaconPosY, beaconPosZ);
  animGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, 0],
    [0.044 * S, 0],
    [0.046 * S, 0.018 * S],
    [0.042 * S, 0.056 * S],
    [0.028 * S, 0.074 * S],
    [0, 0.080 * S]
  ], 16, null, 40);
  const beaconDome = markNamedPart(makeMesh('reel_beacon_dome', beaconDomeGeo, matBeaconGlass, false));
  beaconDome.position.set(L.flangeCenterX, beaconBaseY + 0.014 * S, beaconBaseZ + 0.006 * S);
  beaconDome.rotation.x = -(beaconAng - Math.PI * 0.5);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  const reflectorGeo = makeRoundedBox(0.010 * S, 0.026 * S, 0.085 * S, 0.004 * S, 1, 2.5);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const refTab = makeMesh(`reel_reflector_${sideTag}`, reflectorGeo, matBeaconCore, false);
    refTab.position.set(sx * (L.flangeOuterX + 0.002 * S), L.axleY - L.rFlange * 0.56, 0);
    animGroup.add(refTab);
  }
  reflectorGeo.dispose();

  let exitPortPos = [L.barrelW * 0.25, L.axleY - L.rOuterCoil * 0.45, L.rOuterCoil + 0.04 * S];

  if (hasChockAndLead) {
    const chockPts = [
      [-L.chockD * 0.5, 0],
      [L.chockD * 0.5, 0],
      [L.chockD * 0.5, L.chockH * 0.28],
      [-L.chockD * 0.22, L.chockH],
      [-L.chockD * 0.5, L.chockH]
    ];
    const chockGeo = makeBeveledExtrude(chockPts, L.chockW, 0.008 * S, {
      axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1
    });

    const chockFront = markNamedPart(makeMesh('reel_chock_front', chockGeo, matWoodDark));
    chockFront.position.set(0, 0, L.chockZ);
    animGroup.add(chockFront);

    const chockRear = markNamedPart(makeMesh('reel_chock_rear', chockGeo, matWoodDark));
    chockRear.rotation.y = Math.PI;
    chockRear.position.set(0, 0, -L.chockZ);
    animGroup.add(chockRear);
    chockGeo.dispose();

    const chockCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.chockH * 0.55, L.chockD * 0.65, 0.006 * S, 1, L.smooth));
    for (const sx of [-1, 1]) {
      const capF = makeMesh(`reel_chock_cap_f_${sx > 0 ? 'l' : 'r'}`, chockCapGeo, matTrim);
      capF.position.set(sx * (L.chockW * 0.5 - 0.022 * S), L.chockH * 0.28, L.chockZ + 0.015 * S);
      animGroup.add(capF);
    }
    chockCapGeo.dispose();

    if (cableFill > 0.05) {
      const leadStartX = L.barrelW * 0.28;
      const leadPts = [
        [leadStartX, L.axleY - L.rOuterCoil * 0.30, L.rOuterCoil - L.rCable * 0.4],
        [leadStartX + 0.04 * S, L.axleY * 0.48, L.rFlange * 0.88],
        [leadStartX + 0.09 * S, L.chockH + L.rCable * 1.1, L.chockZ + L.chockD * 0.65],
        [leadStartX + 0.05 * S, L.rCable * 1.1, L.rFlange + 0.24 * S],
        [leadStartX - 0.04 * S, L.rCable * 1.05, L.rFlange + 0.42 * S]
      ];
      const leadGeo = makeTaperedTube(leadPts, L.rCable * 0.96, 18, 10, { capEnds: true });
      const leadMesh = markNamedPart(makeMesh('reel_cable_lead', leadGeo, matCable));
      animGroup.add(leadMesh);
      leadGeo.dispose();

      const plugEnd = leadPts[leadPts.length - 1];
      const plugBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.058 * S, 0.115 * S, 0.012 * S, 2, L.smooth));
      const plugBody = markNamedPart(makeMesh('reel_power_plug', plugBodyGeo, matTrim));
      plugBody.position.set(plugEnd[0], Math.max(0.032 * S, plugEnd[1] + 0.008 * S), plugEnd[2] + 0.052 * S);
      animGroup.add(plugBody);
      plugBodyGeo.dispose();

      const collarGeo = makeLatheProfile([
        [0, 0],
        [0.034 * S, 0],
        [0.034 * S, 0.022 * S],
        [0.026 * S, 0.036 * S],
        [0, 0.036 * S]
      ], 14, null, 35);
      const plugCollar = makeMesh('reel_plug_collar', collarGeo, matIron);
      plugCollar.rotation.x = Math.PI * 0.5;
      plugCollar.position.set(plugEnd[0], Math.max(0.032 * S, plugEnd[1] + 0.008 * S), plugEnd[2] + 0.105 * S);
      animGroup.add(plugCollar);
      collarGeo.dispose();

      exitPortPos = [plugEnd[0], Math.max(0.032 * S, plugEnd[1] + 0.008 * S), plugEnd[2] + 0.135 * S];
    }
  }

  addSocket('top_stack', animGroup, [0, L.axleY + L.rFlange, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('exit_port', animGroup, exitPortPos, [0, 0, 0], {
    accepts: ['pipe_port'],
    provides: 'pipe_port'
  });
  addSocket('slot_1', animGroup, [-L.barrelW * 0.28, hasChockAndLead ? L.chockH : 0.02 * S, L.chockZ], [0, 0, 0], {
    accepts: ['tool', 'pickup']
  });

  addAutoCollider([flanges.l, flanges.r, barrelCore], {
    name: 'col_reel_drum',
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