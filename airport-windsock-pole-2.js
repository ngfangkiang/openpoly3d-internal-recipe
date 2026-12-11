// Asset: airport_windsock_pole | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
  id: 'airport_windsock_pole',
  name: 'Airport Windsock Pole',
  pack: 'airport_port',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'wind_indicator', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['airport', 'windsock', 'runway', 'aviation', 'beacon', 'pole', 'machinery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left electrical conduit flange at base pedestal for runway lighting power',
    port_b: 'Right telemetry conduit flange at base pedestal for airfield weather bus',
    vfx_beacon: 'Top aviation obstruction beacon dome for night strobe VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'icao_orange',
      options: ['icao_orange', 'coastal_heliport', 'arctic_airfield']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mastHeight: {
      type: 'number',
      group: 'proportion',
      default: 4.2,
      min: 3.2,
      max: 5.4,
      step: 0.2
    },
    hasAnemometer: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    windStrength: {
      type: 'number',
      group: 'state',
      default: 0.75,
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
      min: 0.85,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'ICAO Runway Standard',
      values: { colorway: 'icao_orange', accentColor: '', mastHeight: 4.2, hasAnemometer: true, windStrength: 0.75, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Helipad Pole',
      values: { colorway: 'coastal_heliport', accentColor: '', mastHeight: 3.2, hasAnemometer: false, windStrength: 0.25, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Arctic Airfield Mast',
      values: { colorway: 'arctic_airfield', accentColor: '', mastHeight: 5.4, hasAnemometer: true, windStrength: 1.0, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Illuminated Runway',
      values: { colorway: 'icao_orange', accentColor: '#FF3B30', mastHeight: 4.4, hasAnemometer: true, windStrength: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Coastal Windsock',
      values: { colorway: 'coastal_heliport', accentColor: '#FF9E2C', mastHeight: 3.8, hasAnemometer: false, windStrength: 0.9, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'airport_runway_edge_light',
    'airport_radar_tower',
    'airport_baggage_tug',
    'airport_fuel_hydrant_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['icao_orange', 'coastal_heliport', 'arctic_airfield'], 'icao_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mastHeight = clamp(options.mastHeight, 3.2, 5.4, 4.2);
  const hasAnemometer = options.hasAnemometer !== undefined ? Boolean(options.hasAnemometer) : true;
  const windStrength = clamp(options.windStrength, 0.0, 1.0, 0.75);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, mastHeight, hasAnemometer, windStrength, nightMode, scale: S });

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
    icao_orange:      { sockA: '#F25C19', sockB: '#EEF2F6', mast: '#DCE4EC', steel: '#B8C4D0', dark: '#3A414A', concrete: '#7A828E', curb: '#E6A82E', beacon: '#FF3B30' },
    coastal_heliport: { sockA: '#F59E0B', sockB: '#FFF6E5', mast: '#CBD5E1', steel: '#94A3B8', dark: '#2E3A4A', concrete: '#717B87', curb: '#F25C19', beacon: '#FF9E2C' },
    arctic_airfield:  { sockA: '#D9383A', sockB: '#F4F8FC', mast: '#E2E8F0', steel: '#B4C2D0', dark: '#333C48', concrete: '#8A94A0', curb: '#D9383A', beacon: '#FF2D55' }
  };
  const pal = PALETTES[colorway] || PALETTES.icao_orange;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const floodHex = '#FFF2CC';

  const plinthH = 0.22 * S;
  const rPlinth = 0.58 * S;
  const basePlateH = 0.055 * S;
  const basePlateY = plinthH + basePlateH;
  const mastTopY = mastHeight * S;
  const rMastBot = 0.088 * S;
  const rMastTop = 0.056 * S;
  const swivelY = mastTopY - 0.16 * S;
  const rThroat = 0.24 * S;
  const rTail = 0.095 * S;
  const sockLen = 1.38 * S;
  const throatZ = 0.34 * S;
  const boxY = Math.min(1.18 * S, mastTopY * 0.36);
  const anemY = mastTopY - 1.48 * S;
  const droopRad = (1.0 - windStrength) * 0.68 + 0.04;

  const L = strictLayout({
    S, plinthH, rPlinth, basePlateH, basePlateY, mastTopY,
    rMastBot, rMastTop, swivelY, rThroat, rTail, sockLen,
    throatZ, boxY, anemY, droopRad, hasAnemometer
  });

  const matConcrete = makeMat('mat_windsock_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matCurb = makeMat('mat_windsock_curb', 'secondary_trim', {
    color: pal.curb, roughness: 0.62, metalness: 0.04
  });
  const matMast = makeMat('mat_windsock_mast', 'primary_surface', {
    color: pal.mast, roughness: 0.42, metalness: 0.26, hdrMetalness: 0.52
  });
  const matSteel = makeMat('mat_windsock_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matRotor = makeMat('mat_windsock_rotor', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matDark = makeMat('mat_windsock_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.48, metalness: 0.40, hdrMetalness: 0.70, microKind: 'panel_lines'
  });
  const matSockA = makeMat('mat_windsock_fabric_a', 'cloth_accent', {
    color: pal.sockA, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matSockB = makeMat('mat_windsock_fabric_b', 'cloth_accent', {
    color: pal.sockB, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matInner = makeMat('mat_windsock_inner', 'secondary_trim', {
    color: '#252A32', roughness: 0.92, metalness: 0.02
  });
  const matGlass = makeMat('mat_windsock_glass', 'glass_clear', {
    color: '#FFD2CC', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matBeacon = makeMat('mat_windsock_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.85 : 0.28,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.28,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matFlood = makeMat('mat_windsock_flood', 'emissive_core', {
    color: floodHex, roughness: 0.16, metalness: 0.08,
    emissive: floodHex, emissiveIntensity: nightMode ? 1.55 : 0.10,
    dayEmissive: floodHex, dayEmissiveIntensity: 0.10,
    nightEmissive: floodHex, nightEmissiveIntensity: 1.55
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.icao_orange;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_windsock_concrete) matByName.mat_windsock_concrete.color.set(p.concrete);
    if (matByName.mat_windsock_curb) matByName.mat_windsock_curb.color.set(p.curb);
    if (matByName.mat_windsock_mast) matByName.mat_windsock_mast.color.set(p.mast);
    if (matByName.mat_windsock_steel) matByName.mat_windsock_steel.color.set(p.steel);
    if (matByName.mat_windsock_rotor) matByName.mat_windsock_rotor.color.set(p.steel);
    if (matByName.mat_windsock_dark) matByName.mat_windsock_dark.color.set(p.dark);
    if (matByName.mat_windsock_fabric_a) matByName.mat_windsock_fabric_a.color.set(p.sockA);
    if (matByName.mat_windsock_fabric_b) matByName.mat_windsock_fabric_b.color.set(p.sockB);
    if (matByName.mat_windsock_beacon) {
      matByName.mat_windsock_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_windsock_beacon, bHex, 0.28);
      setNightEmissive(matByName.mat_windsock_beacon, bHex, 1.85);
    }
    if (matByName.mat_windsock_flood) {
      setDayEmissive(matByName.mat_windsock_flood, floodHex, 0.10);
      setNightEmissive(matByName.mat_windsock_flood, floodHex, 1.55);
    }
  });

  const baseGroup = animGroup;

  // 1. Concrete Foundation Plinth, Hazard Curb & Flanged Steel Pedestal
  const plinthPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    plinthPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
  }
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plinthPts, L.plinthH, 0.022 * S, {
    axis: 'y', cornerRadius: 0.03 * S, bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('windsock_concrete_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  baseGroup.add(plinthMesh);
  plinthGeo.dispose();

  const curbGeo = makeLatheProfile([
    [0, 0], [L.rPlinth * 0.86, 0], [L.rPlinth * 0.86, 0.024 * S], [L.rPlinth * 0.78, 0.036 * S], [0, 0.036 * S]
  ], 8);
  const curbMesh = makeMesh('windsock_hazard_curb', curbGeo, matCurb);
  curbMesh.rotation.y = Math.PI / 8;
  curbMesh.position.set(0, L.plinthH - 0.008 * S, 0);
  baseGroup.add(curbMesh);
  curbGeo.dispose();

  const plateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.33 * S, 0], [0.33 * S, L.basePlateH * 0.65], [0.29 * S, L.basePlateH], [0, L.basePlateH]
  ], 16));
  const plateMesh = markNamedPart(makeMesh('windsock_base_plate', plateGeo, matDark));
  plateMesh.position.set(0, L.plinthH + 0.012 * S, 0);
  baseGroup.add(plateMesh);
  plateGeo.dispose();

  const boltGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.042 * S], [0.022 * S, 0.056 * S], [0, 0.056 * S]], 6);
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.19 * S, 0], [0.17 * S, 0.045 * S], [0.04 * S, 0.24 * S], [0, 0.24 * S]],
    0.026 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }
  ));
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const bolt = makeMesh(`windsock_anchor_bolt_${i + 1}`, boltGeo, matSteel);
    bolt.position.set(Math.cos(a) * 0.245 * S, L.plinthH + 0.052 * S, Math.sin(a) * 0.245 * S);
    baseGroup.add(bolt);

    const ga = (i / 4) * Math.PI * 2;
    const gusset = makeMesh(`windsock_base_gusset_${i + 1}`, gussetGeo, matDark);
    gusset.rotation.y = ga;
    gusset.position.set(Math.cos(ga) * (L.rMastBot * 0.85), L.basePlateY + 0.004 * S, -Math.sin(ga) * (L.rMastBot * 0.85));
    baseGroup.add(gusset);
  }
  boltGeo.dispose();
  gussetGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0.042 * S, 0], [0.092 * S, 0], [0.092 * S, 0.028 * S], [0.068 * S, 0.028 * S], [0.068 * S, 0.14 * S], [0.042 * S, 0.14 * S]
  ], 12);
  for (const sgn of [-1, 1]) {
    const flange = makeMesh(`windsock_conduit_port_${sgn > 0 ? 'r' : 'l'}`, flangeGeo, matDark);
    flange.rotation.z = -sgn * Math.PI * 0.5;
    flange.position.set(sgn * (L.rPlinth * 0.78), L.plinthH * 0.52, 0);
    baseGroup.add(flange);
  }
  flangeGeo.dispose();

  // 2. Tapered Mast, Frangible Tilt Hinge, Clamps & Rear Power Conduit
  const mastGeo = makeLatheProfile([
    [0, 0],
    [L.rMastBot, 0],
    [L.rMastBot * 0.94, (L.mastTopY - L.basePlateY) * 0.22],
    [L.rMastBot * 0.82, (L.mastTopY - L.basePlateY) * 0.56],
    [L.rMastTop * 1.06, (L.mastTopY - L.basePlateY) * 0.88],
    [L.rMastTop, L.mastTopY - L.basePlateY],
    [0, L.mastTopY - L.basePlateY]
  ], 16);
  const mastMesh = markNamedPart(makeMesh('windsock_main_mast', mastGeo, matMast));
  mastMesh.position.set(0, L.basePlateY - 0.01 * S, 0);
  baseGroup.add(mastMesh);
  mastGeo.dispose();

  const hingeCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.22 * S, 0.024 * S, 2, 2.5));
  const hingeCollar = markNamedPart(makeMesh('windsock_tilt_hinge', hingeCollarGeo, matDark));
  hingeCollar.position.set(0, L.basePlateY + 0.34 * S, 0);
  baseGroup.add(hingeCollar);
  hingeCollarGeo.dispose();

  const hingePinGeo = makeLatheProfile([[0, -0.145 * S], [0.026 * S, -0.145 * S], [0.026 * S, 0.145 * S], [0, 0.145 * S]], 10);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  const hingePin = makeMesh('windsock_hinge_pin', hingePinGeo, matSteel);
  hingePin.position.set(0, L.basePlateY + 0.34 * S, 0);
  baseGroup.add(hingePin);
  hingePinGeo.dispose();

  const clampGeo = makeLatheProfile([
    [0, 0], [0.105 * S, 0], [0.105 * S, 0.055 * S], [0, 0.055 * S]
  ], 14);
  for (const [idx, cy] of [[1, L.mastTopY * 0.45], [2, L.mastTopY * 0.72]]) {
    const clampRing = makeMesh(`windsock_mast_clamp_${idx}`, clampGeo, matDark);
    clampRing.position.set(0, cy, 0);
    baseGroup.add(clampRing);
  }
  clampGeo.dispose();

  const conduitGeo = makeTaperedTube(
    [[0, L.basePlateY + 0.04 * S, -L.rMastBot - 0.018 * S], [0, L.mastTopY * 0.5, -L.rMastBot * 0.90 - 0.018 * S], [0, L.mastTopY - 0.08 * S, -L.rMastTop - 0.016 * S]],
    0.018 * S, 10, 8
  );
  const conduitMesh = makeMesh('windsock_rear_conduit', conduitGeo, matDark);
  baseGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 3. Asymmetric Weatherproof Control Box & Aviation Telemetry Decal
  const boxX = L.rMastBot + 0.15 * S;
  const boxGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.24 * S, 0.36 * S, 0.22 * S, 0.028 * S, 0.022 * S, 0.014 * S, { upAxis: '+z' }));
  const controlBox = markNamedPart(makeMesh('windsock_control_box', boxGeo, matDark));
  controlBox.position.set(boxX, L.boxY, 0.04 * S);
  baseGroup.add(controlBox);
  boxGeo.dispose();

  for (const [bIdx, by] of [[1, L.boxY + 0.10 * S], [2, L.boxY - 0.10 * S]]) {
    const strap = makeStrutBetween(`windsock_box_strap_${bIdx}`, [0, by, 0], [boxX - 0.08 * S, by, 0.04 * S], 0.020 * S, matSteel, { embed: 0.02 * S });
    baseGroup.add(strap);
  }

  const boxLed = makeMesh('windsock_box_status_led', new THREE.SphereGeometry(0.018 * S, 8, 6), matBeacon, false);
  boxLed.position.set(boxX + 0.055 * S, L.boxY + 0.105 * S, 0.155 * S);
  baseGroup.add(boxLed);

  const matPanelDecal = makeCanvasDecal('mat_windsock_panel_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let sx = -h; sx < w + h; sx += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0); ctx2d.lineTo(sx + 18, 0); ctx2d.lineTo(sx - 6, 48); ctx2d.lineTo(sx - 24, 48);
      ctx2d.closePath(); ctx2d.fill();
    }
    ctx2d.strokeStyle = '#94A3B8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#EEF2F6';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('RWY 27L', w * 0.5, 118, w - 44);
    ctx2d.fillStyle = '#F25C19';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('WIND METER', w * 0.5, 162, w - 44);
    ctx2d.fillStyle = '#38BDF8';
    ctx2d.fillRect(36, 198, w - 72, 18);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('ICAO CAT-I', w * 0.5, 256, w - 44);
  }, { width: 256, height: 320, roughness: 0.36, metalness: 0.15, transparent: false });
  mountSurfaceDecal('windsock_panel_label', controlBox, matPanelDecal, [0.17 * S, 0.26 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.018 * S, surfaceOffset: 0.004 * S, parent: baseGroup
  });

  // 4. Optional Cross-Arm Anemometer (rotor_pivot) & Solar Telemetry Panel
  if (L.hasAnemometer) {
    const armHalfX = 0.52 * S;
    const crossCollarGeo = makeLatheProfile([[0, 0], [0.10 * S, 0], [0.10 * S, 0.09 * S], [0, 0.09 * S]], 12);
    const crossCollar = makeMesh('windsock_anem_collar', crossCollarGeo, matDark);
    crossCollar.position.set(0, L.anemY - 0.045 * S, 0);
    baseGroup.add(crossCollar);
    crossCollarGeo.dispose();

    const crossArm = makeStrutBetween('windsock_anem_boom', [-armHalfX, L.anemY, 0], [0.34 * S, L.anemY, 0], 0.022 * S, matSteel, { embed: 0.02 * S });
    baseGroup.add(crossArm);

    const anemStem = makeStrutBetween('windsock_anem_stem', [-armHalfX, L.anemY, 0], [-armHalfX, L.anemY + 0.18 * S, 0], 0.020 * S, matDark, { embed: 0.02 * S });
    baseGroup.add(anemStem);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', baseGroup, [-armHalfX, L.anemY + 0.18 * S, 0], {
      role: 'anemometer_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: Math.round(14 + windStrength * 44), spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rHubGeo = makeLatheProfile([[0, -0.025 * S], [0.036 * S, -0.025 * S], [0.032 * S, 0.035 * S], [0, 0.042 * S]], 10);
    rotorPivot.add(makeMesh('windsock_anem_hub', rHubGeo, matRotor));
    rHubGeo.dispose();

    const cupGeo = makeLatheProfile([
      [0, -0.036 * S], [0.028 * S, -0.030 * S], [0.042 * S, 0], [0.038 * S, 0.012 * S], [0.022 * S, -0.014 * S], [0, -0.020 * S]
    ], 10);
    for (let c = 0; c < 3; c++) {
      const ca = (c / 3) * Math.PI * 2;
      const spoke = makeStrutBetween(`windsock_anem_spoke_${c + 1}`, [0, 0.01 * S, 0], [Math.cos(ca) * 0.155 * S, 0.01 * S, Math.sin(ca) * 0.155 * S], 0.009 * S, matRotor, { embed: 0.012 * S });
      rotorPivot.add(spoke);

      const cup = makeMesh(`windsock_anem_cup_${c + 1}`, cupGeo, matRotor);
      cup.position.set(Math.cos(ca) * 0.165 * S, 0.01 * S, Math.sin(ca) * 0.165 * S);
      cup.rotation.set(Math.PI * 0.5, -ca, 0);
      rotorPivot.add(cup);
    }
    cupGeo.dispose();

    const solarFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.032 * S, 0.22 * S, 0.008 * S, 1, 2.6));
    const solarPanel = markNamedPart(makeMesh('windsock_solar_panel', solarFrameGeo, matDark));
    solarPanel.position.set(0.32 * S, L.anemY + 0.07 * S, 0);
    solarPanel.rotation.x = 0.42;
    baseGroup.add(solarPanel);
    solarFrameGeo.dispose();

    const matSolarDecal = makeCanvasDecal('mat_windsock_solar_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#122646';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#60A5FA';
      ctx2d.lineWidth = 4;
      for (let gx = 32; gx < w; gx += 32) {
        ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
      }
      for (let gy = 32; gy < h; gy += 32) {
        ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
      }
      ctx2d.strokeStyle = '#DCE4EC';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(4, 4, w - 8, h - 8);
    }, { width: 256, height: 192, roughness: 0.18, metalness: 0.35, transparent: false });
    mountSurfaceDecal('windsock_solar_cells', solarPanel, matSolarDecal, [0.24 * S, 0.18 * S], {
      face: '+y', surfaceOffset: 0.004 * S, parent: baseGroup
    });
  }

  // 5. Crown Hub, 4-Arm External Floodlights & Top Aviation Obstruction Beacon
  const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.04 * S], [0.105 * S, -0.04 * S], [0.115 * S, 0.06 * S], [0.088 * S, 0.12 * S], [0, 0.12 * S]
  ], 14));
  const crownHub = markNamedPart(makeMesh('windsock_crown_hub', crownGeo, matDark));
  crownHub.position.set(0, L.mastTopY, 0);
  baseGroup.add(crownHub);
  crownGeo.dispose();

  const lampHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.065 * S, 0.13 * S, 0.014 * S, 1, 2.5));
  const lampLensGeo = makeRoundedBox(0.086 * S, 0.018 * S, 0.102 * S, 0.005 * S, 1, 2.6);
  for (let l = 0; l < 4; l++) {
    const la = (l / 4) * Math.PI * 2 + Math.PI / 4;
    const dx = Math.cos(la);
    const dz = Math.sin(la);
    const armPts = [
      [dx * 0.08 * S, L.mastTopY + 0.06 * S, dz * 0.08 * S],
      [dx * 0.24 * S, L.mastTopY + 0.20 * S, dz * 0.24 * S],
      [dx * 0.38 * S, L.mastTopY + 0.17 * S, dz * 0.38 * S]
    ];
    const armGeo = makeTaperedTube(armPts, 0.014 * S, 8, 8);
    baseGroup.add(makeMesh(`windsock_flood_arm_${l + 1}`, armGeo, matSteel));
    armGeo.dispose();

    const hood = makeMesh(`windsock_flood_hood_${l + 1}`, lampHoodGeo, matDark);
    hood.position.set(dx * 0.40 * S, L.mastTopY + 0.15 * S, dz * 0.40 * S);
    hood.rotation.set(0, -la + Math.PI * 0.5, 0);
    hood.rotateX(0.45);
    baseGroup.add(hood);

    const lens = makeMesh(`windsock_flood_lens_${l + 1}`, lampLensGeo, matFlood, false);
    lens.position.set(dx * 0.40 * S, L.mastTopY + 0.118 * S, dz * 0.40 * S);
    lens.rotation.copy(hood.rotation);
    baseGroup.add(lens);
  }
  lampHoodGeo.dispose();
  lampLensGeo.dispose();

  const finialY = L.mastTopY + 0.26 * S;
  const finialStem = makeStrutBetween('windsock_beacon_stem', [0, L.mastTopY + 0.09 * S, 0], [0, finialY, 0], 0.024 * S, matSteel, { embed: 0.02 * S });
  baseGroup.add(finialStem);

  const beaconBaseGeo = makeLatheProfile([[0, 0], [0.072 * S, 0], [0.068 * S, 0.045 * S], [0.056 * S, 0.062 * S], [0, 0.062 * S]], 12);
  const beaconBase = makeMesh('windsock_beacon_base', beaconBaseGeo, matDark);
  beaconBase.position.set(0, finialY - 0.01 * S, 0);
  baseGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconBulb = markNamedPart(makeMesh('windsock_beacon_bulb', new THREE.SphereGeometry(0.044 * S, 10, 8), matBeacon, false));
  beaconBulb.position.set(0, finialY + 0.095 * S, 0);
  baseGroup.add(beaconBulb);

  const beaconDomeGeo = makeLatheProfile([
    [0.058 * S, 0], [0.064 * S, 0.04 * S], [0.060 * S, 0.095 * S], [0.044 * S, 0.135 * S], [0.020 * S, 0.152 * S], [0, 0.156 * S]
  ], 14);
  const beaconDome = makeMesh('windsock_beacon_dome', beaconDomeGeo, matGlass, false);
  beaconDome.position.set(0, finialY + 0.042 * S, 0);
  baseGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  const guardRingGeo = new THREE.TorusGeometry(0.072 * S, 0.007 * S, 6, 14);
  guardRingGeo.rotateX(Math.PI * 0.5);
  const guardRing = makeMesh('windsock_beacon_guard', guardRingGeo, matSteel);
  guardRing.position.set(0, finialY + 0.10 * S, 0);
  baseGroup.add(guardRing);
  guardRingGeo.dispose();

  // 6. 360-Degree Swivel Weathervane Assembly (turret_yaw_pivot) & 5-Stripe Windsock
  const yawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', baseGroup, [0, L.swivelY, 0], {
    role: 'wind_vane_yaw',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const sleeveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.14 * S], [0.092 * S, -0.14 * S], [0.098 * S, -0.06 * S], [0.098 * S, 0.06 * S], [0.092 * S, 0.14 * S], [0, 0.14 * S]
  ], 14));
  yawPivot.add(markNamedPart(makeMesh('windsock_swivel_sleeve', sleeveGeo, matRotor)));
  sleeveGeo.dispose();

  const vaneFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, -0.04 * S], [-0.30 * S, -0.09 * S], [-0.36 * S, 0.0], [-0.30 * S, 0.13 * S], [0, 0.06 * S]],
    0.018 * S, 0.004 * S, { axis: 'x', bevelSegments: 1 }
  ));
  const vaneFin = makeMesh('windsock_counterweight_vane', vaneFinGeo, matCurb);
  vaneFin.position.set(0, 0.01 * S, -0.08 * S);
  yawPivot.add(vaneFin);
  vaneFinGeo.dispose();

  const yokeArm = makeStrutBetween('windsock_throat_yoke', [0, 0, 0.05 * S], [0, 0, L.throatZ], 0.022 * S, matSteel, { embed: 0.02 * S });
  yawPivot.add(yokeArm);

  const hoopGeo = new THREE.TorusGeometry(L.rThroat, 0.018 * S, 10, 22);
  const throatHoop = markNamedPart(makeMesh('windsock_throat_hoop', hoopGeo, matSteel));
  throatHoop.position.set(0, 0, L.throatZ);
  yawPivot.add(throatHoop);
  hoopGeo.dispose();

  for (let r = 0; r < 4; r++) {
    const ra = (r / 4) * Math.PI * 2 + Math.PI / 4;
    const shroud = makeStrutBetween(
      `windsock_throat_shroud_${r + 1}`,
      [0, 0, 0.08 * S],
      [Math.cos(ra) * L.rThroat, Math.sin(ra) * L.rThroat, L.throatZ],
      0.008 * S,
      matSteel,
      { embed: 0.012 * S }
    );
    yawPivot.add(shroud);
  }

  const sockPitchPivot = markNamedPart(mountPivotAtLocal('sock_pitch_pivot', yawPivot, [0, 0, L.throatZ], {
    role: 'windsock_droop',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-12, 48] },
    defaultOpenRatio: windStrength
  }));
  const sockOffset = makeOffsetGroup(sockPitchPivot, 'sock_droop_offset', { rot: [L.droopRad, 0, 0] });

  const stripeCount = 5;
  const segLen = L.sockLen / stripeCount;
  const sagDepth = (1.0 - windStrength) * 0.14 * S;

  for (let i = 0; i < stripeCount; i++) {
    const t0 = i / stripeCount;
    const t1 = (i + 1) / stripeCount;
    const z0 = Math.max(0, t0 * L.sockLen - (i > 0 ? 0.012 * S : 0));
    const z1 = t1 * L.sockLen;
    const tm = (t0 + t1) * 0.5;
    const zm = (z0 + z1) * 0.5;

    const r0 = L.rThroat * (1 - t0) + L.rTail * t0;
    const r1 = L.rThroat * (1 - t1) + L.rTail * t1;
    const rm = (r0 + r1) * 0.5 + 0.008 * S;

    const y0 = -sagDepth * t0 * t0;
    const ym = -sagDepth * tm * tm + (i % 2 === 0 ? 0.006 * S : -0.004 * S);
    const y1 = -sagDepth * t1 * t1;

    const stripeGeo = makeTaperedTube(
      [[0, y0, z0], [0, ym, zm], [0, y1, z1]],
      [r0, rm, r1],
      6, 16,
      { openEnded: false, capEnds: true }
    );
    const stripeMat = i % 2 === 0 ? matSockA : matSockB;
    const stripeMesh = markNamedPart(makeMesh(`windsock_stripe_${i + 1}`, stripeGeo, stripeMat));
    sockOffset.add(stripeMesh);
    stripeGeo.dispose();

    if (i > 0) {
      const seamGeo = new THREE.TorusGeometry(r0 + 0.004 * S, 0.006 * S, 6, 16);
      const seam = makeMesh(`windsock_seam_ring_${i}`, seamGeo, matDark);
      seam.position.set(0, y0, z0 + 0.006 * S);
      sockOffset.add(seam);
      seamGeo.dispose();
    }
  }

  const innerMouthGeo = makeLatheProfile([[0, 0], [L.rThroat * 0.86, 0], [L.rThroat * 0.82, 0.025 * S], [0, 0.025 * S]], 14);
  innerMouthGeo.rotateX(Math.PI * 0.5);
  const innerMouth = makeMesh('windsock_throat_cavity', innerMouthGeo, matInner);
  innerMouth.position.set(0, 0, -0.008 * S);
  sockOffset.add(innerMouth);
  innerMouthGeo.dispose();

  const innerTailGeo = makeLatheProfile([[0, 0], [L.rTail * 0.82, 0], [L.rTail * 0.78, 0.022 * S], [0, 0.022 * S]], 12);
  innerTailGeo.rotateX(Math.PI * 0.5);
  const innerTail = makeMesh('windsock_tail_cavity', innerTailGeo, matInner);
  innerTail.position.set(0, -sagDepth, L.sockLen - 0.012 * S);
  sockOffset.add(innerTail);
  innerTailGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('port_a', baseGroup, [-L.rPlinth * 0.92, L.plinthH * 0.52, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', baseGroup, [L.rPlinth * 0.92, L.plinthH * 0.52, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('vfx_beacon', baseGroup, [0, finialY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(plinthMesh, { name: 'col_windsock_base', type: 'box', parentNode: baseGroup, layer: 'mechanism' });
  addAutoCollider([mastMesh, crownHub], { name: 'col_windsock_mast', type: 'capsule', axis: 'y', parentNode: baseGroup, layer: 'mechanism' });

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