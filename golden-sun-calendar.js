// Asset: golden_sun_calendar | Pack: holiday | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'golden_sun_calendar',
  name: 'Golden Sun Calendar',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.75,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotary_mechanism', 'luminaire_signage', 'customizable_colorway'],
  sceneTags: ['fantasy', 'calendar', 'astrolabe', 'solstice', 'ancient', 'relic'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Floating core socket above the central sun for magic glyphs or status effects',
    interior_socket: 'Lower base socket for power core inserts'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'solstice_gold',
      options: ['solstice_gold', 'ancient_bronze', 'celestial_platinum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    calendarRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.85,
      min: 0.65,
      max: 1.15,
      step: 0.05
    },
    hasZodiacEngravings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    rotationAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Solstice Gold Calendar',
      values: { colorway: 'solstice_gold', accentColor: '', calendarRadius: 0.85, hasZodiacEngravings: true, rotationAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minor Astrolabe',
      values: { colorway: 'ancient_bronze', accentColor: '', calendarRadius: 0.65, hasZodiacEngravings: false, rotationAmount: 0.25, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Great Eclipse Calendar',
      values: { colorway: 'solstice_gold', accentColor: '#FF3B6B', calendarRadius: 1.15, hasZodiacEngravings: true, rotationAmount: 0.5, nightMode: true, scale: 1.3 }
    },
    night_or_state: {
      label: 'Midnight Leyline Nexus',
      values: { colorway: 'celestial_platinum', accentColor: '#00E5FF', calendarRadius: 0.90, hasZodiacEngravings: true, rotationAmount: 0.75, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Anomalous Zenith Astrolabe',
      values: { colorway: 'ancient_bronze', accentColor: '#FF9E2C', calendarRadius: 1.00, hasZodiacEngravings: true, rotationAmount: 0.12, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'celestial_star_key',
    'ancient_stone_obelisk',
    'astral_projection_globe',
    'magical_solstice_crystal'
  ],
  trademarkNotice: 'Golden Sun is a trademark of Nintendo/Camelot Software Planning. Created under non-commercial fan-art licensing.'
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['solstice_gold', 'ancient_bronze', 'celestial_platinum'], 'solstice_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const calendarRadius = clamp(options.calendarRadius, 0.65, 1.15, 0.85);
  const hasZodiacEngravings = options.hasZodiacEngravings !== undefined ? Boolean(options.hasZodiacEngravings) : true;
  const rotationAmount = clamp(options.rotationAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, calendarRadius, hasZodiacEngravings, rotationAmount, nightMode, scale: scaleVal
  });

  const PALETTES = {
    solstice_gold:      { metal: '#E6B84C', stone: '#5A5650', iron: '#2A2927', glow: '#FFCA3A', accent: '#FF9E2C' },
    ancient_bronze:     { metal: '#B08854', stone: '#42454B', iron: '#222326', glow: '#FF8000', accent: '#FF5E00' },
    celestial_platinum: { metal: '#D6E2E8', stone: '#3F4E56', iron: '#1A2226', glow: '#00E5FF', accent: '#3BFFD5' }
  };
  const pal = PALETTES[colorway] || PALETTES.solstice_gold;
  const glowHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const baseW = 1.1 * S;
  const baseH = 0.22 * S;
  const baseD = 1.1 * S;
  const dialRadius = calendarRadius * S;
  const sunRadius = 0.22 * S;
  const ringThick = 0.045 * S;
  const pivotY = baseH + 0.08 * S;

  const L = strictLayout({ S, baseW, baseH, baseD, dialRadius, sunRadius, ringThick, pivotY });

  const matMetal = makeMat('mat_astrolabe_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92 });
  const matStone = makeMat('mat_astrolabe_stone', 'stone_mineral', { color: pal.stone, roughness: 0.82, metalness: 0.03 });
  const matIron = makeMat('mat_astrolabe_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84 });
  const matGlow = makeMat('mat_astrolabe_glow', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.solstice_gold;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_astrolabe_metal) matByName.mat_astrolabe_metal.color.set(p.metal);
    if (matByName.mat_astrolabe_stone) matByName.mat_astrolabe_stone.color.set(p.stone);
    if (matByName.mat_astrolabe_iron) matByName.mat_astrolabe_iron.color.set(p.iron);
    if (matByName.mat_astrolabe_glow) {
      matByName.mat_astrolabe_glow.color.set(gHex);
      setDayEmissive(matByName.mat_astrolabe_glow, gHex, 0.25);
      setNightEmissive(matByName.mat_astrolabe_glow, gHex, 1.45);
    }
  });

  // Base: Ancient Runed Stone Pedestal (Octagonal Plinth)
  const baseGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(L.baseW * 0.5, L.baseW * 0.52, L.baseH, 8)));
  const baseMesh = markNamedPart(makeMesh('astrolabe_pedestal', baseGeo, matStone));
  baseMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Iron ring cladding the stone pedestal base
  const trimGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(L.baseW * 0.51, L.baseW * 0.51, L.baseH * 0.25, 8, 1, true)));
  const trimMesh = makeMesh('astrolabe_pedestal_trim', trimGeo, matIron);
  trimMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(trimMesh);
  trimGeo.dispose();

  // Decorative corner/compass brackets around the base
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, L.baseH + 0.02 * S, 0.08 * S, 0.015 * S, 1, 3.0));
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2;
    const bracket = makeMesh(`astrolabe_bracket_${i}`, bracketGeo, matMetal);
    bracket.position.set(Math.cos(angle) * (L.baseW * 0.5), L.baseH * 0.5, Math.sin(angle) * (L.baseW * 0.5));
    bracket.rotation.y = -angle + Math.PI / 2;
    animGroup.add(bracket);
  }
  bracketGeo.dispose();

  // Central Sun Core (Golden Sphere inside the astrolabe structure)
  const sunCenterY = L.pivotY + L.dialRadius * 0.55;
  const sunGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.sunRadius, 1)));
  const sunMesh = markNamedPart(makeMesh('astrolabe_sun_core', sunGeo, matGlow));
  sunMesh.position.set(0, sunCenterY, 0);
  animGroup.add(sunMesh);
  sunGeo.dispose();

  // Sunburst Rays on base
  const sunRayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.04 * S, 0.012 * S, 0.24 * S, 0.005 * S, 1, 3.0));
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    const ray = makeMesh(`base_ray_${i}`, sunRayGeo, matMetal);
    ray.position.set(Math.cos(angle) * (L.baseW * 0.32), L.baseH + 0.006 * S, Math.sin(angle) * (L.baseW * 0.32));
    ray.rotation.y = -angle;
    animGroup.add(ray);
  }
  sunRayGeo.dispose();

  // Central Rotating Calibrator Pivot
  const rotPivot = markNamedPart(mountPivotAtLocal('dial_rotator', animGroup, [0, L.pivotY, 0], {
    role: 'rotator',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 360] },
    defaultOpenRatio: rotationAmount
  }));
  const rotOffset = makeOffsetGroup(rotPivot, 'dial_rot_offset', { rot: [0, rotationAmount * Math.PI * 2, 0] });

  // Main Outer Calibrated Ring (The Zodiac Frame)
  const ringRadius = L.dialRadius;
  const outerRingGeo = new THREE.TorusGeometry(ringRadius, L.ringThick, 10, 48);
  const outerRing = markNamedPart(makeMesh('astrolabe_main_ring', outerRingGeo, matMetal));
  outerRing.position.set(0, sunCenterY - L.pivotY, 0);
  outerRing.rotation.y = Math.PI / 2; // Face fwd
  rotOffset.add(outerRing);
  outerRingGeo.dispose();

  // Inner Orbital Track Ring (Rotates in opposition for complexity)
  const innerRingRadius = ringRadius * 0.78;
  const innerRingGeo = new THREE.TorusGeometry(innerRingRadius, L.ringThick * 0.65, 8, 36);
  const innerRing = makeMesh('astrolabe_inner_ring', innerRingGeo, matIron);
  innerRing.position.set(0, sunCenterY - L.pivotY, 0);
  innerRing.rotation.x = Math.PI / 2; // Horizontal flat alignment
  innerRing.rotation.y = -rotationAmount * Math.PI * 4; // Extra gear counter rotation
  rotOffset.add(innerRing);
  innerRingGeo.dispose();

  // Zodiac Sigils Decal on the flat top of the stone pedestal
  const matZodiacDecal = makeCanvasDecal('mat_zodiac_runes', (ctx, w, h) => {
    ctx.fillStyle = 'rgba(0,0,0,0)';
    ctx.clearRect(0, 0, w, h);

    // Border lines
    ctx.strokeStyle = '#D4A24C';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#B08854';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
    ctx.stroke();

    if (hasZodiacEngravings) {
      // Golden Sun Elemental symbols drawing (Solar, Lunar, Stars)
      ctx.fillStyle = '#E6B84C';
      ctx.font = 'bold 22px serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const icons = ['☀', '☽', '★', '☿', '♀', '♂', '♃', '♄'];
      for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4;
        const cx = w * 0.5 + Math.cos(ang) * (w * 0.42);
        const cy = h * 0.5 + Math.sin(ang) * (h * 0.42);
        ctx.fillText(icons[i], cx, cy, 30);
      }
    }
  }, { width: 256, height: 256, roughness: 0.68, metalness: 0.12 });

  mountSurfaceDecal('zodiac_runic_face', baseMesh, matZodiacDecal, [L.baseW * 0.88, L.baseW * 0.88], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // Solstice Indicator Needle / Hand
  const needleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.016 * S, L.dialRadius * 0.85, 0.005 * S, 1, 3.0));
  const needle = makeMesh('astrolabe_solstice_pointer', needleGeo, matMetal);
  needle.position.set(0, sunCenterY - L.pivotY, 0.02 * S);
  needle.rotation.z = rotationAmount * Math.PI * 1.5; // Sweep based on rotation state
  rotOffset.add(needle);
  needleGeo.dispose();

  // Sockets for customization/magic links
  addSocket('top_stack', animGroup, [0, sunCenterY + L.sunRadius + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.baseH + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_astrolabe_base',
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