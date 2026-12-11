// Asset: shield_heater | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: rotary_mechanism | Style: Cozy Artisan / Industrial Heavy Hazard

export const meta = {
  id: 'shield_heater',
  name: 'Shield Heater',
  pack: 'steampunk',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap_trigger', 'luminaire_signage', 'customizable_colorway'],
  sceneTags: ['steampunk', 'machinery', 'heater', 'shield', 'prop', 'furnace', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    steam_exhaust: 'Top vent for mounting custom particle VFX',
    front_mount: 'Front auxiliary slot for pressure gauges, dials, or decorative items'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brass_furnace',
      options: ['brass_furnace', 'heavy_iron', 'copper_rust']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    heaterHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.95,
      min: 0.75,
      max: 1.25,
      step: 0.05
    },
    hasExhaustPipes: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    spinSpeed: {
      type: 'number',
      group: 'state',
      default: 1.0,
      min: 0.0,
      max: 2.0,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cozy Brass Furnace',
      values: { colorway: 'brass_furnace', accentColor: '', heaterHeight: 0.95, hasExhaustPipes: true, spinSpeed: 1.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Heavy Boiler',
      values: { colorway: 'heavy_iron', accentColor: '', heaterHeight: 0.75, hasExhaustPipes: false, spinSpeed: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Steam Generator',
      values: { colorway: 'copper_rust', accentColor: '', heaterHeight: 1.25, hasExhaustPipes: true, spinSpeed: 1.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Overheated Mana Reactor',
      values: { colorway: 'heavy_iron', accentColor: '#FF3B6B', heaterHeight: 1.05, hasExhaustPipes: true, spinSpeed: 2.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Gilded Pressure Plate Heater',
      values: { colorway: 'brass_furnace', accentColor: '#00E5FF', heaterHeight: 1.10, hasExhaustPipes: false, spinSpeed: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'steam_pressure_gauge',
    'industrial_pipe_straight',
    'steampunk_wrench',
    'boiler_control_panel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal, registerJoint,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brass_furnace', 'heavy_iron', 'copper_rust'], 'brass_furnace');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const heaterHeight = clamp(options.heaterHeight, 0.75, 1.25, 0.95);
  const hasExhaustPipes = options.hasExhaustPipes !== undefined ? Boolean(options.hasExhaustPipes) : true;
  const spinSpeed = clamp(options.spinSpeed, 0.0, 2.0, 1.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, heaterHeight, hasExhaustPipes, spinSpeed, nightMode, scale: scaleVal
  });

  const PALETTES = {
    brass_furnace: { metal: '#D4A24C', trim: '#6E4726', base: '#3A414A', glow: '#FF9E2C' },
    heavy_iron:    { metal: '#525964', trim: '#3E4652', base: '#2E333B', glow: '#FF3B6B' },
    copper_rust:   { metal: '#C93B4B', trim: '#5A3A22', base: '#4A3A2E', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.brass_furnace;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = 0.58 * S;
  const baseH = 0.12 * S;
  const baseD = 0.58 * S;
  const boilerW = 0.44 * S;
  const boilerH = heaterHeight * S;
  const boilerD = 0.44 * S;
  const shieldR = 0.28 * S;
  const L = strictLayout({ S, baseW, baseH, baseD, boilerW, boilerH, boilerD, shieldR });

  const matBase = makeMat('mat_heater_base', 'stone_mineral', { color: pal.base, roughness: 0.85, metalness: 0.10 });
  const matMetal = makeMat('mat_heater_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, microTexture: true, microKind: 'panel_lines' });
  const matTrim = makeMat('mat_heater_trim', 'metal_hardware', { color: pal.trim, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.85 });
  const matGlow = makeMat('mat_heater_glow', 'emissive_core', {
    color: glowHex, roughness: 0.15, metalness: 0.20,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brass_furnace;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_heater_base) matByName.mat_heater_base.color.set(p.base);
    if (matByName.mat_heater_metal) matByName.mat_heater_metal.color.set(p.metal);
    if (matByName.mat_heater_trim) matByName.mat_heater_trim.color.set(p.trim);
    if (matByName.mat_heater_glow) {
      matByName.mat_heater_glow.color.set(gHex);
      setDayEmissive(matByName.mat_heater_glow, gHex, 0.25);
      setNightEmissive(matByName.mat_heater_glow, gHex, 1.65);
    }
  });

  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.024 * S, 1, 2.2));
  const baseMesh = markNamedPart(makeMesh('heater_plinth', baseGeo, matBase));
  baseMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const boilerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boilerW, L.boilerH, L.boilerD, 0.042 * S, { segments: 2, smoothness: 2.15, taper: 0.94 }));
  const boilerMesh = markNamedPart(makeMesh('heater_boiler', boilerGeo, matMetal));
  boilerMesh.position.set(0, L.baseH + L.boilerH * 0.5, 0);
  animGroup.add(boilerMesh);
  boilerGeo.dispose();

  const windowPanelGeo = makeRecessedPanel(0.18 * S, 0.18 * S, 0.052 * S, 0.022 * S, 0.016 * S, 0.008 * S, { upAxis: '+y' });
  const windowFrame = makeMesh('heater_window_frame', windowPanelGeo, matTrim);
  windowFrame.position.set(0, L.baseH + L.boilerH * 0.45, L.boilerD * 0.5 - 0.008 * S);
  animGroup.add(windowFrame);
  windowPanelGeo.dispose();

  const fireBlobGeo = makeSmoothBlob(0.048 * S, { wSeg: 8, hSeg: 6, amp: 0.012 * S, freq: 4.0, scaleX: 1.0, scaleY: 1.5, scaleZ: 1.0, seed: 15 });
  const fireBlob = makeMesh('heater_fire_glow', fireBlobGeo, matGlow, false);
  fireBlob.position.set(0, L.baseH + L.boilerH * 0.45, L.boilerD * 0.5 - 0.022 * S);
  animGroup.add(fireBlob);
  fireBlobGeo.dispose();

  for (const angle of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5]) {
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boilerW * 1.025, 0.024 * S, L.boilerD * 1.025, 0.008 * S, 1, 2.2));
    const strap = makeMesh(`heater_strap_${Math.round(angle * 100)}`, strapGeo, matTrim);
    strap.position.set(0, L.baseH + L.boilerH * 0.25 + (angle * 0.04 * S), 0);
    animGroup.add(strap);
    strapGeo.dispose();
  }

  if (hasExhaustPipes) {
    const ventPipeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.22 * S, 0.065 * S, 0.008 * S, 1, 2.15));
    for (const [vIdx, vx] of [[1, -L.boilerW * 0.3], [2, L.boilerW * 0.3]]) {
      const vent = makeMesh(`heater_vent_pipe_${vIdx}`, ventPipeGeo, matTrim);
      vent.position.set(vx, L.baseH + L.boilerH + 0.11 * S, 0);
      animGroup.add(vent);

      const ventCapGeo = new THREE.TorusGeometry(0.042 * S, 0.012 * S, 8, 12);
      const cap = makeMesh(`heater_vent_cap_${vIdx}`, ventCapGeo, matMetal);
      cap.rotation.x = Math.PI / 2;
      cap.position.set(vx, L.baseH + L.boilerH + 0.22 * S, 0);
      animGroup.add(cap);
      ventCapGeo.dispose();
    }
    ventPipeGeo.dispose();
  }

  const matGaugeDecal = makeCanvasDecal('mat_heater_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3E3325';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.35, Math.PI * 0.8, Math.PI * 2.2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.5 + Math.cos(1.2) * (w * 0.3), h * 0.5 + Math.sin(1.2) * (h * 0.3));
    ctx2d.stroke();
  }, { width: 128, height: 128, roughness: 0.18, metalness: 0.54, clipCircle: true });

  mountSurfaceDecal('heater_pressure_gauge', boilerMesh, matGaugeDecal, [0.15 * S, 0.15 * S], {
    face: '+z',
    offsetUV: [0.12 * S, 0.14 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const shieldRotPivot = markNamedPart(mountPivotAtLocal('shield_pivot', animGroup, [0, L.baseH + L.boilerH * 0.5, 0], {
    role: 'shield_rotator',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const spinRPM = spinSpeed * 24;
  registerJoint(shieldRotPivot, {
    idleMotion: {
      spinRpm: spinRPM,
      spinAxis: 'y'
    }
  });

  const shieldOffset = makeOffsetGroup(shieldRotPivot, 'shield_radius_offset');

  const shieldWidth = 0.34 * S;
  const shieldHeight = 0.58 * S;
  const shieldThick = 0.024 * S;
  const shieldPoints = [];
  const segments = 12;
  for (let i = 0; i <= segments; i++) {
    const angle = -Math.PI * 0.25 + (Math.PI * 0.5 * (i / segments));
    const px = Math.sin(angle) * L.shieldR;
    const pz = Math.cos(angle) * L.shieldR;
    shieldPoints.push([px, pz]);
  }

  const framePoints = [];
  for (const [px, pz] of shieldPoints) {
    framePoints.push([px, pz - shieldThick]);
  }

  const compoundShieldGeo = makeBeveledExtrude(
    shieldPoints, shieldHeight, 0.008 * S,
    { axis: 'y', bevelSegments: 1, cornerRadius: 0.012 * S }
  );
  const shieldMesh = markNamedPart(makeMesh('heater_shield_plate', compoundShieldGeo, matMetal));
  shieldMesh.position.set(0, -shieldHeight * 0.5, 0);
  shieldOffset.add(shieldMesh);
  compoundShieldGeo.dispose();

  const handleBarGeo = makeRoundedBox(0.016 * S, shieldHeight + 0.04 * S, 0.016 * S, 0.004 * S, 1, 2.0);
  const handleBar = makeMesh('heater_shield_bar', handleBarGeo, matTrim);
  handleBar.position.set(0, 0, L.shieldR + 0.015 * S);
  shieldOffset.add(handleBar);
  handleBarGeo.dispose();

  const centerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.048 * S, 0.048 * S, 0.008 * S, 1, 2.2));
  const capMesh = makeMesh('heater_shield_center_cap', centerCapGeo, matTrim);
  capMesh.position.set(0, 0, L.shieldR + 0.028 * S);
  shieldOffset.add(capMesh);
  centerCapGeo.dispose();

  addSocket('steam_exhaust', animGroup, [0, L.baseH + L.boilerH + 0.26 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('front_mount', animGroup, [0, L.baseH + L.boilerH * 0.72, L.boilerD * 0.5], [0, 0, 0], {
    accepts: ['pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_heater_body',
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