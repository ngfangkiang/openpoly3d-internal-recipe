// Asset: bankers_green_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Classic Art Deco cased emerald-green glass bankers desk lamp with stepped brass plinth,
// swan-neck yoke, tilting shade hinge, glowing Edison bulb, and interactive pull-chain lever.

export const meta = {
  id: 'bankers_green_lamp',
  name: 'Bankers Green Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'light_source', 'tiltable_shade', 'interactive_switch', 'customizable_colorway'],
  sceneTags: ['lamp', 'bankers_lamp', 'lighting', 'desk', 'vintage', 'library', 'office', 'brass', 'emerald'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside emerald shade cavity at the Edison bulb focal point for glow VFX',
    top_stack: 'Top ridge of the hinged shade for small notes or decorative charms',
    slot_1: 'Front desk plinth tray slot for pens, keys, or small desktop pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emerald_brass',
      options: ['emerald_brass', 'amber_bronze', 'cobalt_nickel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lampHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.45,
      min: 0.36,
      max: 0.56,
      step: 0.02
    },
    hasPenTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    shadeTilt: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Emerald & Brass',
      values: { colorway: 'emerald_brass', accentColor: '', lampHeight: 0.45, hasPenTray: true, shadeTilt: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Study Lamp',
      values: { colorway: 'amber_bronze', accentColor: '', lampHeight: 0.36, hasPenTray: false, shadeTilt: -0.2, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Library Executive',
      values: { colorway: 'emerald_brass', accentColor: '', lampHeight: 0.56, hasPenTray: true, shadeTilt: 0.25, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Late-Night Warm Glow',
      values: { colorway: 'emerald_brass', accentColor: '#FF9E2C', lampHeight: 0.48, hasPenTray: true, shadeTilt: -0.15, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Cobalt Nickel Minimal',
      values: { colorway: 'cobalt_nickel', accentColor: '#8FD3F4', lampHeight: 0.42, hasPenTray: false, shadeTilt: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_brass_desk_clock',
    'leather_desk_blotter_set',
    'antique_rotary_telephone',
    'green_banker_ledger_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emerald_brass', 'amber_bronze', 'cobalt_nickel'], 'emerald_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lampHeight = clamp(options.lampHeight, 0.36, 0.56, 0.45);
  const hasPenTray = options.hasPenTray !== undefined ? Boolean(options.hasPenTray) : true;
  const shadeTilt = clamp(options.shadeTilt, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, lampHeight, hasPenTray, shadeTilt, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    emerald_brass: {
      shade: '#147A43',
      shadeNight: '#1BD46F',
      inner: '#F5EFE0',
      innerNight: '#FFBE55',
      metal: '#D4A24C',
      metalDark: '#8F6B2E',
      felt: '#1F4B32',
      cord: '#3B2F26',
      pen: '#2B3E52',
      bulb: '#FF9E2C'
    },
    amber_bronze: {
      shade: '#C26D1F',
      shadeNight: '#FFA038',
      inner: '#FFF2D6',
      innerNight: '#FFC966',
      metal: '#9C7148',
      metalDark: '#5C3F24',
      felt: '#4A2C1D',
      cord: '#2D241E',
      pen: '#5A2B2B',
      bulb: '#FFB347'
    },
    cobalt_nickel: {
      shade: '#1E5AA8',
      shadeNight: '#3B95FF',
      inner: '#EEF5FB',
      innerNight: '#CBE8FF',
      metal: '#B8C4D0',
      metalDark: '#6A7684',
      felt: '#233142',
      cord: '#2A3038',
      pen: '#242933',
      bulb: '#FFE09E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.emerald_brass;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const totalH = lampHeight * S;
  const feltH = 0.007 * S;
  const baseW = 0.175 * S;
  const baseD = (hasPenTray ? 0.165 : 0.135) * S;
  const baseLowerH = 0.026 * S;
  const baseUpperH = 0.018 * S;
  const baseTopY = feltH + baseLowerH + baseUpperH;
  const stemZ = (hasPenTray ? -0.022 : -0.008) * S;
  const stemH = Math.max(0.16 * S, totalH - baseTopY - 0.145 * S);
  const neckHubY = baseTopY + stemH;
  const shadeW = 0.255 * S;
  const shadePivotY = neckHubY + 0.068 * S;
  const shadePivotZ = stemZ + 0.056 * S;
  const yokeHalfW = shadeW * 0.5 + 0.018 * S;
  const switchX = 0.036 * S;
  const switchY = shadePivotY - 0.036 * S;
  const switchZ = shadePivotZ - 0.014 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, totalH, feltH, baseW, baseD, baseLowerH, baseUpperH, baseTopY,
    stemZ, stemH, neckHubY, shadeW, shadePivotY, shadePivotZ,
    yokeHalfW, switchX, switchY, switchZ, smooth, hasPenTray
  });

  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
    weathering: roleProfile.weatheringPreset
  });
  const matBrassDark = makeMat('mat_lamp_brass_dark', 'secondary_trim', {
    color: pal.metalDark, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matFelt = makeMat('mat_lamp_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.90, metalness: 0.01, microTexture: true, microKind: 'cloth'
  });
  const matCord = makeMat('mat_lamp_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth'
  });
  const matPen = makeMat('mat_lamp_pen_body', 'primary_surface', {
    color: pal.pen, roughness: 0.42, metalness: 0.06
  });
  const matShadeGlass = makeMat('mat_lamp_shade_glass', 'primary_surface', {
    color: pal.shade, roughness: 0.12, metalness: 0.12,
    clearcoat: 0.85, clearcoatRoughness: 0.08,
    emissive: nightMode ? pal.shadeNight : pal.shade,
    emissiveIntensity: nightMode ? 0.44 : 0.06,
    dayEmissive: pal.shade, dayEmissiveIntensity: 0.06,
    nightEmissive: pal.shadeNight, nightEmissiveIntensity: 0.44
  });
  const matShadeInner = makeMat('mat_lamp_shade_inner', 'secondary_trim', {
    color: pal.inner, roughness: 0.22, metalness: 0.04,
    emissive: nightMode ? pal.innerNight : pal.inner,
    emissiveIntensity: nightMode ? 1.15 : 0.10,
    dayEmissive: pal.inner, dayEmissiveIntensity: 0.10,
    nightEmissive: pal.innerNight, nightEmissiveIntensity: 1.15
  });
  const matBulbGlass = makeMat('mat_lamp_bulb_glass', 'glass_clear', {
    color: '#FFF9EB', roughness: 0.08, metalness: 0.10,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matFilament = makeMat('mat_lamp_filament', 'emissive_core', {
    color: bulbHex, roughness: 0.14, metalness: 0.12,
    emissive: bulbHex, emissiveIntensity: nightMode ? 2.1 : 0.25,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.25,
    nightEmissive: bulbHex, nightEmissiveIntensity: 2.1,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emerald_brass;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.metal);
    if (matByName.mat_lamp_brass_dark) matByName.mat_lamp_brass_dark.color.set(p.metalDark);
    if (matByName.mat_lamp_felt) matByName.mat_lamp_felt.color.set(p.felt);
    if (matByName.mat_lamp_cord) matByName.mat_lamp_cord.color.set(p.cord);
    if (matByName.mat_lamp_pen_body) matByName.mat_lamp_pen_body.color.set(p.pen);
    if (matByName.mat_lamp_shade_glass) {
      matByName.mat_lamp_shade_glass.color.set(p.shade);
      setDayEmissive(matByName.mat_lamp_shade_glass, p.shade, 0.06);
      setNightEmissive(matByName.mat_lamp_shade_glass, p.shadeNight, 0.44);
    }
    if (matByName.mat_lamp_shade_inner) {
      matByName.mat_lamp_shade_inner.color.set(p.inner);
      setDayEmissive(matByName.mat_lamp_shade_inner, p.inner, 0.10);
      setNightEmissive(matByName.mat_lamp_shade_inner, p.innerNight, 1.15);
    }
    if (matByName.mat_lamp_filament) {
      matByName.mat_lamp_filament.color.set(bHex);
      setDayEmissive(matByName.mat_lamp_filament, bHex, 0.25);
      setNightEmissive(matByName.mat_lamp_filament, bHex, 2.1);
    }
  });

  // 1. Weighted Stepped Base Plinth
  const feltGeo = makeRoundedBox(L.baseW - 0.008 * S, L.feltH, L.baseD - 0.008 * S, 0.003 * S, { segments: 2, smoothness: L.smooth });
  const feltMesh = markNamedPart(makeMesh('lamp_felt_pad', feltGeo, matFelt));
  feltMesh.position.set(0, L.feltH * 0.5, 0);
  animGroup.add(feltMesh);
  feltGeo.dispose();

  const baseLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseLowerH, L.baseD, 0.008 * S, { segments: 2, smoothness: L.smooth, taper: 0.94 }));
  const baseLower = markNamedPart(makeMesh('lamp_base_lower', baseLowerGeo, matBrass));
  baseLower.position.set(0, L.feltH + L.baseLowerH * 0.5, 0);
  animGroup.add(baseLower);
  baseLowerGeo.dispose();

  const baseUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.024 * S, L.baseUpperH, L.baseD - 0.024 * S, 0.007 * S, { segments: 2, smoothness: L.smooth, taper: 0.90 }));
  const baseUpper = markNamedPart(makeMesh('lamp_base_upper', baseUpperGeo, matBrassDark));
  baseUpper.position.set(0, L.feltH + L.baseLowerH + L.baseUpperH * 0.5 - 0.002 * S, 0);
  animGroup.add(baseUpper);
  baseUpperGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_lamp_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2114';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B45A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5D68E';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EMERALD · 1909', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('lamp_maker_plaque', baseLower, matPlaqueDecal, [0.068 * S, 0.016 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Optional Structure Knob: Sculpted Brass Pen Tray & Fountain Pen
  if (L.hasPenTray) {
    const trayZ = L.baseD * 0.5 - 0.032 * S;
    const trayGeo = makeRecessedPanel(L.baseW * 0.72, 0.013 * S, 0.032 * S, 0.006 * S, 0.008 * S, 0.003 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('lamp_pen_tray', trayGeo, matBrass));
    trayMesh.position.set(0, L.baseTopY + 0.004 * S, trayZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const rPen = 0.0048 * S;
    const penBodyGeo = makeLatheProfile([
      [0, -0.048 * S],
      [rPen * 0.78, -0.046 * S],
      [rPen, -0.036 * S],
      [rPen, 0.028 * S],
      [rPen * 0.76, 0.038 * S],
      [0, 0.040 * S]
    ], 12);
    const penBody = markNamedPart(makeMesh('lamp_fountain_pen_body', penBodyGeo, matPen));
    penBody.rotation.z = -Math.PI * 0.5;
    penBody.rotation.y = 0.04;
    penBody.position.set(-0.004 * S, L.baseTopY + 0.007 * S, trayZ);
    animGroup.add(penBody);
    penBodyGeo.dispose();

    const penNibGeo = makeLatheProfile([
      [0, 0],
      [rPen * 0.72, 0.002 * S],
      [rPen * 0.42, 0.011 * S],
      [0, 0.019 * S]
    ], 10);
    const penNib = makeMesh('lamp_fountain_pen_nib', penNibGeo, matBrass);
    penNib.rotation.z = -Math.PI * 0.5;
    penNib.rotation.y = 0.04;
    penNib.position.set(0.034 * S, L.baseTopY + 0.007 * S, trayZ - 0.0015 * S);
    animGroup.add(penNib);
    penNibGeo.dispose();

    const penClipGeo = makeRoundedBox(0.028 * S, 0.003 * S, 0.003 * S, 0.001 * S, 1, 2.4);
    const penClip = makeMesh('lamp_fountain_pen_clip', penClipGeo, matBrass);
    penClip.position.set(-0.026 * S, L.baseTopY + 0.0125 * S, trayZ + 0.001 * S);
    animGroup.add(penClip);
    penClipGeo.dispose();
  }

  // Back-3/4 Detail: Rear Brass Cord Bushing & Coiled Braided Power Cord
  const rCord = 0.0046 * S;
  const grommetGeo = makeLatheProfile([
    [0, 0],
    [0.011 * S, 0],
    [0.011 * S, 0.006 * S],
    [0.008 * S, 0.015 * S],
    [0, 0.015 * S]
  ], 12);
  const grommet = makeMesh('lamp_cord_grommet', grommetGeo, matBrassDark);
  grommet.rotation.x = -Math.PI * 0.5;
  grommet.position.set(0, L.feltH + L.baseLowerH * 0.48, -L.baseD * 0.5 + 0.004 * S);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const cordY = rCord + 0.001 * S;
  const cordPts = [
    [0, L.feltH + L.baseLowerH * 0.48, -L.baseD * 0.5 - 0.004 * S],
    [0, cordY + 0.004 * S, -L.baseD * 0.5 - 0.028 * S],
    [0.028 * S, cordY, -L.baseD * 0.5 - 0.052 * S],
    [0.052 * S, cordY, -L.baseD * 0.5 - 0.034 * S],
    [0.036 * S, cordY, -L.baseD * 0.5 - 0.012 * S],
    [0.068 * S, cordY, -L.baseD * 0.5 - 0.006 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, rCord, 24, 8, { capEnds: true });
  const cordMesh = markNamedPart(makeMesh('lamp_power_cord', cordGeo, matCord));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 2. Turned Fluted Brass Column & Swan-Neck Yoke Cradle
  const collarGeo = makeLatheProfile([
    [0, 0],
    [0.044 * S, 0],
    [0.042 * S, 0.008 * S],
    [0.032 * S, 0.016 * S],
    [0.022 * S, 0.026 * S],
    [0, 0.026 * S]
  ], 18);
  const baseCollar = markNamedPart(makeMesh('lamp_base_collar', collarGeo, matBrass));
  baseCollar.position.set(0, L.baseTopY - 0.004 * S, L.stemZ);
  animGroup.add(baseCollar);
  collarGeo.dispose();

  const stemGeo = makeLatheProfile([
    [0, 0],
    [0.019 * S, 0.004 * S],
    [0.014 * S, L.stemH * 0.14],
    [0.021 * S, L.stemH * 0.24],
    [0.013 * S, L.stemH * 0.36],
    [0.012 * S, L.stemH * 0.78],
    [0.019 * S, L.stemH * 0.88],
    [0.015 * S, L.stemH],
    [0, L.stemH + 0.004 * S]
  ], 18);
  const stemMesh = markNamedPart(makeMesh('lamp_stem_column', stemGeo, matBrass));
  stemMesh.position.set(0, L.baseTopY + 0.014 * S, L.stemZ);
  animGroup.add(stemMesh);
  stemGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(0.0185 * S, 0.0042 * S, 8, 18);
  for (const [ri, ry] of [[1, L.baseTopY + 0.014 * S + L.stemH * 0.24], [2, L.baseTopY + 0.014 * S + L.stemH * 0.88]]) {
    const ring = makeMesh(`lamp_stem_ring_${ri}`, ringGeo, matBrassDark);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(0, ry, L.stemZ);
    animGroup.add(ring);
  }
  ringGeo.dispose();

  const swanPts = [
    [0, L.neckHubY, L.stemZ],
    [0, L.neckHubY + 0.044 * S, L.stemZ - 0.012 * S],
    [0, L.shadePivotY + 0.018 * S, L.stemZ + 0.014 * S],
    [0, L.shadePivotY + 0.004 * S, L.shadePivotZ - 0.048 * S]
  ];
  const swanGeo = makeTaperedTube(swanPts, [0.013 * S, 0.0115 * S, 0.0105 * S, 0.011 * S], 18, 10, { capEnds: true });
  const swanNeck = markNamedPart(makeMesh('lamp_swan_neck', swanGeo, matBrass));
  animGroup.add(swanNeck);
  swanGeo.dispose();

  const yokeHubZ = L.shadePivotZ - 0.052 * S;
  const yokeHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.028 * S, 0.030 * S, 0.006 * S, { segments: 2, smoothness: L.smooth }));
  const yokeHub = markNamedPart(makeMesh('lamp_yoke_hub', yokeHubGeo, matBrassDark));
  yokeHub.position.set(0, L.shadePivotY + 0.002 * S, yokeHubZ);
  animGroup.add(yokeHub);
  yokeHubGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0.002 * S],
    [0.012 * S, 0.009 * S],
    [0.016 * S, 0.012 * S],
    [0.016 * S, 0.022 * S],
    [0.011 * S, 0.026 * S],
    [0, 0.027 * S]
  ], 14);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const armPts = [
      [sx * 0.008 * S, L.shadePivotY + 0.002 * S, yokeHubZ],
      [sx * (L.yokeHalfW * 0.65), L.shadePivotY + 0.002 * S, yokeHubZ - 0.006 * S],
      [sx * (L.yokeHalfW + 0.004 * S), L.shadePivotY, yokeHubZ + 0.018 * S],
      [sx * L.yokeHalfW, L.shadePivotY, L.shadePivotZ]
    ];
    const armGeo = makeTaperedTube(armPts, 0.0072 * S, 16, 8, { capEnds: true });
    const armMesh = markNamedPart(makeMesh(`lamp_yoke_arm_${tag}`, armGeo, matBrass));
    animGroup.add(armMesh);
    armGeo.dispose();

    const knob = markNamedPart(makeMesh(`lamp_trunnion_knob_${tag}`, knobGeo, matBrassDark));
    knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(sx * (L.yokeHalfW - 0.004 * S), L.shadePivotY, L.shadePivotZ);
    animGroup.add(knob);

    makeStrutBetween(
      `lamp_trunnion_pin_${tag}`,
      [sx * (L.yokeHalfW - 0.002 * S), L.shadePivotY, L.shadePivotZ],
      [sx * (L.shadeW * 0.5 - 0.006 * S), L.shadePivotY, L.shadePivotZ],
      0.0055 * S,
      matBrass,
      { embed: 0.004 * S, radialSeg: 8, parent: animGroup }
    );
  }
  knobGeo.dispose();

  // 3. Interactive Pull-Chain Switch Lever (Mandatory hinge_mechanism lever_pivot)
  const switchHousingGeo = makeLatheProfile([
    [0, 0],
    [0.010 * S, 0.002 * S],
    [0.011 * S, 0.014 * S],
    [0.008 * S, 0.020 * S],
    [0, 0.020 * S]
  ], 12);
  const switchHousing = makeMesh('lamp_switch_housing', switchHousingGeo, matBrassDark);
  switchHousing.position.set(L.switchX, L.switchY, L.switchZ);
  animGroup.add(switchHousing);
  switchHousingGeo.dispose();

  makeStrutBetween(
    'lamp_switch_bracket',
    [0, L.neckHubY + 0.024 * S, L.stemZ],
    [L.switchX, L.switchY + 0.010 * S, L.switchZ],
    0.0048 * S,
    matBrass,
    { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
  );

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.switchX, L.switchY, L.switchZ], {
    role: 'switch_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-30, 30] },
    defaultOpenRatio: nightMode ? 1 : 0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', {
    rot: [nightMode ? 0.14 : -0.04, 0, 0]
  });

  const chainLen = Math.min(0.115 * S, L.switchY - L.baseTopY - 0.045 * S);
  const chainGeo = makeTaperedTube(
    [[0, 0.002 * S, 0], [0, -chainLen * 0.5, 0.002 * S], [0, -chainLen, 0]],
    0.0024 * S, 10, 6, { capEnds: true }
  );
  const chainMesh = markNamedPart(makeMesh('lamp_pull_chain', chainGeo, matBrass));
  leverOffset.add(chainMesh);
  chainGeo.dispose();

  const beadGeo = new THREE.SphereGeometry(0.0038 * S, 8, 6);
  for (const bf of [0.22, 0.45, 0.68, 0.88]) {
    const bead = makeMesh(`lamp_chain_bead_${Math.round(bf * 100)}`, beadGeo, matBrassDark);
    bead.position.set(0, -chainLen * bf, 0.0015 * S);
    leverOffset.add(bead);
  }
  beadGeo.dispose();

  const acornGeo = makeLatheProfile([
    [0, -0.022 * S],
    [0.0065 * S, -0.015 * S],
    [0.0085 * S, -0.006 * S],
    [0.0055 * S, 0.002 * S],
    [0, 0.004 * S]
  ], 12);
  const acornMesh = markNamedPart(makeMesh('lamp_pull_acorn', acornGeo, matBrass));
  acornMesh.position.set(0, -chainLen, 0);
  leverOffset.add(acornMesh);
  acornGeo.dispose();

  // 4. Hinged Cased Emerald-Green Glass Shade & Edison Bulb
  const shadePivot = markNamedPart(mountPivotAtLocal('shade_pivot', animGroup, [0, L.shadePivotY, L.shadePivotZ], {
    role: 'shade_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: (shadeTilt + 1) * 0.5
  }));
  const shadeTiltRad = shadeTilt * 0.52;
  const shadeOffset = makeOffsetGroup(shadePivot, 'shade_tilt_offset', { rot: [shadeTiltRad, 0, 0] });

  // Outer emerald glass hood extruded along X (2D u -> +Z, v -> +Y)
  const shadeOuterPts = [
    [0.068 * S, -0.022 * S],
    [0.064 * S, 0.016 * S],
    [0.042 * S, 0.048 * S],
    [0.0, 0.060 * S],
    [-0.044 * S, 0.048 * S],
    [-0.064 * S, 0.012 * S],
    [-0.066 * S, -0.036 * S],
    [-0.055 * S, -0.036 * S],
    [-0.052 * S, 0.008 * S],
    [-0.036 * S, 0.037 * S],
    [0.0, 0.048 * S],
    [0.034 * S, 0.038 * S],
    [0.052 * S, 0.012 * S],
    [0.056 * S, -0.022 * S]
  ];
  const shadeOuterGeo = makeBeveledExtrude(shadeOuterPts, L.shadeW, 0.0038 * S, {
    axis: 'x',
    cornerRadius: 0.003 * S,
    bevelSegments: 2
  });
  const shadeOuter = markNamedPart(makeMesh('lamp_shade_outer', shadeOuterGeo, matShadeGlass));
  shadeOffset.add(shadeOuter);
  shadeOuterGeo.dispose();

  // Milky white cased inner glass liner stepped inward >= 0.006 * S (zero Z-fighting)
  const shadeInnerPts = [
    [0.050 * S, -0.019 * S],
    [0.046 * S, 0.009 * S],
    [0.031 * S, 0.032 * S],
    [0.0, 0.041 * S],
    [-0.032 * S, 0.031 * S],
    [-0.046 * S, 0.006 * S],
    [-0.049 * S, -0.032 * S],
    [-0.042 * S, -0.032 * S],
    [-0.039 * S, 0.004 * S],
    [-0.027 * S, 0.025 * S],
    [0.0, 0.034 * S],
    [0.026 * S, 0.026 * S],
    [0.039 * S, 0.006 * S],
    [0.043 * S, -0.019 * S]
  ];
  const shadeInnerGeo = makeBeveledExtrude(shadeInnerPts, L.shadeW - 0.016 * S, 0.002 * S, {
    axis: 'x',
    cornerRadius: 0.002 * S,
    bevelSegments: 1
  });
  const shadeInner = markNamedPart(makeMesh('lamp_shade_inner', shadeInnerGeo, matShadeInner, false));
  shadeOffset.add(shadeInner);
  shadeInnerGeo.dispose();

  // Top Brass Spine Ridge & Rivets (Top-Down & Back-3/4 Polish)
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shadeW - 0.024 * S, 0.009 * S, 0.020 * S, 0.003 * S, { segments: 2, smoothness: L.smooth }));
  const shadeSpine = markNamedPart(makeMesh('lamp_shade_spine', spineGeo, matBrass));
  shadeSpine.position.set(0, 0.062 * S, -0.002 * S);
  shadeOffset.add(shadeSpine);
  spineGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0],
    [0.020 * S, 0.001 * S],
    [0.019 * S, 0.008 * S],
    [0.014 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cap = makeMesh(`lamp_shade_cap_${tag}`, capGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (L.shadeW * 0.5 - 0.003 * S), 0, 0);
    shadeOffset.add(cap);
  }
  capGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0036 * S, 8, 6);
  for (const [ri, rx] of [[1, -0.088 * S], [2, -0.032 * S], [3, 0.032 * S], [4, 0.088 * S]]) {
    const rv = makeMesh(`lamp_shade_rivet_${ri}`, rivetGeo, matBrassDark);
    rv.position.set(rx, 0.067 * S, -0.002 * S);
    shadeOffset.add(rv);
  }
  rivetGeo.dispose();

  // Edison Bulb Socket & Glowing Core (core_pivot Standard Energy Core)
  const bulbSocketGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0.002 * S],
    [0.014 * S, 0.026 * S],
    [0.011 * S, 0.032 * S],
    [0, 0.032 * S]
  ], 14);
  const bulbSocket = makeMesh('lamp_bulb_socket', bulbSocketGeo, matBrassDark);
  bulbSocket.rotation.z = Math.PI * 0.5;
  bulbSocket.position.set(0.066 * S, 0.004 * S, 0);
  shadeOffset.add(bulbSocket);
  bulbSocketGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', shadeOffset, [0.004 * S, 0.004 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x']
  }));

  const filamentGeo = makeTaperedTube(
    [
      [0.026 * S, 0, 0],
      [0.008 * S, 0.007 * S, 0.004 * S],
      [-0.014 * S, 0.006 * S, -0.004 * S],
      [-0.024 * S, 0, 0],
      [-0.014 * S, -0.006 * S, 0.004 * S],
      [0.008 * S, -0.007 * S, -0.004 * S],
      [0.026 * S, 0, 0]
    ],
    0.0026 * S, 16, 6, { capEnds: true }
  );
  const filamentMesh = markNamedPart(makeMesh('lamp_bulb_filament', filamentGeo, matFilament, false));
  corePivot.add(filamentMesh);
  filamentGeo.dispose();

  const bulbGeo = makeLatheProfile([
    [0, -0.036 * S],
    [0.014 * S, -0.032 * S],
    [0.022 * S, -0.018 * S],
    [0.022 * S, 0.004 * S],
    [0.014 * S, 0.022 * S],
    [0.011 * S, 0.032 * S],
    [0, 0.033 * S]
  ], 16);
  const bulbGlass = markNamedPart(makeMesh('lamp_bulb_glass', bulbGeo, matBulbGlass, false));
  bulbGlass.rotation.z = -Math.PI * 0.5;
  corePivot.add(bulbGlass);
  bulbGeo.dispose();

  // 5. Sockets & Analytical Colliders
  addSocket('interior_socket', shadeOffset, [0.004 * S, 0.004 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', shadeOffset, [0, 0.068 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.baseTopY + 0.010 * S, L.baseD * 0.5 - 0.032 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([feltMesh, baseLower, baseUpper, stemMesh, swanNeck], {
    name: 'col_lamp_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([shadeOuter, shadeSpine], {
    name: 'col_lamp_shade',
    type: 'box',
    parentNode: shadeOffset,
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