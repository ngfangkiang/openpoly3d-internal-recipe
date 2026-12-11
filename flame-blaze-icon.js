// Asset: flame_blaze_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'flame_blaze_icon',
    name: 'Flame Blaze Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'status_badge'],
    sceneTags: ['ui', 'icon', 'flame', 'blaze', 'fire', 'streak', 'showcase', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'solar_blaze', options: ['solar_blaze', 'plasma_cobalt', 'emerald_wildfire'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.30, step: 0.02 },
        emberCount: { type: 'number', group: 'structure', default: 4, min: 0, max: 6, step: 2 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Blaze Badge', values: { colorway: 'solar_blaze', accentColor: '', extrudeDepth: 0.22, emberCount: 4, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Floating Flame', values: { colorway: 'plasma_cobalt', accentColor: '', extrudeDepth: 0.16, emberCount: 0, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Inferno Award', values: { colorway: 'solar_blaze', accentColor: '#FF5500', extrudeDepth: 0.30, emberCount: 6, hasPedestal: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Plasma Beacon', values: { colorway: 'plasma_cobalt', accentColor: '#00E5FF', extrudeDepth: 0.22, emberCount: 4, hasPedestal: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Emerald Wildfire Crest', values: { colorway: 'emerald_wildfire', accentColor: '#3FB950', extrudeDepth: 0.24, emberCount: 2, hasPedestal: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['lightning_bolt_icon', 'frost_crystal_icon', 'shield_guard_icon', 'star_streak_badge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['solar_blaze', 'plasma_cobalt', 'emerald_wildfire'], 'solar_blaze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.16, 0.30, 0.22);
    const emberCount = clampInt(options.emberCount, 0, 6, 4);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, emberCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        solar_blaze: {
            frame: '#F4EDE6',
            metal: '#D4943A',
            plinth: '#262328',
            flameOuter: '#E03B24',
            flameMid: '#FF8C1A',
            glow: '#FFD24D'
        },
        plasma_cobalt: {
            frame: '#E4ECF5',
            metal: '#3A74D8',
            plinth: '#1E2430',
            flameOuter: '#1F54C9',
            flameMid: '#24B0FF',
            glow: '#00E5FF'
        },
        emerald_wildfire: {
            frame: '#E8F3EC',
            metal: '#3A8F63',
            plinth: '#1F2A26',
            flameOuter: '#1C8A4B',
            flameMid: '#4CD964',
            glow: '#A8FF60'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.solar_blaze;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.72 * S,
        plinthH: 0.15 * S,
        plinthD: 0.54 * S,
        stemH: 0.18 * S,
        badgeW: 0.72 * S,
        badgeH: 0.78 * S,
        badgeD: extrudeDepth * S,
        badgeY: hasPedestal ? (0.15 + 0.16 + 0.39) * S : 0.44 * S,
        rOrbit: 0.48 * S,
        rEmber: 0.036 * S,
        rStud: 0.020 * S
    });

    const matFrame = makeMat('mat_blaze_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.36, metalness: 0.08, hdrClearcoat: 0.55
    });
    const matMetal = makeMat('mat_blaze_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_blaze_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matFlameOuter = makeMat('mat_blaze_flame_outer', 'cloth_accent', {
        color: pal.flameOuter, roughness: 0.18, metalness: 0.06, hdrClearcoat: 0.78
    });
    const matFlameMid = makeMat('mat_blaze_flame_mid', 'secondary_trim', {
        color: pal.flameMid, roughness: 0.14, metalness: 0.05,
        emissive: pal.flameMid, emissiveIntensity: nightMode ? 0.45 : 0.12,
        dayEmissive: pal.flameMid, dayEmissiveIntensity: 0.12,
        nightEmissive: pal.flameMid, nightEmissiveIntensity: 0.45
    });
    const matCore = makeMat('mat_blaze_core', 'emissive_core', {
        color: glowHex, roughness: 0.08, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.solar_blaze;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_blaze_frame) matByName.mat_blaze_frame.color.set(p.frame);
        if (matByName.mat_blaze_metal) matByName.mat_blaze_metal.color.set(p.metal);
        if (matByName.mat_blaze_plinth) matByName.mat_blaze_plinth.color.set(p.plinth);
        if (matByName.mat_blaze_flame_outer) matByName.mat_blaze_flame_outer.color.set(p.flameOuter);
        if (matByName.mat_blaze_flame_mid) {
            matByName.mat_blaze_flame_mid.color.set(p.flameMid);
            setDayEmissive(matByName.mat_blaze_flame_mid, p.flameMid, 0.12);
            setNightEmissive(matByName.mat_blaze_flame_mid, p.flameMid, 0.45);
        }
        if (matByName.mat_blaze_core) {
            matByName.mat_blaze_core.color.set(g);
            setDayEmissive(matByName.mat_blaze_core, g, 0.42);
            setNightEmissive(matByName.mat_blaze_core, g, 1.65);
        }
    });

    // 1. Optional Showcase Pedestal & Plaque
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('blaze_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`blaze_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), 0.014 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('blaze_plaque_bezel', makeRoundedBox(0.34 * S, 0.092 * S, 0.042 * S, 0.012 * S, 2, 2.6), matMetal));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_blaze_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#14161D';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.arc(62, h * 0.5, 22, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('BLAZE 99', 104, h * 0.52, w - 130);
        }, {
            width: 512, height: 144,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.20,
            nightUseAccent: true
        });
        mountSurfaceDecal('blaze_plaque_face', plaqueHousing, matPlaque, [0.28 * S, 0.066 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const stem = markNamedPart(makeMesh('blaze_pedestal_stem', makeRoundedBox(0.14 * S, L.stemH + 0.04 * S, 0.14 * S, 0.026 * S, 2, 2.5), matMetal));
        stem.position.set(0, L.plinthH + L.stemH * 0.48, 0);
        animGroup.add(stem);

        const collarGeo = makeRoundedBox(0.22 * S, 0.036 * S, 0.22 * S, 0.014 * S, 2, roleProfile.smoothness);
        const collarBot = makeMesh('blaze_stem_collar_bot', collarGeo, matFrame);
        collarBot.position.set(0, L.plinthH + 0.014 * S, 0);
        const collarTop = makeMesh('blaze_stem_collar_top', collarGeo, matFrame);
        collarTop.position.set(0, L.plinthH + L.stemH - 0.012 * S, 0);
        animGroup.add(collarBot, collarTop);
        collarGeo.dispose();
    }

    // 2. Primary 3-Layer Sandwich Badge Housing (Front Cavity + Rear Thermal Vent)
    const badgeOuter = markNamedPart(makeMesh('blaze_badge_frame', makeRoundedBox(L.badgeW, L.badgeH, L.badgeD, 0.095 * S, 3, 2.6), matFrame));
    badgeOuter.position.set(0, L.badgeY, 0);

    const badgeRecess = markNamedPart(makeMesh('blaze_badge_cavity', makeRecessedPanel(
        L.badgeW * 0.80, L.badgeH * 0.80, 0.052 * S, 0.038 * S, 0.032 * S, 0.008 * S
    ), matPlinth));
    badgeRecess.position.set(0, L.badgeY, L.badgeD * 0.5 - 0.014 * S);

    const rearVent = markNamedPart(makeMesh('blaze_rear_vent', makeRecessedPanel(
        L.badgeW * 0.60, L.badgeH * 0.36, 0.044 * S, 0.028 * S, 0.024 * S, 0.006 * S, { upAxis: '-z' }
    ), matPlinth));
    rearVent.position.set(0, L.badgeY + 0.08 * S, -L.badgeD * 0.5 + 0.012 * S);
    animGroup.add(badgeOuter, badgeRecess, rearVent);

    // Rear thermal louvers (cleanly separated from vent back wall)
    const louverGeo = makeRoundedBox(L.badgeW * 0.46, 0.022 * S, 0.014 * S, 0.005 * S, 2, 2.4);
    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`blaze_rear_louver_${i + 1}`, louverGeo, matMetal);
        louver.position.set(0, L.badgeY + (0.02 + i * 0.058) * S, -L.badgeD * 0.5 - 0.003 * S);
        animGroup.add(louver);
    }
    louverGeo.dispose();

    // Rear lower badge plate + localized status LED bar
    const rearPlate = makeMesh('blaze_rear_plate', makeRoundedBox(L.badgeW * 0.54, 0.12 * S, 0.028 * S, 0.010 * S, 2, 2.5), matMetal);
    rearPlate.position.set(0, L.badgeY - 0.21 * S, -L.badgeD * 0.5 - 0.002 * S);
    const rearLed = makeMesh('blaze_rear_status_led', makeRoundedBox(L.badgeW * 0.30, 0.024 * S, 0.016 * S, 0.006 * S, 2, 2.4), matCore, false);
    rearLed.position.set(0, L.badgeY - 0.21 * S, -L.badgeD * 0.5 - 0.014 * S);
    animGroup.add(rearPlate, rearLed);

    // Top crown crest clip + side aero fins + corner bezel studs
    const crownClip = markNamedPart(makeMesh('blaze_crown_clip', makeRoundedBox(0.24 * S, 0.056 * S, L.badgeD * 0.62, 0.016 * S, 2, 2.5), matMetal));
    crownClip.position.set(0, L.badgeY + L.badgeH * 0.5 + 0.016 * S, 0);
    animGroup.add(crownClip);

    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const stud = makeMesh(`blaze_corner_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, studGeo, matMetal);
            stud.position.set(sx * (L.badgeW * 0.41), L.badgeY + sy * (L.badgeH * 0.42), L.badgeD * 0.5 + 0.004 * S);
            animGroup.add(stud);
        }
        const sideFin = makeMesh(`blaze_side_fin_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.040 * S, L.badgeH * 0.48, 0.062 * S, 0.012 * S, 2, 2.5), matMetal);
        sideFin.position.set(sx * (L.badgeW * 0.5 + 0.014 * S), L.badgeY, 0);
        const trimBar = makeMesh(`blaze_front_trim_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.022 * S, L.badgeH * 0.42, 0.022 * S, 0.006 * S, 2, 2.4), matMetal);
        trimBar.position.set(sx * (L.badgeW * 0.44), L.badgeY, L.badgeD * 0.5 + 0.012 * S);
        animGroup.add(sideFin, trimBar);
    }
    studGeo.dispose();

    // 3. Sculpted 3-Tier Stylized Flame Emblem
    const igniterCradle = markNamedPart(makeMesh('blaze_igniter_cradle', makeRoundedBox(0.24 * S, 0.058 * S, 0.072 * S, 0.016 * S, 2, 2.5), matMetal));
    igniterCradle.position.set(0, L.badgeY - 0.24 * S, L.badgeD * 0.5 + 0.016 * S);
    animGroup.add(igniterCradle);

    const outerFlamePts = [
        [0, -0.25 * S],
        [0.14 * S, -0.22 * S],
        [0.21 * S, -0.10 * S],
        [0.20 * S, 0.04 * S],
        [0.14 * S, 0.14 * S],
        [0.09 * S, 0.06 * S],
        [0.06 * S, 0.19 * S],
        [-0.02 * S, 0.29 * S],
        [-0.07 * S, 0.16 * S],
        [-0.12 * S, 0.09 * S],
        [-0.16 * S, 0.17 * S],
        [-0.21 * S, 0.05 * S],
        [-0.20 * S, -0.10 * S],
        [-0.13 * S, -0.22 * S]
    ];
    const outerFlameGeo = makeBeveledExtrude(outerFlamePts, 0.068 * S, 0.016 * S, {
        axis: 'z', cornerRadius: 0.022 * S, cornerSegments: 3, bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.08
    });
    const outerFlame = markNamedPart(makeMesh('blaze_flame_outer', outerFlameGeo, matFlameOuter));
    outerFlame.position.set(0, L.badgeY + 0.015 * S, L.badgeD * 0.5 + 0.024 * S);

    const midFlamePts = [
        [0, -0.20 * S],
        [0.095 * S, -0.17 * S],
        [0.135 * S, -0.065 * S],
        [0.105 * S, 0.050 * S],
        [0.048 * S, 0.010 * S],
        [0.005 * S, 0.165 * S],
        [-0.055 * S, 0.035 * S],
        [-0.105 * S, 0.075 * S],
        [-0.132 * S, -0.055 * S],
        [-0.095 * S, -0.17 * S]
    ];
    const midFlameGeo = makeBeveledExtrude(midFlamePts, 0.044 * S, 0.012 * S, {
        axis: 'z', cornerRadius: 0.016 * S, cornerSegments: 3, bevelSegments: 3, smoothBevel: true
    });
    const midFlame = markNamedPart(makeMesh('blaze_flame_mid', midFlameGeo, matFlameMid));
    midFlame.position.set(0, L.badgeY - 0.015 * S, L.badgeD * 0.5 + 0.054 * S);
    animGroup.add(outerFlame, midFlame);

    // Side sculpted flame wisps curving up from the cradle
    const wispGeoL = makeTaperedTube([
        [0.09 * S, -0.22 * S, 0.012 * S],
        [0.22 * S, -0.14 * S, 0.032 * S],
        [0.26 * S, -0.01 * S, 0.036 * S],
        [0.21 * S, 0.12 * S, 0.024 * S]
    ], [0.026 * S, 0.022 * S, 0.016 * S, 0.006 * S], 14, 8, { normalHint: [0, 0, 1] });
    const wispL = makeMesh('blaze_wisp_l', wispGeoL, matFlameMid);
    wispL.position.set(0, L.badgeY, L.badgeD * 0.5 + 0.018 * S);

    const wispGeoR = makeTaperedTube([
        [-0.09 * S, -0.22 * S, 0.012 * S],
        [-0.22 * S, -0.13 * S, 0.032 * S],
        [-0.25 * S, 0.01 * S, 0.036 * S],
        [-0.19 * S, 0.14 * S, 0.024 * S]
    ], [0.026 * S, 0.022 * S, 0.016 * S, 0.006 * S], 14, 8, { normalHint: [0, 0, 1] });
    const wispR = makeMesh('blaze_wisp_r', wispGeoR, matFlameMid);
    wispR.position.set(0, L.badgeY, L.badgeD * 0.5 + 0.018 * S);
    animGroup.add(wispL, wispR);

    // 4. Articulated Hot Core Pivot (Standard Energy Core Node)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.badgeY - 0.065 * S, L.badgeD * 0.5 + 0.078 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.9 }
    }));
    const coreDropGeo = makeLatheProfile([
        [0, -0.092 * S],
        [0.050 * S, -0.078 * S],
        [0.068 * S, -0.036 * S],
        [0.054 * S, 0.024 * S],
        [0.026 * S, 0.076 * S],
        [0, 0.112 * S]
    ], 16, [1.0, 1.0, 0.62]);
    const coreMesh = markNamedPart(makeMesh('blaze_core_teardrop', coreDropGeo, matCore, false));
    corePivot.add(coreMesh);

    // 5. Optional Orbiting Ring & Faceted Ember Sparks
    if (emberCount > 0) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.badgeY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 15, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.75 }
        }));

        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.018 * S, 8, 28);
        const orbitRing = makeMesh('blaze_orbit_ring', ringGeo, matMetal);
        orbitRing.rotation.set(0.42, 0, 0.24);
        orbitRing.userData.allowFloat = true;
        ringPivot.add(orbitRing);
        ringGeo.dispose();

        const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rEmber, 0)));
        for (let i = 0; i < emberCount; i++) {
            const ang = (i / emberCount) * Math.PI * 2 + 0.35;
            const ex = Math.cos(ang) * L.rOrbit;
            const ez = Math.sin(ang) * L.rOrbit;
            const ey = Math.sin(ang + 0.4) * 0.14 * S;
            const ember = makeMesh(`blaze_ember_${i + 1}`, emberGeo, i % 2 === 0 ? matCore : matFlameMid, false);
            ember.position.set(ex, ey, ez);
            ember.scale.set(0.85, 1.35, 0.85);
            ember.userData.allowFloat = true;
            ringPivot.add(ember);
        }
        emberGeo.dispose();
    }

    // 6. Standard Showcase Socket & Analytical Collider
    addSocket('label_anchor', animGroup, [0, L.badgeY + L.badgeH * 0.5 + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_blaze_icon_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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