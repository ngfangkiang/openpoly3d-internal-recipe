// Asset: coaster_track_rail | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: road_track_bridge (8m locked modular coaster track span) | Rig: static_diorama
// Sculpted box-spine girder, twin tubular rails, U-cradle ties, A-frame bents, LSM boost pad & catwalk.

export const meta = {
    id: 'coaster_track_rail',
    name: 'Coaster Track Rail',
    pack: 'casual_minigame_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'tiling_surface', 'coaster_rail'],
    sceneTags: ['coaster', 'track', 'rail', 'amusement', 'minigame', 'modular', 'boost'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'candy_neon', options: ['candy_neon', 'steel_thrill', 'wooden_classic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        supportHeight: { type: 'number', group: 'proportion', default: 1.2, min: 0.6, max: 2.0, step: 0.2 },
        tieCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 12, step: 2 },
        hasBoostPad: { type: 'boolean', group: 'structure', default: true },
        hasCatwalk: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Arcade Neon Coaster', values: { colorway: 'candy_neon', accentColor: '', supportHeight: 1.2, tieCount: 8, hasBoostPad: true, hasCatwalk: true, nightMode: false } },
        compact_min: { label: 'Low Bare Steel Track', values: { colorway: 'steel_thrill', accentColor: '', supportHeight: 0.6, tieCount: 6, hasBoostPad: false, hasCatwalk: false, nightMode: false } },
        grand_max: { label: 'High Launch Section', values: { colorway: 'candy_neon', accentColor: '', supportHeight: 2.0, tieCount: 12, hasBoostPad: true, hasCatwalk: true, nightMode: false } },
        night_or_state: { label: 'Neon Night Launch', values: { colorway: 'candy_neon', accentColor: '#00E5FF', supportHeight: 1.4, tieCount: 10, hasBoostPad: true, hasCatwalk: true, nightMode: true } },
        alt_silhouette: { label: 'Classic Timber Run', values: { colorway: 'wooden_classic', accentColor: '#FF9E2C', supportHeight: 1.0, tieCount: 8, hasBoostPad: false, hasCatwalk: true, nightMode: false } }
    },
    relatedAssets: ['coaster_track_curve', 'coaster_train_car', 'coaster_station_platform', 'coaster_loop_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['candy_neon', 'steel_thrill', 'wooden_classic'], 'candy_neon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const supportHeight = clamp(options.supportHeight, 0.6, 2.0, 1.2);
    const tieCount = clampInt(options.tieCount, 6, 12, 8);
    const hasBoostPad = options.hasBoostPad !== undefined ? Boolean(options.hasBoostPad) : true;
    const hasCatwalk = options.hasCatwalk !== undefined ? Boolean(options.hasCatwalk) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, supportHeight, tieCount, hasBoostPad, hasCatwalk, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        candy_neon: { spine: '#E63956', tie: '#F2F5FA', support: '#2F6FD6', concrete: '#8A919C', rail: '#C8D4E0', catwalk: '#3A414A', glow: '#00E5FF', boostBg: '#1B2330' },
        steel_thrill: { spine: '#2663C7', tie: '#D9E1EC', support: '#4B5563', concrete: '#7D8490', rail: '#CFD9E4', catwalk: '#343B45', glow: '#FF9E2C', boostBg: '#1F2633' },
        wooden_classic: { spine: '#8F5B32', tie: '#663E20', support: '#7A4C28', concrete: '#8D867B', rail: '#B8C4D0', catwalk: '#4A382B', glow: '#FFB347', boostBg: '#2C221A' }
    };
    const pal = PALETTES[colorway] || PALETTES.candy_neon;
    const glowHex = resolveHex(accentColor, pal.glow);
    const isWood = colorway === 'wooden_classic';

    const L = strictLayout({
        snap: 8.0,
        halfSnap: 4.0,
        trackY: supportHeight + 0.48,
        spineY: supportHeight + 0.18,
        spineW: 0.46,
        spineH: 0.34,
        railGauge: 1.24,
        rRail: 0.068,
        footH: 0.22,
        footW: 3.06,
        footD: 0.86,
        legBaseX: 1.18,
        legTopX: 0.16,
        bentZ: 2.25,
        catwalkX: 1.16,
        catwalkW: 0.64,
        catwalkY: supportHeight + 0.34,
        smooth: roleProfile.smoothness || 2.5
    });

    const matSpine = makeMat('mat_coaster_spine', 'primary_surface', {
        color: pal.spine, roughness: isWood ? 0.72 : 0.44, metalness: isWood ? 0.04 : 0.12,
        microTexture: true, microKind: isWood ? 'wood' : 'panel_lines'
    });
    const matTie = makeMat('mat_coaster_tie', 'secondary_trim', {
        color: pal.tie, roughness: isWood ? 0.74 : 0.48, metalness: isWood ? 0.03 : 0.14
    });
    const matSupport = makeMat('mat_coaster_support', 'secondary_trim', {
        color: pal.support, roughness: isWood ? 0.74 : 0.46, metalness: isWood ? 0.04 : 0.24
    });
    const matConcrete = makeMat('mat_coaster_footing', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matRail = makeMat('mat_coaster_rail', 'metal_hardware', {
        color: pal.rail, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCatwalk = makeMat('mat_coaster_catwalk', 'metal_hardware', {
        color: pal.catwalk, roughness: 0.54, metalness: 0.36, hdrMetalness: 0.65
    });
    const matBoostBase = makeMat('mat_coaster_boost_base', 'secondary_trim', {
        color: pal.boostBg, roughness: 0.58, metalness: 0.22
    });
    const matGlow = makeMat('mat_coaster_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const matBoostDecal = makeCanvasDecal('mat_coaster_boost_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#141B26';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 18;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (let i = 0; i < 4; i++) {
            const cy = (i + 0.5) * (h / 4);
            ctx.beginPath();
            ctx.moveTo(w * 0.20, cy + h * 0.07);
            ctx.lineTo(w * 0.50, cy - h * 0.06);
            ctx.lineTo(w * 0.80, cy + h * 0.07);
            ctx.stroke();
        }
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 5;
        ctx.strokeRect(12, 12, w - 24, h - 24);
    }, {
        width: 256, height: 512, transparent: false, polygonOffset: true,
        roughness: 0.28, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });
    registerMaterialEffect(matBoostDecal, { scrollUV: [0, -0.85], pulseHz: 1.5, pulseAmpRange: [0.75, 1.30] });

    const matSignDecal = makeCanvasDecal('mat_coaster_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E63956';
        ctx.fillRect(0, 0, w, h * 0.30);
        ctx.strokeStyle = '#2E333B';
        ctx.lineWidth = 10;
        ctx.strokeRect(5, 5, w - 10, h - 10);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LAUNCH', w * 0.5, h * 0.16, w * 0.86);
        ctx.fillStyle = '#1E242E';
        ctx.font = 'bold 58px sans-serif';
        ctx.fillText('4.2 G', w * 0.5, h * 0.64, w * 0.86);
    }, { width: 256, height: 256, transparent: false, polygonOffset: true, roughness: 0.38, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.candy_neon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_coaster_spine) matByName.mat_coaster_spine.color.set(p.spine);
        if (matByName.mat_coaster_tie) matByName.mat_coaster_tie.color.set(p.tie);
        if (matByName.mat_coaster_support) matByName.mat_coaster_support.color.set(p.support);
        if (matByName.mat_coaster_footing) matByName.mat_coaster_footing.color.set(p.concrete);
        if (matByName.mat_coaster_rail) matByName.mat_coaster_rail.color.set(p.rail);
        if (matByName.mat_coaster_catwalk) matByName.mat_coaster_catwalk.color.set(p.catwalk);
        if (matByName.mat_coaster_boost_base) matByName.mat_coaster_boost_base.color.set(p.boostBg);
        if (matByName.mat_coaster_glow) {
            matByName.mat_coaster_glow.color.set(g);
            setDayEmissive(matByName.mat_coaster_glow, g, 0.28);
            setNightEmissive(matByName.mat_coaster_glow, g, 1.50);
        }
        if (matByName.mat_coaster_boost_decal) {
            setDayEmissive(matByName.mat_coaster_boost_decal, g, 0.35);
            setNightEmissive(matByName.mat_coaster_boost_decal, g, 1.25);
        }
    });

    const spineMesh = markNamedPart(makeMesh(
        'coaster_spine_girder',
        bakeConvexEdgeHighlight(makeRoundedBox(L.spineW, L.spineH, L.snap, 0.032, { segments: 2, smoothness: L.smooth, flatAxes: ['z'] })),
        matSpine
    ));
    spineMesh.position.set(0, L.spineY, 0);
    animGroup.add(spineMesh);

    const bayGeoL = makeRecessedPanel(0.04, 0.18, 2.35, 0.035, 0.024, 0.006, { upAxis: '+x' });
    const bayGeoR = makeRecessedPanel(0.04, 0.18, 2.35, 0.035, 0.024, 0.006, { upAxis: '-x' });
    for (const bz of [-1.85, 1.85]) {
        const bayL = makeMesh(`spine_bay_l_${bz > 0 ? 'f' : 'r'}`, bayGeoL, matSpine);
        bayL.position.set(L.spineW * 0.5 + 0.012, L.spineY, bz);
        animGroup.add(bayL);
        const bayR = makeMesh(`spine_bay_r_${bz > 0 ? 'f' : 'r'}`, bayGeoR, matSpine);
        bayR.position.set(-(L.spineW * 0.5 + 0.012), L.spineY, bz);
        animGroup.add(bayR);
    }
    bayGeoL.dispose();
    bayGeoR.dispose();

    const flangeSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spineW + 0.06, L.spineH + 0.05, 0.08, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const flangeRailGeo = new THREE.CylinderGeometry(L.rRail * 1.48, L.rRail * 1.48, 0.08, 10);
    flangeRailGeo.rotateX(Math.PI * 0.5);
    for (const endSgn of [-1, 1]) {
        const eTag = endSgn > 0 ? 'exit' : 'entry';
        const ez = endSgn * (L.halfSnap - 0.04);
        const spFlange = makeMesh(`spine_splice_${eTag}`, flangeSpineGeo, matCatwalk);
        spFlange.position.set(0, L.spineY, ez);
        animGroup.add(spFlange);
        for (const sgn of [-1, 1]) {
            const rf = makeMesh(`rail_splice_${eTag}_${sgn > 0 ? 'l' : 'r'}`, flangeRailGeo, matCatwalk);
            rf.position.set(sgn * L.railGauge * 0.5, L.trackY, ez);
            animGroup.add(rf);
        }
    }
    flangeSpineGeo.dispose();
    flangeRailGeo.dispose();

    const railMeshes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.railGauge * 0.5;
        const railGeo = makeTaperedTube(
            [[rx, L.trackY, -L.halfSnap], [rx, L.trackY, L.halfSnap]],
            L.rRail, 12, 10, { capEnds: true }
        );
        const rail = markNamedPart(makeMesh(`coaster_running_rail_${tag}`, railGeo, matRail));
        animGroup.add(rail);
        railMeshes.push(rail);
    }

    const tiePts = [
        [-0.26, -0.34], [0.26, -0.34], [0.70, -0.14], [0.70, -0.02],
        [0.54, -0.02], [0.50, -0.11], [-0.50, -0.11], [-0.54, -0.02],
        [-0.70, -0.02], [-0.70, -0.14]
    ];
    const tieGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tiePts, 0.14, 0.012, { axis: 'z', bevelSegments: 1 }));
    const boltGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.036, 6);
    const beaconGeo = makeRoundedBox(0.06, 0.04, 0.12, 0.008, 1, 2.5);
    const tieStep = L.snap / tieCount;

    for (let i = 0; i < tieCount; i++) {
        const tz = -L.halfSnap + (i + 0.5) * tieStep;
        const tie = makeMesh(`coaster_cross_tie_${i + 1}`, tieGeo, matTie);
        tie.position.set(0, L.trackY, tz);
        animGroup.add(tie);

        if (i % 2 === 0) {
            for (const sgn of [-1, 1]) {
                const tag = sgn > 0 ? 'l' : 'r';
                const bolt = makeMesh(`tie_bolt_${tag}_${i + 1}`, boltGeo, matRail);
                bolt.position.set(sgn * 0.42, L.trackY - 0.10, tz);
                animGroup.add(bolt);

                const beacon = makeMesh(`track_beacon_${tag}_${i + 1}`, beaconGeo, matGlow, false);
                beacon.position.set(sgn * 0.71, L.trackY - 0.08, tz);
                animGroup.add(beacon);
            }
        }
    }
    tieGeo.dispose();
    boltGeo.dispose();
    beaconGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footD, 0.028, { segments: 2, smoothness: 2.5 }));
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.06, 0.42, 0.010, 1, 2.6));
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.16, 0.44, 0.016, 1, 2.5));
    const anchorBoltGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.045, 6);
    const bentNodes = [];

    for (const bSgn of [-1, 1]) {
        const bTag = bSgn > 0 ? 'front' : 'rear';
        const bz = bSgn * L.bentZ;

        const footing = markNamedPart(makeMesh(`support_footing_${bTag}`, footGeo, matConcrete));
        footing.position.set(0, L.footH * 0.5, bz);
        animGroup.add(footing);
        bentNodes.push(footing);

        const gusset = makeMesh(`support_gusset_${bTag}`, gussetGeo, matSupport);
        gusset.position.set(0, L.spineY - 0.14, bz);
        animGroup.add(gusset);

        const legY0 = L.footH + 0.03;
        const legY1 = L.spineY - 0.12;
        const braceT = 0.48;
        const braceY = legY0 + (legY1 - legY0) * braceT;
        const braceX = L.legBaseX + (L.legTopX - L.legBaseX) * braceT;

        for (const sgn of [-1, 1]) {
            const sTag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.legBaseX;
            const plate = makeMesh(`support_baseplate_${bTag}_${sTag}`, plateGeo, matCatwalk);
            plate.position.set(px, L.footH + 0.02, bz);
            animGroup.add(plate);

            for (const ox of [-0.14, 0.14]) {
                for (const oz of [-0.14, 0.14]) {
                    const ab = makeMesh(`anchor_bolt_${bTag}_${sTag}_${ox > 0 ? 1 : 0}_${oz > 0 ? 1 : 0}`, anchorBoltGeo, matRail);
                    ab.position.set(px + ox, L.footH + 0.055, bz + oz);
                    animGroup.add(ab);
                }
            }

            const leg = markNamedPart(makeStrutBetween(
                `support_leg_${bTag}_${sTag}`,
                [px, legY0, bz],
                [sgn * L.legTopX, legY1, bz],
                [0.095, 0.076],
                matSupport,
                { embed: 0.03, radialSeg: 10, parent: animGroup }
            ));
            bentNodes.push(leg);
        }

        if (supportHeight >= 0.8) {
            makeStrutBetween(
                `support_cross_brace_${bTag}`,
                [-braceX, braceY, bz],
                [braceX, braceY, bz],
                0.052,
                matSupport,
                { embed: 0.03, radialSeg: 8, parent: animGroup }
            );
        }
    }
    footGeo.dispose();
    plateGeo.dispose();
    gussetGeo.dispose();
    anchorBoltGeo.dispose();

    if (hasBoostPad) {
        const boostDeck = markNamedPart(makeMesh(
            'coaster_boost_deck',
            bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.075, 6.2, 0.014, { segments: 1, smoothness: 2.5 })),
            matBoostBase
        ));
        boostDeck.position.set(0, L.trackY - 0.088, 0);
        animGroup.add(boostDeck);

        mountSurfaceDecal('coaster_boost_chevrons', boostDeck, matBoostDecal, [0.40, 5.8], {
            face: '+y', surfaceOffset: 0.0045
        });

        const stripGeo = makeRoundedBox(0.038, 0.026, 6.0, 0.006, 1, 2.5);
        const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.07, 0.06, 0.34, 0.008, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const strip = makeMesh(`boost_glow_strip_${tag}`, stripGeo, matGlow, false);
            strip.position.set(sgn * 0.255, L.trackY - 0.048, 0);
            animGroup.add(strip);

            for (const fz of [-2.4, -0.8, 0.8, 2.4]) {
                const fin = makeMesh(`boost_stator_fin_${tag}_${fz}`, finGeo, matRail);
                fin.position.set(sgn * 0.31, L.trackY - 0.088, fz);
                animGroup.add(fin);
            }
        }
        stripGeo.dispose();
        finGeo.dispose();
    }

    if (hasCatwalk) {
        const cwDeck = markNamedPart(makeMesh(
            'coaster_catwalk_deck',
            bakeConvexEdgeHighlight(makeRoundedBox(L.catwalkW, 0.07, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] })),
            matCatwalk
        ));
        cwDeck.position.set(L.catwalkX, L.catwalkY, 0);
        animGroup.add(cwDeck);

        for (const kz of [-3.0, -1.0, 1.0, 3.0]) {
            makeStrutBetween(
                `catwalk_bracket_${kz}`,
                [L.spineW * 0.45, L.spineY - 0.06, kz],
                [L.catwalkX + L.catwalkW * 0.34, L.catwalkY - 0.02, kz],
                0.036,
                matCatwalk,
                { embed: 0.025, radialSeg: 8, parent: animGroup }
            );
        }

        const postX = L.catwalkX + L.catwalkW * 0.5 - 0.05;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055, 0.88, 0.055, 0.008, 1, 2.5));
        for (const pz of [-3.4, -1.7, 0, 1.7, 3.4]) {
            const post = makeMesh(`catwalk_post_${pz}`, postGeo, matCatwalk);
            post.position.set(postX, L.catwalkY + 0.44, pz);
            animGroup.add(post);
        }
        postGeo.dispose();

        const topRail = markNamedPart(makeMesh(
            'catwalk_handrail_top',
            bakeConvexEdgeHighlight(makeRoundedBox(0.05, 0.05, L.snap, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['z'] })),
            matRail
        ));
        topRail.position.set(postX, L.catwalkY + 0.86, 0);
        animGroup.add(topRail);

        const midRail = makeMesh(
            'catwalk_handrail_mid',
            bakeConvexEdgeHighlight(makeRoundedBox(0.038, 0.038, L.snap, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['z'] })),
            matRail
        );
        midRail.position.set(postX, L.catwalkY + 0.48, 0);
        animGroup.add(midRail);

        const signBoard = markNamedPart(makeMesh(
            'catwalk_launch_sign',
            bakeConvexEdgeHighlight(makeRoundedBox(0.04, 0.38, 0.38, 0.008, 1, 2.5)),
            matCatwalk
        ));
        signBoard.position.set(postX + 0.045, L.catwalkY + 0.66, 0);
        animGroup.add(signBoard);
        mountSurfaceDecal('catwalk_launch_sign_face', signBoard, matSignDecal, [0.33, 0.33], {
            face: '+x', surfaceOffset: 0.0045
        });
    }

    addSocket('entry_port', animGroup, [0, L.trackY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('exit_port', animGroup, [0, L.trackY, L.halfSnap], [0, 0, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });

    addAutoCollider([spineMesh, ...railMeshes], { name: 'col_coaster_track_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(bentNodes, { name: 'col_coaster_supports', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}