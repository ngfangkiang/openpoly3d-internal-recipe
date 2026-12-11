// Asset: ui_clock_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Style: vinyl_chibi
export const meta = {
    id: 'ui_clock_icon',
    name: '3D Clock Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'timepiece_icon'],
    sceneTags: ['ui', 'icon', 'clock', 'time', 'alarm', 'showcase', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saas_cobalt', options: ['saas_cobalt', 'mint_studio', 'amber_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        caseDepth: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.30, step: 0.02 },
        hasAlarmBells: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'SaaS Cobalt Alarm',
            values: { colorway: 'saas_cobalt', accentColor: '', caseDepth: 0.22, hasAlarmBells: true, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Slim Floating Mint',
            values: { colorway: 'mint_studio', accentColor: '', caseDepth: 0.16, hasAlarmBells: false, hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Brass Chrono',
            values: { colorway: 'amber_brass', accentColor: '', caseDepth: 0.30, hasAlarmBells: true, hasPedestal: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Floating Alarm',
            values: { colorway: 'saas_cobalt', accentColor: '#00E5FF', caseDepth: 0.22, hasAlarmBells: true, hasPedestal: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Minimal Desk Clock',
            values: { colorway: 'amber_brass', accentColor: '#FF9E2C', caseDepth: 0.26, hasAlarmBells: false, hasPedestal: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['ui_calendar_icon', 'ui_bell_notification_icon', 'ui_stopwatch_icon', 'ui_gear_settings_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saas_cobalt', 'mint_studio', 'amber_brass'], 'saas_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const caseDepth = clamp(options.caseDepth, 0.16, 0.30, 0.22);
    const hasAlarmBells = options.hasAlarmBells !== undefined ? Boolean(options.hasAlarmBells) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, caseDepth, hasAlarmBells, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        saas_cobalt: { body: '#2F6FD6', metal: '#DCE4EC', plinth: '#252A34', dark: '#1F2633', dialBg: '#F8FBFF', glow: '#00E5FF' },
        mint_studio: { body: '#3B8C5A', metal: '#E8F6F2', plinth: '#24302E', dark: '#1C2826', dialBg: '#F6FCF9', glow: '#3FB950' },
        amber_brass: { body: '#C9483B', metal: '#D4A24C', plinth: '#2B2420', dark: '#231D1A', dialBg: '#FFF8EE', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.saas_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const rCase = 0.36 * S;
    const halfD = caseDepth * 0.5 * S;
    const plinthH = 0.15 * S;
    const stemH = 0.13 * S;
    const clockY = hasPedestal ? (plinthH + stemH + rCase) : 0;

    const L = strictLayout({
        S,
        rCase,
        rDialFlat: 0.285 * S,
        rBezelOuter: 0.368 * S,
        rBezelInner: 0.288 * S,
        halfD,
        bezelProud: 0.036 * S,
        dialPlateZ: halfD - 0.012 * S,
        handsBaseZ: halfD + 0.022 * S,
        lensZ: halfD + 0.034 * S,
        plinthW: 0.72 * S,
        plinthH,
        plinthD: 0.54 * S,
        stemH,
        clockY,
        rBell: 0.135 * S,
        bellAngleRad: 0.62,
        hasAlarmBells,
        hasPedestal
    });

    const matBody = makeMat('mat_clock_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.72
    });
    const matMetal = makeMat('mat_clock_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_clock_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matDark = makeMat('mat_clock_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.44, metalness: 0.18
    });
    const matGlass = makeMat('mat_clock_glass', 'glass_clear', {
        color: '#E6F5FF', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_clock_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matDialDecal = makeCanvasDecal('mat_clock_dial_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.49;
        ctx2d.fillStyle = pal.dialBg;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = '#D0DBE8';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.91, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.strokeStyle = '#E4ECF5';
        ctx2d.lineWidth = 3;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.62, 0, Math.PI * 2);
        ctx2d.stroke();

        for (let i = 0; i < 60; i++) {
            const ang = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
            const isHour = i % 5 === 0;
            const isCardinal = i % 15 === 0;
            const rOut = r * 0.89;
            const rIn = isCardinal ? r * 0.76 : (isHour ? r * 0.79 : r * 0.84);
            ctx2d.strokeStyle = isCardinal ? pal.body : (isHour ? '#2B3444' : '#96A4B8');
            ctx2d.lineWidth = isCardinal ? 10 : (isHour ? 7 : 3);
            ctx2d.lineCap = 'round';
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
            ctx2d.lineTo(cx + Math.cos(ang) * rOut, cy + Math.sin(ang) * rOut);
            ctx2d.stroke();
        }

        ctx2d.fillStyle = '#1E2634';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('12', cx, cy - r * 0.61, 68);
        ctx2d.fillText('3', cx + r * 0.62, cy, 48);
        ctx2d.fillText('6', cx, cy + r * 0.63, 48);
        ctx2d.fillText('9', cx - r * 0.62, cy, 48);

        ctx2d.fillStyle = '#6E7D92';
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('CHRONO', cx, cy - r * 0.28, 120);
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.38, metalness: 0.04,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.04,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.24, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saas_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_clock_body) matByName.mat_clock_body.color.set(p.body);
        if (matByName.mat_clock_metal) matByName.mat_clock_metal.color.set(p.metal);
        if (matByName.mat_clock_plinth) matByName.mat_clock_plinth.color.set(p.plinth);
        if (matByName.mat_clock_dark) matByName.mat_clock_dark.color.set(p.dark);
        if (matByName.mat_clock_glow) {
            matByName.mat_clock_glow.color.set(g);
            setDayEmissive(matByName.mat_clock_glow, g, 0.35);
            setNightEmissive(matByName.mat_clock_glow, g, 1.55);
        }
        if (matByName.mat_clock_dial_decal) {
            setDayEmissive(matByName.mat_clock_dial_decal, '#FFFFFF', 0.04);
            setNightEmissive(matByName.mat_clock_dial_decal, g, 0.24);
        }
        if (matByName.mat_clock_plaque_decal) {
            setDayEmissive(matByName.mat_clock_plaque_decal, g, 0.28);
            setNightEmissive(matByName.mat_clock_plaque_decal, g, 1.25);
        }
    });

    // Primary drum case (watertight lathe rotated +90 deg X so lathe +Y maps to +Z front)
    const caseProfile = [
        [0, -L.halfD],
        [L.rCase * 0.78, -L.halfD],
        [L.rCase * 0.93, -L.halfD * 0.86],
        [L.rCase, -L.halfD * 0.52],
        [L.rCase, L.halfD * 0.56],
        [L.rCase * 0.94, L.halfD * 0.90],
        [L.rCase * 0.82, L.halfD],
        [0, L.halfD]
    ];
    const caseGeo = bakeConvexEdgeHighlight(makeLatheProfile(caseProfile, 28, null, 45), 0.06);
    const caseDrum = markNamedPart(makeMesh('clock_case_drum', caseGeo, matBody));
    caseDrum.rotation.x = Math.PI * 0.5;
    caseDrum.position.set(0, L.clockY, 0);
    animGroup.add(caseDrum);

    // Sculpted front metallic bezel ring forming a recessed dial cavity
    const bezelProfile = [
        [L.rBezelInner, L.halfD - 0.012 * S],
        [L.rBezelInner, L.halfD + L.bezelProud * 0.72],
        [L.rBezelInner + 0.018 * S, L.halfD + L.bezelProud],
        [L.rBezelOuter - 0.022 * S, L.halfD + L.bezelProud],
        [L.rBezelOuter, L.halfD + L.bezelProud * 0.55],
        [L.rBezelOuter, L.halfD - 0.018 * S],
        [L.rBezelInner, L.halfD - 0.012 * S]
    ];
    const bezelMesh = markNamedPart(makeMesh('clock_bezel_ring', bakeConvexEdgeHighlight(makeLatheProfile(bezelProfile, 28, null, 38), 0.08), matMetal));
    bezelMesh.rotation.x = Math.PI * 0.5;
    bezelMesh.position.set(0, L.clockY, 0);
    animGroup.add(bezelMesh);

    // Recessed dial plate + circular 512px dial decal
    const dialPlateProfile = [
        [0, -0.012 * S],
        [L.rDialFlat, -0.012 * S],
        [L.rDialFlat, 0.008 * S],
        [0, 0.008 * S]
    ];
    const dialPlate = markNamedPart(makeMesh('clock_dial_plate', makeLatheProfile(dialPlateProfile, 24), matBody));
    dialPlate.rotation.x = Math.PI * 0.5;
    dialPlate.position.set(0, L.clockY, L.dialPlateZ);
    animGroup.add(dialPlate);

    const dialDecalSize = L.rDialFlat * 2 * 0.90;
    mountSurfaceDecal('clock_dial_face_decal', dialPlate, matDialDecal, [dialDecalSize, dialDecalSize], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Raised 3D cardinal batons (12, 3, 6, 9) for real parallax depth
    const batonAngles = [
        { tag: '12', ang: Math.PI * 0.5 },
        { tag: '3', ang: 0 },
        { tag: '6', ang: -Math.PI * 0.5 },
        { tag: '9', ang: Math.PI }
    ];
    const batonGeo = makeRoundedBox(0.044 * S, 0.016 * S, 0.012 * S, 0.004 * S, 2, roleProfile.smoothness);
    for (const b of batonAngles) {
        const baton = makeMesh(`clock_baton_${b.tag}`, batonGeo, b.tag === '12' ? matGlow : matMetal);
        const rBaton = L.rDialFlat * 0.81;
        baton.position.set(Math.cos(b.ang) * rBaton, L.clockY + Math.sin(b.ang) * rBaton, L.dialPlateZ + 0.013 * S);
        baton.rotation.z = b.ang;
        animGroup.add(baton);
    }
    batonGeo.dispose();

    // Kinetic pivots: hour (ring_2_pivot), minute (ring_1_pivot), second + center pin (core_pivot)
    const hourPivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.clockY, L.handsBaseZ - 0.014 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 0.05, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const hourOff = makeOffsetGroup(hourPivot, 'hour_hand_offset', { rot: [0, 0, Math.PI / 3] });
    const hourHand = makeMesh('clock_hand_hour', makeRoundedBox(0.030 * S, 0.165 * S, 0.010 * S, 0.005 * S, 2, 2.5), matDark);
    hourHand.position.set(0, 0.062 * S, 0);
    hourOff.add(hourHand);

    const minPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.clockY, L.handsBaseZ - 0.004 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 0.25, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const minOff = makeOffsetGroup(minPivot, 'minute_hand_offset', { rot: [0, 0, -Math.PI / 3] });
    const minHand = makeMesh('clock_hand_minute', makeRoundedBox(0.024 * S, 0.225 * S, 0.010 * S, 0.004 * S, 2, 2.5), matDark);
    minHand.position.set(0, 0.092 * S, 0);
    const minPip = makeMesh('clock_hand_minute_pip', makeRoundedBox(0.010 * S, 0.042 * S, 0.012 * S, 0.003 * S, 1, 2.2), matGlow, false);
    minPip.position.set(0, 0.165 * S, 0.002 * S);
    minOff.add(minHand, minPip);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.clockY, L.handsBaseZ + 0.006 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 1.0, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const secOff = makeOffsetGroup(corePivot, 'second_hand_offset', { rot: [0, 0, Math.PI * 0.85] });
    const secHand = makeMesh('clock_hand_second', makeRoundedBox(0.010 * S, 0.255 * S, 0.006 * S, 0.002 * S, 1, 2.2), matGlow, false);
    secHand.position.set(0, 0.088 * S, 0);
    const secTip = makeMesh('clock_hand_second_tip', new THREE.SphereGeometry(0.014 * S, 8, 6), matGlow, false);
    secTip.position.set(0, 0.210 * S, 0);
    const centerCap = makeMesh('clock_center_cap', makeLatheProfile([
        [0, -0.010 * S], [0.028 * S, -0.010 * S], [0.026 * S, 0.008 * S], [0.016 * S, 0.014 * S], [0, 0.016 * S]
    ], 16), matMetal);
    centerCap.rotation.x = Math.PI * 0.5;
    secOff.add(secHand, secTip);
    corePivot.add(centerCap);

    // Convex protective crystal lens clear of hands
    const lensProfile = [
        [0, 0.022 * S],
        [L.rBezelInner * 0.45, 0.019 * S],
        [L.rBezelInner * 0.80, 0.011 * S],
        [L.rBezelInner * 0.99, 0.0],
        [0, 0.0]
    ];
    const crystalLens = markNamedPart(makeMesh('clock_crystal_lens', makeLatheProfile(lensProfile, 24), matGlass, false));
    crystalLens.rotation.x = Math.PI * 0.5;
    crystalLens.position.set(0, L.clockY, L.lensZ);
    animGroup.add(crystalLens);

    // Side 3-o'clock crown & 9-o'clock pusher hardware
    const crownCollar = makeMesh('clock_crown_collar', makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.044 * S, 0.028 * S], [0, 0.028 * S]
    ], 16), matMetal);
    crownCollar.rotation.z = -Math.PI * 0.5;
    crownCollar.position.set(L.rCase - 0.014 * S, L.clockY, 0);
    const crownKnob = markNamedPart(makeMesh('clock_crown_knob', makeLatheProfile([
        [0, 0], [0.058 * S, 0.004 * S], [0.062 * S, 0.020 * S], [0.058 * S, 0.048 * S], [0.042 * S, 0.056 * S], [0, 0.056 * S]
    ], 18), matMetal));
    crownKnob.rotation.z = -Math.PI * 0.5;
    crownKnob.position.set(L.rCase + 0.006 * S, L.clockY, 0);
    animGroup.add(crownCollar, crownKnob);

    const pusherCollar = makeMesh('clock_pusher_collar', makeRoundedBox(0.032 * S, 0.088 * S, 0.064 * S, 0.010 * S, 2, roleProfile.smoothness), matMetal);
    pusherCollar.position.set(-L.rCase + 0.004 * S, L.clockY, 0);
    const pusherCap = makeMesh('clock_pusher_cap', makeRoundedBox(0.036 * S, 0.064 * S, 0.044 * S, 0.010 * S, 2, roleProfile.smoothness), matDark);
    pusherCap.position.set(-L.rCase - 0.014 * S, L.clockY, 0);
    animGroup.add(pusherCollar, pusherCap);

    // Lower twin sculpted clock feet (embed into case bottom)
    const footGeo = makeLatheProfile([
        [0, -0.052 * S], [0.038 * S, -0.048 * S], [0.042 * S, -0.020 * S], [0.028 * S, 0.028 * S], [0, 0.028 * S]
    ], 14);
    const padGeo = makeLatheProfile([
        [0, -0.014 * S], [0.040 * S, -0.012 * S], [0.040 * S, 0.006 * S], [0, 0.006 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const ang = sx * 0.54;
        const fx = Math.sin(ang) * (L.rCase + 0.012 * S);
        const fy = L.clockY - Math.cos(ang) * (L.rCase + 0.012 * S);
        const foot = makeMesh(`clock_foot_${sx > 0 ? 'l' : 'r'}`, footGeo, matMetal);
        foot.position.set(fx, fy, 0);
        foot.rotation.z = ang;
        const pad = makeMesh(`clock_foot_pad_${sx > 0 ? 'l' : 'r'}`, padGeo, matPlinth);
        pad.position.set(Math.sin(ang) * (L.rCase + 0.056 * S), L.clockY - Math.cos(ang) * (L.rCase + 0.056 * S), 0);
        pad.rotation.z = ang;
        animGroup.add(foot, pad);
    }
    footGeo.dispose();
    padGeo.dispose();

    // Rich rear backplate, battery cover, twin setting knobs, acoustic vents & rivets (Back 3/4 polish)
    const rearPlate = markNamedPart(makeMesh('clock_rear_backplate', makeRecessedPanel(
        0.44 * S, 0.44 * S, 0.036 * S, 0.032 * S, 0.020 * S, 0.006 * S
    ), matPlinth));
    rearPlate.rotation.y = Math.PI;
    rearPlate.position.set(0, L.clockY, -L.halfD + 0.006 * S);
    const rearBatteryDoor = makeMesh('clock_rear_battery_door', makeRoundedBox(0.24 * S, 0.14 * S, 0.024 * S, 0.008 * S, 2, roleProfile.smoothness), matDark);
    rearBatteryDoor.position.set(0, L.clockY - 0.08 * S, -L.halfD - 0.006 * S);
    animGroup.add(rearPlate, rearBatteryDoor);

    const rearKnobGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.042 * S, 0.018 * S], [0.032 * S, 0.032 * S], [0, 0.034 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const knob = makeMesh(`clock_rear_dial_knob_${sx > 0 ? 'l' : 'r'}`, rearKnobGeo, matMetal);
        knob.rotation.x = -Math.PI * 0.5;
        knob.position.set(sx * 0.105 * S, L.clockY + 0.045 * S, -L.halfD - 0.002 * S);
        animGroup.add(knob);
    }
    rearKnobGeo.dispose();

    const ventGeo = makeRoundedBox(0.18 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.2);
    for (let i = 0; i < 3; i++) {
        const vent = makeMesh(`clock_rear_vent_${i}`, ventGeo, matDark);
        vent.position.set(0, L.clockY + (0.115 + i * 0.028) * S, -L.halfD - 0.004 * S);
        animGroup.add(vent);
    }
    ventGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    let rIdx = 0;
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const rivet = makeMesh(`clock_rear_rivet_${rIdx++}`, rivetGeo, matMetal);
            rivet.position.set(sx * 0.185 * S, L.clockY + sy * 0.185 * S, -L.halfD - 0.010 * S);
            animGroup.add(rivet);
        }
    }
    rivetGeo.dispose();

    // Structure Knob 1: Classic twin alarm bells + curved handle + striker hammer vs sleek snooze button
    if (L.hasAlarmBells) {
        const bellDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.072 * S],
            [L.rBell * 0.52, 0.066 * S],
            [L.rBell * 0.88, 0.038 * S],
            [L.rBell, 0.006 * S],
            [L.rBell * 0.96, -0.006 * S],
            [L.rBell * 0.84, -0.006 * S],
            [0, -0.006 * S]
        ], 22, null, 40), 0.08);
        const nutGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.022 * S, 0.018 * S], [0.012 * S, 0.026 * S], [0, 0.028 * S]
        ], 12);

        const bellAnchors = [];
        for (const sx of [-1, 1]) {
            const ang = sx * L.bellAngleRad;
            const pBase = [Math.sin(ang) * (L.rCase - 0.025 * S), L.clockY + Math.cos(ang) * (L.rCase - 0.025 * S), 0];
            const pTop = [Math.sin(ang) * (L.rCase + 0.048 * S), L.clockY + Math.cos(ang) * (L.rCase + 0.048 * S), 0];
            makeStrutBetween(`clock_bell_post_${sx > 0 ? 'l' : 'r'}`, pBase, pTop, [0.020 * S, 0.018 * S], matMetal, {
                embedA: 0.015 * S, embedB: 0.018 * S, radialSeg: 10, parent: animGroup
            });

            const bell = markNamedPart(makeMesh(`clock_bell_${sx > 0 ? 'l' : 'r'}`, bellDomeGeo, matMetal));
            bell.position.set(pTop[0], pTop[1], 0);
            bell.rotation.z = -ang;
            animGroup.add(bell);

            const nutPos = [Math.sin(ang) * (L.rCase + 0.116 * S), L.clockY + Math.cos(ang) * (L.rCase + 0.116 * S), 0];
            const nut = makeMesh(`clock_bell_nut_${sx > 0 ? 'l' : 'r'}`, nutGeo, matBody);
            nut.position.set(nutPos[0], nutPos[1], 0);
            nut.rotation.z = -ang;
            animGroup.add(nut);

            bellAnchors.push([Math.sin(ang) * (L.rCase + 0.072 * S), L.clockY + Math.cos(ang) * (L.rCase + 0.072 * S), 0]);
        }
        bellDomeGeo.dispose();
        nutGeo.dispose();

        const archPts = [
            bellAnchors[0],
            [bellAnchors[0][0] * 0.55, L.clockY + L.rCase + 0.175 * S, 0],
            [0, L.clockY + L.rCase + 0.205 * S, 0],
            [bellAnchors[1][0] * 0.55, L.clockY + L.rCase + 0.175 * S, 0],
            bellAnchors[1]
        ];
        const archGeo = makeTaperedTube(archPts, 0.016 * S, 20, 10, {
            profile: 'strap', aspect: 1.4, widthHint: [0, 0, 1]
        });
        animGroup.add(markNamedPart(makeMesh('clock_bell_arch', archGeo, matMetal)));

        const hammerStem = makeStrutBetween(
            'clock_hammer_stem',
            [0, L.clockY + L.rCase - 0.02 * S, 0],
            [0, L.clockY + L.rCase + 0.095 * S, 0],
            [0.014 * S, 0.012 * S],
            matMetal,
            { embedA: 0.015 * S, embedB: 0.012 * S, radialSeg: 10, parent: animGroup }
        );
        const hammerHead = makeMesh('clock_hammer_head', makeRoundedBox(0.088 * S, 0.032 * S, 0.032 * S, 0.012 * S, 2, 2.6), matGlow, false);
        hammerHead.position.set(0, L.clockY + L.rCase + 0.102 * S, 0);
        animGroup.add(hammerStem, hammerHead);
    } else {
        const snoozeBezel = makeMesh('clock_top_snooze_bezel', makeRoundedBox(0.20 * S, 0.042 * S, 0.095 * S, 0.014 * S, 2, roleProfile.smoothness), matMetal);
        snoozeBezel.position.set(0, L.clockY + L.rCase - 0.004 * S, 0);
        const snoozeBtn = markNamedPart(makeMesh('clock_top_snooze_btn', makeRoundedBox(0.155 * S, 0.038 * S, 0.068 * S, 0.014 * S, 2, 2.6), matGlow, false));
        snoozeBtn.position.set(0, L.clockY + L.rCase + 0.022 * S, 0);
        animGroup.add(snoozeBezel, snoozeBtn);
    }

    // Structure Knob 2: Showcase plinth + front telemetry plaque + stem cradle
    if (L.hasPedestal) {
        const plinth = markNamedPart(makeMesh('clock_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const pFootGeo = makeRoundedBox(0.105 * S, 0.026 * S, 0.105 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const pFoot = makeMesh(`clock_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pFootGeo, matMetal);
                pFoot.position.set(sx * (L.plinthW * 0.39), 0.013 * S, sz * (L.plinthD * 0.37));
                animGroup.add(pFoot);
            }
        }
        pFootGeo.dispose();

        const cradle = markNamedPart(makeMesh('clock_plinth_cradle', makeRoundedBox(0.24 * S, L.stemH + 0.05 * S, 0.16 * S, 0.024 * S, 2, 2.5), matMetal));
        cradle.position.set(0, L.plinthH + L.stemH * 0.5, 0);
        const ledBar = makeMesh('clock_plinth_led_bar', makeRoundedBox(L.plinthW * 0.76, 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.2), matGlow, false);
        ledBar.position.set(0, L.plinthH - 0.022 * S, L.plinthD * 0.5 - 0.002 * S);
        animGroup.add(cradle, ledBar);

        const plaqueHousing = markNamedPart(makeMesh('clock_plaque_bezel', makeRoundedBox(0.32 * S, 0.092 * S, 0.042 * S, 0.012 * S, 2, 2.6), matMetal));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, -0.010 * S, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_clock_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('10:10', 36, h * 0.52, 190);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.textAlign = 'right';
            ctx2d.fillText('SYNC OK', w - 36, h * 0.52, 210);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('clock_plaque_face', plaqueHousing, matPlaque, [0.27 * S, 0.066 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    const labelAnchorY = L.clockY + L.rCase + (L.hasAlarmBells ? 0.28 * S : 0.14 * S);
    addSocket('label_anchor', animGroup, [0, labelAnchorY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_clock_icon_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: L.hasPedestal ? 'bottom-center' : 'center',
        shading: meta.shading,
        alignMode: L.hasPedestal ? 'auto-bottom' : 'locked',
        rigMetrics: {}
    });
}