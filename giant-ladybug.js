// Asset: giant_ladybug | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Multiped giant ladybug with articulated 6-leg tripod rig, hinged split elytra,
// unfurlable translucent hindwings, compound eyes, and asymmetric dewdrop lantern.

export const meta = {
    id: 'giant_ladybug',
    name: 'Giant Ladybug',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'hinged_elytra', 'bioluminescent_lantern'],
    sceneTags: ['insect', 'ladybug', 'beetle', 'giant_bug', 'forest', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'scarlet_classic', options: ['scarlet_classic', 'golden_amber', 'emerald_jewel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.46, min: 1.24, max: 1.70, step: 0.08 },
        elytraOpen: { type: 'number', group: 'structure', default: 0.18, min: 0.0, max: 1.0, step: 0.05 },
        hasDewLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Scarlet Giant Ladybug', values: { colorway: 'scarlet_classic', accentColor: '', bodyLength: 1.46, elytraOpen: 0.18, hasDewLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Resting Beetle', values: { colorway: 'scarlet_classic', accentColor: '', bodyLength: 1.24, elytraOpen: 0.0, hasDewLantern: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Amber Empress', values: { colorway: 'golden_amber', accentColor: '', bodyLength: 1.70, elytraOpen: 0.85, hasDewLantern: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Bioluminescent Emerald', values: { colorway: 'emerald_jewel', accentColor: '#00E5FF', bodyLength: 1.50, elytraOpen: 0.45, hasDewLantern: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Takeoff Spread', values: { colorway: 'golden_amber', accentColor: '#FF9E2C', bodyLength: 1.40, elytraOpen: 0.95, hasDewLantern: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['giant_stag_beetle', 'leaf_forager_saddle', 'glowing_mushroom_cluster', 'dewdrop_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildMechanicalLeg, makeRoundedBox, makeBeveledExtrude, makeCurvedPatch,
        makeSmoothBlob, makeTaperedTube, makeLatheProfile, makeFaceted,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['scarlet_classic', 'golden_amber', 'emerald_jewel'], 'scarlet_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.24, 1.70, 1.46);
    const elytraOpen = clamp(options.elytraOpen, 0.0, 1.0, 0.18);
    const hasDewLantern = options.hasDewLantern !== undefined ? Boolean(options.hasDewLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, elytraOpen, hasDewLantern, nightMode, scale: S });

    const PALETTES = {
        scarlet_classic: { elytra: '#D62828', chitin: '#23262E', cream: '#FFF4DF', leather: '#6B4C2A', brass: '#D4A24C', wing: '#E8F4FA', eye: '#FF9E2C', glow: '#FF9E2C' },
        golden_amber: { elytra: '#E5951A', chitin: '#282220', cream: '#FFF6E5', leather: '#5A3A22', brass: '#E6B84C', wing: '#FFF3D6', eye: '#00E5FF', glow: '#FF9E2C' },
        emerald_jewel: { elytra: '#1F8A5B', chitin: '#1E252D', cream: '#E9F7EF', leather: '#4E3B2B', brass: '#D4A24C', wing: '#D8F5EE', eye: '#00E5FF', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.scarlet_classic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.44 * S,
        chestRy: 0.28 * S,
        hipY: 0.36 * S,
        headLen: 0.34 * S,
        headW: 0.32 * S,
        headH: 0.24 * S,
        elytraLen: bodyLength * 0.84 * S,
        elytraW: 0.54 * S,
        elytraOpen,
        hasDewLantern: hasDewLantern ? 1 : 0,
        frontZ: bodyLength * 0.24 * S,
        midZ: -0.02 * S,
        rearZ: -bodyLength * 0.26 * S
    });

    const matElytra = makeMat('mat_ladybug_elytra', 'primary_surface', {
        color: pal.elytra, roughness: 0.18, metalness: 0.08,
        clearcoat: 0.85, clearcoatRoughness: 0.12, microKind: 'scales'
    });
    const matChitin = makeMat('mat_ladybug_chitin', 'organic_skin', {
        color: pal.chitin, roughness: 0.38, metalness: 0.12, microKind: 'hide_wrinkle'
    });
    const matCream = makeMat('mat_ladybug_cream', 'secondary_trim', {
        color: pal.cream, roughness: 0.52, metalness: 0.02
    });
    const matLeather = makeMat('mat_ladybug_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matBrass = makeMat('mat_ladybug_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWing = makeMat('mat_ladybug_wing', 'glass_clear', {
        color: pal.wing, roughness: 0.12, metalness: 0.08,
        transparent: true, opacity: 0.50, depthWrite: false, side: THREE.DoubleSide
    });
    const matGlow = makeMat('mat_ladybug_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.scarlet_classic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ladybug_elytra) matByName.mat_ladybug_elytra.color.set(p.elytra);
        if (matByName.mat_ladybug_chitin) matByName.mat_ladybug_chitin.color.set(p.chitin);
        if (matByName.mat_ladybug_cream) matByName.mat_ladybug_cream.color.set(p.cream);
        if (matByName.mat_ladybug_leather) matByName.mat_ladybug_leather.color.set(p.leather);
        if (matByName.mat_ladybug_brass) matByName.mat_ladybug_brass.color.set(p.brass);
        if (matByName.mat_ladybug_wing) matByName.mat_ladybug_wing.color.set(p.wing);
        if (matByName.mat_ladybug_glow) {
            matByName.mat_ladybug_glow.color.set(g);
            setDayEmissive(matByName.mat_ladybug_glow, g, 0.25);
            setNightEmissive(matByName.mat_ladybug_glow, g, 1.55);
        }
    });

    const bodyPivot = markNamedPart(mountPivotAtLocal('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.96, 0.88, 0.04 * S, {
        dorsalRidge: 0.02, sternalKeel: 0.06, bellyFlat: 0.22
    });
    const abdomenMesh = markNamedPart(makeMesh('ladybug_abdomen', torsoSpec.makeTorsoGeo({ tubularSeg: 16, radialSeg: 14 }), matChitin));
    bodyPivot.add(abdomenMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.48);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.48);

    // Ventral sternite armor ribs along the underside
    for (let i = 0; i < 4; i++) {
        const zRib = L.halfL * (0.34 - i * 0.26);
        const sRib = torsoSpec.evalAtZ(zRib);
        const ribGeo = makeCurvedPatch(sRib.rx * 1.48, 0.11 * S, 0.016 * S, 1 / (sRib.rx * 1.15), 0, { segX: 6, segY: 2, oval: 0.85 });
        const ribMesh = makeMesh(`ladybug_sternite_${i + 1}`, ribGeo, matCream);
        ribMesh.rotation.x = Math.PI * 0.5;
        ribMesh.position.set(0, sRib.botY + 0.004 * S, zRib);
        bodyPivot.add(ribMesh);
        ribGeo.dispose();
    }

    // Pronotum thoracic collar shield + iconic cream cheek patches
    const pronotumGeo = makeSmoothBlob(0.28 * S, { wSeg: 14, hSeg: 10, scaleX: 1.38, scaleY: 0.68, scaleZ: 0.86, amp: 0.015 });
    const pronotumMesh = markNamedPart(makeMesh('ladybug_pronotum', pronotumGeo, matChitin));
    pronotumMesh.position.set(0, sFront.cy + 0.12 * S, L.halfL * 0.56);
    pronotumMesh.rotation.x = 0.26;
    bodyPivot.add(pronotumMesh);
    pronotumGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheekGeo = makeSmoothBlob(0.095 * S, { wSeg: 10, hSeg: 8, scaleX: 0.85, scaleY: 0.42, scaleZ: 1.12 });
        const cheekMesh = makeMesh(`ladybug_pronotum_mark_${side}`, cheekGeo, matCream);
        cheekMesh.position.set(sgn * 0.25 * S, sFront.cy + 0.14 * S, L.halfL * 0.60);
        cheekMesh.rotation.set(0.24, sgn * 0.34, -sgn * 0.42);
        bodyPivot.add(cheekMesh);
        cheekGeo.dispose();
    }

    // Scutellum triangular crest between pronotum and elytra hinge seam
    const scutPts = [[0, 0.08 * S], [-0.075 * S, -0.06 * S], [0.075 * S, -0.06 * S]];
    const scutGeo = makeBeveledExtrude(scutPts, 0.032 * S, 0.008 * S, { axis: 'y', cornerRadius: 0.015 * S, bevelSegments: 2 });
    const scutMesh = makeMesh('ladybug_scutellum', scutGeo, matChitin);
    scutMesh.position.set(0, sFront.topY + 0.045 * S, L.halfL * 0.40);
    scutMesh.rotation.x = 0.18;
    bodyPivot.add(scutMesh);
    scutGeo.dispose();

    // Hinged split elytra wing-shells with sculpted glossy black spots
    const spotLayouts = [
        { x: 0.18, y: 0.04, z: -0.22, r: 0.092, rx: -0.08, rz: -0.30 },
        { x: 0.30, y: -0.05, z: -0.46, r: 0.105, rx: -0.24, rz: -0.52 },
        { x: 0.16, y: -0.14, z: -0.68, r: 0.086, rx: -0.48, rz: -0.28 }
    ];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const elytraPivot = markNamedPart(mountPivotAtLocal(`elytra_${side}_pivot`, bodyPivot, [
            sgn * 0.04 * S, sFront.topY + 0.05 * S, L.halfL * 0.38
        ], {
            role: 'wing_shell', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-58, 5], y: [-52, 52], z: [-45, 45] }
        }));

        const elytraOffset = makeOffsetGroup(elytraPivot, `elytra_${side}_offset`, {
            rot: [-L.elytraOpen * 0.56, sgn * L.elytraOpen * 0.52, sgn * L.elytraOpen * 0.36]
        });

        const shellGeo = makeCurvedPatch(L.elytraW, L.elytraLen, 0.038 * S, 1.38 / S, 1.08 / S, { segX: 10, segY: 12, oval: 0.78 });
        const shellMesh = markNamedPart(makeMesh(`ladybug_elytron_${side}`, shellGeo, matElytra));
        shellMesh.rotation.set(-Math.PI * 0.5 - 0.14, 0, -sgn * 0.42);
        shellMesh.position.set(sgn * 0.21 * S, -0.03 * S, -L.elytraLen * 0.45);
        elytraOffset.add(shellMesh);
        shellGeo.dispose();

        // Outer beveled chitin rim edging along the elytron skirt
        const rimPts = [
            [sgn * 0.06 * S, -0.02 * S, -0.04 * S],
            [sgn * 0.40 * S, -0.14 * S, -L.elytraLen * 0.26],
            [sgn * 0.41 * S, -0.20 * S, -L.elytraLen * 0.60],
            [sgn * 0.10 * S, -0.26 * S, -L.elytraLen * 0.88]
        ];
        const rimGeo = makeTaperedTube(rimPts, [0.016 * S, 0.020 * S, 0.018 * S, 0.012 * S], 12, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] });
        elytraOffset.add(makeMesh(`ladybug_elytron_rim_${side}`, rimGeo, matChitin));
        rimGeo.dispose();

        // 3 raised glossy spots per elytron (6 spots + scutellum = 7-spot ladybug)
        for (let si = 0; si < spotLayouts.length; si++) {
            const sp = spotLayouts[si];
            const rSpot = sp.r * S;
            const spotGeo = makeSmoothBlob(rSpot, { wSeg: 10, hSeg: 8, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.06 });
            const spotMesh = makeMesh(`ladybug_spot_${side}_${si + 1}`, spotGeo, matChitin);
            spotMesh.position.set(sgn * sp.x * S, sp.y * S, sp.z * L.elytraLen);
            spotMesh.rotation.set(sp.rx, 0, sgn * sp.rz);
            elytraOffset.add(spotMesh);
            spotGeo.dispose();

            if (nightMode) {
                const ringGeo = makeLatheProfile([
                    [rSpot * 0.82, 0], [rSpot * 1.06, 0.008 * S], [rSpot * 1.06, 0.016 * S], [rSpot * 0.82, 0.016 * S]
                ], 14);
                const ringMesh = makeMesh(`ladybug_spot_glow_${side}_${si + 1}`, ringGeo, matGlow, false);
                ringMesh.position.set(sgn * sp.x * S, sp.y * S - 0.004 * S, sp.z * L.elytraLen);
                ringMesh.rotation.set(sp.rx, 0, sgn * sp.rz);
                elytraOffset.add(ringMesh);
                ringGeo.dispose();
            }
        }

        // Translucent veined hindwings unfurl when elytraOpen > 0.05
        if (L.elytraOpen > 0.05) {
            const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${side}_pivot`, bodyPivot, [
                sgn * 0.12 * S, sFront.topY - 0.01 * S, L.halfL * 0.28
            ], {
                role: 'wing_flap', order: 'YXZ', axes: ['y', 'z'],
                limitsDeg: { y: [-45, 45], z: [-45, 45] }
            }));
            const spread = clamp((L.elytraOpen - 0.05) / 0.95, 0.05, 1.0, 0.2);
            const wingOffset = makeOffsetGroup(wingPivot, `wing_${side}_offset`, {
                rot: [0.06, sgn * (0.28 + spread * 0.86), sgn * (0.12 + spread * 0.26)]
            });
            const wLen = L.elytraLen * (0.68 + spread * 0.42);
            const wChord = 0.26 * S * (0.75 + spread * 0.35);
            const wingPts = [
                [0, 0],
                [sgn * wLen * 0.35, -wChord * 0.18],
                [sgn * wLen * 0.78, -wChord * 0.12],
                [sgn * wLen, -wChord * 0.46],
                [sgn * wLen * 0.82, -wChord * 0.96],
                [sgn * wLen * 0.36, -wChord * 1.05],
                [sgn * wLen * 0.08, -wChord * 0.58]
            ];
            const wingGeo = makeBeveledExtrude(wingPts, 0.006 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.025 * S, bevelSegments: 1 });
            const wingMesh = makeMesh(`ladybug_hindwing_${side}`, wingGeo, matWing, false);
            wingMesh.receiveShadow = false;
            wingOffset.add(wingMesh);
            wingGeo.dispose();

            // Leading-edge chitin spar & secondary vein
            const sparGeo = makeTaperedTube([
                [0, 0.004 * S, 0], [sgn * wLen * 0.48, 0.006 * S, -wChord * 0.16], [sgn * wLen * 0.92, 0.004 * S, -wChord * 0.42]
            ], [0.012 * S, 0.009 * S, 0.005 * S], 8, 6);
            wingOffset.add(makeMesh(`ladybug_wing_spar_${side}`, sparGeo, matChitin));
            sparGeo.dispose();

            const veinGeo = makeTaperedTube([
                [sgn * wLen * 0.12, 0.003 * S, -wChord * 0.18], [sgn * wLen * 0.52, 0.004 * S, -wChord * 0.58], [sgn * wLen * 0.78, 0.003 * S, -wChord * 0.84]
            ], [0.008 * S, 0.006 * S, 0.004 * S], 8, 5);
            wingOffset.add(makeMesh(`ladybug_wing_vein_${side}`, veinGeo, matChitin));
            veinGeo.dispose();
        }
    }

    // Chitinous head with compound eyes, mandibles, and articulated clubbed antennae
    const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', bodyPivot, [0, sFront.cy - 0.01 * S, L.halfL * 0.84], {
        role: 'head_look', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 26], y: [-38, 38], z: [-18, 18] }
    }));
    const headSpec = {
        headProfile: 'arthropod_insect', headLen: L.headLen,
        craniumW: L.headW, craniumH: L.headH,
        snoutW: L.headW * 0.60, snoutH: L.headH * 0.54, snoutDrop: 0.02 * S
    };
    const headMesh = markNamedPart(makeMesh('ladybug_head', makeCreatureHeadLoft(headSpec), matChitin));
    headPivot.add(headMesh);
    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matChitin, primary: matChitin, trim: matCream, horn: matBrass
    }, { archetypeRole: 'arthropod_insect', irisColor: pal.eye });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const antPivot = markNamedPart(mountPivotAtLocal(`antenna_${side}_pivot`, headPivot, [
            sgn * 0.075 * S, 0.065 * S, L.headLen * 0.54
        ], {
            role: 'antenna_feel', order: 'YXZ', axes: ['x', 'y'],
            limitsDeg: { x: [-30, 35], y: [-35, 35] }
        }));
        const antPts = [
            [0, 0, 0],
            [sgn * 0.07 * S, 0.06 * S, 0.11 * S],
            [sgn * 0.16 * S, 0.08 * S, 0.21 * S],
            [sgn * 0.22 * S, 0.04 * S, 0.28 * S]
        ];
        const antGeo = makeTaperedTube(antPts, [0.014 * S, 0.011 * S, 0.010 * S, 0.012 * S], 10, 6);
        antPivot.add(makeMesh(`ladybug_antenna_${side}`, antGeo, matChitin));
        antGeo.dispose();

        const rClub = 0.028 * S;
        const clubGeo = makeSmoothBlob(rClub, { wSeg: 10, hSeg: 8, scaleX: 1.0, scaleY: 0.9, scaleZ: 1.25 });
        const clubMesh = makeMesh(`ladybug_antenna_club_${side}`, clubGeo, matGlow, false);
        clubMesh.position.set(sgn * 0.23 * S, 0.038 * S, 0.29 * S);
        antPivot.add(clubMesh);
        clubGeo.dispose();
    }

    // 6 Articulated Multiped Insect Legs (3 pairs: l1..3, r1..3) planted cleanly on y = 0
    const legSpecs = [
        { idx: 1, z: L.frontZ, yawBase: 36, kneeOut: 0.24, footOut: 0.36, kneeZOff: 0.14, footZOff: 0.24 },
        { idx: 2, z: L.midZ, yawBase: 0, kneeOut: 0.28, footOut: 0.42, kneeZOff: 0.0, footZOff: -0.02 },
        { idx: 3, z: L.rearZ, yawBase: -34, kneeOut: 0.25, footOut: 0.38, kneeZOff: -0.15, footZOff: -0.26 }
    ];
    let frontLegLen = 0;
    let rearLegLen = 0;

    for (const ls of legSpecs) {
        const sLeg = torsoSpec.evalAtZ(ls.z);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const prefix = `leg_${side}${ls.idx}`;
            const coxaPos = [sgn * (sLeg.rx * 0.80), sLeg.cy - sLeg.ry * 0.34, ls.z];
            const kneePos = [sgn * (sLeg.rx + ls.kneeOut * S), sLeg.cy + 0.06 * S, ls.z + ls.kneeZOff * S];
            const footPos = [sgn * (sLeg.rx + ls.footOut * S), -L.hipY + 0.036 * S, ls.z + ls.footZOff * S];

            const leg = buildMechanicalLeg(prefix, bodyPivot, {
                coxaPos, kneePos, footPos,
                yawDeg: sgn * ls.yawBase,
                includeFemurPivot: true,
                includeAnklePivot: false,
                coxaLimitsDeg: { y: [-28, 28], z: [-18, 18] },
                femurLimitsDeg: { x: [-35, 35] },
                kneeLimitsDeg: { x: [-55, 45] }
            });
            if (side === 'l' && ls.idx === 1) frontLegLen = leg.legLength;
            if (side === 'l' && ls.idx === 3) rearLegLen = leg.legLength;

            const rCoxa = 0.046 * S;
            const coxaGeo = makeSmoothBlob(rCoxa, { wSeg: 8, hSeg: 6, scaleX: 1.15, scaleY: 0.9, scaleZ: 1.0 });
            leg.coxaPivot.add(makeMesh(`${prefix}_coxa_cap`, coxaGeo, matChitin));
            coxaGeo.dispose();

            makeStrutBetween(`${prefix}_femur`, [0, 0, 0], leg.femurEndLocal, [0.044 * S, 0.034 * S], matChitin, {
                embed: 0.014 * S, radialSeg: 8, parent: leg.femurHost
            });
            const kneeCapGeo = makeSmoothBlob(0.038 * S, { wSeg: 8, hSeg: 6 });
            const kneeCap = makeMesh(`${prefix}_knee_cap`, kneeCapGeo, matBrass);
            kneeCap.position.set(...leg.femurEndLocal);
            leg.femurHost.add(kneeCap);
            kneeCapGeo.dispose();

            makeStrutBetween(`${prefix}_tibia`, [0, 0, 0], leg.footEndLocal, [0.032 * S, 0.020 * S], matChitin, {
                embed: 0.012 * S, radialSeg: 8, parent: leg.kneePivot
            });

            const footGeo = makeRoundedBox(0.062 * S, 0.042 * S, 0.095 * S, 0.018 * S, 1, 2.5);
            const footMesh = makeMesh(`${prefix}_tarsus`, footGeo, matChitin);
            footMesh.position.set(leg.footEndLocal[0], leg.footEndLocal[1] - 0.014 * S, leg.footEndLocal[2] + 0.015 * S);
            leg.kneePivot.add(footMesh);
            footGeo.dispose();
        }
    }

    // Hero Asymmetric Accent: Forager vine-leather harness + glowing Dewdrop Lantern (right) + leaf pouch (left)
    if (hasDewLantern) {
        const strapPts = [];
        for (let i = 0; i <= 12; i++) {
            const ang = -Math.PI * 0.62 + (i / 12) * Math.PI * 1.24;
            strapPts.push(torsoSpec.evalSurfaceAt(L.halfL * 0.50, ang, 0.014 * S));
        }
        const strapGeo = makeTaperedTube(strapPts, 0.022 * S, 16, 6, { profile: 'strap', aspect: 0.45 });
        bodyPivot.add(markNamedPart(makeMesh('ladybug_harness_strap', strapGeo, matLeather)));
        strapGeo.dispose();

        // Asymmetric right-flank Dewdrop Lantern on brass hook bracket
        const bracketBase = [-0.30 * S, sFront.cy + 0.16 * S, L.halfL * 0.54];
        const bracketTip = [-0.46 * S, sFront.cy + 0.22 * S, L.halfL * 0.64];
        makeStrutBetween('ladybug_lantern_bracket', bracketBase, bracketTip, [0.014 * S, 0.011 * S], matBrass, {
            embed: 0.018 * S, radialSeg: 6, parent: bodyPivot
        });

        const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', bodyPivot, bracketTip, {
            role: 'lantern_sway', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: [-25, 25] }
        }));
        const capGeo = makeLatheProfile([[0, 0], [0.055 * S, -0.025 * S], [0.062 * S, -0.042 * S], [0, -0.042 * S]], 12);
        lanternPivot.add(makeMesh('ladybug_lantern_cap', capGeo, matBrass));
        capGeo.dispose();

        const rLantern = 0.058 * S;
        const dewGeo = makeFaceted(new THREE.OctahedronGeometry(rLantern, 1));
        const dewMesh = makeMesh('ladybug_dewdrop_core', dewGeo, matGlow, false);
        dewMesh.position.set(0, -0.10 * S, 0);
        dewMesh.scale.set(0.92, 1.22, 0.92);
        lanternPivot.add(dewMesh);

        const baseGeo = makeLatheProfile([[0, -0.165 * S], [0.046 * S, -0.155 * S], [0.032 * S, -0.185 * S], [0, -0.195 * S]], 10);
        lanternPivot.add(makeMesh('ladybug_lantern_finial', baseGeo, matBrass));
        baseGeo.dispose();

        // Complementary left-side mini leaf pouch
        const pouchGeo = makeRoundedBox(0.11 * S, 0.13 * S, 0.14 * S, 0.032 * S, 2, 2.4);
        const pouchMesh = makeMesh('ladybug_leaf_pouch_l', pouchGeo, matLeather);
        pouchMesh.position.set(0.32 * S, sFront.cy + 0.06 * S, L.halfL * 0.52);
        pouchMesh.rotation.set(0.12, 0.22, -0.28);
        bodyPivot.add(pouchMesh);
        pouchGeo.dispose();
    }

    // Standard Sockets & Colliders
    addSocket('rider_seat', bodyPivot, [0, sMid.topY + 0.095 * S, L.halfL * 0.16], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headPivot, [0, L.headH * 0.56, L.headLen * 0.24], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.04 * S, L.headLen * 0.80], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_ladybug_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'creature' });
    addAutoCollider(headPivot, { name: 'col_ladybug_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    const avgLegLen = (frontLegLen + rearLegLen) * 0.5 || L.hipY;

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(avgLegLen.toFixed(4)),
            frontLegLength: Number((frontLegLen || avgLegLen).toFixed(4)),
            rearLegLength: Number((rearLegLen || avgLegLen).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            stridePhaseCount: 6
        }
    });
}