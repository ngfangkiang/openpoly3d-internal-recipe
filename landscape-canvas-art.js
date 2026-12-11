// Asset: landscape_canvas_art | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Framed stylized landscape canvas painting with stepped gallery liner, rear stretcher chassis,
// optional brass picture light with night glow, and engraved curator title plaque.

export const meta = {
  id: 'landscape_canvas_art',
  name: 'Landscape Canvas Art',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'gallery_decor', 'emissive_picture_light', 'customizable_colorway'],
  sceneTags: ['museum', 'gallery', 'interior', 'art', 'painting', 'canvas', 'landscape', 'frame', 'wall_decor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 34, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall-contact anchor centered on the frame back plane'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_sunset',
      options: ['alpine_sunset', 'coastal_azure', 'autumn_valley']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canvasWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.20,
      min: 0.80,
      max: 1.60,
      step: 0.10
    },
    hasPictureLight: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCuratorPlaque: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Alpine Sunset Gallery',
      values: { colorway: 'alpine_sunset', accentColor: '', canvasWidth: 1.20, hasPictureLight: true, hasCuratorPlaque: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Coastal Print',
      values: { colorway: 'coastal_azure', accentColor: '', canvasWidth: 0.80, hasPictureLight: false, hasCuratorPlaque: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Autumn Masterwork',
      values: { colorway: 'autumn_valley', accentColor: '', canvasWidth: 1.60, hasPictureLight: true, hasCuratorPlaque: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Gallery Glow',
      values: { colorway: 'alpine_sunset', accentColor: '#FF9E2C', canvasWidth: 1.20, hasPictureLight: true, hasCuratorPlaque: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Curated Seascape',
      values: { colorway: 'coastal_azure', accentColor: '#FFF2A6', canvasWidth: 1.40, hasPictureLight: false, hasCuratorPlaque: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'museum_velvet_stanchion',
    'gallery_oak_bench',
    'sculpted_pedestal_vitrine',
    'track_spotlight_rail'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_sunset', 'coastal_azure', 'autumn_valley'], 'alpine_sunset');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canvasWidth = clamp(options.canvasWidth, 0.80, 1.60, 1.20);
  const hasPictureLight = options.hasPictureLight !== undefined ? Boolean(options.hasPictureLight) : true;
  const hasCuratorPlaque = options.hasCuratorPlaque !== undefined ? Boolean(options.hasCuratorPlaque) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, canvasWidth, hasPictureLight, hasCuratorPlaque, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    alpine_sunset: {
      frame: '#6E4726', liner: '#F6EEDF', brass: '#D4A24C', steel: '#8A95A5',
      backing: '#A98A64', rubber: '#32363E', glow: '#FFAD42',
      title: 'ALPINE HORIZON', subtitle: 'OIL ON LINEN  ·  1924'
    },
    coastal_azure: {
      frame: '#8F6A44', liner: '#FAF6EE', brass: '#C7A052', steel: '#99A5B5',
      backing: '#B49A74', rubber: '#363C44', glow: '#FFF0B8',
      title: 'COASTAL COVE', subtitle: 'ACRYLIC STUDY  ·  1938'
    },
    autumn_valley: {
      frame: '#4F3320', liner: '#EFE4CE', brass: '#DFAA46', steel: '#7D8694',
      backing: '#9B7D5A', rubber: '#2D3038', glow: '#FF9E2C',
      title: 'AUTUMN VALLEY', subtitle: 'IMPASTO CANVAS  ·  1912'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_sunset;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const outerW = canvasWidth * S;
  const outerH = outerW * 0.66;
  const railW = 0.072 * S;
  const frameD = 0.068 * S;
  const linerW = 0.032 * S;
  const linerD = 0.044 * S;
  const innerW = outerW - (railW + linerW) * 2;
  const innerH = outerH - (railW + linerW) * 2;
  const canvasD = 0.022 * S;
  const canvasZ = frameD - 0.022 * S - canvasD * 0.5;
  const rRivet = 0.009 * S;
  const rLamp = 0.024 * S;
  const rWire = 0.0038 * S;
  const rBumper = 0.011 * S;
  const lightW = Math.min(outerW * 0.44, 0.52 * S);
  const lightY = outerH * 0.5 + 0.078 * S;
  const lightZ = frameD + 0.145 * S;
  const plaqueW = Math.min(outerW * 0.28, 0.30 * S);
  const plaqueH = 0.072 * S;
  const plaqueY = -outerH * 0.5 - 0.062 * S;

  const L = strictLayout({
    S, outerW, outerH, railW, frameD, linerW, linerD, innerW, innerH,
    canvasD, canvasZ, rRivet, rLamp, rWire, rBumper, lightW, lightY, lightZ,
    plaqueW, plaqueH, plaqueY, hasPictureLight, hasCuratorPlaque
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matFrame = makeMat('mat_art_frame', 'wood_natural', { color: pal.frame, roughness: 0.70, metalness: 0.03 });
  const matLinen = makeMat('mat_art_liner', 'cloth_accent', { color: pal.liner, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
  const matBacking = makeMat('mat_art_backing', 'secondary_trim', { color: pal.backing, roughness: 0.86, metalness: 0.0, microKind: 'cork' });
  const matRubber = makeMat('mat_art_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.90, metalness: 0.0, microKind: 'rubber' });
  const matBrass = makeMat('mat_art_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
  const matSteel = makeMat('mat_art_steel', 'metal_hardware', { color: pal.steel, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
  const matLampGlow = makeMat('mat_art_lamp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matPainting = makeCanvasDecal('mat_art_painting_decal', (ctx2d, w, h) => {
    if (colorway === 'coastal_azure') {
      const sky = ctx2d.createLinearGradient(0, 0, 0, h * 0.56);
      sky.addColorStop(0, '#2F78C8');
      sky.addColorStop(0.55, '#7BC6EA');
      sky.addColorStop(1, '#F6ECCB');
      ctx2d.fillStyle = sky;
      ctx2d.fillRect(0, 0, w, h);

      ctx2d.fillStyle = '#FFF7D6';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.24, h * 0.22, h * 0.095, 0, Math.PI * 2);
      ctx2d.fill();

      ctx2d.fillStyle = 'rgba(255, 252, 244, 0.88)';
      for (const [cx, cy, cr] of [[0.48, 0.19, 26], [0.54, 0.17, 32], [0.60, 0.20, 24], [0.78, 0.25, 22], [0.83, 0.24, 26]]) {
        ctx2d.beginPath();
        ctx2d.arc(w * cx, h * cy, cr, 0, Math.PI * 2);
        ctx2d.fill();
      }

      const sea = ctx2d.createLinearGradient(0, h * 0.52, 0, h);
      sea.addColorStop(0, '#1D6FA3');
      sea.addColorStop(0.45, '#29A0B1');
      sea.addColorStop(1, '#1A5E7A');
      ctx2d.fillStyle = sea;
      ctx2d.fillRect(0, h * 0.52, w, h * 0.48);

      ctx2d.fillStyle = '#C99B66';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.56, h * 0.56);
      ctx2d.quadraticCurveTo(w * 0.72, h * 0.34, w, h * 0.40);
      ctx2d.lineTo(w, h * 0.76);
      ctx2d.quadraticCurveTo(w * 0.76, h * 0.70, w * 0.56, h * 0.56);
      ctx2d.fill();

      ctx2d.fillStyle = '#568E48';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.62, h * 0.48);
      ctx2d.quadraticCurveTo(w * 0.78, h * 0.36, w, h * 0.40);
      ctx2d.lineTo(w, h * 0.50);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.fillStyle = '#F7F3EA';
      ctx2d.fillRect(w * 0.77, h * 0.25, w * 0.032, h * 0.14);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.764, h * 0.25);
      ctx2d.lineTo(w * 0.786, h * 0.205);
      ctx2d.lineTo(w * 0.808, h * 0.25);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.fillStyle = '#FFFDF5';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.30, h * 0.62);
      ctx2d.lineTo(w * 0.30, h * 0.46);
      ctx2d.lineTo(w * 0.37, h * 0.60);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = '#5A3A22';
      ctx2d.fillRect(w * 0.26, h * 0.62, w * 0.11, h * 0.025);

      ctx2d.strokeStyle = 'rgba(255, 250, 236, 0.65)';
      ctx2d.lineWidth = 4;
      for (const wy of [0.68, 0.78, 0.88]) {
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.06, h * wy);
        ctx2d.quadraticCurveTo(w * 0.28, h * (wy - 0.03), w * 0.52, h * wy);
        ctx2d.quadraticCurveTo(w * 0.74, h * (wy + 0.03), w * 0.94, h * (wy - 0.01));
        ctx2d.stroke();
      }
    } else if (colorway === 'autumn_valley') {
      const sky = ctx2d.createLinearGradient(0, 0, 0, h * 0.52);
      sky.addColorStop(0, '#5B7BA6');
      sky.addColorStop(0.55, '#E4B97E');
      sky.addColorStop(1, '#F7DFB2');
      ctx2d.fillStyle = sky;
      ctx2d.fillRect(0, 0, w, h);

      ctx2d.fillStyle = '#7D6A7B';
      ctx2d.beginPath();
      ctx2d.moveTo(0, h * 0.56);
      ctx2d.quadraticCurveTo(w * 0.25, h * 0.30, w * 0.52, h * 0.48);
      ctx2d.quadraticCurveTo(w * 0.78, h * 0.28, w, h * 0.50);
      ctx2d.lineTo(w, h);
      ctx2d.lineTo(0, h);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.fillStyle = '#9C5B2E';
      ctx2d.beginPath();
      ctx2d.moveTo(0, h * 0.62);
      ctx2d.quadraticCurveTo(w * 0.32, h * 0.46, w * 0.64, h * 0.64);
      ctx2d.quadraticCurveTo(w * 0.84, h * 0.54, w, h * 0.60);
      ctx2d.lineTo(w, h);
      ctx2d.lineTo(0, h);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.fillStyle = '#4A829E';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.44, h * 0.58);
      ctx2d.quadraticCurveTo(w * 0.58, h * 0.72, w * 0.36, h);
      ctx2d.lineTo(w * 0.62, h);
      ctx2d.quadraticCurveTo(w * 0.72, h * 0.74, w * 0.52, h * 0.58);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.fillStyle = '#8B857C';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.52, h * 0.75, w * 0.11, Math.PI, 0);
      ctx2d.lineTo(w * 0.63, h * 0.75);
      ctx2d.lineTo(w * 0.41, h * 0.75);
      ctx2d.fill();
      ctx2d.fillStyle = '#4A829E';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.52, h * 0.75, w * 0.065, Math.PI, 0);
      ctx2d.fill();

      const foliage = [
        [0.14, 0.72, 46, '#C93B2B'], [0.24, 0.76, 38, '#E68A2E'], [0.07, 0.80, 40, '#D95D2B'],
        [0.82, 0.70, 48, '#D6482A'], [0.91, 0.78, 42, '#E8A838'], [0.73, 0.78, 34, '#B83B28']
      ];
      for (const [fx, fy, fr, col] of foliage) {
        ctx2d.fillStyle = col;
        ctx2d.beginPath();
        ctx2d.arc(w * fx, h * fy, fr, 0, Math.PI * 2);
        ctx2d.fill();
      }
    } else {
      const sky = ctx2d.createLinearGradient(0, 0, 0, h * 0.62);
      sky.addColorStop(0, '#3D4C82');
      sky.addColorStop(0.45, '#C46874');
      sky.addColorStop(0.82, '#F5A45B');
      sky.addColorStop(1, '#FFE49C');
      ctx2d.fillStyle = sky;
      ctx2d.fillRect(0, 0, w, h);

      ctx2d.fillStyle = '#FFF3C4';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.52, h * 0.42, h * 0.125, 0, Math.PI * 2);
      ctx2d.fill();

      ctx2d.fillStyle = '#534974';
      ctx2d.beginPath();
      ctx2d.moveTo(0, h * 0.64);
      ctx2d.lineTo(w * 0.18, h * 0.30);
      ctx2d.lineTo(w * 0.36, h * 0.52);
      ctx2d.lineTo(w * 0.66, h * 0.24);
      ctx2d.lineTo(w * 0.86, h * 0.46);
      ctx2d.lineTo(w, h * 0.36);
      ctx2d.lineTo(w, h);
      ctx2d.lineTo(0, h);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.fillStyle = '#F7ECE6';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.18, h * 0.30);
      ctx2d.lineTo(w * 0.12, h * 0.40);
      ctx2d.lineTo(w * 0.17, h * 0.38);
      ctx2d.lineTo(w * 0.23, h * 0.41);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.66, h * 0.24);
      ctx2d.lineTo(w * 0.58, h * 0.36);
      ctx2d.lineTo(w * 0.65, h * 0.33);
      ctx2d.lineTo(w * 0.74, h * 0.36);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.fillStyle = '#2E4F46';
      ctx2d.beginPath();
      ctx2d.moveTo(0, h * 0.68);
      ctx2d.quadraticCurveTo(w * 0.28, h * 0.54, w * 0.56, h * 0.68);
      ctx2d.quadraticCurveTo(w * 0.80, h * 0.58, w, h * 0.66);
      ctx2d.lineTo(w, h);
      ctx2d.lineTo(0, h);
      ctx2d.closePath();
      ctx2d.fill();

      const lake = ctx2d.createLinearGradient(0, h * 0.68, 0, h);
      lake.addColorStop(0, '#E8925A');
      lake.addColorStop(0.5, '#6C5E8C');
      lake.addColorStop(1, '#333C60');
      ctx2d.fillStyle = lake;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.26, h * 0.68);
      ctx2d.quadraticCurveTo(w * 0.50, h * 0.75, w * 0.78, h * 0.68);
      ctx2d.lineTo(w * 0.90, h);
      ctx2d.lineTo(w * 0.12, h);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.fillStyle = '#FFE49C';
      for (const [ry, rw] of [[0.73, 0.22], [0.79, 0.17], [0.85, 0.12], [0.91, 0.08]]) {
        ctx2d.fillRect(w * (0.52 - rw * 0.5), h * ry, w * rw, 5);
      }

      ctx2d.fillStyle = '#1D3730';
      for (const [tx, ty, th] of [[0.08, 0.92, 68], [0.15, 0.95, 56], [0.86, 0.94, 62], [0.93, 0.91, 74]]) {
        ctx2d.beginPath();
        ctx2d.moveTo(w * tx, h * ty - th);
        ctx2d.lineTo(w * tx - 18, h * ty);
        ctx2d.lineTo(w * tx + 18, h * ty);
        ctx2d.closePath();
        ctx2d.fill();
      }
    }

    ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.06)';
    ctx2d.lineWidth = 1;
    for (let x = 0; x < w; x += 8) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x, h);
      ctx2d.stroke();
    }
  }, { width: 512, height: 320, roughness: 0.58, metalness: 0.02, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_sunset;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_art_frame) matByName.mat_art_frame.color.set(p.frame);
    if (matByName.mat_art_liner) matByName.mat_art_liner.color.set(p.liner);
    if (matByName.mat_art_brass) matByName.mat_art_brass.color.set(p.brass);
    if (matByName.mat_art_steel) matByName.mat_art_steel.color.set(p.steel);
    if (matByName.mat_art_backing) matByName.mat_art_backing.color.set(p.backing);
    if (matByName.mat_art_lamp_glow) {
      matByName.mat_art_lamp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_art_lamp_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_art_lamp_glow, gHex, 1.55);
    }
  });

  // Outer sculpted gallery frame rails (4 non-overlapping miter-stepped rails)
  const hRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.outerW, L.railW, L.frameD, 0.012 * S, 2, smoothVal));
  const vRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.outerH - L.railW * 2 + 0.008 * S, L.frameD, 0.012 * S, 2, smoothVal));
  const frameTop = markNamedPart(makeMesh('frame_rail_top', hRailGeo, matFrame));
  frameTop.position.set(0, L.outerH * 0.5 - L.railW * 0.5, L.frameD * 0.5);
  const frameBot = markNamedPart(makeMesh('frame_rail_bot', hRailGeo, matFrame));
  frameBot.position.set(0, -L.outerH * 0.5 + L.railW * 0.5, L.frameD * 0.5);
  const frameLeft = markNamedPart(makeMesh('frame_rail_l', vRailGeo, matFrame));
  frameLeft.position.set(-L.outerW * 0.5 + L.railW * 0.5, 0, L.frameD * 0.5);
  const frameRight = markNamedPart(makeMesh('frame_rail_r', vRailGeo, matFrame));
  frameRight.position.set(L.outerW * 0.5 - L.railW * 0.5, 0, L.frameD * 0.5);
  animGroup.add(frameTop, frameBot, frameLeft, frameRight);
  hRailGeo.dispose(); vRailGeo.dispose();

  // Recessed cream linen gallery liner (stepped back from outer frame face)
  const linerZ = L.frameD - 0.010 * S - L.linerD * 0.5;
  const hLinerGeo = makeRoundedBox(L.outerW - L.railW * 2 + 0.010 * S, L.linerW, L.linerD, 0.006 * S, 1, 2.5);
  const vLinerGeo = makeRoundedBox(L.linerW, L.innerH + 0.008 * S, L.linerD, 0.006 * S, 1, 2.5);
  const linerTop = markNamedPart(makeMesh('liner_rail_top', hLinerGeo, matLinen));
  linerTop.position.set(0, L.innerH * 0.5 + L.linerW * 0.5, linerZ);
  const linerBot = markNamedPart(makeMesh('liner_rail_bot', hLinerGeo, matLinen));
  linerBot.position.set(0, -L.innerH * 0.5 - L.linerW * 0.5, linerZ);
  const linerLeft = markNamedPart(makeMesh('liner_rail_l', vLinerGeo, matLinen));
  linerLeft.position.set(-L.innerW * 0.5 - L.linerW * 0.5, 0, linerZ);
  const linerRight = markNamedPart(makeMesh('liner_rail_r', vLinerGeo, matLinen));
  linerRight.position.set(L.innerW * 0.5 + L.linerW * 0.5, 0, linerZ);
  animGroup.add(linerTop, linerBot, linerLeft, linerRight);
  hLinerGeo.dispose(); vLinerGeo.dispose();

  // Stretched canvas substrate + high-resolution procedural landscape painting face
  const canvasGeo = makeRoundedBox(L.innerW + 0.012 * S, L.innerH + 0.012 * S, L.canvasD, 0.004 * S, 1, 2.4);
  const canvasMesh = markNamedPart(makeMesh('canvas_substrate', canvasGeo, matLinen));
  canvasMesh.position.set(0, 0, L.canvasZ);
  animGroup.add(canvasMesh);
  canvasGeo.dispose();

  mountSurfaceDecal('canvas_painting_face', canvasMesh, matPainting, [L.innerW * 0.99, L.innerH * 0.99], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4 Sculpted brass corner L-clasps + chunky 1.5x domed rivets
  const claspPts = [
    [-0.044 * S, 0.044 * S], [0.044 * S, 0.044 * S], [0.044 * S, 0.010 * S],
    [0.010 * S, 0.010 * S], [0.010 * S, -0.044 * S], [-0.044 * S, -0.044 * S]
  ];
  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(claspPts, 0.014 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const corners = [
    ['tl', -1, 1, 0],
    ['tr', 1, 1, -Math.PI * 0.5],
    ['br', 1, -1, Math.PI],
    ['bl', -1, -1, Math.PI * 0.5]
  ];
  for (const [tag, sx, sy, rotZ] of corners) {
    const cx = sx * (L.outerW * 0.5 - 0.036 * S);
    const cy = sy * (L.outerH * 0.5 - 0.036 * S);
    const clasp = makeMesh(`frame_corner_clasp_${tag}`, claspGeo, matBrass);
    clasp.position.set(cx, cy, L.frameD + 0.003 * S);
    clasp.rotation.z = rotZ;
    animGroup.add(clasp);

    const r1 = makeMesh(`frame_rivet_${tag}_1`, rivetGeo, matBrass);
    r1.position.set(cx - sx * 0.022 * S, cy + sy * 0.012 * S, L.frameD + 0.010 * S);
    const r2 = makeMesh(`frame_rivet_${tag}_2`, rivetGeo, matBrass);
    r2.position.set(cx + sx * 0.012 * S, cy - sy * 0.022 * S, L.frameD + 0.010 * S);
    animGroup.add(r1, r2);
  }
  claspGeo.dispose(); rivetGeo.dispose();

  // Back-3/4 Museum Detail: Kraft dust backing, pine stretcher bars, D-rings, hanging wire & wall bumpers
  const backBoardGeo = makeRoundedBox(L.outerW - L.railW * 1.85, L.outerH - L.railW * 1.85, 0.010 * S, 0.003 * S, 1, 2.5);
  const backBoard = markNamedPart(makeMesh('rear_dust_backing', backBoardGeo, matBacking));
  backBoard.position.set(0, 0, 0.018 * S);
  animGroup.add(backBoard);
  backBoardGeo.dispose();

  const barW = 0.036 * S;
  const barD = 0.014 * S;
  const stretchHGeo = makeRoundedBox(L.innerW - 0.02 * S, barW, barD, 0.004 * S, 1, 2.6);
  const stretchVGeo = makeRoundedBox(barW, L.innerH - 0.02 * S, barD, 0.004 * S, 1, 2.6);
  const stretchTop = makeMesh('rear_stretcher_top', stretchHGeo, matFrame);
  stretchTop.position.set(0, L.innerH * 0.5 - barW * 0.5 - 0.01 * S, 0.009 * S);
  const stretchBot = makeMesh('rear_stretcher_bot', stretchHGeo, matFrame);
  stretchBot.position.set(0, -L.innerH * 0.5 + barW * 0.5 + 0.01 * S, 0.009 * S);
  const stretchCenter = markNamedPart(makeMesh('rear_stretcher_center', stretchVGeo, matFrame));
  stretchCenter.position.set(0, 0, 0.009 * S);
  animGroup.add(stretchTop, stretchBot, stretchCenter);
  stretchHGeo.dispose(); stretchVGeo.dispose();

  const wireAnchorX = L.outerW * 0.5 - L.railW * 0.55;
  const wireAnchorY = L.outerH * 0.22;
  const dRingPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, 0.008 * S, 0.003 * S, 1, 2.6));
  const dRingLoopGeo = new THREE.TorusGeometry(0.013 * S, 0.0035 * S, 6, 12);
  const bumperGeo = new THREE.CylinderGeometry(L.rBumper, L.rBumper * 1.1, 0.012 * S, 8);
  bumperGeo.rotateX(Math.PI * 0.5);

  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    const plate = makeMesh(`rear_dring_plate_${side}`, dRingPlateGeo, matSteel);
    plate.position.set(sgn * wireAnchorX, wireAnchorY, 0.004 * S);
    const loop = makeMesh(`rear_dring_loop_${side}`, dRingLoopGeo, matSteel);
    loop.position.set(sgn * (wireAnchorX - 0.010 * S), wireAnchorY, 0.003 * S);
    const bumper = makeMesh(`rear_wall_bumper_${side}`, bumperGeo, matRubber);
    bumper.position.set(sgn * (L.outerW * 0.5 - L.railW * 0.5), -L.outerH * 0.5 + L.railW * 0.5, 0.001 * S);
    animGroup.add(plate, loop, bumper);
  }
  dRingPlateGeo.dispose(); dRingLoopGeo.dispose(); bumperGeo.dispose();

  const wireGeo = makeTaperedTube(
    [
      [-wireAnchorX + 0.012 * S, wireAnchorY, 0.004 * S],
      [-wireAnchorX * 0.45, wireAnchorY + 0.048 * S, 0.003 * S],
      [0, wireAnchorY + 0.088 * S, 0.002 * S],
      [wireAnchorX * 0.45, wireAnchorY + 0.048 * S, 0.003 * S],
      [wireAnchorX - 0.012 * S, wireAnchorY, 0.004 * S]
    ],
    L.rWire, 14, 6
  );
  const hangWire = markNamedPart(makeMesh('rear_hanging_wire', wireGeo, matSteel));
  animGroup.add(hangWire);
  wireGeo.dispose();

  // Optional Brass Museum Picture Light (structure knob)
  if (L.hasPictureLight) {
    const mountPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lightW * 0.56, 0.044 * S, 0.022 * S, 0.006 * S, 1, 2.5));
    const mountPlate = markNamedPart(makeMesh('picture_light_mount', mountPlateGeo, matBrass));
    mountPlate.position.set(0, L.outerH * 0.5 - 0.006 * S, 0.011 * S);
    animGroup.add(mountPlate);
    mountPlateGeo.dispose();

    const armSpanX = L.lightW * 0.22;
    for (const sgn of [-1, 1]) {
      const side = sgn > 0 ? 'l' : 'r';
      const armGeo = makeTaperedTube(
        [
          [sgn * armSpanX, L.outerH * 0.5 - 0.010 * S, 0.014 * S],
          [sgn * armSpanX, L.outerH * 0.5 + 0.056 * S, L.frameD * 0.55],
          [sgn * armSpanX, L.lightY + 0.028 * S, L.lightZ * 0.72],
          [sgn * armSpanX, L.lightY + 0.004 * S, L.lightZ - 0.004 * S]
        ],
        0.0085 * S, 12, 8
      );
      const arm = makeMesh(`picture_light_arm_${side}`, armGeo, matBrass);
      animGroup.add(arm);
      armGeo.dispose();
    }

    const hoodLen = L.lightW;
    const hoodGeo = makeLatheProfile(
      [
        [0, -hoodLen * 0.5],
        [L.rLamp * 0.82, -hoodLen * 0.5],
        [L.rLamp, -hoodLen * 0.45],
        [L.rLamp, hoodLen * 0.45],
        [L.rLamp * 0.82, hoodLen * 0.5],
        [0, hoodLen * 0.5]
      ],
      12
    );
    hoodGeo.rotateZ(-Math.PI * 0.5);
    const lightHood = markNamedPart(makeMesh('picture_light_hood', hoodGeo, matBrass));
    lightHood.position.set(0, L.lightY, L.lightZ);
    animGroup.add(lightHood);
    hoodGeo.dispose();

    const diffuserGeo = makeRoundedBox(hoodLen * 0.84, 0.014 * S, 0.022 * S, 0.005 * S, 1, 2.4);
    const diffuser = markNamedPart(makeMesh('picture_light_diffuser', diffuserGeo, matLampGlow, false));
    diffuser.position.set(0, L.lightY - L.rLamp * 0.76, L.lightZ - 0.004 * S);
    diffuser.rotation.x = 0.35;
    animGroup.add(diffuser);
    diffuserGeo.dispose();
  }

  // Optional Brass Curator Title Plaque (structure knob)
  if (L.hasCuratorPlaque) {
    const stemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.052 * S, 0.014 * S, 0.004 * S, 1, 2.6));
    const plaqueStem = makeMesh('curator_plaque_stem', stemGeo, matBrass);
    plaqueStem.position.set(0, -L.outerH * 0.5 - 0.018 * S, 0.016 * S);
    animGroup.add(plaqueStem);
    stemGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.018 * S, 0.006 * S, 2, 2.5));
    const plaqueMesh = markNamedPart(makeMesh('curator_plaque_plate', plaqueGeo, matBrass));
    plaqueMesh.position.set(0, L.plaqueY, 0.018 * S);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_art_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B241B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#DFB45A';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#F5DFAA';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.font = 'bold 24px Georgia, serif';
      ctx2d.fillText(pal.title, w * 0.5, h * 0.38, w - 28);
      ctx2d.fillStyle = '#C7A66B';
      ctx2d.font = '14px sans-serif';
      ctx2d.fillText(pal.subtitle, w * 0.5, h * 0.70, w - 28);
    }, { width: 256, height: 96, roughness: 0.34, metalness: 0.25, transparent: false });

    mountSurfaceDecal('curator_plaque_text', plaqueMesh, matPlaqueDecal, [L.plaqueW * 0.88, L.plaqueH * 0.76], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  addSocket('wall_mount', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'prop_small' });
  addAutoCollider(animGroup, {
    name: 'col_canvas_frame',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}