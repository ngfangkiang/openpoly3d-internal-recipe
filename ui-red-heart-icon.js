// Asset: ui_red_heart_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | RigClass: handheld_showcase | Shading: hybrid

export const meta = {
    id: 'ui_red_heart_icon',
    name: 'Red Heart Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'like_favorite_badge'],
    sceneTags: ['ui', 'icon', 'heart', 'red', 'like', 'favorite', 'showcase', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_gloss', options: ['crimson_gloss', 'rose_quartz', 'ruby_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.30, step: 0.02 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Gloss Hero',
            values: { colorway: 'crimson_gloss', accentColor: '', extrudeDepth: 0.22, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Floating Minimal Heart',
            values: { colorway: 'rose_quartz', accentColor: '', extrudeDepth: 0.16, hasPedestal: false, hasOrbitRing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Ruby Trophy',
            values: { colorway: 'ruby_gold', accentColor: '', extrudeDepth: 0.30, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Pulse Heart',
            values: { colorway: 'crimson_gloss', accentColor: '#FF3B6B', extrudeDepth: 0.24, hasPedestal: true, hasOrbitRing: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Clean Stand Badge',
            values: { colorway: 'ruby_gold', accentColor: '#FF9E2C', extrudeDepth: 0.20, hasPedestal: true, hasOrbitRing: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['ui_gold_star_icon', 'ui_thumbs_up_icon', 'ui_notification_bell_icon', 'ui_verified_shield_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_gloss', 'rose_quartz', 'ruby_gold'], 'crimson_gloss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.16, 0.30, 0.22);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, hasPedestal, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        crimson_gloss: { primary: '#DC2442', cushion: '#F44260', metal: '#DCE4EC', plinth: '#252A34', gloss: '#FFF5F7', glow: '#FF3B6B' },
        rose_quartz: { primary: '#E85D88', cushion: '#FF85AB', metal: '#E8D5C8', plinth: '#2D2832', gloss: '#FFF7FA', glow: '#FF70A6' },
        ruby_gold: { primary: '#B81834', cushion: '#D92B4B', metal: '#D4A24C', plinth: '#26201D', gloss: '#FFF4E8', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_gloss;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.72 * S,
        plinthH: 0.15 * S,
        plinthD: 0.54 * S,
        stemH: 0.18 * S,
        heartW: 0.82 * S,
        heartH: 0.74 * S,
        heartD: extrudeDepth * S,
        bevelXY: 0.032 * S,
        bevelD: 0.042 * S,
        rCore: 0.088 * S,
        rMedallion: 0.068 * S,
        rOrbit: 0.54 * S,
        rOrb: 0.032 * S,
        rRiv: 0.014 * S
    });

    const heartY = hasPedestal ? (L.plinthH + L.stemH + L.heartH * 0.5 - 0.02 * S) : 0;
    const frontFaceZ = L.heartD * 0.5 + L.bevelD;
    const rearFaceZ = -(L.heartD * 0.5 + L.bevelD);

    const makeHeartPoints = (w, h, count = 36) => {
        const pts = [];
        for (let i = 0; i < count; i++) {
            const t = (i / count) * Math.PI * 2;
            const x = 16 * Math.pow(Math.sin(t), 3);
            const y = 12.5 * Math.cos(t) - 4.2 * Math.cos(2 * t) - 1.6 * Math.cos(3 * t) - 0.6 * Math.cos(4 * t);
            pts.push([(x / 32) * w, ((y + 2.55) / 26.3) * h]);
        }
        return pts;
    };

    const matPrimary = makeMat('mat_heart_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.34, metalness: 0.06,
        hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.10
    });
    const matCushion = makeMat('mat_heart_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.44, metalness: 0.04,
        hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.16
    });
    const matMetal = makeMat('mat_heart_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_heart_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGloss = makeMat('mat_heart_gloss', 'glass_clear', {
        color: pal.gloss, roughness: 0.10, metalness: 0.12, hdrClearcoat: 0.95
    });
    const matGlow = makeMat('mat_heart_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_gloss;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_heart_primary) matByName.mat_heart_primary.color.set(p.primary);
        if (matByName.mat_heart_cushion) matByName.mat_heart_cushion.color.set(p.cushion);
        if (matByName.mat_heart_metal) matByName.mat_heart_metal.color.set(p.metal);
        if (matByName.mat_heart_plinth) matByName.mat_heart_plinth.color.set(p.plinth);
        if (matByName.mat_heart_gloss) matByName.mat_heart_gloss.color.set(p.gloss);
        if (matByName.mat_heart_glow) {
            matByName.mat_heart_glow.color.set(g);
            setDayEmissive(matByName.mat_heart_glow, g, 0.35);
            setNightEmissive(matByName.mat_heart_glow, g, 1.45);
        }
    });

    const heartSegs = lodSeg(36, 24);
    const outerHeartPts = makeHeartPoints(L.heartW, L.heartH, heartSegs);
    const heartOuterGeo = makeBeveledExtrude(outerHeartPts, L.heartD, L.bevelXY, {
        axis: 'z', bevelDepth: L.bevelD, bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.14
    });
    const heartOuter = markNamedPart(makeMesh('heart_outer_shell', heartOuterGeo, matPrimary));
    heartOuter.position.set(0, heartY, 0);
    animGroup.add(heartOuter);

    const rimHeartPts = makeHeartPoints(L.heartW * 1.045, L.heartH * 1.045, heartSegs);
    const heartRimGeo = makeBeveledExtrude(rimHeartPts, L.heartD * 0.40, 0.014 * S, {
        axis: 'z', bevelDepth: 0.016 * S, bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.12
    });
    const heartRim = markNamedPart(makeMesh('heart_rim_band', heartRimGeo, matMetal));
    heartRim.position.set(0, heartY, 0);
    animGroup.add(heartRim);

    const cushionPts = makeHeartPoints(L.heartW * 0.74, L.heartH * 0.74, heartSegs);
    const heartCushionGeo = makeBeveledExtrude(cushionPts, 0.036 * S, 0.022 * S, {
        axis: 'z', bevelDepth: 0.024 * S, bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.10
    });
    const heartCushion = markNamedPart(makeMesh('heart_front_cushion', heartCushionGeo, matCushion));
    heartCushion.position.set(0, heartY + 0.01 * S, frontFaceZ - 0.012 * S);
    animGroup.add(heartCushion);

    const glossDropMain = markNamedPart(makeMesh('heart_gloss_drop_main', makeRoundedBox(0.135 * S, 0.056 * S, 0.032 * S, 0.024 * S, 3, 2.6), matGloss));
    glossDropMain.position.set(-L.heartW * 0.21, heartY + L.heartH * 0.21, frontFaceZ + 0.022 * S);
    glossDropMain.rotation.set(0.10, -0.18, 0.56);
    const glossDropDot = makeMesh('heart_gloss_drop_dot', new THREE.SphereGeometry(0.024 * S, 10, 8), matGloss);
    glossDropDot.scale.set(1.0, 1.0, 0.55);
    glossDropDot.position.set(-L.heartW * 0.30, heartY + L.heartH * 0.09, frontFaceZ + 0.016 * S);
    animGroup.add(glossDropMain, glossDropDot);

    const coreY = heartY - 0.035 * S;
    const coreZ = frontFaceZ + 0.026 * S;
    const coreCollarGeo = new THREE.TorusGeometry(L.rCore * 1.08, 0.018 * S, 8, lodSeg(20, 14));
    const coreCollar = markNamedPart(makeMesh('heart_core_collar', coreCollarGeo, matMetal));
    coreCollar.position.set(0, coreY, coreZ - 0.008 * S);
    animGroup.add(coreCollar);
    coreCollarGeo.dispose();

    const prongGeo = makeRoundedBox(0.024 * S, 0.044 * S, 0.034 * S, 0.008 * S, 2, roleProfile.smoothness);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const prong = makeMesh(`heart_core_prong_${i}`, prongGeo, matMetal);
        prong.position.set(Math.cos(ang) * L.rCore * 1.05, coreY + Math.sin(ang) * L.rCore * 1.05, coreZ);
        prong.rotation.z = ang + Math.PI * 0.5;
        animGroup.add(prong);
    }
    prongGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, coreZ + 0.016 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
    }));
    corePivot.add(makeMesh('heart_core_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.86, 0))), matGlow, false));

    const rearW = L.heartW * 0.42;
    const rearH = L.heartH * 0.34;
    const rearHousing = markNamedPart(makeMesh('heart_rear_housing', makeRecessedPanel(rearW, rearH, 0.048 * S, 0.026 * S, 0.020 * S, 0.008 * S), matPlinth));
    rearHousing.rotation.y = Math.PI;
    rearHousing.position.set(0, heartY + 0.01 * S, rearFaceZ + 0.008 * S);
    animGroup.add(rearHousing);

    const finGeo = makeRoundedBox(rearW * 0.68, 0.016 * S, 0.018 * S, 0.005 * S, 2, 2.4);
    for (let i = 0; i < 3; i++) {
        const fin = makeMesh(`heart_rear_fin_${i}`, finGeo, matMetal);
        fin.position.set(0, heartY + 0.072 * S - i * 0.032 * S, rearFaceZ - 0.006 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const medallionGeo = makeLatheProfile([
        [0, -0.014 * S],
        [L.rMedallion, -0.014 * S],
        [L.rMedallion, 0.008 * S],
        [L.rMedallion * 0.90, 0.014 * S],
        [0, 0.014 * S]
    ], lodSeg(20, 14));
    const rearMedallion = markNamedPart(makeMesh('heart_rear_medallion', medallionGeo, matMetal));
    rearMedallion.rotation.x = Math.PI * 0.5;
    rearMedallion.position.set(0, heartY - 0.068 * S, rearFaceZ - 0.010 * S);
    animGroup.add(rearMedallion);

    const matRearDecal = makeCanvasDecal('mat_heart_rear_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181D26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 76px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('V1.0', w * 0.5, h * 0.44, w * 0.65);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.fillText('UI-HEART', w * 0.5, h * 0.68, w * 0.68);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('heart_rear_medallion_decal', rearMedallion, matRearDecal, [L.rMedallion * 1.64, L.rMedallion * 1.64], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rivGeo = new THREE.SphereGeometry(L.rRiv, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const riv = makeMesh(`heart_rear_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivGeo, matMetal);
            riv.position.set(sx * (rearW * 0.42), heartY + 0.01 * S + sy * (rearH * 0.40), rearFaceZ - 0.014 * S);
            animGroup.add(riv);
        }
    }
    rivGeo.dispose();

    const cleftY = heartY + L.heartH * 0.305;
    const crownBridge = markNamedPart(makeMesh('heart_crown_bridge', makeRoundedBox(0.11 * S, 0.048 * S, L.heartD * 0.62, 0.014 * S, 2, roleProfile.smoothness), matMetal));
    crownBridge.position.set(0, cleftY, 0);
    const crownGem = makeMesh('heart_crown_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0))), matGlow, false);
    crownGem.position.set(0, cleftY + 0.028 * S, 0);
    animGroup.add(crownBridge, crownGem);

    const lugGeo = makeRoundedBox(0.042 * S, 0.14 * S, 0.068 * S, 0.012 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        const lug = makeMesh(`heart_side_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matMetal);
        lug.position.set(sx * (L.heartW * 0.495), heartY + 0.065 * S, 0);
        lug.rotation.z = sx * -0.22;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const bottomFerrule = markNamedPart(makeMesh('heart_bottom_ferrule', makeRoundedBox(0.12 * S, 0.068 * S, 0.12 * S, 0.022 * S, 2, roleProfile.smoothness), matMetal));
    bottomFerrule.position.set(0, heartY - L.heartH * 0.465, 0);
    animGroup.add(bottomFerrule);

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('showcase_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.39), 0.014 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plinthTrim = makeMesh('showcase_plinth_trim_ring', makeRoundedBox(L.plinthW * 0.82, 0.024 * S, L.plinthD * 0.80, 0.010 * S, 2, 2.6), matMetal);
        plinthTrim.position.set(0, L.plinthH + 0.008 * S, 0);
        animGroup.add(plinthTrim);

        const stemGeo = makeLatheProfile([
            [0, 0],
            [0.085 * S, 0],
            [0.072 * S, 0.03 * S],
            [0.048 * S, L.stemH * 0.55],
            [0.062 * S, L.stemH + 0.02 * S],
            [0, L.stemH + 0.02 * S]
        ], lodSeg(18, 12));
        const stem = markNamedPart(makeMesh('showcase_stem', stemGeo, matMetal));
        stem.position.set(0, L.plinthH - 0.01 * S, 0);
        animGroup.add(stem);

        const collarGeo = makeRoundedBox(0.18 * S, 0.030 * S, 0.18 * S, 0.012 * S, 2, roleProfile.smoothness);
        const stemCollarBot = makeMesh('showcase_stem_collar_bot', collarGeo, matPlinth);
        stemCollarBot.position.set(0, L.plinthH + 0.022 * S, 0);
        const stemCollarTop = makeMesh('showcase_stem_collar_top', collarGeo, matPlinth);
        stemCollarTop.scale.set(0.76, 0.85, 0.76);
        stemCollarTop.position.set(0, L.plinthH + L.stemH - 0.018 * S, 0);
        animGroup.add(stemCollarBot, stemCollarTop);
        collarGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('showcase_plaque_bezel', makeRoundedBox(0.34 * S, 0.092 * S, 0.042 * S, 0.012 * S, 2, 2.6), matMetal));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_heart_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#12161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.arc(72, h * 0.5, 26, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('FAVORITE', 124, h * 0.38, w - 150);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('99.9K LIKES', 124, h * 0.70, w - 150);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, heartY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.020 * S, 8, lodSeg(28, 18));
        const ringMesh = makeMesh('showcase_orbit_ring', ringGeo, matMetal);
        ringMesh.rotation.set(0.42, 0, -0.26);
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const orbGeo = new THREE.SphereGeometry(L.rOrb, 10, 8);
        const orbA = makeMesh('showcase_orbit_orb_a', orbGeo, matGlow, false);
        orbA.position.set(L.rOrbit * 0.96, L.rOrbit * 0.24, 0.04 * S);
        const orbB = makeMesh('showcase_orbit_orb_b', orbGeo, matGloss);
        orbB.scale.setScalar(0.75);
        orbB.position.set(-L.rOrbit * 0.96, -L.rOrbit * 0.24, -0.04 * S);
        ringPivot.add(orbA, orbB);
        orbGeo.dispose();

        const claspGeo = makeRoundedBox(0.056 * S, 0.056 * S, 0.056 * S, 0.014 * S, 2, 2.5);
        const ringClasp = makeMesh('showcase_orbit_clasp', claspGeo, matMetal);
        ringClasp.position.set(0, -L.rOrbit * 0.40, L.rOrbit * 0.90);
        ringPivot.add(ringClasp);
        claspGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, heartY + L.heartH * 0.5 + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_heart_icon_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: hasPedestal ? 'bottom-center' : 'center',
        shading: meta.shading,
        alignMode: hasPedestal ? 'auto-bottom' : 'locked',
        rigMetrics: {}
    });
}