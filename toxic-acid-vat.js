// Asset: toxic_acid_vat | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Blueprint: Double-walled hollow industrial acid vat on concrete spill plinth with hinged containment dome lid, bubbling toxic core, hazard signage, and toggleable pipe/sight-glass/gauge manifold.

export const meta = {
  id: 'toxic_acid_vat',
  name: 'Toxic Acid Vat',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'hazard_zone', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['industrial', 'hazard', 'toxic', 'acid', 'vat', 'chemical', 'prop', 'lab'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the hollow vat cavity for submerged debris, loot, or toxic bubble VFX',
    top_stack: 'Top center of the containment hatch lid for stacking gauges or small props',
    pipe_inlet: 'Side intake port flange for connecting industrial chemical pipelines'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'biohazard_olive',
      options: ['biohazard_olive', 'hazard_yellow', 'foundry_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    vatRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.62,
      step: 0.02
    },
    hasSideManifold: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.40,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Biohazard Containment Vat',
      values: { colorway: 'biohazard_olive', accentColor: '', vatRadius: 0.48, hasSideManifold: true, openAmount: 0.40, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Sealed Compact Drum Vat',
      values: { colorway: 'foundry_slate', accentColor: '', vatRadius: 0.38, hasSideManifold: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Reactor Acid Vat',
      values: { colorway: 'hazard_yellow', accentColor: '', vatRadius: 0.60, hasSideManifold: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Mutagenic Night Vat',
      values: { colorway: 'foundry_slate', accentColor: '#39FF14', vatRadius: 0.50, hasSideManifold: true, openAmount: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Open Slurry Basin',
      values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', vatRadius: 0.58, hasSideManifold: false, openAmount: 0.85, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'biohazard_waste_drum',
    'industrial_hazard_crate',
    'chemical_spill_puddle',
    'containment_warning_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['biohazard_olive', 'hazard_yellow', 'foundry_slate'], 'biohazard_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const vatRadius = clamp(options.vatRadius, 0.38, 0.62, 0.48);
  const hasSideManifold = options.hasSideManifold !== undefined ? Boolean(options.hasSideManifold) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.40);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, vatRadius, hasSideManifold, openAmount, nightMode, scale: scaleVal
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
    biohazard_olive: { body: '#4C5C49', trim: '#D4A23A', iron: '#353C45', plinth: '#5C636D', acid: '#76FF03', foam: '#C6FF00', valve: '#C93B4B' },
    hazard_yellow:   { body: '#D49E2A', trim: '#3B424C', iron: '#2C313A', plinth: '#636A74', acid: '#AEEA00', foam: '#EEFF41', valve: '#D93829' },
    foundry_slate:   { body: '#4D5A68', trim: '#B8C4D0', iron: '#2B3038', plinth: '#4E545E', acid: '#00E5FF', foam: '#84FFFF', valve: '#FF6B35' }
  };
  const pal = PALETTES[colorway] || PALETTES.biohazard_olive;
  const acidHex = resolveHex(accentColor, pal.acid);
  const foamHex = resolveHex(accentColor, pal.foam);

  const S = scaleVal;
  const rVat = vatRadius * S;
  const rBelly = rVat * 1.04;
  const wallThick = 0.052 * S;
  const rInner = rVat - wallThick;
  const plinthH = 0.085 * S;
  const rPlinth = rVat + 0.14 * S;
  const legLift = 0.14 * S;
  const yVatBot = plinthH + legLift;
  const vatBodyH = 0.76 * S;
  const yVatTop = yVatBot + vatBodyH;
  const yInnerFloor = yVatBot + 0.14 * S;
  const yAcid = yVatTop - 0.11 * S;
  const lidHingeY = yVatTop;
  const lidHingeZ = -(rVat + 0.024 * S);
  const lidCenterZ = rVat + 0.024 * S;
  const lidDomeH = 0.155 * S;
  const smooth = roleProfile.smoothness || 2.45;
  const L = strictLayout({
    S, rVat, rBelly, wallThick, rInner, plinthH, rPlinth, legLift,
    yVatBot, vatBodyH, yVatTop, yInnerFloor, yAcid,
    lidHingeY, lidHingeZ, lidCenterZ, lidDomeH, smooth
  });

  const matBody = makeMat('mat_vat_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.24, hdrMetalness: 0.55,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_vat_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_vat_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matPlinth = makeMat('mat_vat_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.02,
    microKind: 'stone', weathering: 'subtle'
  });
  const matValve = makeMat('mat_vat_valve', 'cloth_accent', {
    color: pal.valve, roughness: 0.38, metalness: 0.20, hdrMetalness: 0.48
  });
  const matGlass = makeMat('mat_vat_glass', 'glass_clear', {
    color: '#BCEFE4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matAcid = makeMat('mat_vat_acid', 'emissive_core', {
    color: acidHex, roughness: 0.14, metalness: 0.06,
    emissive: acidHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
    dayEmissive: acidHex, dayEmissiveIntensity: 0.42,
    nightEmissive: acidHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFoam = makeMat('mat_vat_foam', 'emissive_core', {
    color: foamHex, roughness: 0.12, metalness: 0.04,
    emissive: foamHex, emissiveIntensity: nightMode ? 1.65 : 0.55,
    dayEmissive: foamHex, dayEmissiveIntensity: 0.55,
    nightEmissive: foamHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matBeacon = makeMat('mat_vat_beacon', 'emissive_core', {
    color: '#FF9E2C', roughness: 0.14, metalness: 0.10,
    emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.80 : 0.32,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.32,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.80
  });

  registerMaterialEffect(matAcid, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.15] });
  registerMaterialEffect(matFoam, { pulseHz: 0.95, pulseAmpRange: [0.80, 1.22] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.biohazard_olive;
    const aHex = rHex(applied.accentColor, p.acid);
    const fHex = rHex(applied.accentColor, p.foam);
    if (matByName.mat_vat_body) matByName.mat_vat_body.color.set(p.body);
    if (matByName.mat_vat_trim) matByName.mat_vat_trim.color.set(p.trim);
    if (matByName.mat_vat_iron) matByName.mat_vat_iron.color.set(p.iron);
    if (matByName.mat_vat_plinth) matByName.mat_vat_plinth.color.set(p.plinth);
    if (matByName.mat_vat_valve) matByName.mat_vat_valve.color.set(p.valve);
    if (matByName.mat_vat_acid) {
      matByName.mat_vat_acid.color.set(aHex);
      setDayEmissive(matByName.mat_vat_acid, aHex, 0.42);
      setNightEmissive(matByName.mat_vat_acid, aHex, 1.45);
    }
    if (matByName.mat_vat_foam) {
      matByName.mat_vat_foam.color.set(fHex);
      setDayEmissive(matByName.mat_vat_foam, fHex, 0.55);
      setNightEmissive(matByName.mat_vat_foam, fHex, 1.65);
    }
    if (matByName.mat_vat_beacon) {
      setDayEmissive(matByName.mat_vat_beacon, '#FF9E2C', 0.32);
      setNightEmissive(matByName.mat_vat_beacon, '#FF9E2C', 1.80);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.55],
    [L.rPlinth * 0.94, L.plinthH],
    [L.rPlinth * 0.84, L.plinthH],
    [L.rPlinth * 0.80, L.plinthH * 0.78],
    [0, L.plinthH * 0.78]
  ], 16, null, 38));
  const plinthMesh = markNamedPart(makeMesh('vat_plinth', plinthGeo, matPlinth));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.legLift + 0.14 * S, 0.11 * S, 0.014 * S, 2, L.smooth));
  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.128 * S, 0.032 * S, 0.145 * S, 0.010 * S, 1, L.smooth));
  const legAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
  const legAnchors = [];
  for (const [idx, ang] of legAngles.entries()) {
    const rLeg = L.rVat * 0.84;
    const lx = Math.cos(ang) * rLeg;
    const lz = Math.sin(ang) * rLeg;
    legAnchors.push([lx, L.plinthH + L.legLift * 0.48, lz]);

    const leg = makeMesh(`vat_leg_${idx + 1}`, legGeo, matIron);
    leg.position.set(lx, L.plinthH + (L.legLift + 0.08 * S) * 0.5, lz);
    leg.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(leg);

    const pad = makeMesh(`vat_leg_pad_${idx + 1}`, padGeo, matTrim);
    pad.position.set(lx * 1.04, L.plinthH * 0.86, lz * 1.04);
    pad.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(pad);
  }
  legGeo.dispose();
  padGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const pA = legAnchors[i];
    const pB = legAnchors[(i + 1) % 4];
    makeStrutBetween(`vat_leg_brace_${i + 1}`, pA, pB, 0.018 * S, matIron, { embed: 0.025 * S, radialSeg: 8, parent: animGroup });
  }

  const sumpGeo = makeLatheProfile([
    [0, L.yVatBot - 0.055 * S],
    [L.rVat * 0.42, L.yVatBot - 0.055 * S],
    [L.rVat * 0.56, L.yVatBot + 0.02 * S],
    [0, L.yVatBot + 0.02 * S]
  ], 18);
  const sumpMesh = makeMesh('vat_bottom_sump', sumpGeo, matIron);
  animGroup.add(sumpMesh);
  sumpGeo.dispose();

  const shellGeo = makeLatheProfile([
    [0, L.yVatBot],
    [L.rVat * 0.84, L.yVatBot],
    [L.rVat * 0.98, L.yVatBot + 0.07 * S],
    [L.rBelly, L.yVatBot + L.vatBodyH * 0.46],
    [L.rVat * 1.01, L.yVatTop - 0.08 * S],
    [L.rVat + 0.036 * S, L.yVatTop - 0.05 * S],
    [L.rVat + 0.036 * S, L.yVatTop],
    [L.rInner, L.yVatTop],
    [L.rInner, L.yInnerFloor],
    [0, L.yInnerFloor]
  ], 24, null, 42);
  const vatShell = markNamedPart(makeMesh('vat_shell', shellGeo, matBody));
  animGroup.add(vatShell);
  shellGeo.dispose();

  const hoopHeights = [L.yVatBot + L.vatBodyH * 0.16, L.yVatBot + L.vatBodyH * 0.52, L.yVatTop - 0.065 * S];
  const rRivet = 0.013 * S;
  const rivetGeo = new THREE.CylinderGeometry(rRivet, rRivet * 1.1, 0.016 * S, 6);
  for (const [hIdx, hy] of hoopHeights.entries()) {
    const rRing = (hIdx === 1 ? L.rBelly : L.rVat * 1.015) + 0.016 * S;
    const hBand = (hIdx === 2 ? 0.056 : 0.044) * S;
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rRing - 0.028 * S, hy - hBand * 0.5],
      [rRing, hy - hBand * 0.42],
      [rRing, hy + hBand * 0.42],
      [rRing - 0.028 * S, hy + hBand * 0.5],
      [rRing - 0.028 * S, hy - hBand * 0.5]
    ], 24, null, 35));
    const hoop = makeMesh(`vat_hoop_${hIdx + 1}`, hoopGeo, hIdx === 2 ? matTrim : matIron);
    animGroup.add(hoop);
    hoopGeo.dispose();

    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2 + Math.PI / 8;
      const riv = makeMesh(`vat_rivet_${hIdx + 1}_${k + 1}`, rivetGeo, matTrim);
      riv.position.set(Math.cos(a) * (rRing + 0.004 * S), hy, Math.sin(a) * (rRing + 0.004 * S));
      riv.rotation.set(0, -a, Math.PI * 0.5);
      animGroup.add(riv);
    }
  }
  rivetGeo.dispose();

  const placardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.048 * S, 0.010 * S, 2, L.smooth));
  const placardMesh = markNamedPart(makeMesh('vat_front_placard', placardGeo, matIron));
  placardMesh.position.set(0, L.yVatBot + L.vatBodyH * 0.48, L.rBelly + 0.006 * S);
  animGroup.add(placardMesh);
  placardGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_vat_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B824';
    for (let sx = -h; sx < w + h; sx += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + 14, 0);
      ctx2d.lineTo(sx - 12, 34);
      ctx2d.lineTo(sx - 26, 34);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.beginPath();
      ctx2d.moveTo(sx, h - 34);
      ctx2d.lineTo(sx + 14, h - 34);
      ctx2d.lineTo(sx - 12, h);
      ctx2d.lineTo(sx - 26, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#F2B824';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 38, w - 20, h - 76);

    const cx = w * 0.5;
    const cy = h * 0.44;
    ctx2d.strokeStyle = '#76FF03';
    ctx2d.lineWidth = 7;
    for (let i = 0; i < 3; i++) {
      const a = -Math.PI * 0.5 + (i * Math.PI * 2) / 3;
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(a) * 16, cy + Math.sin(a) * 16, 17, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#1E2228';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 9, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#76FF03';
    ctx2d.lineWidth = 3;
    ctx2d.stroke();

    ctx2d.fillStyle = '#F2B824';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TOXIC ACID', cx, h * 0.72, w - 40);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.14 });

  mountSurfaceDecal('vat_hazard_sign', placardMesh, matHazardDecal, [0.27 * S, 0.20 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearPanelGeo = makeRecessedPanel(0.24 * S, 0.22 * S, 0.056 * S, 0.028 * S, 0.022 * S, 0.008 * S, { face: '-z' });
  const rearPanel = markNamedPart(makeMesh('vat_rear_service_bay', rearPanelGeo, matIron));
  rearPanel.position.set(0, L.yVatBot + L.vatBodyH * 0.34, -(L.rBelly - 0.002 * S));
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const drainGeo = makeTaperedTube([
    [0, L.yVatBot + 0.14 * S, -(L.rVat - 0.04 * S)],
    [0, L.yVatBot + 0.14 * S, -(L.rVat + 0.10 * S)],
    [0, L.yVatBot + 0.06 * S, -(L.rVat + 0.12 * S)]
  ], [0.036 * S, 0.032 * S, 0.028 * S], 10, 10);
  const drainPipe = makeMesh('vat_rear_drain_spigot', drainGeo, matTrim);
  animGroup.add(drainPipe);
  drainGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.yAcid, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.9 }
  }));

  const acidGeo = makeLatheProfile([
    [0, -0.05 * S],
    [L.rInner - 0.004 * S, -0.05 * S],
    [L.rInner - 0.004 * S, 0.012 * S],
    [L.rInner * 0.72, 0.004 * S],
    [L.rInner * 0.35, 0.016 * S],
    [0, 0.008 * S]
  ], 22);
  const acidMesh = markNamedPart(makeMesh('vat_acid_pool', acidGeo, matAcid, false));
  corePivot.add(acidMesh);
  acidGeo.dispose();

  const bubbleSpecs = [
    [0.02, 0.01, 0.064],
    [-0.14, 0.10, 0.048],
    [0.15, -0.08, 0.052],
    [-0.08, -0.15, 0.040],
    [0.10, 0.14, 0.036],
    [-0.18, -0.02, 0.030],
    [0.04, -0.17, 0.032]
  ];
  for (const [bIdx, [bx, bz, br]] of bubbleSpecs.entries()) {
    const rBub = br * S * (vatRadius / 0.48);
    const bubGeo = makeSmoothBlob(rBub, {
      wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.8, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0, seed: 11 + bIdx
    });
    const bub = makeMesh(`vat_acid_bubble_${bIdx + 1}`, bubGeo, bIdx % 2 === 0 ? matFoam : matAcid, false);
    bub.position.set(bx * S * (vatRadius / 0.48), 0.006 * S, bz * S * (vatRadius / 0.48));
    corePivot.add(bub);
    bubGeo.dispose();
  }

  const debrisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.024 * S, 0.075 * S, 0.006 * S, 1, L.smooth));
  const debrisMesh = makeMesh('vat_submerged_grate', debrisGeo, matIron);
  debrisMesh.position.set(-0.06 * S, 0.004 * S, 0.05 * S);
  debrisMesh.rotation.set(0.24 + (rand() - 0.5) * 0.06, 0.45, -0.18);
  corePivot.add(debrisMesh);
  debrisGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.072 * S, 0.068 * S, 0.012 * S, 1, L.smooth));
  for (const [kIdx, kx] of [[1, -0.11 * S], [2, 0.11 * S]]) {
    const knuckle = makeMesh(`vat_hinge_knuckle_${kIdx}`, knuckleGeo, matIron);
    knuckle.position.set(kx, L.lidHingeY - 0.022 * S, L.lidHingeZ + 0.012 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.30 * S, 10);
  const hingePin = makeMesh('vat_hinge_pin', pinGeo, matTrim);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  pinGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidDomeGeo = makeLatheProfile([
    [0, 0.016 * S],
    [L.rInner * 0.94, 0.016 * S],
    [L.rVat + 0.036 * S, 0.004 * S],
    [L.rVat + 0.044 * S, 0.038 * S],
    [L.rVat * 0.88, L.lidDomeH * 0.72],
    [L.rVat * 0.42, L.lidDomeH],
    [0, L.lidDomeH]
  ], 24, null, 38);
  const lidDome = markNamedPart(makeMesh('vat_lid_dome', lidDomeGeo, matBody));
  lidDome.position.set(0, 0, L.lidCenterZ);
  lidOffset.add(lidDome);
  lidDomeGeo.dispose();

  const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.034 * S, 0.14 * S, 0.008 * S, 1, L.smooth));
  for (const [sIdx, sx] of [[1, -0.11 * S], [2, 0.11 * S]]) {
    const strap = makeMesh(`vat_lid_hinge_strap_${sIdx}`, lidStrapGeo, matTrim);
    strap.position.set(sx, 0.022 * S, 0.055 * S);
    lidOffset.add(strap);
  }
  lidStrapGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rVat * 1.72, 0.028 * S, 0.046 * S, 0.008 * S, 1, L.smooth));
  for (const [rIdx, ry] of [[1, 0], [2, Math.PI * 0.5]]) {
    const rib = makeMesh(`vat_lid_rib_${rIdx}`, ribGeo, matIron);
    rib.position.set(0, L.lidDomeH * 0.72, L.lidCenterZ);
    rib.rotation.y = ry;
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const topHubGeo = makeLatheProfile([
    [0, L.lidDomeH - 0.01 * S],
    [0.095 * S, L.lidDomeH - 0.01 * S],
    [0.082 * S, L.lidDomeH + 0.042 * S],
    [0, L.lidDomeH + 0.042 * S]
  ], 14);
  const topHub = makeMesh('vat_lid_top_hub', topHubGeo, matTrim);
  topHub.position.set(0, 0, L.lidCenterZ);
  lidOffset.add(topHub);
  topHubGeo.dispose();

  const latchWheel = makeMesh('vat_lid_handle_wheel', new THREE.TorusGeometry(0.115 * S, 0.016 * S, 8, 18), matValve);
  latchWheel.rotation.x = Math.PI * 0.5;
  latchWheel.position.set(0, L.lidDomeH + 0.052 * S, L.lidCenterZ);
  lidOffset.add(latchWheel);

  const spokeGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.22 * S, 8);
  for (const [spIdx, spAng] of [[1, 0], [2, Math.PI * 0.5]]) {
    const sp = makeMesh(`vat_lid_handle_spoke_${spIdx}`, spokeGeo, matIron);
    sp.position.set(0, L.lidDomeH + 0.052 * S, L.lidCenterZ);
    sp.rotation.set(0, spAng, Math.PI * 0.5);
    lidOffset.add(sp);
  }
  spokeGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.072 * S, 0.044 * S, 0.010 * S, 1, L.smooth));
  const frontClamp = markNamedPart(makeMesh('vat_lid_front_clamp', clampGeo, matTrim));
  frontClamp.position.set(0, 0.022 * S, L.lidCenterZ + L.rVat + 0.032 * S);
  lidOffset.add(frontClamp);
  clampGeo.dispose();

  const beaconBaseGeo = new THREE.CylinderGeometry(0.026 * S, 0.032 * S, 0.026 * S, 10);
  const beaconBase = makeMesh('vat_beacon_base', beaconBaseGeo, matIron);
  beaconBase.position.set(0, 0.064 * S, L.lidCenterZ + L.rVat * 0.86);
  lidOffset.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconLensGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
  const beaconLens = makeMesh('vat_beacon_lens', beaconLensGeo, matBeacon, false);
  beaconLens.position.set(0, 0.084 * S, L.lidCenterZ + L.rVat * 0.86);
  lidOffset.add(beaconLens);
  beaconLensGeo.dispose();

  const portFlangeGeo = makeLatheProfile([
    [0, -0.025 * S],
    [0.078 * S, -0.025 * S],
    [0.078 * S, 0.028 * S],
    [0.056 * S, 0.042 * S],
    [0, 0.042 * S]
  ], 14);
  const rightPort = makeMesh('vat_port_flange_r', portFlangeGeo, matTrim);
  rightPort.rotation.z = Math.PI * 0.5;
  rightPort.position.set(-(L.rBelly + 0.005 * S), L.yVatBot + L.vatBodyH * 0.66, 0);
  animGroup.add(rightPort);

  const leftPort = makeMesh('vat_port_flange_l', portFlangeGeo, matTrim);
  leftPort.rotation.z = -Math.PI * 0.5;
  leftPort.position.set(L.rBelly + 0.005 * S, L.yVatBot + L.vatBodyH * 0.66, 0);
  animGroup.add(leftPort);
  portFlangeGeo.dispose();

  let pipeSocketPos = [-(L.rBelly + 0.045 * S), L.yVatBot + L.vatBodyH * 0.66, 0];

  if (hasSideManifold) {
    const rPipe = 0.042 * S;
    const pipeOutX = -(L.rBelly + 0.16 * S);
    const pipeGeo = makeTaperedTube([
      [-(L.rBelly - 0.04 * S), L.yVatBot + L.vatBodyH * 0.66, 0],
      [pipeOutX, L.yVatBot + L.vatBodyH * 0.66, 0],
      [pipeOutX, L.yVatBot + L.vatBodyH * 0.24, 0],
      [pipeOutX, L.plinthH * 0.65, 0]
    ], rPipe, 16, 12);
    const intakePipe = markNamedPart(makeMesh('vat_intake_pipe', pipeGeo, matIron));
    animGroup.add(intakePipe);
    pipeGeo.dispose();

    const pipeFootGeo = makeLatheProfile([
      [0, 0],
      [0.088 * S, 0],
      [0.088 * S, 0.042 * S],
      [0.055 * S, 0.065 * S],
      [0, 0.065 * S]
    ], 14);
    const pipeFoot = makeMesh('vat_pipe_foot_collar', pipeFootGeo, matTrim);
    pipeFoot.position.set(pipeOutX, L.plinthH * 0.52, 0);
    animGroup.add(pipeFoot);
    pipeFootGeo.dispose();

    const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [pipeOutX, L.yVatBot + L.vatBodyH * 0.44, 0.072 * S], {
      role: 'valve_wheel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] }
    }));
    const stemGeo = new THREE.CylinderGeometry(0.018 * S, 0.022 * S, 0.085 * S, 10);
    const valveStem = makeMesh('vat_valve_stem', stemGeo, matTrim);
    valveStem.rotation.x = Math.PI * 0.5;
    valveStem.position.set(0, 0, -0.036 * S);
    valvePivot.add(valveStem);
    stemGeo.dispose();

    const rWheel = 0.095 * S;
    const valveRim = makeMesh('vat_valve_wheel_rim', new THREE.TorusGeometry(rWheel, 0.015 * S, 8, 18), matValve);
    valvePivot.add(valveRim);

    const vSpokeGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, rWheel * 1.9, 8);
    for (const [vsIdx, vsAng] of [[1, 0], [2, Math.PI * 0.5]]) {
      const vSp = makeMesh(`vat_valve_spoke_${vsIdx}`, vSpokeGeo, matIron);
      vSp.rotation.z = vsAng;
      valvePivot.add(vSp);
    }
    vSpokeGeo.dispose();

    pipeSocketPos = [pipeOutX, L.yVatBot + L.vatBodyH * 0.24, 0];

    const sightX = L.rBelly + 0.105 * S;
    const sightYBot = L.yVatBot + L.vatBodyH * 0.22;
    const sightYTop = L.yVatBot + L.vatBodyH * 0.66;
    const sightH = sightYTop - sightYBot;

    makeStrutBetween('vat_sight_bracket_bot', [L.rBelly - 0.03 * S, sightYBot, 0], [sightX, sightYBot, 0], 0.022 * S, matTrim, { embed: 0.015 * S, radialSeg: 10, parent: animGroup });
    makeStrutBetween('vat_sight_bracket_top', [L.rBelly - 0.03 * S, sightYTop, 0], [sightX, sightYTop, 0], 0.022 * S, matTrim, { embed: 0.015 * S, radialSeg: 10, parent: animGroup });

    const fluidGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, sightH * 0.78, 12);
    const fluidMesh = makeMesh('vat_sight_acid_column', fluidGeo, matAcid, false);
    fluidMesh.position.set(sightX, sightYBot + sightH * 0.39, 0);
    animGroup.add(fluidMesh);
    fluidGeo.dispose();

    const glassGeo = new THREE.CylinderGeometry(0.034 * S, 0.034 * S, sightH, 14);
    const glassMesh = markNamedPart(makeMesh('vat_sight_glass_tube', glassGeo, matGlass, false));
    glassMesh.position.set(sightX, sightYBot + sightH * 0.5, 0);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const rGauge = 0.068 * S;
    const gaugeGeo = makeLatheProfile([
      [0, -0.024 * S],
      [rGauge, -0.024 * S],
      [rGauge, 0.024 * S],
      [rGauge * 0.88, 0.032 * S],
      [0, 0.032 * S]
    ], 18);
    const gaugeMesh = markNamedPart(makeMesh('vat_pressure_gauge', gaugeGeo, matTrim));
    gaugeMesh.rotation.x = Math.PI * 0.5;
    gaugeMesh.position.set(sightX, sightYTop + 0.088 * S, 0.012 * S);
    animGroup.add(gaugeMesh);
    gaugeGeo.dispose();

    makeStrutBetween('vat_gauge_stem', [sightX, sightYTop, 0], [sightX, sightYTop + 0.062 * S, 0.012 * S], 0.016 * S, matIron, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });

    const matGaugeDecal = makeCanvasDecal('mat_vat_gauge_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rad = w * 0.45;
      ctx2d.fillStyle = '#F7F3E3';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx2d.fill();

      ctx2d.strokeStyle = '#D93829';
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.78, -Math.PI * 0.25, Math.PI * 0.22);
      ctx2d.stroke();

      ctx2d.strokeStyle = '#22262C';
      ctx2d.lineWidth = 4;
      for (let t = 0; t <= 8; t++) {
        const a = Math.PI * 0.78 + (t / 8) * Math.PI * 1.44;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * rad * 0.66, cy + Math.sin(a) * rad * 0.66);
        ctx2d.lineTo(cx + Math.cos(a) * rad * 0.86, cy + Math.sin(a) * rad * 0.86);
        ctx2d.stroke();
      }
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 7;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + rad * 0.58, cy - rad * 0.26);
      ctx2d.stroke();

      ctx2d.fillStyle = '#22262C';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
      ctx2d.fill();

      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('PSI', cx, cy + rad * 0.52, w * 0.48);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.05 });

    mountSurfaceDecal('vat_gauge_dial', gaugeMesh, matGaugeDecal, [rGauge * 1.62, rGauge * 1.62], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  addSocket('interior_socket', animGroup, [0, L.yAcid + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + 0.068 * S, L.lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('pipe_inlet', animGroup, pipeSocketPos, [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_vat_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_vat_lid',
    type: 'box',
    parentNode: lidOffset,
    layer: 'mechanism'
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