// Asset: biometric_fingerprint_lock | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: hinge_mechanism | Aesthetic: Clinical Lab Pro / Tech Clean

export const meta = {
  id: 'biometric_fingerprint_lock',
  name: 'Biometric Fingerprint Lock',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'interactive_panel', 'security_interface', 'customizable_colorway'],
  sceneTags: ['security', 'lock', 'biometric', 'retro_tech', 'prop', 'sci_fi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    status_light_socket: 'VFX socket at the top status light indicator',
    scanner_socket: 'Interaction/contact point for fingerprint scanner surface'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_lab',
      options: ['clinical_lab', 'stealth_ops', 'industrial_hazard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    panelWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.32,
      min: 0.24,
      max: 0.45,
      step: 0.02
    },
    hasCoverShield: {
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
      min: 0.7,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Lab Lock',
      values: { colorway: 'clinical_lab', accentColor: '', panelWidth: 0.32, hasCoverShield: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Stealth Keypad',
      values: { colorway: 'stealth_ops', accentColor: '#FF3B6B', panelWidth: 0.24, hasCoverShield: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Industrial Lock',
      values: { colorway: 'industrial_hazard', accentColor: '', panelWidth: 0.42, hasCoverShield: true, openAmount: 1.0, nightMode: true, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glowing Secure Terminal',
      values: { colorway: 'clinical_lab', accentColor: '#00E5FF', panelWidth: 0.34, hasCoverShield: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Exposed Scanner',
      values: { colorway: 'stealth_ops', accentColor: '#FF9E2C', panelWidth: 0.40, hasCoverShield: false, openAmount: 0.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'sci_fi_blast_door',
    'security_keycard_fob',
    'overhead_security_camera',
    'tactical_keypad_panel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_lab', 'stealth_ops', 'industrial_hazard'], 'clinical_lab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const panelWidth = clamp(options.panelWidth, 0.24, 0.45, 0.32);
  const hasCoverShield = options.hasCoverShield !== undefined ? Boolean(options.hasCoverShield) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, panelWidth, hasCoverShield, openAmount, nightMode, scale: scaleVal
  });

  const PALETTES = {
    clinical_lab:      { primary: '#EEF5FB', secondary: '#B8C4D0', metal: '#3A414A', glow: '#00E5FF', screen: '#1E293B' },
    stealth_ops:       { primary: '#2E333B', secondary: '#525964', metal: '#1A1F26', glow: '#FF3B6B', screen: '#0F172A' },
    industrial_hazard: { primary: '#D4A24C', secondary: '#3A414A', metal: '#2E333B', glow: '#FF9E2C', screen: '#1A1D24' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_lab;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const width = panelWidth * S;
  const height = 0.52 * S;
  const depth = 0.12 * S;
  const hingeY = 0.42 * S;
  const hingeZ = 0.06 * S;

  const L = strictLayout({ S, width, height, depth, hingeY, hingeZ, hasCoverShield });

  const matPrimary = makeMat('mat_lock_primary', 'primary_surface', { color: pal.primary, roughness: 0.42, metalness: 0.06 });
  const matSecondary = makeMat('mat_lock_secondary', 'secondary_trim', { color: pal.secondary, roughness: 0.30, metalness: 0.45 });
  const matHardware = makeMat('mat_lock_hardware', 'metal_hardware', { color: pal.metal, roughness: 0.25, metalness: 0.55, hdrMetalness: 0.85 });
  const matScreen = makeMat('mat_lock_screen', 'glass_clear', { color: pal.screen, roughness: 0.15, metalness: 0.12 });
  
  const matGlow = makeMat('mat_lock_glow', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.40,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_lab;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lock_primary) matByName.mat_lock_primary.color.set(p.primary);
    if (matByName.mat_lock_secondary) matByName.mat_lock_secondary.color.set(p.secondary);
    if (matByName.mat_lock_hardware) matByName.mat_lock_hardware.color.set(p.metal);
    if (matByName.mat_lock_screen) matByName.mat_lock_screen.color.set(p.screen);
    if (matByName.mat_lock_glow) {
      matByName.mat_lock_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lock_glow, gHex, 0.40);
      setNightEmissive(matByName.mat_lock_glow, gHex, 1.50);
    }
  });

  // Base Backplate & Main Housing Chassis (Wall mounted)
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width, L.height, L.depth, 0.022 * S, 1, 3.2));
  const chassis = markNamedPart(makeMesh('lock_chassis', chassisGeo, matPrimary));
  chassis.position.set(0, L.height * 0.5, 0);
  animGroup.add(chassis);
  chassisGeo.dispose();

  // Screen/Interface Panel recess
  const recessW = L.width * 0.82;
  const recessH = L.height * 0.38;
  const recessD = 0.02 * S;
  const panelRecessGeo = makeRecessedPanel(recessW, recessH, recessD, 0.012 * S, recessH * 0.8, 0.008 * S, { upAxis: '+y' });
  const panelRecess = markNamedPart(makeMesh('lock_panel_recess', panelRecessGeo, matScreen));
  panelRecess.position.set(0, L.height * 0.48, L.depth * 0.5 - recessD * 0.5);
  panelRecess.rotation.x = Math.PI / 2; // Orient forward
  animGroup.add(panelRecess);
  panelRecessGeo.dispose();

  // Biometric Scanner Fingerprint Plinth (Angled out slightly for ergonomics)
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.12 * S, 0.04 * S, 0.012 * S, 1, 3.2));
  const plinth = markNamedPart(makeMesh('lock_plinth', plinthGeo, matSecondary));
  plinth.position.set(0, L.height * 0.28, L.depth * 0.5 + 0.01 * S);
  plinth.rotation.x = -Math.PI / 12; // Angle forward-up
  animGroup.add(plinth);
  plinthGeo.dispose();

  // Glowing Scanner Surface
  const scannerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.08 * S, 0.01 * S, 0.006 * S, 1, 3.0));
  const scanner = markNamedPart(makeMesh('lock_scanner', scannerGeo, matGlow, false));
  scanner.position.set(0, L.height * 0.292, L.depth * 0.5 + 0.024 * S);
  scanner.rotation.x = -Math.PI / 12;
  animGroup.add(scanner);
  scannerGeo.dispose();

  // Status Indicator lights (Dual LED strip at top)
  const indicatorGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, L.width * 0.5, 8);
  const indicator = makeMesh('lock_status_indicator', indicatorGeo, matGlow, false);
  indicator.rotation.z = Math.PI / 2;
  indicator.position.set(0, L.height * 0.82, L.depth * 0.5 + 0.002 * S);
  animGroup.add(indicator);
  indicatorGeo.dispose();

  // UI Stencil Decal on Screen
  const matUiDecal = makeCanvasDecal('mat_lock_ui_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F172A';
    ctx2d.fillRect(0, 0, w, h);
    
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('BIOMETRIC SCAN', 25, 35, w - 50);

    ctx2d.font = '12px monospace';
    ctx2d.fillText('STATUS: LOCKED', 25, 60, w - 50);
    ctx2d.fillText('VERIFY IDENTITY', 25, 80, w - 50);
  }, { width: 256, height: 128, roughness: 0.20, metalness: 0.10 });

  mountSurfaceDecal('lock_screen_ui', panelRecess, matUiDecal, [recessW * 0.9, recessH * 0.8], {
    face: '+y', // Recessed panel's front normal got mapped via rotated recess
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Hinge Cover Plate mechanism
  if (L.hasCoverShield) {
    const shieldPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
      role: 'protective_cover_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-110, 0] },
      defaultOpenRatio: openAmount
    }));

    const shieldOffset = makeOffsetGroup(shieldPivot, 'lid_offset', { rot: [-openAmount * 1.92, 0, 0] });

    // Protective Shield Shell (Hollow dome that covers the panel)
    const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.06, L.height * 0.65, L.depth * 0.5, 0.016 * S, 1, 3.2));
    const shieldMesh = markNamedPart(makeMesh('lock_protective_shield', shieldGeo, matSecondary));
    shieldMesh.position.set(0, -L.height * 0.22, L.depth * 0.32);
    shieldOffset.add(shieldMesh);
    shieldGeo.dispose();

    // Heavy Handle Grip bar on Cover Shield
    const handleGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, L.width * 0.6, 8);
    const handle = makeMesh('lock_shield_handle', handleGeo, matHardware);
    handle.rotation.z = Math.PI / 2;
    handle.position.set(0, -L.height * 0.48, L.depth * 0.58);
    shieldOffset.add(handle);
    handleGeo.dispose();
  }

  // Industrial Screws/Rivets on Wall Plate
  const screwGeo = new THREE.SphereGeometry(0.01 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const screw = makeMesh(`lock_screw_${sx > 0 ? 'r' : 'l'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matHardware);
      screw.position.set(sx * (L.width * 0.5 - 0.024 * S), L.height * 0.5 + sy * (L.height * 0.5 - 0.028 * S), -L.depth * 0.5 + 0.004 * S);
      animGroup.add(screw);
    }
  }
  screwGeo.dispose();

  // Sockets & Interfaces
  addSocket('status_light_socket', animGroup, [0, L.height * 0.82, L.depth * 0.5 + 0.01 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addSocket('scanner_socket', animGroup, [0, L.height * 0.292, L.depth * 0.5 + 0.03 * S], [-Math.PI / 12, 0, 0], {
    accepts: ['pickup', 'vfx_status', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_lock_chassis',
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