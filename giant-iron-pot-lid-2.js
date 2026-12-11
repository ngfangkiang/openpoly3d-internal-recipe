// Asset: giant_iron_pot_lid | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Domed cast-iron cauldron lid + forged arch oak-grip handle + articulated brass steam-vent hatch
// Rig: hinge_mechanism (lid_pivot at rear steam-vent hinge, Z <= 0, -X open)

export const meta = {
  id: 'giant_iron_pot_lid',
  name: 'Giant Iron Pot Lid',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['camping', 'cooking', 'cauldron', 'iron', 'pot_lid', 'hearth', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of forged arch handle for hanging lanterns or stacking utensils',
    interior_socket: 'Inside rear steam-vent chamber for rising steam or hearth ember VFX',
    slot_1: 'Side iron shackle tether for attaching chains, ladles, or spice pouches'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'seasoned_iron',
      options: ['seasoned_iron', 'hearth_bronze', 'frost_forge']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lidDiameter: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.96,
      max: 1.60,
      step: 0.08
    },
    hasReinforcingStraps: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Seasoned Camp Cauldron Lid',
      values: { colorway: 'seasoned_iron', accentColor: '', lidDiameter: 1.28, hasReinforcingStraps: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Kettle Lid',
      values: { colorway: 'seasoned_iron', accentColor: '', lidDiameter: 0.96, hasReinforcingStraps: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Feast Bronze-Bound Lid',
      values: { colorway: 'hearth_bronze', accentColor: '', lidDiameter: 1.60, hasReinforcingStraps: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glowing Hearth Steam Lid',
      values: { colorway: 'frost_forge', accentColor: '#FF9E2C', lidDiameter: 1.36, hasReinforcingStraps: true, openAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Smooth Forged Relic Lid',
      values: { colorway: 'hearth_bronze', accentColor: '#00E5FF', lidDiameter: 1.12, hasReinforcingStraps: false, openAmount: 0.4, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'giant_iron_cauldron',
    'camp_tripod_firepit',
    'forged_iron_soup_ladle',
    'wooden_campfire_log_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['seasoned_iron', 'hearth_bronze', 'frost_forge'], 'seasoned_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lidDiameter = clamp(options.lidDiameter, 0.96, 1.60, 1.28);
  const hasReinforcingStraps = options.hasReinforcingStraps !== undefined ? Boolean(options.hasReinforcingStraps) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, lidDiameter, hasReinforcingStraps, openAmount, nightMode, scale: scaleVal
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
    seasoned_iron: { iron: '#3A414A', soot: '#262B32', steel: '#7D8794', brass: '#D4A24C', wood: '#8F5E38', ember: '#FF9E2C' },
    hearth_bronze: { iron: '#4B3E36', soot: '#2C231E', steel: '#8B7B6B', brass: '#E2B14B', wood: '#6E4726', ember: '#FF6B35' },
    frost_forge:   { iron: '#434E5E', soot: '#262E3B', steel: '#A8B7C7', brass: '#C7A96B', wood: '#7C5A43', ember: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.seasoned_iron;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rLid = lidDiameter * 0.5 * S;
  const rDome = rLid * 0.87;
  const rimH = 0.068 * S;
  const domeH = (0.20 + (lidDiameter - 0.96) * 0.14) * S;
  const rBoss = Math.max(0.11 * S, rLid * 0.19);
  const bossTopY = domeH + 0.028 * S;
  const handleHalfSpan = Math.min(rLid * 0.42, 0.27 * S);
  const handleTopY = bossTopY + 0.185 * S;
  const rVent = Math.max(0.072 * S, rLid * 0.135);
  const ventZ = -rLid * 0.48;
  const ventCollarH = 0.064 * S;
  const rFoundry = Math.max(0.082 * S, rLid * 0.145);
  const foundryZ = rLid * 0.50;

  const evalDomeY = (r) => {
    if (r >= rDome) return rimH;
    const t = r / rDome;
    return rimH + (domeH - rimH) * Math.pow(Math.max(0, 1 - t * t), 0.78);
  };
  const evalDomeSlope = (r) => {
    const eps = 0.004 * S;
    return (evalDomeY(Math.min(rDome, r + eps)) - evalDomeY(Math.max(0, r - eps))) / (2 * eps);
  };

  const ventBaseY = evalDomeY(Math.abs(ventZ));
  const ventTopY = ventBaseY + ventCollarH;
  const foundryBaseY = evalDomeY(foundryZ);

  const L = strictLayout({
    S, rLid, rDome, rimH, domeH, rBoss, bossTopY, handleHalfSpan, handleTopY,
    rVent, ventZ, ventCollarH, ventBaseY, ventTopY, rFoundry, foundryZ, foundryBaseY,
    hasReinforcingStraps
  });

  const matIron = makeMat('mat_pot_lid_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.62, metalness: 0.44, hdrMetalness: 0.78,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matSoot = makeMat('mat_pot_lid_soot', 'secondary_trim', {
    color: pal.soot, roughness: 0.86, metalness: 0.08,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_pot_lid_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_pot_lid_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_pot_lid_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matEmber = makeMat('mat_pot_lid_ember', 'emissive_core', {
    color: emberHex, roughness: 0.12, metalness: 0.15,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.16,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.seasoned_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_pot_lid_iron) matByName.mat_pot_lid_iron.color.set(p.iron);
    if (matByName.mat_pot_lid_soot) matByName.mat_pot_lid_soot.color.set(p.soot);
    if (matByName.mat_pot_lid_steel) matByName.mat_pot_lid_steel.color.set(p.steel);
    if (matByName.mat_pot_lid_brass) matByName.mat_pot_lid_brass.color.set(p.brass);
    if (matByName.mat_pot_lid_wood) matByName.mat_pot_lid_wood.color.set(p.wood);
    if (matByName.mat_pot_lid_ember) {
      matByName.mat_pot_lid_ember.color.set(eHex);
      setDayEmissive(matByName.mat_pot_lid_ember, eHex, 0.16);
      setNightEmissive(matByName.mat_pot_lid_ember, eHex, 1.45);
    }
  });

  const domeSeg = lodSeg(30, 18);
  const domePts = [
    [0, 0.036 * S],
    [L.rDome * 0.42, 0.044 * S],
    [L.rDome * 0.86, 0.018 * S],
    [L.rLid * 0.90, 0],
    [L.rLid, 0],
    [L.rLid + 0.020 * S, 0.022 * S],
    [L.rLid + 0.022 * S, 0.046 * S],
    [L.rLid * 0.99, L.rimH],
    [L.rDome + 0.014 * S, L.rimH]
  ];
  const domeSteps = 9;
  for (let i = 0; i <= domeSteps; i++) {
    const r = L.rDome * (1 - i / domeSteps);
    domePts.push([r, evalDomeY(r)]);
  }
  const domeGeo = makeLatheProfile(domePts, domeSeg, null, 40);
  const domeMesh = markNamedPart(makeMesh('pot_lid_dome', domeGeo, matIron));
  animGroup.add(domeMesh);
  domeGeo.dispose();

  const rimBandPts = [
    [L.rLid * 0.96, 0.010 * S],
    [L.rLid + 0.028 * S, 0.012 * S],
    [L.rLid + 0.034 * S, 0.034 * S],
    [L.rLid + 0.028 * S, 0.056 * S],
    [L.rLid * 0.95, L.rimH + 0.012 * S],
    [L.rDome + 0.018 * S, L.rimH + 0.012 * S],
    [L.rDome + 0.012 * S, L.rimH - 0.008 * S],
    [L.rLid * 0.96, 0.010 * S]
  ];
  const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile(rimBandPts, domeSeg, null, 36));
  const rimBandMesh = markNamedPart(makeMesh('pot_lid_rim_band', rimBandGeo, matSoot));
  animGroup.add(rimBandMesh);
  rimBandGeo.dispose();

  const bossPts = [
    [0, L.domeH - 0.024 * S],
    [L.rBoss, L.domeH - 0.024 * S],
    [L.rBoss * 1.04, L.domeH + 0.006 * S],
    [L.rBoss * 0.90, L.bossTopY],
    [L.rBoss * 0.72, L.bossTopY + 0.006 * S],
    [0, L.bossTopY + 0.006 * S]
  ];
  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile(bossPts, lodSeg(16, 10), null, 34));
  const bossMesh = markNamedPart(makeMesh('pot_lid_crown_boss', bossGeo, matSteel));
  animGroup.add(bossMesh);
  bossGeo.dispose();

  const padY = evalDomeY(L.handleHalfSpan);
  const padSlope = Math.atan(evalDomeSlope(L.handleHalfSpan));
  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.036 * S, 0.115 * S, 0.010 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const pad = markNamedPart(makeMesh(`pot_lid_handle_pad_${sx > 0 ? 'l' : 'r'}`, padGeo, matBrass));
    pad.position.set(sx * L.handleHalfSpan, padY + 0.006 * S, 0);
    pad.rotation.z = sx * padSlope;
    animGroup.add(pad);

    for (const sz of [-1, 1]) {
      const hr = makeMesh(`pot_lid_handle_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
      hr.position.set(sx * L.handleHalfSpan, padY + 0.022 * S, sz * 0.036 * S);
      animGroup.add(hr);
    }
  }
  padGeo.dispose();

  const archPts = [
    [-L.handleHalfSpan, padY - 0.012 * S, 0],
    [-L.handleHalfSpan * 0.96, padY + 0.088 * S, 0],
    [-L.handleHalfSpan * 0.72, L.handleTopY - 0.008 * S, 0],
    [0, L.handleTopY, 0],
    [L.handleHalfSpan * 0.72, L.handleTopY - 0.008 * S, 0],
    [L.handleHalfSpan * 0.96, padY + 0.088 * S, 0],
    [L.handleHalfSpan, padY - 0.012 * S, 0]
  ];
  const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(archPts, 0.021 * S, lodSeg(18, 12), 8, {
    profile: 'rect', aspect: 0.85, squareness: 0.35, normalHint: [0, 0, 1]
  }));
  const archMesh = markNamedPart(makeMesh('pot_lid_handle_arch', archGeo, matSteel));
  animGroup.add(archMesh);
  archGeo.dispose();

  const gripHalfL = L.handleHalfSpan * 0.52;
  const gripPts = [
    [0, -gripHalfL],
    [0.030 * S, -gripHalfL],
    [0.037 * S, -gripHalfL * 0.45],
    [0.040 * S, 0],
    [0.037 * S, gripHalfL * 0.45],
    [0.030 * S, gripHalfL],
    [0, gripHalfL]
  ];
  const gripGeo = makeLatheProfile(gripPts, lodSeg(14, 10), null, 45);
  const gripMesh = markNamedPart(makeMesh('pot_lid_handle_grip', gripGeo, matWood));
  gripMesh.rotation.z = -Math.PI * 0.5;
  gripMesh.position.set(0, L.handleTopY, 0);
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const ferrulePts = [
    [0, -0.016 * S],
    [0.034 * S, -0.016 * S],
    [0.036 * S, 0],
    [0.034 * S, 0.016 * S],
    [0, 0.016 * S]
  ];
  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile(ferrulePts, lodSeg(12, 8), null, 35));
  for (const sx of [-1, 1]) {
    const ferrule = makeMesh(`pot_lid_ferrule_${sx > 0 ? 'l' : 'r'}`, ferruleGeo, matBrass);
    ferrule.rotation.z = -Math.PI * 0.5;
    ferrule.position.set(sx * (gripHalfL + 0.006 * S), L.handleTopY, 0);
    animGroup.add(ferrule);
  }
  ferruleGeo.dispose();

  const rimRivetCount = 12;
  const rRimRivet = L.rLid * 0.935;
  for (let i = 0; i < rimRivetCount; i++) {
    const ang = (i / rimRivetCount) * Math.PI * 2 + Math.PI / rimRivetCount;
    const rv = makeMesh(`pot_lid_rim_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(Math.cos(ang) * rRimRivet, L.rimH + 0.014 * S, Math.sin(ang) * rRimRivet);
    rv.scale.set(1.0, 0.72, 1.0);
    animGroup.add(rv);
  }

  if (L.hasReinforcingStraps) {
    const strapAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    for (const [sIdx, ang] of strapAngles.entries()) {
      const cx = Math.cos(ang);
      const cz = Math.sin(ang);
      const pts = [];
      const steps = 7;
      for (let k = 0; k <= steps; k++) {
        const u = k / steps;
        const r = L.rBoss * 0.80 + (L.rLid * 0.95 - L.rBoss * 0.80) * u;
        pts.push([cx * r, evalDomeY(r) + 0.008 * S, cz * r]);
      }
      const strapGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, 0.024 * S, lodSeg(12, 8), 6, {
        profile: 'strap', aspect: 0.32, normalHint: [0, 1, 0]
      }));
      const strapMesh = markNamedPart(makeMesh(`pot_lid_strap_${sIdx + 1}`, strapGeo, matSteel));
      animGroup.add(strapMesh);
      strapGeo.dispose();

      for (const [rk, frac] of [[1, 0.34], [2, 0.64], [3, 0.86]]) {
        const rr = L.rBoss + (L.rDome - L.rBoss) * frac;
        const sr = makeMesh(`pot_lid_strap_rivet_${sIdx + 1}_${rk}`, rivetGeo, matBrass);
        sr.position.set(cx * rr, evalDomeY(rr) + 0.018 * S, cz * rr);
        sr.scale.set(0.95, 0.70, 0.95);
        animGroup.add(sr);
      }
    }

    const sideLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.056 * S, 0.095 * S, 0.012 * S, 2, 2.4));
    const sideRingGeo = new THREE.TorusGeometry(0.072 * S, 0.016 * S, 8, lodSeg(16, 12));
    for (const sx of [-1, 1]) {
      const lug = markNamedPart(makeMesh(`pot_lid_side_lug_${sx > 0 ? 'l' : 'r'}`, sideLugGeo, matSteel));
      lug.position.set(sx * (L.rLid + 0.014 * S), L.rimH * 0.56, 0);
      animGroup.add(lug);

      const ring = markNamedPart(makeMesh(`pot_lid_side_ring_${sx > 0 ? 'l' : 'r'}`, sideRingGeo, matBrass));
      ring.rotation.y = Math.PI * 0.5;
      ring.rotation.x = sx * 0.28;
      ring.position.set(sx * (L.rLid + 0.068 * S), L.rimH * 0.52 + 0.018 * S, 0);
      animGroup.add(ring);
    }
    sideLugGeo.dispose();
    sideRingGeo.dispose();
  }

  const ventCollarPts = [
    [L.rVent * 0.74, -0.026 * S],
    [L.rVent * 1.08, -0.026 * S],
    [L.rVent * 1.12, 0.012 * S],
    [L.rVent * 1.00, L.ventCollarH],
    [L.rVent * 0.76, L.ventCollarH],
    [L.rVent * 0.74, 0.012 * S],
    [L.rVent * 0.74, -0.026 * S]
  ];
  const ventCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile(ventCollarPts, lodSeg(18, 12), null, 34));
  const ventCollar = markNamedPart(makeMesh('pot_lid_vent_collar', ventCollarGeo, matBrass));
  ventCollar.position.set(0, L.ventBaseY, L.ventZ);
  animGroup.add(ventCollar);
  ventCollarGeo.dispose();

  const ventWellGeo = makeLatheProfile([
    [0, -0.010 * S],
    [L.rVent * 0.75, -0.010 * S],
    [L.rVent * 0.75, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(14, 10));
  const ventWell = makeMesh('pot_lid_vent_well', ventWellGeo, matSoot);
  ventWell.position.set(0, L.ventBaseY, L.ventZ);
  animGroup.add(ventWell);
  ventWellGeo.dispose();

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rVent * 0.34, 1)));
  const emberMesh = markNamedPart(makeMesh('pot_lid_vent_ember', emberGeo, matEmber, false));
  emberMesh.scale.set(1.25, 0.45, 1.25);
  emberMesh.position.set(0, L.ventBaseY + 0.026 * S, L.ventZ);
  animGroup.add(emberMesh);
  emberGeo.dispose();

  const grateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rVent * 1.46, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  for (const [gi, gz] of [[1, -L.rVent * 0.34], [2, 0], [3, L.rVent * 0.34]]) {
    const bar = makeMesh(`pot_lid_vent_grate_${gi}`, grateGeo, matSteel);
    bar.position.set(0, L.ventBaseY + 0.044 * S, L.ventZ + gz);
    animGroup.add(bar);
  }
  grateGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.ventTopY, L.ventZ - L.rVent], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const hingePinGeo = makeLatheProfile([
    [0, -0.042 * S], [0.015 * S, -0.042 * S], [0.015 * S, 0.042 * S], [0, 0.042 * S]
  ], 10);
  const hingePin = makeMesh('pot_lid_vent_hinge_pin', hingePinGeo, matSteel);
  hingePin.rotation.z = -Math.PI * 0.5;
  lidOffset.add(hingePin);
  hingePinGeo.dispose();

  const ventFlapPts = [
    [0, 0],
    [L.rVent * 1.06, 0],
    [L.rVent * 1.08, 0.016 * S],
    [L.rVent * 0.96, 0.026 * S],
    [0, 0.026 * S]
  ];
  const ventFlapGeo = bakeConvexEdgeHighlight(makeLatheProfile(ventFlapPts, lodSeg(18, 12), null, 34));
  const ventFlap = markNamedPart(makeMesh('pot_lid_vent_flap', ventFlapGeo, matBrass));
  ventFlap.position.set(0, 0, L.rVent);
  lidOffset.add(ventFlap);
  ventFlapGeo.dispose();

  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.018 * S, 0.036 * S, 0.005 * S, 1, 2.5));
  const ventTab = makeMesh('pot_lid_vent_tab', tabGeo, matSteel);
  ventTab.position.set(0, 0.014 * S, L.rVent * 2.08);
  lidOffset.add(ventTab);
  tabGeo.dispose();

  const matVentDecal = makeCanvasDecal('mat_vent_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#2B241D';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E2B14B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 4;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * (rad * 0.62), cy + Math.sin(a) * (rad * 0.62));
      ctx2d.lineTo(cx + Math.cos(a) * (rad * 0.84), cy + Math.sin(a) * (rad * 0.84));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STEAM', cx, cy, rad * 1.35);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.30 });

  mountSurfaceDecal('pot_lid_vent_decal', ventFlap, matVentDecal, [L.rVent * 1.66, L.rVent * 1.66], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const foundrySlope = Math.atan(-evalDomeSlope(L.foundryZ));
  const foundryGroup = makeGroup('pot_lid_foundry_group');
  foundryGroup.position.set(0, L.foundryBaseY + 0.004 * S, L.foundryZ);
  foundryGroup.rotation.x = foundrySlope;
  animGroup.add(foundryGroup);

  const foundryPts = [
    [0, -0.016 * S],
    [L.rFoundry * 1.06, -0.016 * S],
    [L.rFoundry * 1.08, 0.008 * S],
    [L.rFoundry * 0.96, 0.018 * S],
    [0, 0.018 * S]
  ];
  const foundryGeo = bakeConvexEdgeHighlight(makeLatheProfile(foundryPts, lodSeg(18, 12), null, 34));
  const foundryPlate = markNamedPart(makeMesh('pot_lid_foundry_plate', foundryGeo, matBrass));
  foundryGroup.add(foundryPlate);
  foundryGeo.dispose();

  const matFoundryDecal = makeCanvasDecal('mat_foundry_emblem_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#312922';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E2B14B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy - 18, 34, 0, Math.PI);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 12 IRON', cx, cy + 36, rad * 1.45);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.28 });

  mountSurfaceDecal('pot_lid_foundry_decal', foundryPlate, matFoundryDecal, [L.rFoundry * 1.68, L.rFoundry * 1.68], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: foundryGroup
  });

  const whistleAng = 0.62;
  const rWhistlePos = L.rDome * 0.66;
  const wx = Math.cos(whistleAng) * rWhistlePos;
  const wz = Math.sin(whistleAng) * rWhistlePos;
  const wy = evalDomeY(rWhistlePos);
  const whistlePts = [
    [0, -0.020 * S],
    [0.032 * S, -0.020 * S],
    [0.030 * S, 0.018 * S],
    [0.020 * S, 0.026 * S],
    [0.022 * S, 0.064 * S],
    [0.030 * S, 0.072 * S],
    [0.018 * S, 0.088 * S],
    [0, 0.088 * S]
  ];
  const whistleGeo = bakeConvexEdgeHighlight(makeLatheProfile(whistlePts, lodSeg(14, 10), null, 34));
  const whistleMesh = markNamedPart(makeMesh('pot_lid_steam_whistle', whistleGeo, matBrass));
  whistleMesh.position.set(wx, wy, wz);
  animGroup.add(whistleMesh);
  whistleGeo.dispose();

  const beadGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  const whistleBead = makeMesh('pot_lid_whistle_beacon', beadGeo, matEmber, false);
  whistleBead.position.set(wx, wy + 0.094 * S, wz);
  animGroup.add(whistleBead);
  beadGeo.dispose();

  const shackleAng = Math.PI + 0.42;
  const sxPos = Math.cos(shackleAng) * (L.rLid + 0.016 * S);
  const szPos = Math.sin(shackleAng) * (L.rLid + 0.016 * S);
  const shackleLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.048 * S, 0.068 * S, 0.010 * S, 1, 2.5));
  const shackleLug = markNamedPart(makeMesh('pot_lid_tether_lug', shackleLugGeo, matSteel));
  shackleLug.position.set(sxPos, L.rimH * 0.56, szPos);
  shackleLug.rotation.y = -shackleAng;
  animGroup.add(shackleLug);
  shackleLugGeo.dispose();

  const linkGeo = new THREE.TorusGeometry(0.032 * S, 0.010 * S, 8, 12);
  const link1 = makeMesh('pot_lid_tether_link_1', linkGeo, matSteel);
  link1.position.set(Math.cos(shackleAng) * (L.rLid + 0.052 * S), L.rimH * 0.54, Math.sin(shackleAng) * (L.rLid + 0.052 * S));
  link1.rotation.y = -shackleAng;
  animGroup.add(link1);

  const link2 = makeMesh('pot_lid_tether_link_2', linkGeo, matBrass);
  link2.position.set(Math.cos(shackleAng) * (L.rLid + 0.086 * S), L.rimH * 0.46, Math.sin(shackleAng) * (L.rLid + 0.086 * S));
  link2.rotation.set(Math.PI * 0.5, -shackleAng, 0.25);
  animGroup.add(link2);
  linkGeo.dispose();

  rivetGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.handleTopY + 0.040 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.ventBaseY + 0.032 * S, L.ventZ], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', animGroup, [Math.cos(shackleAng) * (L.rLid + 0.095 * S), L.rimH * 0.50, Math.sin(shackleAng) * (L.rLid + 0.095 * S)], [0, -shackleAng, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([domeMesh, rimBandMesh], {
    name: 'col_pot_lid_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([archMesh, gripMesh], {
    name: 'col_pot_lid_handle',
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