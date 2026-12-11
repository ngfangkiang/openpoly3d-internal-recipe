// Asset: bee_smoker_tool | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'bee_smoker_tool',
  name: 'Beekeeper Bee Smoker',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_tool', 'customizable_colorway'],
  sceneTags: ['beekeeping', 'apiary', 'smoker', 'honey', 'crafting', 'tool', 'cozy', 'farm'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside fire chamber cavity for fuel bundles or glowing ember effects',
    top_stack: 'Upper lid crown anchor for status markers or small props',
    custom_smoke_nozzle: 'Spout tip emitter anchor for live curling smoke VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brass_artisan',
      options: ['brass_artisan', 'copper_heritage', 'steel_apiary']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    smokerHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.58,
      max: 0.90,
      step: 0.04
    },
    hasHeatGuard: {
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
      label: 'Artisan Brass Smoker',
      values: { colorway: 'brass_artisan', accentColor: '', smokerHeight: 0.72, hasHeatGuard: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Smoker',
      values: { colorway: 'steel_apiary', accentColor: '', smokerHeight: 0.58, hasHeatGuard: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Master Apiary Smoker',
      values: { colorway: 'copper_heritage', accentColor: '', smokerHeight: 0.90, hasHeatGuard: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glowing Dusk Smoker',
      values: { colorway: 'brass_artisan', accentColor: '#FF9E2C', smokerHeight: 0.76, hasHeatGuard: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Heritage Copper',
      values: { colorway: 'copper_heritage', accentColor: '#FF6B35', smokerHeight: 0.82, hasHeatGuard: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_langstroth_beehive',
    'honeycomb_frame_rack',
    'beekeeper_hive_tool',
    'artisan_honey_jar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brass_artisan', 'copper_heritage', 'steel_apiary'], 'brass_artisan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const smokerHeight = clamp(options.smokerHeight, 0.58, 0.90, 0.72);
  const hasHeatGuard = options.hasHeatGuard !== undefined ? Boolean(options.hasHeatGuard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, smokerHeight, hasHeatGuard, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    brass_artisan:   { body: '#C8A86B', trim: '#D4A24C', iron: '#3A414A', wood: '#9C6B3F', leather: '#5A3A22', ember: '#FF9E2C' },
    copper_heritage: { body: '#C4734E', trim: '#E0A95B', iron: '#3B3532', wood: '#6E4726', leather: '#4B2B1B', ember: '#FF6B35' },
    steel_apiary:    { body: '#B8C4D0', trim: '#D4A24C', iron: '#3A414A', wood: '#A8794B', leather: '#634128', ember: '#FFB347' }
  };
  const pal = PALETTES[colorway] || PALETTES.brass_artisan;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const totalH = smokerHeight * S;
  const footH = 0.032 * S;
  const chamberH = totalH * 0.54;
  const lidH = totalH - footH - chamberH;
  const rChamber = 0.145 * S;
  const rGuard = rChamber + 0.034 * S;
  const rNozzle = 0.044 * S;
  const chamberZ = 0.075 * S;
  const lidHingeY = footH + chamberH;
  const lidHingeZ = chamberZ - rChamber;

  const boardThick = 0.018 * S;
  const bellowsInnerZ = chamberZ - rGuard - 0.022 * S;
  const bellowsBotY = footH + 0.020 * S;
  const bellowsH = chamberH * 0.86;
  const bellowsW = rChamber * 1.56;
  const bellowsAngle = 0.32;
  const bellowsPivotZ = bellowsInnerZ - boardThick * 0.5 - 0.008 * S;

  const L = strictLayout({
    S, totalH, footH, chamberH, lidH, rChamber, rGuard, rNozzle,
    chamberZ, lidHingeY, lidHingeZ, boardThick, bellowsInnerZ,
    bellowsBotY, bellowsH, bellowsW, bellowsAngle, bellowsPivotZ,
    hasHeatGuard
  });

  const matBody = makeMat('mat_smoker_body', 'primary_surface', {
    color: pal.body, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_smoker_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_smoker_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matWood = makeMat('mat_bellows_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matLeather = makeMat('mat_bellows_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.68, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matAsh = makeMat('mat_smoker_ash', 'stone_mineral', {
    color: '#3A3836', roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matEmber = makeMat('mat_smoker_ember', 'emissive_core', {
    color: emberHex, roughness: 0.42, metalness: 0.04,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.30,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brass_artisan;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_smoker_body) matByName.mat_smoker_body.color.set(p.body);
    if (matByName.mat_smoker_trim) matByName.mat_smoker_trim.color.set(p.trim);
    if (matByName.mat_smoker_iron) matByName.mat_smoker_iron.color.set(p.iron);
    if (matByName.mat_bellows_wood) matByName.mat_bellows_wood.color.set(p.wood);
    if (matByName.mat_bellows_leather) matByName.mat_bellows_leather.color.set(p.leather);
    if (matByName.mat_smoker_ember) {
      matByName.mat_smoker_ember.color.set(eHex);
      setDayEmissive(matByName.mat_smoker_ember, eHex, 0.30);
      setNightEmissive(matByName.mat_smoker_ember, eHex, 1.55);
    }
  });

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rChamber * 1.12, 0],
    [L.rChamber * 1.12, L.footH * 0.45],
    [L.rChamber * 1.05, L.footH],
    [L.rChamber * 1.02, L.footH + 0.012 * S],
    [0, L.footH + 0.012 * S]
  ], 24);
  const footMesh = markNamedPart(makeMesh('smoker_base_foot', footGeo, matIron));
  footMesh.position.set(0, 0, L.chamberZ);
  animGroup.add(footMesh);
  footGeo.dispose();

  const wallT = 0.015 * S;
  const chamberGeo = makeLatheProfile([
    [0, L.footH],
    [L.rChamber, L.footH],
    [L.rChamber, L.footH + L.chamberH - 0.014 * S],
    [L.rChamber + 0.009 * S, L.footH + L.chamberH - 0.004 * S],
    [L.rChamber + 0.004 * S, L.footH + L.chamberH],
    [L.rChamber - wallT, L.footH + L.chamberH],
    [L.rChamber - wallT, L.footH + 0.028 * S],
    [0, L.footH + 0.028 * S]
  ], 28);
  const chamberMesh = markNamedPart(makeMesh('smoker_chamber_body', chamberGeo, matBody));
  chamberMesh.position.set(0, 0, L.chamberZ);
  animGroup.add(chamberMesh);
  chamberGeo.dispose();

  const bandGeo = makeLatheProfile([
    [L.rChamber - 0.002 * S, -0.014 * S],
    [L.rChamber + 0.009 * S, -0.014 * S],
    [L.rChamber + 0.011 * S, 0],
    [L.rChamber + 0.009 * S, 0.014 * S],
    [L.rChamber - 0.002 * S, 0.014 * S]
  ], 24);
  const bandBot = makeMesh('smoker_band_bot', bandGeo, matTrim);
  bandBot.position.set(0, L.footH + L.chamberH * 0.18, L.chamberZ);
  animGroup.add(bandBot);
  const bandTop = makeMesh('smoker_band_top', bandGeo, matTrim);
  bandTop.position.set(0, L.footH + L.chamberH * 0.84, L.chamberZ);
  animGroup.add(bandTop);
  bandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rx = Math.sin(ang) * (L.rChamber + 0.009 * S);
    const rz = L.chamberZ + Math.cos(ang) * (L.rChamber + 0.009 * S);
    const rTop = makeMesh(`smoker_rivet_top_${i + 1}`, rivetGeo, matTrim);
    rTop.position.set(rx, L.footH + L.chamberH * 0.84, rz);
    animGroup.add(rTop);
    const rBot = makeMesh(`smoker_rivet_bot_${i + 1}`, rivetGeo, matTrim);
    rBot.position.set(rx, L.footH + L.chamberH * 0.18, rz);
    animGroup.add(rBot);
  }

  const ashGeo = makeSmoothBlob(L.rChamber * 0.72, {
    wSeg: 12, hSeg: 8, amp: 0.08, freq: 2.8, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.0, seed: 11
  });
  const ashMesh = markNamedPart(makeMesh('smoker_ash_bed', ashGeo, matAsh));
  ashMesh.position.set(0, L.footH + L.chamberH * 0.34, L.chamberZ);
  animGroup.add(ashMesh);
  ashGeo.dispose();

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  for (const [ei, ex, ey, ez] of [[1, -0.036, 0.024, 0.022], [2, 0.038, 0.028, -0.018], [3, 0.005, 0.038, 0.032], [4, -0.012, 0.032, -0.034]]) {
    const emb = makeMesh(`smoker_ember_${ei}`, emberGeo, matEmber, false);
    emb.position.set(ex * S, L.footH + L.chamberH * 0.38 + ey * S, L.chamberZ + ez * S);
    emb.rotation.set(0.4 * ei, 0.9 * ei, 0.3 * ei);
    animGroup.add(emb);
  }
  emberGeo.dispose();

  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.068 * S, 0.018 * S, 0.006 * S, 2, 2.4));
  const badgePlate = markNamedPart(makeMesh('smoker_badge_plate', badgePlateGeo, matTrim));
  badgePlate.position.set(0, L.footH + L.chamberH * 0.52, L.chamberZ + L.rChamber + 0.004 * S);
  animGroup.add(badgePlate);
  badgePlateGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_apiary_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.beginPath();
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2 - Math.PI / 6;
      const px = w * 0.22 + Math.cos(a) * 20;
      const py = h * 0.5 + Math.sin(a) * 20;
      if (k === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('APIARY #7', w * 0.62, h * 0.52, w * 0.56);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.25 });
  mountSurfaceDecal('smoker_badge_decal', badgePlate, matBadgeDecal, [0.098 * S, 0.052 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (L.hasHeatGuard) {
    const guardBotY = L.footH + L.chamberH * 0.14;
    const guardTopY = L.footH + L.chamberH * 0.88;
    const ringGeo = new THREE.TorusGeometry(L.rGuard, 0.0085 * S, 8, 28);
    const guardRingBot = markNamedPart(makeMesh('heat_guard_ring_bot', ringGeo, matIron));
    guardRingBot.rotation.x = Math.PI * 0.5;
    guardRingBot.position.set(0, guardBotY, L.chamberZ);
    animGroup.add(guardRingBot);
    const guardRingTop = markNamedPart(makeMesh('heat_guard_ring_top', ringGeo, matIron));
    guardRingTop.rotation.x = Math.PI * 0.5;
    guardRingTop.position.set(0, guardTopY, L.chamberZ);
    animGroup.add(guardRingTop);
    ringGeo.dispose();

    const wireAngles = [-1.9, -1.25, -0.62, 0.62, 1.25, 1.9];
    for (let wi = 0; wi < wireAngles.length; wi++) {
      const a = wireAngles[wi];
      const wx = Math.sin(a) * L.rGuard;
      const wz = L.chamberZ + Math.cos(a) * L.rGuard;
      makeStrutBetween(
        `heat_guard_wire_${wi + 1}`,
        [wx, guardBotY, wz],
        [wx, guardTopY, wz],
        0.007 * S, matIron, { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
      );
    }

    for (const [si, sy] of [[1, guardBotY], [2, guardTopY]]) {
      for (const sx of [-1, 1]) {
        makeStrutBetween(
          `heat_guard_standoff_${si}_${sx > 0 ? 'l' : 'r'}`,
          [sx * (L.rChamber - 0.006 * S), sy, L.chamberZ],
          [sx * (L.rGuard + 0.002 * S), sy, L.chamberZ],
          0.0075 * S, matTrim, { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
        );
      }
    }

    const hookPts = [
      [L.rGuard, guardTopY - 0.01 * S, L.chamberZ + 0.02 * S],
      [L.rGuard + 0.036 * S, guardTopY + 0.012 * S, L.chamberZ + 0.02 * S],
      [L.rGuard + 0.052 * S, guardTopY - 0.028 * S, L.chamberZ + 0.02 * S],
      [L.rGuard + 0.044 * S, guardTopY - 0.075 * S, L.chamberZ + 0.02 * S]
    ];
    const hookGeo = makeTaperedTube(hookPts, [0.009 * S, 0.009 * S, 0.008 * S, 0.0065 * S], 14, 8, { capEnds: true });
    const hookMesh = markNamedPart(makeMesh('smoker_hive_hook', hookGeo, matTrim));
    animGroup.add(hookMesh);
    hookGeo.dispose();
  }

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.072 * S, 10);
  const hingeKnuckle = markNamedPart(makeMesh('lid_hinge_knuckle', hingeKnuckleGeo, matIron));
  hingeKnuckle.rotation.z = Math.PI * 0.5;
  hingeKnuckle.position.set(0, L.lidHingeY, L.lidHingeZ - 0.006 * S);
  animGroup.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.25, 0, 0] });

  const lidCollarGeo = makeLatheProfile([
    [0, -0.006 * S],
    [L.rChamber + 0.012 * S, -0.006 * S],
    [L.rChamber + 0.014 * S, 0.016 * S],
    [L.rChamber + 0.004 * S, 0.028 * S],
    [0, 0.028 * S]
  ], 28);
  const lidCollar = markNamedPart(makeMesh('smoker_lid_collar', lidCollarGeo, matTrim));
  lidCollar.position.set(0, 0, L.rChamber);
  lidOffset.add(lidCollar);
  lidCollarGeo.dispose();

  const domePath = [
    [0, 0.020 * S, L.rChamber],
    [0, L.lidH * 0.38, L.rChamber + 0.012 * S],
    [0, L.lidH * 0.76, L.rChamber + 0.044 * S],
    [0, L.lidH, L.rChamber + 0.072 * S]
  ];
  const domeGeo = makeLoftSurface(domePath, [
    { t: 0.0, profile: 'circle', scale: L.rChamber * 0.98 },
    { t: 0.36, profile: 'circle', scale: L.rChamber * 0.74 },
    { t: 0.76, profile: 'circle', scale: L.rNozzle * 1.22 },
    { t: 1.0, profile: 'circle', scale: L.rNozzle }
  ], { tubularSeg: 18, radialSeg: 24, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
  const lidDome = markNamedPart(makeMesh('smoker_lid_dome', domeGeo, matBody));
  lidOffset.add(lidDome);
  domeGeo.dispose();

  const nozzleRimGeo = makeLatheProfile([
    [L.rNozzle * 0.68, -0.012 * S],
    [L.rNozzle * 1.18, -0.012 * S],
    [L.rNozzle * 1.22, 0.008 * S],
    [L.rNozzle * 1.14, 0.018 * S],
    [L.rNozzle * 0.72, 0.018 * S],
    [L.rNozzle * 0.68, -0.006 * S]
  ], 20);
  const nozzleRim = markNamedPart(makeMesh('smoker_nozzle_rim', nozzleRimGeo, matTrim));
  nozzleRim.position.set(0, L.lidH - 0.004 * S, L.rChamber + 0.072 * S);
  nozzleRim.rotation.x = 0.28;
  lidOffset.add(nozzleRim);
  nozzleRimGeo.dispose();

  const nozzleBoreGeo = new THREE.CylinderGeometry(L.rNozzle * 0.70, L.rNozzle * 0.65, 0.016 * S, 16);
  const nozzleBore = makeMesh('smoker_nozzle_bore', nozzleBoreGeo, matAsh, false);
  nozzleBore.position.set(0, L.lidH + 0.002 * S, L.rChamber + 0.073 * S);
  nozzleBore.rotation.x = 0.28;
  lidOffset.add(nozzleBore);
  nozzleBoreGeo.dispose();

  const thumbTabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.024 * S, 0], [0.024 * S, 0], [0.018 * S, 0.048 * S], [-0.018 * S, 0.048 * S]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const thumbTab = markNamedPart(makeMesh('smoker_thumb_tab', thumbTabGeo, matIron));
  thumbTab.position.set(0, 0.018 * S, 0.008 * S);
  thumbTab.rotation.x = -0.35;
  lidOffset.add(thumbTab);
  thumbTabGeo.dispose();

  const paddlePts = [
    [-L.bellowsW * 0.44, 0],
    [L.bellowsW * 0.44, 0],
    [L.bellowsW * 0.50, L.bellowsH * 0.74],
    [L.bellowsW * 0.34, L.bellowsH],
    [-L.bellowsW * 0.34, L.bellowsH],
    [-L.bellowsW * 0.50, L.bellowsH * 0.74]
  ];
  const paddleGeo = makeBeveledExtrude(paddlePts, L.boardThick, 0.005 * S, {
    axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
  });

  const innerBoard = markNamedPart(makeMesh('bellows_board_inner', paddleGeo, matWood));
  innerBoard.position.set(0, L.bellowsBotY, L.bellowsInnerZ);
  animGroup.add(innerBoard);

  for (const [bi, by] of [[1, L.bellowsBotY + L.bellowsH * 0.24], [2, L.bellowsBotY + L.bellowsH * 0.78]]) {
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `bellows_mount_strut_${bi}_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.042 * S, by, L.bellowsInnerZ],
        [sx * 0.042 * S, by, L.chamberZ - L.rChamber + 0.012 * S],
        0.011 * S, matIron, { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }

  const airPipePts = [
    [0, L.bellowsBotY + 0.042 * S, L.bellowsInnerZ + 0.004 * S],
    [0, L.bellowsBotY + 0.036 * S, (L.bellowsInnerZ + L.chamberZ - L.rChamber) * 0.5],
    [0, L.footH + 0.046 * S, L.chamberZ - L.rChamber + 0.018 * S]
  ];
  const airPipeGeo = makeTaperedTube(airPipePts, [0.018 * S, 0.015 * S, 0.014 * S], 12, 10, { capEnds: true });
  const airPipe = markNamedPart(makeMesh('bellows_air_pipe', airPipeGeo, matTrim));
  animGroup.add(airPipe);
  airPipeGeo.dispose();

  const bellowsPivot = markNamedPart(mountPivotAtLocal('bellows_pivot', animGroup, [0, L.bellowsBotY, L.bellowsPivotZ], {
    role: 'bellows_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-12, 16] }
  }));
  const bellowsOffset = makeOffsetGroup(bellowsPivot, 'bellows_open_offset', { rot: [-L.bellowsAngle, 0, 0] });

  const outerBoard = markNamedPart(makeMesh('bellows_board_outer', paddleGeo, matWood));
  outerBoard.position.set(0, 0, -L.boardThick * 0.5 - 0.004 * S);
  bellowsOffset.add(outerBoard);
  paddleGeo.dispose();

  const valveGeo = new THREE.TorusGeometry(0.024 * S, 0.0065 * S, 8, 16);
  const intakeValve = markNamedPart(makeMesh('bellows_intake_valve', valveGeo, matTrim));
  intakeValve.position.set(0, L.bellowsH * 0.34, -L.boardThick - 0.005 * S);
  bellowsOffset.add(intakeValve);
  valveGeo.dispose();

  const handleTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bellowsW * 0.58, 0.022 * S, L.boardThick + 0.008 * S, 0.005 * S, 1, 2.5));
  const handleTrim = makeMesh('bellows_handle_trim', handleTrimGeo, matTrim);
  handleTrim.position.set(0, L.bellowsH - 0.012 * S, -L.boardThick * 0.5 - 0.004 * S);
  bellowsOffset.add(handleTrim);
  handleTrimGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const syFrac of [0.16, 0.52, 0.84]) {
      const tack = makeMesh(`bellows_tack_${sx > 0 ? 'l' : 'r'}_${Math.round(syFrac * 100)}`, rivetGeo, matTrim);
      tack.position.set(sx * L.bellowsW * 0.40, L.bellowsH * syFrac, -L.boardThick - 0.005 * S);
      bellowsOffset.add(tack);
    }
  }
  rivetGeo.dispose();

  const matWoodBrand = makeCanvasDecal('mat_bellows_brand_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B2210';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#3B2210';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PURE HONEY', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 96, roughness: 0.72, metalness: 0.04 });
  mountSurfaceDecal('bellows_rear_brand', outerBoard, matWoodBrand, [L.bellowsW * 0.62, 0.048 * S], {
    face: '-z',
    offsetUV: [0, L.bellowsH * 0.16],
    surfaceOffset: 0.0045 * S,
    parent: bellowsOffset
  });

  const zIn = L.bellowsInnerZ - L.boardThick * 0.35;
  const hPleat = L.bellowsH * 0.88;
  const yTopIn = L.bellowsBotY + hPleat;
  const zTopOut = L.bellowsPivotZ - hPleat * Math.sin(L.bellowsAngle);
  const yTopOut = L.bellowsBotY + hPleat * Math.cos(L.bellowsAngle);
  const zMid1 = zIn * 0.67 + zTopOut * 0.33;
  const zMid2 = zIn * 0.33 + zTopOut * 0.67;
  const yMidTop = (yTopIn + yTopOut) * 0.5;

  const gussetPts = [
    [zIn, L.bellowsBotY + 0.012 * S],
    [zIn, yTopIn],
    [zIn * 0.84 + zTopOut * 0.16, yTopIn - 0.018 * S],
    [zMid1, yMidTop + 0.006 * S],
    [(zMid1 + zMid2) * 0.5, yMidTop - 0.022 * S],
    [zMid2, yMidTop + 0.004 * S],
    [zIn * 0.16 + zTopOut * 0.84, yTopOut - 0.016 * S],
    [zTopOut + 0.006 * S, yTopOut],
    [L.bellowsPivotZ, L.bellowsBotY + 0.012 * S]
  ];
  const gussetGeo = makeBeveledExtrude(gussetPts, L.bellowsW * 0.82, 0.005 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
  });
  const gussetMesh = markNamedPart(makeMesh('bellows_leather_gusset', gussetGeo, matLeather));
  animGroup.add(gussetMesh);
  gussetGeo.dispose();

  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bellowsW * 0.72, 0.026 * S, L.boardThick * 2.4, 0.006 * S, 1, 2.5));
  const hingeStrap = markNamedPart(makeMesh('bellows_hinge_strap', hingeStrapGeo, matIron));
  hingeStrap.position.set(0, L.bellowsBotY + 0.004 * S, L.bellowsPivotZ);
  animGroup.add(hingeStrap);
  hingeStrapGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.footH + L.chamberH * 0.55, L.chamberZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.018 * S, L.rChamber + 0.072 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('custom_smoke_nozzle', lidOffset, [0, L.lidH + 0.014 * S, L.rChamber + 0.075 * S], [0.28, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_bee_smoker_body',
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