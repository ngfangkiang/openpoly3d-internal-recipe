// Asset: delicate_glass_watch | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Blueprint: Skeletonized sapphire-glass luxury watch on a velvet-and-wood horology plinth
// Rig: handheld_showcase | Pivots: anim_root, core_pivot (tourbillon), ring_1_pivot (balance ring)

export const meta = {
    id: 'delicate_glass_watch',
    name: 'Delicate Glass Watch',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'luxury_timepiece', 'horology_display'],
    sceneTags: ['watch', 'glass', 'sapphire', 'luxury', 'ecommerce', 'showcase', 'horology', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rose_sapphire', options: ['rose_sapphire', 'platinum_ice', 'champagne_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        caseDiameter: { type: 'number', group: 'proportion', default: 0.48, min: 0.40, max: 0.56, step: 0.04 },
        hasGlassCloche: { type: 'boolean', group: 'structure', default: true },
        hasChronoPushers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Rose Sapphire Exhibition',
            values: { colorway: 'rose_sapphire', accentColor: '', caseDiameter: 0.48, hasGlassCloche: true, hasChronoPushers: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimalist Dress Watch',
            values: { colorway: 'platinum_ice', accentColor: '', caseDiameter: 0.40, hasGlassCloche: false, hasChronoPushers: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Complication Showcase',
            values: { colorway: 'champagne_obsidian', accentColor: '', caseDiameter: 0.56, hasGlassCloche: true, hasChronoPushers: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Super-LumiNova',
            values: { colorway: 'platinum_ice', accentColor: '#00E5FF', caseDiameter: 0.48, hasGlassCloche: true, hasChronoPushers: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Chrono Display',
            values: { colorway: 'champagne_obsidian', accentColor: '#FF9E2C', caseDiameter: 0.52, hasGlassCloche: false, hasChronoPushers: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['luxury_perfume_flacon', 'crystal_wireless_earbuds', 'velvet_jewelry_bust', 'minimal_smart_ring_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile,
        makeTaperedTube, makeRecessedPanel, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rose_sapphire', 'platinum_ice', 'champagne_obsidian'], 'rose_sapphire');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const caseDiameter = clamp(options.caseDiameter, 0.40, 0.56, 0.48);
    const hasGlassCloche = options.hasGlassCloche !== undefined ? Boolean(options.hasGlassCloche) : true;
    const hasChronoPushers = options.hasChronoPushers !== undefined ? Boolean(options.hasChronoPushers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, caseDiameter, hasGlassCloche, hasChronoPushers, nightMode, scale: S });

    const PALETTES = {
        rose_sapphire: {
            metal: '#D9A188', gear: '#D4A24C', dial: '#F3ECE4', glass: '#A9DFF8',
            strap: '#5A3A28', cushion: '#3A2D36', plinth: '#2C221E', lume: '#00E5FF', ruby: '#D92B5A'
        },
        platinum_ice: {
            metal: '#C8D3DE', gear: '#B8C4D0', dial: '#EEF5FB', glass: '#B8E8FF',
            strap: '#2E3B4E', cushion: '#252B36', plinth: '#1E232C', lume: '#00E5FF', ruby: '#FF3B6B'
        },
        champagne_obsidian: {
            metal: '#D4A24C', gear: '#E0B460', dial: '#232730', glass: '#9AD4F5',
            strap: '#3A2E28', cushion: '#22242B', plinth: '#1C1D22', lume: '#FF9E2C', ruby: '#E03E52'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rose_sapphire;
    const lumeHex = resolveHex(accentColor, pal.lume);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const rCase = caseDiameter * 0.5 * S;
    const L = strictLayout({
        S,
        plinthW: 0.86 * S,
        plinthH: 0.14 * S,
        plinthD: 0.78 * S,
        plaqueW: 0.34 * S,
        plaqueH: 0.088 * S,
        plaqueD: 0.036 * S,
        stemH: 0.19 * S,
        rCase,
        rBezel: rCase * 0.90,
        rDial: rCase * 0.78,
        caseD: 0.115 * S,
        domeH: 0.052 * S,
        lugSpanY: rCase * 1.18,
        lugHalfX: rCase * 0.44,
        cushionW: rCase * 1.18,
        cushionH: rCase * 1.62,
        cushionD: 0.30 * S,
        watchCenterY: 0.14 * S + 0.19 * S + rCase * 1.18,
        rCloche: Math.max(0.36 * S, rCase * 1.38),
        clocheH: 0.19 * S + rCase * 2.52
    });

    const matMetal = makeMat('mat_watch_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matGear = makeMat('mat_watch_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matDial = makeMat('mat_watch_dial', 'primary_surface', {
        color: pal.dial, roughness: 0.42, metalness: 0.10, hdrClearcoat: 0.55
    });
    const matGlass = makeMat('mat_watch_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide, renderOrder: 6
    });
    const matCloche = makeMat('mat_watch_cloche', 'glass_clear', {
        color: pal.glass, roughness: 0.09, metalness: 0.12,
        transparent: true, opacity: 0.18, depthWrite: false, side: THREE.FrontSide, renderOrder: 9
    });
    const matStrap = makeMat('mat_watch_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.72, metalness: 0.02, microKind: 'leather'
    });
    const matCushion = makeMat('mat_watch_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPlinth = makeMat('mat_watch_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.80, metalness: 0.04, microKind: 'wood'
    });
    const matRuby = makeMat('mat_watch_ruby', 'primary_surface', {
        color: pal.ruby, roughness: 0.12, metalness: 0.18, hdrClearcoat: 0.85
    });
    const matLume = makeMat('mat_watch_lume', 'emissive_core', {
        color: lumeHex, roughness: 0.12, metalness: 0.08,
        emissive: lumeHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: lumeHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lumeHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rose_sapphire;
        const g = rHex(applied.accentColor, p.lume);
        if (matByName.mat_watch_metal) matByName.mat_watch_metal.color.set(p.metal);
        if (matByName.mat_watch_gear) matByName.mat_watch_gear.color.set(p.gear);
        if (matByName.mat_watch_dial) matByName.mat_watch_dial.color.set(p.dial);
        if (matByName.mat_watch_glass) matByName.mat_watch_glass.color.set(p.glass);
        if (matByName.mat_watch_cloche) matByName.mat_watch_cloche.color.set(p.glass);
        if (matByName.mat_watch_strap) matByName.mat_watch_strap.color.set(p.strap);
        if (matByName.mat_watch_cushion) matByName.mat_watch_cushion.color.set(p.cushion);
        if (matByName.mat_watch_plinth) matByName.mat_watch_plinth.color.set(p.plinth);
        if (matByName.mat_watch_ruby) matByName.mat_watch_ruby.color.set(p.ruby);
        if (matByName.mat_watch_lume) {
            matByName.mat_watch_lume.color.set(g);
            setDayEmissive(matByName.mat_watch_lume, g, 0.28);
            setNightEmissive(matByName.mat_watch_lume, g, 1.45);
        }
    });

    const makeCirclePts = (radius, segs, cw = false) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2 * (cw ? -1 : 1);
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return pts;
    };

    // 1. Horology Display Plinth, Corner Feet, Front Spec Plaque & Rear Plate
    const plinth = markNamedPart(makeMesh(
        'watch_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5 + 0.016 * S, 0);
    animGroup.add(plinth);

    const plinthTrim = makeMesh(
        'watch_plinth_trim_ring',
        makeRoundedBox(L.plinthW * 0.94, 0.020 * S, L.plinthD * 0.94, 0.018 * S, 2, 2.5),
        matMetal
    );
    plinthTrim.position.set(0, L.plinthH + 0.020 * S, 0);
    animGroup.add(plinthTrim);

    const footGeo = makeRoundedBox(0.095 * S, 0.028 * S, 0.095 * S, 0.010 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`watch_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.39), 0.014 * S, sz * (L.plinthD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
        'watch_plaque_bezel',
        makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueD, 0.010 * S, 2, 2.6),
        matMetal
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_watch_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#12151C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F6F2EA';
        ctx2d.font = 'bold 34px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AURELIA · CAL. 09', w * 0.5, h * 0.38, w - 56);
        ctx2d.fillStyle = lumeHex;
        ctx2d.font = '600 22px sans-serif';
        ctx2d.fillText('SAPPHIRE TOURBILLON', w * 0.5, h * 0.72, w - 64);
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: lumeHex, dayEmissiveIntensity: 0.20,
        nightEmissive: lumeHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('watch_plaque_face', plaqueHousing, matPlaque, [L.plaqueW * 0.84, L.plaqueH * 0.72], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearPlinthRecess = makeMesh(
        'watch_plinth_rear_bay',
        makeRecessedPanel(L.plinthW * 0.48, L.plinthH * 0.58, 0.032 * S, 0.018 * S, 0.014 * S, 0.005 * S),
        matMetal
    );
    rearPlinthRecess.rotation.y = Math.PI;
    rearPlinthRecess.position.set(0, L.plinthH * 0.5 + 0.016 * S, -L.plinthD * 0.5 + 0.006 * S);
    animGroup.add(rearPlinthRecess);

    // 2. Sculpted Pedestal Stem & Cradle
    const stemBaseY = L.plinthH + 0.026 * S;
    const stem = makeMesh('watch_stand_stem', makeRoundedBox(0.088 * S, L.stemH, 0.088 * S, 0.022 * S, 2, 2.5), matMetal);
    stem.position.set(0, stemBaseY + L.stemH * 0.5 - 0.008 * S, -0.04 * S);
    const stemCollarBot = makeMesh('watch_stand_collar_bot', makeRoundedBox(0.16 * S, 0.030 * S, 0.16 * S, 0.012 * S, 2, 2.5), matMetal);
    stemCollarBot.position.set(0, stemBaseY + 0.008 * S, -0.04 * S);
    const stemCollarTop = makeMesh('watch_stand_collar_top', makeRoundedBox(0.14 * S, 0.032 * S, 0.14 * S, 0.012 * S, 2, 2.5), matMetal);
    stemCollarTop.position.set(0, stemBaseY + L.stemH - 0.016 * S, -0.04 * S);
    const cradleBar = makeMesh('watch_stand_cradle', makeRoundedBox(L.cushionW * 0.72, 0.042 * S, 0.15 * S, 0.014 * S, 2, 2.5), matMetal);
    cradleBar.position.set(0, stemBaseY + L.stemH + 0.012 * S, -0.04 * S);
    animGroup.add(stem, stemCollarBot, stemCollarTop, cradleBar);

    // 3. Watch Display Assembly (authored upright for flush decal snapping, then tilted back 12 deg)
    const watchHolder = makeGroup('watch_display_assembly');
    watchHolder.position.set(0, L.watchCenterY, 0);
    animGroup.add(watchHolder);

    const cushionZ = -L.cushionD * 0.5 - L.caseD * 0.34;
    const cushion = markNamedPart(makeMesh(
        'watch_velvet_cushion',
        makeRoundedBox(L.cushionW, L.cushionH, L.cushionD, 0.068 * S, 3, 2.4),
        matCushion
    ));
    cushion.position.set(0, 0, cushionZ);
    watchHolder.add(cushion);

    // Sculpted Sapphire Glass Watch Case Ring & Precious Metal Bezels
    const caseRingGeo = makeBeveledExtrude(makeCirclePts(L.rCase, 32, false), L.caseD, 0.014 * S, {
        axis: 'z', bevelSegments: 2, smoothBevel: true, holes: [makeCirclePts(L.rDial * 0.96, 28, true)]
    });
    const caseRing = markNamedPart(makeMesh('watch_case_sapphire_body', caseRingGeo, matGlass, false));
    watchHolder.add(caseRing);

    const bezelFrontGeo = makeBeveledExtrude(makeCirclePts(L.rBezel, 32, false), 0.024 * S, 0.008 * S, {
        axis: 'z', bevelSegments: 2, smoothBevel: true, holes: [makeCirclePts(L.rDial * 0.98, 28, true)]
    });
    const bezelFront = markNamedPart(makeMesh('watch_bezel_front', bezelFrontGeo, matMetal));
    bezelFront.position.set(0, 0, L.caseD * 0.5 - 0.006 * S);
    const bezelBack = makeMesh('watch_bezel_back', bezelFrontGeo, matMetal);
    bezelBack.position.set(0, 0, -L.caseD * 0.5 + 0.006 * S);
    watchHolder.add(bezelFront, bezelBack);

    // Recessed Movement Mainplate & Crisp 512px Circular Horology Dial Decal
    const dialPlateD = 0.022 * S;
    const dialPlateGeo = makeBeveledExtrude(makeCirclePts(L.rDial * 1.01, 28, false), dialPlateD, 0.004 * S, {
        axis: 'z', bevelSegments: 1, smoothBevel: false
    });
    const dialPlate = markNamedPart(makeMesh('watch_dial_plate', dialPlateGeo, matDial));
    dialPlate.position.set(0, 0, 0.006 * S);
    watchHolder.add(dialPlate);

    const isDarkDial = colorway === 'champagne_obsidian';
    const matDialDecal = makeCanvasDecal('mat_watch_dial_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fillStyle = isDarkDial ? '#1B1F28' : '#F6F1E9';
        ctx2d.fill();
        ctx2d.lineWidth = 6;
        ctx2d.strokeStyle = pal.metal;
        ctx2d.stroke();

        // Outer minute track
        for (let i = 0; i < 60; i++) {
            const ang = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
            const isMajor = i % 5 === 0;
            const r0 = isMajor ? rad * 0.78 : rad * 0.87;
            const r1 = rad * 0.94;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx2d.strokeStyle = isMajor ? pal.metal : (isDarkDial ? '#7C8594' : '#8A8075');
            ctx2d.lineWidth = isMajor ? 8 : 3;
            ctx2d.stroke();
        }

        // Open-heart tourbillon aperture ring at 6 o'clock
        ctx2d.beginPath();
        ctx2d.arc(cx, cy + rad * 0.34, rad * 0.25, 0, Math.PI * 2);
        ctx2d.fillStyle = '#10131A';
        ctx2d.fill();
        ctx2d.lineWidth = 6;
        ctx2d.strokeStyle = pal.gear;
        ctx2d.stroke();

        // Brand signature at 12 o'clock
        ctx2d.fillStyle = isDarkDial ? '#F4EFE6' : '#25211D';
        ctx2d.font = 'bold 30px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AURELIA', cx, cy - rad * 0.42, rad * 0.95);
        ctx2d.fillStyle = lumeHex;
        ctx2d.font = '600 18px sans-serif';
        ctx2d.fillText('GENEVE', cx, cy - rad * 0.27, rad * 0.72);
    }, {
        width: 512, height: 512, clipCircle: true,
        dayEmissive: lumeHex, dayEmissiveIntensity: 0.14,
        nightEmissive: lumeHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('watch_dial_face', dialPlate, matDialDecal, [L.rDial * 1.76, L.rDial * 1.76], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: watchHolder
    });

    // 4 Luminous Cardinal Hour Indices (12, 3, 6, 9)
    const idxGeo = makeRoundedBox(0.014 * S, 0.036 * S, 0.010 * S, 0.003 * S, 1, 2.3);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const idx = makeMesh(`watch_lume_index_${i}`, idxGeo, matLume, false);
        idx.position.set(Math.sin(ang) * L.rDial * 0.76, Math.cos(ang) * L.rDial * 0.76, dialPlateD * 0.5 + 0.012 * S);
        idx.rotation.z = -ang;
        watchHolder.add(idx);
    }
    idxGeo.dispose();

    // Articulated Tourbillon Core Pivot (6 o'clock open heart)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', watchHolder, [0, -L.rDial * 0.34, dialPlateD * 0.5 + 0.016 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rTourb = L.rDial * 0.21;
    const tourbGear = makeMesh(
        'watch_tourbillon_gear',
        makeBeveledExtrude(makeCogPoints(12, rTourb, rTourb * 0.72, 0.45), 0.010 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }),
        matGear
    );
    const tourbBridge = makeMesh('watch_tourbillon_bridge', makeRoundedBox(rTourb * 1.65, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.3), matMetal);
    tourbBridge.position.set(0, 0, 0.008 * S);
    const tourbJewel = makeMesh('watch_tourbillon_jewel', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0))), matRuby, false);
    tourbJewel.position.set(0, 0, 0.016 * S);
    corePivot.add(tourbGear, tourbBridge, tourbJewel);

    // Articulated Orbiting Balance Ring Pivot
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', watchHolder, [0, 0, dialPlateD * 0.5 + 0.015 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 10, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const balRingGeo = makeBeveledExtrude(makeCirclePts(L.rDial * 0.62, 28, false), 0.007 * S, 0.002 * S, {
        axis: 'z', bevelSegments: 1, holes: [makeCirclePts(L.rDial * 0.56, 24, true)]
    });
    const balRing = makeMesh('watch_balance_ring', balRingGeo, matGear);
    const balSpoke1 = makeMesh('watch_balance_spoke_1', makeRoundedBox(L.rDial * 1.14, 0.009 * S, 0.007 * S, 0.002 * S, 1, 2.2), matGear);
    const balSpoke2 = makeMesh('watch_balance_spoke_2', makeRoundedBox(0.009 * S, L.rDial * 1.14, 0.007 * S, 0.002 * S, 1, 2.2), matGear);
    ringPivot.add(balRing, balSpoke1, balSpoke2);

    // Sculpted Dauphine Watch Hands (set to iconic 10:10 presentation pose)
    const handZ = dialPlateD * 0.5 + 0.027 * S;
    const hourHand = markNamedPart(makeMesh('watch_hand_hour', makeRoundedBox(0.019 * S, L.rDial * 0.48, 0.008 * S, 0.003 * S, 1, 2.3), matMetal));
    hourHand.position.set(-L.rDial * 0.16, L.rDial * 0.10, handZ);
    hourHand.rotation.z = 1.02;
    const minHand = markNamedPart(makeMesh('watch_hand_minute', makeRoundedBox(0.015 * S, L.rDial * 0.72, 0.008 * S, 0.003 * S, 1, 2.3), matMetal));
    minHand.position.set(L.rDial * 0.24, L.rDial * 0.14, handZ + 0.009 * S);
    minHand.rotation.z = -1.04;
    const secHand = makeMesh('watch_hand_second', makeRoundedBox(0.007 * S, L.rDial * 0.78, 0.006 * S, 0.002 * S, 1, 2.2), matLume, false);
    secHand.position.set(0, -L.rDial * 0.10, handZ + 0.017 * S);
    secHand.rotation.z = 0.26;
    const handCap = makeMesh('watch_hand_pinion_cap', new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.028 * S, 10), matMetal);
    handCap.rotation.x = Math.PI * 0.5;
    handCap.position.set(0, 0, handZ + 0.008 * S);
    watchHolder.add(hourHand, minHand, secHand, handCap);

    // Domed Front Sapphire Crystal & Exhibition Sapphire Caseback
    const domePts = [[0, 0], [L.rBezel * 0.96, 0]];
    for (let i = 1; i <= 7; i++) {
        const t = i / 7;
        const ang = t * Math.PI * 0.5;
        domePts.push([Math.cos(ang) * L.rBezel * 0.96, Math.sin(ang) * L.domeH]);
    }
    domePts.push([0, L.domeH]);
    const sapphireDome = markNamedPart(makeMesh('watch_sapphire_dome', makeLatheProfile(domePts, 28, null, 45), matGlass, false));
    sapphireDome.rotation.x = Math.PI * 0.5;
    sapphireDome.position.set(0, 0, L.caseD * 0.5 - 0.002 * S);
    watchHolder.add(sapphireDome);

    const casebackGlass = makeMesh('watch_caseback_glass', makeLatheProfile([[0, 0], [L.rDial * 0.96, 0], [L.rDial * 0.96, 0.014 * S], [0, 0.014 * S]], 24), matGlass, false);
    casebackGlass.rotation.x = -Math.PI * 0.5;
    casebackGlass.position.set(0, 0, -L.caseD * 0.5 + 0.008 * S);
    watchHolder.add(casebackGlass);

    // Exhibition Caseback Oscillating Rotor & Rear Bridge (Back 3/4 Polish)
    const rotorPts = [];
    for (let i = 0; i <= 12; i++) {
        const a = Math.PI + (i / 12) * Math.PI;
        rotorPts.push([Math.cos(a) * L.rDial * 0.82, Math.sin(a) * L.rDial * 0.82]);
    }
    for (let i = 12; i >= 0; i--) {
        const a = Math.PI + (i / 12) * Math.PI;
        rotorPts.push([Math.cos(a) * L.rDial * 0.42, Math.sin(a) * L.rDial * 0.42]);
    }
    const rearRotor = makeMesh('watch_exhibition_rotor', makeBeveledExtrude(rotorPts, 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }), matGear);
    rearRotor.position.set(0, 0, -L.caseD * 0.24);
    const rearBridge = makeMesh('watch_rear_bridge', makeRoundedBox(L.rDial * 1.24, 0.036 * S, 0.016 * S, 0.006 * S, 1, 2.3), matMetal);
    rearBridge.position.set(0, L.rDial * 0.22, -L.caseD * 0.20);
    watchHolder.add(rearRotor, rearBridge);

    // 4 Sculpted Lugs & 2 Spring Bars
    const lugGeo = makeRoundedBox(0.044 * S, 0.115 * S, 0.072 * S, 0.014 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const lug = makeMesh(`watch_lug_${sy > 0 ? 't' : 'b'}_${sx > 0 ? 'l' : 'r'}`, lugGeo, matMetal);
            lug.position.set(sx * L.lugHalfX, sy * (L.rCase * 0.96), -0.012 * S);
            lug.rotation.x = sy * 0.28;
            watchHolder.add(lug);
        }
    }
    lugGeo.dispose();

    const barGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, L.lugHalfX * 2.0, 8);
    barGeo.rotateZ(Math.PI * 0.5);
    for (const sy of [-1, 1]) {
        const bar = makeMesh(`watch_springbar_${sy > 0 ? 't' : 'b'}`, barGeo, matMetal);
        bar.position.set(0, sy * (L.rCase * 1.12), -0.028 * S);
        watchHolder.add(bar);
    }
    barGeo.dispose();

    // Knurled Winding Crown & Crown Guards (3 o'clock = +X)
    const crownStem = makeMesh('watch_crown_stem', new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.050 * S, 8), matMetal);
    crownStem.rotation.z = Math.PI * 0.5;
    crownStem.position.set(L.rCase + 0.012 * S, 0, 0);
    const crownHead = markNamedPart(makeMesh(
        'watch_crown_knurled',
        makeBeveledExtrude(makeCogPoints(14, 0.044 * S, 0.036 * S, 0.5), 0.036 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }),
        matMetal
    ));
    crownHead.position.set(L.rCase + 0.036 * S, 0, 0);
    const guardGeo = makeRoundedBox(0.042 * S, 0.024 * S, 0.048 * S, 0.007 * S, 1, 2.4);
    for (const sy of [-1, 1]) {
        const guard = makeMesh(`watch_crown_guard_${sy > 0 ? 't' : 'b'}`, guardGeo, matMetal);
        guard.position.set(L.rCase + 0.004 * S, sy * 0.052 * S, 0);
        watchHolder.add(guard);
    }
    guardGeo.dispose();
    watchHolder.add(crownStem, crownHead);

    // Optional Chronograph Pushers & Sub-dial Rings (structure knob)
    if (hasChronoPushers) {
        for (const sy of [-1, 1]) {
            const ang = sy * 0.56;
            const px = Math.cos(ang) * (L.rCase + 0.026 * S);
            const py = Math.sin(ang) * (L.rCase + 0.026 * S);
            const pusher = makeMesh(`watch_chrono_pusher_${sy > 0 ? 't' : 'b'}`, makeRoundedBox(0.054 * S, 0.028 * S, 0.030 * S, 0.008 * S, 2, 2.4), matMetal);
            pusher.position.set(px, py, 0);
            pusher.rotation.z = ang;
            watchHolder.add(pusher);
        }
        const subRingGeo = makeBeveledExtrude(makeCirclePts(L.rDial * 0.21, 20, false), 0.008 * S, 0.002 * S, {
            axis: 'z', bevelSegments: 1, holes: [makeCirclePts(L.rDial * 0.16, 16, true)]
        });
        for (const sx of [-1, 1]) {
            const sub = makeMesh(`watch_subdial_ring_${sx > 0 ? 'l' : 'r'}`, subRingGeo, matMetal);
            sub.position.set(sx * L.rDial * 0.42, 0.01 * S, dialPlateD * 0.5 + 0.012 * S);
            watchHolder.add(sub);
        }
        subRingGeo.dispose();
    }

    // Ergonomic Curved Leather Watch Strap wrapping around Velvet Cushion (widthHint: [1,0,0] keeps strap wide along X)
    const strapW = L.lugHalfX * 0.88;
    const strapBackZ = cushionZ - L.cushionD * 0.5 - 0.012 * S;
    const strapTopPts = [
        [0, L.rCase * 1.08, -0.025 * S],
        [0, L.cushionH * 0.52, cushionZ + L.cushionD * 0.34],
        [0, L.cushionH * 0.50, cushionZ - L.cushionD * 0.16],
        [0, L.cushionH * 0.36, strapBackZ],
        [0, 0.02 * S, strapBackZ]
    ];
    const strapBotPts = [
        [0, -L.rCase * 1.08, -0.025 * S],
        [0, -L.cushionH * 0.52, cushionZ + L.cushionD * 0.34],
        [0, -L.cushionH * 0.50, cushionZ - L.cushionD * 0.16],
        [0, -L.cushionH * 0.36, strapBackZ],
        [0, -0.02 * S, strapBackZ]
    ];
    const strapTop = markNamedPart(makeMesh('watch_strap_top', makeTaperedTube(strapTopPts, strapW, 18, 10, {
        profile: 'strap', aspect: 0.24, widthHint: [1, 0, 0]
    }), matStrap));
    const strapBot = markNamedPart(makeMesh('watch_strap_bot', makeTaperedTube(strapBotPts, strapW, 18, 10, {
        profile: 'strap', aspect: 0.24, widthHint: [1, 0, 0]
    }), matStrap));
    const claspBody = markNamedPart(makeMesh('watch_butterfly_clasp', makeRoundedBox(strapW * 2.18, 0.11 * S, 0.036 * S, 0.010 * S, 2, 2.5), matMetal));
    claspBody.position.set(0, 0, strapBackZ - 0.008 * S);
    const keeperGeo = makeRoundedBox(strapW * 2.15, 0.032 * S, 0.042 * S, 0.008 * S, 1, 2.4);
    for (const sy of [-1, 1]) {
        const keeper = makeMesh(`watch_strap_keeper_${sy > 0 ? 't' : 'b'}`, keeperGeo, matMetal);
        keeper.position.set(0, sy * 0.11 * S, strapBackZ - 0.004 * S);
        watchHolder.add(keeper);
    }
    keeperGeo.dispose();
    watchHolder.add(strapTop, strapBot, claspBody);

    // Apply iconic 12-degree showcase presentation tilt AFTER decal mounting
    watchHolder.rotation.x = -0.21;

    // 4. Optional Museum Blown-Glass Cloche Dome (structure knob)
    if (hasGlassCloche) {
        const seatRingGeo = makeBeveledExtrude(makeCirclePts(L.rCloche + 0.022 * S, 36, false), 0.024 * S, 0.006 * S, {
            axis: 'y', bevelSegments: 2, smoothBevel: true, holes: [makeCirclePts(L.rCloche - 0.014 * S, 32, true)]
        });
        const seatRing = makeMesh('watch_cloche_seat_ring', seatRingGeo, matMetal);
        seatRing.position.set(0, stemBaseY + 0.004 * S, -0.02 * S);

        const wallH = L.clocheH - L.rCloche * 0.85;
        const clochePts = [[0, 0], [L.rCloche, 0], [L.rCloche, wallH]];
        for (let i = 1; i <= 9; i++) {
            const ang = (i / 9) * Math.PI * 0.5;
            clochePts.push([Math.cos(ang) * L.rCloche, wallH + Math.sin(ang) * L.rCloche * 0.85]);
        }
        clochePts.push([0, L.clocheH]);
        const clocheDome = markNamedPart(makeMesh('watch_cloche_dome', makeLatheProfile(clochePts, 32, null, 50), matCloche, false));
        clocheDome.position.set(0, stemBaseY + 0.006 * S, -0.02 * S);

        const finialPts = [[0, 0], [0.022 * S, 0], [0.016 * S, 0.018 * S], [0.036 * S, 0.044 * S], [0.028 * S, 0.068 * S], [0, 0.078 * S]];
        const clocheFinial = makeMesh('watch_cloche_finial', makeLatheProfile(finialPts, 16), matGlass, false);
        clocheFinial.position.set(0, stemBaseY + L.clocheH + 0.002 * S, -0.02 * S);

        animGroup.add(seatRing, clocheDome, clocheFinial);
    }

    const labelY = hasGlassCloche ? stemBaseY + L.clocheH + 0.16 * S : L.watchCenterY + L.cushionH * 0.5 + 0.16 * S;
    addSocket('label_anchor', animGroup, [0, labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_watch_showcase', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}