// Asset: liquid_fuel_tank | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Horizontal Pressurized Fuel Vessel

export const meta = {
  id: 'liquid_fuel_tank',
  name: 'Liquid Fuel Tank',
  pack: 'factory_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'liquid_storage', 'customizable_colorway'],
  sceneTags: ['fuel', 'tank', 'liquid', 'factory', 'industrial', 'machinery', 'storage', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left flanged intake pipe port (standard 0.25m OD flange)',
    port_b: 'Right flanged discharge pipe port (standard 0.25m OD flange)',
    top_stack: 'Top service manway deck mount for telemetry pods or relief vents'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_amber',
      options: ['hazard_amber', 'cryo_white', 'olive_depot']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tankLength: {
      type: 'number',
      group: 'proportion',
      default: 2.10,
      min: 1.50,
      max: 2.80,
      step: 0.10
    },
    ringCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasServiceLadder: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Hazard Amber Fuel Tank',
      values: { colorway: 'hazard_amber', accentColor: '', tankLength: 2.10, ringCount: 3, hasServiceLadder: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Depot Reserve',
      values: { colorway: 'olive_depot', accentColor: '', tankLength: 1.50, ringCount: 2, hasServiceLadder: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Cryo Storage Vessel',
      values: { colorway: 'cryo_white', accentColor: '', tankLength: 2.80, ringCount: 4, hasServiceLadder: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Active Fuel Cell',
      values: { colorway: 'hazard_amber', accentColor: '#00E5FF', tankLength: 2.20, ringCount: 3, hasServiceLadder: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Streamlined Cryo Barrel',
      values: { colorway: 'cryo_white', accentColor: '#FF9E2C', tankLength: 2.40, ringCount: 4, hasServiceLadder: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'industrial_fuel_pump',
    'flanged_transfer_pipe',
    'pressure_manifold_valve',
    'hazard_spill_pallet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeCogPoints, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_amber', 'cryo_white', 'olive_depot'], 'hazard_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tankLength = clamp(options.tankLength, 1.50, 2.80, 2.10);
  const ringCount = clampInt(options.ringCount, 2, 4, 3);
  const hasServiceLadder = options.hasServiceLadder !== undefined ? Boolean(options.hasServiceLadder) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, tankLength, ringCount, hasServiceLadder, nightMode, scale: scaleVal
  });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    hazard_amber: { tank: '#D98B2B', frame: '#3A414A', brass: '#D4A24C', valve: '#C93B4B', base: '#4A505A', liquid: '#FF9E2C', beacon: '#FF9E2C' },
    cryo_white:   { tank: '#D8E2EC', frame: '#323A46', brass: '#B8C4D0', valve: '#2F6FD6', base: '#464D58', liquid: '#00E5FF', beacon: '#00E5FF' },
    olive_depot:  { tank: '#5A6B4A', frame: '#2E343C', brass: '#C49A48', valve: '#C93B4B', base: '#44494E', liquid: '#FF9E2C', beacon: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_amber;
  const glowHex = resolveHex(accentColor, pal.beacon);
  const liquidHex = resolveHex(accentColor, pal.liquid);

  const S = scaleVal;
  const rTank = 0.56 * S;
  const domeLen = 0.28 * S;
  const totalTankLen = tankLength * S;
  const cylLen = Math.max(0.75 * S, totalTankLen - domeLen * 2);
  const cylHalfLen = cylLen * 0.5;
  const tankHalfLen = cylHalfLen + domeLen;
  const bundW = totalTankLen + 0.34 * S;
  const bundH = 0.16 * S;
  const bundD = rTank * 2 + 0.42 * S;
  const bundFloorY = bundH - 0.055 * S;
  const tankY = bundH + 0.24 * S + rTank;
  const tankTopY = tankY + rTank;
  const saddleX = cylHalfLen * 0.62;
  const portY = bundH + 0.34 * S;
  const portTipX = tankHalfLen + 0.20 * S;
  const manifoldX = cylHalfLen * 0.42;
  const manifoldZ = rTank + 0.10 * S;
  const sightX = -cylHalfLen * 0.42;
  const rValve = 0.14 * S;
  const rGauge = 0.088 * S;
  const rSpinner = 0.13 * S;
  const rSight = 0.044 * S;

  const L = strictLayout({
    S, rTank, domeLen, totalTankLen, cylLen, cylHalfLen, tankHalfLen,
    bundW, bundH, bundD, bundFloorY, tankY, tankTopY, saddleX,
    portY, portTipX, manifoldX, manifoldZ, sightX,
    rValve, rGauge, rSpinner, rSight
  });

  const matBase = makeMat('mat_tank_concrete', 'stone_mineral', {
    color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matTank = makeMat('mat_tank_shell', 'primary_surface', {
    color: pal.tank, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.28,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matFrame = makeMat('mat_tank_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_tank_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matValve = makeMat('mat_tank_valve', 'metal_hardware', {
    color: pal.valve, roughness: 0.28, metalness: 0.48, hdrMetalness: 0.78, aoAxis: 'radial_z'
  });
  const matSpinner = makeMat('mat_tank_spinner', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matGlass = makeMat('mat_tank_glass', 'glass_clear', {
    color: '#A8E2F8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matLiquid = makeMat('mat_tank_liquid', 'emissive_core', {
    color: liquidHex, roughness: 0.14, metalness: 0.08,
    emissive: liquidHex, emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: liquidHex, dayEmissiveIntensity: 0.22,
    nightEmissive: liquidHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  const matBeacon = makeMat('mat_tank_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matPlacard = makeCanvasDecal('mat_tank_placard', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E8A828';
    for (let i = -h; i < w + h; i += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0); ctx2d.lineTo(i + 22, 0);
      ctx2d.lineTo(i - 22, 34); ctx2d.lineTo(i - 44, 34);
      ctx2d.closePath(); ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(i, h - 34); ctx2d.lineTo(i + 22, h - 34);
      ctx2d.lineTo(i - 22, h); ctx2d.lineTo(i - 44, h);
      ctx2d.closePath(); ctx2d.fill();
    }
    ctx2d.strokeStyle = '#E8A828';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 42, w - 20, h - 84);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.moveTo(86, 62); ctx2d.lineTo(132, 128); ctx2d.lineTo(86, 194); ctx2d.lineTo(40, 128);
    ctx2d.closePath(); ctx2d.fill();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 4;
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FLAMMABLE', 156, 106, w - 180);
    ctx2d.fillStyle = '#E8A828';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.fillText('LIQUID FUEL · 04', 156, 158, w - 180);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.12 });

  const matGauge = makeCanvasDecal('mat_tank_gauge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.80, Math.PI * 1.65); ctx2d.stroke();
    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 1.68, Math.PI * 2.20); ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.45);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2); ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
    const gHex = rHex(applied.accentColor, p.beacon);
    const lHex = rHex(applied.accentColor, p.liquid);
    if (matByName.mat_tank_concrete) matByName.mat_tank_concrete.color.set(p.base);
    if (matByName.mat_tank_shell) matByName.mat_tank_shell.color.set(p.tank);
    if (matByName.mat_tank_frame) matByName.mat_tank_frame.color.set(p.frame);
    if (matByName.mat_tank_brass) matByName.mat_tank_brass.color.set(p.brass);
    if (matByName.mat_tank_valve) matByName.mat_tank_valve.color.set(p.valve);
    if (matByName.mat_tank_spinner) matByName.mat_tank_spinner.color.set(p.brass);
    if (matByName.mat_tank_liquid) {
      matByName.mat_tank_liquid.color.set(lHex);
      setDayEmissive(matByName.mat_tank_liquid, lHex, 0.22);
      setNightEmissive(matByName.mat_tank_liquid, lHex, 1.25);
    }
    if (matByName.mat_tank_beacon) {
      matByName.mat_tank_beacon.color.set(gHex);
      setDayEmissive(matByName.mat_tank_beacon, gHex, 0.28);
      setNightEmissive(matByName.mat_tank_beacon, gHex, 1.55);
    }
    if (matByName.mat_tank_gauge) {
      setDayEmissive(matByName.mat_tank_gauge, gHex, 0.20);
      setNightEmissive(matByName.mat_tank_gauge, gHex, 1.15);
    }
  });

  // 1. Concrete Spill-Containment Bund Base
  const bundGeo = makeRecessedPanel(L.bundW, L.bundH, L.bundD, 0.11 * S, 0.058 * S, 0.022 * S, { upAxis: '+y' });
  const bundMesh = markNamedPart(makeMesh('tank_bund_base', bundGeo, matBase));
  bundMesh.position.set(0, L.bundH * 0.5, 0);
  animGroup.add(bundMesh);
  bundGeo.dispose();

  const cornerPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.032 * S, 0.12 * S, 0.008 * S, 1, 2.6));
  const anchorBoltGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.028 * S], [0, 0.034 * S]], 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pad = makeMesh(`bund_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPadGeo, matFrame);
      pad.position.set(sx * (L.bundW * 0.5 - 0.075 * S), L.bundH + 0.008 * S, sz * (L.bundD * 0.5 - 0.075 * S));
      animGroup.add(pad);
      const bolt = makeMesh(`bund_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matBrass);
      bolt.position.set(sx * (L.bundW * 0.5 - 0.075 * S), L.bundH + 0.020 * S, sz * (L.bundD * 0.5 - 0.075 * S));
      animGroup.add(bolt);
    }
  }
  cornerPadGeo.dispose();

  // 2. Twin Sculpted Cradle Saddles
  const saddlePts = [];
  const saddleHalfW = L.rTank * 0.88;
  const saddleBotY = L.bundFloorY - 0.015 * S;
  const saddleTopArcY = L.tankY - L.rTank * 0.26;
  saddlePts.push([-saddleHalfW, saddleBotY], [saddleHalfW, saddleBotY], [saddleHalfW * 0.94, saddleTopArcY]);
  const arcSteps = 10;
  for (let i = 0; i <= arcSteps; i++) {
    const a = -0.26 + (Math.PI + 0.52) * (i / arcSteps);
    const px = Math.cos(a) * (L.rTank - 0.014 * S);
    const py = L.tankY - Math.sin(a) * (L.rTank - 0.014 * S);
    if (py <= saddleTopArcY + 0.02 * S) saddlePts.push([px, py]);
  }
  saddlePts.push([-saddleHalfW * 0.94, saddleTopArcY]);

  const saddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(saddlePts, 0.16 * S, 0.016 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1
  }));
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, 0.045 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'r' : 'l';
    const saddle = markNamedPart(makeMesh(`tank_saddle_${sTag}`, saddleGeo, matFrame));
    saddle.position.set(sx * L.saddleX, 0, 0);
    animGroup.add(saddle);
    for (const sz of [-1, 1]) {
      const gusset = makeMesh(`tank_saddle_gusset_${sTag}_${sz > 0 ? 'f' : 'b'}`, gussetGeo, matFrame);
      gusset.position.set(sx * L.saddleX, L.bundFloorY + 0.11 * S, sz * (L.rTank * 0.66));
      animGroup.add(gusset);
    }
  }
  saddleGeo.dispose();
  gussetGeo.dispose();

  // 3. Horizontal Pressurized Cylindrical Tank Vessel (Watertight Lathe Profile)
  const vesselPairs = [[0, -L.tankHalfLen]];
  const capSteps = 7;
  for (let i = 1; i <= capSteps; i++) {
    const t = i / capSteps;
    const ang = t * Math.PI * 0.5;
    vesselPairs.push([Math.sin(ang) * L.rTank, -L.cylHalfLen - Math.cos(ang) * L.domeLen]);
  }
  vesselPairs.push([L.rTank, -L.cylHalfLen + 0.04 * S], [L.rTank, L.cylHalfLen - 0.04 * S]);
  for (let i = 0; i < capSteps; i++) {
    const t = i / capSteps;
    const ang = t * Math.PI * 0.5;
    vesselPairs.push([Math.cos(ang) * L.rTank, L.cylHalfLen + Math.sin(ang) * L.domeLen]);
  }
  vesselPairs.push([0, L.tankHalfLen]);

  const vesselGeo = makeLatheProfile(vesselPairs, 28, null, 28);
  const vesselMesh = markNamedPart(makeMesh('tank_vessel_body', vesselGeo, matTank));
  vesselMesh.rotation.z = -Math.PI * 0.5;
  vesselMesh.position.set(0, L.tankY, 0);
  animGroup.add(vesselMesh);
  vesselGeo.dispose();

  // 4. Circumferential Stiffener Rings (Structure Knob: ringCount)
  const ringProfile = [
    [L.rTank - 0.014 * S, -0.048 * S],
    [L.rTank + 0.036 * S, -0.042 * S],
    [L.rTank + 0.042 * S, -0.022 * S],
    [L.rTank + 0.042 * S, 0.022 * S],
    [L.rTank + 0.036 * S, 0.042 * S],
    [L.rTank - 0.014 * S, 0.048 * S]
  ];
  const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile(ringProfile, 26, null, 24));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 6, 6);
  for (let i = 0; i < ringCount; i++) {
    const u = ringCount === 1 ? 0 : -1 + (2 * i) / (ringCount - 1);
    const rx = u * (L.cylHalfLen * 0.78);
    const ring = markNamedPart(makeMesh(`tank_stiffener_ring_${i + 1}`, ringGeo, matFrame));
    ring.rotation.z = -Math.PI * 0.5;
    ring.position.set(rx, L.tankY, 0);
    animGroup.add(ring);
    for (let r = 0; r < 6; r++) {
      const ang = (r / 6) * Math.PI * 2 + 0.3;
      const riv = makeMesh(`tank_ring_${i + 1}_rivet_${r + 1}`, rivetGeo, matBrass);
      riv.position.set(rx, L.tankY + Math.cos(ang) * (L.rTank + 0.040 * S), Math.sin(ang) * (L.rTank + 0.040 * S));
      animGroup.add(riv);
    }
  }
  ringGeo.dispose();
  rivetGeo.dispose();

  // 5. Front Hazard Placard Plate + Decal
  const placardPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.30 * S, 0.046 * S, 0.010 * S, 1, 2.6));
  const placardPlate = markNamedPart(makeMesh('tank_hazard_placard', placardPlateGeo, matFrame));
  placardPlate.position.set(0, L.tankY + 0.02 * S, L.rTank + 0.014 * S);
  animGroup.add(placardPlate);
  placardPlateGeo.dispose();

  mountSurfaceDecal('tank_hazard_decal', placardPlate, matPlacard, [0.52 * S, 0.25 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 6. Front-Left Sight-Glass Liquid Level Column
  const sightTopY = L.tankY + 0.28 * S;
  const sightBotY = L.tankY - 0.28 * S;
  const sightZ = L.rTank + 0.11 * S;
  const elbowGeo = makeLatheProfile([
    [0, -0.045 * S], [0.068 * S, -0.045 * S], [0.068 * S, 0.045 * S], [0, 0.045 * S]
  ], 12);
  for (const [tag, sy] of [['top', sightTopY], ['bot', sightBotY]]) {
    const cap = makeMesh(`tank_sight_cap_${tag}`, elbowGeo, matBrass);
    cap.position.set(L.sightX, sy, sightZ);
    animGroup.add(cap);
    makeStrutBetween(`tank_sight_neck_${tag}`, [L.sightX, sy, L.rTank - 0.04 * S], [L.sightX, sy, sightZ], 0.032 * S, matFrame, { parent: animGroup });
  }
  elbowGeo.dispose();

  const liquidH = (sightTopY - sightBotY) * 0.72;
  const liquidGeo = makeLatheProfile([[0, 0], [L.rSight * 0.76, 0], [L.rSight * 0.76, liquidH], [0, liquidH]], 12);
  const liquidMesh = markNamedPart(makeMesh('tank_sight_liquid', liquidGeo, matLiquid, false));
  liquidMesh.position.set(L.sightX, sightBotY + 0.02 * S, sightZ);
  animGroup.add(liquidMesh);
  liquidGeo.dispose();

  const glassGeo = makeLatheProfile([[0, sightBotY], [L.rSight, sightBotY], [L.rSight, sightTopY], [0, sightTopY]], 14);
  const glassMesh = markNamedPart(makeMesh('tank_sight_glass', glassGeo, matGlass, false));
  glassMesh.position.set(L.sightX, 0, sightZ);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(`tank_sight_guard_${sx > 0 ? 'r' : 'l'}`,
      [L.sightX + sx * (L.rSight + 0.018 * S), sightBotY, sightZ + 0.012 * S],
      [L.sightX + sx * (L.rSight + 0.018 * S), sightTopY, sightZ + 0.012 * S],
      0.009 * S, matFrame, { parent: animGroup });
  }

  // 7. Front-Right Control Manifold, Circular Pressure Gauge & Hero Rotary Valve Wheel
  const manifoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.34 * S, 0.22 * S, 0.024 * S, 2, 2.6));
  const manifoldMesh = markNamedPart(makeMesh('tank_control_manifold', manifoldGeo, matFrame));
  manifoldMesh.position.set(L.manifoldX, L.tankY - 0.06 * S, L.manifoldZ);
  animGroup.add(manifoldMesh);
  manifoldGeo.dispose();

  makeStrutBetween('tank_manifold_bridge', [L.manifoldX, L.tankY - 0.06 * S, L.rTank - 0.06 * S], [L.manifoldX, L.tankY - 0.06 * S, L.manifoldZ], 0.065 * S, matFrame, { parent: animGroup });

  const gaugeBodyGeo = makeLatheProfile([
    [0, 0], [L.rGauge * 1.06, 0], [L.rGauge * 1.06, 0.055 * S],
    [L.rGauge * 0.94, 0.064 * S], [0, 0.064 * S]
  ], 18);
  const gaugeBody = markNamedPart(makeMesh('tank_pressure_gauge_body', gaugeBodyGeo, matBrass));
  gaugeBody.rotation.x = Math.PI * 0.5;
  gaugeBody.position.set(L.manifoldX, L.tankY + 0.20 * S, L.manifoldZ + 0.01 * S);
  animGroup.add(gaugeBody);
  gaugeBodyGeo.dispose();

  makeStrutBetween('tank_gauge_stem', [L.manifoldX, L.tankY + 0.09 * S, L.manifoldZ + 0.03 * S], [L.manifoldX, L.tankY + 0.14 * S, L.manifoldZ + 0.03 * S], 0.022 * S, matBrass, { parent: animGroup });

  mountSurfaceDecal('tank_pressure_gauge_face', gaugeBody, matGauge, [L.rGauge * 1.66, L.rGauge * 1.66], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Hero Rotary Valve Handwheel (rotor_pivot, Z-axis spin, radial_z AO)
  const valveStemZ = L.manifoldZ + 0.16 * S;
  makeStrutBetween('tank_valve_stem', [L.manifoldX, L.tankY - 0.08 * S, L.manifoldZ + 0.06 * S], [L.manifoldX, L.tankY - 0.08 * S, valveStemZ], 0.026 * S, matBrass, { parent: animGroup });

  const valvePivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.manifoldX, L.tankY - 0.08 * S, valveStemZ], {
    role: 'valve_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));

  const rimGeo = new THREE.TorusGeometry(L.rValve, 0.022 * S, 8, 18);
  valvePivot.add(markNamedPart(makeMesh('tank_valve_rim', rimGeo, matValve)));
  rimGeo.dispose();

  const spokeGeo = makeRoundedBox(L.rValve * 1.88, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.6);
  const sp1 = makeMesh('tank_valve_spoke_1', spokeGeo, matValve);
  const sp2 = makeMesh('tank_valve_spoke_2', spokeGeo, matValve);
  sp2.rotation.z = Math.PI * 0.5;
  valvePivot.add(sp1, sp2);
  spokeGeo.dispose();

  const valveHubGeo = makeLatheProfile([[0, -0.028 * S], [0.042 * S, -0.028 * S], [0.042 * S, 0.032 * S], [0, 0.036 * S]], 8);
  valveHubGeo.rotateX(Math.PI * 0.5);
  valvePivot.add(makeMesh('tank_valve_hub', valveHubGeo, matBrass));
  valveHubGeo.dispose();

  // 8. Top Manway Dome, Secondary Rotary Flow Spinner (gear_pivot), Relief Vent & Status Beacon
  const manwayGeo = makeLatheProfile([
    [0, 0], [0.24 * S, 0], [0.24 * S, 0.09 * S], [0.27 * S, 0.09 * S],
    [0.27 * S, 0.14 * S], [0.22 * S, 0.17 * S], [0, 0.17 * S]
  ], 18);
  const manwayMesh = markNamedPart(makeMesh('tank_top_manway', manwayGeo, matFrame));
  manwayMesh.position.set(0, L.tankTopY - 0.035 * S, 0);
  animGroup.add(manwayMesh);
  manwayGeo.dispose();

  for (let b = 0; b < 6; b++) {
    const a = (b / 6) * Math.PI * 2;
    const mBolt = makeMesh(`tank_manway_bolt_${b + 1}`, anchorBoltGeo, matBrass);
    mBolt.position.set(Math.cos(a) * 0.235 * S, L.tankTopY + 0.105 * S, Math.sin(a) * 0.235 * S);
    animGroup.add(mBolt);
  }

  // Secondary Rotary Flow Regulator Spinner (gear_pivot, Y-axis spin, radial_y AO)
  const spinnerX = L.cylHalfLen * 0.52;
  const spinnerBaseGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.14 * S], [0.07 * S, 0.18 * S], [0, 0.18 * S]], 12);
  const spinnerBase = makeMesh('tank_regulator_base', spinnerBaseGeo, matFrame);
  spinnerBase.position.set(spinnerX, L.tankTopY - 0.035 * S, 0);
  animGroup.add(spinnerBase);
  spinnerBaseGeo.dispose();

  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [spinnerX, L.tankTopY + 0.17 * S, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(8, L.rSpinner, L.rSpinner * 0.72, 0.44), 0.048 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }));
  gearPivot.add(markNamedPart(makeMesh('tank_regulator_rotor', cogGeo, matSpinner)));
  cogGeo.dispose();

  // Asymmetric Top Pressure-Relief Goose-Neck Vent & Status Beacon
  const ventX = -L.cylHalfLen * 0.54;
  const ventGeo = makeTaperedTube([
    [ventX, L.tankTopY - 0.03 * S, -0.06 * S],
    [ventX, L.tankTopY + 0.22 * S, -0.06 * S],
    [ventX - 0.09 * S, L.tankTopY + 0.28 * S, -0.06 * S],
    [ventX - 0.15 * S, L.tankTopY + 0.20 * S, -0.06 * S]
  ], [0.042 * S, 0.038 * S, 0.034 * S, 0.038 * S], 14, 10, { capEnds: true });
  animGroup.add(markNamedPart(makeMesh('tank_relief_vent', ventGeo, matBrass)));
  ventGeo.dispose();

  const beaconX = -L.cylHalfLen * 0.34;
  const beaconPedGeo = makeLatheProfile([[0, 0], [0.072 * S, 0], [0.062 * S, 0.12 * S], [0.052 * S, 0.14 * S], [0, 0.14 * S]], 10);
  const beaconPed = makeMesh('tank_beacon_pedestal', beaconPedGeo, matFrame);
  beaconPed.position.set(beaconX, L.tankTopY - 0.03 * S, 0.14 * S);
  animGroup.add(beaconPed);
  beaconPedGeo.dispose();

  const beaconDome = markNamedPart(makeMesh('tank_status_beacon', new THREE.SphereGeometry(0.058 * S, 10, 8), matBeacon, false));
  beaconDome.position.set(beaconX, L.tankTopY + 0.15 * S, 0.14 * S);
  animGroup.add(beaconDome);

  // 9. Left & Right Standard Flanged Transfer Pipe Ports (port_a, port_b)
  const flangeGeo = makeLatheProfile([
    [0, 0], [0.125 * S, 0], [0.125 * S, 0.14 * S],
    [0.165 * S, 0.14 * S], [0.165 * S, 0.19 * S], [0, 0.19 * S]
  ], 16);
  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'a' : 'b';
    const portX = sgn * (L.tankHalfLen - 0.04 * S);
    const portNozzle = markNamedPart(makeMesh(`tank_pipe_port_${tag}`, flangeGeo, matFrame));
    portNozzle.rotation.z = -sgn * Math.PI * 0.5;
    portNozzle.position.set(portX, L.portY, 0);
    animGroup.add(portNozzle);
    makeStrutBetween(`tank_port_riser_${tag}`, [sgn * (L.tankHalfLen - 0.18 * S), L.tankY - 0.12 * S, 0], [portX + sgn * 0.04 * S, L.portY, 0], 0.068 * S, matFrame, { parent: animGroup });
    const collar = makeMesh(`tank_port_collar_${tag}`, anchorBoltGeo, matBrass);
    collar.rotation.z = -sgn * Math.PI * 0.5;
    collar.position.set(portX + sgn * 0.15 * S, L.portY + 0.135 * S, 0);
    animGroup.add(collar);
  }
  flangeGeo.dispose();

  // 10. Rear Transfer Header Pipe & Inspection Plate (back_34 Polish)
  const rearZ = -(L.rTank + 0.09 * S);
  const headerGeo = makeTaperedTube([
    [-L.cylHalfLen * 0.72, L.tankY - 0.14 * S, -L.rTank + 0.04 * S],
    [-L.cylHalfLen * 0.72, L.tankY - 0.14 * S, rearZ],
    [L.cylHalfLen * 0.72, L.tankY - 0.14 * S, rearZ],
    [L.cylHalfLen * 0.72, L.tankY - 0.14 * S, -L.rTank + 0.04 * S]
  ], 0.042 * S, 18, 10, { capEnds: true });
  animGroup.add(markNamedPart(makeMesh('tank_rear_header_pipe', headerGeo, matBrass)));
  headerGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(`tank_rear_support_${sx > 0 ? 'r' : 'l'}`,
      [sx * L.cylHalfLen * 0.48, L.bundFloorY - 0.01 * S, rearZ],
      [sx * L.cylHalfLen * 0.48, L.tankY - 0.14 * S, rearZ],
      0.022 * S, matFrame, { parent: animGroup });
  }

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.24 * S, 0.045 * S, 0.010 * S, 1, 2.6));
  const rearPlate = makeMesh('tank_rear_inspection_plate', rearPlateGeo, matFrame);
  rearPlate.position.set(0, L.tankY + 0.06 * S, -(L.rTank + 0.012 * S));
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  // 11. Optional Maintenance Ladder & Top Service Catwalk (Structure Knob: hasServiceLadder)
  if (hasServiceLadder) {
    const ladderX = -L.cylHalfLen * 0.02;
    const ladderZ = -(L.rTank + 0.17 * S);
    const railHalfW = 0.15 * S;
    const ladderTopY = L.tankTopY + 0.18 * S;
    for (const sx of [-1, 1]) {
      const rx = ladderX + sx * railHalfW;
      makeStrutBetween(`tank_ladder_rail_${sx > 0 ? 'r' : 'l'}`,
        [rx, L.bundH - 0.01 * S, ladderZ],
        [rx, ladderTopY, ladderZ],
        0.016 * S, matBrass, { parent: animGroup });
      makeStrutBetween(`tank_ladder_tie_${sx > 0 ? 'r' : 'l'}`,
        [rx, L.tankY + 0.18 * S, -(L.rTank - 0.02 * S)],
        [rx, L.tankY + 0.18 * S, ladderZ],
        0.013 * S, matFrame, { parent: animGroup });
    }
    const rungCount = 6;
    for (let r = 0; r < rungCount; r++) {
      const ry = L.bundH + 0.16 * S + r * ((ladderTopY - L.bundH - 0.26 * S) / (rungCount - 1));
      makeStrutBetween(`tank_ladder_rung_${r + 1}`,
        [ladderX - railHalfW, ry, ladderZ],
        [ladderX + railHalfW, ry, ladderZ],
        0.012 * S, matFrame, { parent: animGroup });
    }

    const catwalkGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cylLen * 0.56, 0.036 * S, 0.26 * S, 0.008 * S, 1, 2.6));
    const catwalk = markNamedPart(makeMesh('tank_top_catwalk', catwalkGeo, matFrame));
    catwalk.position.set(0, L.tankTopY + 0.04 * S, -0.24 * S);
    animGroup.add(catwalk);
    catwalkGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(`tank_catwalk_brace_${sx > 0 ? 'r' : 'l'}`,
        [sx * L.cylLen * 0.22, L.tankTopY - 0.06 * S, -0.18 * S],
        [sx * L.cylLen * 0.22, L.tankTopY + 0.04 * S, -0.30 * S],
        0.016 * S, matFrame, { parent: animGroup });
    }
  }

  anchorBoltGeo.dispose();

  // 12. Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [-L.portTipX, L.portY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.portTipX, L.portY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_stack', animGroup, [0, L.tankTopY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(bundMesh, { name: 'col_tank_bund', type: 'box', parentNode: animGroup, layer: 'mechanism' });
  addAutoCollider(vesselMesh, { name: 'col_tank_vessel', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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