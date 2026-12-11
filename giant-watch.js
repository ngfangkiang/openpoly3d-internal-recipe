// Asset: giant_watch | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Monumental standing wristwatch showcase with articulated hands, spinning balance wheel, exhibition caseback, and modular display plinth.

export const meta = {
    id: 'giant_watch',
    name: 'Giant Chronometer Watch',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'timepiece', 'horology_display'],
    sceneTags: ['watch', 'timepiece', 'chronograph', 'giant', 'ecommerce', 'product', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_brass', options: ['heritage_brass', 'deep_diver', 'obsidian_chrono'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        caseThickness: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.30, step: 0.02 },
        hasChronoPushers: { type: 'boolean', group: 'structure', default: true },
        hasDisplayPlinth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Heritage Brass Hero', values: { colorway: 'heritage_brass', accentColor: '', caseThickness: 0.22, hasChronoPushers: true, hasDisplayPlinth: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Freestanding Diver', values: { colorway: 'deep_diver', accentColor: '', caseThickness: 0.16, hasChronoPushers: false, hasDisplayPlinth: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Monumental Chrono', values: { colorway: 'heritage_brass', accentColor: '#FF9E2C', caseThickness: 0.30, hasChronoPushers: true, hasDisplayPlinth: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Night Lume Obsidian', values: { colorway: 'obsidian_chrono', accentColor: '#00E5FF', caseThickness: 0.24, hasChronoPushers: true, hasDisplayPlinth: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Minimal Dress Diver', values: { colorway: 'deep_diver', accentColor: '#3FB950', caseThickness: 0.20, hasChronoPushers: false, hasDisplayPlinth: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['giant_pocket_compass', 'giant_mechanical_metronome', 'giant_luxury_headphones', 'giant_tabletop_hourglass'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeCogPoints, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_brass', 'deep_diver', 'obsidian_chrono'], 'heritage_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const caseThickness = clamp(options.caseThickness, 0.16, 0.30, 0.22);
    const hasChronoPushers = options.hasChronoPushers !== undefined ? Boolean(options.hasChronoPushers) : true;
    const hasDisplayPlinth = options.hasDisplayPlinth !== undefined ? Boolean(options.hasDisplayPlinth) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, caseThickness, hasChronoPushers, hasDisplayPlinth, nightMode, scale: S });

    const PALETTES = {
        heritage_brass: {
            caseMetal: '#D4A24C', bezelMetal: '#B8C4D0', strap: '#6E4726', strapAccent: '#5A3A22',
            plinth: '#3A2A20', cushion: '#252A34', dialBg: '#162338', lume: '#FF9E2C', handMetal: '#F4DFB0'
        },
        deep_diver: {
            caseMetal: '#B8C4D0', bezelMetal: '#2F6FD6', strap: '#2E333B', strapAccent: '#3A414A',
            plinth: '#263038', cushion: '#1E252D', dialBg: '#0E243C', lume: '#3FB950', handMetal: '#EEF5FB'
        },
        obsidian_chrono: {
            caseMetal: '#3A414A', bezelMetal: '#525964', strap: '#252A34', strapAccent: '#1B1F27',
            plinth: '#22262E', cushion: '#171B22', dialBg: '#11161F', lume: '#00E5FF', handMetal: '#DCE4EC'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_brass;
    const lumeHex = resolveHex(accentColor, pal.lume);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const plinthH = hasDisplayPlinth ? 0.14 * S : 0;
    const cushionH = hasDisplayPlinth ? 0.045 * S : 0;
    const rLoopY = 0.54 * S;
    const rLoopZ = 0.30 * S;
    const loopCenterY = hasDisplayPlinth ? (plinthH + cushionH + rLoopY - 0.012 * S) : (rLoopY + 0.02 * S);
    const caseD = caseThickness * S;
    const rCase = 0.36 * S;
    const rDial = rCase * 0.76;

    const L = strictLayout({
        S,
        plinthW: 0.88 * S,
        plinthH,
        plinthD: 0.78 * S,
        cushionW: 0.74 * S,
        cushionH,
        cushionD: 0.64 * S,
        rLoopY,
        rLoopZ,
        loopCenterY,
        loopCenterZ: -rLoopZ,
        strapW: 0.36 * S,
        strapThick: 0.046 * S,
        caseD,
        rCase,
        rDial,
        rBezelOuter: rCase * 0.99,
        rBezelInner: rDial * 1.02,
        dialZ: caseD * 0.34,
        bezelFrontZ: caseD * 0.52,
        caseBackZ: -caseD * 0.50,
        hasChronoPushers,
        hasDisplayPlinth
    });

    const matCase = makeMat('mat_watch_case', 'primary_surface', {
        color: pal.caseMetal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        hdrClearcoat: 0.35, microKind: 'metal', weathering: 'subtle'
    });
    const matBezel = makeMat('mat_watch_bezel', 'metal_hardware', {
        color: pal.bezelMetal, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matHands = makeMat('mat_watch_hands', 'metal_hardware', {
        color: pal.handMetal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matStrap = makeMat('mat_watch_strap', 'secondary_trim', {
        color: pal.strap, roughness: 0.78, metalness: 0.04,
        microKind: colorway === 'heritage_brass' ? 'leather' : 'rubber'
    });
    const matStrapAccent = makeMat('mat_watch_strap_accent', 'cloth_accent', {
        color: pal.strapAccent, roughness: 0.82, metalness: 0.03,
        microKind: colorway === 'heritage_brass' ? 'leather' : 'rubber'
    });
    const matPlinth = makeMat('mat_watch_plinth', 'wood_natural', {
        color: pal.plinth, roughness: 0.86, metalness: 0.02, microKind: 'wood'
    });
    const matCushion = makeMat('mat_watch_cushion', 'secondary_trim', {
        color: pal.cushion, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matDialPlate = makeMat('mat_watch_dial_plate', 'secondary_trim', {
        color: pal.dialBg, roughness: 0.44, metalness: 0.22
    });
    const matBrassGear = makeMat('mat_watch_gear_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_watch_crystal', 'glass_clear', {
        color: '#CFEAF7', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide, renderOrder: 10
    });
    const matLume = makeMat('mat_watch_lume', 'emissive_core', {
        color: lumeHex, roughness: 0.14, metalness: 0.08,
        emissive: lumeHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lumeHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lumeHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_brass;
        const g = rHex(applied.accentColor, p.lume);
        if (matByName.mat_watch_case) matByName.mat_watch_case.color.set(p.caseMetal);
        if (matByName.mat_watch_bezel) matByName.mat_watch_bezel.color.set(p.bezelMetal);
        if (matByName.mat_watch_hands) matByName.mat_watch_hands.color.set(p.handMetal);
        if (matByName.mat_watch_strap) matByName.mat_watch_strap.color.set(p.strap);
        if (matByName.mat_watch_strap_accent) matByName.mat_watch_strap_accent.color.set(p.strapAccent);
        if (matByName.mat_watch_plinth) matByName.mat_watch_plinth.color.set(p.plinth);
        if (matByName.mat_watch_cushion) matByName.mat_watch_cushion.color.set(p.cushion);
        if (matByName.mat_watch_dial_plate) matByName.mat_watch_dial_plate.color.set(p.dialBg);
        if (matByName.mat_watch_lume) {
            matByName.mat_watch_lume.color.set(g);
            setDayEmissive(matByName.mat_watch_lume, g, 0.28);
            setNightEmissive(matByName.mat_watch_lume, g, 1.55);
        }
    });

    const smooth = roleProfile.smoothness || 2.5;
    const radSeg = lodSeg(32, 18);

    // 1. Optional Luxury Display Plinth + Front Spec Plaque + Rear Support Cradle
    if (L.hasDisplayPlinth) {
        const plinth = markNamedPart(makeMesh(
            'watch_display_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, smooth),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, L.loopCenterZ);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.008 * S, 2, smooth);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`watch_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBezel);
                foot.position.set(sx * (L.plinthW * 0.41), 0.013 * S, L.loopCenterZ + sz * (L.plinthD * 0.39));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const cushion = markNamedPart(makeMesh(
            'watch_plinth_cushion',
            makeRoundedBox(L.cushionW, L.cushionH, L.cushionD, 0.018 * S, 2, smooth),
            matCushion
        ));
        cushion.position.set(0, L.plinthH + L.cushionH * 0.5 - 0.006 * S, L.loopCenterZ);
        animGroup.add(cushion);

        const plaqueBezel = markNamedPart(makeMesh(
            'watch_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.095 * S, 0.038 * S, 0.010 * S, 2, smooth),
            matBezel
        ));
        mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaqueDecal = makeCanvasDecal('mat_watch_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141922';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = lumeHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F2E8DC';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('CHRONOGRAPH NO.01', w * 0.5, h * 0.40, w - 64);
            ctx2d.fillStyle = lumeHex;
            ctx2d.font = 'bold 24px sans-serif';
            ctx2d.fillText('AUTOMATIC · 300M · SWISS CAL.', w * 0.5, h * 0.72, w - 72);
        }, {
            width: 512, height: 144, transparent: false,
            dayEmissive: lumeHex, dayEmissiveIntensity: 0.16,
            nightEmissive: lumeHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
        });
        mountSurfaceDecal('watch_plaque_face', plaqueBezel, matPlaqueDecal, [0.31 * S, 0.070 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        for (const sx of [-1, 1]) {
            const pBase = [sx * 0.13 * S, L.plinthH + L.cushionH - 0.008 * S, L.loopCenterZ - 0.18 * S];
            const pStrap = [sx * 0.13 * S, L.loopCenterY - L.rLoopY * 0.42, L.loopCenterZ - L.rLoopZ * 0.90];
            makeStrutBetween(`watch_cradle_strut_${sx > 0 ? 'l' : 'r'}`, pBase, pStrap, [0.022 * S, 0.018 * S], matBezel, {
                embed: 0.018 * S, radialSeg: 10, parent: animGroup
            });
        }
    }

    // 2. Curved Watch Strap Loop + Articulated Outer Links + Rear Deployment Clasp
    const thetaStart = Math.asin(clamp((L.rCase * 0.84) / L.rLoopY, 0.35, 0.82, 0.58));
    const thetaEnd = Math.PI * 2 - thetaStart;
    const strapPts = [];
    const strapSamples = 28;
    for (let i = 0; i <= strapSamples; i++) {
        const t = i / strapSamples;
        const th = thetaStart + t * (thetaEnd - thetaStart);
        strapPts.push([0, L.loopCenterY + L.rLoopY * Math.sin(th), L.loopCenterZ + L.rLoopZ * Math.cos(th)]);
    }
    const strapGeo = makeTaperedTube(strapPts, L.strapW * 0.5, {
        tubularSeg: lodSeg(30, 18), radialSeg: 10, profile: 'strap',
        aspect: (L.strapThick / L.strapW), widthHint: [1, 0, 0], capEnds: true
    });
    const strapBand = markNamedPart(makeMesh('watch_strap_band', strapGeo, matStrap));
    animGroup.add(strapBand);

    const linkCount = 15;
    const linkGeo = makeRoundedBox(L.strapW * 0.86, 0.095 * S, L.strapThick * 0.72, 0.012 * S, 2, smooth);
    const sideStitchGeo = makeRoundedBox(0.036 * S, 0.075 * S, L.strapThick * 0.80, 0.008 * S, 2, smooth);
    for (let i = 0; i < linkCount; i++) {
        const u = (i + 0.5) / linkCount;
        const th = thetaStart + u * (thetaEnd - thetaStart);
        const py = L.loopCenterY + L.rLoopY * Math.sin(th);
        const pz = L.loopCenterZ + L.rLoopZ * Math.cos(th);
        const dy = L.rLoopY * Math.cos(th);
        const dz = -L.rLoopZ * Math.sin(th);
        const ny = -dz;
        const nz = dy;
        const nLen = Math.hypot(ny, nz) || 1;
        const outY = (ny / nLen) * (L.strapThick * 0.36);
        const outZ = (nz / nLen) * (L.strapThick * 0.36);
        const pitchX = Math.atan2(dz, dy);

        const isClaspZone = Math.abs(th - Math.PI) < 0.24;
        if (!isClaspZone) {
            const linkMesh = makeMesh(`watch_strap_link_${i + 1}`, linkGeo, i % 2 === 0 ? matStrapAccent : matStrap);
            linkMesh.position.set(0, py + outY, pz + outZ);
            linkMesh.rotation.set(pitchX, 0, 0);
            animGroup.add(linkMesh);

            for (const sx of [-1, 1]) {
                const bolster = makeMesh(`watch_strap_bolster_${i + 1}_${sx > 0 ? 'l' : 'r'}`, sideStitchGeo, matBezel);
                bolster.position.set(sx * (L.strapW * 0.44), py + outY * 0.65, pz + outZ * 0.65);
                bolster.rotation.set(pitchX, 0, 0);
                animGroup.add(bolster);
            }
        }
    }
    linkGeo.dispose();
    sideStitchGeo.dispose();

    // Rear Deployment Buckle Clasp at theta = Math.PI (-Z back apex)
    const claspZ = L.loopCenterZ - L.rLoopZ - L.strapThick * 0.46;
    const claspBody = markNamedPart(makeMesh(
        'watch_rear_clasp',
        makeRoundedBox(L.strapW * 1.08, 0.22 * S, 0.052 * S, 0.014 * S, 2, smooth),
        matCase
    ));
    claspBody.position.set(0, L.loopCenterY, claspZ);
    animGroup.add(claspBody);

    const keeperGeo = makeRoundedBox(L.strapW * 1.12, 0.044 * S, L.strapThick * 1.48, 0.010 * S, 2, smooth);
    for (const sy of [-1, 1]) {
        const keeper = makeMesh(`watch_strap_keeper_${sy > 0 ? 'top' : 'bot'}`, keeperGeo, matBezel);
        keeper.position.set(0, L.loopCenterY + sy * 0.14 * S, L.loopCenterZ - L.rLoopZ + 0.008 * S);
        animGroup.add(keeper);
    }
    keeperGeo.dispose();

    // 3. Sculpted Watch Case + 4 Lugs + Spring Bars
    const lugZ = L.loopCenterZ + L.rLoopZ * Math.cos(thetaStart);
    const lugYOff = L.rLoopY * Math.sin(thetaStart);
    const lugGeo = makeRoundedBox(0.085 * S, 0.19 * S, L.caseD * 0.72, 0.020 * S, 2, smooth);
    const pinGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, L.strapW * 1.24, 10);
    pinGeo.rotateZ(Math.PI * 0.5);

    for (const sy of [-1, 1]) {
        const springBar = makeMesh(`watch_spring_bar_${sy > 0 ? 'top' : 'bot'}`, pinGeo, matBezel);
        springBar.position.set(0, L.loopCenterY + sy * lugYOff, lugZ);
        animGroup.add(springBar);

        for (const sx of [-1, 1]) {
            const lug = makeMesh(`watch_lug_${sy > 0 ? 't' : 'b'}_${sx > 0 ? 'l' : 'r'}`, lugGeo, matCase);
            lug.position.set(sx * (L.strapW * 0.56), L.loopCenterY + sy * (L.rCase * 0.84), lugZ * 0.45);
            lug.rotation.set(sy * 0.24, 0, -sx * sy * 0.16);
            animGroup.add(lug);
        }
    }
    lugGeo.dispose();
    pinGeo.dispose();

    const halfD = L.caseD * 0.5;
    const caseProfile = [
        [0, -halfD],
        [L.rCase * 0.84, -halfD],
        [L.rCase * 0.94, -halfD * 0.78],
        [L.rCase * 1.00, -halfD * 0.35],
        [L.rCase * 1.02, 0],
        [L.rCase * 1.00, halfD * 0.42],
        [L.rCase * 0.94, halfD * 0.82],
        [L.rBezelInner, halfD * 0.96],
        [L.rBezelInner, L.dialZ - 0.008 * S],
        [0, L.dialZ - 0.008 * S]
    ];
    const caseGeo = makeLatheProfile(caseProfile, radSeg, null, 38);
    caseGeo.rotateX(Math.PI * 0.5);
    const watchCase = markNamedPart(makeMesh('watch_case_body', caseGeo, matCase));
    watchCase.position.set(0, L.loopCenterY, 0);
    animGroup.add(watchCase);

    // 4. Fluted Coin-Edge Bezel + 12 Bezel Pips
    const cogPts = makeCogPoints(36, L.rBezelOuter, L.rBezelOuter * 0.965, 0.52);
    const holePts = [];
    const holeSegs = 28;
    for (let i = 0; i < holeSegs; i++) {
        const a = (i / holeSegs) * Math.PI * 2;
        holePts.push([Math.cos(a) * L.rBezelInner, Math.sin(a) * L.rBezelInner]);
    }
    const bezelGeo = makeBeveledExtrude(cogPts, 0.042 * S, 0.008 * S, {
        axis: 'z', bevelSegments: 2, holes: [holePts], creaseDeg: 42
    });
    const watchBezel = markNamedPart(makeMesh('watch_bezel_ring', bezelGeo, matBezel));
    watchBezel.position.set(0, L.loopCenterY, L.bezelFrontZ - 0.022 * S);
    animGroup.add(watchBezel);

    const pipGeo = new THREE.CylinderGeometry(0.012 * S, 0.014 * S, 0.012 * S, 8);
    pipGeo.rotateX(Math.PI * 0.5);
    const rPipTrack = (L.rBezelInner + L.rBezelOuter) * 0.5;
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const px = Math.sin(ang) * rPipTrack;
        const py = L.loopCenterY + Math.cos(ang) * rPipTrack;
        if (i === 0) {
            const triPts = [[0, -0.026 * S], [0.024 * S, 0.018 * S], [-0.024 * S, 0.018 * S]];
            const triGeo = makeBeveledExtrude(triPts, 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 });
            const pip12 = makeMesh('watch_bezel_pip_12', triGeo, matLume, false);
            pip12.position.set(px, py, L.bezelFrontZ + 0.004 * S);
            animGroup.add(pip12);
        } else {
            const pip = makeMesh(`watch_bezel_pip_${i}`, pipGeo, i % 3 === 0 ? matLume : matHands, false);
            pip.position.set(px, py, L.bezelFrontZ + 0.004 * S);
            animGroup.add(pip);
        }
    }
    pipGeo.dispose();

    // 5. Recessed Sunburst Dial + 512px Circular Canvas Decal + 3D Applied Hour Indices
    const dialPlateGeo = new THREE.CylinderGeometry(L.rDial, L.rDial, 0.016 * S, radSeg);
    dialPlateGeo.rotateX(Math.PI * 0.5);
    const dialPlate = markNamedPart(makeMesh('watch_dial_plate', dialPlateGeo, matDialPlate));
    dialPlate.position.set(0, L.loopCenterY, L.dialZ);
    animGroup.add(dialPlate);

    const matDialDecal = makeCanvasDecal('mat_watch_dial_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.48;
        const grad = ctx2d.createRadialGradient(cx, cy - r * 0.15, r * 0.08, cx, cy, r);
        grad.addColorStop(0, '#263D5E');
        grad.addColorStop(0.65, pal.dialBg);
        grad.addColorStop(1, '#090D14');
        ctx2d.fillStyle = grad;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = 'rgba(255,255,255,0.28)';
        ctx2d.lineWidth = 3;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
        ctx2d.stroke();

        for (let m = 0; m < 60; m++) {
            const a = (m / 60) * Math.PI * 2 - Math.PI * 0.5;
            const isMajor = m % 5 === 0;
            const rIn = r * (isMajor ? 0.80 : 0.86);
            const rOut = r * 0.92;
            ctx2d.strokeStyle = isMajor ? lumeHex : 'rgba(235,242,250,0.65)';
            ctx2d.lineWidth = isMajor ? 5 : 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * rIn, cy + Math.sin(a) * rIn);
            ctx2d.lineTo(cx + Math.cos(a) * rOut, cy + Math.sin(a) * rOut);
            ctx2d.stroke();
        }

        ctx2d.fillStyle = '#F5EFE4';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OPENPOLY', cx, cy - r * 0.40, r * 0.90);
        ctx2d.fillStyle = lumeHex;
        ctx2d.font = 'bold 16px sans-serif';
        ctx2d.fillText('CHRONOMETER', cx, cy - r * 0.27, r * 0.85);

        if (hasChronoPushers) {
            const subPos = [[cx - r * 0.42, cy], [cx + r * 0.42, cy], [cx, cy + r * 0.42]];
            for (const [sx, sy] of subPos) {
                ctx2d.fillStyle = 'rgba(8,12,20,0.65)';
                ctx2d.beginPath();
                ctx2d.arc(sx, sy, r * 0.19, 0, Math.PI * 2);
                ctx2d.fill();
                ctx2d.strokeStyle = lumeHex;
                ctx2d.lineWidth = 3;
                ctx2d.stroke();
                ctx2d.strokeStyle = '#FFFFFF';
                ctx2d.lineWidth = 3;
                ctx2d.beginPath();
                ctx2d.moveTo(sx, sy);
                ctx2d.lineTo(sx + r * 0.08, sy - r * 0.11);
                ctx2d.stroke();
            }
        } else {
            ctx2d.fillStyle = '#E8EEF5';
            ctx2d.font = 'bold 18px sans-serif';
            ctx2d.fillText('AUTOMATIC · 28,800 VPH', cx, cy + r * 0.42, r * 1.1);
        }
    }, {
        size: 512, clipCircle: true,
        dayEmissive: lumeHex, dayEmissiveIntensity: 0.12,
        nightEmissive: lumeHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    mountSurfaceDecal('watch_dial_face', dialPlate, matDialDecal, [L.rDial * 1.82, L.rDial * 1.82], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const batonGeo = makeRoundedBox(0.020 * S, 0.056 * S, 0.012 * S, 0.004 * S, 1, smooth);
    const batonMajorGeo = makeRoundedBox(0.028 * S, 0.068 * S, 0.014 * S, 0.005 * S, 1, smooth);
    for (let h = 0; h < 12; h++) {
        const ang = (h / 12) * Math.PI * 2;
        const isMajor = h % 3 === 0;
        const rMark = L.rDial * 0.78;
        const mark = makeMesh(`watch_hour_index_${h === 0 ? 12 : h}`, isMajor ? batonMajorGeo : batonGeo, isMajor ? matLume : matHands, false);
        mark.position.set(Math.sin(ang) * rMark, L.loopCenterY + Math.cos(ang) * rMark, L.dialZ + 0.013 * S);
        mark.rotation.set(0, 0, -ang);
        animGroup.add(mark);
    }
    batonGeo.dispose();
    batonMajorGeo.dispose();

    // 6. Articulated Watch Hands (10:10:35 Pose via Offset Groups) + Spinning Balance Core (`core_pivot`)
    const handBaseZ = L.dialZ + 0.028 * S;

    const hourPivot = markNamedPart(mountPivotAtLocal('hour_hand_pivot', animGroup, [0, L.loopCenterY, handBaseZ], {
        role: 'dial_hand_hour', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -0.05, spinAxis: 'z' }
    }));
    const hourOffset = makeOffsetGroup(hourPivot, 'hour_hand_offset', { rot: [0, 0, Math.PI / 3] });
    const hourPts = [[-0.022 * S, -0.045 * S], [0.022 * S, -0.045 * S], [0.016 * S, L.rDial * 0.46], [0, L.rDial * 0.56], [-0.016 * S, L.rDial * 0.46]];
    hourOffset.add(makeMesh('watch_hour_hand', bakeConvexEdgeHighlight(makeBeveledExtrude(hourPts, 0.010 * S, 0.002 * S, { axis: 'z' })), matHands));
    const hourLume = makeMesh('watch_hour_lume', makeRoundedBox(0.012 * S, L.rDial * 0.34, 0.006 * S, 0.002 * S, 1, 2.2), matLume, false);
    hourLume.position.set(0, L.rDial * 0.25, 0.006 * S);
    hourOffset.add(hourLume);

    const minutePivot = markNamedPart(mountPivotAtLocal('minute_hand_pivot', animGroup, [0, L.loopCenterY, handBaseZ + 0.016 * S], {
        role: 'dial_hand_minute', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -0.6, spinAxis: 'z' }
    }));
    const minuteOffset = makeOffsetGroup(minutePivot, 'minute_hand_offset', { rot: [0, 0, -Math.PI / 3] });
    const minPts = [[-0.018 * S, -0.055 * S], [0.018 * S, -0.055 * S], [0.012 * S, L.rDial * 0.68], [0, L.rDial * 0.80], [-0.012 * S, L.rDial * 0.68]];
    minuteOffset.add(makeMesh('watch_minute_hand', bakeConvexEdgeHighlight(makeBeveledExtrude(minPts, 0.009 * S, 0.002 * S, { axis: 'z' })), matHands));
    const minLume = makeMesh('watch_minute_lume', makeRoundedBox(0.009 * S, L.rDial * 0.50, 0.005 * S, 0.002 * S, 1, 2.2), matLume, false);
    minLume.position.set(0, L.rDial * 0.36, 0.005 * S);
    minuteOffset.add(minLume);

    const secondPivot = markNamedPart(mountPivotAtLocal('second_hand_pivot', animGroup, [0, L.loopCenterY, handBaseZ + 0.030 * S], {
        role: 'dial_hand_second', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -1.0, spinAxis: 'z' }
    }));
    const secondOffset = makeOffsetGroup(secondPivot, 'second_hand_offset', { rot: [0, 0, (5 * Math.PI) / 6] });
    const secPts = [[-0.009 * S, -0.075 * S], [0.009 * S, -0.075 * S], [0.005 * S, L.rDial * 0.78], [0, L.rDial * 0.86], [-0.005 * S, L.rDial * 0.78]];
    secondOffset.add(makeMesh('watch_second_hand', makeBeveledExtrude(secPts, 0.006 * S, 0.0015 * S, { axis: 'z' }), matLume, false));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.loopCenterY, handBaseZ + 0.036 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const capGeo = new THREE.CylinderGeometry(0.024 * S, 0.028 * S, 0.014 * S, 14);
    capGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('watch_center_pinion', capGeo, matBrassGear));
    const coreGem = makeMesh('watch_center_jewel', new THREE.OctahedronGeometry(0.015 * S, 0), matLume, false);
    coreGem.position.set(0, 0, 0.009 * S);
    corePivot.add(coreGem);

    // 7. Domed Sapphire Crystal
    const crystalProfile = [
        [L.rBezelInner * 0.99, 0],
        [L.rBezelInner * 0.99, 0.014 * S],
        [L.rBezelInner * 0.78, 0.044 * S],
        [L.rBezelInner * 0.42, 0.064 * S],
        [0, 0.070 * S]
    ];
    const crystalGeo = makeLatheProfile(crystalProfile, radSeg, null, 55);
    crystalGeo.rotateX(Math.PI * 0.5);
    const crystalMesh = markNamedPart(makeMesh('watch_sapphire_crystal', crystalGeo, matGlass, false));
    crystalMesh.position.set(0, L.loopCenterY, L.bezelFrontZ - 0.004 * S);
    animGroup.add(crystalMesh);

    // 8. Winding Crown (`crown_pivot` at 3 o'clock = +X) + Optional Chronograph Pushers & Guards
    const crownPivot = markNamedPart(mountPivotAtLocal('crown_pivot', animGroup, [L.rCase + 0.042 * S, L.loopCenterY, 0], {
        role: 'winding_crown', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'x' }
    }));
    const stemGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.065 * S, 12);
    stemGeo.rotateZ(-Math.PI * 0.5);
    const crownStem = makeMesh('watch_crown_stem', stemGeo, matBezel);
    crownStem.position.set(-0.028 * S, 0, 0);
    crownPivot.add(crownStem);

    const crownGearGeo = makeBeveledExtrude(makeCogPoints(18, 0.056 * S, 0.048 * S, 0.52), 0.052 * S, 0.006 * S, {
        axis: 'x', bevelSegments: 2
    });
    const crownKnob = makeMesh('watch_crown_knob', crownGearGeo, matCase);
    crownKnob.position.set(0.026 * S, 0, 0);
    crownPivot.add(crownKnob);

    if (L.hasChronoPushers) {
        const guardGeo = makeRoundedBox(0.052 * S, 0.058 * S, L.caseD * 0.46, 0.014 * S, 2, smooth);
        const pusherStemGeo = new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.075 * S, 10);
        const pusherCapGeo = new THREE.CylinderGeometry(0.036 * S, 0.032 * S, 0.026 * S, 14);
        for (const sy of [-1, 1]) {
            const guard = makeMesh(`watch_crown_guard_${sy > 0 ? 'top' : 'bot'}`, guardGeo, matCase);
            guard.position.set(L.rCase + 0.008 * S, L.loopCenterY + sy * 0.068 * S, 0);
            guard.rotation.set(0, 0, -sy * 0.22);
            animGroup.add(guard);

            const ang = sy * (Math.PI / 6);
            const rPusher = L.rCase + 0.026 * S;
            const pusherGroup = new THREE.Group();
            pusherGroup.position.set(Math.cos(ang) * rPusher, L.loopCenterY + Math.sin(ang) * rPusher, 0);
            pusherGroup.rotation.set(0, 0, ang - Math.PI * 0.5);
            const pStem = makeMesh(`watch_chrono_stem_${sy > 0 ? 'top' : 'bot'}`, pusherStemGeo, matBezel);
            const pCap = makeMesh(`watch_chrono_pusher_${sy > 0 ? 'top' : 'bot'}`, pusherCapGeo, matCase);
            pCap.position.set(0, 0.042 * S, 0);
            pusherGroup.add(pStem, pCap);
            animGroup.add(pusherGroup);
        }
        guardGeo.dispose();
        pusherStemGeo.dispose();
        pusherCapGeo.dispose();
    }

    // 9. Exhibition Caseback (`-Z` side — Rear 3/4 Mechanical Detail)
    const backRingGeo = new THREE.TorusGeometry(L.rCase * 0.72, 0.036 * S, 10, radSeg);
    const backRing = markNamedPart(makeMesh('watch_caseback_ring', backRingGeo, matBezel));
    backRing.position.set(0, L.loopCenterY, L.caseBackZ + 0.008 * S);
    animGroup.add(backRing);

    const screwGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.016 * S, 6);
    screwGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const screw = makeMesh(`watch_caseback_screw_${i + 1}`, screwGeo, matHands);
        screw.position.set(Math.cos(a) * L.rCase * 0.78, L.loopCenterY + Math.sin(a) * L.rCase * 0.78, L.caseBackZ - 0.006 * S);
        animGroup.add(screw);
    }
    screwGeo.dispose();

    const gearBigGeo = makeBeveledExtrude(makeCogPoints(14, 0.11 * S, 0.088 * S, 0.48), 0.016 * S, 0.003 * S, { axis: 'z' });
    const gearBig = makeMesh('watch_movement_gear_main', gearBigGeo, matBrassGear);
    gearBig.position.set(-0.06 * S, L.loopCenterY + 0.04 * S, L.caseBackZ + 0.006 * S);
    const gearSmallGeo = makeBeveledExtrude(makeCogPoints(10, 0.072 * S, 0.056 * S, 0.50), 0.016 * S, 0.003 * S, { axis: 'z' });
    const gearSmall = makeMesh('watch_movement_gear_esc', gearSmallGeo, matHands);
    gearSmall.position.set(0.085 * S, L.loopCenterY - 0.05 * S, L.caseBackZ + 0.008 * S);
    const rotorBridge = makeMesh('watch_movement_rotor', makeRoundedBox(0.32 * S, 0.048 * S, 0.018 * S, 0.008 * S, 2, smooth), matCase);
    rotorBridge.position.set(0, L.loopCenterY, L.caseBackZ - 0.004 * S);
    rotorBridge.rotation.set(0, 0, -0.45);
    animGroup.add(gearBig, gearSmall, rotorBridge);

    const rearGlassGeo = new THREE.CylinderGeometry(L.rCase * 0.66, L.rCase * 0.66, 0.010 * S, radSeg);
    rearGlassGeo.rotateX(Math.PI * 0.5);
    const rearGlass = makeMesh('watch_caseback_crystal', rearGlassGeo, matGlass, false);
    rearGlass.position.set(0, L.loopCenterY, L.caseBackZ - 0.016 * S);
    animGroup.add(rearGlass);

    // 10. Sockets & Analytical Colliders
    addSocket('label_anchor', animGroup, [0, L.loopCenterY + L.rLoopY + 0.14 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(animGroup, { name: 'col_giant_watch_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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