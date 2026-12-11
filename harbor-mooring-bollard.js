// Asset: harbor_mooring_bollard | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Sculpted cast-iron harbor mooring bollard on concrete/timber quay plinth with braided hemp rope & marine beacon.

export const meta = {
  id: 'harbor_mooring_bollard',
  name: 'Harbor Mooring Bollard',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'mooring_anchor', 'harbor_beacon', 'customizable_colorway'],
  sceneTags: ['harbor', 'dock', 'pier', 'bollard', 'maritime', 'mooring', 'nautical', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown above the beacon guard for seabird perches or small dock props',
    rope_anchor: 'Front mooring neck anchor for attaching vessel hawsers or dock lines',
    plinth_prop: 'Open quay plinth deck corner for buckets, lanterns, or tackle boxes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'harbor_iron',
      options: ['harbor_iron', 'safety_yellow', 'weathered_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bollardHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.70,
      max: 1.25,
      step: 0.05
    },
    bollardStyle: {
      type: 'select',
      group: 'structure',
      default: 't_head',
      options: ['t_head', 'staghorn', 'classic_cap']
    },
    hasRopeCoil: {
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
      label: 'Harbor Iron T-Head',
      values: { colorway: 'harbor_iron', accentColor: '', bollardHeight: 0.92, bollardStyle: 't_head', hasRopeCoil: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pier Cap',
      values: { colorway: 'weathered_navy', accentColor: '', bollardHeight: 0.70, bollardStyle: 'classic_cap', hasRopeCoil: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Safety Staghorn',
      values: { colorway: 'safety_yellow', accentColor: '', bollardHeight: 1.25, bollardStyle: 'staghorn', hasRopeCoil: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Harbor Beacon',
      values: { colorway: 'weathered_navy', accentColor: '#00E5FF', bollardHeight: 1.00, bollardStyle: 't_head', hasRopeCoil: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unrigged Safety Staghorn',
      values: { colorway: 'safety_yellow', accentColor: '#FF9E2C', bollardHeight: 0.85, bollardStyle: 'staghorn', hasRopeCoil: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_pier_lantern_post',
    'coiled_fishing_net_crate',
    'harbor_life_ring_stand',
    'timber_dock_cleat_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['harbor_iron', 'safety_yellow', 'weathered_navy'], 'harbor_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bollardHeight = clamp(options.bollardHeight, 0.70, 1.25, 0.92);
  const bollardStyle = pick(options.bollardStyle, ['t_head', 'staghorn', 'classic_cap'], 't_head');
  const hasRopeCoil = options.hasRopeCoil !== undefined ? Boolean(options.hasRopeCoil) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bollardHeight, bollardStyle, hasRopeCoil, nightMode, scale: scaleVal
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
    harbor_iron:    { body: '#3C444F', iron: '#2A3038', brass: '#D4A24C', stone: '#7C838C', wood: '#8B5E38', rope: '#C9A875', beacon: '#FF9E2C' },
    safety_yellow:  { body: '#E0A82E', iron: '#343B44', brass: '#C99640', stone: '#767D86', wood: '#7A5230', rope: '#D1B484', beacon: '#FF6B2B' },
    weathered_navy: { body: '#2D4E6E', iron: '#29323D', brass: '#DEB158', stone: '#818992', wood: '#6E4A2C', rope: '#C5A678', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.harbor_iron;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const plinthW = 1.18 * S;
  const plinthH = 0.16 * S;
  const plinthD = 1.12 * S;
  const fenderD = 0.13 * S;
  const fenderH = plinthH - 0.014 * S;
  const flangeH = 0.068 * S;
  const rFlange = 0.285 * S;
  const flangeTopY = plinthH + flangeH - 0.008 * S;
  const colBaseY = flangeTopY - 0.016 * S;
  const bollardTopY = bollardHeight * S;
  const colH = Math.max(0.38 * S, bollardTopY - colBaseY);
  const rBase = 0.195 * S;
  const rNeck = 0.145 * S;
  const rHead = 0.190 * S;
  const rRope = 0.022 * S;
  const rBolt = 0.022 * S;
  const rBeacon = 0.068 * S;
  const beaconH = 0.088 * S;
  const neckMidY = colBaseY + colH * 0.54;
  const wrapBotY = colBaseY + colH * 0.26;
  const wrapTopY = colBaseY + colH * 0.68;
  const gussetW = 0.115 * S;
  const gussetH = 0.125 * S;
  const beaconBaseY = bollardTopY - 0.008 * S;
  const beaconTopY = beaconBaseY + beaconH + 0.036 * S;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, fenderD, fenderH,
    flangeH, rFlange, flangeTopY, colBaseY, bollardTopY, colH,
    rBase, rNeck, rHead, rRope, rBolt, rBeacon, beaconH,
    neckMidY, wrapBotY, wrapTopY, gussetW, gussetH, beaconBaseY, beaconTopY
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const matBody = makeMat('mat_bollard_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.78, microKind: 'metal', weathering: 'subtle'
  });
  const matIron = makeMat('mat_bollard_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_bollard_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matWood = makeMat('mat_fender_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matRope = makeMat('mat_mooring_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.84, metalness: 0.0, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#CFEFFF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matBeacon = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.harbor_iron;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_bollard_body) matByName.mat_bollard_body.color.set(p.body);
    if (matByName.mat_bollard_iron) matByName.mat_bollard_iron.color.set(p.iron);
    if (matByName.mat_bollard_brass) matByName.mat_bollard_brass.color.set(p.brass);
    if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
    if (matByName.mat_fender_wood) matByName.mat_fender_wood.color.set(p.wood);
    if (matByName.mat_mooring_rope) matByName.mat_mooring_rope.color.set(p.rope);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.18);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.55);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, smooth, 0.96));
  const plinthMesh = markNamedPart(makeMesh('bollard_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const fenderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.04 * S, L.fenderH, L.fenderD, 0.016 * S, 2, smooth));
  const fenderMesh = markNamedPart(makeMesh('pier_fender_beam', fenderGeo, matWood));
  fenderMesh.position.set(0, L.fenderH * 0.5, L.plinthD * 0.5 + L.fenderD * 0.5 - 0.014 * S);
  animGroup.add(fenderMesh);
  fenderGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.fenderH + 0.012 * S, L.fenderD + 0.020 * S, 0.010 * S, 1, 2.8));
  const fenderBoltGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.022 * S, 6);
  for (const sx of [-1, 1]) {
    const bumper = makeMesh(`fender_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matIron);
    bumper.position.set(sx * (L.plinthW * 0.5 - 0.02 * S), L.fenderH * 0.5, L.plinthD * 0.5 + L.fenderD * 0.5 - 0.014 * S);
    animGroup.add(bumper);

    const fBolt = makeMesh(`fender_bolt_${sx > 0 ? 'l' : 'r'}`, fenderBoltGeo, matBrass);
    fBolt.rotation.x = Math.PI * 0.5;
    fBolt.position.set(sx * (L.plinthW * 0.28), L.fenderH * 0.52, L.plinthD * 0.5 + L.fenderD - 0.012 * S);
    animGroup.add(fBolt);
  }
  bumperGeo.dispose();
  fenderBoltGeo.dispose();

  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    octPts.push([Math.cos(a) * L.rFlange, Math.sin(a) * L.rFlange]);
  }
  const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.flangeH, 0.010 * S, {
    axis: 'y', cornerRadius: 0.028 * S, bevelSegments: 2
  }));
  const flangeMesh = markNamedPart(makeMesh('bollard_flange', flangeGeo, matIron));
  flangeMesh.position.set(0, L.plinthH + L.flangeH * 0.5 - 0.008 * S, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const washerGeo = new THREE.CylinderGeometry(L.rBolt * 1.48, L.rBolt * 1.56, 0.014 * S, 10);
  const boltHeadGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.05, 0.028 * S, 6);
  const boltOrbit = L.rFlange * 0.78;
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const bx = Math.cos(ang) * boltOrbit;
    const bz = Math.sin(ang) * boltOrbit;
    const washer = makeMesh(`anchor_washer_${i + 1}`, washerGeo, matIron);
    washer.position.set(bx, L.flangeTopY + 0.004 * S, bz);
    animGroup.add(washer);

    const bolt = makeMesh(`anchor_bolt_${i + 1}`, boltHeadGeo, matBrass);
    bolt.position.set(bx, L.flangeTopY + 0.020 * S, bz);
    bolt.rotation.y = ang;
    animGroup.add(bolt);
  }
  washerGeo.dispose();
  boltHeadGeo.dispose();

  const evalBarrelR = (yLocal) => {
    const t = clamp(yLocal / L.colH, 0, 1, 0);
    if (t < 0.16) {
      const k = t / 0.16;
      return L.rBase - (L.rBase - L.rNeck * 1.06) * (k * (2 - k));
    }
    if (t < 0.74) {
      const k = (t - 0.16) / 0.58;
      const waist = Math.sin(k * Math.PI) * 0.012 * S;
      return L.rNeck * (1.06 - 0.04 * k) - waist;
    }
    if (t < 0.88) {
      const k = (t - 0.74) / 0.14;
      const flareScale = bollardStyle === 'classic_cap' ? 1.24 : 1.04;
      return L.rNeck * 1.02 + (L.rHead * flareScale - L.rNeck * 1.02) * (k * k * (3 - 2 * k));
    }
    const k = (t - 0.88) / 0.12;
    const topScale = bollardStyle === 'classic_cap' ? 1.24 : 1.04;
    return L.rHead * topScale * (1 - 0.18 * k * k);
  };

  const lathePairs = [[0, 0]];
  const profileSteps = 18;
  for (let i = 0; i <= profileSteps; i++) {
    const yCur = (i / profileSteps) * L.colH;
    lathePairs.push([evalBarrelR(yCur), yCur]);
  }
  lathePairs.push([0, L.colH]);

  const columnGeo = makeLatheProfile(lathePairs, lodSeg(24, 14), null, 38);
  const columnMesh = markNamedPart(makeMesh('bollard_column', columnGeo, matBody));
  columnMesh.position.set(0, L.colBaseY, 0);
  animGroup.add(columnMesh);
  columnGeo.dispose();

  const collarRingGeo = new THREE.TorusGeometry(L.rNeck * 1.06, 0.018 * S, 8, lodSeg(20, 12));
  const collarRing = markNamedPart(makeMesh('bollard_neck_collar', collarRingGeo, matIron));
  collarRing.rotation.x = Math.PI * 0.5;
  collarRing.position.set(0, L.colBaseY + L.colH * 0.74, 0);
  animGroup.add(collarRing);
  collarRingGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [L.gussetW, 0], [L.gussetW * 0.32, L.gussetH * 0.55], [0, L.gussetH]],
    0.030 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const gusset = makeMesh(`flange_gusset_${i + 1}`, gussetGeo, matBody);
    gusset.position.set(Math.cos(ang) * (L.rBase - 0.025 * S), L.flangeTopY - 0.010 * S, -Math.sin(ang) * (L.rBase - 0.025 * S));
    gusset.rotation.y = ang;
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  if (bollardStyle === 't_head') {
    const barW = 0.62 * S;
    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(barW, 0.135 * S, 0.21 * S, 0.036 * S, 2, 2.35));
    const tBar = markNamedPart(makeMesh('bollard_t_head_bar', barGeo, matBody));
    tBar.position.set(0, L.bollardTopY - 0.078 * S, 0);
    animGroup.add(tBar);
    barGeo.dispose();

    const endCapGeo = makeLatheProfile(
      [[0, 0], [0.098 * S, 0], [0.104 * S, 0.028 * S], [0.088 * S, 0.056 * S], [0, 0.064 * S]],
      lodSeg(18, 12)
    );
    for (const sx of [-1, 1]) {
      const cap = makeMesh(`bollard_t_cap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matIron);
      cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      cap.position.set(sx * (barW * 0.5 - 0.016 * S), L.bollardTopY - 0.078 * S, 0);
      animGroup.add(cap);
    }
    endCapGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(barW * 0.68, 0.034 * S, 0.048 * S, 0.008 * S, 1, 2.8));
    const topRib = makeMesh('bollard_t_rib', ribGeo, matBrass);
    topRib.position.set(0, L.bollardTopY - 0.008 * S, 0);
    animGroup.add(topRib);
    ribGeo.dispose();
  } else if (bollardStyle === 'staghorn') {
    const bossGeo = makeLatheProfile(
      [[0, 0], [L.rHead * 0.96, 0], [L.rHead * 0.90, 0.048 * S], [L.rHead * 0.72, 0.074 * S], [0, 0.078 * S]],
      lodSeg(20, 12)
    );
    const boss = markNamedPart(makeMesh('staghorn_crown_boss', bossGeo, matIron));
    boss.position.set(0, L.bollardTopY - 0.068 * S, 0);
    animGroup.add(boss);
    bossGeo.dispose();

    for (const sx of [-1, 1]) {
      const hornPts = [
        [sx * 0.06 * S, L.bollardTopY - 0.115 * S, 0],
        [sx * 0.21 * S, L.bollardTopY - 0.095 * S, 0],
        [sx * 0.32 * S, L.bollardTopY - 0.035 * S, 0],
        [sx * 0.36 * S, L.bollardTopY + 0.045 * S, 0]
      ];
      const hornGeo = makeTaperedTube(hornPts, [0.078 * S, 0.064 * S, 0.056 * S, 0.044 * S], 14, lodSeg(14, 10));
      const horn = markNamedPart(makeMesh(`bollard_staghorn_${sx > 0 ? 'l' : 'r'}`, hornGeo, matBody));
      animGroup.add(horn);
      hornGeo.dispose();

      const tipGeo = new THREE.SphereGeometry(0.050 * S, 10, 8);
      const tip = makeMesh(`staghorn_tip_${sx > 0 ? 'l' : 'r'}`, tipGeo, matBrass);
      tip.position.set(sx * 0.36 * S, L.bollardTopY + 0.045 * S, 0);
      animGroup.add(tip);
      tipGeo.dispose();
    }
  } else {
    const pinGeo = new THREE.CylinderGeometry(0.042 * S, 0.042 * S, 0.52 * S, lodSeg(14, 10));
    const crossPin = markNamedPart(makeMesh('bollard_cross_pin', pinGeo, matIron));
    crossPin.rotation.z = Math.PI * 0.5;
    crossPin.position.set(0, L.bollardTopY - 0.135 * S, 0);
    animGroup.add(crossPin);
    pinGeo.dispose();

    const knobGeo = new THREE.SphereGeometry(0.052 * S, 10, 8);
    for (const sx of [-1, 1]) {
      const knob = makeMesh(`bollard_pin_knob_${sx > 0 ? 'l' : 'r'}`, knobGeo, matBrass);
      knob.position.set(sx * 0.26 * S, L.bollardTopY - 0.135 * S, 0);
      animGroup.add(knob);
    }
    knobGeo.dispose();
  }

  const bezelGeo = makeLatheProfile(
    [[0, 0], [L.rBeacon * 1.24, 0], [L.rBeacon * 1.24, 0.026 * S], [L.rBeacon * 1.08, 0.036 * S], [0, 0.036 * S]],
    lodSeg(18, 12)
  );
  const beaconBezel = markNamedPart(makeMesh('beacon_bezel', bezelGeo, matBrass));
  beaconBezel.position.set(0, L.beaconBaseY, 0);
  animGroup.add(beaconBezel);
  bezelGeo.dispose();

  const coreGeo = new THREE.CylinderGeometry(L.rBeacon * 0.56, L.rBeacon * 0.64, L.beaconH * 0.68, lodSeg(14, 10));
  const beaconCore = markNamedPart(makeMesh('beacon_core', coreGeo, matBeacon, false));
  beaconCore.position.set(0, L.beaconBaseY + 0.030 * S + L.beaconH * 0.34, 0);
  animGroup.add(beaconCore);
  coreGeo.dispose();

  const lensGeo = makeLatheProfile(
    [[0, 0], [L.rBeacon * 0.96, 0], [L.rBeacon * 0.96, L.beaconH * 0.66], [L.rBeacon * 0.72, L.beaconH * 0.94], [0, L.beaconH]],
    lodSeg(18, 12)
  );
  const beaconLens = markNamedPart(makeMesh('beacon_lens', lensGeo, matGlass, false));
  beaconLens.position.set(0, L.beaconBaseY + 0.028 * S, 0);
  animGroup.add(beaconLens);
  lensGeo.dispose();

  const guardRingGeo = new THREE.TorusGeometry(L.rBeacon * 1.06, 0.008 * S, 6, 16, Math.PI);
  for (const [gi, rotY] of [[1, 0], [2, Math.PI * 0.5]]) {
    const guard = makeMesh(`beacon_guard_${gi}`, guardRingGeo, matBrass);
    guard.position.set(0, L.beaconBaseY + 0.028 * S, 0);
    guard.rotation.y = rotY;
    animGroup.add(guard);
  }
  guardRingGeo.dispose();

  const curbBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.044 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const curbBezel = makeMesh('curb_marker_bezel', curbBezelGeo, matIron);
  curbBezel.position.set(0, L.fenderH * 0.52, L.plinthD * 0.5 + L.fenderD - 0.010 * S);
  animGroup.add(curbBezel);
  curbBezelGeo.dispose();

  const curbLightGeo = makeRoundedBox(0.14 * S, 0.022 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const curbLight = makeMesh('curb_marker_light', curbLightGeo, matBeacon, false);
  curbLight.position.set(0, L.fenderH * 0.52, L.plinthD * 0.5 + L.fenderD + 0.002 * S);
  animGroup.add(curbLight);
  curbLightGeo.dispose();

  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.115 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const plaqueFrame = markNamedPart(makeMesh('berth_plaque_frame', plaqueFrameGeo, matBrass));
  plaqueFrame.position.set(L.plinthW * 0.24, L.plinthH * 0.54, L.plinthD * 0.5 - 0.006 * S);
  plaqueFrame.rotation.x = -0.18;
  animGroup.add(plaqueFrame);
  plaqueFrameGeo.dispose();

  const matBerthDecal = makeCanvasDecal('mat_berth_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232A34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.save();
    ctx2d.translate(10, 12);
    ctx2d.scale(0.38, 0.78);
    drawCivilizationMotif(ctx2d, w * 0.65, h, 'maritime_anchor', {
      primaryColor: '#E4B85A', accentColor: '#FFF2CC', transparentBg: true
    });
    ctx2d.restore();
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BERTH 04', w * 0.62, h * 0.38, w * 0.58);
    ctx2d.fillStyle = '#C8D4E0';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('SWL 50T', w * 0.62, h * 0.70, w * 0.54);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25 });

  mountSurfaceDecal('berth_plaque_decal', plaqueFrame, matBerthDecal, [0.21 * S, 0.092 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearClevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, 0.048 * S, 0.010 * S, 1, 2.8));
  const rearClevis = markNamedPart(makeMesh('rear_tie_clevis', rearClevisGeo, matIron));
  rearClevis.position.set(0, L.colBaseY + L.colH * 0.22, -(L.rBase - 0.012 * S));
  animGroup.add(rearClevis);
  rearClevisGeo.dispose();

  const shackleGeo = new THREE.TorusGeometry(0.056 * S, 0.013 * S, 8, 16);
  const rearShackle = markNamedPart(makeMesh('rear_shackle_ring', shackleGeo, matBrass));
  rearShackle.position.set(0, L.colBaseY + L.colH * 0.16, -(L.rBase + 0.022 * S));
  rearShackle.rotation.x = 0.28;
  animGroup.add(rearShackle);
  shackleGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.086 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  const rearPlate = markNamedPart(makeMesh('rear_serial_plate', rearPlateGeo, matIron));
  rearPlate.position.set(0, L.plinthH * 0.52, -(L.plinthD * 0.5 + 0.002 * S));
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_rear_serial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6EDF5';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('QUAY-N04', w * 0.5, h * 0.52, w - 24);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.18 });

  mountSurfaceDecal('rear_serial_decal', rearPlate, matRearDecal, [0.19 * S, 0.068 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasRopeCoil) {
    const wrapGeo = wrapRibbonOnSurface(
      (y) => evalBarrelR(y - L.colBaseY),
      L.wrapBotY,
      L.wrapTopY,
      { turns: 3.15, samples: 72, width: L.rRope * 2.0, thickness: L.rRope * 2.0, embed: 0.004 * S, startDeg: 25, profile: 'round' }
    );
    const ropeWraps = markNamedPart(makeMesh('mooring_rope_wraps', wrapGeo, matRope));
    animGroup.add(ropeWraps);
    wrapGeo.dispose();

    const coilCenterX = -L.plinthW * 0.31;
    const coilCenterZ = L.plinthD * 0.28;
    const leadPts = [
      [Math.cos(0.44) * (L.rNeck + L.rRope * 0.8), L.wrapBotY + 0.015 * S, Math.sin(0.44) * (L.rNeck + L.rRope * 0.8)],
      [-0.08 * S, L.flangeTopY + 0.065 * S, L.rFlange * 0.88],
      [coilCenterX * 0.55, L.plinthH + L.rRope * 1.15, coilCenterZ * 0.86],
      [coilCenterX + 0.075 * S, L.plinthH + L.rRope * 0.95, coilCenterZ + 0.055 * S]
    ];
    const leadGeo = makeTaperedTube(leadPts, L.rRope * 0.96, 16, lodSeg(10, 8));
    const hawserLead = markNamedPart(makeMesh('mooring_hawser_lead', leadGeo, matRope));
    animGroup.add(hawserLead);
    leadGeo.dispose();

    for (const [ci, rLoop, yOff] of [[1, 0.128 * S, L.rRope * 0.85], [2, 0.088 * S, L.rRope * 0.90], [3, 0.106 * S, L.rRope * 2.25]]) {
      const coilGeo = new THREE.TorusGeometry(rLoop, L.rRope * 0.92, 8, lodSeg(20, 12));
      const coilRing = makeMesh(`deck_rope_coil_${ci}`, coilGeo, matRope);
      coilRing.rotation.x = Math.PI * 0.5;
      coilRing.position.set(coilCenterX, L.plinthH + yOff - 0.004 * S, coilCenterZ);
      animGroup.add(coilRing);
      coilGeo.dispose();
    }

    const whipGeo = new THREE.CylinderGeometry(L.rRope * 1.16, L.rRope * 1.16, 0.044 * S, 10);
    const whipBand = makeMesh('rope_whipping_band', whipGeo, matBrass);
    whipBand.rotation.z = Math.PI * 0.5;
    whipBand.position.set(coilCenterX + 0.068 * S, L.plinthH + L.rRope * 0.95, coilCenterZ + 0.052 * S);
    animGroup.add(whipBand);
    whipGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.beaconTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('rope_anchor', animGroup, [0, L.neckMidY, L.rNeck + 0.025 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('plinth_prop', animGroup, [L.plinthW * 0.30, L.plinthH, L.plinthD * 0.25], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, fenderMesh], {
    name: 'col_bollard_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([flangeMesh, columnMesh], {
    name: 'col_bollard_post',
    type: 'capsule',
    axis: 'y',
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