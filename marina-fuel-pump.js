// Asset: marina_fuel_pump | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Dockside retro-nautical fuel dispenser with hollow service bay, articulated hatch/lever, catenary hose & illuminated sign globe.
export const meta = {
  id: 'marina_fuel_pump',
  name: 'Marina Fuel Pump',
  pack: 'fishing_cozy',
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
  affordances: ['placeable_floor', 'interactive_prop', 'openable_hatch', 'light_source', 'customizable_colorway'],
  sceneTags: ['marina', 'harbor', 'dock', 'fuel', 'pump', 'nautical', 'fishing', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower recessed service bay for spare filters, wrenches, or status VFX',
    top_stack: 'Top crown or globe crest for gulls, warning beacons, or small dock props',
    slot_1: 'Fuel nozzle spout tip for fueling hose VFX or dockside status indicator'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'harbor_red',
      options: ['harbor_red', 'coast_teal', 'brass_nautical']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pumpHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.52,
      min: 1.28,
      max: 1.82,
      step: 0.06
    },
    hasTopSignGlobe: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Harbor Red Dispenser',
      values: { colorway: 'harbor_red', accentColor: '', pumpHeight: 1.52, hasTopSignGlobe: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Dock Pump',
      values: { colorway: 'coast_teal', accentColor: '', pumpHeight: 1.28, hasTopSignGlobe: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Brass Pier Pump',
      values: { colorway: 'brass_nautical', accentColor: '', pumpHeight: 1.82, hasTopSignGlobe: true, openAmount: 0.4, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Watch Marina Pump',
      values: { colorway: 'harbor_red', accentColor: '#FF9E2C', pumpHeight: 1.58, hasTopSignGlobe: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Service Teal Pump',
      values: { colorway: 'coast_teal', accentColor: '#00E5FF', pumpHeight: 1.40, hasTopSignGlobe: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'harbor_mooring_bollard',
    'wooden_pier_crate',
    'marina_life_ring_post',
    'dockside_tackle_locker'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['harbor_red', 'coast_teal', 'brass_nautical'], 'harbor_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pumpHeight = clamp(options.pumpHeight, 1.28, 1.82, 1.52);
  const hasTopSignGlobe = options.hasTopSignGlobe !== undefined ? Boolean(options.hasTopSignGlobe) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, pumpHeight, hasTopSignGlobe, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    harbor_red: {
      body: '#C93B4B', trim: '#FFF6E5', iron: '#3A414A', chrome: '#B8C4D0',
      brass: '#D4A24C', concrete: '#7A828E', rubber: '#2E333B', rope: '#E2C285',
      glow: '#FF9E2C', nozzle: '#E8B838'
    },
    coast_teal: {
      body: '#2C7F8C', trim: '#EEF5FB', iron: '#38444F', chrome: '#C2CED8',
      brass: '#D4A24C', concrete: '#7D8590', rubber: '#2A3038', rope: '#DFC592',
      glow: '#00E5FF', nozzle: '#C93B4B'
    },
    brass_nautical: {
      body: '#2F4D6D', trim: '#F4E8D1', iron: '#323842', chrome: '#C9D2DC',
      brass: '#DFA848', concrete: '#757B84', rubber: '#2B3036', rope: '#D8B77C',
      glow: '#FFAE42', nozzle: '#D4A24C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.harbor_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const sm = roleProfile.smoothness || 2.35;
  const plinthH = 0.095 * S;
  const flangeH = 0.048 * S;
  const cabW = 0.58 * S;
  const cabD = 0.44 * S;
  const totalCabH = (pumpHeight - 0.143) * S;
  const lowerH = totalCabH * 0.50;
  const waistH = 0.042 * S;
  const upperH = totalCabH * 0.46;
  const crownH = 0.075 * S;
  const lowerCenterY = plinthH + flangeH + lowerH * 0.5;
  const waistCenterY = plinthH + flangeH + lowerH + waistH * 0.5;
  const upperCenterY = plinthH + flangeH + lowerH + waistH + upperH * 0.5;
  const cabTopY = plinthH + flangeH + lowerH + waistH + upperH;
  const crownTopY = cabTopY + crownH;
  const rGlobe = 0.185 * S;
  const globeNeckH = 0.068 * S;
  const globeCenterY = crownTopY + globeNeckH + rGlobe * 0.88;
  const topStackY = hasTopSignGlobe ? (globeCenterY + rGlobe + 0.032 * S) : (crownTopY + 0.008 * S);
  const bayBorder = 0.065 * S;
  const bayW = cabW - bayBorder * 2;
  const bayH = lowerH - bayBorder * 2;
  const rHose = 0.019 * S;
  const rRail = 0.020 * S;
  const rKnob = 0.030 * S;
  const holsterY = upperCenterY - upperH * 0.06;
  const leverY = holsterY - 0.18 * S;

  const L = strictLayout({
    S, sm, plinthH, flangeH, cabW, cabD, totalCabH, lowerH, waistH, upperH, crownH,
    lowerCenterY, waistCenterY, upperCenterY, cabTopY, crownTopY,
    rGlobe, globeNeckH, globeCenterY, topStackY, bayBorder, bayW, bayH,
    rHose, rRail, rKnob, holsterY, leverY, hasTopSignGlobe
  });

  const matBody = makeMat('mat_pump_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.10, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_pump_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.46, metalness: 0.06
  });
  const matIron = makeMat('mat_pump_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matChrome = makeMat('mat_pump_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_pump_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matConcrete = makeMat('mat_dock_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matRubber = makeMat('mat_hose_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.78, metalness: 0.04, microTexture: true, microKind: 'rubber'
  });
  const matRope = makeMat('mat_mooring_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matNozzle = makeMat('mat_nozzle_grip', 'cloth_accent', {
    color: pal.nozzle, roughness: 0.44, metalness: 0.08
  });
  const matGlass = makeMat('mat_meter_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_globe_glow', 'emissive_core', {
    color: '#FFF6E5', roughness: 0.18, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matMeterDecal = makeCanvasDecal('mat_pump_meter_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E252D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MARINE DIESEL', w * 0.5, 62, w - 56);

    const drawReelRow = (yTop, label, digits, unit) => {
      ctx2d.fillStyle = '#B8C4D0';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText(label, 38, yTop - 10, 180);
      ctx2d.fillStyle = '#0F1419';
      ctx2d.fillRect(36, yTop, w - 132, 66);
      ctx2d.strokeStyle = '#525964';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(36, yTop, w - 132, 66);
      const cellW = (w - 144) / digits.length;
      for (let i = 0; i < digits.length; i++) {
        const cx = 42 + i * cellW;
        ctx2d.fillStyle = i === digits.length - 1 ? '#C93B4B' : '#F4F1E8';
        ctx2d.fillRect(cx + 3, yTop + 6, cellW - 6, 54);
        ctx2d.fillStyle = i === digits.length - 1 ? '#FFF6E5' : '#1E252D';
        ctx2d.font = 'bold 38px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText(digits[i], cx + cellW * 0.5, yTop + 46, cellW - 10);
      }
      ctx2d.fillStyle = '#FF9E2C';
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText(unit, w - 88, yTop + 42, 68);
    };

    drawReelRow(110, 'TOTAL SALE', ['0', '8', '2', '4'], 'MYR');
    drawReelRow(216, 'VOLUME DISPENSED', ['0', '4', '8', '5'], 'LTR');

    ctx2d.fillStyle = '#2B3540';
    ctx2d.fillRect(36, 304, w - 72, 48);
    ctx2d.fillStyle = '#7CE0A3';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('RATE 1.70/L  •  HARBOR BERTH 04', w * 0.5, 336, w - 96);
  }, {
    width: 512, height: 384, roughness: 0.24, metalness: 0.05, transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.10 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });

  const matWarningDecal = makeCanvasDecal('mat_pump_warning_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E242B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(20, 20, w - 40, 46);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAUTION', w * 0.5, 52, w - 56);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('STOP ENGINE', w * 0.5, 98, w - 48);
    ctx2d.fillText('NO SMOKING', w * 0.5, 130, w - 48);
  }, { width: 256, height: 160, roughness: 0.42, metalness: 0.08 });

  const matGlobeDecal = makeCanvasDecal('mat_globe_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 16;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#2F4D6D';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2F4D6D';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MARINA', w * 0.5, h * 0.44, w * 0.62);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('FUEL', w * 0.5, h * 0.64, w * 0.58);
  }, { width: 256, height: 256, roughness: 0.28, metalness: 0.06, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.harbor_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pump_body) matByName.mat_pump_body.color.set(p.body);
    if (matByName.mat_pump_trim) matByName.mat_pump_trim.color.set(p.trim);
    if (matByName.mat_pump_iron) matByName.mat_pump_iron.color.set(p.iron);
    if (matByName.mat_pump_chrome) matByName.mat_pump_chrome.color.set(p.chrome);
    if (matByName.mat_pump_brass) matByName.mat_pump_brass.color.set(p.brass);
    if (matByName.mat_dock_concrete) matByName.mat_dock_concrete.color.set(p.concrete);
    if (matByName.mat_hose_rubber) matByName.mat_hose_rubber.color.set(p.rubber);
    if (matByName.mat_mooring_rope) matByName.mat_mooring_rope.color.set(p.rope);
    if (matByName.mat_nozzle_grip) matByName.mat_nozzle_grip.color.set(p.nozzle);
    if (matByName.mat_globe_glow) {
      setDayEmissive(matByName.mat_globe_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_globe_glow, gHex, 1.35);
    }
    if (matByName.mat_pump_meter_decal) {
      setDayEmissive(matByName.mat_pump_meter_decal, gHex, 0.16);
      setNightEmissive(matByName.mat_pump_meter_decal, gHex, 1.10);
    }
  });

  // 1. Concrete Dock Plinth & Cast-Iron Bolted Base Flange
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.18 * S, L.plinthH, L.cabD + 0.18 * S, 0.020 * S, 2, L.sm, 0.96));
  const plinthMesh = markNamedPart(makeMesh('dock_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.06 * S, L.flangeH, L.cabD + 0.06 * S, 0.012 * S, 2, 2.6, 0.98));
  const flangeMesh = markNamedPart(makeMesh('base_flange', flangeGeo, matIron));
  flangeMesh.position.set(0, L.plinthH + L.flangeH * 0.5 - 0.004 * S, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.020 * S, 6);
  for (const [bx, bz, tag] of [
    [-L.cabW * 0.5 - 0.048 * S, L.cabD * 0.5 + 0.048 * S, 'fl'],
    [L.cabW * 0.5 + 0.048 * S, L.cabD * 0.5 + 0.048 * S, 'fr'],
    [-L.cabW * 0.5 - 0.048 * S, -L.cabD * 0.5 - 0.048 * S, 'bl'],
    [L.cabW * 0.5 + 0.048 * S, -L.cabD * 0.5 - 0.048 * S, 'br']
  ]) {
    const bolt = makeMesh(`plinth_bolt_${tag}`, boltGeo, matBrass);
    bolt.position.set(bx, L.plinthH + 0.006 * S, bz);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Lower Cabinet with True Hollow Service Bay (+Z) & Interior Marine Fuel Filter
  const lowerGeo = makeRecessedPanel(L.cabW, L.lowerH, L.cabD, L.bayBorder, 0.13 * S, 0.016 * S, { upAxis: '+z' });
  const lowerMesh = markNamedPart(makeMesh('pump_lower_body', lowerGeo, matBody));
  lowerMesh.position.set(0, L.lowerCenterY, 0);
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  const bayBackZ = L.cabD * 0.5 - 0.125 * S;
  const filterGeo = makeLatheProfile([
    [0, -0.095 * S], [0.044 * S, -0.095 * S], [0.048 * S, -0.075 * S],
    [0.048 * S, 0.068 * S], [0.036 * S, 0.088 * S], [0, 0.095 * S]
  ], 14);
  const filterMesh = markNamedPart(makeMesh('service_fuel_filter', filterGeo, matTrim));
  filterMesh.position.set(-0.065 * S, L.lowerCenterY + 0.015 * S, bayBackZ + 0.056 * S);
  animGroup.add(filterMesh);
  filterGeo.dispose();

  const filterCapGeo = new THREE.CylinderGeometry(0.050 * S, 0.050 * S, 0.022 * S, 12);
  const filterCap = makeMesh('service_filter_collar', filterCapGeo, matBrass);
  filterCap.position.set(-0.065 * S, L.lowerCenterY + 0.085 * S, bayBackZ + 0.056 * S);
  animGroup.add(filterCap);
  filterCapGeo.dispose();

  const pipeInGeo = makeTaperedTube([
    [-0.065 * S, L.lowerCenterY - L.bayH * 0.48, bayBackZ + 0.056 * S],
    [-0.065 * S, L.lowerCenterY - 0.092 * S, bayBackZ + 0.056 * S]
  ], 0.016 * S, 8, 8);
  animGroup.add(makeMesh('service_pipe_in', pipeInGeo, matBrass));
  pipeInGeo.dispose();

  const pipeOutGeo = makeTaperedTube([
    [-0.065 * S, L.lowerCenterY + 0.092 * S, bayBackZ + 0.056 * S],
    [0.085 * S, L.lowerCenterY + 0.092 * S, bayBackZ + 0.056 * S],
    [0.085 * S, L.lowerCenterY - L.bayH * 0.48, bayBackZ + 0.056 * S]
  ], 0.015 * S, 12, 8);
  animGroup.add(makeMesh('service_pipe_out', pipeOutGeo, matBrass));
  pipeOutGeo.dispose();

  const valveBodyGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.044 * S, 10);
  const valveBody = makeMesh('service_shutoff_valve', valveBodyGeo, matBrass);
  valveBody.position.set(0.085 * S, L.lowerCenterY - 0.015 * S, bayBackZ + 0.056 * S);
  animGroup.add(valveBody);
  valveBodyGeo.dispose();

  const valveHandleGeo = makeRoundedBox(0.072 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  const valveHandle = makeMesh('service_valve_handle', valveHandleGeo, matNozzle);
  valveHandle.position.set(0.085 * S, L.lowerCenterY - 0.015 * S, bayBackZ + 0.082 * S);
  animGroup.add(valveHandle);
  valveHandleGeo.dispose();

  // 3. Articulated Front Maintenance Hatch (door_l_pivot)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [
    -L.bayW * 0.5 - 0.008 * S, L.lowerCenterY, L.cabD * 0.5 + 0.008 * S
  ], {
    role: 'service_hatch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.48, 0] });

  const doorW = L.bayW + 0.018 * S;
  const doorH = L.bayH + 0.016 * S;
  const doorThick = 0.022 * S;
  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, doorThick, 0.008 * S, 2, L.sm));
  const doorPanel = markNamedPart(makeMesh('service_door_panel', doorPanelGeo, matTrim));
  doorPanel.position.set(doorW * 0.5, 0, doorThick * 0.5);
  doorOffset.add(doorPanel);
  doorPanelGeo.dispose();

  const louverGeo = makeRoundedBox(doorW * 0.66, 0.016 * S, 0.012 * S, 0.003 * S, 1, 2.2);
  for (let i = 0; i < 3; i++) {
    const louver = makeMesh(`door_louver_${i + 1}`, louverGeo, matIron);
    louver.position.set(doorW * 0.5, -doorH * 0.16 + i * 0.048 * S, doorThick + 0.004 * S);
    louver.rotation.x = 0.35;
    doorOffset.add(louver);
  }
  louverGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.072 * S, 0.026 * S, 0.006 * S, 1, 2.5));
  const latch = makeMesh('service_door_latch', latchGeo, matChrome);
  latch.position.set(doorW - 0.032 * S, 0.04 * S, doorThick + 0.010 * S);
  doorOffset.add(latch);
  latchGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.048 * S, 8);
  for (const [hi, hy] of [[1, doorH * 0.30], [2, -doorH * 0.30]]) {
    const knuckle = makeMesh(`door_hinge_${hi}`, hingeKnuckleGeo, matIron);
    knuckle.position.set(0.002 * S, hy, 0.004 * S);
    doorOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // 4. Mid Waist Chrome Molding & Upper Meter Housing
  const waistGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.036 * S, L.waistH, L.cabD + 0.036 * S, 0.012 * S, 2, 2.4));
  const waistMesh = markNamedPart(makeMesh('pump_waist_molding', waistGeo, matChrome));
  waistMesh.position.set(0, L.waistCenterY, 0);
  animGroup.add(waistMesh);
  waistGeo.dispose();

  const upperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.upperH, L.cabD, 0.028 * S, 2, L.sm, 0.94));
  const upperMesh = markNamedPart(makeMesh('pump_upper_head', upperGeo, matBody));
  upperMesh.position.set(0, L.upperCenterY, 0);
  animGroup.add(upperMesh);
  upperGeo.dispose();

  const bezelW = L.cabW * 0.78;
  const bezelH = L.upperH * 0.68;
  const bezelD = 0.048 * S;
  const bezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(bezelW, bezelH, bezelD, 0.026 * S, 0.022 * S, 0.010 * S, { upAxis: '+z' }));
  const bezelMesh = markNamedPart(makeMesh('meter_bezel', bezelGeo, matChrome));
  bezelMesh.position.set(0, L.upperCenterY + 0.012 * S, L.cabD * 0.5 + 0.012 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const meterBackGeo = makeRoundedBox(bezelW - 0.056 * S, bezelH - 0.056 * S, 0.012 * S, 0.003 * S, 1, 2.2);
  const meterBackMesh = makeMesh('meter_display_plate', meterBackGeo, matIron, false);
  meterBackMesh.position.set(0, L.upperCenterY + 0.012 * S, L.cabD * 0.5 + 0.015 * S);
  animGroup.add(meterBackMesh);
  meterBackGeo.dispose();

  mountSurfaceDecal('meter_display_decal', meterBackMesh, matMeterDecal, [bezelW - 0.062 * S, bezelH - 0.062 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(bezelW - 0.048 * S, bezelH - 0.048 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  const glassMesh = markNamedPart(makeMesh('meter_glass_pane', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.upperCenterY + 0.012 * S, L.cabD * 0.5 + 0.032 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const visorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-bezelW * 0.52, 0], [bezelW * 0.52, 0], [bezelW * 0.48, 0.034 * S], [-bezelW * 0.48, 0.034 * S]
  ], 0.095 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const visorMesh = markNamedPart(makeMesh('meter_sun_visor', visorGeo, matChrome));
  visorMesh.position.set(0, L.upperCenterY + bezelH * 0.5 + 0.014 * S, L.cabD * 0.5 + 0.038 * S);
  visorMesh.rotation.x = 0.12;
  animGroup.add(visorMesh);
  visorGeo.dispose();

  // 5. Rear Face Polish (-Z): Cooling Grille, Conduit Box & Warning Plate
  const rearGrilleGeo = makeRecessedPanel(L.cabW * 0.68, L.upperH * 0.46, 0.032 * S, 0.022 * S, 0.014 * S, 0.008 * S, { upAxis: '-z' });
  const rearGrille = markNamedPart(makeMesh('rear_vent_grille', rearGrilleGeo, matIron));
  rearGrille.position.set(0, L.upperCenterY + 0.02 * S, -L.cabD * 0.5 - 0.006 * S);
  animGroup.add(rearGrille);
  rearGrilleGeo.dispose();

  const rearSlatGeo = makeRoundedBox(L.cabW * 0.56, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.2);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`rear_vent_slat_${i + 1}`, rearSlatGeo, matChrome);
    slat.position.set(0, L.upperCenterY - 0.048 * S + i * 0.044 * S, -L.cabD * 0.5 - 0.016 * S);
    slat.rotation.x = -0.32;
    animGroup.add(slat);
  }
  rearSlatGeo.dispose();

  const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.14 * S, 0.062 * S, 0.010 * S, 1, 2.5));
  const jBox = markNamedPart(makeMesh('rear_conduit_box', jBoxGeo, matIron));
  jBox.position.set(0.12 * S, L.lowerCenterY - 0.06 * S, -L.cabD * 0.5 - 0.026 * S);
  animGroup.add(jBox);
  jBoxGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [0.12 * S, L.lowerCenterY - 0.12 * S, -L.cabD * 0.5 - 0.028 * S],
    [0.12 * S, L.plinthH + 0.06 * S, -L.cabD * 0.5 - 0.042 * S],
    [0.12 * S, L.plinthH - 0.01 * S, -L.cabD * 0.5 - 0.022 * S]
  ], 0.015 * S, 10, 8);
  animGroup.add(makeMesh('rear_power_conduit', conduitGeo, matChrome));
  conduitGeo.dispose();

  mountSurfaceDecal('rear_warning_sign', lowerMesh, matWarningDecal, [0.24 * S, 0.14 * S], {
    face: '-z',
    offsetUV: [-0.08 * S, 0.06 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Right Side (+X): Nozzle Holster, Articulated Pump Lever, Hose & Sculpted Fuel Nozzle
  const holsterGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.072 * S, 0.24 * S, 0.14 * S, 0.018 * S, 0.042 * S, 0.008 * S, { upAxis: '+x' }));
  const holsterMesh = markNamedPart(makeMesh('nozzle_holster', holsterGeo, matIron));
  holsterMesh.position.set(L.cabW * 0.5 + 0.022 * S, L.holsterY, 0.01 * S);
  animGroup.add(holsterMesh);
  holsterGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [
    L.cabW * 0.5 + 0.016 * S, L.leverY, 0.01 * S
  ], {
    role: 'pump_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 75] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_lift_offset', { rot: [0, 0, openAmount * 0.95] });

  const leverBossGeo = new THREE.CylinderGeometry(0.028 * S, 0.032 * S, 0.034 * S, 10);
  const leverBoss = makeMesh('lever_hub_boss', leverBossGeo, matBrass);
  leverBoss.rotation.z = -Math.PI * 0.5;
  leverBoss.position.set(0.008 * S, 0, 0);
  leverOffset.add(leverBoss);
  leverBossGeo.dispose();

  const leverArmGeo = makeTaperedTube([
    [0.012 * S, 0, 0],
    [0.065 * S, -0.02 * S, 0],
    [0.105 * S, -0.14 * S, 0.02 * S]
  ], [0.012 * S, 0.011 * S, 0.010 * S], 10, 8);
  leverOffset.add(makeMesh('lever_arm', leverArmGeo, matChrome));
  leverArmGeo.dispose();

  const leverKnobGeo = new THREE.SphereGeometry(L.rKnob, 12, 10);
  const leverKnob = markNamedPart(makeMesh('lever_ball_knob', leverKnobGeo, matNozzle));
  leverKnob.position.set(0.110 * S, -0.155 * S, 0.022 * S);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  const swivelGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.034 * S, 0.022 * S],
    [0.024 * S, 0.032 * S], [0.024 * S, 0.056 * S], [0, 0.058 * S]
  ], 10);
  const swivelMesh = makeMesh('hose_swivel_elbow', swivelGeo, matBrass);
  swivelMesh.rotation.z = -Math.PI * 0.5;
  swivelMesh.position.set(L.cabW * 0.5 - 0.006 * S, L.waistCenterY + 0.06 * S, -0.095 * S);
  animGroup.add(swivelMesh);
  swivelGeo.dispose();

  const nozzleBodyX = L.cabW * 0.5 + 0.072 * S;
  const nozzleBodyY = L.holsterY - 0.02 * S;
  const nozzleBodyZ = 0.01 * S;
  const hoseLoopBotY = Math.max(L.plinthH + 0.14 * S, L.lowerCenterY - L.lowerH * 0.34);

  const hoseGeo = makeTaperedTube([
    [L.cabW * 0.5 + 0.044 * S, L.waistCenterY + 0.06 * S, -0.095 * S],
    [L.cabW * 0.5 + 0.165 * S, L.waistCenterY - 0.08 * S, -0.125 * S],
    [L.cabW * 0.5 + 0.215 * S, hoseLoopBotY + 0.06 * S, -0.085 * S],
    [L.cabW * 0.5 + 0.185 * S, hoseLoopBotY, -0.015 * S],
    [L.cabW * 0.5 + 0.135 * S, L.lowerCenterY + 0.04 * S, 0.025 * S],
    [nozzleBodyX + 0.015 * S, nozzleBodyY - 0.075 * S, nozzleBodyZ]
  ], L.rHose, 24, 10);
  const hoseMesh = markNamedPart(makeMesh('fuel_hose', hoseGeo, matRubber));
  animGroup.add(hoseMesh);
  hoseGeo.dispose();

  const nozzleBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.032 * S, -0.075 * S], [0.028 * S, -0.075 * S],
    [0.036 * S, 0.045 * S], [-0.018 * S, 0.068 * S], [-0.042 * S, 0.022 * S]
  ], 0.046 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const nozzleBody = markNamedPart(makeMesh('fuel_nozzle_body', nozzleBodyGeo, matNozzle));
  nozzleBody.position.set(nozzleBodyX, nozzleBodyY, nozzleBodyZ);
  animGroup.add(nozzleBody);
  nozzleBodyGeo.dispose();

  const spoutGeo = makeTaperedTube([
    [nozzleBodyX - 0.006 * S, nozzleBodyY + 0.052 * S, nozzleBodyZ],
    [nozzleBodyX - 0.022 * S, nozzleBodyY + 0.135 * S, nozzleBodyZ + 0.018 * S],
    [nozzleBodyX - 0.048 * S, nozzleBodyY + 0.195 * S, nozzleBodyZ + 0.032 * S]
  ], [0.014 * S, 0.011 * S, 0.009 * S], 10, 8);
  const spoutMesh = markNamedPart(makeMesh('fuel_nozzle_spout', spoutGeo, matBrass));
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const guardGeo = makeTaperedTube([
    [nozzleBodyX + 0.022 * S, nozzleBodyY - 0.058 * S, nozzleBodyZ],
    [nozzleBodyX + 0.062 * S, nozzleBodyY - 0.032 * S, nozzleBodyZ],
    [nozzleBodyX + 0.062 * S, nozzleBodyY + 0.028 * S, nozzleBodyZ],
    [nozzleBodyX + 0.024 * S, nozzleBodyY + 0.042 * S, nozzleBodyZ]
  ], 0.007 * S, 10, 6);
  animGroup.add(makeMesh('nozzle_trigger_guard', guardGeo, matChrome));
  guardGeo.dispose();

  // 7. Left Side (-X) Asymmetric Nautical Accents: Crash-Bar Bumper, Brass Mooring Cleat & Coiled Rope
  const railX = -L.cabW * 0.5 - 0.115 * S;
  const railTopY = L.plinthH + L.lowerH * 0.68;
  const bumperGeo = makeTaperedTube([
    [railX, L.plinthH - 0.012 * S, L.cabD * 0.36],
    [railX, railTopY, L.cabD * 0.36],
    [railX, railTopY, -L.cabD * 0.36],
    [railX, L.plinthH - 0.012 * S, -L.cabD * 0.36]
  ], L.rRail, 18, 10);
  const bumperMesh = markNamedPart(makeMesh('dock_crash_bumper', bumperGeo, matChrome));
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  for (const [bi, bz] of [[1, L.cabD * 0.36], [2, -L.cabD * 0.36]]) {
    makeStrutBetween(`bumper_brace_${bi}`, [railX, railTopY - 0.08 * S, bz], [-L.cabW * 0.5 + 0.015 * S, railTopY - 0.08 * S, bz], 0.014 * S, matIron, {
      embed: 0.012 * S, radialSeg: 8, parent: animGroup
    });
  }

  const cleatBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.14 * S, 0.068 * S, 0.006 * S, 1, 2.4));
  const cleatBase = makeMesh('side_cleat_plate', cleatBaseGeo, matIron);
  cleatBase.position.set(-L.cabW * 0.5 - 0.008 * S, L.upperCenterY - 0.06 * S, 0.02 * S);
  animGroup.add(cleatBase);
  cleatBaseGeo.dispose();

  const cleatHornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.085 * S, 0.022 * S], [0.085 * S, 0.022 * S], [0.052 * S, -0.014 * S],
    [0.026 * S, -0.014 * S], [0.022 * S, -0.042 * S], [-0.022 * S, -0.042 * S],
    [-0.026 * S, -0.014 * S], [-0.052 * S, -0.014 * S]
  ], 0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const cleatHorn = markNamedPart(makeMesh('brass_mooring_cleat', cleatHornGeo, matBrass));
  cleatHorn.rotation.y = Math.PI * 0.5;
  cleatHorn.rotation.x = Math.PI * 0.5;
  cleatHorn.position.set(-L.cabW * 0.5 - 0.052 * S, L.upperCenterY - 0.06 * S, 0.02 * S);
  animGroup.add(cleatHorn);
  cleatHornGeo.dispose();

  const ropeCoilGeo = new THREE.TorusGeometry(0.082 * S, 0.018 * S, 8, 18);
  for (let rIdx = 0; rIdx < 2; rIdx++) {
    const coil = makeMesh(`mooring_rope_coil_${rIdx + 1}`, ropeCoilGeo, matRope);
    coil.rotation.y = Math.PI * 0.5;
    coil.rotation.x = (rIdx === 0 ? 0.14 : -0.10);
    coil.position.set(-L.cabW * 0.5 - 0.048 * S - rIdx * 0.018 * S, L.upperCenterY - 0.155 * S, 0.02 * S);
    animGroup.add(coil);
  }
  ropeCoilGeo.dispose();

  // 8. Top Crown Cap & Optional Illuminated Marina Sign Globe (hasTopSignGlobe)
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.94, L.crownH, L.cabD * 0.94, 0.020 * S, 2, L.sm, 0.86));
  const crownMesh = markNamedPart(makeMesh('pump_top_crown', crownGeo, matChrome));
  crownMesh.position.set(0, L.cabTopY + L.crownH * 0.5 - 0.006 * S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const crownRibGeo = makeRoundedBox(L.cabW * 0.66, 0.018 * S, 0.032 * S, 0.005 * S, 1, 2.4);
  for (const [ri, rz] of [[1, -0.07 * S], [2, 0.07 * S]]) {
    const rib = makeMesh(`crown_rib_${ri}`, crownRibGeo, matBrass);
    rib.position.set(0, L.crownTopY + 0.002 * S, rz);
    animGroup.add(rib);
  }
  crownRibGeo.dispose();

  if (L.hasTopSignGlobe) {
    const neckGeo = makeLatheProfile([
      [0, 0], [0.095 * S, 0], [0.086 * S, 0.022 * S],
      [0.062 * S, 0.044 * S], [0.074 * S, L.globeNeckH], [0, L.globeNeckH]
    ], 16);
    const neckMesh = markNamedPart(makeMesh('globe_pedestal_neck', neckGeo, matBrass));
    neckMesh.position.set(0, L.crownTopY - 0.008 * S, 0);
    animGroup.add(neckMesh);
    neckGeo.dispose();

    const globeBezelGeo = new THREE.TorusGeometry(L.rGlobe, 0.024 * S, 10, 24);
    const globeBezel = markNamedPart(makeMesh('globe_brass_bezel', globeBezelGeo, matBrass));
    globeBezel.position.set(0, L.globeCenterY, 0);
    animGroup.add(globeBezel);
    globeBezelGeo.dispose();

    const globeCoreGeo = new THREE.CylinderGeometry(L.rGlobe - 0.012 * S, L.rGlobe - 0.012 * S, 0.115 * S, 24);
    globeCoreGeo.rotateX(Math.PI * 0.5);
    const globeCore = markNamedPart(makeMesh('globe_illuminated_core', globeCoreGeo, matGlow, false));
    globeCore.position.set(0, L.globeCenterY, 0);
    animGroup.add(globeCore);
    globeCoreGeo.dispose();

    const badgeDiam = (L.rGlobe - 0.022 * S) * 1.72;
    mountSurfaceDecal('globe_badge_front', globeCore, matGlobeDecal, [badgeDiam, badgeDiam], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('globe_badge_back', globeCore, matGlobeDecal, [badgeDiam, badgeDiam], {
      face: '-z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.018 * S, 0], [0.018 * S, 0], [0.008 * S, 0.042 * S], [-0.008 * S, 0.042 * S]
    ], 0.095 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
    const finMesh = makeMesh('globe_top_fin', finGeo, matChrome);
    finMesh.position.set(0, L.globeCenterY + L.rGlobe + 0.012 * S, 0);
    animGroup.add(finMesh);
    finGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.lowerCenterY, L.cabD * 0.5 - 0.065 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [nozzleBodyX - 0.048 * S, nozzleBodyY + 0.195 * S, nozzleBodyZ + 0.032 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_pump_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOffset, {
    name: 'col_service_door',
    type: 'box',
    parentNode: doorLPivot,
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