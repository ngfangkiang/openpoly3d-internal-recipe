// Asset: gas_bunsen_burner | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Stylized clinical-lab Bunsen burner with articulated air collar, gas needle valve, flame core, and toggleable tripod stand.

export const meta = {
  id: 'gas_bunsen_burner',
  name: 'Gas Bunsen Burner',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'placeable_floor', 'interactive_heat_source', 'customizable_colorway'],
  sceneTags: ['science', 'chemistry', 'lab', 'bunsen', 'burner', 'equipment', 'clinical_lab_pro'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating UI callout anchor above the burner assembly',
    top_stack: 'Heating platform surface for flasks, beakers, or crucibles',
    port_a: 'Serrated brass gas inlet barb for connecting rubber supply tubing'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_lab',
      options: ['classic_lab', 'clinical_white', 'vintage_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.72,
      step: 0.05
    },
    hasTripodStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    flameLevel: {
      type: 'number',
      group: 'state',
      default: 0.75,
      min: 0.0,
      max: 1.0,
      step: 0.15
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Lab Burner & Tripod',
      values: { colorway: 'classic_lab', accentColor: '', barrelHeight: 0.56, hasTripodStand: true, flameLevel: 0.75, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Clinical Burner',
      values: { colorway: 'clinical_white', accentColor: '', barrelHeight: 0.42, hasTripodStand: false, flameLevel: 0.45, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Brass Burner Rig',
      values: { colorway: 'vintage_brass', accentColor: '', barrelHeight: 0.72, hasTripodStand: true, flameLevel: 1.0, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Roaring Blue Flame',
      values: { colorway: 'classic_lab', accentColor: '#00E5FF', barrelHeight: 0.60, hasTripodStand: true, flameLevel: 0.90, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Solo Unlit Vintage Burner',
      values: { colorway: 'vintage_brass', accentColor: '#FF9E2C', barrelHeight: 0.62, hasTripodStand: false, flameLevel: 0.0, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'erlenmeyer_chemistry_flask',
    'lab_beaker_rack',
    'optical_compound_microscope',
    'digital_lab_scale'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_lab', 'clinical_white', 'vintage_brass'], 'classic_lab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelHeight = clamp(options.barrelHeight, 0.42, 0.72, 0.56);
  const hasTripodStand = options.hasTripodStand !== undefined ? Boolean(options.hasTripodStand) : true;
  const flameLevel = clamp(options.flameLevel, 0.0, 1.0, 0.75);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelHeight, hasTripodStand, flameLevel, nightMode, scale: scaleVal
  });

  const PALETTES = {
    classic_lab:    { base: '#2F4663', steel: '#B8C4D0', brass: '#D4A24C', iron: '#3A414A', valveCap: '#D64545', flame: '#00E5FF', halo: '#2F80ED' },
    clinical_white: { base: '#E4ECF2', steel: '#C8D3DE', brass: '#C99F52', iron: '#4B5563', valveCap: '#2F6FD6', flame: '#00E5FF', halo: '#38BDF8' },
    vintage_brass:  { base: '#363230', steel: '#C9A86A', brass: '#DFAA46', iron: '#2C2826', valveCap: '#C93B4B', flame: '#FF9E2C', halo: '#FF6B2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_lab;
  const flameHex = resolveHex(accentColor, pal.flame);
  const haloHex = resolveHex(accentColor, pal.halo);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const footH = 0.022 * S;
  const rBase = 0.24 * S;
  const baseH = 0.115 * S;
  const baseTopY = footH + baseH;
  const chamberH = 0.11 * S;
  const chamberY = baseTopY + chamberH * 0.5;
  const rChamber = 0.068 * S;
  const rBarrel = 0.044 * S;
  const barrelBaseY = baseTopY + chamberH - 0.015 * S;
  const barrelH = barrelHeight * S;
  const nozzleTopY = barrelBaseY + barrelH;
  const collarY = barrelBaseY + 0.095 * S;
  const collarH = 0.098 * S;
  const rCollar = rBarrel + 0.014 * S;
  const inletY = chamberY + 0.005 * S;
  const inletTipX = -(rBase + 0.145 * S);
  const valveY = chamberY + 0.005 * S;
  const valveX = rChamber + 0.115 * S;
  const rGauge = 0.056 * S;
  const gaugeZ = -(rChamber + 0.082 * S);
  const rTripodTop = 0.255 * S;
  const rTripodFoot = rBase + 0.155 * S;
  const tripodY = nozzleTopY + 0.23 * S;
  const flameH = (0.14 + 0.16 * flameLevel) * S;

  const L = strictLayout({
    S, footH, rBase, baseH, baseTopY, chamberH, chamberY, rChamber,
    rBarrel, barrelBaseY, barrelH, nozzleTopY, collarY, collarH, rCollar,
    inletY, inletTipX, valveY, valveX, rGauge, gaugeZ,
    rTripodTop, rTripodFoot, tripodY, flameH, hasTripodStand, flameLevel
  });

  const matBase = makeMat('mat_burner_base', 'primary_surface', {
    color: pal.base, roughness: 0.42, metalness: 0.14, hdrClearcoat: 0.45
  });
  const matRubber = makeMat('mat_burner_rubber', 'secondary_trim', {
    color: '#23272E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_burner_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_burner_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, microKind: 'knurled_grip'
  });
  const matDarkIron = makeMat('mat_burner_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.56, metalness: 0.42, hdrMetalness: 0.72
  });
  const matValveCap = makeMat('mat_burner_valve_cap', 'cloth_accent', {
    color: pal.valveCap, roughness: 0.36, metalness: 0.06
  });
  const matCeramic = makeMat('mat_burner_ceramic', 'stone_mineral', {
    color: '#EFECE6', roughness: 0.90, metalness: 0.02, microKind: 'stone'
  });
  const matFlameCore = makeMat('mat_burner_flame_core', 'emissive_core', {
    color: flameHex, roughness: 0.10, metalness: 0.04,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.85 : 0.85,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.85,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matFlameOuter = makeMat('mat_burner_flame_outer', 'glass_clear', {
    color: haloHex, roughness: 0.12, metalness: 0.04,
    transparent: true, opacity: 0.38, depthWrite: false, transparentLayer: 'outer',
    emissive: haloHex, emissiveIntensity: nightMode ? 1.40 : 0.55,
    dayEmissive: haloHex, dayEmissiveIntensity: 0.55,
    nightEmissive: haloHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_lab;
    const fHex = rHex(applied.accentColor, p.flame);
    const hHex = rHex(applied.accentColor, p.halo);
    if (matByName.mat_burner_base) matByName.mat_burner_base.color.set(p.base);
    if (matByName.mat_burner_steel) matByName.mat_burner_steel.color.set(p.steel);
    if (matByName.mat_burner_brass) matByName.mat_burner_brass.color.set(p.brass);
    if (matByName.mat_burner_iron) matByName.mat_burner_iron.color.set(p.iron);
    if (matByName.mat_burner_valve_cap) matByName.mat_burner_valve_cap.color.set(p.valveCap);
    if (matByName.mat_burner_flame_core) {
      matByName.mat_burner_flame_core.color.set(fHex);
      setDayEmissive(matByName.mat_burner_flame_core, fHex, 0.85);
      setNightEmissive(matByName.mat_burner_flame_core, fHex, 1.85);
    }
    if (matByName.mat_burner_flame_outer) {
      matByName.mat_burner_flame_outer.color.set(hHex);
      setDayEmissive(matByName.mat_burner_flame_outer, hHex, 0.55);
      setNightEmissive(matByName.mat_burner_flame_outer, hHex, 1.40);
    }
  });

  // 1. Weighted Lab Base & Rubber Feet
  const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBase * 0.98, 0],
    [L.rBase, 0.018 * S],
    [L.rBase * 0.96, 0.048 * S],
    [L.rBase * 0.78, 0.072 * S],
    [L.rBase * 0.62, 0.095 * S],
    [L.rBase * 0.44, L.baseH],
    [0, L.baseH]
  ], 24));
  const baseMesh = markNamedPart(makeMesh('burner_base', baseGeo, matBase));
  baseMesh.position.set(0, L.footH, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const padGeo = makeLatheProfile([
    [0, 0], [L.rBase * 0.94, 0], [L.rBase * 0.96, 0.014 * S], [L.rBase * 0.90, 0.022 * S], [0, 0.022 * S]
  ], 24);
  const rubberPad = makeMesh('burner_rubber_pad', padGeo, matRubber);
  rubberPad.position.set(0, 0.008 * S, 0);
  animGroup.add(rubberPad);
  padGeo.dispose();

  const footGeo = makeRoundedBox(0.058 * S, L.footH + 0.010 * S, 0.058 * S, 0.012 * S, 2, roleProfile.smoothness);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const foot = makeMesh(`burner_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(Math.cos(ang) * L.rBase * 0.78, (L.footH + 0.010 * S) * 0.5, Math.sin(ang) * L.rBase * 0.78);
    foot.rotation.y = -ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // Front Spec Plaque mounted cleanly on front base boss
  const plaqueBezel = markNamedPart(makeMesh(
    'burner_plaque_bezel',
    bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.058 * S, 0.036 * S, 0.009 * S, 2, 2.55)),
    matDarkIron
  ));
  mountOnBounds(plaqueBezel, baseMesh, '+z', 0.016 * S, [0, -0.022 * S, 0], animGroup);

  const matPlaque = makeCanvasDecal('mat_burner_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141922';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BUNSEN MK-IV', w * 0.5, h * 0.48, w - 48);
    ctx2d.fillStyle = flameHex;
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('CH4 / LPG · 1500C', w * 0.5, h * 0.80, w - 48);
  }, {
    width: 512, height: 160, roughness: 0.28, metalness: 0.15,
    dayEmissive: '#0B1622', dayEmissiveIntensity: 0.15,
    nightEmissive: flameHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
  });
  mountSurfaceDecal('burner_plaque_face', plaqueBezel, matPlaque, [0.152 * S, 0.042 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Central Brass Flange & Gas Mixing Chamber
  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rBase * 0.48, 0], [L.rBase * 0.48, 0.024 * S], [L.rChamber * 1.15, 0.032 * S], [0, 0.032 * S]
  ], 18));
  const flangeMesh = makeMesh('burner_base_flange', flangeGeo, matBrass);
  flangeMesh.position.set(0, L.baseTopY - 0.008 * S, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = makeBeveledExtrude(
    Array.from({ length: 6 }, (_, i) => {
      const a = (i / 6) * Math.PI * 2;
      return [Math.cos(a) * 0.014 * S, Math.sin(a) * 0.014 * S];
    }),
    0.014 * S, 0.003 * S, { axis: 'y', bevelSegments: 1 }
  );
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const bolt = makeMesh(`burner_flange_bolt_${i + 1}`, boltGeo, matSteel);
    bolt.position.set(Math.cos(ang) * L.rBase * 0.36, L.baseTopY + 0.020 * S, Math.sin(ang) * L.rBase * 0.36);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const chamberGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rChamber * 1.04, 0],
    [L.rChamber * 1.08, L.chamberH * 0.22],
    [L.rChamber, L.chamberH * 0.50],
    [L.rChamber * 1.06, L.chamberH * 0.80],
    [L.rBarrel * 1.28, L.chamberH],
    [0, L.chamberH]
  ], 18));
  const chamberMesh = markNamedPart(makeMesh('burner_mixing_chamber', chamberGeo, matBrass));
  chamberMesh.position.set(0, L.baseTopY + 0.010 * S, 0);
  animGroup.add(chamberMesh);
  chamberGeo.dispose();

  // 3. Serrated Gas Inlet Barb (-X) + Curved Rubber Hose Stub
  const inletLen = Math.abs(L.inletTipX) - L.rChamber * 0.72;
  const inletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.028 * S, 0.032 * S],
    [0.018 * S, 0.036 * S],
    [0.018 * S, inletLen * 0.52],
    [0.025 * S, inletLen * 0.58],
    [0.017 * S, inletLen * 0.64],
    [0.024 * S, inletLen * 0.74],
    [0.016 * S, inletLen * 0.80],
    [0.022 * S, inletLen * 0.90],
    [0.014 * S, inletLen],
    [0, inletLen]
  ], 16));
  const inletMesh = markNamedPart(makeMesh('burner_gas_inlet_barb', inletGeo, matBrass));
  inletMesh.rotation.z = Math.PI * 0.5;
  inletMesh.position.set(-L.rChamber * 0.72, L.inletY, 0);
  animGroup.add(inletMesh);
  inletGeo.dispose();

  const hoseClipGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 14);
  const hoseClip = makeMesh('burner_inlet_clamp', hoseClipGeo, matSteel);
  hoseClip.rotation.y = Math.PI * 0.5;
  hoseClip.position.set(L.inletTipX + 0.048 * S, L.inletY, 0);
  animGroup.add(hoseClip);
  hoseClipGeo.dispose();

  const hoseStubGeo = makeTaperedTube([
    [L.inletTipX + 0.042 * S, L.inletY, 0],
    [L.inletTipX - 0.02 * S, L.inletY - 0.015 * S, -0.018 * S],
    [L.inletTipX - 0.055 * S, L.inletY - 0.085 * S, -0.045 * S]
  ], 0.017 * S, 10, 10, { capEnds: true });
  const hoseStub = makeMesh('burner_hose_stub', hoseStubGeo, matRubber);
  animGroup.add(hoseStub);
  hoseStubGeo.dispose();

  // 4. Articulated Gas Needle Valve (+X)
  const valveGlandGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.026 * S, 0.036 * S], [0.018 * S, 0.045 * S], [0, 0.045 * S]
  ], 12);
  const valveGland = makeMesh('burner_valve_gland', valveGlandGeo, matSteel);
  valveGland.rotation.z = -Math.PI * 0.5;
  valveGland.position.set(L.rChamber * 0.76, L.valveY, 0);
  animGroup.add(valveGland);
  valveGlandGeo.dispose();

  const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [L.valveX, L.valveY, 0], {
    role: 'gas_valve', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-180, 180] }
  }));
  const valveOffset = makeOffsetGroup(valvePivot, 'valve_turn_offset', { rot: [flameLevel * Math.PI * 0.75, 0, 0] });

  const valveStemGeo = makeLatheProfile([
    [0, -0.055 * S], [0.011 * S, -0.055 * S], [0.011 * S, 0.008 * S], [0, 0.008 * S]
  ], 10);
  const valveStem = makeMesh('burner_valve_stem', valveStemGeo, matSteel);
  valveStem.rotation.z = -Math.PI * 0.5;
  valveOffset.add(valveStem);
  valveStemGeo.dispose();

  const valveWheelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.016 * S], [0.042 * S, -0.016 * S], [0.048 * S, -0.008 * S],
    [0.048 * S, 0.008 * S], [0.040 * S, 0.018 * S], [0, 0.018 * S]
  ], 16));
  const valveWheel = markNamedPart(makeMesh('burner_valve_wheel', valveWheelGeo, matBrass));
  valveWheel.rotation.z = -Math.PI * 0.5;
  valveOffset.add(valveWheel);
  valveWheelGeo.dispose();

  const valveCapMesh = makeMesh('burner_valve_cap', makeRoundedBox(0.016 * S, 0.058 * S, 0.022 * S, 0.006 * S, 2, 2.5), matValveCap);
  valveCapMesh.position.set(0.018 * S, 0, 0);
  valveOffset.add(valveCapMesh);

  // 5. Rear Analog Gas Pressure Micro-Gauge (-Z, Back-3/4 Polish)
  const gaugeStem = makeStrutBetween(
    'burner_gauge_stem',
    [0, L.chamberY, -L.rChamber * 0.70],
    [0, L.chamberY + 0.025 * S, L.gaugeZ],
    0.013 * S, matBrass, { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
  );
  void gaugeStem;

  const gaugeBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S], [L.rGauge * 0.92, -0.022 * S], [L.rGauge, -0.012 * S],
    [L.rGauge, 0.016 * S], [L.rGauge * 0.88, 0.024 * S], [0, 0.024 * S]
  ], 20));
  const gaugeBody = markNamedPart(makeMesh('burner_pressure_gauge', gaugeBodyGeo, matBrass));
  gaugeBody.rotation.x = -Math.PI * 0.5;
  gaugeBody.position.set(0, L.chamberY + 0.028 * S, L.gaugeZ);
  animGroup.add(gaugeBody);
  gaugeBodyGeo.dispose();

  const matGaugeDial = makeCanvasDecal('mat_burner_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#F7F4EC';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2B313B';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D64545';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, -Math.PI * 0.15, Math.PI * 0.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#1E242E';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.56, cy - rad * 0.36);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#1E242E';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('kPa', cx, cy + rad * 0.56, rad * 1.1);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.20, metalness: 0.08 });
  mountSurfaceDecal('burner_gauge_face', gaugeBody, matGaugeDial, [L.rGauge * 1.48, L.rGauge * 1.48], {
    face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 6. Chimney Barrel (Hollow Nozzle Throat) & Stabilizer Crown
  const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBarrel * 1.12, 0],
    [L.rBarrel * 1.04, 0.04 * S],
    [L.rBarrel, 0.08 * S],
    [L.rBarrel * 0.94, L.barrelH - 0.045 * S],
    [L.rBarrel * 1.06, L.barrelH - 0.025 * S],
    [L.rBarrel * 1.02, L.barrelH],
    [L.rBarrel * 0.68, L.barrelH],
    [L.rBarrel * 0.68, L.barrelH - 0.075 * S],
    [0, L.barrelH - 0.075 * S]
  ], 20));
  const barrelMesh = markNamedPart(makeMesh('burner_barrel', barrelGeo, matSteel));
  barrelMesh.position.set(0, L.barrelBaseY, 0);
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  const crownRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBarrel * 0.98, 0], [L.rBarrel * 1.24, 0.006 * S], [L.rBarrel * 1.26, 0.028 * S],
    [L.rBarrel * 1.08, 0.036 * S], [L.rBarrel * 0.98, 0.030 * S]
  ], 18));
  const crownRing = markNamedPart(makeMesh('burner_nozzle_crown', crownRingGeo, matBrass));
  crownRing.position.set(0, L.nozzleTopY - 0.036 * S, 0);
  animGroup.add(crownRing);
  crownRingGeo.dispose();

  const finGeo = makeRoundedBox(0.012 * S, 0.026 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const fin = makeMesh(`burner_crown_rib_${i + 1}`, finGeo, matDarkIron);
    fin.position.set(Math.sin(a) * L.rBarrel * 1.16, L.nozzleTopY - 0.018 * S, Math.cos(a) * L.rBarrel * 1.16);
    fin.rotation.y = a;
    animGroup.add(fin);
  }
  finGeo.dispose();

  // 7. Articulated Air-Intake Collar Sleeve (Y-Rotary)
  const collarPivot = markNamedPart(mountPivotAtLocal('collar_pivot', animGroup, [0, L.collarY, 0], {
    role: 'air_collar', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [0, 90] }
  }));
  const collarOffset = makeOffsetGroup(collarPivot, 'collar_open_offset', { rot: [0, flameLevel * Math.PI * 0.35, 0] });

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBarrel * 1.02, -L.collarH * 0.5],
    [L.rCollar * 1.06, -L.collarH * 0.44],
    [L.rCollar, -L.collarH * 0.30],
    [L.rCollar, L.collarH * 0.30],
    [L.rCollar * 1.06, L.collarH * 0.44],
    [L.rBarrel * 1.02, L.collarH * 0.5]
  ], 18));
  const collarMesh = markNamedPart(makeMesh('burner_air_collar', collarGeo, matBrass));
  collarOffset.add(collarMesh);
  collarGeo.dispose();

  const portGeo = makeRoundedBox(0.024 * S, 0.044 * S, 0.012 * S, 0.005 * S, 1, 2.4);
  for (let i = 0; i < 2; i++) {
    const sz = i === 0 ? 1 : -1;
    const port = makeMesh(`burner_air_port_${i + 1}`, portGeo, matDarkIron);
    port.position.set(0, 0, sz * (L.rCollar - 0.002 * S));
    collarOffset.add(port);
  }
  portGeo.dispose();

  const tabMesh = makeMesh('burner_collar_tab', bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.020 * S, 0.022 * S, 0.006 * S, 2, 2.5)), matBrass);
  tabMesh.position.set(L.rCollar + 0.014 * S, -L.collarH * 0.12, 0);
  collarOffset.add(tabMesh);

  // 8. Core Flame Assembly (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.nozzleTopY, 0], {
    role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 2.4 }
  }));
  if (flameLevel > 0.01) {
    const innerFlameGeo = makeLatheProfile([
      [0, -0.012 * S],
      [L.rBarrel * 0.52, 0.004 * S],
      [L.rBarrel * 0.44, L.flameH * 0.28],
      [L.rBarrel * 0.24, L.flameH * 0.52],
      [0, L.flameH * 0.64]
    ], 16);
    const innerFlame = markNamedPart(makeMesh('burner_flame_inner', innerFlameGeo, matFlameCore, false));
    innerFlame.userData.allowFloat = true;
    corePivot.add(innerFlame);
    innerFlameGeo.dispose();

    const outerFlameGeo = makeLatheProfile([
      [0, -0.006 * S],
      [L.rBarrel * 0.68, 0.014 * S],
      [L.rBarrel * 0.76, L.flameH * 0.26],
      [L.rBarrel * 0.52, L.flameH * 0.62],
      [L.rBarrel * 0.18, L.flameH * 0.88],
      [0, L.flameH]
    ], 18);
    const outerFlame = markNamedPart(makeMesh('burner_flame_outer', outerFlameGeo, matFlameOuter, false));
    outerFlame.userData.allowFloat = true;
    corePivot.add(outerFlame);
    outerFlameGeo.dispose();
  }

  // 9. Toggleable Lab Tripod Stand & Ceramic Wire Gauze (Structure Knob)
  if (hasTripodStand) {
    const ringGeo = new THREE.TorusGeometry(L.rTripodTop, 0.019 * S, 10, 28);
    const tripodRing = markNamedPart(makeMesh('tripod_top_ring', ringGeo, matDarkIron));
    tripodRing.rotation.x = Math.PI * 0.5;
    tripodRing.position.set(0, L.tripodY, 0);
    animGroup.add(tripodRing);
    ringGeo.dispose();

    const lugGeo = makeRoundedBox(0.036 * S, 0.044 * S, 0.036 * S, 0.008 * S, 2, 2.5);
    const tripFootGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.028 * S, 0.014 * S], [0.020 * S, 0.026 * S], [0, 0.026 * S]
    ], 12);

    const legAngles = [Math.PI / 3, Math.PI, (5 * Math.PI) / 3];
    for (let i = 0; i < 3; i++) {
      const a = legAngles[i];
      const topX = Math.sin(a) * L.rTripodTop;
      const topZ = Math.cos(a) * L.rTripodTop;
      const botX = Math.sin(a) * L.rTripodFoot;
      const botZ = Math.cos(a) * L.rTripodFoot;

      const lug = makeMesh(`tripod_lug_${i + 1}`, lugGeo, matDarkIron);
      lug.position.set(topX, L.tripodY - 0.006 * S, topZ);
      lug.rotation.y = a;
      animGroup.add(lug);

      makeStrutBetween(
        `tripod_leg_${i + 1}`,
        [topX, L.tripodY - 0.008 * S, topZ],
        [botX, 0.018 * S, botZ],
        [0.013 * S, 0.015 * S], matSteel, { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
      );

      const tFoot = makeMesh(`tripod_foot_${i + 1}`, tripFootGeo, matRubber);
      tFoot.position.set(botX, 0, botZ);
      animGroup.add(tFoot);
    }
    lugGeo.dispose();
    tripFootGeo.dispose();

    const gauzeSize = L.rTripodTop * 1.92;
    const gauzeFrame = markNamedPart(makeMesh(
      'tripod_gauze_frame',
      bakeConvexEdgeHighlight(makeRoundedBox(gauzeSize, 0.014 * S, gauzeSize, 0.005 * S, 2, 2.4)),
      matSteel
    ));
    gauzeFrame.position.set(0, L.tripodY + 0.020 * S, 0);
    animGroup.add(gauzeFrame);

    const matGauzeGrid = makeCanvasDecal('mat_tripod_gauze_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#5D6672';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#9BA6B4';
      ctx2d.lineWidth = 4;
      for (let p = 16; p < w; p += 20) {
        ctx2d.beginPath();
        ctx2d.moveTo(p, 8);
        ctx2d.lineTo(p, h - 8);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(8, p);
        ctx2d.lineTo(w - 8, p);
        ctx2d.stroke();
      }
      ctx2d.strokeStyle = '#3A414A';
      ctx2d.lineWidth = 14;
      ctx2d.strokeRect(7, 7, w - 14, h - 14);
    }, { width: 256, height: 256, roughness: 0.44, metalness: 0.45 });
    mountSurfaceDecal('tripod_gauze_mesh', gauzeFrame, matGauzeGrid, [gauzeSize * 0.90, gauzeSize * 0.90], {
      face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const ceramicGeo = makeLatheProfile([
      [0, 0], [L.rTripodTop * 0.62, 0], [L.rTripodTop * 0.60, 0.010 * S], [0, 0.010 * S]
    ], 22);
    const ceramicDisc = markNamedPart(makeMesh('tripod_ceramic_disc', ceramicGeo, matCeramic));
    ceramicDisc.position.set(0, L.tripodY + 0.025 * S, 0);
    animGroup.add(ceramicDisc);
    ceramicGeo.dispose();
  }

  // 10. Sockets & Colliders
  const topY = hasTripodStand ? L.tripodY + 0.036 * S : L.nozzleTopY + (flameLevel > 0.01 ? L.flameH : 0.04 * S);
  addSocket('label_anchor', animGroup, [0, topY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, hasTripodStand ? L.tripodY + 0.035 * S : L.nozzleTopY + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('port_a', animGroup, [L.inletTipX, L.inletY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_burner_main',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}