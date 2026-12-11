// Asset: solar_panel_accordion | Pack: green_energy | OpenPoly3D V1.0 Recipe
// Deployable accordion-folding photovoltaic solar tracker with slew-ring azimuth, hydraulic tilt piston, and modular battery cabinet.
export const meta = {
  id: 'solar_panel_accordion',
  name: 'Solar Panel Accordion',
  pack: 'green_energy',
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
  affordances: ['rotary_machinery', 'pipe_ports', 'solar_tracker', 'deployable_accordion'],
  sceneTags: ['solar', 'panel', 'accordion', 'green_energy', 'renewable', 'machinery', 'tracker'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left flanged power conduit port for grid or battery bus coupling',
    port_b: 'Right flanged power conduit port for daisy-chained solar arrays'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'eco_white',
      options: ['eco_white', 'industrial_slate', 'orbital_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    leafPairs: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasBatteryModule: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    deployAmount: {
      type: 'number',
      group: 'state',
      default: 0.75,
      min: 0.15,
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
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Eco White 5-Leaf Array',
      values: { colorway: 'eco_white', accentColor: '', leafPairs: 2, hasBatteryModule: true, deployAmount: 0.75, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Folded Compact 3-Leaf',
      values: { colorway: 'industrial_slate', accentColor: '', leafPairs: 1, hasBatteryModule: false, deployAmount: 0.25, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Orbital 7-Leaf Full Span',
      values: { colorway: 'orbital_gold', accentColor: '', leafPairs: 3, hasBatteryModule: true, deployAmount: 0.95, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Standby Telemetry',
      values: { colorway: 'industrial_slate', accentColor: '#00E5FF', leafPairs: 2, hasBatteryModule: true, deployAmount: 0.60, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Accordion Zig-Zag Wing',
      values: { colorway: 'orbital_gold', accentColor: '#FF9E2C', leafPairs: 3, hasBatteryModule: false, deployAmount: 0.35, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wind_turbine_generator',
    'battery_storage_rack',
    'smart_ev_charger_post',
    'hydro_micro_turbine'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
    makeStrutBetween, buildTelescopingPiston,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['eco_white', 'industrial_slate', 'orbital_gold'], 'eco_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const leafPairs = clampInt(options.leafPairs, 1, 3, 2);
  const hasBatteryModule = options.hasBatteryModule !== undefined ? Boolean(options.hasBatteryModule) : true;
  const deployAmount = clamp(options.deployAmount, 0.15, 1.0, 0.75);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, leafPairs, hasBatteryModule, deployAmount, nightMode, scale: S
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
    eco_white:        { frame: '#DCE4EC', dark: '#363E4A', metal: '#B8C4D0', base: '#5A626E', cell: '#1B3E78', glow: '#3FB950' },
    industrial_slate: { frame: '#525C6A', dark: '#282E38', metal: '#9AA6B4', base: '#3F4650', cell: '#16315E', glow: '#00E5FF' },
    orbital_gold:     { frame: '#D4A24C', dark: '#2D323C', metal: '#C8D2DC', base: '#464B54', cell: '#182C54', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.eco_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    S,
    leafPairs,
    hasBatteryModule,
    baseW: 1.24 * S,
    baseH: 0.16 * S,
    baseD: 0.98 * S,
    pedestalH: 0.78 * S,
    rPedestal: 0.17 * S,
    slewY: 0.94 * S,
    rSlew: 0.24 * S,
    yokeH: 0.34 * S,
    panelW: 0.44 * S,
    panelH: 0.78 * S,
    panelD: 0.044 * S,
    hingeGap: 0.022 * S,
    rHinge: 0.018 * S,
    portY: 0.44 * S,
    foldRad: (1.0 - deployAmount) * 1.26,
    tiltRad: 0.46
  });

  const sm = roleProfile.smoothness || 2.55;
  const matBase = makeMat('mat_solar_base', 'stone_mineral', {
    color: pal.base, roughness: 0.88, metalness: 0.04, weathering: 'subtle'
  });
  const matFrame = makeMat('mat_solar_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.42, metalness: 0.34, hdrMetalness: 0.68, microKind: 'panel_lines'
  });
  const matDark = makeMat('mat_solar_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.58, metalness: 0.26, hdrMetalness: 0.52, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_solar_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSlew = makeMat('mat_solar_slew', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
  });
  const matCellBack = makeMat('mat_solar_cell_back', 'glass_clear', {
    color: pal.cell, roughness: 0.16, metalness: 0.36, hdrMetalness: 0.55
  });
  const matBeacon = makeMat('mat_solar_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  const matSolarDecal = makeCanvasDecal('mat_solar_wafer_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#122A5C');
    grad.addColorStop(0.5, '#1D448A');
    grad.addColorStop(1, '#10244D');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);
    const cols = 3;
    const rows = 5;
    const pad = 10;
    const cw = (w - pad * (cols + 1)) / cols;
    const ch = (h - pad * (rows + 1)) / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = pad + c * (cw + pad);
        const y = pad + r * (ch + pad);
        ctx2d.fillStyle = '#183B78';
        ctx2d.fillRect(x, y, cw, ch);
        ctx2d.strokeStyle = 'rgba(195,220,255,0.45)';
        ctx2d.lineWidth = 2;
        for (let f = 1; f < 6; f++) {
          const fy = y + (ch * f) / 6;
          ctx2d.beginPath();
          ctx2d.moveTo(x + 2, fy);
          ctx2d.lineTo(x + cw - 2, fy);
          ctx2d.stroke();
        }
        ctx2d.fillStyle = '#DCE8F8';
        ctx2d.fillRect(x + cw * 0.28, y, 4, ch);
        ctx2d.fillRect(x + cw * 0.70, y, 4, ch);
        ctx2d.fillStyle = '#E8F2FF';
        const d = 10;
        ctx2d.fillRect(x, y, d, d);
        ctx2d.fillRect(x + cw - d, y, d, d);
        ctx2d.fillRect(x, y + ch - d, d, d);
        ctx2d.fillRect(x + cw - d, y + ch - d, d, d);
      }
    }
  }, { width: 256, height: 512, roughness: 0.14, metalness: 0.38, transparent: false });

  const matGaugeDecal = makeCanvasDecal('mat_solar_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#161B24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, Math.PI * 0.8, Math.PI * 1.95);
    ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.76, h * 0.32);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('kW', w * 0.5, h * 0.78, w * 0.5);
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.16, metalness: 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
  });

  const matPlacardDecal = makeCanvasDecal('mat_solar_placard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    ctx2d.fillRect(8, 8, w - 16, 22);
    ctx2d.fillStyle = '#161A20';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SOLAR TRACKER DC 480V', w * 0.5, 24, w - 28);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('ACCORDION ARRAY', w * 0.5, 74, w - 28);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(24, 96, w - 48, 12);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.15, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.eco_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_solar_frame) matByName.mat_solar_frame.color.set(p.frame);
    if (matByName.mat_solar_dark) matByName.mat_solar_dark.color.set(p.dark);
    if (matByName.mat_solar_metal) matByName.mat_solar_metal.color.set(p.metal);
    if (matByName.mat_solar_slew) matByName.mat_solar_slew.color.set(p.metal);
    if (matByName.mat_solar_base) matByName.mat_solar_base.color.set(p.base);
    if (matByName.mat_solar_cell_back) matByName.mat_solar_cell_back.color.set(p.cell);
    if (matByName.mat_solar_beacon) {
      matByName.mat_solar_beacon.color.set(g);
      setDayEmissive(matByName.mat_solar_beacon, g, 0.28);
      setNightEmissive(matByName.mat_solar_beacon, g, 1.50);
    }
    if (matByName.mat_solar_gauge_decal) {
      setDayEmissive(matByName.mat_solar_gauge_decal, g, 0.24);
      setNightEmissive(matByName.mat_solar_gauge_decal, g, 1.20);
    }
  });

  // 1. Concrete Ballast Base & Corner Anchor Hardware
  const baseGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, sm);
  const baseSlab = markNamedPart(makeMesh('solar_ballast_base', baseGeo, matBase));
  baseSlab.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(baseSlab);
  baseGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.056 * S, 0.010 * S, 1, 2.6));
  const footPadGeo = makeRoundedBox(0.16 * S, 0.024 * S, 0.16 * S, 0.008 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`solar_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
      bolt.position.set(sx * (L.baseW * 0.42), L.baseH + 0.014 * S, sz * (L.baseD * 0.39));
      animGroup.add(bolt);

      const pad = makeMesh(`solar_base_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matDark);
      pad.position.set(sx * (L.baseW * 0.42), L.baseH + 0.006 * S, sz * (L.baseD * 0.39));
      animGroup.add(pad);
    }
  }
  boltGeo.dispose();
  footPadGeo.dispose();

  // 2. Central Pedestal Housing & Flanged Power Ports
  const pedHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.44 * S, 0.44 * S, 0.028 * S, 2, sm));
  const pedHousing = markNamedPart(makeMesh('solar_pedestal_housing', pedHousingGeo, matFrame));
  pedHousing.position.set(0, L.baseH + 0.21 * S, 0);
  animGroup.add(pedHousing);
  pedHousingGeo.dispose();

  mountSurfaceDecal('solar_front_placard', pedHousing, matPlacardDecal, [0.30 * S, 0.15 * S], {
    face: '+z',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const pedColGeo = makeLatheProfile([
    [0, 0], [0.22 * S, 0], [0.22 * S, 0.05 * S], [L.rPedestal, 0.09 * S],
    [L.rPedestal * 0.88, 0.34 * S], [0.20 * S, 0.38 * S], [0, 0.38 * S]
  ], 14);
  const pedCol = markNamedPart(makeMesh('solar_pedestal_column', pedColGeo, matDark));
  pedCol.position.set(0, L.baseH + 0.40 * S, 0);
  animGroup.add(pedCol);
  pedColGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, 0], [0.11 * S, 0], [0.11 * S, 0.032 * S], [0.075 * S, 0.032 * S],
    [0.075 * S, 0.14 * S], [0.095 * S, 0.14 * S], [0.095 * S, 0.165 * S], [0, 0.165 * S]
  ], 12);
  for (const sgn of [-1, 1]) {
    const port = makeMesh(`solar_conduit_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matMetal);
    port.rotation.z = -sgn * Math.PI * 0.5;
    port.position.set(sgn * 0.22 * S, L.portY, 0);
    animGroup.add(port);
  }
  flangeGeo.dispose();

  // Rear cooling fins on pedestal housing (back_34 detail)
  const finGeo = makeRoundedBox(0.32 * S, 0.024 * S, 0.045 * S, 0.006 * S, 1, 2.6);
  for (let f = 0; f < 4; f++) {
    const fin = makeMesh(`solar_pedestal_fin_${f + 1}`, finGeo, matDark);
    fin.position.set(0, L.baseH + 0.10 * S + f * 0.08 * S, -0.23 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // 3. Optional Asymmetric Battery & Inverter Module (strictly below slewY = 0.94*S)
  if (L.hasBatteryModule) {
    const batGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.36 * S, 0.44 * S, 0.022 * S, 2, sm));
    const batBox = markNamedPart(makeMesh('solar_battery_cabinet', batGeo, matFrame));
    batBox.position.set(0.42 * S, L.baseH + 0.175 * S, -0.04 * S);
    animGroup.add(batBox);
    batGeo.dispose();

    const gaugeCapGeo = makeLatheProfile([
      [0, 0], [0.088 * S, 0], [0.088 * S, 0.026 * S], [0.076 * S, 0.032 * S], [0, 0.032 * S]
    ], 16);
    gaugeCapGeo.rotateX(Math.PI * 0.5);
    const gaugeCap = makeMesh('solar_telemetry_bezel', gaugeCapGeo, matMetal);
    gaugeCap.position.set(0.42 * S, L.baseH + 0.21 * S, 0.18 * S);
    animGroup.add(gaugeCap);
    gaugeCapGeo.dispose();

    mountSurfaceDecal('solar_telemetry_gauge', gaugeCap, matGaugeDecal, [0.135 * S, 0.135 * S], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    makeStrutBetween('solar_battery_conduit', [0.21 * S, L.baseH + 0.16 * S, -0.04 * S], [0.30 * S, L.baseH + 0.16 * S, -0.04 * S], 0.026 * S, matDark, { embed: 0.015 * S, parent: animGroup });

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, 0.028 * S], [0.034 * S, 0.042 * S], [0, 0.042 * S]], 10);
    const beaconBase = makeMesh('solar_beacon_base', beaconBaseGeo, matDark);
    beaconBase.position.set(0.42 * S, L.baseH + 0.35 * S, -0.04 * S);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.038 * S, 0.035 * S], [0.024 * S, 0.068 * S], [0, 0.078 * S]], 12);
    const beacon = markNamedPart(makeMesh('solar_status_beacon', beaconGeo, matBeacon, false));
    beacon.position.set(0.42 * S, L.baseH + 0.388 * S, -0.04 * S);
    animGroup.add(beacon);
    beaconGeo.dispose();
  } else {
    const miniBeaconGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.034 * S, 0.03 * S], [0.02 * S, 0.055 * S], [0, 0.062 * S]], 12);
    const miniBeacon = markNamedPart(makeMesh('solar_status_beacon', miniBeaconGeo, matBeacon, false));
    miniBeacon.position.set(0.16 * S, L.baseH + 0.43 * S, 0.14 * S);
    animGroup.add(miniBeacon);
    miniBeaconGeo.dispose();
  }

  // 4. Azimuth Slew-Ring Turntable (rotary_mechanism baseline)
  const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
    role: 'turret_yaw',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const slewGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(16, L.rSlew, L.rSlew * 0.84, 0.44),
    0.064 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }
  ));
  const slewGear = markNamedPart(makeMesh('solar_slew_ring_gear', slewGeo, matSlew));
  slewGear.position.set(0, 0.032 * S, 0);
  turretYawPivot.add(slewGear);
  slewGeo.dispose();

  const deckGeo = makeLatheProfile([
    [0, 0], [0.22 * S, 0], [0.23 * S, 0.04 * S], [0.20 * S, 0.075 * S], [0, 0.075 * S]
  ], 16);
  const deckMesh = markNamedPart(makeMesh('solar_turntable_deck', deckGeo, matDark));
  deckMesh.position.set(0, 0.056 * S, 0);
  turretYawPivot.add(deckMesh);
  deckGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.12 * S, 0], [0.12 * S, 0], [0.065 * S, L.yokeH - 0.04 * S], [-0.065 * S, L.yokeH - 0.04 * S]
  ], 0.048 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 }));
  for (const sgn of [-1, 1]) {
    const cheek = makeMesh(`solar_yoke_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
    cheek.position.set(sgn * 0.145 * S, 0.095 * S, 0);
    turretYawPivot.add(cheek);
  }
  cheekGeo.dispose();

  const axleGeo = makeLatheProfile([[0, -0.19 * S], [0.036 * S, -0.19 * S], [0.036 * S, 0.19 * S], [0, 0.19 * S]], 12);
  axleGeo.rotateZ(Math.PI * 0.5);
  const trunnionAxle = makeMesh('solar_trunnion_axle', axleGeo, matMetal);
  trunnionAxle.position.set(0, L.yokeH, 0);
  turretYawPivot.add(trunnionAxle);
  axleGeo.dispose();

  // 5. Elevation Tilt Pivot & Center Solar Panel Spine
  const tiltPivot = markNamedPart(mountPivotAtLocal('tilt_pivot', turretYawPivot, [0, L.yokeH, 0], {
    role: 'solar_elevation',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 35] }
  }));
  const tiltOffset = makeOffsetGroup(tiltPivot, 'tilt_offset', { rot: [-L.tiltRad, 0, 0] });

  // Telescoping Hydraulic Elevation Actuator (look_at_pair)
  buildTelescopingPiston(
    'solar_elev_piston',
    turretYawPivot,
    [0, 0.11 * S, -0.17 * S],
    tiltOffset,
    [0, -0.17 * S, -0.05 * S],
    [0.030 * S, 0.016 * S],
    { cylinder: matDark, rod: matMetal },
    { embed: 0.014 * S }
  );

  // Reusable Solar Panel Leaf Builder (recessed frame + photovoltaic wafer decal + back stiffening ribs)
  const panelFrameGeo = makeRecessedPanel(L.panelW, L.panelH, L.panelD, 0.028 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' });
  const cellPlaneGeo = makeRoundedBox(L.panelW - 0.056 * S, L.panelH - 0.056 * S, 0.010 * S, 0.002 * S, 1, 2.2);
  const backRibGeo = makeRoundedBox(L.panelW - 0.06 * S, 0.028 * S, 0.022 * S, 0.005 * S, 1, 2.4);
  const knuckleGeo = makeLatheProfile([[0, -0.042 * S], [L.rHinge, -0.042 * S], [L.rHinge, 0.042 * S], [0, 0.042 * S]], 10);

  const buildPanelLeaf = (leafName, parentNode, centerX, centerZ, isHeroCenter) => {
    const frameMesh = makeMesh(`${leafName}_frame`, panelFrameGeo, matFrame);
    frameMesh.position.set(centerX, 0, centerZ);
    parentNode.add(frameMesh);
    if (isHeroCenter) markNamedPart(frameMesh);

    const cellBacking = makeMesh(`${leafName}_wafer`, cellPlaneGeo, matCellBack);
    cellBacking.position.set(centerX, 0, centerZ + L.panelD * 0.5 - 0.011 * S);
    parentNode.add(cellBacking);

    mountSurfaceDecal(`${leafName}_cells`, cellBacking, matSolarDecal, [L.panelW - 0.064 * S, L.panelH - 0.064 * S], {
      face: '+z',
      surfaceOffset: 0.004 * S,
      parent: parentNode
    });

    for (const ry of [-L.panelH * 0.28, L.panelH * 0.28]) {
      const rib = makeMesh(`${leafName}_rib_${ry > 0 ? 't' : 'b'}`, backRibGeo, matDark);
      rib.position.set(centerX, ry, centerZ - L.panelD * 0.5 - 0.008 * S);
      parentNode.add(rib);
    }
    return frameMesh;
  };

  buildPanelLeaf('solar_panel_center', tiltOffset, 0, 0, true);

  // Rear torque spine + central junction box + top sun-tracking sensor on center panel
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.42 * S, 0.065 * S, 0.014 * S, 1, 2.6));
  const spineMesh = markNamedPart(makeMesh('solar_center_spine', spineGeo, matDark));
  spineMesh.position.set(0, -0.02 * S, -L.panelD * 0.5 - 0.030 * S);
  tiltOffset.add(spineMesh);
  spineGeo.dispose();

  const jboxGeo = makeRoundedBox(0.14 * S, 0.12 * S, 0.045 * S, 0.008 * S, 1, 2.5);
  const jboxMesh = makeMesh('solar_junction_box', jboxGeo, matFrame);
  jboxMesh.position.set(0, 0.24 * S, -L.panelD * 0.5 - 0.024 * S);
  tiltOffset.add(jboxMesh);
  jboxGeo.dispose();

  const sensorMastGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.016 * S, 0.075 * S], [0.032 * S, 0.095 * S], [0, 0.105 * S]], 10);
  const sensorMast = markNamedPart(makeMesh('solar_sun_sensor', sensorMastGeo, matMetal));
  sensorMast.position.set(0, L.panelH * 0.5 - 0.005 * S, 0);
  tiltOffset.add(sensorMast);
  sensorMastGeo.dispose();

  // 6. Accordion Folding Wing Chains (Left +X and Right -X, nested parent->child zig-zag)
  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    let parentHost = tiltOffset;

    for (let i = 1; i <= L.leafPairs; i++) {
      const isOdd = i % 2 === 1;
      let pivotPos;
      let rotY;
      let panelCenterZ;

      if (i === 1) {
        pivotPos = [sgn * (L.panelW * 0.5 + L.hingeGap * 0.5), 0, -L.panelD * 0.5];
        rotY = sgn * L.foldRad;
        panelCenterZ = L.panelD * 0.5;
      } else if (isOdd) {
        pivotPos = [sgn * (L.panelW + L.hingeGap), 0, -L.panelD];
        rotY = sgn * 2.0 * L.foldRad;
        panelCenterZ = L.panelD * 0.5;
      } else {
        pivotPos = [sgn * (L.panelW + L.hingeGap), 0, L.panelD];
        rotY = -sgn * 2.0 * L.foldRad;
        panelCenterZ = -L.panelD * 0.5;
      }

      const leafPivot = markNamedPart(mountPivotAtLocal(`panel_${side}${i}_pivot`, parentHost, pivotPos, {
        role: 'accordion_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-165, 165] },
        defaultOpenRatio: deployAmount
      }));

      for (const hy of [-L.panelH * 0.28, L.panelH * 0.28]) {
        const knuckle = makeMesh(`solar_hinge_${side}${i}_${hy > 0 ? 't' : 'b'}`, knuckleGeo, matMetal);
        knuckle.position.set(0, hy, 0);
        leafPivot.add(knuckle);
      }

      const leafOffset = makeOffsetGroup(leafPivot, `panel_${side}${i}_offset`, { rot: [0, rotY, 0] });
      buildPanelLeaf(`solar_panel_${side}${i}`, leafOffset, sgn * (L.panelW * 0.5 + L.hingeGap * 0.5), panelCenterZ, false);
      parentHost = leafOffset;
    }
  }

  panelFrameGeo.dispose();
  cellPlaneGeo.dispose();
  backRibGeo.dispose();
  knuckleGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [-0.39 * S, L.portY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [0.39 * S, L.portY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addAutoCollider(animGroup, {
    name: 'col_solar_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(tiltOffset, {
    name: 'col_solar_array',
    type: 'box',
    parentNode: tiltOffset,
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