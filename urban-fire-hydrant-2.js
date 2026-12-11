// Asset: urban_fire_hydrant | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl-chibi cast-iron street hydrant with bolted flanges, steamer & side nozzles, pressure gauge, retention chains, and twin guard bollards.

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
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_prop', 'water_source', 'customizable_colorway'],
  sceneTags: ['city', 'urban', 'street', 'hydrant', 'fire', 'emergency', 'prop', 'destructible'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_nozzle: 'Front steamer nozzle outlet (+Z) for fire hose attachment or pressurized water jet VFX',
    top_stack: 'Top center of hydrant valve nut for stacking small urban props or markers',
    vfx_origin: 'Upper barrel water-burst origin for destructible spray or leak VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'municipal_red',
      options: ['municipal_red', 'safety_yellow', 'vintage_green']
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
      min: 0.68,
      max: 1.08,
      step: 0.04
    },
    hasGuardBollards: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSecurityChains: {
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
      label: 'Municipal Red Hydrant',
      values: { colorway: 'municipal_red', accentColor: '', hydrantHeight: 0.86, hasGuardBollards: true, hasSecurityChains: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Alley Hydrant',
      values: { colorway: 'vintage_green', accentColor: '', hydrantHeight: 0.68, hasGuardBollards: false, hasSecurityChains: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Industrial Hydrant',
      values: { colorway: 'safety_yellow', accentColor: '', hydrantHeight: 1.08, hasGuardBollards: true, hasSecurityChains: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Reflective Hydrant',
      values: { colorway: 'municipal_red', accentColor: '#00E5FF', hydrantHeight: 0.90, hasGuardBollards: true, hasSecurityChains: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Curb Hydrant',
      values: { colorway: 'safety_yellow', accentColor: '#FF9E2C', hydrantHeight: 0.96, hasGuardBollards: false, hasSecurityChains: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'street_traffic_cone',
    'sidewalk_trash_bin',
    'cast_iron_bollard',
    'fire_hose_reel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    mountPivotAtLocal, makeMat, makeMesh, makeGroup,
    makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['municipal_red', 'safety_yellow', 'vintage_green'], 'municipal_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hydrantHeight = clamp(options.hydrantHeight, 0.68, 1.08, 0.86);
  const hasGuardBollards = options.hasGuardBollards !== undefined ? Boolean(options.hasGuardBollards) : true;
  const hasSecurityChains = options.hasSecurityChains !== undefined ? Boolean(options.hasSecurityChains) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hydrantHeight, hasGuardBollards, hasSecurityChains, nightMode, scale: scaleVal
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
    municipal_red: { body: '#C93B4B', trim: '#E8EDF2', iron: '#3A414A', brass: '#D4A24C', concrete: '#8B929B', bollard: '#E8A828', glow: '#FFB830' },
    safety_yellow: { body: '#E5A924', trim: '#3A414A', iron: '#2F3540', brass: '#C9963B', concrete: '#838A94', bollard: '#C93B4B', glow: '#00E5FF' },
    vintage_green: { body: '#367A52', trim: '#D8C7A0', iron: '#363D45', brass: '#D4A24C', concrete: '#8D8980', bollard: '#D4A24C', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.municipal_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = hydrantHeight * S;
  const plinthH = 0.048 * S;
  const baseFlangeH = 0.056 * S;
  const bonnetH = totalH * 0.16;
  const valveH = 0.068 * S;
  const barrelH = Math.max(0.38 * S, totalH - plinthH - baseFlangeH - bonnetH - valveH);
  const rBarrel = 0.125 * S;
  const rFlange = rBarrel * 1.48;
  const rBonnetFlange = rBarrel * 1.36;
  const rBonnet = rBarrel * 1.16;
  const barrelBotY = plinthH + baseFlangeH - 0.008 * S;
  const barrelTopY = barrelBotY + barrelH;
  const nozzleY = barrelBotY + barrelH * 0.68;
  const rFrontNozzle = 0.068 * S;
  const frontNozzleLen = 0.088 * S;
  const rSideNozzle = 0.048 * S;
  const sideNozzleLen = 0.072 * S;
  const valveY = barrelTopY + bonnetH - 0.006 * S;
  const rBollard = 0.044 * S;
  const bollardH = totalH * 0.84;
  const bollardX = rBarrel + sideNozzleLen + rBollard + 0.068 * S;
  const plinthW = hasGuardBollards ? (bollardX + rBollard + 0.065 * S) * 2 : rFlange * 2.55;
  const plinthD = rFlange * 2.65;
  const rGauge = 0.036 * S;
  const L = strictLayout({
    S, totalH, plinthH, baseFlangeH, bonnetH, valveH, barrelH,
    rBarrel, rFlange, rBonnetFlange, rBonnet,
    barrelBotY, barrelTopY, nozzleY,
    rFrontNozzle, frontNozzleLen, rSideNozzle, sideNozzleLen,
    valveY, rBollard, bollardH, bollardX, plinthW, plinthD, rGauge,
    hasGuardBollards, hasSecurityChains
  });

  const matConcrete = makeMat('mat_hydrant_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matBody = makeMat('mat_hydrant_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.08, clearcoat: 0.28, clearcoatRoughness: 0.30,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_hydrant_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.46, metalness: 0.10, clearcoat: 0.18, clearcoatRoughness: 0.36
  });
  const matIron = makeMat('mat_hydrant_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
  });
  const matBrass = makeMat('mat_hydrant_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBollard = makeMat('mat_hydrant_bollard', 'secondary_trim', {
    color: pal.bollard, roughness: 0.40, metalness: 0.12, clearcoat: 0.22, clearcoatRoughness: 0.32
  });
  const matReflective = makeMat('mat_hydrant_reflective', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_hydrant_glass', 'glass_clear', {
    color: '#A8DFF5', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.municipal_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hydrant_body) matByName.mat_hydrant_body.color.set(p.body);
    if (matByName.mat_hydrant_trim) matByName.mat_hydrant_trim.color.set(p.trim);
    if (matByName.mat_hydrant_iron) matByName.mat_hydrant_iron.color.set(p.iron);
    if (matByName.mat_hydrant_brass) matByName.mat_hydrant_brass.color.set(p.brass);
    if (matByName.mat_hydrant_concrete) matByName.mat_hydrant_concrete.color.set(p.concrete);
    if (matByName.mat_hydrant_bollard) matByName.mat_hydrant_bollard.color.set(p.bollard);
    if (matByName.mat_hydrant_reflective) {
      matByName.mat_hydrant_reflective.color.set(gHex);
      setDayEmissive(matByName.mat_hydrant_reflective, gHex, 0.12);
      setNightEmissive(matByName.mat_hydrant_reflective, gHex, 1.25);
    }
  });

  // 1. Concrete sidewalk mounting plinth
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014 * S, 2, 2.45, 0.96));
  const plinthMesh = markNamedPart(makeMesh('hydrant_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Cast-iron base flange + 8 hex anchor bolts
  const baseFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFlange, 0],
    [L.rFlange, L.baseFlangeH * 0.62],
    [L.rFlange * 0.92, L.baseFlangeH * 0.78],
    [L.rBarrel * 1.18, L.baseFlangeH],
    [0, L.baseFlangeH]
  ], lodSeg(20, 12)));
  const baseFlange = markNamedPart(makeMesh('hydrant_base_flange', baseFlangeGeo, matIron));
  baseFlange.position.set(0, L.plinthH - 0.008 * S, 0);
  animGroup.add(baseFlange);
  baseFlangeGeo.dispose();

  const hexBoltGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.015 * S, 0.016 * S, 0.022 * S, 6)));
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const bolt = makeMesh(`hydrant_base_bolt_${i + 1}`, hexBoltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * (L.rFlange * 0.80), L.plinthH + L.baseFlangeH * 0.68, Math.sin(ang) * (L.rFlange * 0.80));
    bolt.rotation.y = ang;
    animGroup.add(bolt);
  }

  // 3. Sculpted cast-iron main barrel
  const barrelGeo = makeLatheProfile([
    [0, 0],
    [L.rBarrel * 1.14, 0],
    [L.rBarrel * 1.06, L.barrelH * 0.10],
    [L.rBarrel * 0.94, L.barrelH * 0.28],
    [L.rBarrel * 0.95, L.barrelH * 0.50],
    [L.rBarrel * 1.08, L.barrelH * 0.62],
    [L.rBarrel * 1.10, L.barrelH * 0.84],
    [L.rBarrel * 1.02, L.barrelH * 0.92],
    [L.rBonnetFlange, L.barrelH * 0.94],
    [L.rBonnetFlange, L.barrelH],
    [0, L.barrelH]
  ], lodSeg(24, 14));
  const barrelMesh = markNamedPart(makeMesh('hydrant_barrel', barrelGeo, matBody));
  barrelMesh.position.set(0, L.barrelBotY, 0);
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  // 4. Vertical cast-iron fluting ribs around mid-barrel
  const ribH = L.barrelH * 0.46;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, ribH, 0.026 * S, 0.008 * S, 1, 2.3));
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rib = makeMesh(`hydrant_rib_${i + 1}`, ribGeo, matBody);
    rib.position.set(Math.cos(ang) * (L.rBarrel * 0.92), L.barrelBotY + L.barrelH * 0.31, Math.sin(ang) * (L.rBarrel * 0.92));
    rib.rotation.y = -ang;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 5. Bonnet flange collar + 6 bonnet bolts + domed bonnet crown
  const bonnetGeo = makeLatheProfile([
    [0, 0],
    [L.rBonnetFlange * 0.96, 0],
    [L.rBonnetFlange * 0.96, L.bonnetH * 0.16],
    [L.rBonnet * 1.02, L.bonnetH * 0.28],
    [L.rBonnet * 0.94, L.bonnetH * 0.56],
    [L.rBonnet * 0.68, L.bonnetH * 0.84],
    [L.rBonnet * 0.36, L.bonnetH * 0.96],
    [0, L.bonnetH]
  ], lodSeg(22, 12));
  const bonnetMesh = markNamedPart(makeMesh('hydrant_bonnet', bonnetGeo, matTrim));
  bonnetMesh.position.set(0, L.barrelTopY - 0.006 * S, 0);
  animGroup.add(bonnetMesh);
  bonnetGeo.dispose();

  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const bBolt = makeMesh(`hydrant_bonnet_bolt_${i + 1}`, hexBoltGeo, matIron);
    bBolt.position.set(Math.cos(ang) * (L.rBonnetFlange * 0.86), L.barrelTopY + 0.010 * S, Math.sin(ang) * (L.rBonnetFlange * 0.86));
    bBolt.rotation.y = ang;
    animGroup.add(bBolt);
  }
  hexBoltGeo.dispose();

  // 6. Articulated top pentagon valve operating nut (Zeroed Rest Pose)
  const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [0, L.valveY, 0], {
    role: 'valve_nut',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const stemCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.044 * S, 0],
    [0.044 * S, 0.022 * S],
    [0.032 * S, 0.030 * S],
    [0, 0.030 * S]
  ], lodSeg(14, 10)));
  const stemCollar = makeMesh('hydrant_valve_collar', stemCollarGeo, matIron);
  valvePivot.add(stemCollar);
  stemCollarGeo.dispose();

  const pentaNutGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.026 * S, 0.030 * S, L.valveH * 0.72, 5)));
  const pentaNut = markNamedPart(makeMesh('hydrant_valve_nut', pentaNutGeo, matBrass));
  pentaNut.position.set(0, 0.022 * S + L.valveH * 0.36, 0);
  valvePivot.add(pentaNut);
  pentaNutGeo.dispose();

  // 7. Front steamer nozzle (+Z) with threaded collar, domed cap & pentagon wrench lug
  const frontBossGeo = makeLatheProfile([
    [0, 0],
    [L.rFrontNozzle * 1.18, 0],
    [L.rFrontNozzle * 1.12, L.frontNozzleLen * 0.34],
    [L.rFrontNozzle * 1.02, L.frontNozzleLen * 0.56],
    [L.rFrontNozzle * 1.08, L.frontNozzleLen * 0.68],
    [L.rFrontNozzle * 0.96, L.frontNozzleLen * 0.80],
    [L.rFrontNozzle * 1.10, L.frontNozzleLen * 0.84],
    [L.rFrontNozzle * 1.10, L.frontNozzleLen],
    [0, L.frontNozzleLen]
  ], lodSeg(20, 12));
  const frontNozzle = markNamedPart(makeMesh('hydrant_nozzle_front', frontBossGeo, matBody));
  frontNozzle.rotation.x = Math.PI * 0.5;
  frontNozzle.position.set(0, L.nozzleY, L.rBarrel * 0.92);
  animGroup.add(frontNozzle);
  frontBossGeo.dispose();

  const frontCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFrontNozzle * 1.12, 0],
    [L.rFrontNozzle * 1.12, 0.024 * S],
    [L.rFrontNozzle * 0.92, 0.038 * S],
    [L.rFrontNozzle * 0.45, 0.044 * S],
    [0, 0.046 * S]
  ], lodSeg(18, 12)));
  const frontCap = markNamedPart(makeMesh('hydrant_cap_front', frontCapGeo, matTrim));
  frontCap.rotation.x = Math.PI * 0.5;
  frontCap.position.set(0, L.nozzleY, L.rBarrel * 0.92 + L.frontNozzleLen - 0.008 * S);
  animGroup.add(frontCap);
  frontCapGeo.dispose();

  const frontLugGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.020 * S, 0.023 * S, 0.026 * S, 5)));
  const frontLug = makeMesh('hydrant_lug_front', frontLugGeo, matBrass);
  frontLug.rotation.x = Math.PI * 0.5;
  frontLug.position.set(0, L.nozzleY, L.rBarrel * 0.92 + L.frontNozzleLen + 0.044 * S);
  animGroup.add(frontLug);
  frontLugGeo.dispose();

  // 8. Twin side hose nozzles (±X) with caps & pentagon lugs
  const sideBossGeo = makeLatheProfile([
    [0, 0],
    [L.rSideNozzle * 1.20, 0],
    [L.rSideNozzle * 1.06, L.sideNozzleLen * 0.55],
    [L.rSideNozzle * 1.12, L.sideNozzleLen * 0.72],
    [L.rSideNozzle * 1.00, L.sideNozzleLen],
    [0, L.sideNozzleLen]
  ], lodSeg(16, 10));
  const sideCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rSideNozzle * 1.14, 0],
    [L.rSideNozzle * 1.14, 0.020 * S],
    [L.rSideNozzle * 0.86, 0.032 * S],
    [0, 0.036 * S]
  ], lodSeg(16, 10)));
  const sideLugGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.015 * S, 0.017 * S, 0.022 * S, 5)));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const rotZ = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    const sNoz = markNamedPart(makeMesh(`hydrant_nozzle_${tag}`, sideBossGeo, matBody));
    sNoz.rotation.z = rotZ;
    sNoz.position.set(sx * L.rBarrel * 0.92, L.nozzleY, 0);
    animGroup.add(sNoz);

    const sCap = markNamedPart(makeMesh(`hydrant_cap_${tag}`, sideCapGeo, matTrim));
    sCap.rotation.z = rotZ;
    sCap.position.set(sx * (L.rBarrel * 0.92 + L.sideNozzleLen - 0.008 * S), L.nozzleY, 0);
    animGroup.add(sCap);

    const sLug = makeMesh(`hydrant_lug_${tag}`, sideLugGeo, matBrass);
    sLug.rotation.z = rotZ;
    sLug.position.set(sx * (L.rBarrel * 0.92 + L.sideNozzleLen + 0.032 * S), L.nozzleY, 0);
    animGroup.add(sLug);
  }
  sideBossGeo.dispose(); sideCapGeo.dispose(); sideLugGeo.dispose();

  // 9. Front municipal badge plate + decal (+Z) and rear inspection plate + drain valve (-Z for back_34 polish)
  const frontPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.064 * S, 0.024 * S, 0.006 * S, 1, 2.4));
  const frontPlate = markNamedPart(makeMesh('hydrant_front_plate', frontPlateGeo, matIron));
  frontPlate.position.set(0, L.barrelBotY + L.barrelH * 0.30, L.rBarrel * 0.96);
  animGroup.add(frontPlate);

  const matSpecDecal = makeCanvasDecal('mat_hydrant_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8A828';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FD-04', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#E8A828';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('150 PSI', w * 0.5, h * 0.74, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('hydrant_front_decal', frontPlate, matSpecDecal, [0.094 * S, 0.050 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearPlate = markNamedPart(makeMesh('hydrant_rear_plate', frontPlateGeo, matIron));
  rearPlate.position.set(0, L.barrelBotY + L.barrelH * 0.52, -L.rBarrel * 0.98);
  animGroup.add(rearPlate);
  frontPlateGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_hydrant_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EDF2';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WATER MAIN', w * 0.5, h * 0.36, w - 32);
    ctx2d.fillStyle = '#FFB830';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('VALVE NO. 12', w * 0.5, h * 0.72, w - 32);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.24 });
  mountSurfaceDecal('hydrant_rear_decal', rearPlate, matRearDecal, [0.094 * S, 0.050 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const drainValveGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.018 * S, 0.032 * S],
    [0.025 * S, 0.042 * S],
    [0, 0.046 * S]
  ], lodSeg(12, 8));
  const drainValve = makeMesh('hydrant_rear_drain_valve', drainValveGeo, matBrass);
  drainValve.rotation.x = -Math.PI * 0.5;
  drainValve.position.set(0, L.barrelBotY + L.barrelH * 0.22, -L.rBarrel * 0.90);
  animGroup.add(drainValve);
  drainValveGeo.dispose();

  // 10. Asymmetric pressure gauge mounted at upper rear-left shoulder (hero focal asymmetry)
  const gaugeGroup = makeGroup('hydrant_pressure_gauge_group');
  const gaugeAng = Math.PI * 0.72;
  gaugeGroup.position.set(Math.sin(gaugeAng) * (L.rBarrel * 1.02), L.barrelBotY + L.barrelH * 0.80, Math.cos(gaugeAng) * (L.rBarrel * 1.02));
  gaugeGroup.rotation.y = gaugeAng;
  animGroup.add(gaugeGroup);

  const gaugeStemGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.036 * S], [0, 0.036 * S]
  ], lodSeg(10, 8));
  const gaugeStem = makeMesh('hydrant_gauge_stem', gaugeStemGeo, matBrass);
  gaugeStem.rotation.x = Math.PI * 0.5;
  gaugeGroup.add(gaugeStem);
  gaugeStemGeo.dispose();

  const gaugeBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rGauge, 0],
    [L.rGauge, 0.024 * S],
    [L.rGauge * 0.86, 0.028 * S],
    [0, 0.028 * S]
  ], lodSeg(18, 12)));
  const gaugeBezel = markNamedPart(makeMesh('hydrant_gauge_bezel', gaugeBezelGeo, matBrass));
  gaugeBezel.rotation.x = Math.PI * 0.5;
  gaugeBezel.position.set(0, 0, 0.028 * S);
  gaugeGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDial = makeCanvasDecal('mat_hydrant_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.45;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, -Math.PI * 0.25, Math.PI * 0.20);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#252B33';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.52, cy - rad * 0.42);
    ctx2d.stroke();
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.05 });

  mountSurfaceDecal('hydrant_gauge_face', gaugeBezel, matGaugeDial, [L.rGauge * 1.56, L.rGauge * 1.56], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: gaugeBezel
  });

  const gaugeLensGeo = new THREE.SphereGeometry(L.rGauge * 0.82, lodSeg(14, 10), 8, 0, Math.PI * 2, 0, Math.PI * 0.35);
  const gaugeLens = makeMesh('hydrant_gauge_lens', gaugeLensGeo, matGlass, false);
  gaugeLens.rotation.x = Math.PI * 0.5;
  gaugeLens.position.set(0, 0, 0.044 * S);
  gaugeGroup.add(gaugeLens);
  gaugeLensGeo.dispose();

  // 11. Structure Knob 1: Security retention chains + reflective safety collar
  if (hasSecurityChains) {
    const collarGeo = makeLatheProfile([
      [0, 0],
      [L.rBarrel * 1.135, 0],
      [L.rBarrel * 1.135, 0.032 * S],
      [0, 0.032 * S]
    ], lodSeg(22, 12));
    const reflectiveCollar = markNamedPart(makeMesh('hydrant_reflective_collar', collarGeo, matReflective));
    reflectiveCollar.position.set(0, L.barrelTopY - 0.058 * S, 0);
    animGroup.add(reflectiveCollar);
    collarGeo.dispose();

    const chainAnchorY = L.barrelTopY - 0.018 * S;
    const frontChainGeo = makeTaperedTube([
      [0, chainAnchorY, L.rBonnetFlange * 0.88],
      [0.032 * S, L.nozzleY + 0.045 * S, L.rBarrel * 1.38],
      [0.014 * S, L.nozzleY - 0.025 * S, L.rBarrel * 0.92 + L.frontNozzleLen + 0.030 * S],
      [0, L.nozzleY, L.rBarrel * 0.92 + L.frontNozzleLen + 0.038 * S]
    ], 0.0075 * S, lodSeg(14, 10), 6);
    animGroup.add(markNamedPart(makeMesh('hydrant_chain_front', frontChainGeo, matIron)));
    frontChainGeo.dispose();

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const sChainGeo = makeTaperedTube([
        [sx * L.rBonnetFlange * 0.88, chainAnchorY, 0.018 * S],
        [sx * (L.rBarrel * 1.34), L.nozzleY + 0.035 * S, 0.042 * S],
        [sx * (L.rBarrel * 0.92 + L.sideNozzleLen + 0.018 * S), L.nozzleY - 0.024 * S, 0.022 * S],
        [sx * (L.rBarrel * 0.92 + L.sideNozzleLen + 0.028 * S), L.nozzleY, 0]
      ], 0.007 * S, lodSeg(14, 10), 6);
      animGroup.add(markNamedPart(makeMesh(`hydrant_chain_${tag}`, sChainGeo, matIron)));
      sChainGeo.dispose();
    }
  }

  // 12. Structure Knob 2: Twin steel sidewalk guard bollards with reflective night bands
  const bollardNodes = [];
  if (hasGuardBollards) {
    const bBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rBollard * 1.55, 0],
      [L.rBollard * 1.55, 0.024 * S],
      [L.rBollard * 1.15, 0.036 * S],
      [0, 0.036 * S]
    ], lodSeg(14, 10)));
    const bPostGeo = makeLatheProfile([
      [0, 0],
      [L.rBollard, 0],
      [L.rBollard, L.bollardH - L.rBollard],
      [L.rBollard * 0.82, L.bollardH - L.rBollard * 0.35],
      [L.rBollard * 0.42, L.bollardH - L.rBollard * 0.06],
      [0, L.bollardH]
    ], lodSeg(16, 10));
    const bBandGeo = makeLatheProfile([
      [0, 0],
      [L.rBollard * 1.06, 0],
      [L.rBollard * 1.06, 0.044 * S],
      [0, 0.044 * S]
    ], lodSeg(16, 10));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const bGroup = makeGroup(`hydrant_bollard_${tag}_group`);
      bGroup.position.set(sx * L.bollardX, L.plinthH - 0.008 * S, -0.02 * S);
      animGroup.add(bGroup);

      bGroup.add(makeMesh(`hydrant_bollard_base_${tag}`, bBaseGeo, matIron));
      const post = markNamedPart(makeMesh(`hydrant_bollard_${tag}`, bPostGeo, matBollard));
      post.position.set(0, 0.022 * S, 0);
      bGroup.add(post);

      const band = makeMesh(`hydrant_bollard_band_${tag}`, bBandGeo, matReflective);
      band.position.set(0, L.bollardH * 0.72, 0);
      bGroup.add(band);

      bollardNodes.push({ tag, group: bGroup });
    }
    bBaseGeo.dispose(); bPostGeo.dispose(); bBandGeo.dispose();
  }

  // 13. Standard sockets & analytical colliders
  addSocket('front_nozzle', animGroup, [0, L.nozzleY, L.rBarrel * 0.92 + L.frontNozzleLen + 0.056 * S], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_muzzle']
  });
  addSocket('top_stack', valvePivot, [0, 0.022 * S + L.valveH * 0.72, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_origin', animGroup, [0, L.nozzleY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_muzzle']
  });

  addAutoCollider([plinthMesh, baseFlange, barrelMesh, bonnetMesh, frontCap], {
    name: 'col_hydrant_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  for (const { tag, group } of bollardNodes) {
    addAutoCollider(group, {
      name: `col_bollard_${tag}`,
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