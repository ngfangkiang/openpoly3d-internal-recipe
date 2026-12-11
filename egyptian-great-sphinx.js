// Asset: egyptian_great_sphinx | Pack: ancient_egypt | OpenPoly3D V1.0 Recipe
// Iconic Great Sphinx of Giza miniature diorama with Nemes headdress, Dream Stele, and lotus braziers.
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'egyptian_great_sphinx',
    name: 'Ancient Egyptian Great Sphinx',
    pack: 'ancient_egypt',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['monument_landmark', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['sphinx', 'egypt', 'ancient_egypt', 'monument', 'statue', 'desert', 'sandstone', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'giza_sandstone', options: ['giza_sandstone', 'royal_lapis', 'obsidian_temple'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        monumentLength: { type: 'number', group: 'proportion', default: 5.2, min: 4.4, max: 6.0, step: 0.4 },
        hasSteleAndBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Giza Sandstone Sphinx', values: { colorway: 'giza_sandstone', accentColor: '', monumentLength: 5.2, hasSteleAndBraziers: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Weathered Shrine Sphinx', values: { colorway: 'giza_sandstone', accentColor: '', monumentLength: 4.4, hasSteleAndBraziers: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Royal Lapis Sphinx', values: { colorway: 'royal_lapis', accentColor: '', monumentLength: 6.0, hasSteleAndBraziers: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Torchlit Obsidian Temple', values: { colorway: 'obsidian_temple', accentColor: '#FF9E2C', monumentLength: 5.6, hasSteleAndBraziers: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare Desert Colossal', values: { colorway: 'royal_lapis', accentColor: '#00E5FF', monumentLength: 4.8, hasSteleAndBraziers: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['egyptian_step_pyramid', 'ancient_egypt_obelisk', 'desert_oasis_palms', 'pharaoh_sarcophagus_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeSmoothBlob, makeVinylHead,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['giza_sandstone', 'royal_lapis', 'obsidian_temple'], 'giza_sandstone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const monumentLength = clamp(options.monumentLength, 4.4, 6.0, 5.2);
    const hasSteleAndBraziers = options.hasSteleAndBraziers !== undefined ? Boolean(options.hasSteleAndBraziers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, monumentLength, hasSteleAndBraziers, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        giza_sandstone: {
            stone: '#D8B47C', stoneDark: '#B38B56', sand: '#E6CA94',
            lapis: '#234C8A', gold: '#DDA944', stele: '#7D6857',
            kohl: '#2A2F38', terracotta: '#B85D3B', glow: '#FF9E2C'
        },
        royal_lapis: {
            stone: '#E5CCA0', stoneDark: '#BE9B64', sand: '#EBD3A2',
            lapis: '#1D56A8', gold: '#E8B84B', stele: '#5E5B68',
            kohl: '#232833', terracotta: '#C06742', glow: '#00E5FF'
        },
        obsidian_temple: {
            stone: '#505664', stoneDark: '#363B47', sand: '#C4A676',
            lapis: '#1F6A8C', gold: '#D8A23C', stele: '#3D424E',
            kohl: '#1A1E26', terracotta: '#9E4D36', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.giza_sandstone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthW = 3.70 * S;
    const plinthH = 0.28 * S;
    const plinthD = (monumentLength + 1.35) * S;
    const stepH = 0.22 * S;
    const deckY = plinthH + stepH - 0.02 * S;
    const bodyLen = monumentLength * 0.56 * S;
    const bodyZ = -0.38 * S;
    const bodyW = 1.62 * S;
    const bodyH = 1.34 * S;
    const pawLen = monumentLength * 0.36 * S;
    const pawStartZ = bodyZ + bodyLen * 0.42;
    const pawEndZ = pawStartZ + pawLen;
    const pawOffsetX = 0.64 * S;
    const headH = 1.08 * S;
    const headZ = bodyZ + bodyLen * 0.40;
    const headCenterY = deckY + bodyH + 0.66 * S;

    const L = strictLayout({
        S, plinthW, plinthH, plinthD, stepH, deckY,
        bodyLen, bodyZ, bodyW, bodyH,
        pawLen, pawStartZ, pawEndZ, pawOffsetX,
        headH, headZ, headCenterY,
        hasSteleAndBraziers: hasSteleAndBraziers ? 1 : 0
    });

    const matStone = makeMat('mat_sphinx_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microKind: roleProfile.primaryMicroKind || 'stone', weathering: 'subtle'
    });
    const matStoneDark = makeMat('mat_sphinx_stone_dark', 'secondary_trim', {
        color: pal.stoneDark, roughness: 0.85, metalness: 0.03,
        microKind: 'stone', weathering: 'subtle'
    });
    const matSand = makeMat('mat_sphinx_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.91, metalness: 0.01,
        microKind: 'stone'
    });
    const matLapis = makeMat('mat_sphinx_lapis', 'primary_surface', {
        color: pal.lapis, roughness: 0.42, metalness: 0.08
    });
    const matGold = makeMat('mat_sphinx_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matStele = makeMat('mat_sphinx_stele', 'stone_mineral', {
        color: pal.stele, roughness: 0.78, metalness: 0.04, microKind: 'stone'
    });
    const matKohl = makeMat('mat_sphinx_kohl', 'secondary_trim', {
        color: pal.kohl, roughness: 0.15, metalness: 0.14
    });
    const matTerracotta = makeMat('mat_sphinx_terracotta', 'primary_surface', {
        color: pal.terracotta, roughness: 0.80, metalness: 0.02
    });
    const matGlow = makeMat('mat_sphinx_brazier_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.giza_sandstone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sphinx_stone) matByName.mat_sphinx_stone.color.set(p.stone);
        if (matByName.mat_sphinx_stone_dark) matByName.mat_sphinx_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_sphinx_sand) matByName.mat_sphinx_sand.color.set(p.sand);
        if (matByName.mat_sphinx_lapis) matByName.mat_sphinx_lapis.color.set(p.lapis);
        if (matByName.mat_sphinx_gold) matByName.mat_sphinx_gold.color.set(p.gold);
        if (matByName.mat_sphinx_stele) matByName.mat_sphinx_stele.color.set(p.stele);
        if (matByName.mat_sphinx_kohl) matByName.mat_sphinx_kohl.color.set(p.kohl);
        if (matByName.mat_sphinx_terracotta) matByName.mat_sphinx_terracotta.color.set(p.terracotta);
        if (matByName.mat_sphinx_brazier_glow) {
            matByName.mat_sphinx_brazier_glow.color.set(g);
            setDayEmissive(matByName.mat_sphinx_brazier_glow, g, 0.24);
            setNightEmissive(matByName.mat_sphinx_brazier_glow, g, 1.55);
        }
    });

    // 1. Stepped Sandstone Diorama Plinth & Foundation Deck
    const plinth = markNamedPart(makeMesh(
        'sphinx_desert_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.35, 0.96),
        matSand
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const stepSlab = markNamedPart(makeMesh(
        'sphinx_foundation_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.56 * S, L.stepH, L.plinthD - 0.64 * S, 0.05 * S, 2, 2.45, 0.95)),
        matStoneDark
    ));
    stepSlab.position.set(0, L.plinthH + L.stepH * 0.5 - 0.02 * S, -0.04 * S);
    animGroup.add(stepSlab);

    // 3 Grounded Desert Sand Drifts clamped inside plinth bounds
    const driftSpecs = [
        [1, L.plinthW * 0.34, L.plinthD * 0.14, 0.44 * S, 1.35, 0.42, 1.55],
        [2, -L.plinthW * 0.33, -L.plinthD * 0.18, 0.46 * S, 1.40, 0.45, 1.45],
        [3, 0.12 * S, -L.plinthD * 0.38, 0.40 * S, 1.65, 0.38, 0.95]
    ];
    for (const [di, dx, dz, rDrift, sx, sy, sz] of driftSpecs) {
        const driftGeo = makeSmoothBlob(rDrift, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 40 + di });
        const drift = makeMesh(`sphinx_sand_drift_${di}`, driftGeo, matSand);
        drift.position.set(dx, L.plinthH + 0.06 * S, dz);
        animGroup.add(drift);
    }

    // 2. Recumbent Lion Body (Lofted Sculpted Torso + Stepped Limestone Courses)
    const bodyBaseY = L.deckY - 0.04 * S;
    const torsoPath = [
        [0, bodyBaseY + L.bodyH * 0.42, L.bodyZ - L.bodyLen * 0.52],
        [0, bodyBaseY + L.bodyH * 0.48, L.bodyZ - L.bodyLen * 0.22],
        [0, bodyBaseY + L.bodyH * 0.45, L.bodyZ + L.bodyLen * 0.10],
        [0, bodyBaseY + L.bodyH * 0.56, L.bodyZ + L.bodyLen * 0.48]
    ];
    const torsoStations = [
        { t: 0.00, profile: 'rect', scaleX: L.bodyW * 0.38, scaleY: L.bodyH * 0.36 },
        { t: 0.24, profile: 'rect', scaleX: L.bodyW * 0.52, scaleY: L.bodyH * 0.48 },
        { t: 0.58, profile: 'rect', scaleX: L.bodyW * 0.47, scaleY: L.bodyH * 0.44 },
        { t: 0.86, profile: 'rect', scaleX: L.bodyW * 0.54, scaleY: L.bodyH * 0.54 },
        { t: 1.00, profile: 'rect', scaleX: L.bodyW * 0.42, scaleY: L.bodyH * 0.42 }
    ];
    const lionTorso = markNamedPart(makeMesh(
        'sphinx_lion_torso',
        makeLoftSurface(torsoPath, torsoStations, {
            tubularSeg: 16, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
        }),
        matStone
    ));
    animGroup.add(lionTorso);

    // Carved Limestone Masonry Courses along Back & Flanks (4-view architectural strata)
    for (let ci = 0; ci < 3; ci++) {
        const cw = L.bodyW * (1.06 - ci * 0.08);
        const cd = L.bodyLen * (0.86 - ci * 0.07);
        const ch = 0.20 * S;
        const course = makeMesh(
            `sphinx_masonry_course_${ci + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(cw, ch, cd, 0.035 * S, 2, 2.45)),
            ci % 2 === 0 ? matStoneDark : matStone
        );
        course.position.set(0, bodyBaseY + 0.16 * S + ci * 0.24 * S, L.bodyZ - 0.04 * S);
        animGroup.add(course);
    }

    // Sculpted Dorsal Spine Saddle Ridge (Top-down & Back-3/4 Polish)
    const backRidge = makeMesh(
        'sphinx_back_ridge',
        makeRoundedBox(L.bodyW * 0.62, 0.22 * S, L.bodyLen * 0.68, 0.06 * S, 2, 2.35, 0.90),
        matStone
    );
    backRidge.position.set(0, bodyBaseY + L.bodyH * 0.88, L.bodyZ - 0.08 * S);
    animGroup.add(backRidge);

    // Sculpted Broad Chest Apron
    const chestApron = makeMesh(
        'sphinx_chest_apron',
        makeRoundedBox(L.bodyW * 0.84, L.bodyH * 0.82, 0.66 * S, 0.14 * S, 2, 2.35, 0.92),
        matStone
    );
    chestApron.position.set(0, bodyBaseY + L.bodyH * 0.56, L.bodyZ + L.bodyLen * 0.36);
    animGroup.add(chestApron);

    // 3. Recumbent Rear Haunches & Folded Hind Paws
    const haunchGeo = makeRoundedBox(0.56 * S, 0.86 * S, 1.18 * S, 0.16 * S, 2, 2.35, 0.88);
    const hindFootGeo = makeRoundedBox(0.46 * S, 0.28 * S, 0.72 * S, 0.09 * S, 2, 2.40);
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const haunch = markNamedPart(makeMesh(`sphinx_haunch_${side}`, haunchGeo, matStone));
        haunch.position.set(sgn * (L.bodyW * 0.44), bodyBaseY + 0.44 * S, L.bodyZ - L.bodyLen * 0.26);
        haunch.rotation.y = sgn * -0.10;
        animGroup.add(haunch);

        const hindFoot = makeMesh(`sphinx_hind_paw_${side}`, hindFootGeo, matStoneDark);
        hindFoot.position.set(sgn * (L.bodyW * 0.54), bodyBaseY + 0.16 * S, L.bodyZ - L.bodyLen * 0.02);
        hindFoot.rotation.y = sgn * 0.08;
        animGroup.add(hindFoot);
    }
    haunchGeo.dispose();
    hindFootGeo.dispose();

    // Curled Lion Tail wrapping around Right (-X) Haunch (Hero Back-3/4 Asymmetric Accent)
    const tailPts = [
        [0, bodyBaseY + 0.56 * S, L.bodyZ - L.bodyLen * 0.48],
        [-0.38 * S, bodyBaseY + 0.38 * S, L.bodyZ - L.bodyLen * 0.58],
        [-L.bodyW * 0.58, bodyBaseY + 0.20 * S, L.bodyZ - L.bodyLen * 0.42],
        [-L.bodyW * 0.64, bodyBaseY + 0.16 * S, L.bodyZ - L.bodyLen * 0.12],
        [-L.bodyW * 0.58, bodyBaseY + 0.18 * S, L.bodyZ + L.bodyLen * 0.08]
    ];
    const lionTail = markNamedPart(makeMesh(
        'sphinx_lion_tail',
        makeTaperedTube(tailPts, [0.13 * S, 0.11 * S, 0.10 * S, 0.09 * S, 0.075 * S], 16, 10, { capEnds: true }),
        matStoneDark
    ));
    animGroup.add(lionTail);

    const tailTuft = makeMesh(
        'sphinx_tail_tuft',
        makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.45, seed: 19 }),
        matStone
    );
    tailTuft.position.set(-L.bodyW * 0.56, bodyBaseY + 0.18 * S, L.bodyZ + L.bodyLen * 0.14);
    animGroup.add(tailTuft);

    // 4. Extended Monumental Forelegs & Lion Paws (+Z)
    const shoulderGeo = makeRoundedBox(0.54 * S, 0.78 * S, 0.68 * S, 0.14 * S, 2, 2.35, 0.90);
    const forearmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.36 * S, L.pawLen, 0.08 * S, 2, 2.40, 0.94));
    const pawPadGeo = makeRoundedBox(0.56 * S, 0.28 * S, 0.52 * S, 0.10 * S, 2, 2.35);
    const toeGeo = makeRoundedBox(0.15 * S, 0.20 * S, 0.26 * S, 0.06 * S, 2, 2.35);
    const pawBandGeo = makeRoundedBox(0.50 * S, 0.39 * S, 0.14 * S, 0.025 * S, 1, 2.5);

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const px = sgn * L.pawOffsetX;
        const shoulder = makeMesh(`sphinx_shoulder_${side}`, shoulderGeo, matStone);
        shoulder.position.set(px * 0.92, bodyBaseY + 0.54 * S, L.pawStartZ - 0.14 * S);
        animGroup.add(shoulder);

        const forearm = markNamedPart(makeMesh(`sphinx_forearm_${side}`, forearmGeo, matStone));
        forearm.position.set(px, bodyBaseY + 0.20 * S, L.pawStartZ + L.pawLen * 0.5 - 0.12 * S);
        animGroup.add(forearm);

        const wristBand = makeMesh(`sphinx_wrist_band_${side}`, pawBandGeo, matGold);
        wristBand.position.set(px, bodyBaseY + 0.21 * S, L.pawEndZ - 0.42 * S);
        animGroup.add(wristBand);

        const pawPad = markNamedPart(makeMesh(`sphinx_paw_${side}`, pawPadGeo, matStoneDark));
        pawPad.position.set(px, bodyBaseY + 0.16 * S, L.pawEndZ - 0.16 * S);
        animGroup.add(pawPad);

        for (let ti = -1; ti <= 1; ti++) {
            const toe = makeMesh(`sphinx_paw_toe_${side}_${ti + 2}`, toeGeo, matStone);
            toe.position.set(px + ti * 0.16 * S, bodyBaseY + 0.12 * S, L.pawEndZ + 0.06 * S - Math.abs(ti) * 0.03 * S);
            animGroup.add(toe);
        }
    }
    shoulderGeo.dispose(); forearmGeo.dispose(); pawPadGeo.dispose(); toeGeo.dispose(); pawBandGeo.dispose();

    // 5. Pharaoh Neck, Broad Usekh Collar, Nemes Headdress & Royal Face
    const neckBaseY = bodyBaseY + L.bodyH * 0.82;
    const neckPts = [
        [0, 0],
        [0.42 * S, 0],
        [0.36 * S, 0.22 * S],
        [0.32 * S, 0.46 * S],
        [0, 0.46 * S]
    ];
    const pharaohNeck = makeMesh('sphinx_pharaoh_neck', makeLatheProfile(neckPts, 16), matStone);
    pharaohNeck.position.set(0, neckBaseY, L.headZ - 0.04 * S);
    animGroup.add(pharaohNeck);

    // Ceremonial Usekh Collar (Layered Gold & Lapis Tiers)
    const collarOuterPts = [
        [0, 0], [0.72 * S, 0], [0.70 * S, 0.10 * S], [0.46 * S, 0.24 * S], [0, 0.24 * S]
    ];
    const collarGold = markNamedPart(makeMesh('sphinx_usekh_collar_gold', makeLatheProfile(collarOuterPts, 18), matGold));
    collarGold.position.set(0, neckBaseY - 0.04 * S, L.headZ + 0.02 * S);
    collarGold.scale.set(1.04, 1.0, 0.92);
    animGroup.add(collarGold);

    const collarInnerPts = [
        [0, 0], [0.60 * S, 0], [0.58 * S, 0.09 * S], [0.40 * S, 0.20 * S], [0, 0.20 * S]
    ];
    const collarLapis = makeMesh('sphinx_usekh_collar_lapis', makeLatheProfile(collarInnerPts, 18), matLapis);
    collarLapis.position.set(0, neckBaseY + 0.05 * S, L.headZ + 0.03 * S);
    collarLapis.scale.set(1.02, 1.0, 0.90);
    animGroup.add(collarLapis);

    // Royal Pharaoh Head (Vinyl Chibi Sculpted Head + Serene Egyptian Features)
    const headMesh = markNamedPart(makeMesh('sphinx_pharaoh_head', makeVinylHead(L.headH, 20), matStone));
    headMesh.position.set(0, L.headCenterY, L.headZ);
    animGroup.add(headMesh);

    const browBar = makeMesh('sphinx_brow_ridge', makeRoundedBox(0.56 * S, 0.08 * S, 0.16 * S, 0.03 * S, 2, 2.4), matStoneDark);
    browBar.position.set(0, L.headCenterY + 0.13 * S, L.headZ + 0.41 * S);
    animGroup.add(browBar);

    const eyeGeo = makeRoundedBox(0.18 * S, 0.085 * S, 0.07 * S, 0.03 * S, 2, 2.4);
    const linerGeo = makeRoundedBox(0.24 * S, 0.032 * S, 0.06 * S, 0.012 * S, 1, 2.5);
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const eye = makeMesh(`sphinx_eye_${side}`, eyeGeo, matKohl);
        eye.position.set(sgn * 0.17 * S, L.headCenterY + 0.04 * S, L.headZ + 0.44 * S);
        eye.rotation.y = sgn * 0.22;
        animGroup.add(eye);

        const liner = makeMesh(`sphinx_kohl_liner_${side}`, linerGeo, matLapis);
        liner.position.set(sgn * 0.19 * S, L.headCenterY + 0.08 * S, L.headZ + 0.43 * S);
        liner.rotation.set(0, sgn * 0.24, sgn * -0.10);
        animGroup.add(liner);
    }
    eyeGeo.dispose(); linerGeo.dispose();

    // Sculpted Nose & Serene Lips
    const nose = makeMesh('sphinx_nose', makeFaceted(makeRoundedBox(0.13 * S, 0.19 * S, 0.14 * S, 0.03 * S, 1, 2.5, 0.82)), matStoneDark);
    nose.position.set(0, L.headCenterY - 0.06 * S, L.headZ + 0.48 * S);
    animGroup.add(nose);

    const lips = makeMesh('sphinx_lips', makeRoundedBox(0.26 * S, 0.07 * S, 0.10 * S, 0.03 * S, 2, 2.35), matStoneDark);
    lips.position.set(0, L.headCenterY - 0.23 * S, L.headZ + 0.44 * S);
    animGroup.add(lips);

    // Ceremonial Braided Royal Beard
    const beardPts = [
        [0, L.headCenterY - 0.38 * S, L.headZ + 0.34 * S],
        [0, L.headCenterY - 0.62 * S, L.headZ + 0.37 * S],
        [0, L.headCenterY - 0.84 * S, L.headZ + 0.44 * S]
    ];
    const royalBeard = markNamedPart(makeMesh(
        'sphinx_royal_beard',
        makeTaperedTube(beardPts, [0.10 * S, 0.09 * S, 0.075 * S], 10, 10, { capEnds: true }),
        matLapis
    ));
    animGroup.add(royalBeard);

    const beardClasp = makeMesh('sphinx_beard_clasp', makeRoundedBox(0.18 * S, 0.06 * S, 0.18 * S, 0.02 * S, 1, 2.5), matGold);
    beardClasp.position.set(0, L.headCenterY - 0.72 * S, L.headZ + 0.40 * S);
    animGroup.add(beardClasp);

    // Iconic Striped Nemes Headdress (Winged Silhouette + Crown + Front Lappets + Rear Queue)
    const nemesWingPts = [
        [-0.96 * S, -0.34 * S],
        [-0.84 * S, 0.34 * S],
        [-0.46 * S, 0.66 * S],
        [0.46 * S, 0.66 * S],
        [0.84 * S, 0.34 * S],
        [0.96 * S, -0.34 * S],
        [0.64 * S, -0.52 * S],
        [-0.64 * S, -0.52 * S]
    ];
    const nemesWings = markNamedPart(makeMesh(
        'sphinx_nemes_wings',
        bakeConvexEdgeHighlight(makeBeveledExtrude(nemesWingPts, 0.42 * S, 0.05 * S, { axis: 'z', cornerRadius: 0.08 * S })),
        matGold
    ));
    nemesWings.position.set(0, L.headCenterY + 0.06 * S, L.headZ - 0.22 * S);
    animGroup.add(nemesWings);

    // Lapis Stripes across Nemes Wings
    for (let si = 0; si < 3; si++) {
        const sw = (1.58 - si * 0.18) * S;
        const stripe = makeMesh(
            `sphinx_nemes_stripe_${si + 1}`,
            makeRoundedBox(sw, 0.11 * S, 0.46 * S, 0.025 * S, 1, 2.5),
            matLapis
        );
        stripe.position.set(0, L.headCenterY - 0.16 * S + si * 0.25 * S, L.headZ - 0.21 * S);
        animGroup.add(stripe);
    }

    // Nemes Crown Dome & Forehead Diadem Band
    const nemesCrown = makeMesh(
        'sphinx_nemes_crown',
        makeRoundedBox(0.98 * S, 0.44 * S, 0.96 * S, 0.18 * S, 2, 2.35, 0.90),
        matGold
    );
    nemesCrown.position.set(0, L.headCenterY + 0.44 * S, L.headZ - 0.08 * S);
    animGroup.add(nemesCrown);

    const headband = makeMesh(
        'sphinx_nemes_diadem',
        makeRoundedBox(0.88 * S, 0.12 * S, 0.88 * S, 0.04 * S, 2, 2.45),
        matLapis
    );
    headband.position.set(0, L.headCenterY + 0.29 * S, L.headZ + 0.04 * S);
    animGroup.add(headband);

    // Twin Front Nemes Lappets draping onto chest
    const lappetGeo = makeRoundedBox(0.30 * S, 0.88 * S, 0.26 * S, 0.06 * S, 2, 2.40, 0.84);
    const lappetStripeGeo = makeRoundedBox(0.32 * S, 0.08 * S, 0.28 * S, 0.02 * S, 1, 2.5);
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const lappet = markNamedPart(makeMesh(`sphinx_nemes_lappet_${side}`, lappetGeo, matGold));
        lappet.position.set(sgn * 0.56 * S, L.headCenterY - 0.42 * S, L.headZ + 0.14 * S);
        lappet.rotation.set(0.14, sgn * -0.10, sgn * -0.08);
        animGroup.add(lappet);

        for (let bi = 0; bi < 2; bi++) {
            const band = makeMesh(`sphinx_lappet_band_${side}_${bi + 1}`, lappetStripeGeo, matLapis);
            band.position.set(sgn * 0.57 * S, L.headCenterY - 0.30 * S - bi * 0.26 * S, L.headZ + 0.16 * S);
            band.rotation.set(0.14, sgn * -0.10, sgn * -0.08);
            animGroup.add(band);
        }
    }
    lappetGeo.dispose(); lappetStripeGeo.dispose();

    // Rear Nemes Queue / Pigtail (Back-3/4 Polish)
    const queuePts = [
        [0, L.headCenterY + 0.08 * S, L.headZ - 0.46 * S],
        [0, L.headCenterY - 0.36 * S, L.headZ - 0.56 * S],
        [0, L.headCenterY - 0.78 * S, L.headZ - 0.62 * S]
    ];
    const nemesQueue = markNamedPart(makeMesh(
        'sphinx_nemes_queue',
        makeTaperedTube(queuePts, [0.16 * S, 0.13 * S, 0.09 * S], 10, 10, { capEnds: true }),
        matLapis
    ));
    animGroup.add(nemesQueue);

    // Royal Uraeus Cobra Emblem on Forehead
    const cobraPts = [
        [0, L.headCenterY + 0.28 * S, L.headZ + 0.46 * S],
        [0, L.headCenterY + 0.42 * S, L.headZ + 0.54 * S],
        [0, L.headCenterY + 0.58 * S, L.headZ + 0.50 * S]
    ];
    const uraeusBody = markNamedPart(makeMesh(
        'sphinx_uraeus_cobra',
        makeTaperedTube(cobraPts, [0.055 * S, 0.068 * S, 0.048 * S], 10, 10, { capEnds: true }),
        matGold
    ));
    animGroup.add(uraeusBody);

    const uraeusHood = makeMesh('sphinx_uraeus_hood', makeRoundedBox(0.16 * S, 0.18 * S, 0.07 * S, 0.03 * S, 2, 2.35), matGold);
    uraeusHood.position.set(0, L.headCenterY + 0.49 * S, L.headZ + 0.52 * S);
    animGroup.add(uraeusHood);

    // Always-Present Asymmetric Desert Terracotta Amphora & Weathered Boulder on Left (+X) Plinth
    const jarPts = [
        [0, 0], [0.13 * S, 0], [0.22 * S, 0.22 * S], [0.19 * S, 0.42 * S],
        [0.09 * S, 0.54 * S], [0.13 * S, 0.62 * S], [0, 0.62 * S]
    ];
    const amphora = markNamedPart(makeMesh('sphinx_terracotta_amphora', makeLatheProfile(jarPts, 14), matTerracotta));
    amphora.position.set(L.plinthW * 0.36, L.plinthH - 0.02 * S, L.bodyZ + 0.18 * S);
    amphora.rotation.z = (rand() - 0.5) * 0.08;
    animGroup.add(amphora);

    const desertRock = makeMesh(
        'sphinx_desert_boulder',
        makeFaceted(makeSmoothBlob(0.26 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.3, scaleY: 0.72, scaleZ: 1.1, seed: 7 })),
        matStoneDark
    );
    desertRock.position.set(L.plinthW * 0.34, L.plinthH + 0.10 * S, L.bodyZ - 0.32 * S);
    animGroup.add(desertRock);

    // 6. Optional Structural Kit: Dream Stele + Twin Lotus Braziers + Asymmetric Obelisk
    if (hasSteleAndBraziers) {
        const steleZ = L.pawEndZ - 0.58 * S;
        const steleBase = makeMesh(
            'sphinx_stele_pedestal',
            bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.22 * S, 0.48 * S, 0.03 * S, 2, 2.45)),
            matStoneDark
        );
        steleBase.position.set(0, L.deckY + 0.10 * S, steleZ);
        animGroup.add(steleBase);

        const stelePts = [
            [-0.29 * S, 0], [-0.29 * S, 0.82 * S], [-0.20 * S, 1.02 * S],
            [0, 1.10 * S], [0.20 * S, 1.02 * S], [0.29 * S, 0.82 * S], [0.29 * S, 0]
        ];
        const dreamStele = markNamedPart(makeMesh(
            'sphinx_dream_stele',
            bakeConvexEdgeHighlight(makeBeveledExtrude(stelePts, 0.18 * S, 0.025 * S, { axis: 'z', cornerRadius: 0.03 * S })),
            matStele
        ));
        dreamStele.position.set(0, L.deckY + 0.19 * S, steleZ - 0.09 * S);
        animGroup.add(dreamStele);

        const hieroMat = makeCanvasDecal('mat_sphinx_hieroglyphs', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
                bgColor: pal.stele, primaryColor: pal.gold, accentColor: pal.lapis
            });
        }, { width: 512, height: 512, roughness: 0.56, metalness: 0.12 });
        mountSurfaceDecal('sphinx_stele_hieroglyphs', dreamStele, hieroMat, [0.44 * S, 0.72 * S], {
            face: '+z', surfaceOffset: 0.006 * S, offsetUV: [0, -0.06 * S], conformToSurface: 'auto', parent: animGroup
        });

        // Twin Flanking Lotus Braziers strictly clamped inside plinth footprint
        const brazierX = Math.min(L.plinthW * 0.5 - 0.42 * S, L.pawOffsetX + 0.62 * S);
        const brazierZ = Math.min(L.plinthD * 0.5 - 0.44 * S, L.pawEndZ - 0.08 * S);
        const bowlPts = [
            [0, 0], [0.14 * S, 0], [0.16 * S, 0.12 * S], [0.28 * S, 0.30 * S],
            [0.32 * S, 0.38 * S], [0.24 * S, 0.38 * S], [0, 0.28 * S]
        ];
        const bowlGeo = makeLatheProfile(bowlPts, 14);
        const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.62 * S, 0.42 * S, 0.04 * S, 2, 2.45, 0.88));
        const emberGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.0, scaleY: 0.68, scaleZ: 1.0, seed: 31 });

        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const ped = markNamedPart(makeMesh(`sphinx_brazier_pedestal_${side}`, pedGeo, matStoneDark));
            ped.position.set(sgn * brazierX, L.plinthH + 0.29 * S, brazierZ);
            animGroup.add(ped);

            const bowl = makeMesh(`sphinx_brazier_bowl_${side}`, bowlGeo, matGold);
            bowl.position.set(sgn * brazierX, L.plinthH + 0.58 * S, brazierZ);
            animGroup.add(bowl);

            const ember = markNamedPart(makeMesh(`sphinx_brazier_ember_${side}`, emberGeo, matGlow, false));
            ember.position.set(sgn * brazierX, L.plinthH + 0.90 * S, brazierZ);
            animGroup.add(ember);
        }
        bowlGeo.dispose(); pedGeo.dispose(); emberGeo.dispose();

        // Asymmetric Miniature Obelisk on Rear-Left (+X, -Z) Plinth Corner
        const obX = L.plinthW * 0.5 - 0.48 * S;
        const obZ = -L.plinthD * 0.5 + 0.52 * S;
        const obBase = makeMesh('sphinx_obelisk_base', makeRoundedBox(0.54 * S, 0.24 * S, 0.54 * S, 0.03 * S, 2, 2.45), matStoneDark);
        obBase.position.set(obX, L.plinthH + 0.10 * S, obZ);
        animGroup.add(obBase);

        const obShaft = markNamedPart(makeMesh(
            'sphinx_obelisk_shaft',
            bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 1.88 * S, 0.34 * S, 0.025 * S, 2, 2.5, 0.66)),
            matStone
        ));
        obShaft.position.set(obX, L.plinthH + 1.12 * S, obZ);
        animGroup.add(obShaft);

        const pyrPts = [[0, 0], [0.16 * S, 0], [0.01 * S, 0.30 * S], [0, 0.30 * S]];
        const pyramidion = makeMesh('sphinx_obelisk_pyramidion', bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(pyrPts, 4))), matGold);
        pyramidion.position.set(obX, L.plinthH + 2.04 * S, obZ);
        pyramidion.rotation.y = Math.PI * 0.25;
        animGroup.add(pyramidion);
    }

    // Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 - 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.headCenterY + L.headH * 0.56, L.headZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinth, stepSlab], { name: 'col_sphinx_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([lionTorso, headMesh, nemesWings], { name: 'col_sphinx_statue', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}