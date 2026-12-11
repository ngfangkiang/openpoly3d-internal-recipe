// Asset: frameless_wall_clock | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Minimalist frameless architectural wall clock with articulated Z-axis clock hands,
// sculpted 3D indices, detailed rear quartz movement housing, and optional night halo.

export const meta = {
  id: 'frameless_wall_clock',
  name: 'Frameless Wall Clock',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mounted', 'timepiece_display', 'illuminated_halo', 'customizable_colorway'],
  sceneTags: ['clock', 'wall_clock', 'frameless', 'minimalist', 'interior', 'timepiece', 'modern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall mounting anchor plane (+Z outward normal, +Y up)',
    top_stack: 'Top rim perch for tiny decorative accents or status indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nordic_walnut',
      options: ['nordic_walnut', 'gallery_marble', 'matte_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    clockDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.30,
      max: 0.62,
      step: 0.04
    },
    indexStyle: {
      type: 'select',
      group: 'structure',
      default: 'baton_indices',
      options: ['baton_indices', 'minimal_dots', 'floating_ring']
    },
    hasBacklightHalo: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hourPosition: {
      type: 'number',
      group: 'state',
      default: 10.17,
      min: 0.0,
      max: 12.0,
      step: 0.25
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Nordic Walnut 10:10',
      values: {
        colorway: 'nordic_walnut',
        accentColor: '',
        clockDiameter: 0.42,
        indexStyle: 'baton_indices',
        hasBacklightHalo: true,
        hourPosition: 10.17,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Marble Dot Clock',
      values: {
        colorway: 'gallery_marble',
        accentColor: '',
        clockDiameter: 0.30,
        indexStyle: 'minimal_dots',
        hasBacklightHalo: false,
        hourPosition: 3.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Floating-Ring Clock',
      values: {
        colorway: 'matte_obsidian',
        accentColor: '',
        clockDiameter: 0.62,
        indexStyle: 'floating_ring',
        hasBacklightHalo: true,
        hourPosition: 10.17,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Obsidian Night Halo',
      values: {
        colorway: 'matte_obsidian',
        accentColor: '#00E5FF',
        clockDiameter: 0.46,
        indexStyle: 'baton_indices',
        hasBacklightHalo: true,
        hourPosition: 8.33,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Gallery Floating Ring',
      values: {
        colorway: 'gallery_marble',
        accentColor: '#FF9E2C',
        clockDiameter: 0.50,
        indexStyle: 'floating_ring',
        hasBacklightHalo: false,
        hourPosition: 1.75,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'minimalist_desk_calendar',
    'architectural_wall_sconce',
    'analog_weather_barometer',
    'floating_walnut_wall_shelf'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nordic_walnut', 'gallery_marble', 'matte_obsidian'], 'nordic_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const clockDiameter = clamp(options.clockDiameter, 0.30, 0.62, 0.42);
  const indexStyle = pick(options.indexStyle, ['baton_indices', 'minimal_dots', 'floating_ring'], 'baton_indices');
  const hasBacklightHalo = options.hasBacklightHalo !== undefined ? Boolean(options.hasBacklightHalo) : true;
  const hourPosition = clamp(options.hourPosition, 0.0, 12.0, 10.17);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, clockDiameter, indexStyle, hasBacklightHalo, hourPosition, nightMode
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
    nordic_walnut: {
      dial: '#8B5E3C',
      dialSlot: 'wood_natural',
      dialMicro: 'wood',
      dialRough: 0.72,
      housing: '#2D323A',
      metal: '#D4A24C',
      handMain: '#D4A24C',
      second: '#D9483B',
      halo: '#FF9E2C',
      tickInk: '#F4E5CE',
      subInk: '#E3CAA5'
    },
    gallery_marble: {
      dial: '#E7E1D6',
      dialSlot: 'stone_mineral',
      dialMicro: 'stone',
      dialRough: 0.84,
      housing: '#3B3835',
      metal: '#3A414A',
      handMain: '#2E343D',
      second: '#D4A24C',
      halo: '#FFE2A8',
      tickInk: '#4A4E57',
      subInk: '#767B84'
    },
    matte_obsidian: {
      dial: '#262B33',
      dialSlot: 'primary_surface',
      dialMicro: 'panel_lines',
      dialRough: 0.82,
      housing: '#1C2026',
      metal: '#C5D0DC',
      handMain: '#DCE5EF',
      second: '#00C8E8',
      halo: '#00E5FF',
      tickInk: '#A7B5C6',
      subInk: '#7E8D9E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.nordic_walnut;
  const secondHex = resolveHex(accentColor, pal.second);
  const haloHex = resolveHex(accentColor, pal.halo);

  const S = clockDiameter / 0.42;
  const rDial = clockDiameter * 0.5;
  const dialThick = 0.018 * S;
  const zDialBack = 0.024 * S;
  const zDialFront = zDialBack + dialThick;
  const flatCapDiam = (rDial - 0.010 * S) * 2;
  const housingW = Math.min(0.115 * S, rDial * 0.62);
  const housingH = Math.min(0.125 * S, rDial * 0.68);
  const housingD = 0.028 * S;
  const rOuterRing = rDial * 1.12;
  const rHub = 0.015 * S;
  const L = strictLayout({
    S, rDial, dialThick, zDialBack, zDialFront, flatCapDiam,
    housingW, housingH, housingD, rOuterRing, rHub,
    hasBacklightHalo,
    isFloatingRing: indexStyle === 'floating_ring',
    isMinimalDots: indexStyle === 'minimal_dots'
  });

  const matDial = makeMat('mat_clock_dial', pal.dialSlot, {
    color: pal.dial,
    roughness: pal.dialRough,
    metalness: 0.02,
    microTexture: true,
    microKind: pal.dialMicro,
    weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
  });
  const matHousing = makeMat('mat_clock_housing', 'secondary_trim', {
    color: pal.housing,
    roughness: 0.78,
    metalness: 0.06,
    microTexture: true,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_clock_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matHandMain = makeMat('mat_clock_hand_main', 'metal_hardware', {
    color: pal.handMain,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSecondHand = makeMat('mat_clock_second_hand', 'primary_surface', {
    color: secondHex,
    roughness: 0.38,
    metalness: 0.14
  });
  const matCopper = makeMat('mat_clock_copper', 'metal_hardware', {
    color: '#C87D4B',
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBattery = makeMat('mat_clock_battery', 'secondary_trim', {
    color: '#2F6FD6',
    roughness: 0.44,
    metalness: 0.18
  });
  const matHalo = makeMat('mat_clock_halo', 'emissive_core', {
    color: haloHex,
    roughness: 0.14,
    metalness: 0.05,
    emissive: haloHex,
    emissiveIntensity: nightMode ? 1.45 : 0.08,
    dayEmissive: haloHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: haloHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nordic_walnut;
    const sHex = rHex(applied.accentColor, p.second);
    const hHex = rHex(applied.accentColor, p.halo);
    if (matByName.mat_clock_dial) matByName.mat_clock_dial.color.set(p.dial);
    if (matByName.mat_clock_housing) matByName.mat_clock_housing.color.set(p.housing);
    if (matByName.mat_clock_metal) matByName.mat_clock_metal.color.set(p.metal);
    if (matByName.mat_clock_hand_main) matByName.mat_clock_hand_main.color.set(p.handMain);
    if (matByName.mat_clock_second_hand) matByName.mat_clock_second_hand.color.set(sHex);
    if (matByName.mat_clock_halo) {
      matByName.mat_clock_halo.color.set(hHex);
      setDayEmissive(matByName.mat_clock_halo, hHex, 0.08);
      setNightEmissive(matByName.mat_clock_halo, hHex, 1.45);
    }
  });

  // 1. Primary Frameless Chamfered Dial Disc (watertight lathe rotated +Y -> +Z)
  const dialProfile = [
    [0, 0],
    [L.rDial * 0.91, 0],
    [L.rDial * 0.96, 0.002 * S],
    [L.rDial, 0.006 * S],
    [L.rDial, L.dialThick - 0.005 * S],
    [L.rDial - 0.003 * S, L.dialThick - 0.0018 * S],
    [L.rDial - 0.009 * S, L.dialThick],
    [0, L.dialThick]
  ];
  const dialGeo = makeLatheProfile(dialProfile, lodSeg(40, 24));
  const dialMesh = markNamedPart(makeMesh('clock_frameless_dial', dialGeo, matDial));
  dialMesh.rotation.x = Math.PI * 0.5;
  dialMesh.position.set(0, 0, L.zDialBack);
  animGroup.add(dialMesh);
  dialGeo.dispose();

  // 2. High-Res Circular Dial Chapter Ring & Typography Decal (clipCircle + shape: 'circle')
  const matDialDecal = makeCanvasDecal('mat_clock_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.47;
    ctx2d.clearRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.tickInk;
    ctx2d.globalAlpha = 0.22;
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.92, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.globalAlpha = 0.78;
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
      const isHour = i % 5 === 0;
      const r0 = isHour ? rad * 0.85 : rad * 0.885;
      const r1 = rad * 0.92;
      ctx2d.lineWidth = isHour ? 3.5 : 1.6;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.stroke();
    }

    ctx2d.globalAlpha = 0.65;
    ctx2d.fillStyle = pal.subInk;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = '600 18px sans-serif';
    ctx2d.fillText('OPENPOLY STUDIO', cx, cy - rad * 0.34, w * 0.52);
    ctx2d.font = '500 13px sans-serif';
    ctx2d.fillText('SILENT SWEEP · QUARTZ', cx, cy + rad * 0.42, w * 0.56);
    ctx2d.globalAlpha = 1.0;
  }, {
    width: 512,
    height: 512,
    clipCircle: true,
    roughness: pal.dialRough,
    metalness: 0.03
  });
  mountSurfaceDecal('clock_dial_chapter_decal', dialMesh, matDialDecal, [L.flatCapDiam * 0.90, L.flatCapDiam * 0.90], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  // 3. Sculpted 3D Hour Indices (Structural Variant: baton_indices | minimal_dots | floating_ring)
  const rIndexRing = L.rDial * 0.78;
  const cardinalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, 0.034 * S, 0.010 * S, 0.0026 * S, 1, 2.5));
  const batonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.007 * S, 0.024 * S, 0.008 * S, 0.0020 * S, 1, 2.5));
  const dotGeo = new THREE.SphereGeometry(0.0068 * S, lodSeg(10, 6), lodSeg(8, 6));
  const lumePipGeo = new THREE.SphereGeometry(0.0038 * S, 8, 6);

  for (let i = 0; i < 12; i++) {
    const ang = -(i / 12) * Math.PI * 2;
    const ix = -Math.sin(ang) * rIndexRing;
    const iy = Math.cos(ang) * rIndexRing;
    const isCardinal = i % 3 === 0;

    if (i === 0 && !L.isMinimalDots) {
      for (const sx of [-1, 1]) {
        const twin = makeMesh(`clock_index_12_${sx < 0 ? 'l' : 'r'}`, cardinalGeo, matMetal);
        twin.position.set(ix + sx * 0.009 * S, iy, L.zDialFront + 0.0018 * S);
        animGroup.add(twin);
      }
    } else if (L.isMinimalDots && !isCardinal) {
      const dot = makeMesh(`clock_index_dot_${i}`, dotGeo, matMetal);
      dot.scale.set(1, 1, 0.65);
      dot.position.set(ix, iy, L.zDialFront + 0.0015 * S);
      animGroup.add(dot);
    } else {
      const marker = makeMesh(`clock_index_${i === 0 ? 12 : i}`, isCardinal ? cardinalGeo : batonGeo, matMetal);
      marker.position.set(ix, iy, L.zDialFront + 0.0015 * S);
      marker.rotation.z = ang;
      animGroup.add(marker);
    }

    if (isCardinal && L.hasBacklightHalo) {
      const rPip = L.rDial * 0.64;
      const pip = makeMesh(`clock_lume_pip_${i === 0 ? 12 : i}`, lumePipGeo, matHalo, false);
      pip.scale.set(1, 1, 0.5);
      pip.position.set(-Math.sin(ang) * rPip, Math.cos(ang) * rPip, L.zDialFront + 0.0012 * S);
      animGroup.add(pip);
    }
  }
  cardinalGeo.dispose();
  batonGeo.dispose();
  dotGeo.dispose();
  lumePipGeo.dispose();

  if (L.isFloatingRing) {
    const ringGeo = new THREE.TorusGeometry(L.rOuterRing, 0.0075 * S, lodSeg(10, 6), lodSeg(48, 28));
    const outerRing = markNamedPart(makeMesh('clock_floating_outer_ring', ringGeo, matMetal));
    outerRing.position.set(0, 0, L.zDialBack + L.dialThick * 0.55);
    animGroup.add(outerRing);
    ringGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.006 * S, 0.018 * S, 0.012 * S, 0.0018 * S, 1, 2.4));
    for (let i = 0; i < 12; i++) {
      const ang = -(i / 12) * Math.PI * 2;
      const fx = -Math.sin(ang) * (L.rOuterRing - 0.006 * S);
      const fy = Math.cos(ang) * (L.rOuterRing - 0.006 * S);
      if (i % 3 === 0) {
        const pA = [-Math.sin(ang) * (L.rDial - 0.008 * S), Math.cos(ang) * (L.rDial - 0.008 * S), L.zDialBack + L.dialThick * 0.55];
        const pB = [-Math.sin(ang) * (L.rOuterRing + 0.002 * S), Math.cos(ang) * (L.rOuterRing + 0.002 * S), L.zDialBack + L.dialThick * 0.55];
        makeStrutBetween(`clock_ring_bridge_${i}`, pA, pB, 0.0045 * S, matMetal, { parent: animGroup, embed: 0.006 * S });
      } else {
        const fin = makeMesh(`clock_ring_fin_${i}`, finGeo, matMetal);
        fin.position.set(fx, fy, L.zDialBack + L.dialThick * 0.55);
        fin.rotation.z = ang;
        animGroup.add(fin);
      }
    }
    finGeo.dispose();
  }

  // 4. Rear Quartz Movement Housing, Battery Bay, Knurled Knob, Hanger & Wall Standoffs (4-View Polish)
  const housingMesh = markNamedPart(makeMesh(
    'clock_quartz_housing',
    bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.009 * S, 2, 2.6)),
    matHousing
  ));
  housingMesh.position.set(0, -0.006 * S, L.zDialBack - L.housingD * 0.5 + 0.006 * S);
  animGroup.add(housingMesh);

  const batteryBayGeo = makeRecessedPanel(
    L.housingW * 0.70,
    L.housingH * 0.34,
    0.016 * S,
    0.007 * S,
    0.011 * S,
    0.0025 * S,
    { face: '-z' }
  );
  const batteryBay = markNamedPart(makeMesh('clock_battery_bay', batteryBayGeo, matHousing));
  batteryBay.position.set(0, -0.026 * S, L.zDialBack - L.housingD + 0.009 * S);
  animGroup.add(batteryBay);
  batteryBayGeo.dispose();

  const aaGeo = makeLatheProfile([[0, 0], [0.0072 * S, 0], [0.0072 * S, 0.046 * S], [0.0030 * S, 0.046 * S], [0.0030 * S, 0.049 * S], [0, 0.049 * S]], 12);
  const aaBattery = makeMesh('clock_aa_battery', aaGeo, matBattery);
  aaBattery.rotation.z = -Math.PI * 0.5;
  aaBattery.position.set(-0.024 * S, -0.026 * S, L.zDialBack - L.housingD + 0.008 * S);
  animGroup.add(aaBattery);
  aaGeo.dispose();

  const contactGeo = makeRoundedBox(0.004 * S, 0.014 * S, 0.010 * S, 0.001 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const contact = makeMesh(`clock_battery_contact_${sx < 0 ? 'l' : 'r'}`, contactGeo, matCopper);
    contact.position.set(sx * 0.028 * S, -0.026 * S, L.zDialBack - L.housingD + 0.008 * S);
    animGroup.add(contact);
  }
  contactGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, 0.008 * S],
    [0.008 * S, 0.011 * S], [0, 0.011 * S]
  ], 14);
  const timeKnob = markNamedPart(makeMesh('clock_time_set_knob', knobGeo, matMetal));
  timeKnob.rotation.x = -Math.PI * 0.5;
  timeKnob.position.set(0, 0.016 * S, L.zDialBack - L.housingD + 0.009 * S);
  animGroup.add(timeKnob);
  knobGeo.dispose();

  const hangerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, 0], [0.018 * S, 0], [0.015 * S, 0.032 * S], [0, 0.040 * S], [-0.015 * S, 0.032 * S]],
    0.006 * S, 0.0018 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const hanger = markNamedPart(makeMesh('clock_wall_hanger', hangerGeo, matMetal));
  hanger.position.set(0, L.housingH * 0.42 - 0.006 * S, L.zDialBack - L.housingD + 0.008 * S);
  animGroup.add(hanger);
  hangerGeo.dispose();

  const rPadRing = L.rDial * 0.66;
  const padGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.011 * S, L.zDialBack + 0.004 * S], [0, L.zDialBack + 0.004 * S]], 10);
  for (let pIdx = 0; pIdx < 4; pIdx++) {
    const pa = (pIdx / 4) * Math.PI * 2 + Math.PI * 0.25;
    const pad = makeMesh(`clock_wall_standoff_${pIdx + 1}`, padGeo, matHousing);
    pad.rotation.x = Math.PI * 0.5;
    pad.position.set(Math.cos(pa) * rPadRing, Math.sin(pa) * rPadRing, 0);
    animGroup.add(pad);
  }
  padGeo.dispose();

  // 5. Optional Architectural Rear LED Backlight Halo (Structural Variant)
  if (L.hasBacklightHalo) {
    const haloGeo = new THREE.TorusGeometry(L.rDial * 0.84, 0.0055 * S, 8, lodSeg(40, 24));
    const haloRing = markNamedPart(makeMesh('clock_night_halo_ring', haloGeo, matHalo, false));
    haloRing.position.set(0, 0, L.zDialBack - 0.005 * S);
    animGroup.add(haloRing);
    haloGeo.dispose();

    const clipGeo = makeRoundedBox(0.010 * S, 0.016 * S, 0.012 * S, 0.002 * S, 1, 2.4);
    for (let cIdx = 0; cIdx < 4; cIdx++) {
      const ca = (cIdx / 4) * Math.PI * 2;
      const clip = makeMesh(`clock_halo_clip_${cIdx + 1}`, clipGeo, matHousing);
      clip.position.set(Math.cos(ca) * L.rDial * 0.84, Math.sin(ca) * L.rDial * 0.84, L.zDialBack - 0.001 * S);
      clip.rotation.z = ca;
      animGroup.add(clip);
    }
    clipGeo.dispose();
  }

  // 6. Center Spindle & 3 Articulated Zeroed-Rest Clock Hands (Hour, Minute, Second)
  const spindleGeo = makeLatheProfile([
    [0, 0], [L.rHub, 0], [L.rHub * 0.82, 0.012 * S],
    [L.rHub * 0.52, 0.024 * S], [0, 0.024 * S]
  ], 14);
  const spindleMesh = markNamedPart(makeMesh('clock_center_spindle', spindleGeo, matMetal));
  spindleMesh.rotation.x = Math.PI * 0.5;
  spindleMesh.position.set(0, 0, L.zDialFront - 0.003 * S);
  animGroup.add(spindleMesh);
  spindleGeo.dispose();

  const hourAng = -((hourPosition % 12) / 12) * Math.PI * 2;
  const minuteAng = -((hourPosition % 1) * Math.PI * 2);
  const secondAng = -(((hourPosition * 7.3) % 1) * Math.PI * 2);

  // Hour Hand
  const hourPivot = markNamedPart(mountPivotAtLocal('hour_hand_pivot', animGroup, [0, 0, L.zDialFront + 0.010 * S], {
    role: 'clock_hand_hour',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 0.00139, spinAxis: 'z' }
  }));
  const hourOff = makeOffsetGroup(hourPivot, 'hour_hand_offset', { rot: [0, 0, hourAng] });
  const hourLen = L.rDial * 0.52;
  const hourGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.0075 * S, -0.028 * S],
    [0.0075 * S, -0.028 * S],
    [0.0052 * S, hourLen * 0.86],
    [0, hourLen],
    [-0.0052 * S, hourLen * 0.86]
  ], 0.0032 * S, 0.0009 * S, { axis: 'z', cornerRadius: 0.0012 * S, bevelSegments: 1 }));
  const hourMesh = markNamedPart(makeMesh('clock_hour_hand', hourGeo, matHandMain));
  hourOff.add(hourMesh);
  hourGeo.dispose();

  // Minute Hand
  const minutePivot = markNamedPart(mountPivotAtLocal('minute_hand_pivot', animGroup, [0, 0, L.zDialFront + 0.0165 * S], {
    role: 'clock_hand_minute',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 0.01667, spinAxis: 'z' }
  }));
  const minuteOff = makeOffsetGroup(minutePivot, 'minute_hand_offset', { rot: [0, 0, minuteAng] });
  const minLen = L.rDial * 0.74;
  const minGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.0056 * S, -0.036 * S],
    [0.0056 * S, -0.036 * S],
    [0.0036 * S, minLen * 0.90],
    [0, minLen],
    [-0.0036 * S, minLen * 0.90]
  ], 0.0028 * S, 0.0008 * S, { axis: 'z', cornerRadius: 0.0010 * S, bevelSegments: 1 }));
  const minMesh = markNamedPart(makeMesh('clock_minute_hand', minGeo, matHandMain));
  minuteOff.add(minMesh);
  minGeo.dispose();

  // Second Hand (high-contrast focal accent with circular counterweight)
  const secondPivot = markNamedPart(mountPivotAtLocal('second_hand_pivot', animGroup, [0, 0, L.zDialFront + 0.0225 * S], {
    role: 'clock_hand_second',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 1.0, spinAxis: 'z' }
  }));
  const secondOff = makeOffsetGroup(secondPivot, 'second_hand_offset', { rot: [0, 0, secondAng] });
  const secLen = L.rDial * 0.80;
  const secGeo = makeBeveledExtrude([
    [-0.0024 * S, -0.044 * S],
    [0.0024 * S, -0.044 * S],
    [0.0016 * S, secLen],
    [-0.0016 * S, secLen]
  ], 0.0020 * S, 0.0005 * S, { axis: 'z', cornerRadius: 0.0006 * S, bevelSegments: 1 });
  const secMesh = markNamedPart(makeMesh('clock_second_hand', secGeo, matSecondHand));
  const counterGeo = new THREE.TorusGeometry(0.0085 * S, 0.0022 * S, 8, 14);
  const counterMesh = makeMesh('clock_second_counterweight', counterGeo, matSecondHand);
  counterMesh.position.set(0, -0.048 * S, 0);
  secondOff.add(secMesh, counterMesh);
  secGeo.dispose();
  counterGeo.dispose();

  // Center Cap Nut
  const capGeo = makeLatheProfile([
    [0, 0], [0.0095 * S, 0], [0.0090 * S, 0.004 * S],
    [0.0055 * S, 0.007 * S], [0, 0.0078 * S]
  ], 14);
  const capNut = markNamedPart(makeMesh('clock_center_cap_nut', capGeo, matMetal));
  capNut.rotation.x = Math.PI * 0.5;
  capNut.position.set(0, 0, L.zDialFront + 0.0215 * S);
  animGroup.add(capNut);
  capGeo.dispose();

  // 7. Standard Sockets & Physics Collider
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, 0, 0], {
    provides: 'prop_small'
  });
  addSocket('top_stack', animGroup, [0, L.isFloatingRing ? L.rOuterRing : L.rDial, L.zDialBack + L.dialThick * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_frameless_wall_clock',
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