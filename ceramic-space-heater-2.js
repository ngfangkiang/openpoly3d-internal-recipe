// Asset: ceramic_space_heater | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted oscillating PTC ceramic space heater with recessed glowing core, safety louver grille, digital display & knurled thermostat dial.
export const meta = {
  id: 'ceramic_space_heater',
  name: 'Ceramic Space Heater',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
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
  affordances: ['web3d_showcase', 'commercial_product', 'oscillating_appliance', 'customizable_colorway'],
  sceneTags: ['ceramic', 'heater', 'appliance', 'ecommerce', 'product', 'interior', 'modern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above top deck for floating UI spec callout or thermal status indicator'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_ceramic',
      options: ['warm_ceramic', 'matte_obsidian', 'sage_nordic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.92,
      step: 0.04
    },
    grilleSlatCount: {
      type: 'number',
      group: 'structure',
      default: 7,
      min: 5,
      max: 9,
      step: 1
    },
    hasCarryHandle: {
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
      label: 'Warm Ceramic Hero',
      values: { colorway: 'warm_ceramic', accentColor: '', bodyHeight: 0.72, grilleSlatCount: 7, hasCarryHandle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desk Heater',
      values: { colorway: 'sage_nordic', accentColor: '', bodyHeight: 0.56, grilleSlatCount: 5, hasCarryHandle: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Obsidian Tower',
      values: { colorway: 'matte_obsidian', accentColor: '', bodyHeight: 0.92, grilleSlatCount: 9, hasCarryHandle: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Glow Heating',
      values: { colorway: 'matte_obsidian', accentColor: '#FF6A1A', bodyHeight: 0.76, grilleSlatCount: 7, hasCarryHandle: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimal Handleless Tower',
      values: { colorway: 'sage_nordic', accentColor: '#FFB347', bodyHeight: 0.84, grilleSlatCount: 8, hasCarryHandle: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'smart_air_purifier',
    'minimalist_desk_humidifier',
    'digital_room_thermostat',
    'cordless_handheld_vacuum'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_ceramic', 'matte_obsidian', 'sage_nordic'], 'warm_ceramic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyHeight = clamp(options.bodyHeight, 0.56, 0.92, 0.72);
  const grilleSlatCount = clampInt(options.grilleSlatCount, 5, 9, 7);
  const hasCarryHandle = options.hasCarryHandle !== undefined ? Boolean(options.hasCarryHandle) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyHeight, grilleSlatCount, hasCarryHandle, nightMode, scale: S
  });

  const PALETTES = {
    warm_ceramic:   { body: '#F4EFE6', trim: '#3B3F46', metal: '#C9A97C', rubber: '#26292E', glow: '#FF7A29' },
    matte_obsidian: { body: '#2E333B', trim: '#1D2127', metal: '#A8B3C0', rubber: '#171A1F', glow: '#FF5E1A' },
    sage_nordic:    { body: '#C6D4C8', trim: '#38433E', metal: '#C4B39A', rubber: '#242A27', glow: '#FF8C32' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_ceramic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const footH = 0.018 * S;
  const baseH = 0.068 * S;
  const rBase = 0.195 * S;
  const neckH = 0.024 * S;
  const rNeck = 0.125 * S;
  const bodyW = 0.34 * S;
  const bodyH = bodyHeight * S;
  const bodyD = 0.23 * S;
  const grilleW = bodyW * 0.74;
  const grilleH = bodyH * 0.56;
  const grilleY = bodyH * 0.44;
  const recessD = 0.042 * S;
  const recessDepth = 0.028 * S;
  const displayY = bodyH * 0.83;
  const rDial = 0.036 * S;
  const rBtn = 0.012 * S;
  const rGrommet = 0.014 * S;
  const rCord = 0.0085 * S;

  const L = strictLayout({
    S, footH, baseH, rBase, neckH, rNeck,
    bodyW, bodyH, bodyD, grilleW, grilleH, grilleY,
    recessD, recessDepth, displayY, rDial, rBtn, rGrommet, rCord,
    grilleSlatCount, hasCarryHandle
  });

  const matBody = makeMat('mat_heater_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.04, hdrClearcoat: 0.55, clearcoatRoughness: 0.18
  });
  const matTrim = makeMat('mat_heater_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.76, metalness: 0.04, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_heater_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_heater_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_heater_glass', 'glass_clear', {
    color: '#D8ECFA', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matCore = makeMat('mat_heater_core', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matDisplayDecal = makeCanvasDecal('mat_heater_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0E1218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F7FAFC';
    ctx2d.font = 'bold 92px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('24°C', 36, h * 0.48, w * 0.52);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('PTC HI', w - 34, h * 0.34, w * 0.34);
    ctx2d.fillStyle = '#8FA4B8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('OSC · ECO', w - 34, h * 0.68, w * 0.34);
  }, {
    width: 512, height: 192, roughness: 0.14, metalness: 0.06, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matSpecDecal = makeCanvasDecal('mat_heater_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA5B4';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E5ECF4';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('PTC-1500W CERAMIC', 28, h * 0.36, w - 56);
    ctx2d.fillStyle = '#A0AEBF';
    ctx2d.font = '24px monospace';
    ctx2d.fillText('220-240V ~ 50Hz  IP20', 28, h * 0.68, w - 56);
  }, { width: 512, height: 160, roughness: 0.38, metalness: 0.25 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_ceramic;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_heater_body) matByName.mat_heater_body.color.set(p.body);
    if (matByName.mat_heater_trim) matByName.mat_heater_trim.color.set(p.trim);
    if (matByName.mat_heater_metal) matByName.mat_heater_metal.color.set(p.metal);
    if (matByName.mat_heater_rubber) matByName.mat_heater_rubber.color.set(p.rubber);
    if (matByName.mat_heater_core) {
      matByName.mat_heater_core.color.set(gHex);
      setDayEmissive(matByName.mat_heater_core, gHex, 0.42);
      setNightEmissive(matByName.mat_heater_core, gHex, 1.65);
    }
    if (matByName.mat_heater_display_decal) {
      setDayEmissive(matByName.mat_heater_display_decal, gHex, 0.35);
      setNightEmissive(matByName.mat_heater_display_decal, gHex, 1.35);
    }
  });

  // Stationary Weighted Pedestal Base
  const baseGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase, L.baseH * 0.22],
    [L.rBase * 0.97, L.baseH * 0.72],
    [L.rBase * 0.86, L.baseH],
    [0, L.baseH]
  ], 28);
  const baseMesh = markNamedPart(makeMesh('heater_base', baseGeo, matTrim));
  baseMesh.position.set(0, L.footH, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const baseRingGeo = new THREE.TorusGeometry(L.rBase * 0.92, 0.008 * S, 8, 28);
  const baseRing = makeMesh('heater_base_trim_ring', baseRingGeo, matMetal);
  baseRing.rotation.x = Math.PI * 0.5;
  baseRing.position.set(0, L.footH + L.baseH * 0.86, 0);
  animGroup.add(baseRing);
  baseRingGeo.dispose();

  const footGeo = makeRoundedBox(0.056 * S, L.footH + 0.008 * S, 0.056 * S, 0.009 * S, 2, roleProfile.smoothness);
  for (const [fIdx, ang] of [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75].entries()) {
    const foot = makeMesh(`heater_rubber_foot_${fIdx + 1}`, footGeo, matRubber);
    foot.position.set(Math.cos(ang) * L.rBase * 0.72, (L.footH + 0.008 * S) * 0.5, Math.sin(ang) * L.rBase * 0.72);
    foot.rotation.y = ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  const neckGeo = makeLatheProfile([
    [0, 0], [L.rNeck, 0], [L.rNeck * 0.94, L.neckH], [0, L.neckH]
  ], 24);
  const neckCollar = makeMesh('heater_swivel_collar', neckGeo, matMetal);
  neckCollar.position.set(0, L.footH + L.baseH - 0.008 * S, 0);
  animGroup.add(neckCollar);
  neckGeo.dispose();

  // Rear Power Cord Grommet & Stub on Stationary Base (-Z)
  const grommetGeo = makeLatheProfile([
    [0, 0], [L.rGrommet * 1.2, 0], [L.rGrommet, 0.022 * S], [L.rGrommet * 0.72, 0.044 * S], [0, 0.044 * S]
  ], 12);
  const grommet = makeMesh('heater_cord_grommet', grommetGeo, matRubber);
  grommet.rotation.x = -Math.PI * 0.5;
  grommet.position.set(0, L.footH + L.baseH * 0.42, -L.rBase * 0.90);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const cordGeo = makeTaperedTube([
    [0, L.footH + L.baseH * 0.42, -L.rBase * 0.96],
    [0.02 * S, L.footH + L.baseH * 0.34, -L.rBase - 0.06 * S],
    [0.08 * S, L.footH + 0.016 * S, -L.rBase - 0.09 * S],
    [0.14 * S, L.footH + 0.014 * S, -L.rBase - 0.03 * S]
  ], L.rCord, 16, 8, { profile: 'round', capEnds: true });
  const cordStub = makeMesh('heater_power_cord', cordGeo, matRubber);
  animGroup.add(cordStub);
  cordGeo.dispose();

  // Oscillating Tower Body Pivot
  const bodyOriginY = L.footH + L.baseH + L.neckH - 0.010 * S;
  const oscillatePivot = markNamedPart(mountPivotAtLocal('oscillate_pivot', animGroup, [0, bodyOriginY, 0], {
    role: 'swivel_oscillate',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-45, 45] },
    idleMotion: { swayAmpDeg: 30, swayHz: 0.16 }
  }));
  const bodyHost = makeOffsetGroup(oscillatePivot, 'oscillate_body_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

  const bodyGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.052 * S, 3, 2.55, 0.96);
  const bodyMesh = markNamedPart(makeMesh('heater_tower_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyH * 0.5, 0);
  bodyHost.add(bodyMesh);
  bodyGeo.dispose();

  // Side Metallic Accent Trim Strips (+/-X)
  const sideTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.bodyH * 0.72, 0.026 * S, 0.005 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const sideTrim = makeMesh(`heater_side_trim_${sx > 0 ? 'l' : 'r'}`, sideTrimGeo, matMetal);
    sideTrim.position.set(sx * (L.bodyW * 0.492), L.bodyH * 0.49, 0.015 * S);
    bodyHost.add(sideTrim);
  }
  sideTrimGeo.dispose();

  // Front Recessed Thermal Aperture (+Z)
  const frontRecessZ = L.bodyD * 0.5 + 0.016 * S;
  const frontRecessGeo = makeRecessedPanel(L.grilleW, L.grilleH, L.recessD, 0.020 * S, L.recessDepth, 0.008 * S, { upAxis: '+z' });
  const frontRecess = markNamedPart(makeMesh('heater_front_aperture', frontRecessGeo, matTrim));
  frontRecess.position.set(0, L.grilleY, frontRecessZ);
  bodyHost.add(frontRecess);
  frontRecessGeo.dispose();

  // Glowing PTC Ceramic Heating Core Elements (Inside Recessed Aperture)
  const recessFloorZ = frontRecessZ + L.recessD * 0.5 - L.recessDepth;
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', bodyHost, [0, L.grilleY, recessFloorZ + 0.009 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 0] }
  }));
  const coreBarW = (L.grilleW - 0.068 * S) / 3.4;
  const coreBarH = L.grilleH - 0.064 * S;
  const coreBarGeo = makeRoundedBox(coreBarW, coreBarH, 0.012 * S, 0.004 * S, 2, 2.4);
  for (const [cIdx, cx] of [-coreBarW * 1.12, 0, coreBarW * 1.12].entries()) {
    const coreBar = makeMesh(`heater_ptc_element_${cIdx + 1}`, coreBarGeo, matCore, false);
    coreBar.position.set(cx, 0, 0);
    corePivot.add(coreBar);
  }
  coreBarGeo.dispose();

  // Protective Horizontal Metal Safety Louvers + Twin Vertical Support Rods
  const slatSpanW = L.grilleW - 0.036 * S;
  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(slatSpanW, 0.011 * S, 0.018 * S, 0.0035 * S, 2, 2.5));
  const slatZ = frontRecessZ + L.recessD * 0.5 - 0.008 * S;
  const usableH = L.grilleH - 0.068 * S;
  for (let i = 0; i < L.grilleSlatCount; i++) {
    const t = L.grilleSlatCount > 1 ? i / (L.grilleSlatCount - 1) : 0.5;
    const sy = L.grilleY - usableH * 0.5 + t * usableH;
    const slat = makeMesh(`heater_grille_slat_${i + 1}`, slatGeo, matMetal);
    slat.position.set(0, sy, slatZ);
    slat.rotation.x = 0.16;
    bodyHost.add(slat);
  }
  slatGeo.dispose();

  const rodGeo = makeRoundedBox(0.009 * S, L.grilleH - 0.042 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  for (const [rIdx, rx] of [-slatSpanW * 0.28, slatSpanW * 0.28].entries()) {
    const rod = makeMesh(`heater_grille_rod_${rIdx + 1}`, rodGeo, matMetal);
    rod.position.set(rx, L.grilleY, slatZ - 0.006 * S);
    bodyHost.add(rod);
  }
  rodGeo.dispose();

  // Upper Front Digital Temperature Display (+Z Fascia)
  const dispW = L.bodyW * 0.54;
  const dispH = 0.072 * S;
  const dispD = 0.022 * S;
  const dispZ = L.bodyD * 0.5 + 0.004 * S;
  const displayHousing = markNamedPart(makeMesh(
    'heater_display_bezel',
    bakeConvexEdgeHighlight(makeRoundedBox(dispW, dispH, dispD, 0.008 * S, 2, 2.5)),
    matTrim
  ));
  displayHousing.position.set(0, L.displayY, dispZ);
  bodyHost.add(displayHousing);

  mountSurfaceDecal('heater_display_screen', displayHousing, matDisplayDecal, [dispW * 0.86, dispH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: bodyHost
  });

  const dispLens = makeMesh('heater_display_lens', makeRoundedBox(dispW * 0.88, dispH * 0.80, 0.004 * S, 0.0015 * S, 1, 2.4), matGlass, false);
  dispLens.position.set(0, L.displayY, dispZ + dispD * 0.5 + 0.008 * S);
  bodyHost.add(dispLens);

  // Top Control Deck, Knurled Thermostat Dial & Push-Buttons (+Y)
  const topCapH = 0.022 * S;
  const topCap = markNamedPart(makeMesh(
    'heater_top_deck',
    makeRoundedBox(L.bodyW * 0.84, topCapH, L.bodyD * 0.80, 0.010 * S, 2, 2.5),
    matTrim
  ));
  topCap.position.set(0, L.bodyH + topCapH * 0.22, 0);
  bodyHost.add(topCap);

  const deckTopY = L.bodyH + topCapH * 0.72;
  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', bodyHost, [-L.bodyW * 0.20, deckTopY, 0.012 * S], {
    role: 'thermostat_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-135, 135] }
  }));
  const dialGeo = makeLatheProfile([
    [0, -0.006 * S],
    [L.rDial * 1.04, -0.006 * S],
    [L.rDial, 0.018 * S],
    [L.rDial * 0.88, 0.024 * S],
    [0, 0.024 * S]
  ], 20);
  const dialMesh = makeMesh('heater_thermostat_dial', dialGeo, matMetal);
  dialPivot.add(dialMesh);
  dialGeo.dispose();

  const dialNotch = makeMesh('heater_dial_indicator', makeRoundedBox(0.006 * S, 0.006 * S, L.rDial * 0.45, 0.002 * S, 1, 2.4), matCore, false);
  dialNotch.position.set(0, 0.025 * S, L.rDial * 0.34);
  dialPivot.add(dialNotch);

  const btnGeo = makeLatheProfile([
    [0, -0.004 * S], [L.rBtn, -0.004 * S], [L.rBtn * 0.92, 0.009 * S], [0, 0.010 * S]
  ], 14);
  for (const [bIdx, bx] of [0.025 * S, 0.062 * S, 0.099 * S].entries()) {
    const btn = makeMesh(`heater_ctrl_btn_${bIdx + 1}`, btnGeo, bIdx === 0 ? matMetal : matBody);
    btn.position.set(bx, deckTopY, 0.014 * S);
    bodyHost.add(btn);
  }
  btnGeo.dispose();

  const statusLed = makeMesh('heater_status_led', new THREE.SphereGeometry(0.007 * S, 10, 8), matCore, false);
  statusLed.position.set(0.025 * S, deckTopY + 0.006 * S, 0.044 * S);
  bodyHost.add(statusLed);

  // Optional Arched Carry Handle (Structure Knob)
  if (L.hasCarryHandle) {
    const handleSpanX = L.bodyW * 0.34;
    const handlePeakY = deckTopY + 0.088 * S;
    const handleCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.038 * S, 0.008 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
      const collar = makeMesh(`heater_handle_collar_${sx > 0 ? 'l' : 'r'}`, handleCollarGeo, matMetal);
      collar.position.set(sx * handleSpanX, deckTopY + 0.006 * S, -0.038 * S);
      bodyHost.add(collar);
    }
    handleCollarGeo.dispose();

    const handleGeo = makeTaperedTube([
      [-handleSpanX, deckTopY + 0.008 * S, -0.038 * S],
      [-handleSpanX * 0.92, handlePeakY - 0.012 * S, -0.038 * S],
      [0, handlePeakY, -0.038 * S],
      [handleSpanX * 0.92, handlePeakY - 0.012 * S, -0.038 * S],
      [handleSpanX, deckTopY + 0.008 * S, -0.038 * S]
    ], 0.013 * S, 20, 10, { profile: 'strap', aspect: 1.55, widthHint: [0, 0, 1], capEnds: true });
    const handleMesh = markNamedPart(makeMesh('heater_carry_handle', handleGeo, matMetal));
    bodyHost.add(handleMesh);
    handleGeo.dispose();
  }

  // Rear Air-Intake Filter Grille & Spec Rating Plate (-Z Detail for Back 3/4)
  const rearIntakeW = L.bodyW * 0.68;
  const rearIntakeH = L.bodyH * 0.44;
  const rearIntakeY = L.bodyH * 0.56;
  const rearRecessD = 0.036 * S;
  const rearRecessZ = -L.bodyD * 0.5 - 0.010 * S;
  const rearIntakeGeo = makeRecessedPanel(rearIntakeW, rearIntakeH, rearRecessD, 0.018 * S, 0.022 * S, 0.007 * S, { upAxis: '-z' });
  const rearIntake = markNamedPart(makeMesh('heater_rear_intake', rearIntakeGeo, matTrim));
  rearIntake.position.set(0, rearIntakeY, rearRecessZ);
  bodyHost.add(rearIntake);
  rearIntakeGeo.dispose();

  const rearSlatGeo = makeRoundedBox(rearIntakeW - 0.042 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const t = i / 3;
    const ry = rearIntakeY - (rearIntakeH - 0.072 * S) * 0.5 + t * (rearIntakeH - 0.072 * S);
    const rSlat = makeMesh(`heater_rear_louver_${i + 1}`, rearSlatGeo, matBody);
    rSlat.position.set(0, ry, rearRecessZ - rearRecessD * 0.5 + 0.010 * S);
    bodyHost.add(rSlat);
  }
  rearSlatGeo.dispose();

  const filterLatch = makeMesh('heater_filter_latch', bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.018 * S, 0.016 * S, 0.004 * S, 2, 2.5)), matMetal);
  filterLatch.position.set(0, rearIntakeY + rearIntakeH * 0.5 + 0.008 * S, -L.bodyD * 0.5 - 0.006 * S);
  bodyHost.add(filterLatch);

  const specPlateW = L.bodyW * 0.52;
  const specPlateH = 0.068 * S;
  const specPlate = markNamedPart(makeMesh(
    'heater_rear_spec_plate',
    makeRoundedBox(specPlateW, specPlateH, 0.014 * S, 0.004 * S, 2, 2.5),
    matMetal
  ));
  specPlate.position.set(0, L.bodyH * 0.18, -L.bodyD * 0.5 - 0.004 * S);
  bodyHost.add(specPlate);

  mountSurfaceDecal('heater_rear_spec_decal', specPlate, matSpecDecal, [specPlateW * 0.88, specPlateH * 0.78], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: bodyHost
  });

  const screwGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const screw = makeMesh(`heater_rear_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matMetal);
      screw.position.set(sx * (L.bodyW * 0.41), L.bodyH * 0.50 + sy * (L.bodyH * 0.36), -L.bodyD * 0.5 - 0.002 * S);
      bodyHost.add(screw);
    }
  }
  screwGeo.dispose();

  addSocket('label_anchor', animGroup, [0, bodyOriginY + L.bodyH + (L.hasCarryHandle ? 0.15 * S : 0.09 * S), 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_ceramic_heater',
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