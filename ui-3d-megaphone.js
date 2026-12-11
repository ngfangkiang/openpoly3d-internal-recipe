// Asset: ui_3d_megaphone | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase (#9) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'ui_3d_megaphone',
    name: '3D Megaphone Broadcast Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon'],
    sceneTags: ['ui', 'icon', 'megaphone', 'broadcast', 'announcement', 'marketing', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coral_saas', options: ['coral_saas', 'cobalt_studio', 'amber_hazard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hornFlare: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        soundWaveCount: { type: 'integer', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        hasCarryStrap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Coral SaaS Broadcast', values: { colorway: 'coral_saas', accentColor: '', hornFlare: 1.0, soundWaveCount: 2, hasCarryStrap: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Studio Icon', values: { colorway: 'cobalt_studio', accentColor: '', hornFlare: 0.85, soundWaveCount: 0, hasCarryStrap: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Hazard Bullhorn', values: { colorway: 'amber_hazard', accentColor: '', hornFlare: 1.25, soundWaveCount: 3, hasCarryStrap: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night On-Air Beacon', values: { colorway: 'cobalt_studio', accentColor: '#00E5FF', hornFlare: 1.05, soundWaveCount: 3, hasCarryStrap: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Amber Bullhorn', values: { colorway: 'amber_hazard', accentColor: '#FF9E2C', hornFlare: 1.15, soundWaveCount: 1, hasCarryStrap: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['ui_3d_notification_bell', 'ui_3d_podcast_mic', 'ui_3d_rocket_launch', 'ui_3d_speech_bubble'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coral_saas', 'cobalt_studio', 'amber_hazard'], 'coral_saas');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hornFlare = clamp(options.hornFlare, 0.85, 1.25, 1.0);
    const soundWaveCount = clampInt(options.soundWaveCount, 0, 3, 2);
    const hasCarryStrap = options.hasCarryStrap !== undefined ? Boolean(options.hasCarryStrap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, hornFlare, soundWaveCount, hasCarryStrap, nightMode, scale: S });

    const PALETTES = {
        coral_saas: { body: '#E84A5F', trim: '#FFF6E5', metal: '#B8C4D0', rubber: '#282E38', glow: '#FF9E2C' },
        cobalt_studio: { body: '#2F6FD6', trim: '#EEF5FB', metal: '#C4D0DC', rubber: '#232933', glow: '#00E5FF' },
        amber_hazard: { body: '#E89B2D', trim: '#FFF4DC', metal: '#8D99A6', rubber: '#262A30', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.coral_saas;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.72 * S,
        plinthH: 0.14 * S,
        plinthD: 0.58 * S,
        cradleY: 0.33 * S,
        cradleZ: -0.145 * S,
        heroY: 0.68 * S,
        rBarrel: 0.132 * S,
        rBell: 0.285 * S * hornFlare,
        bellFrontZ: 0.34 * S,
        barrelRearZ: -0.31 * S,
        soundWaveCount,
        hasCarryStrap
    });

    const matBody = makeMat('mat_mega_body', 'primary_surface', {
        color: pal.body, roughness: 0.32, metalness: 0.08, hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.16
    });
    const matTrim = makeMat('mat_mega_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.04
    });
    const matMetal = makeMat('mat_mega_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_mega_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
    });
    const matGrip = makeMat('mat_mega_grip', 'secondary_trim', {
        color: '#343B46', roughness: 0.82, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_mega_glass', 'glass_clear', {
        color: glowHex, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matGlow = makeMat('mat_mega_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coral_saas;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mega_body) matByName.mat_mega_body.color.set(p.body);
        if (matByName.mat_mega_trim) matByName.mat_mega_trim.color.set(p.trim);
        if (matByName.mat_mega_metal) matByName.mat_mega_metal.color.set(p.metal);
        if (matByName.mat_mega_rubber) matByName.mat_mega_rubber.color.set(p.rubber);
        if (matByName.mat_mega_glass) matByName.mat_mega_glass.color.set(g);
        if (matByName.mat_mega_glow) {
            matByName.mat_mega_glow.color.set(g);
            setDayEmissive(matByName.mat_mega_glow, g, 0.35);
            setNightEmissive(matByName.mat_mega_glow, g, 1.48);
        }
    });

    // 1. Stepped Showcase Plinth & Front Telemetry Plaque
    const plinth = markNamedPart(makeMesh('showcase_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6), matRubber));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthCollar = makeMesh('showcase_plinth_collar', makeRoundedBox(L.plinthW * 0.80, 0.028 * S, L.plinthD * 0.78, 0.012 * S, 2, roleProfile.smoothness), matMetal);
    plinthCollar.position.set(0, L.plinthH + 0.008 * S, 0);
    animGroup.add(plinthCollar);

    const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.39), 0.014 * S, sz * (L.plinthD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthRearVent = makeMesh('showcase_plinth_rear_vent', makeRecessedPanel(L.plinthW * 0.48, L.plinthH * 0.54, 0.036 * S, 0.018 * S, 0.018 * S, 0.005 * S), matMetal);
    plinthRearVent.rotation.y = Math.PI;
    plinthRearVent.position.set(0, L.plinthH * 0.52, -L.plinthD * 0.5 + 0.008 * S);
    animGroup.add(plinthRearVent);

    const plaqueHousing = markNamedPart(makeMesh('showcase_plaque_bezel', makeRoundedBox(0.34 * S, 0.090 * S, 0.040 * S, 0.012 * S, 2, 2.6), matMetal));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_mega_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#10151E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(46, h * 0.5, 16, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ON AIR · 108dB', 82, h * 0.52, w - 110);
    }, {
        width: 512, height: 144,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.064 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 2. Display Stand Stem & Cradle
    const stemGeo = makeLatheProfile([
        [0, 0],
        [0.088 * S, 0],
        [0.082 * S, 0.024 * S],
        [0.056 * S, 0.048 * S],
        [0.048 * S, 0.17 * S],
        [0.066 * S, 0.20 * S],
        [0, 0.20 * S]
    ], 24);
    const standStem = markNamedPart(makeMesh('showcase_stand_stem', stemGeo, matMetal));
    standStem.position.set(0, L.plinthH + 0.012 * S, L.cradleZ);
    animGroup.add(standStem);

    const standCradle = markNamedPart(makeMesh('showcase_stand_cradle', makeRoundedBox(0.145 * S, 0.072 * S, 0.165 * S, 0.018 * S, 2, roleProfile.smoothness), matRubber));
    standCradle.position.set(0, L.cradleY, L.cradleZ);
    animGroup.add(standCradle);

    // 3. Megaphone Primary Horn Bell (Hollow Watertight Lathe, +Y rotated to +Z)
    const bellGeo = makeLatheProfile([
        [0, L.barrelRearZ],
        [0.095 * S, L.barrelRearZ],
        [0.126 * S, -0.285 * S],
        [L.rBarrel, -0.14 * S],
        [0.120 * S, -0.095 * S],
        [0.142 * S, -0.035 * S],
        [0.188 * S * hornFlare, 0.085 * S],
        [0.246 * S * hornFlare, 0.215 * S],
        [L.rBell, 0.315 * S],
        [L.rBell + 0.005 * S, L.bellFrontZ],
        [L.rBell - 0.022 * S, L.bellFrontZ + 0.006 * S],
        [L.rBell - 0.044 * S, 0.305 * S],
        [0.172 * S * hornFlare, 0.135 * S],
        [0.090 * S, -0.020 * S],
        [0, -0.038 * S]
    ], 32);
    const hornBell = markNamedPart(makeMesh('megaphone_horn_bell', bellGeo, matBody));
    hornBell.rotation.x = Math.PI * 0.5;
    hornBell.position.set(0, L.heroY, 0);
    animGroup.add(hornBell);

    const rimGeo = new THREE.TorusGeometry(L.rBell - 0.006 * S, 0.028 * S, 12, 32);
    const bellRim = markNamedPart(makeMesh('megaphone_bell_rim', rimGeo, matTrim));
    bellRim.position.set(0, L.heroY, L.bellFrontZ - 0.006 * S);
    animGroup.add(bellRim);
    rimGeo.dispose();

    const bandGeo = makeLatheProfile([
        [0, -0.118 * S],
        [L.rBarrel + 0.014 * S, -0.118 * S],
        [L.rBarrel + 0.018 * S, -0.095 * S],
        [L.rBarrel + 0.014 * S, -0.072 * S],
        [0, -0.072 * S]
    ], 24);
    const barrelBand = markNamedPart(makeMesh('megaphone_barrel_band', bandGeo, matMetal));
    barrelBand.rotation.x = Math.PI * 0.5;
    barrelBand.position.set(0, L.heroY, 0);
    animGroup.add(barrelBand);

    // 4. Inner Acoustic Phase-Plug & Rotating Energy Core
    const plugGeo = makeLatheProfile([
        [0, -0.045 * S],
        [0.074 * S, -0.045 * S],
        [0.070 * S, 0.035 * S],
        [0.044 * S, 0.095 * S],
        [0.016 * S, 0.125 * S],
        [0, 0.132 * S]
    ], 20);
    const phasePlug = markNamedPart(makeMesh('megaphone_phase_plug', plugGeo, matMetal));
    phasePlug.rotation.x = Math.PI * 0.5;
    phasePlug.position.set(0, L.heroY, 0);
    animGroup.add(phasePlug);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.heroY, 0.135 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGem = makeMesh('showcase_core_emitter', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0))), matGlow, false);
    corePivot.add(coreGem);

    // 5. Ergonomic Pistol Grip, Knurled Sleeve & Trigger Assembly
    const gripPts = [
        [-0.035 * S, -0.080 * S],
        [-0.145 * S, -0.080 * S],
        [-0.195 * S, -0.220 * S],
        [-0.200 * S, -0.360 * S],
        [-0.092 * S, -0.360 * S],
        [-0.076 * S, -0.200 * S]
    ];
    const gripHandle = markNamedPart(makeMesh('megaphone_grip_handle', makeBeveledExtrude(gripPts, 0.068 * S, 0.014 * S, { axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 3 }), matTrim));
    gripHandle.position.set(0, L.heroY, 0);
    animGroup.add(gripHandle);

    const sleevePts = [
        [-0.095 * S, -0.155 * S],
        [-0.178 * S, -0.155 * S],
        [-0.194 * S, -0.305 * S],
        [-0.106 * S, -0.305 * S]
    ];
    const gripSleeve = makeMesh('megaphone_grip_sleeve', makeBeveledExtrude(sleevePts, 0.076 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), matGrip);
    gripSleeve.position.set(0, L.heroY, 0);
    animGroup.add(gripSleeve);

    const triggerMesh = markNamedPart(makeMesh('megaphone_trigger', makeRoundedBox(0.034 * S, 0.068 * S, 0.040 * S, 0.010 * S, 2, 2.5), matBody));
    triggerMesh.rotation.x = 0.28;
    triggerMesh.position.set(0, L.heroY - 0.165 * S, -0.052 * S);
    animGroup.add(triggerMesh);

    const guardGeo = makeTaperedTube([
        [0, L.heroY - 0.110 * S, -0.025 * S],
        [0, L.heroY - 0.185 * S, -0.008 * S],
        [0, L.heroY - 0.225 * S, -0.048 * S],
        [0, L.heroY - 0.220 * S, -0.105 * S]
    ], 0.013 * S, 14, 10, { profile: 'strap', aspect: 1.5, widthHint: [1, 0, 0] });
    const triggerGuard = makeMesh('megaphone_trigger_guard', guardGeo, matMetal);
    animGroup.add(triggerGuard);

    // 6. Rear Microphone Grille, PTT Button, Volume Dial & Top Signal LED Bar (Back-3/4 & Top-Down Detail)
    const rearGrille = markNamedPart(makeMesh('megaphone_rear_mic_grille', makeRecessedPanel(0.145 * S, 0.145 * S, 0.032 * S, 0.018 * S, 0.016 * S, 0.005 * S), matRubber));
    rearGrille.rotation.y = Math.PI;
    rearGrille.position.set(0, L.heroY, L.barrelRearZ - 0.006 * S);
    animGroup.add(rearGrille);

    const pttBtn = makeMesh('megaphone_ptt_button', makeRoundedBox(0.056 * S, 0.044 * S, 0.026 * S, 0.010 * S, 2, 2.5), matBody);
    pttBtn.position.set(0, L.heroY - 0.095 * S, L.barrelRearZ + 0.005 * S);
    animGroup.add(pttBtn);

    const dialGeo = makeLatheProfile([
        [0, 0],
        [0.032 * S, 0],
        [0.032 * S, 0.020 * S],
        [0.026 * S, 0.026 * S],
        [0, 0.026 * S]
    ], 16);
    const volDial = markNamedPart(makeMesh('megaphone_volume_dial', dialGeo, matMetal));
    volDial.rotation.x = -Math.PI * 0.5;
    volDial.position.set(0, L.heroY + 0.088 * S, L.barrelRearZ + 0.002 * S);
    animGroup.add(volDial);

    const ledHousing = makeMesh('megaphone_top_led_housing', makeRoundedBox(0.072 * S, 0.024 * S, 0.125 * S, 0.008 * S, 2, 2.5), matRubber);
    ledHousing.position.set(0, L.heroY + L.rBarrel + 0.006 * S, -0.185 * S);
    const ledStrip = makeMesh('megaphone_top_led_bar', makeRoundedBox(0.038 * S, 0.012 * S, 0.092 * S, 0.004 * S, 2, 2.4), matGlow, false);
    ledStrip.position.set(0, L.heroY + L.rBarrel + 0.018 * S, -0.185 * S);
    animGroup.add(ledHousing, ledStrip);

    // 7. Side Hardware Bosses, Rivets & 512px Equalizer Badge Decal
    const bossGeo = makeLatheProfile([
        [0, 0],
        [0.042 * S, 0],
        [0.042 * S, 0.018 * S],
        [0.032 * S, 0.024 * S],
        [0, 0.024 * S]
    ], 16);
    const studGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const boss = makeMesh(`megaphone_side_boss_${tag}`, bossGeo, matMetal);
        boss.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        boss.position.set(sx * (L.rBarrel - 0.004 * S), L.heroY, -0.095 * S);
        const stud = makeMesh(`megaphone_side_stud_${tag}`, studGeo, matTrim);
        stud.position.set(sx * (L.rBarrel + 0.020 * S), L.heroY, -0.095 * S);
        animGroup.add(boss, stud);
    }
    bossGeo.dispose();
    studGeo.dispose();

    const badgePlate = markNamedPart(makeMesh('megaphone_badge_plate_l', makeRoundedBox(0.022 * S, 0.082 * S, 0.145 * S, 0.008 * S, 2, 2.5), matRubber));
    badgePlate.position.set(L.rBarrel + 0.002 * S, L.heroY, -0.205 * S);
    animGroup.add(badgePlate);

    const matSideBadge = makeCanvasDecal('mat_mega_side_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141A24';
        ctx2d.fillRect(0, 0, w, h);
        const bars = [0.35, 0.65, 0.92, 0.55, 0.80, 0.45, 0.70];
        const barW = 36;
        const gap = 20;
        const startX = (w - (bars.length * barW + (bars.length - 1) * gap)) * 0.5;
        for (let i = 0; i < bars.length; i++) {
            const bh = h * 0.62 * bars[i];
            ctx2d.fillStyle = i % 2 === 0 ? glowHex : '#FFFFFF';
            ctx2d.fillRect(startX + i * (barW + gap), (h - bh) * 0.5, barW, bh);
        }
    }, {
        width: 512, height: 256,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });
    mountSurfaceDecal('megaphone_badge_decal_l', badgePlate, matSideBadge, [0.122 * S, 0.064 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 8. Optional Carry Strap Assembly (Structure Knob)
    if (L.hasCarryStrap) {
        const lugGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.036 * S, 0.008 * S, 2, 2.5);
        const lugFront = makeMesh('megaphone_strap_lug_f', lugGeo, matMetal);
        lugFront.position.set(0, L.heroY + L.rBarrel + 0.008 * S, -0.095 * S);
        const lugRear = makeMesh('megaphone_strap_lug_r', lugGeo, matMetal);
        lugRear.position.set(0, L.heroY + L.rBarrel + 0.004 * S, -0.275 * S);
        animGroup.add(lugFront, lugRear);
        lugGeo.dispose();

        const strapGeo = makeTaperedTube([
            [0, L.heroY + L.rBarrel + 0.012 * S, -0.095 * S],
            [0, L.heroY + L.rBarrel + 0.095 * S, -0.125 * S],
            [0, L.heroY + L.rBarrel + 0.118 * S, -0.185 * S],
            [0, L.heroY + L.rBarrel + 0.095 * S, -0.245 * S],
            [0, L.heroY + L.rBarrel + 0.008 * S, -0.275 * S]
        ], 0.014 * S, 18, 10, { profile: 'strap', aspect: 2.2, widthHint: [1, 0, 0] });
        const carryStrap = markNamedPart(makeMesh('megaphone_carry_strap', strapGeo, matRubber));
        const strapBuckle = makeMesh('megaphone_strap_buckle', makeRoundedBox(0.052 * S, 0.024 * S, 0.044 * S, 0.006 * S, 2, 2.5), matMetal);
        strapBuckle.position.set(0, L.heroY + L.rBarrel + 0.118 * S, -0.185 * S);
        animGroup.add(carryStrap, strapBuckle);
    }

    // 9. Optional Floating Acoustic Sound-Wave Rings (Structure Knob)
    if (L.soundWaveCount > 0) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.heroY, L.bellFrontZ + 0.09 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0.010 * S, bobHz: 0.9 }
        }));
        for (let i = 0; i < L.soundWaveCount; i++) {
            const rWave = (0.135 + i * 0.072) * S * hornFlare;
            const zWave = i * 0.088 * S;
            const waveGeo = new THREE.TorusGeometry(rWave, (0.016 - i * 0.002) * S, 10, 28, Math.PI * 1.45);
            const waveMesh = makeMesh(`megaphone_wave_arc_${i + 1}`, waveGeo, i === 0 ? matGlow : matGlass, false);
            waveMesh.position.set(0, 0, zWave);
            waveMesh.rotation.z = i * 1.15 - 0.55;
            waveMesh.userData.allowFloat = true;
            ringPivot.add(waveMesh);
            waveGeo.dispose();

            const pipGeo = new THREE.SphereGeometry(0.020 * S, 8, 6);
            const pipMesh = makeMesh(`megaphone_wave_pip_${i + 1}`, pipGeo, matGlow, false);
            const ang = waveMesh.rotation.z;
            pipMesh.position.set(Math.cos(ang) * rWave, Math.sin(ang) * rWave, zWave);
            pipMesh.userData.allowFloat = true;
            ringPivot.add(pipMesh);
            pipGeo.dispose();
        }
    }

    addSocket('label_anchor', animGroup, [0, L.heroY + L.rBell + 0.15 * S, 0.06 * S], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_megaphone_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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