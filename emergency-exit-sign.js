// Asset: emergency_exit_sign | Pack: emergency_rescue | OpenPoly3D V1.0 Recipe
// Sleek, wall/ceiling mounted safety exit sign with highly visible green night emissive decals.

export const meta = {
  id: 'emergency_exit_sign',
  name: 'Emergency Exit Sign',
  pack: 'emergency_rescue',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall_ceiling',
    clearanceRadius: 0.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'placeable_ceiling', 'luminous_signage', 'customizable_colorway'],
  sceneTags: ['emergency', 'rescue', 'sign', 'safety', 'building', 'prop'],
  region: [],
  cameraPreset: { fov: 32, azimuthDeg: 38, elevationDeg: 16, fillRatio: 0.74 },
  socketDescriptions: {
    sign_vfx_glow: 'Upper attachment point for soft volumetric light bloom or emergency spark particles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clean_office',
      options: ['clean_office', 'industrial_haz', 'tactical_bunker']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.30,
      max: 0.60,
      step: 0.05
    },
    hasCeilingChains: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      label: 'Standard Office Exit Sign',
      values: { colorway: 'clean_office', accentColor: '', signWidth: 0.42, hasCeilingChains: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Corridor Exit Light',
      values: { colorway: 'tactical_bunker', accentColor: '', signWidth: 0.30, hasCeilingChains: false, nightMode: true, scale: 0.75 }
    },
    grand_max: {
      label: 'Industrial Hanging Sign',
      values: { colorway: 'industrial_haz', accentColor: '', signWidth: 0.58, hasCeilingChains: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Active Alarm Exit Beacon',
      values: { colorway: 'industrial_haz', accentColor: '#00FF66', signWidth: 0.46, hasCeilingChains: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Hanging Office Sign',
      values: { colorway: 'clean_office', accentColor: '', signWidth: 0.50, hasCeilingChains: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'fire_extinguisher_cabinet',
    'emergency_siren_strobe',
    'first_aid_wall_kit',
    'industrial_hazard_barrier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clean_office', 'industrial_haz', 'tactical_bunker'], 'clean_office');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signWidth = clamp(options.signWidth, 0.30, 0.60, 0.42);
  const hasCeilingChains = options.hasCeilingChains !== undefined ? Boolean(options.hasCeilingChains) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, signWidth, hasCeilingChains, nightMode, scale: scaleVal
  });

  const PALETTES = {
    clean_office:    { casing: '#EEEEEE', accent: '#00E676', steel: '#B0BEC5', glow: '#05FF60' },
    industrial_haz:  { casing: '#FFD54F', accent: '#1B5E20', steel: '#455A64', glow: '#00E676' },
    tactical_bunker: { casing: '#37474F', accent: '#00E676', steel: '#263238', glow: '#39FF14' }
  };
  const pal = PALETTES[colorway] || PALETTES.clean_office;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const frameW = signWidth * S;
  const frameH = 0.22 * S;
  const frameD = 0.046 * S;
  const mountW = 0.12 * S;
  const mountH = 0.038 * S;
  const mountD = 0.038 * S;
  const chainL = 0.32 * S;
  const L = strictLayout({ S, frameW, frameH, frameD, mountW, mountH, mountD, chainL });

  const matCasing = makeMat('mat_sign_casing', 'primary_surface', { color: pal.casing, roughness: 0.35, metalness: 0.08 });
  const matTrim = makeMat('mat_sign_trim', 'secondary_trim', { color: pal.steel, roughness: 0.26, metalness: 0.52 });
  const matLens = makeMat('mat_sign_lens', 'emissive_core', {
    color: pal.accent, roughness: 0.15, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clean_office;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sign_casing) matByName.mat_sign_casing.color.set(p.casing);
    if (matByName.mat_sign_trim) matByName.mat_sign_trim.color.set(p.steel);
    if (matByName.mat_sign_lens) {
      matByName.mat_sign_lens.color.set(p.accent);
      setDayEmissive(matByName.mat_sign_lens, gHex, 0.25);
      setNightEmissive(matByName.mat_sign_lens, gHex, 1.65);
    }
  });

  // Main Casing: crisp chamfered box (Upward oriented on +Y)
  const casingGeo = makeRecessedPanel(L.frameW, L.frameH, L.frameD, 0.016 * S, L.frameH * 0.85, 0.006 * S, { upAxis: '+y' });
  const casingMesh = markNamedPart(makeMesh('sign_casing', casingGeo, matCasing));
  casingMesh.position.set(0, 0, 0);
  animGroup.add(casingMesh);
  casingGeo.dispose();

  // Translucent luminous interior screen plate
  const screenGeo = makeRoundedBox(L.frameW - 0.024 * S, L.frameH - 0.024 * S, L.frameD * 0.42, 0.008 * S, 1, 3.2);
  const screenMesh = markNamedPart(makeMesh('sign_lens_screen', screenGeo, matLens));
  screenMesh.position.set(0, 0, 0);
  animGroup.add(screenMesh);
  screenGeo.dispose();

  // Wall/Ceiling bracket base mount
  const mountGeo = makeRoundedBox(L.mountW, L.mountH, L.mountD, 0.004 * S, 1, 2.5);
  const baseMount = markNamedPart(makeMesh('sign_base_mount', mountGeo, matTrim));
  if (hasCeilingChains) {
    baseMount.position.set(0, L.frameH * 0.5 + L.chainL, 0);
    animGroup.add(baseMount);

    // Twin structural ceiling chains linking casing to canopy
    makeStrutBetween('chain_left', [-L.frameW * 0.28, L.frameH * 0.5, 0], [-L.frameW * 0.28, L.frameH * 0.5 + L.chainL, 0], 0.004 * S, matTrim, { parent: animGroup });
    makeStrutBetween('chain_right', [L.frameW * 0.28, L.frameH * 0.5, 0], [L.frameW * 0.28, L.frameH * 0.5 + L.chainL, 0], 0.004 * S, matTrim, { parent: animGroup });
  } else {
    // Standard back-wall flush mounting bracket
    baseMount.position.set(0, 0, -L.frameD * 0.5 - L.mountD * 0.5);
    animGroup.add(baseMount);
  }
  mountGeo.dispose();

  // Decal graphics: Luminous ISO Running Man & Bold "EXIT" text
  const matDecalScreen = makeCanvasDecal('mat_sign_exit_graphics', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 14;
    ctx2d.lineJoin = 'miter';

    // Draw stylized safety running door silhouette frame on the left
    ctx2d.strokeRect(32, 24, 76, 112);
    ctx2d.fillRect(32, 24, 76, 112);

    // Draw stylized running stick figure rushing out of the door
    ctx2d.fillStyle = '#00E676';
    // Head
    ctx2d.beginPath();
    ctx2d.arc(120, 44, 10, 0, Math.PI * 2);
    ctx2d.fill();
    // Torso, arms and legs
    ctx2d.lineWidth = 8;
    ctx2d.strokeStyle = '#00E676';
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(120, 56); ctx2d.lineTo(114, 94); // Spine
    ctx2d.moveTo(120, 56); ctx2d.lineTo(136, 64); // Front arm
    ctx2d.moveTo(120, 56); ctx2d.lineTo(96, 68);  // Back arm
    ctx2d.moveTo(114, 94); ctx2d.lineTo(132, 126); // Front leg
    ctx2d.moveTo(114, 94); ctx2d.lineTo(92, 106);  // Back leg
    ctx2d.stroke();

    // Bold, crisp typography "EXIT / KELUAR" for bilingual digital literacy compliance
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('EXIT', w * 0.65, h * 0.52, w * 0.42);

    ctx2d.font = '900 16px sans-serif';
    ctx2d.fillText('KELUAR', w * 0.65, h * 0.78, w * 0.42);
  }, { width: 256, height: 160, roughness: 0.12, metalness: 0.12, transparent: true });

  // Mounting face-plates for double-sided visibility (mounted flush against the lens)
  mountSurfaceDecal('exit_decal_front', screenMesh, matDecalScreen, [L.frameW * 0.88, L.frameH * 0.82], {
    face: '+z',
    surfaceOffset: 0.001 * S,
    parent: animGroup
  });
  mountSurfaceDecal('exit_decal_back', screenMesh, matDecalScreen, [L.frameW * 0.88, L.frameH * 0.82], {
    face: '-z',
    surfaceOffset: 0.001 * S,
    parent: animGroup
  });

  addSocket('sign_vfx_glow', animGroup, [0, L.frameH * 0.52, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_exit_sign_body',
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
    alignMode: hasCeilingChains ? 'bottom-only' : 'wall-back',
    rigMetrics: {}
  });
}