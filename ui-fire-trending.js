// Asset: ui_fire_trending | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'ui_fire_trending',
    name: '3D Fire Trending Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'trending_badge'],
    sceneTags: ['ui', 'icon', 'fire', 'flame', 'trending', 'hot', 'showcase', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'solar_blaze', options: ['solar_blaze', 'cyber_plasma', 'emerald_surge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.30, step: 0.02 },
        sparkCount: { type: 'number', group: 'structure', default: 3, min: 0, max: 5, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Blaze Trending', values: { colorway: 'solar_blaze', accentColor: '', extrudeDepth: 0.22, sparkCount: 3, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Emerald Flame', values: { colorway: 'emerald_surge', accentColor: '', extrudeDepth: 0.16, sparkCount: 0, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Supernova Icon', values: { colorway: 'solar_blaze', accentColor: '#FFD54F', extrudeDepth: 0.30, sparkCount: 5, hasPedestal: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Cyber Plasma', values: { colorway: 'cyber_plasma', accentColor: '#FF3B6B', extrudeDepth: 0.24, sparkCount: 4, hasPedestal: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Floating Plasma Badge', values: { colorway: 'cyber_plasma', accentColor: '', extrudeDepth: 0.20, sparkCount: 2, hasPedestal: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['ui_rocket_launch', 'ui_trophy_award', 'ui_heart_like', 'ui_lightning_boost'],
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

    const colorway = pick(options.colorway, ['solar_blaze', 'cyber_plasma', 'emerald_surge'], 'solar_blaze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.16, 0.30, 0.22);
    const sparkCount = clampInt(options.sparkCount, 0, 5, 3);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, sparkCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        solar_blaze: { outer: '#E84A27', mid: '#FF9E2C', metal: '#D4A24C', plinth: '#252A34', glass: '#FFE8B6', glow: '#FFE066' },
        cyber_plasma: { outer: '#7B2CBF', mid: '#FF3B6B', metal: '#B8C4D0', plinth: '#1E222E', glass: '#C7F0FF', glow: '#00E5FF' },
        emerald_surge: { outer: '#1B8A5A', mid: '#56D364', metal: '#C5D1DD', plinth: '#222B2E', glass: '#C6F7E2', glow: '#A7FF83' }
    };
    const pal = PALETTES[colorway] || PALETTES.solar_blaze;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.72 * S,
        plinthH: 0.15 * S,
        plinthD: 0.56 * S,
        lowStandH: 0.08 * S,
        stemH: 0.17 * S,
        flameH: 0.78 * S,
        flameW: 0.58 * S,
        flameD: extrudeDepth * S,
        rOrbit: 0.45 * S,
        rStem: 0.068 * S,
        rCore: 0.105 * S,
        hasPedestal,
        sparkCount
    });

    const matOuter = makeMat('mat_fire_outer', 'primary_surface', {
        color: pal.outer, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.14
    });
    const matMid = makeMat('mat_fire_mid', 'cloth_accent', {
        color: pal.mid, roughness: 0.42, metalness: 0.06, hdrClearcoat: 0.55
    });
    const matMetal = makeMat('mat_fire_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_fire_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_fire_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false
    });
    const matGlow = makeMat('mat_fire_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.solar_blaze;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fire_outer) matByName.mat_fire_outer.color.set(p.outer);
        if (matByName.mat_fire_mid) matByName.mat_fire_mid.color.set(p.mid);
        if (matByName.mat_fire_metal) matByName.mat_fire_metal.color.set(p.metal);
        if (matByName.mat_fire_plinth) matByName.mat_fire_plinth.color.set(p.plinth);
        if (matByName.mat_fire_glass) matByName.mat_fire_glass.color.set(p.glass);
        if (matByName.mat_fire_core) {
            matByName.mat_fire_core.color.set(g);
            setDayEmissive(matByName.mat_fire_core, g, 0.42);
            setNightEmissive(matByName.mat_fire_core, g, 1.55);
        }
    });

    let flameBaseY = 0;

    if (L.hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const plinthTrim = makeMesh(
            'showcase_plinth_trim',
            makeRoundedBox(L.plinthW - 0.06 * S, 0.026 * S, L.plinthD - 0.06 * S, 0.010 * S, 2, roleProfile.smoothness),
            matMetal
        );
        plinthTrim.position.set(0, L.plinthH + 0.010 * S, 0);
        animGroup.add(plinthTrim);

        const footGeo = makeRoundedBox(0.105 * S, 0.026 * S, 0.105 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.39), 0.013 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'showcase_plaque_bezel',
            makeRoundedBox(0.35 * S, 0.096 * S, 0.044 * S, 0.012 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_fire_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#121620';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.arc(46, h * 0.5, 16, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 44px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('TRENDING #1', 82, h * 0.42, 240);
            ctx2d.fillStyle = pal.mid;
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('HOT TOPIC', 82, h * 0.74, 180);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 9;
            ctx2d.lineCap = 'round';
            ctx2d.lineJoin = 'round';
            ctx2d.beginPath();
            ctx2d.moveTo(344, h * 0.72);
            ctx2d.lineTo(382, h * 0.54);
            ctx2d.lineTo(414, h * 0.62);
            ctx2d.lineTo(466, h * 0.28);
            ctx2d.stroke();
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.30 * S, 0.072 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const stemGeo = makeLatheProfile([
            [0, 0],
            [L.rStem * 1.35, 0],
            [L.rStem * 1.25, 0.025 * S],
            [L.rStem * 0.85, L.stemH * 0.48],
            [L.rStem * 1.18, L.stemH * 0.88],
            [L.rStem * 1.32, L.stemH],
            [0, L.stemH]
        ], 16);
        const stem = markNamedPart(makeMesh('showcase_stem', stemGeo, matMetal));
        stem.position.set(0, L.plinthH + 0.012 * S, 0);
        animGroup.add(stem);

        const collarGeo = makeRoundedBox(0.24 * S, 0.032 * S, 0.20 * S, 0.012 * S, 2, roleProfile.smoothness);
        const collarTop = makeMesh('showcase_stem_collar_top', collarGeo, matPlinth);
        collarTop.position.set(0, L.plinthH + L.stemH + 0.010 * S, 0);
        animGroup.add(collarTop);
        collarGeo.dispose();

        flameBaseY = L.plinthH + L.stemH + 0.018 * S;
    } else {
        const lowRingGeo = makeLatheProfile([
            [0, 0],
            [0.24 * S, 0],
            [0.25 * S, 0.028 * S],
            [0.20 * S, L.lowStandH],
            [0, L.lowStandH]
        ], 20);
        const lowStand = markNamedPart(makeMesh('showcase_low_ring', lowRingGeo, matPlinth));
        lowStand.position.set(0, 0.012 * S, 0);
        animGroup.add(lowStand);

        const lowCradle = makeMesh(
            'showcase_low_cradle',
            makeRoundedBox(0.22 * S, 0.036 * S, 0.18 * S, 0.014 * S, 2, roleProfile.smoothness),
            matMetal
        );
        lowCradle.position.set(0, L.lowStandH + 0.014 * S, 0);
        animGroup.add(lowCradle);

        const lowFootGeo = makeRoundedBox(0.068 * S, 0.020 * S, 0.068 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
            const lf = makeMesh(`showcase_low_foot_${i}`, lowFootGeo, matMetal);
            lf.position.set(Math.cos(ang) * 0.18 * S, 0.010 * S, Math.sin(ang) * 0.18 * S);
            lf.rotation.y = -ang;
            animGroup.add(lf);
        }
        lowFootGeo.dispose();

        const miniBezel = markNamedPart(makeMesh(
            'showcase_low_bezel',
            makeRoundedBox(0.18 * S, 0.056 * S, 0.032 * S, 0.010 * S, 2, 2.5),
            matMetal
        ));
        mountOnBounds(miniBezel, lowStand, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matMini = makeCanvasDecal('mat_fire_mini_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#121620';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 48px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('HOT #1', w * 0.5, h * 0.5, w - 24);
        }, {
            width: 256, height: 96, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_low_decal', miniBezel, matMini, [0.145 * S, 0.038 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        flameBaseY = L.lowStandH + 0.022 * S;
    }

    const outerFlamePts = [
        [0, 0],
        [0.16 * S, 0.04 * S],
        [0.27 * S, 0.16 * S],
        [0.29 * S, 0.32 * S],
        [0.24 * S, 0.48 * S],
        [0.17 * S, 0.40 * S],
        [0.18 * S, 0.58 * S],
        [0.06 * S, 0.78 * S],
        [-0.08 * S, 0.64 * S],
        [-0.14 * S, 0.48 * S],
        [-0.22 * S, 0.52 * S],
        [-0.28 * S, 0.34 * S],
        [-0.26 * S, 0.16 * S],
        [-0.15 * S, 0.04 * S]
    ];
    const outerFlameGeo = makeBeveledExtrude(outerFlamePts, L.flameD, 0.022 * S, {
        cornerRadius: 0.022 * S, cornerSegments: 3, bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.18
    });
    const outerFlame = markNamedPart(makeMesh('fire_flame_outer', outerFlameGeo, matOuter));
    outerFlame.position.set(0, flameBaseY, 0);
    animGroup.add(outerFlame);

    const midFlamePts = [
        [0, 0.06 * S],
        [0.11 * S, 0.09 * S],
        [0.18 * S, 0.20 * S],
        [0.16 * S, 0.35 * S],
        [0.04 * S, 0.54 * S],
        [-0.07 * S, 0.40 * S],
        [-0.16 * S, 0.26 * S],
        [-0.14 * S, 0.12 * S]
    ];
    const midLayerD = 0.046 * S;
    const midFlameGeo = makeBeveledExtrude(midFlamePts, midLayerD, 0.012 * S, {
        cornerRadius: 0.016 * S, cornerSegments: 3, bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.14
    });
    const midFlameF = markNamedPart(makeMesh('fire_flame_mid_f', midFlameGeo, matMid));
    midFlameF.position.set(0, flameBaseY, L.flameD * 0.5 + 0.010 * S);
    const midFlameB = makeMesh('fire_flame_mid_b', midFlameGeo, matMid);
    midFlameB.position.set(0, flameBaseY, -(L.flameD * 0.5 + 0.010 * S));
    animGroup.add(midFlameF, midFlameB);
    midFlameGeo.dispose();

    const coreCenterY = flameBaseY + 0.26 * S;
    const coreFrontZ = L.flameD * 0.5 + midLayerD * 0.5 + 0.018 * S;

    const coreBezelGeo = new THREE.TorusGeometry(L.rCore * 1.06, 0.018 * S, 8, 22);
    const coreBezel = markNamedPart(makeMesh('fire_core_bezel', coreBezelGeo, matMetal));
    coreBezel.position.set(0, coreCenterY, coreFrontZ - 0.006 * S);
    animGroup.add(coreBezel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreCenterY, coreFrontZ + 0.012 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 1.0 }
    }));

    const coreTeardropGeo = makeLatheProfile([
        [0, -L.rCore * 0.85],
        [L.rCore * 0.62, -L.rCore * 0.58],
        [L.rCore * 0.78, -L.rCore * 0.12],
        [L.rCore * 0.52, L.rCore * 0.42],
        [L.rCore * 0.18, L.rCore * 0.88],
        [0, L.rCore * 1.15]
    ], 16);
    const coreTeardrop = makeMesh('fire_core_teardrop', coreTeardropGeo, matGlow, false);
    corePivot.add(coreTeardrop);

    const coreGem = makeMesh(
        'fire_core_gem',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.48, 0))),
        matGlow,
        false
    );
    coreGem.position.set(0, -0.010 * S, 0.022 * S);
    corePivot.add(coreGem);

    const coreLensGeo = new THREE.SphereGeometry(L.rCore * 1.02, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.52);
    coreLensGeo.rotateX(Math.PI * 0.5);
    const coreLens = makeMesh('fire_core_lens', coreLensGeo, matGlass, false);
    coreLens.position.set(0, coreCenterY, coreFrontZ + 0.002 * S);
    animGroup.add(coreLens);

    const wispLGeo = makeTaperedTube([
        [-0.22 * S, flameBaseY + 0.24 * S, 0],
        [-0.31 * S, flameBaseY + 0.36 * S, 0.015 * S],
        [-0.28 * S, flameBaseY + 0.50 * S, 0.005 * S],
        [-0.22 * S, flameBaseY + 0.58 * S, -0.008 * S]
    ], [0.030 * S, 0.026 * S, 0.018 * S, 0.007 * S], 12, 8);
    const wispL = makeMesh('fire_wisp_l', wispLGeo, matMid);
    const wispRGeo = makeTaperedTube([
        [0.23 * S, flameBaseY + 0.30 * S, 0],
        [0.32 * S, flameBaseY + 0.44 * S, -0.012 * S],
        [0.27 * S, flameBaseY + 0.58 * S, 0.010 * S],
        [0.20 * S, flameBaseY + 0.65 * S, 0.012 * S]
    ], [0.028 * S, 0.024 * S, 0.016 * S, 0.006 * S], 12, 8);
    const wispR = makeMesh('fire_wisp_r', wispRGeo, matMid);
    animGroup.add(wispL, wispR);

    const trendCollar = makeMesh(
        'fire_trend_collar',
        makeRoundedBox(0.11 * S, 0.11 * S, 0.055 * S, 0.016 * S, 2, roleProfile.smoothness),
        matPlinth
    );
    trendCollar.position.set(0.24 * S, flameBaseY + 0.14 * S, L.flameD * 0.5 + 0.006 * S);
    trendCollar.rotation.z = -0.35;
    animGroup.add(trendCollar);

    const arrowShaft = makeMesh(
        'fire_trend_arrow_shaft',
        makeRoundedBox(0.038 * S, 0.15 * S, 0.036 * S, 0.010 * S, 2, roleProfile.smoothness),
        matMetal
    );
    arrowShaft.position.set(0.255 * S, flameBaseY + 0.16 * S, L.flameD * 0.5 + 0.024 * S);
    arrowShaft.rotation.z = -0.45;
    animGroup.add(arrowShaft);

    const arrowHeadPts = [
        [0, 0.072 * S],
        [-0.062 * S, -0.042 * S],
        [0, -0.018 * S],
        [0.062 * S, -0.042 * S]
    ];
    const arrowHeadGeo = makeBeveledExtrude(arrowHeadPts, 0.038 * S, 0.008 * S, {
        cornerRadius: 0.008 * S, bevelSegments: 2, smoothBevel: true
    });
    const arrowHead = markNamedPart(makeMesh('fire_trend_arrow_head', arrowHeadGeo, matMetal));
    arrowHead.position.set(0.295 * S, flameBaseY + 0.245 * S, L.flameD * 0.5 + 0.024 * S);
    arrowHead.rotation.z = -0.45;
    animGroup.add(arrowHead);

    const rearPlate = markNamedPart(makeMesh(
        'fire_rear_mount_plate',
        makeRecessedPanel(0.28 * S, 0.30 * S, 0.042 * S, 0.026 * S, 0.020 * S, 0.006 * S),
        matPlinth
    ));
    rearPlate.rotation.y = Math.PI;
    rearPlate.position.set(0, coreCenterY + 0.02 * S, -(L.flameD * 0.5 + midLayerD * 0.5 + 0.006 * S));
    animGroup.add(rearPlate);

    const rearFinGeo = makeRoundedBox(0.026 * S, 0.24 * S, 0.032 * S, 0.007 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        const rFin = makeMesh(`fire_rear_fin_${sx > 0 ? 'l' : 'r'}`, rearFinGeo, matMetal);
        rFin.position.set(sx * 0.072 * S, coreCenterY + 0.02 * S, -(L.flameD * 0.5 + midLayerD * 0.5 + 0.022 * S));
        animGroup.add(rFin);
    }
    rearFinGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
    for (const [idx, [rx, ry]] of [[-0.105, 0.11], [0.105, 0.11], [-0.105, -0.11], [0.105, -0.11]].entries()) {
        const rv = makeMesh(`fire_rear_rivet_${idx}`, rivetGeo, matMetal);
        rv.position.set(rx * S, coreCenterY + 0.02 * S + ry * S, -(L.flameD * 0.5 + midLayerD * 0.5 + 0.024 * S));
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    if (L.sparkCount > 0) {
        const ringCenterY = flameBaseY + L.flameH * 0.48;
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, ringCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
        }));

        const orbitTilt = new THREE.Euler(0.42, 0, -0.22);
        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.017 * S, 8, 28);
        const ringMesh = makeMesh('showcase_orbit_ring', ringGeo, matMetal);
        ringMesh.rotation.copy(orbitTilt);
        ringMesh.userData.allowFloat = true;
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
        const beadGeo = new THREE.SphereGeometry(0.026 * S, 8, 6);
        for (let i = 0; i < L.sparkCount; i++) {
            const ang = (i / L.sparkCount) * Math.PI * 2 + 0.4;
            const localPos = new THREE.Vector3(
                Math.cos(ang) * L.rOrbit,
                Math.sin(ang) * L.rOrbit,
                0
            ).applyEuler(orbitTilt);
            const spark = makeMesh(`showcase_spark_${i}`, sparkGeo, matGlow, false);
            spark.position.copy(localPos);
            spark.scale.set(0.85, 1.35, 0.85);
            spark.userData.allowFloat = true;
            ringPivot.add(spark);

            if (i < 2) {
                const beadPos = new THREE.Vector3(
                    Math.cos(ang + Math.PI / L.sparkCount) * L.rOrbit,
                    Math.sin(ang + Math.PI / L.sparkCount) * L.rOrbit,
                    0
                ).applyEuler(orbitTilt);
                const bead = makeMesh(`showcase_orbit_bead_${i}`, beadGeo, matMetal);
                bead.position.copy(beadPos);
                bead.userData.allowFloat = true;
                ringPivot.add(bead);
            }
        }
        sparkGeo.dispose();
        beadGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, flameBaseY + L.flameH + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_fire_trending_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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