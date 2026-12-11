// Asset: monarch_butterfly | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi Monarch Butterfly with 3D beveled veined wings, coiled proboscis, clubbed antennae, 6 articulated legs & optional pollen saddle.
// Rig: aquatic_flyer (body_pivot -> body_offset -> head_pivot, wing_l/r_pivot, tail_pivot, leg_l1..3/r1..3_pivot).

export const meta = {
    id: 'monarch_butterfly',
    name: 'Monarch Butterfly',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'pollinator_insect'],
    sceneTags: ['insect', 'butterfly', 'monarch', 'flyer', 'pollinator', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_monarch', options: ['classic_monarch', 'blue_morpho', 'luna_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 1.18, min: 0.92, max: 1.48, step: 0.08 },
        wingDihedral: { type: 'number', group: 'proportion', default: 18, min: 4, max: 42, step: 4 },
        hasPollenSaddle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Monarch', values: { colorway: 'classic_monarch', accentColor: '', wingSpan: 1.18, wingDihedral: 18, hasPollenSaddle: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Perching Flutter', values: { colorway: 'classic_monarch', accentColor: '', wingSpan: 0.92, wingDihedral: 34, hasPollenSaddle: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Royal Morpho Glide', values: { colorway: 'blue_morpho', accentColor: '', wingSpan: 1.48, wingDihedral: 10, hasPollenSaddle: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Moonlit Luna Glow', values: { colorway: 'luna_emerald', accentColor: '#00E5FF', wingSpan: 1.24, wingDihedral: 22, hasPollenSaddle: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunburst Glider', values: { colorway: 'blue_morpho', accentColor: '#FF9E2C', wingSpan: 1.32, wingDihedral: 6, hasPollenSaddle: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['bumblebee_pollinator', 'luna_moth_spirit', 'milkweed_blossom_cluster', 'rhinoceros_beetle_knight'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, makeOffsetGroup, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureTail, makeBeveledExtrude, makeTaperedTube, makeLatheProfile, makeCurvedPatch, makeSmoothBlob,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_monarch', 'blue_morpho', 'luna_emerald'], 'classic_monarch');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 0.92, 1.48, 1.18);
    const wingDihedral = clamp(options.wingDihedral, 4, 42, 18);
    const hasPollenSaddle = options.hasPollenSaddle !== undefined ? Boolean(options.hasPollenSaddle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, wingDihedral, hasPollenSaddle, nightMode, scale: S });

    const PALETTES = {
        classic_monarch: {
            wing: '#F27A1A',
            wingDeep: '#D65110',
            border: '#1E2026',
            chitin: '#252830',
            spot: '#FFF7E8',
            pollen: '#F4C430',
            leaf: '#4E9A51',
            eye: '#FF9E2C',
            glow: '#FFB833'
        },
        blue_morpho: {
            wing: '#2282F2',
            wingDeep: '#1550B8',
            border: '#1A1E2A',
            chitin: '#222634',
            spot: '#EEF6FF',
            pollen: '#E8B84B',
            leaf: '#3B8C5A',
            eye: '#00E5FF',
            glow: '#00E5FF'
        },
        luna_emerald: {
            wing: '#63D492',
            wingDeep: '#35A36A',
            border: '#252C2E',
            chitin: '#2A3336',
            spot: '#F5FFE8',
            pollen: '#F0D060',
            leaf: '#56A846',
            eye: '#FF3B6B',
            glow: '#72FFCC'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_monarch;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        wingSpan: wingSpan * S,
        halfSpan: wingSpan * 0.5 * S,
        dihedralRad: (wingDihedral * Math.PI) / 180,
        thoraxLen: 0.25 * S,
        thoraxHalfL: 0.125 * S,
        thoraxRx: 0.088 * S,
        thoraxRy: 0.082 * S,
        abdomenLen: 0.36 * S,
        headLen: 0.145 * S,
        wingThick: 0.014 * S,
        wingBevel: 0.005 * S,
        panelThick: 0.022 * S,
        panelBevel: 0.004 * S,
        rDot: 0.011 * S,
        rVein: 0.0075 * S,
        hasPollenSaddle
    });

    const matChitin = makeMat('mat_monarch_chitin', 'organic_skin', {
        color: pal.chitin, roughness: 0.48, metalness: 0.06, microKind: 'hide_wrinkle'
    });
    const matBorder = makeMat('mat_monarch_border', 'secondary_trim', {
        color: pal.border, roughness: 0.52, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matWing = makeMat('mat_monarch_wing', 'primary_surface', {
        color: pal.wing, roughness: 0.42, metalness: 0.06, microKind: 'scales'
    });
    const matWingDeep = makeMat('mat_monarch_wing_deep', 'primary_surface', {
        color: pal.wingDeep, roughness: 0.44, metalness: 0.06, microKind: 'scales'
    });
    const matSpot = makeMat('mat_monarch_spot', 'cloth_accent', {
        color: pal.spot, roughness: 0.38, metalness: 0.02
    });
    const matBrass = makeMat('mat_monarch_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.52, hdrMetalness: 0.84
    });
    const matPollen = makeMat('mat_monarch_pollen', 'cloth_accent', {
        color: pal.pollen, roughness: 0.86, metalness: 0.02, microKind: 'cork'
    });
    const matLeaf = makeMat('mat_monarch_leaf', 'wood_natural', {
        color: pal.leaf, roughness: 0.72, metalness: 0.02
    });
    const matGlass = makeMat('mat_monarch_nectar_glass', 'glass_clear', {
        color: '#FFE08A', roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_monarch_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_monarch;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_monarch_chitin) matByName.mat_monarch_chitin.color.set(p.chitin);
        if (matByName.mat_monarch_border) matByName.mat_monarch_border.color.set(p.border);
        if (matByName.mat_monarch_wing) matByName.mat_monarch_wing.color.set(p.wing);
        if (matByName.mat_monarch_wing_deep) matByName.mat_monarch_wing_deep.color.set(p.wingDeep);
        if (matByName.mat_monarch_spot) matByName.mat_monarch_spot.color.set(p.spot);
        if (matByName.mat_monarch_pollen) matByName.mat_monarch_pollen.color.set(p.pollen);
        if (matByName.mat_monarch_leaf) matByName.mat_monarch_leaf.color.set(p.leaf);
        if (matByName.mat_monarch_glow) {
            matByName.mat_monarch_glow.color.set(g);
            setDayEmissive(matByName.mat_monarch_glow, g, 0.35);
            setNightEmissive(matByName.mat_monarch_glow, g, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-25, 25] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.14, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.thoraxLen, L.thoraxRx, L.thoraxRy, 0.86, 0.74, 0.012 * S, {
        dorsalRidge: 0.14, sternalKeel: 0.12
    });
    const thoraxMesh = markNamedPart(makeMesh('monarch_thorax', torsoSpec.makeTorsoGeo({ tubularSeg: 14, radialSeg: 12 }), matChitin));
    bodyOffset.add(thoraxMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const sternumGeo = makeCurvedPatch(sMid.rx * 1.18, L.thoraxLen * 0.66, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.88 });
    const sternum = makeMesh('monarch_sternum', sternumGeo, matBorder);
    sternum.rotation.x = Math.PI * 0.5;
    sternum.position.set(0, sMid.botY + 0.004 * S, 0);
    bodyOffset.add(sternum);
    sternumGeo.dispose();

    const dotGeo = new THREE.SphereGeometry(L.rDot, lodSeg(8, 6), lodSeg(6, 5));
    const smallDotGeo = new THREE.SphereGeometry(L.rDot * 0.76, lodSeg(8, 6), lodSeg(6, 5));

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const tegPt = torsoSpec.evalSurfaceAt(L.thoraxHalfL * 0.18, sgn * (48 * Math.PI / 180), 0.003 * S);
        const tegGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.85, scaleY: 0.55, scaleZ: 1.55, seed: sgn > 0 ? 11 : 17 });
        const teg = makeMesh(`monarch_tegula_${side}`, tegGeo, matBorder);
        teg.position.set(tegPt[0], tegPt[1], tegPt[2]);
        teg.rotation.z = -sgn * 0.35;
        bodyOffset.add(teg);
        tegGeo.dispose();

        for (let idx = 0; idx < 2; idx++) {
            const zSpot = (idx === 0 ? 0.56 : -0.18) * L.thoraxHalfL;
            const angSpot = sgn * ((idx === 0 ? 36 : 44) * Math.PI / 180);
            const sp = torsoSpec.evalSurfaceAt(zSpot, angSpot, 0.002 * S);
            const spMesh = makeMesh(`monarch_thorax_spot_${side}_${idx + 1}`, smallDotGeo, matSpot, false);
            spMesh.position.set(sp[0], sp[1], sp[2]);
            bodyOffset.add(spMesh);
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matChitin, {
        scale: S, style: 'terrestrial', name: 'monarch_abdomen',
        zAttach: -L.thoraxHalfL * 0.78, embed: 0.03 * S, length: L.abdomenLen,
        droopY: -0.045 * S, rBase: L.thoraxRx * 0.72, rMid: L.thoraxRx * 0.64, rTip: L.thoraxRx * 0.28,
        boneCount: 3, bonePrefix: 'tail', limitsDeg: { x: [-24, 24], y: [-20, 20] }
    });
    if (tailRes) {
        markNamedPart(tailRes.tailPivot);
        for (const b of tailRes.bones) {
            registerJoint(b, { role: 'abdomen_flex', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-22, 22], y: [-18, 18] } });
        }
        const bandRadii = [L.thoraxRx * 0.68, L.thoraxRx * 0.60, L.thoraxRx * 0.44];
        for (let i = 0; i < tailRes.bones.length; i++) {
            const rBand = bandRadii[i] || L.thoraxRx * 0.45;
            const ringGeo = makeLatheProfile([
                [rBand * 0.82, -0.012 * S],
                [rBand * 1.04, -0.006 * S],
                [rBand * 1.07, 0],
                [rBand * 1.04, 0.006 * S],
                [rBand * 0.82, 0.012 * S]
            ], lodSeg(12, 8));
            const ring = makeMesh(`monarch_tergite_${i + 1}`, ringGeo, matBorder);
            ring.rotation.x = Math.PI * 0.5;
            ring.position.set(0, 0, -0.035 * S);
            tailRes.bones[i].add(ring);
            ringGeo.dispose();

            for (const sgn of [-1, 1]) {
                const spDot = makeMesh(`monarch_abdomen_dot_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, smallDotGeo, matSpot, false);
                spDot.scale.set(0.75, 0.75, 0.75);
                spDot.position.set(sgn * rBand * 0.98, 0.006 * S, -0.035 * S);
                tailRes.bones[i].add(spDot);
            }
        }
        const tuftGeo = makeLatheProfile([
            [0, -0.025 * S], [0.022 * S, -0.012 * S], [0.028 * S, 0.014 * S], [0.014 * S, 0.044 * S], [0, 0.056 * S]
        ], lodSeg(10, 8));
        const tuft = makeMesh('monarch_abdomen_tuft', tuftGeo, matSpot);
        tuft.rotation.x = -Math.PI * 0.5;
        tuft.position.set(0, 0, 0.012 * S);
        tailRes.tipBone.add(tuft);
        tuftGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyOffset, [0, 0.016 * S, L.thoraxHalfL - 0.022 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 22], y: [-35, 35], z: [-18, 18] }
    }));
    const headSpec = {
        headProfile: 'arthropod_insect',
        headLen: L.headLen,
        craniumW: 0.145 * S,
        craniumH: 0.132 * S,
        snoutW: 0.085 * S,
        snoutH: 0.072 * S,
        snoutDrop: 0.012 * S
    };
    const headMesh = markNamedPart(makeMesh('monarch_head', makeCreatureHeadLoft(headSpec), matChitin));
    headPivot.add(headMesh);
    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matChitin, trim: matBorder }, {
        archetypeRole: 'arthropod_insect', irisColor: pal.eye, eyeRadius: 0.044 * S, hasArticulatedJaw: false
    });

    for (const sgn of [-1, 1]) {
        const crPt = evalCreatureHeadPoint(headSpec, 0.42, sgn * 32, 0.002 * S);
        const hDot = makeMesh(`monarch_head_spot_${sgn > 0 ? 'l' : 'r'}`, smallDotGeo, matSpot, false);
        hDot.position.set(crPt[0], crPt[1], crPt[2]);
        headPivot.add(hDot);
    }

    const probPts = [
        [0, -0.028 * S, L.headLen * 0.42],
        [0, -0.068 * S, L.headLen * 0.68],
        [0, -0.095 * S, L.headLen * 0.78],
        [0, -0.106 * S, L.headLen * 0.66],
        [0, -0.092 * S, L.headLen * 0.56],
        [0, -0.078 * S, L.headLen * 0.62],
        [0, -0.084 * S, L.headLen * 0.68]
    ];
    const probGeo = makeTaperedTube(probPts, [0.013 * S, 0.011 * S, 0.0095 * S, 0.0085 * S, 0.0075 * S, 0.006 * S, 0.004 * S], 18, 6);
    headPivot.add(markNamedPart(makeMesh('monarch_proboscis', probGeo, matBrass)));
    probGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const antBase = evalCreatureHeadPoint(headSpec, 0.56, sgn * 28, -0.010 * S);
        const antPivot = markNamedPart(mountPivotAtLocal(`antenna_${side}_pivot`, headPivot, antBase, {
            role: 'antenna_sway', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 25], y: [-20, 20], z: [-20, 20] }
        }));
        const asymCurl = side === 'l' ? 0.018 * S : 0;
        const antPts = [
            [0, -0.008 * S, -0.008 * S],
            [sgn * 0.045 * S, 0.065 * S, 0.075 * S],
            [sgn * 0.105 * S + asymCurl, 0.135 * S, 0.165 * S],
            [sgn * 0.148 * S + asymCurl * 1.4, 0.178 * S, 0.228 * S]
        ];
        const antGeo = makeTaperedTube(antPts, [0.009 * S, 0.007 * S, 0.0065 * S, 0.0085 * S], 12, 6);
        antPivot.add(makeMesh(`monarch_antenna_stalk_${side}`, antGeo, matChitin));
        antGeo.dispose();

        const clubGeo = makeLatheProfile([
            [0, -0.022 * S], [0.011 * S, -0.012 * S], [0.017 * S, 0.008 * S], [0.014 * S, 0.026 * S], [0, 0.036 * S]
        ], lodSeg(10, 8));
        const club = makeMesh(`monarch_antenna_club_${side}`, clubGeo, matBorder);
        club.position.set(antPts[3][0], antPts[3][1], antPts[3][2]);
        club.rotation.set(0.65, sgn * 0.35, -sgn * 0.42);
        antPivot.add(club);
        clubGeo.dispose();

        const tipGlow = makeMesh(`monarch_antenna_glow_${side}`, smallDotGeo, matGlow, false);
        tipGlow.scale.set(0.95, 0.95, 0.95);
        tipGlow.position.set(antPts[3][0] + sgn * 0.012 * S, antPts[3][1] + 0.020 * S, antPts[3][2] + 0.018 * S);
        antPivot.add(tipGlow);
    }

    const legConfigs = [
        { idx: 1, zFrac: 0.46, drop: 0.095 * S, backZ: 0.025 * S, spread: 0.055 * S },
        { idx: 2, zFrac: 0.02, drop: 0.135 * S, backZ: -0.055 * S, spread: 0.072 * S },
        { idx: 3, zFrac: -0.44, drop: 0.155 * S, backZ: -0.115 * S, spread: 0.068 * S }
    ];
    for (const cfg of legConfigs) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const legOrigin = torsoSpec.evalSurfaceAt(L.thoraxHalfL * cfg.zFrac, sgn * (132 * Math.PI / 180), -0.012 * S);
            const legPivot = mountPivotAtLocal(`leg_${side}${cfg.idx}_pivot`, bodyOffset, legOrigin, {
                role: 'insect_leg', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-30, 35], z: [-22, 22] }
            });
            if (cfg.idx === 1) markNamedPart(legPivot);
            const legPts = [
                [0, 0.014 * S, 0],
                [sgn * cfg.spread * 0.65, -cfg.drop * 0.45, cfg.backZ * 0.32],
                [sgn * cfg.spread, -cfg.drop * 0.82, cfg.backZ * 0.78],
                [sgn * cfg.spread * 0.85, -cfg.drop, cfg.backZ]
            ];
            const legGeo = makeTaperedTube(legPts, [0.012 * S, 0.009 * S, 0.007 * S, 0.0045 * S], 10, 6);
            legPivot.add(makeMesh(`monarch_leg_${side}${cfg.idx}`, legGeo, matChitin));
            legGeo.dispose();
        }
    }

    const wingOffsets = {};
    const hs = L.halfSpan;
    const foreOuterBase = [
        [0.00, 0.065 * S],
        [hs * 0.34, 0.205 * S],
        [hs * 0.76, 0.315 * S],
        [hs * 0.96, 0.305 * S],
        [hs * 1.00, 0.215 * S],
        [hs * 0.92, 0.075 * S],
        [hs * 0.76, -0.055 * S],
        [hs * 0.48, -0.105 * S],
        [hs * 0.16, -0.085 * S],
        [0.00, -0.048 * S]
    ];
    const foreInnerBase = [
        [0.04 * S, 0.045 * S],
        [hs * 0.32, 0.165 * S],
        [hs * 0.68, 0.245 * S],
        [hs * 0.84, 0.215 * S],
        [hs * 0.85, 0.115 * S],
        [hs * 0.72, -0.010 * S],
        [hs * 0.46, -0.072 * S],
        [hs * 0.18, -0.062 * S],
        [0.04 * S, -0.032 * S]
    ];
    const hindOuterBase = [
        [0.00, -0.015 * S],
        [hs * 0.38, -0.045 * S],
        [hs * 0.68, -0.125 * S],
        [hs * 0.72, -0.245 * S],
        [hs * 0.62, -0.355 * S],
        [hs * 0.42, -0.405 * S],
        [hs * 0.22, -0.375 * S],
        [hs * 0.09, -0.265 * S],
        [0.00, -0.135 * S]
    ];
    const hindInnerBase = [
        [0.04 * S, -0.032 * S],
        [hs * 0.35, -0.068 * S],
        [hs * 0.58, -0.145 * S],
        [hs * 0.60, -0.235 * S],
        [hs * 0.50, -0.315 * S],
        [hs * 0.34, -0.335 * S],
        [hs * 0.18, -0.295 * S],
        [0.08 * S, -0.195 * S],
        [0.04 * S, -0.110 * S]
    ];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rootPos = [sgn * (L.thoraxRx * 0.68), L.thoraxRy * 0.40, 0.018 * S];
        const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${side}_pivot`, bodyOffset, rootPos, {
            role: 'wing_flap', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-14, 14], y: [-18, 18], z: sgn > 0 ? [-52, 64] : [-64, 52] }
        }));
        const wingOff = makeOffsetGroup(wingPivot, `wing_${side}_offset`, { rot: [0, 0, sgn * L.dihedralRad], pos: [0, 0, 0] });
        wingOffsets[side] = wingOff;

        const mapPts = (pts) => {
            const mapped = pts.map(([u, v]) => [sgn * u, v]);
            return sgn > 0 ? mapped : mapped.reverse();
        };

        const fwBorderGeo = makeBeveledExtrude(mapPts(foreOuterBase), L.wingThick, L.wingBevel, {
            axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2, smoothBevel: true
        });
        const fwBorder = makeMesh(`monarch_forewing_border_${side}`, fwBorderGeo, matBorder);
        fwBorder.rotation.x = Math.PI * 0.5;
        fwBorder.position.set(-sgn * 0.016 * S, 0, 0);
        wingOff.add(fwBorder);
        fwBorderGeo.dispose();

        const fwPanelGeo = makeBeveledExtrude(mapPts(foreInnerBase), L.panelThick, L.panelBevel, {
            axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2, smoothBevel: true
        });
        const fwPanel = makeMesh(`monarch_forewing_panel_${side}`, fwPanelGeo, matWing);
        fwPanel.rotation.x = Math.PI * 0.5;
        fwPanel.position.set(-sgn * 0.016 * S, 0, 0);
        wingOff.add(fwPanel);
        fwPanelGeo.dispose();

        const hwY = -L.panelThick * 0.88;
        const hwBorderGeo = makeBeveledExtrude(mapPts(hindOuterBase), L.wingThick, L.wingBevel, {
            axis: 'z', cornerRadius: 0.024 * S, bevelSegments: 2, smoothBevel: true
        });
        const hwBorder = makeMesh(`monarch_hindwing_border_${side}`, hwBorderGeo, matBorder);
        hwBorder.rotation.x = Math.PI * 0.5;
        hwBorder.position.set(-sgn * 0.016 * S, hwY, 0);
        wingOff.add(hwBorder);
        hwBorderGeo.dispose();

        const hwPanelGeo = makeBeveledExtrude(mapPts(hindInnerBase), L.panelThick, L.panelBevel, {
            axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2, smoothBevel: true
        });
        const hwPanel = makeMesh(`monarch_hindwing_panel_${side}`, hwPanelGeo, matWingDeep);
        hwPanel.rotation.x = Math.PI * 0.5;
        hwPanel.position.set(-sgn * 0.016 * S, hwY, 0);
        wingOff.add(hwPanel);
        hwPanelGeo.dispose();

        const veinY = L.panelThick * 0.5 + 0.002 * S;
        const foreVeins = [
            [[0.01 * S, 0.04 * S], [hs * 0.36, 0.16 * S], [hs * 0.78, 0.25 * S]],
            [[0.02 * S, 0.02 * S], [hs * 0.44, 0.11 * S], [hs * 0.86, 0.15 * S]],
            [[0.02 * S, -0.01 * S], [hs * 0.42, 0.02 * S], [hs * 0.78, 0.01 * S]],
            [[0.02 * S, -0.03 * S], [hs * 0.32, -0.05 * S], [hs * 0.56, -0.07 * S]]
        ];
        for (let vIdx = 0; vIdx < foreVeins.length; vIdx++) {
            const ptsTop = foreVeins[vIdx].map(([u, v]) => [sgn * (u - 0.016 * S), veinY, v]);
            const vGeo = makeTaperedTube(ptsTop, [L.rVein * 1.15, L.rVein * 0.88, L.rVein * 0.62], 8, 5);
            wingOff.add(makeMesh(`monarch_fw_vein_${side}_${vIdx + 1}`, vGeo, matBorder, false));
            vGeo.dispose();
        }
        const hindVeins = [
            [[0.01 * S, -0.04 * S], [hs * 0.34, -0.12 * S], [hs * 0.60, -0.22 * S]],
            [[0.01 * S, -0.08 * S], [hs * 0.24, -0.21 * S], [hs * 0.40, -0.34 * S]]
        ];
        for (let vIdx = 0; vIdx < hindVeins.length; vIdx++) {
            const ptsH = hindVeins[vIdx].map(([u, v]) => [sgn * (u - 0.016 * S), hwY + veinY, v]);
            const hvGeo = makeTaperedTube(ptsH, [L.rVein, L.rVein * 0.8, L.rVein * 0.55], 8, 5);
            wingOff.add(makeMesh(`monarch_hw_vein_${side}_${vIdx + 1}`, hvGeo, matBorder, false));
            hvGeo.dispose();
        }

        const fwDots = [
            [hs * 0.90, 0.255 * S], [hs * 0.94, 0.175 * S], [hs * 0.86, 0.065 * S], [hs * 0.74, -0.025 * S]
        ];
        for (let dIdx = 0; dIdx < fwDots.length; dIdx++) {
            const [du, dv] = fwDots[dIdx];
            const dMesh = makeMesh(`monarch_fw_spot_${side}_${dIdx + 1}`, dotGeo, matSpot, false);
            dMesh.scale.set(1.0, 0.75, 1.0);
            dMesh.position.set(sgn * (du - 0.016 * S), L.wingThick * 0.5, dv);
            wingOff.add(dMesh);
        }
        const hwDots = [
            [hs * 0.64, -0.235 * S], [hs * 0.52, -0.345 * S], [hs * 0.34, -0.368 * S]
        ];
        for (let dIdx = 0; dIdx < hwDots.length; dIdx++) {
            const [du, dv] = hwDots[dIdx];
            const dMesh = makeMesh(`monarch_hw_spot_${side}_${dIdx + 1}`, smallDotGeo, matSpot, false);
            dMesh.scale.set(1.0, 0.75, 1.0);
            dMesh.position.set(sgn * (du - 0.016 * S), hwY + L.wingThick * 0.5, dv);
            wingOff.add(dMesh);
        }

        const apexGlow = makeMesh(`monarch_fw_glow_${side}`, dotGeo, matGlow, false);
        apexGlow.scale.set(1.45, 0.72, 1.15);
        apexGlow.position.set(sgn * (hs * 0.82 - 0.016 * S), veinY, 0.225 * S);
        wingOff.add(apexGlow);

        const hindGlow = makeMesh(`monarch_hw_glow_${side}`, smallDotGeo, matGlow, false);
        hindGlow.scale.set(1.25, 0.72, 1.25);
        hindGlow.position.set(sgn * (hs * 0.44 - 0.016 * S), hwY + veinY, -0.255 * S);
        wingOff.add(hindGlow);
    }

    if (L.hasPollenSaddle) {
        const strapPts = [];
        for (let i = 0; i <= 10; i++) {
            const ang = -Math.PI * 0.55 + (i / 10) * Math.PI * 1.1;
            const p = torsoSpec.evalSurfaceAt(-L.thoraxHalfL * 0.38, ang, 0.005 * S);
            strapPts.push(p);
        }
        const strapGeo = makeTaperedTube(strapPts, 0.012 * S, 14, 6, { profile: 'strap', aspect: 0.45 });
        bodyOffset.add(markNamedPart(makeMesh('monarch_pollen_strap', strapGeo, matBrass)));
        strapGeo.dispose();

        const vialPt = torsoSpec.evalSurfaceAt(-L.thoraxHalfL * 0.42, -(74 * Math.PI / 180), 0.022 * S);
        const vialGeo = makeLatheProfile([
            [0, -0.028 * S], [0.022 * S, -0.020 * S], [0.028 * S, 0], [0.020 * S, 0.022 * S], [0.012 * S, 0.032 * S], [0, 0.034 * S]
        ], lodSeg(12, 8));
        const vial = makeMesh('monarch_nectar_vial_r', vialGeo, matGlass, false);
        vial.position.set(vialPt[0], vialPt[1], vialPt[2]);
        vial.rotation.set(0.18, 0, 0.45);
        bodyOffset.add(vial);
        vialGeo.dispose();

        const vialCore = makeMesh('monarch_nectar_core_r', smallDotGeo, matGlow, false);
        vialCore.scale.set(1.35, 1.55, 1.35);
        vialCore.position.set(vialPt[0], vialPt[1], vialPt[2]);
        bodyOffset.add(vialCore);

        const leafPt = torsoSpec.evalSurfaceAt(-L.thoraxHalfL * 0.36, 72 * Math.PI / 180, 0.012 * S);
        const leafPts = [[0, 0], [0.024 * S, 0.018 * S], [0.038 * S, 0.055 * S], [0.014 * S, 0.088 * S], [-0.012 * S, 0.052 * S], [-0.018 * S, 0.016 * S]];
        const leafGeo = makeBeveledExtrude(leafPts, 0.008 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 });
        const leafCharm = makeMesh('monarch_leaf_charm_l', leafGeo, matLeaf);
        leafCharm.position.set(leafPt[0], leafPt[1], leafPt[2]);
        leafCharm.rotation.set(-0.65, 0.42, -0.55);
        bodyOffset.add(leafCharm);
        leafGeo.dispose();

        const crownPt = torsoSpec.evalSurfaceAt(L.thoraxHalfL * 0.34, -(18 * Math.PI / 180), 0.006 * S);
        const crownGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.2, scaleY: 0.75, scaleZ: 1.1, seed: 42 });
        const pollenCrown = makeMesh('monarch_pollen_tuft', crownGeo, matPollen);
        pollenCrown.position.set(crownPt[0], crownPt[1], crownPt[2]);
        bodyOffset.add(pollenCrown);
        crownGeo.dispose();
    }

    dotGeo.dispose();
    smallDotGeo.dispose();

    addSocket('head_top', headPivot, [0, 0.075 * S, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -0.065 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath', 'vfx_status'] });
    addSocket('back_mount', bodyOffset, [0, L.thoraxRy + 0.012 * S, -0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(bodyOffset, { name: 'col_monarch_body', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        addCollider({
            name: `col_monarch_wing_${side}`,
            type: 'box',
            parentNode: wingOffsets[side],
            center: [sgn * L.halfSpan * 0.48, -0.005 * S, -0.04 * S],
            halfExtents: [L.halfSpan * 0.50, 0.022 * S, 0.34 * S],
            rot: [0, 0, 0],
            layer: 'creature'
        });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(L.wingSpan.toFixed(4)),
            tailLength: Number(L.abdomenLen.toFixed(4))
        }
    });
}