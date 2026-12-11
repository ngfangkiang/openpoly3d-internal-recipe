// Asset: round_wall_clock_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'round_wall_clock_icon',
    name: 'Round Wall Clock Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'timepiece_display'],
    sceneTags: ['ui', 'icon', 'clock', 'wall_clock', 'time', 'showcase', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saas_cobalt', options: ['saas_cobalt', 'nordic_walnut', 'mint_studio'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.28, step: 0.04 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        hasWallCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'SaaS Cobalt Clock', values: { colorway: 'saas_cobalt', accentColor: '', extrudeDepth: 0.22, hasOrbitRing: true, hasWallCrown: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Slim Mint Widget', values: { colorway: 'mint_studio', accentColor: '', extrudeDepth: 0.16, hasOrbitRing: false, hasWallCrown: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Nordic Timepiece', values: { colorway: 'nordic_walnut', accentColor: '', extrudeDepth: 0.28, hasOrbitRing: true, hasWallCrown: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Luminous Dial', values: { colorway: 'saas_cobalt', accentColor: '#00E5FF', extrudeDepth: 0.22, hasOrbitRing: true, hasWallCrown: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Wall Crown Clock', values: { colorway: 'nordic_walnut', accentColor: '#FF9E2C', extrudeDepth: 0.20, hasOrbitRing: false, hasWallCrown: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['calendar_schedule_icon', 'alarm_bell_notification_icon', 'stopwatch_timer_icon', 'hourglass_loading_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeCogPoints, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saas_cobalt', 'nordic_walnut', 'mint_studio'], 'saas_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.16, 0.28, 0.22);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const hasWallCrown = options.hasWallCrown !== undefined ? Boolean(options.hasWallCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, hasOrbitRing, hasWallCrown, nightMode, scale: S });

    const PALETTES = {
        saas_cobalt: { caseCol: '#DCE6F2', metal: '#2F6FD6', plinth: '#232832', dial: '#F7FAFE', hands: '#1E2430', glow: '#00E5FF' },
        nordic_walnut: { caseCol: '#9C6B3F', metal: '#D4A24C', plinth: '#2A221D', dial: '#FFF6E5', hands: '#2B211A', glow: '#FF9E2C' },
        mint_studio: { caseCol: '#E2F4EE', metal: '#3B8C5A', plinth: '#253036', dial: '#F4FBF8', hands: '#1F2D2A', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.saas_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.76 * S,
        plinthH: 0.15 * S,
        plinthD: 0.50 * S,
        stemH: 0.15 * S,
        rClock: 0.44 * S,
        rDial: 0.365 * S,
        rOrbit: 0.56 * S,
        caseD: extrudeDepth * S,
        halfD: extrudeDepth * 0.5 * S,
        clockY: (0.15 + 0.13 + 0.44) * S,
        dialFaceZ: (extrudeDepth * 0.5 - 0.042) * S,
        hasOrbitRing,
        hasWallCrown
    });

    const matCase = makeMat('mat_clock_case', 'primary_surface', {
        color: pal.caseCol, roughness: 0.30, metalness: 0.10, hdrClearcoat: 0.62
    });
    const matMetal = makeMat('mat_clock_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_clock_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matDial = makeMat('mat_clock_dial', 'secondary_trim', {
        color: pal.dial, roughness: 0.46, metalness: 0.04
    });
    const matHands = makeMat('mat_clock_hands', 'metal_hardware', {
        color: pal.hands, roughness: 0.28, metalness: 0.48, hdrMetalness: 0.82
    });
    const matGlass = makeMat('mat_clock_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.22, depthWrite: false, renderOrder: 4
    });
    const matGlow = makeMat('mat_clock_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saas_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_clock_case) matByName.mat_clock_case.color.set(p.caseCol);
        if (matByName.mat_clock_metal) matByName.mat_clock_metal.color.set(p.metal);
        if (matByName.mat_clock_plinth) matByName.mat_clock_plinth.color.set(p.plinth);
        if (matByName.mat_clock_dial) matByName.mat_clock_dial.color.set(p.dial);
        if (matByName.mat_clock_hands) matByName.mat_clock_hands.color.set(p.hands);
        if (matByName.mat_clock_glow) {
            matByName.mat_clock_glow.color.set(g);
            setDayEmissive(matByName.mat_clock_glow, g, 0.35);
            setNightEmissive(matByName.mat_clock_glow, g, 1.50);
        }
    });

    // 1. Showcase Plinth, Feet & Front Spec Plaque
    const plinth = markNamedPart(makeMesh('clock_showcase_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`clock_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * L.plinthW * 0.40, 0.013 * S, sz * L.plinthD * 0.36);
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh('clock_plaque_bezel', makeRoundedBox(0.34 * S, 0.090 * S, 0.042 * S, 0.012 * S, 2, 2.6), matMetal));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_clock_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#111620';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('10:10', 38, h * 0.52, w * 0.46);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'right';
        ctx2d.fillText('WALL CLOCK', w - 36, h * 0.52, w * 0.44);
    }, {
        width: 512, height: 150,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });
    mountSurfaceDecal('clock_plaque_face', plaqueHousing, matPlaque, [0.28 * S, 0.064 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 2. Pedestal Stem & Cradle
    const stem = makeMesh('clock_pedestal_stem', makeRoundedBox(0.14 * S, L.stemH + 0.05 * S, 0.14 * S, 0.024 * S, 2, 2.55), matMetal);
    stem.position.set(0, L.plinthH + L.stemH * 0.5, 0);
    const stemCollarBot = makeMesh('clock_stem_collar_bot', makeRoundedBox(0.24 * S, 0.034 * S, 0.22 * S, 0.012 * S, 2, 2.55), matCase);
    stemCollarBot.position.set(0, L.plinthH + 0.014 * S, 0);
    const stemCradle = makeMesh('clock_stem_cradle', makeRoundedBox(0.28 * S, 0.055 * S, L.caseD * 0.72, 0.018 * S, 2, 2.55), matMetal);
    stemCradle.position.set(0, L.clockY - L.rClock + 0.012 * S, 0);
    animGroup.add(stem, stemCollarBot, stemCradle);

    // 3. Round Clock Drum & Recessed Front Cavity (Watertight Lathe)
    const rOuter = L.rClock;
    const rBezelIn = L.rClock * 0.855;
    const rCavity = L.rClock * 0.835;
    const cavityFloorY = L.halfD - 0.054 * S;
    const caseProfile = [
        [0, -L.halfD],
        [rOuter * 0.86, -L.halfD],
        [rOuter * 0.96, -L.halfD + 0.016 * S],
        [rOuter, -L.halfD + 0.042 * S],
        [rOuter, L.halfD - 0.042 * S],
        [rOuter * 0.975, L.halfD - 0.012 * S],
        [rOuter * 0.91, L.halfD],
        [rBezelIn, L.halfD],
        [rCavity, L.halfD - 0.014 * S],
        [rCavity, cavityFloorY],
        [0, cavityFloorY]
    ];
    const clockCase = markNamedPart(makeMesh('clock_outer_case', makeLatheProfile(caseProfile, 40, null, 40), matCase));
    clockCase.rotation.x = Math.PI * 0.5;
    clockCase.position.set(0, L.clockY, 0);
    animGroup.add(clockCase);

    const frontTrimRing = markNamedPart(makeMesh('clock_front_bezel_ring', new THREE.TorusGeometry(L.rClock * 0.89, 0.022 * S, 12, 40), matMetal));
    frontTrimRing.position.set(0, L.clockY, L.halfD - 0.004 * S);
    const rearTrimRing = makeMesh('clock_rear_trim_ring', new THREE.TorusGeometry(L.rClock * 0.86, 0.014 * S, 10, 36), matMetal);
    rearTrimRing.position.set(0, L.clockY, -L.halfD + 0.006 * S);
    animGroup.add(frontTrimRing, rearTrimRing);

    // 4. Flat Dial Disc & 512px Circular Dial Face Decal
    const dialDisc = markNamedPart(makeMesh('clock_dial_disc', new THREE.CylinderGeometry(L.rDial, L.rDial, 0.018 * S, 36), matDial));
    dialDisc.rotation.x = Math.PI * 0.5;
    dialDisc.position.set(0, L.clockY, L.dialFaceZ - 0.009 * S);
    animGroup.add(dialDisc);

    const matDialDecal = makeCanvasDecal('mat_clock_dial_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.48;
        ctx2d.fillStyle = pal.dial;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = 'rgba(30, 38, 52, 0.16)';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.52, 0, Math.PI * 2);
        ctx2d.stroke();

        for (let i = 0; i < 60; i++) {
            const ang = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
            const isMajor = i % 5 === 0;
            const r0 = r * (isMajor ? 0.78 : 0.84);
            const r1 = r * 0.90;
            ctx2d.strokeStyle = isMajor ? pal.hands : 'rgba(40, 48, 64, 0.42)';
            ctx2d.lineWidth = isMajor ? 7 : 3;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx2d.stroke();
        }

        ctx2d.fillStyle = pal.hands;
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('12', cx, cy - r * 0.63, 72);
        ctx2d.fillText('3', cx + r * 0.64, cy + 2, 48);
        ctx2d.fillText('6', cx, cy + r * 0.65, 48);
        ctx2d.fillText('9', cx - r * 0.64, cy + 2, 48);

        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('QUARTZ', cx, cy + r * 0.30, 120);
    }, {
        size: 512, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.35, nightUseAccent: true
    });
    const dialDecalSize = L.rDial * 1.80;
    mountSurfaceDecal('clock_dial_face_decal', dialDisc, matDialDecal, [dialDecalSize, dialDecalSize], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 5. 12 Sculpted 3D Hour Indices
    const cardinalGeo = makeRoundedBox(0.026 * S, 0.062 * S, 0.016 * S, 0.006 * S, 2, 2.5);
    const minorGeo = makeRoundedBox(0.016 * S, 0.036 * S, 0.014 * S, 0.005 * S, 2, 2.4);
    for (let h = 0; h < 12; h++) {
        const ang = (h / 12) * Math.PI * 2;
        const isCardinal = h % 3 === 0;
        const rIdx = L.rDial * 0.83;
        const idxMesh = makeMesh(`clock_hour_index_${h === 0 ? 12 : h}`, isCardinal ? cardinalGeo : minorGeo, isCardinal ? matGlow : matMetal);
        idxMesh.position.set(Math.sin(ang) * rIdx, L.clockY + Math.cos(ang) * rIdx, L.dialFaceZ + 0.006 * S);
        idxMesh.rotation.z = -ang;
        animGroup.add(idxMesh);
    }
    cardinalGeo.dispose();
    minorGeo.dispose();

    // 6. Articulated Clock Hands (Zeroed Pivots + 10:10 Offset Groups)
    const hourPivot = markNamedPart(mountPivotAtLocal('hour_hand_pivot', animGroup, [0, L.clockY, L.dialFaceZ + 0.017 * S], {
        role: 'clock_hour_hand', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const hourOff = makeOffsetGroup(hourPivot, 'hour_hand_offset', { rot: [0, 0, Math.PI * 0.31] });
    const hourHand = makeMesh('clock_hour_hand', makeRoundedBox(0.032 * S, 0.22 * S, 0.010 * S, 0.004 * S, 2, 2.5), matHands);
    hourHand.position.set(0, 0.08 * S, 0);
    hourOff.add(hourHand);

    const minutePivot = markNamedPart(mountPivotAtLocal('minute_hand_pivot', animGroup, [0, L.clockY, L.dialFaceZ + 0.026 * S], {
        role: 'clock_minute_hand', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 0.1, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const minuteOff = makeOffsetGroup(minutePivot, 'minute_hand_offset', { rot: [0, 0, -Math.PI * 0.33] });
    const minuteHand = makeMesh('clock_minute_hand', makeRoundedBox(0.024 * S, 0.30 * S, 0.009 * S, 0.004 * S, 2, 2.5), matHands);
    minuteHand.position.set(0, 0.12 * S, 0);
    minuteOff.add(minuteHand);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.clockY, L.dialFaceZ + 0.035 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 1.0, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const secondOff = makeOffsetGroup(corePivot, 'second_hand_offset', { rot: [0, 0, -Math.PI * 0.72] });
    const secondHand = makeMesh('clock_second_hand', makeRoundedBox(0.012 * S, 0.33 * S, 0.007 * S, 0.003 * S, 2, 2.4), matGlow, false);
    secondHand.position.set(0, 0.11 * S, 0);
    secondOff.add(secondHand);

    const hubProfile = [
        [0, -0.016 * S],
        [0.034 * S, -0.016 * S],
        [0.036 * S, 0.002 * S],
        [0.026 * S, 0.014 * S],
        [0, 0.018 * S]
    ];
    const centerHub = markNamedPart(makeMesh('clock_center_hub_cap', makeLatheProfile(hubProfile, 20, null, 35), matMetal));
    centerHub.rotation.x = Math.PI * 0.5;
    corePivot.add(centerHub);

    // 7. Convex Optical Crystal Dome
    const rLens = L.rClock * 0.855;
    const lensProfile = [
        [0, 0.028 * S],
        [rLens * 0.35, 0.024 * S],
        [rLens * 0.70, 0.015 * S],
        [rLens * 0.94, 0.003 * S],
        [rLens, -0.004 * S],
        [rLens * 0.96, -0.008 * S],
        [rLens * 0.68, 0.007 * S],
        [rLens * 0.34, 0.016 * S],
        [0, 0.020 * S]
    ];
    const glassDome = markNamedPart(makeMesh('clock_crystal_lens', makeLatheProfile(lensProfile, 36, null, 45), matGlass, false));
    glassDome.rotation.x = Math.PI * 0.5;
    glassDome.position.set(0, L.clockY, L.halfD - 0.004 * S);
    animGroup.add(glassDome);

    // 8. Back-3/4 Polish: Recessed Movement Housing, Setting Wheel, Battery Hatch & Screws
    const rearBay = markNamedPart(makeMesh('clock_rear_movement_bay', makeRecessedPanel(0.36 * S, 0.38 * S, 0.044 * S, 0.032 * S, 0.024 * S, 0.008 * S), matPlinth));
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, L.clockY, -L.halfD + 0.012 * S);
    animGroup.add(rearBay);

    const setWheel = makeMesh('clock_rear_set_wheel', makeBeveledExtrude(makeCogPoints(12, 0.056 * S, 0.044 * S, 0.45), 0.022 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }), matMetal);
    setWheel.position.set(0, L.clockY + 0.065 * S, -L.halfD - 0.006 * S);
    const batteryHatch = makeMesh('clock_rear_battery_hatch', makeRoundedBox(0.20 * S, 0.12 * S, 0.024 * S, 0.008 * S, 2, 2.5), matCase);
    batteryHatch.position.set(0, L.clockY - 0.075 * S, -L.halfD - 0.004 * S);
    const keyholePlate = makeMesh('clock_rear_keyhole_bracket', makeRoundedBox(0.10 * S, 0.075 * S, 0.020 * S, 0.006 * S, 2, 2.5), matMetal);
    keyholePlate.position.set(0, L.clockY + 0.255 * S, -L.halfD + 0.002 * S);
    animGroup.add(setWheel, batteryHatch, keyholePlate);

    const screwGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.016 * S, 8);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const screw = makeMesh(`clock_rear_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matMetal);
            screw.rotation.x = Math.PI * 0.5;
            screw.position.set(sx * 0.22 * S, L.clockY + sy * 0.22 * S, -L.halfD + 0.002 * S);
            animGroup.add(screw);
        }
    }
    screwGeo.dispose();

    // 9. Optional Wall-Hanging Crown & Side Lugs (Structure Knob)
    if (L.hasWallCrown) {
        const crownPost = markNamedPart(makeMesh('clock_top_crown_post', makeRoundedBox(0.088 * S, 0.075 * S, 0.078 * S, 0.016 * S, 2, 2.5), matMetal));
        crownPost.position.set(0, L.clockY + L.rClock + 0.020 * S, 0);
        const hangRing = markNamedPart(makeMesh('clock_top_hang_ring', new THREE.TorusGeometry(0.068 * S, 0.017 * S, 10, 24), matMetal));
        hangRing.position.set(0, L.clockY + L.rClock + 0.100 * S, 0);
        animGroup.add(crownPost, hangRing);

        const lugGeo = makeRoundedBox(0.044 * S, 0.14 * S, 0.068 * S, 0.014 * S, 2, 2.55);
        for (const sx of [-1, 1]) {
            const lug = makeMesh(`clock_side_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matMetal);
            lug.position.set(sx * (L.rClock + 0.012 * S), L.clockY, 0);
            animGroup.add(lug);
        }
        lugGeo.dispose();
    }

    // 10. Optional Orbital Time Ring (Structure Knob + Idle Motion)
    if (L.hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.clockY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.7 }
        }));
        const ringOff = makeOffsetGroup(ringPivot, 'orbit_ring_tilt', { rot: [0.42, 0, 0.24] });
        const orbitMesh = makeMesh('clock_orbit_ring', new THREE.TorusGeometry(L.rOrbit, 0.018 * S, 10, 36), matMetal);
        ringOff.add(orbitMesh);

        const beadGeo = new THREE.SphereGeometry(0.032 * S, 10, 8);
        for (const sx of [-1, 1]) {
            const bead = makeMesh(`clock_orbit_bead_${sx > 0 ? 'l' : 'r'}`, beadGeo, matGlow, false);
            bead.position.set(sx * L.rOrbit, 0, 0);
            ringOff.add(bead);
        }
        beadGeo.dispose();
    }

    const labelY = L.clockY + L.rClock + (L.hasWallCrown ? 0.24 * S : 0.14 * S);
    addSocket('label_anchor', animGroup, [0, labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_clock_icon_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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