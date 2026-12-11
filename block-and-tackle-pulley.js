// Asset: block_and_tackle_pulley | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Multi-sheave industrial block-and-tackle hoist on A-frame gantry with prismatic drop & winch.

export const meta = {
  id: 'block_and_tackle_pulley',
  name: 'Block and Tackle Pulley',
  pack: 'factory_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'hoist_pulley', 'cargo_lifting', 'customizable_colorway'],
  sceneTags: ['pulley', 'block_and_tackle', 'hoist', 'winch', 'factory', 'machinery', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    hook_load: 'Lower forged swivel hook throat for hanging cargo crates, barrels, or machinery loads',
    port_a: 'Left skid tie-down flange for floor anchor or industrial conduit',
    port_b: 'Right skid tie-down flange for floor anchor or industrial conduit'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_iron',
      options: ['hazard_iron', 'brass_foundry', 'maritime_oak']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sheaveCount: {
      type: 'number',
      group: 'proportion',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hoistDrop: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    hasWinchDrum: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Double-Sheave Industrial Hoist',
      values: { colorway: 'hazard_iron', accentColor: '', sheaveCount: 2, hoistDrop: 0.35, hasWinchDrum: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Single Gun Tackle',
      values: { colorway: 'maritime_oak', accentColor: '', sheaveCount: 1, hoistDrop: 0.15, hasWinchDrum: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Triple Foundry Hoist',
      values: { colorway: 'brass_foundry', accentColor: '', sheaveCount: 3, hoistDrop: 0.65, hasWinchDrum: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Shift Active Hoist',
      values: { colorway: 'hazard_iron', accentColor: '#00E5FF', sheaveCount: 2, hoistDrop: 0.50, hasWinchDrum: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Hand-Hauled Triple Tackle',
      values: { colorway: 'maritime_oak', accentColor: '#FF9E2C', sheaveCount: 3, hoistDrop: 0.25, hasWinchDrum: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'industrial_gantry_crane',
    'heavy_cargo_crate',
    'chain_hoist_winch',
    'cast_iron_anchor_shackle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_iron', 'brass_foundry', 'maritime_oak'], 'hazard_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sheaveCount = clampInt(options.sheaveCount, 1, 3, 2);
  const hoistDrop = clamp(options.hoistDrop, 0.0, 1.0, 0.35);
  const hasWinchDrum = options.hasWinchDrum !== undefined ? Boolean(options.hasWinchDrum) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, sheaveCount, hoistDrop, hasWinchDrum, nightMode, scale: S
  });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    hazard_iron:   { frame: '#3E4652', cheek: '#D99B26', iron: '#2C323B', sheave: '#B8C4D0', rope: '#C8A56E', rubber: '#23272E', glow: '#FF9E2C' },
    brass_foundry: { frame: '#2E3A42', cheek: '#6E3F24', iron: '#363C45', sheave: '#D4A24C', rope: '#B8955E', rubber: '#262428', glow: '#FF5A36' },
    maritime_oak:  { frame: '#475563', cheek: '#8B5A32', iron: '#343A42', sheave: '#C9A258', rope: '#D6B882', rubber: '#252930', glow: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const legHalfSpanX = 0.58 * S;
  const skidW = 0.22 * S;
  const skidH = 0.082 * S;
  const padH = 0.030 * S;
  const skidL = 0.88 * S;
  const beamW = 1.46 * S;
  const beamH = 0.16 * S;
  const beamD = 0.22 * S;
  const beamY = 2.04 * S;
  const sheaveSpacing = 0.086 * S;
  const rSheave = 0.142 * S;
  const rGroove = 0.114 * S;
  const sheaveThick = 0.054 * S;
  const cheekThick = 0.022 * S;
  const blockSpanX = sheaveCount * sheaveSpacing;
  const upperBlockY = 1.62 * S;
  const lowerBlockBaseY = 1.06 * S;
  const travelMax = 0.50 * S;
  const lowerBlockDropY = -hoistDrop * travelMax;
  const lowerBlockActualY = lowerBlockBaseY + lowerBlockDropY;
  const rRope = 0.014 * S;
  const winchX = -legHalfSpanX + 0.03 * S;
  const winchY = 1.02 * S;
  const rDrum = 0.088 * S;
  const rGauge = 0.095 * S;

  const L = strictLayout({
    S, legHalfSpanX, skidW, skidH, padH, skidL,
    beamW, beamH, beamD, beamY,
    sheaveSpacing, rSheave, rGroove, sheaveThick, cheekThick, blockSpanX,
    upperBlockY, lowerBlockBaseY, travelMax, lowerBlockDropY, lowerBlockActualY,
    rRope, winchX, winchY, rDrum, rGauge
  });

  const smooth = roleProfile.smoothness || 2.5;
  const matFrame = makeMat('mat_pulley_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matCheek = makeMat('mat_pulley_cheek', 'primary_surface', {
    color: pal.cheek, roughness: colorway === 'maritime_oak' ? 0.72 : 0.38,
    metalness: colorway === 'maritime_oak' ? 0.04 : 0.44, hdrMetalness: colorway === 'maritime_oak' ? 0.08 : 0.78,
    microKind: colorway === 'maritime_oak' ? 'wood' : 'metal', weathering: 'subtle'
  });
  const matIron = makeMat('mat_pulley_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
  });
  const matSheave = makeMat('mat_pulley_sheave', 'metal_hardware', {
    color: pal.sheave, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
  });
  const matRope = makeMat('mat_pulley_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
  });
  const matRubber = makeMat('mat_pulley_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.03, microKind: 'rubber'
  });
  const matBeacon = makeMat('mat_pulley_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_iron;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pulley_frame) matByName.mat_pulley_frame.color.set(p.frame);
    if (matByName.mat_pulley_cheek) matByName.mat_pulley_cheek.color.set(p.cheek);
    if (matByName.mat_pulley_iron) matByName.mat_pulley_iron.color.set(p.iron);
    if (matByName.mat_pulley_sheave) matByName.mat_pulley_sheave.color.set(p.sheave);
    if (matByName.mat_pulley_rope) matByName.mat_pulley_rope.color.set(p.rope);
    if (matByName.mat_pulley_rubber) matByName.mat_pulley_rubber.color.set(p.rubber);
    if (matByName.mat_pulley_beacon) {
      matByName.mat_pulley_beacon.color.set(g);
      setDayEmissive(matByName.mat_pulley_beacon, g, 0.28);
      setNightEmissive(matByName.mat_pulley_beacon, g, 1.55);
    }
  });

  // 1. Grounded A-Frame Gantry Skids, Struts & Top I-Beam
  const padGeo = makeRoundedBox(L.skidW + 0.03 * S, L.padH, L.skidL + 0.03 * S, 0.012 * S, 2, smooth);
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidL, 0.018 * S, 2, smooth));
  const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.044 * S, 0.009 * S, 1, 2.8));
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.08 * S, 0.02 * S], [0.16 * S, 0.02 * S], [-0.08 * S, -0.22 * S]],
    0.048 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.01 * S, bevelSegments: 1 }
  ));
  const flangeGeo = makeLatheProfile([
    [0.048 * S, 0], [0.095 * S, 0], [0.095 * S, 0.024 * S],
    [0.068 * S, 0.024 * S], [0.068 * S, 0.09 * S], [0.048 * S, 0.09 * S]
  ], 12);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sx = sgn * L.legHalfSpanX;

    const pad = makeMesh(`gantry_pad_${tag}`, padGeo, matRubber);
    pad.position.set(sx, L.padH * 0.5, 0);
    animGroup.add(pad);

    const skid = markNamedPart(makeMesh(`gantry_skid_${tag}`, skidGeo, matFrame));
    skid.position.set(sx, L.padH + L.skidH * 0.5 - 0.006 * S, 0);
    animGroup.add(skid);

    for (const sz of [-0.34, 0.34]) {
      const bolt = makeMesh(`skid_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matIron);
      bolt.position.set(sx, L.padH + L.skidH + 0.008 * S, sz * S);
      animGroup.add(bolt);

      makeStrutBetween(
        `gantry_leg_${tag}_${sz > 0 ? 'f' : 'b'}`,
        [sx, L.padH + L.skidH * 0.65, sz * S],
        [sx, L.beamY - L.beamH * 0.38, (sz > 0 ? 0.052 : -0.052) * S],
        [0.044 * S, 0.036 * S],
        matFrame,
        { embed: 0.025 * S, radialSeg: 10, parent: animGroup }
      );
    }

    makeStrutBetween(
      `gantry_brace_${tag}`,
      [sx, 0.86 * S, -0.23 * S],
      [sx, 0.86 * S, 0.23 * S],
      0.028 * S,
      matIron,
      { embed: 0.022 * S, radialSeg: 10, parent: animGroup }
    );

    const gusset = makeMesh(`gantry_gusset_${tag}`, gussetGeo, matCheek);
    gusset.position.set(sx - sgn * 0.06 * S, L.beamY - L.beamH * 0.45, 0);
    if (sgn > 0) gusset.rotation.y = Math.PI;
    animGroup.add(gusset);

    const port = makeMesh(`gantry_port_${tag}`, flangeGeo, matIron);
    port.rotation.z = -sgn * Math.PI * 0.5;
    port.position.set(sx + sgn * (L.skidW * 0.46), L.padH + L.skidH * 0.5, 0);
    animGroup.add(port);
  }
  padGeo.dispose(); skidGeo.dispose(); boltGeo.dispose(); gussetGeo.dispose(); flangeGeo.dispose();

  // Top I-Beam Crosshead (Upper Flange + Web + Lower Flange + End Caps + Rear Stiffeners)
  const webGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW - 0.04 * S, L.beamH, L.beamD * 0.58, 0.014 * S, 2, smooth));
  const beamWeb = markNamedPart(makeMesh('gantry_top_beam', webGeo, matFrame));
  beamWeb.position.set(0, L.beamY, 0);
  animGroup.add(beamWeb);
  webGeo.dispose();

  const capFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, 0.038 * S, L.beamD, 0.010 * S, 2, smooth));
  const topFlange = makeMesh('gantry_beam_flange_top', capFlangeGeo, matIron);
  topFlange.position.set(0, L.beamY + L.beamH * 0.5 - 0.006 * S, 0);
  const botFlange = makeMesh('gantry_beam_flange_bot', capFlangeGeo, matIron);
  botFlange.position.set(0, L.beamY - L.beamH * 0.5 + 0.006 * S, 0);
  animGroup.add(topFlange, botFlange);
  capFlangeGeo.dispose();

  const ribGeo = makeRoundedBox(0.028 * S, L.beamH - 0.02 * S, 0.048 * S, 0.006 * S, 1, 2.6);
  for (const rx of [-0.42, -0.22, 0.22, 0.42]) {
    const rib = makeMesh(`gantry_rear_rib_${rx > 0 ? 'l' : 'r'}_${Math.round(Math.abs(rx) * 100)}`, ribGeo, matIron);
    rib.position.set(rx * S, L.beamY, -L.beamD * 0.34);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // Front Load-Capacity Nameplate Decal on Top Beam
  const matNameplate = makeCanvasDecal('mat_pulley_nameplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D99B26';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 22, 0);
      ctx2d.lineTo(x + 22 - h * 0.45, h); ctx2d.lineTo(x - h * 0.45, h);
      ctx2d.closePath(); ctx2d.fill();
    }
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(28, 18, w - 56, h - 36);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(28, 18, w - 56, h - 36);
    ctx2d.fillStyle = '#F6F8FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const tonRating = sheaveCount * 2;
    ctx2d.fillText(`HOIST ${tonRating}T · ${sheaveCount}x${sheaveCount} BLOCK`, w * 0.5, h * 0.52, w - 84);
  }, { width: 512, height: 128, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('gantry_load_nameplate', beamWeb, matNameplate, [0.56 * S, 0.11 * S], {
    face: '+z', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: animGroup
  });

  // Asymmetric Top-Left Safety Beacon & Left-Leg Load-Cell Pressure Gauge
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.068 * S, 0.032 * S], [0.052 * S, 0.055 * S], [0, 0.055 * S]
  ], 12);
  const beaconBase = makeMesh('gantry_beacon_base', beaconBaseGeo, matIron);
  beaconBase.position.set(L.legHalfSpanX - 0.04 * S, L.beamY + L.beamH * 0.5 + 0.008 * S, 0);
  const beaconLens = markNamedPart(makeMesh('gantry_status_beacon', new THREE.SphereGeometry(0.052 * S, 12, 10), matBeacon, false));
  beaconLens.position.set(L.legHalfSpanX - 0.04 * S, L.beamY + L.beamH * 0.5 + 0.082 * S, 0);
  const beaconCage = makeMesh('gantry_beacon_guard', new THREE.TorusGeometry(0.062 * S, 0.008 * S, 8, 16), matIron);
  beaconCage.position.copy(beaconLens.position);
  animGroup.add(beaconBase, beaconLens, beaconCage);
  beaconBaseGeo.dispose();

  const gaugeBodyGeo = makeLatheProfile([
    [0, -0.042 * S], [L.rGauge, -0.042 * S], [L.rGauge, 0.034 * S],
    [L.rGauge * 0.86, 0.044 * S], [0, 0.044 * S]
  ], 18);
  gaugeBodyGeo.rotateX(Math.PI * 0.5);
  const gaugeHousing = markNamedPart(makeMesh('gantry_load_gauge', gaugeBodyGeo, matIron));
  gaugeHousing.position.set(L.legHalfSpanX, 1.24 * S, 0.18 * S);
  animGroup.add(gaugeHousing);
  gaugeBodyGeo.dispose();

  makeStrutBetween(
    'gantry_gauge_bracket',
    [L.legHalfSpanX, 1.24 * S, 0.02 * S],
    [L.legHalfSpanX, 1.24 * S, 0.16 * S],
    0.022 * S,
    matIron,
    { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );

  const matGaugeDial = makeCanvasDecal('mat_pulley_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5; const cy = h * 0.5;
    ctx2d.fillStyle = '#181C24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.42, Math.PI * 0.75, Math.PI * 2.25); ctx2d.stroke();
    ctx2d.strokeStyle = '#FF5A36';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.42, Math.PI * 1.85, Math.PI * 2.25); ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + w * 0.25, cy - h * 0.18); ctx2d.stroke();
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, 14, 0, Math.PI * 2); ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.20,
    nightUseAccent: true
  });
  const dialDiam = L.rGauge * 1.54;
  mountSurfaceDecal('gantry_gauge_face', gaugeHousing, matGaugeDial, [dialDiam, dialDiam], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Suspension Collar & Upper Pulley Block
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockSpanX + 0.16 * S, L.beamH + 0.048 * S, L.beamD + 0.042 * S, 0.016 * S, 2, smooth));
  const collarMesh = markNamedPart(makeMesh('hoist_beam_collar', collarGeo, matCheek));
  collarMesh.position.set(0, L.beamY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const shackleBow = makeMesh('upper_shackle_bow', new THREE.TorusGeometry(0.068 * S, 0.019 * S, 10, 18), matIron);
  shackleBow.position.set(0, L.beamY - L.beamH * 0.5 - 0.055 * S, 0);
  const shackleStem = makeMesh('upper_shackle_stem', makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.032 * S, 0.12 * S], [0.046 * S, 0.12 * S], [0.046 * S, 0.15 * S], [0, 0.15 * S]
  ], 12), matIron);
  shackleStem.position.set(0, L.upperBlockY + L.rSheave + 0.02 * S, 0);
  animGroup.add(shackleBow, shackleStem);

  // Shared Grooved Sheave Geometry (Axis along local X for aoAxis: 'radial_x')
  const sheaveGeo = makeLatheProfile([
    [0, -L.sheaveThick * 0.5],
    [L.rSheave, -L.sheaveThick * 0.5],
    [L.rSheave, -L.sheaveThick * 0.34],
    [L.rGroove, -L.sheaveThick * 0.14],
    [L.rGroove, L.sheaveThick * 0.14],
    [L.rSheave, L.sheaveThick * 0.34],
    [L.rSheave, L.sheaveThick * 0.5],
    [0, L.sheaveThick * 0.5]
  ], 24);
  sheaveGeo.rotateZ(Math.PI * 0.5);

  const sheaveSpokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sheaveThick + 0.012 * S, L.rGroove * 1.48, 0.024 * S, 0.005 * S, 1, 2.6));
  const cheekPts = [
    [-0.088 * S, 0.215 * S],
    [0.088 * S, 0.215 * S],
    [0.168 * S, 0.045 * S],
    [0.168 * S, -0.055 * S],
    [0.095 * S, -0.185 * S],
    [-0.095 * S, -0.185 * S],
    [-0.168 * S, -0.055 * S],
    [-0.168 * S, 0.045 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.006 * S, {
    axis: 'x', cornerRadius: 0.022 * S, bevelSegments: 1
  }));
  const axleLen = L.blockSpanX + 0.10 * S;
  const axleGeo = makeLatheProfile([
    [0, -axleLen * 0.5], [0.036 * S, -axleLen * 0.5], [0.036 * S, axleLen * 0.5], [0, axleLen * 0.5]
  ], 14);
  axleGeo.rotateZ(Math.PI * 0.5);

  const tieBoltLen = L.blockSpanX + 0.075 * S;
  const tieBoltGeo = makeLatheProfile([
    [0, -tieBoltLen * 0.5], [0.020 * S, -tieBoltLen * 0.5], [0.020 * S, tieBoltLen * 0.5], [0, tieBoltLen * 0.5]
  ], 10);
  tieBoltGeo.rotateZ(Math.PI * 0.5);

  // Upper Cheek Plates + Tie Bolts + Axle
  for (let c = 0; c <= sheaveCount; c++) {
    const cx = (c - sheaveCount * 0.5) * L.sheaveSpacing;
    const cheek = makeMesh(`upper_cheek_${c + 1}`, cheekGeo, matCheek);
    cheek.position.set(cx, L.upperBlockY, 0);
    animGroup.add(cheek);
  }
  const upperAxle = markNamedPart(makeMesh('upper_block_axle', axleGeo, matIron));
  upperAxle.position.set(0, L.upperBlockY, 0);
  const upperBoltTop = makeMesh('upper_tie_bolt_top', tieBoltGeo, matIron);
  upperBoltTop.position.set(0, L.upperBlockY + 0.165 * S, 0);
  const upperBoltBot = makeMesh('upper_tie_bolt_bot', tieBoltGeo, matIron);
  upperBoltBot.position.set(0, L.upperBlockY - 0.145 * S, 0);
  animGroup.add(upperAxle, upperBoltTop, upperBoltBot);

  // Upper Rotary Pivot (`rotor_pivot`) centered at upper axle
  const upperRotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.upperBlockY, 0], {
    role: 'pulley_sheave_upper',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
  }));

  for (let i = 0; i < sheaveCount; i++) {
    const sx = (i - (sheaveCount - 1) * 0.5) * L.sheaveSpacing;
    const sh = markNamedPart(makeMesh(`upper_sheave_${i + 1}`, sheaveGeo, matSheave));
    sh.position.set(sx, 0, 0);
    upperRotorPivot.add(sh);
    for (let sp = 0; sp < 2; sp++) {
      const spoke = makeMesh(`upper_sheave_${i + 1}_rib_${sp + 1}`, sheaveSpokeGeo, matIron);
      spoke.position.set(sx, 0, 0);
      spoke.rotation.x = sp * Math.PI * 0.5;
      upperRotorPivot.add(spoke);
    }
  }

  // 3. Lower Traveling Pulley Block (`hoist_slide_pivot` -> `hoist_slide_offset` -> `gear_pivot` + Swivel Hook)
  const hoistSlidePivot = markNamedPart(mountPivotAtLocal('hoist_slide_pivot', animGroup, [0, L.lowerBlockBaseY, 0], {
    role: 'hoist_travel',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.travelMax, 0] },
    defaultOpenRatio: hoistDrop
  }));
  const hoistSlideOffset = makeOffsetGroup(hoistSlidePivot, 'hoist_slide_offset', { pos: [0, L.lowerBlockDropY, 0] });

  for (let c = 0; c <= sheaveCount; c++) {
    const cx = (c - sheaveCount * 0.5) * L.sheaveSpacing;
    const cheek = makeMesh(`lower_cheek_${c + 1}`, cheekGeo, matCheek);
    cheek.rotation.z = Math.PI;
    cheek.position.set(cx, 0, 0);
    hoistSlideOffset.add(cheek);
  }
  const lowerAxle = markNamedPart(makeMesh('lower_block_axle', axleGeo, matIron));
  const lowerBoltTop = makeMesh('lower_tie_bolt_top', tieBoltGeo, matIron);
  lowerBoltTop.position.set(0, 0.145 * S, 0);
  const lowerBoltBot = makeMesh('lower_tie_bolt_bot', tieBoltGeo, matIron);
  lowerBoltBot.position.set(0, -0.165 * S, 0);
  hoistSlideOffset.add(lowerAxle, lowerBoltTop, lowerBoltBot);

  const lowerGearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', hoistSlideOffset, [0, 0, 0], {
    role: 'pulley_sheave_lower',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: -16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
  }));

  for (let i = 0; i < sheaveCount; i++) {
    const sx = (i - (sheaveCount - 1) * 0.5) * L.sheaveSpacing;
    const sh = markNamedPart(makeMesh(`lower_sheave_${i + 1}`, sheaveGeo, matSheave));
    sh.position.set(sx, 0, 0);
    lowerGearPivot.add(sh);
    for (let sp = 0; sp < 2; sp++) {
      const spoke = makeMesh(`lower_sheave_${i + 1}_rib_${sp + 1}`, sheaveSpokeGeo, matIron);
      spoke.position.set(sx, 0, 0);
      spoke.rotation.x = sp * Math.PI * 0.5 + Math.PI * 0.25;
      lowerGearPivot.add(spoke);
    }
  }

  // Lower Swivel Trunnion & Forged Crane Hook
  const trunnionGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockSpanX + 0.06 * S, 0.072 * S, 0.095 * S, 0.014 * S, 2, smooth));
  const trunnion = makeMesh('lower_hook_trunnion', trunnionGeo, matIron);
  trunnion.position.set(0, -0.195 * S, 0);
  hoistSlideOffset.add(trunnion);
  trunnionGeo.dispose();

  const swivelCollar = makeMesh('lower_hook_swivel', makeLatheProfile([
    [0, -0.045 * S], [0.036 * S, -0.045 * S], [0.044 * S, -0.015 * S], [0.038 * S, 0.035 * S], [0, 0.035 * S]
  ], 12), matSheave);
  swivelCollar.position.set(0, -0.245 * S, 0);
  hoistSlideOffset.add(swivelCollar);

  const hookPts = [
    [0, -0.26 * S, 0],
    [0, -0.31 * S, -0.015 * S],
    [0, -0.355 * S, -0.055 * S],
    [0, -0.415 * S, -0.045 * S],
    [0, -0.445 * S, 0.015 * S],
    [0, -0.418 * S, 0.075 * S],
    [0, -0.355 * S, 0.088 * S],
    [0, -0.318 * S, 0.062 * S]
  ];
  const hookRadii = [0.026 * S, 0.028 * S, 0.030 * S, 0.032 * S, 0.031 * S, 0.025 * S, 0.018 * S, 0.012 * S];
  const hookGeo = bakeConvexEdgeHighlight(makeTaperedTube(hookPts, hookRadii, 22, 10, { capEnds: true }));
  const hookMesh = markNamedPart(makeMesh('lower_forged_hook', hookGeo, matIron));
  hoistSlideOffset.add(hookMesh);
  hookGeo.dispose();

  const latchMesh = makeMesh('hook_safety_latch', makeRoundedBox(0.018 * S, 0.082 * S, 0.014 * S, 0.004 * S, 1, 2.6), matSheave);
  latchMesh.position.set(0, -0.326 * S, 0.032 * S);
  latchMesh.rotation.x = -0.68;
  hoistSlideOffset.add(latchMesh);

  sheaveGeo.dispose(); sheaveSpokeGeo.dispose(); cheekGeo.dispose(); axleGeo.dispose(); tieBoltGeo.dispose();

  // 4. Reeved Rope Falls & Sheave Wraps
  for (let i = 0; i < sheaveCount; i++) {
    const sx = (i - (sheaveCount - 1) * 0.5) * L.sheaveSpacing;

    // Front & rear vertical falls between upper and lower sheaves
    for (const sz of [-1, 1]) {
      const rz = sz * (L.rGroove + L.rRope * 0.35);
      makeStrutBetween(
        `rope_fall_${i + 1}_${sz > 0 ? 'f' : 'b'}`,
        [sx, L.upperBlockY, rz],
        [sx, L.lowerBlockActualY, rz],
        L.rRope,
        matRope,
        { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
    }

    // Upper and lower semicircular rope arcs seating into the sheave grooves
    const upperArcPts = [];
    const lowerArcPts = [];
    for (let k = 0; k <= 10; k++) {
      const a = (k / 10) * Math.PI;
      const cz = Math.cos(a) * (L.rGroove + L.rRope * 0.35);
      const sy = Math.sin(a) * (L.rGroove + L.rRope * 0.35);
      upperArcPts.push([sx, L.upperBlockY + sy, cz]);
      lowerArcPts.push([sx, L.lowerBlockActualY - sy, cz]);
    }
    const uArcGeo = makeTaperedTube(upperArcPts, L.rRope, 12, 8, { capEnds: true });
    const lArcGeo = makeTaperedTube(lowerArcPts, L.rRope, 12, 8, { capEnds: true });
    animGroup.add(makeMesh(`rope_wrap_upper_${i + 1}`, uArcGeo, matRope));
    animGroup.add(makeMesh(`rope_wrap_lower_${i + 1}`, lArcGeo, matRope));
    uArcGeo.dispose(); lArcGeo.dispose();
  }

  // Haul Line from Rightmost Upper Sheave to Guide Roller -> Winch or Cleat
  const leadX = -(sheaveCount - 1) * 0.5 * L.sheaveSpacing;
  const fairleadPos = [L.winchX + 0.14 * S, L.upperBlockY + 0.06 * S, 0];
  const fairleadRoller = makeMesh('gantry_fairlead_roller', makeLatheProfile([
    [0, -0.04 * S], [0.055 * S, -0.04 * S], [0.042 * S, 0], [0.055 * S, 0.04 * S], [0, 0.04 * S]
  ], 14), matSheave);
  fairleadRoller.rotation.x = Math.PI * 0.5;
  fairleadRoller.position.set(fairleadPos[0], fairleadPos[1], fairleadPos[2]);
  animGroup.add(fairleadRoller);

  makeStrutBetween(
    'gantry_fairlead_arm',
    [-L.legHalfSpanX, L.upperBlockY + 0.08 * S, 0],
    [fairleadPos[0], fairleadPos[1], 0],
    0.024 * S,
    matIron,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );

  makeStrutBetween(
    'rope_haul_top',
    [leadX, L.upperBlockY + L.rGroove + L.rRope * 0.3, 0],
    [fairleadPos[0], fairleadPos[1] + 0.045 * S, 0],
    L.rRope,
    matRope,
    { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );

  // 5. Optional Side Winch Drum & Ratchet Mechanism (`hasWinchDrum`) OR Hand-Hauled Rope Cleat
  if (hasWinchDrum) {
    const winchMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.24 * S, 0.38 * S, 0.016 * S, 2, smooth));
    const winchMount = markNamedPart(makeMesh('winch_leg_bracket', winchMountGeo, matFrame));
    winchMount.position.set(-L.legHalfSpanX, L.winchY, 0);
    animGroup.add(winchMount);
    winchMountGeo.dispose();

    const winchPivot = markNamedPart(mountPivotAtLocal('winch_pivot', animGroup, [L.winchX, L.winchY, 0], {
      role: 'winch_drum',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] },
      idleMotion: { spinRpm: 24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const drumGeo = makeLatheProfile([
      [0, -0.11 * S], [L.rDrum * 1.32, -0.11 * S], [L.rDrum * 1.32, -0.088 * S],
      [L.rDrum, -0.088 * S], [L.rDrum * 1.06, -0.06 * S], [L.rDrum * 0.96, -0.03 * S],
      [L.rDrum * 1.06, 0], [L.rDrum * 0.96, 0.03 * S], [L.rDrum * 1.06, 0.06 * S],
      [L.rDrum, 0.088 * S], [L.rDrum * 1.32, 0.088 * S], [L.rDrum * 1.32, 0.11 * S], [0, 0.11 * S]
    ], 18);
    drumGeo.rotateZ(Math.PI * 0.5);
    winchPivot.add(markNamedPart(makeMesh('winch_rope_drum', drumGeo, matRope)));
    drumGeo.dispose();

    const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      makeCogPoints(12, 0.128 * S, 0.102 * S, 0.45),
      0.028 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }
    ));
    const ratchet = makeMesh('winch_ratchet_gear', ratchetGeo, matSheave);
    ratchet.position.set(0.125 * S, 0, 0);
    winchPivot.add(ratchet);
    ratchetGeo.dispose();

    const crankArm = makeMesh('winch_crank_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.24 * S, 0.044 * S, 0.008 * S, 1, 2.8)), matIron);
    crankArm.position.set(-0.145 * S, 0.095 * S, 0);
    const crankGrip = makeMesh('winch_crank_handle', makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.028 * S, 0.06 * S], [0.024 * S, 0.13 * S], [0, 0.13 * S]
    ], 12), matRubber);
    crankGrip.rotation.z = Math.PI * 0.5;
    crankGrip.position.set(-0.155 * S, 0.195 * S, 0);
    winchPivot.add(crankArm, crankGrip);

    makeStrutBetween(
      'rope_haul_to_winch',
      [fairleadPos[0], fairleadPos[1], 0],
      [L.winchX, L.winchY + L.rDrum, 0],
      L.rRope,
      matRope,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
  } else {
    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.20 * S, 0.065 * S, 0.012 * S, 2, smooth));
    const cleat = markNamedPart(makeMesh('gantry_rope_cleat', cleatGeo, matIron));
    cleat.position.set(-L.legHalfSpanX + 0.075 * S, 0.86 * S, 0);
    animGroup.add(cleat);
    cleatGeo.dispose();

    makeStrutBetween(
      'rope_haul_to_cleat',
      [fairleadPos[0], fairleadPos[1], 0],
      [-L.legHalfSpanX + 0.08 * S, 0.86 * S, 0],
      L.rRope,
      matRope,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );

    const coilGeo = new THREE.TorusGeometry(0.11 * S, 0.032 * S, 10, 18);
    coilGeo.rotateX(Math.PI * 0.5);
    const ropeCoil = markNamedPart(makeMesh('skid_rope_coil', coilGeo, matRope));
    ropeCoil.position.set(-L.legHalfSpanX + 0.04 * S, L.padH + L.skidH + 0.026 * S, 0);
    animGroup.add(ropeCoil);
    coilGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('hook_load', hoistSlideOffset, [0, -0.385 * S, 0.015 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('port_a', animGroup, [L.legHalfSpanX + L.skidW * 0.55, L.padH + L.skidH * 0.5, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [-L.legHalfSpanX - L.skidW * 0.55, L.padH + L.skidH * 0.5, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider([beamWeb, collarMesh], {
    name: 'col_gantry_top_beam',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(animGroup, {
    name: 'col_pulley_assembly',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}