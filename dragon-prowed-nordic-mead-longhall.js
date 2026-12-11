// Asset: dragon_prowed_nordic_mead_longhall | Pack: viking_nordic | OpenPoly3D V1.0 Recipe
// Dragon-prowed Viking mead longhall with flared shingle roof, twin carved dragon finials, recessed porch, shields, skinned banner, and hearth smoke-louvre.
// All dimensions derived from strictLayout(L); zero floating props, exact ridgeAxis: 'x' gable sealing, and 5-tier PBR roughness ladder.

export const meta = {
    id: 'dragon_prowed_nordic_mead_longhall',
    name: 'Dragon-Prowed Nordic Mead Longhall',
    pack: 'viking_nordic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'longhall', 'viking', 'nordic', 'mead_hall', 'dragon_prow', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pine_tar_gold', options: ['pine_tar_gold', 'fjord_slate_red', 'frost_birch_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hallLength: { type: 'number', group: 'proportion', default: 5.5, min: 4.6, max: 6.4, step: 0.3 },
        hasShieldsAndBanners: { type: 'boolean', group: 'structure', default: true },
        hasSmokeLouvreAndHearth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Pine Tar Mead Hall',
            values: { colorway: 'pine_tar_gold', accentColor: '', hallLength: 5.5, hasShieldsAndBanners: true, hasSmokeLouvreAndHearth: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Outpost Timber Lodge',
            values: { colorway: 'frost_birch_blue', accentColor: '', hallLength: 4.6, hasShieldsAndBanners: false, hasSmokeLouvreAndHearth: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Jarl Great Longhall',
            values: { colorway: 'fjord_slate_red', accentColor: '', hallLength: 6.4, hasShieldsAndBanners: true, hasSmokeLouvreAndHearth: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Hearthfire Feast Night',
            values: { colorway: 'pine_tar_gold', accentColor: '#FF9E2C', hallLength: 5.2, hasShieldsAndBanners: true, hasSmokeLouvreAndHearth: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Winter Stark Longhall',
            values: { colorway: 'fjord_slate_red', accentColor: '#FF9E2C', hallLength: 5.8, hasShieldsAndBanners: false, hasSmokeLouvreAndHearth: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['viking_runic_watchtower', 'nordic_drakkar_longship', 'viking_mead_feast_table', 'nordic_hearth_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeTaperedTube,
        makeSubdividedSheet, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pine_tar_gold', 'fjord_slate_red', 'frost_birch_blue'], 'pine_tar_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hallLength = clamp(options.hallLength, 4.6, 6.4, 5.5);
    const hasShieldsAndBanners = options.hasShieldsAndBanners !== undefined ? Boolean(options.hasShieldsAndBanners) : true;
    const hasSmokeLouvreAndHearth = options.hasSmokeLouvreAndHearth !== undefined ? Boolean(options.hasSmokeLouvreAndHearth) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hallLength, hasShieldsAndBanners, hasSmokeLouvreAndHearth, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        pine_tar_gold: {
            wall: '#6B472B', trim: '#472D1A', roof: '#343D46', stone: '#737B84',
            turf: '#4C7A46', cloth: '#B8333D', brass: '#D4A24C', glow: '#FF9E2C'
        },
        fjord_slate_red: {
            wall: '#5A3A24', trim: '#3B2516', roof: '#6E2B31', stone: '#68707A',
            turf: '#4A6E4D', cloth: '#D4A24C', brass: '#E0B45A', glow: '#FF9E2C'
        },
        frost_birch_blue: {
            wall: '#8B6847', trim: '#533822', roof: '#36526B', stone: '#7C8692',
            turf: '#D8E5EE', cloth: '#2B5EA8', brass: '#D6AC5B', glow: '#FFB84D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.pine_tar_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (hallLength + 1.45) * S,
        plinthH: 0.26 * S,
        plinthD: 4.95 * S,
        wallW: hallLength * S,
        wallH: 2.32 * S,
        wallD: 3.24 * S,
        wallTaper: Math.min(0.94, Math.max(0.90, roleProfile.wallTaper || 0.92)),
        roofW: (hallLength + 0.96) * S,
        roofD: 4.24 * S,
        pitchH: 2.12 * S,
        roofThick: 0.18 * S,
        roofSag: 0.14 * S,
        porchW: 1.92 * S,
        porchD: 0.98 * S,
        porchPitchH: 0.72 * S
    });

    const wallBaseY = L.plinthH - 0.02 * S;
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const ridgeTopY = roofBaseY + L.pitchH + 0.06 * S;

    const matWall = makeMat('mat_longhall_wall', 'wood_natural', { color: pal.wall, roughness: 0.74, metalness: 0.03, weathering: 'subtle' });
    const matTrim = makeMat('mat_longhall_trim', 'wood_natural', { color: pal.trim, roughness: 0.70, metalness: 0.03, weathering: 'subtle' });
    const matRoof = makeMat('mat_longhall_roof', 'primary_surface', { color: pal.roof, roughness: 0.60, metalness: 0.06, microKind: 'roof_tiles', weathering: 'subtle' });
    const matStone = makeMat('mat_longhall_stone', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.02, weathering: 'subtle' });
    const matTurf = makeMat('mat_longhall_turf', 'primary_surface', { color: pal.turf, roughness: 0.86, metalness: 0.02 });
    const matCloth = makeMat('mat_longhall_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matIron = makeMat('mat_longhall_iron', 'metal_hardware', { color: '#383F49', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_longhall_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_longhall_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pine_tar_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_longhall_wall) matByName.mat_longhall_wall.color.set(p.wall);
        if (matByName.mat_longhall_trim) matByName.mat_longhall_trim.color.set(p.trim);
        if (matByName.mat_longhall_roof) matByName.mat_longhall_roof.color.set(p.roof);
        if (matByName.mat_longhall_stone) matByName.mat_longhall_stone.color.set(p.stone);
        if (matByName.mat_longhall_turf) matByName.mat_longhall_turf.color.set(p.turf);
        if (matByName.mat_longhall_cloth) matByName.mat_longhall_cloth.color.set(p.cloth);
        if (matByName.mat_longhall_brass) matByName.mat_longhall_brass.color.set(p.brass);
        if (matByName.mat_longhall_glow) {
            matByName.mat_longhall_glow.color.set(g);
            setDayEmissive(matByName.mat_longhall_glow, g, 0.24);
            setNightEmissive(matByName.mat_longhall_glow, g, 1.50);
        }
    });

    // 1. Plinth & Turf Apron
    const plinth = markNamedPart(makeMesh('longhall_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const turfCapH = 0.06 * S;
    const turfCap = makeMesh('longhall_turf_apron', makeRoundedBox(L.plinthW - 0.14 * S, turfCapH, L.plinthD - 0.14 * S, 0.03 * S, 2, 2.5), matTurf);
    turfCap.position.set(0, L.plinthH + turfCapH * 0.5 - 0.015 * S, 0);
    animGroup.add(turfCap);

    // 2. Main Tapered Timber Walls & Fieldstone Dado
    const wallMesh = markNamedPart(makeMesh('longhall_main_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matWall));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const stoneDadoH = 0.56 * S;
    const stoneDado = markNamedPart(makeMesh('longhall_stone_dado', makeRoundedBox(L.wallW + 0.10 * S, stoneDadoH, L.wallD + 0.10 * S, 0.05 * S, 2, 2.5), matStone));
    stoneDado.position.set(0, wallBaseY + stoneDadoH * 0.5, 0);
    animGroup.add(stoneDado);

    // Corner Stave Pillars & Wall Buttress Posts
    const rPillar = 0.12 * S;
    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(rPillar * 2, L.wallH + 0.06 * S, rPillar * 2, 0.03 * S, 2, 2.55));
    const bandGeo = makeRoundedBox(rPillar * 2.26, 0.10 * S, rPillar * 2.26, 0.02 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const px = sx * (L.wallW * 0.48);
            const pz = sz * (L.wallD * 0.48);
            const post = makeMesh(`stave_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pillarGeo, matTrim);
            post.position.set(px, wallBaseY + L.wallH * 0.5, pz);
            const band = makeMesh(`stave_band_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bandGeo, matIron);
            band.position.set(px, wallBaseY + L.wallH * 0.78, pz);
            animGroup.add(post, band);
        }
    }
    pillarGeo.dispose();
    bandGeo.dispose();

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.wallH - 0.04 * S, 0.22 * S, 0.03 * S, 1, 2.5));
    const buttressSpanX = L.wallW * 0.34;
    for (const bx of [-buttressSpanX, buttressSpanX]) {
        for (const sz of [-1, 1]) {
            const bPost = makeMesh(`buttress_${bx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matTrim);
            bPost.position.set(bx, wallBaseY + L.wallH * 0.49, sz * (L.wallD * 0.49));
            bPost.rotation.x = -sz * 0.06;
            animGroup.add(bPost);
        }
    }
    buttressGeo.dispose();

    // Horizontal Eaves Frieze Beams (Front & Back)
    const friezeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.16 * S, 0.20 * S, 0.16 * S, 0.025 * S, 1, 2.6));
    for (const sz of [-1, 1]) {
        const frieze = makeMesh(`eaves_frieze_${sz > 0 ? 'f' : 'b'}`, friezeGeo, matTrim);
        frieze.position.set(0, wallBaseY + L.wallH - 0.14 * S, sz * (L.wallD * 0.5 * L.wallTaper + 0.05 * S));
        animGroup.add(frieze);
    }
    friezeGeo.dispose();

    // 3. Flared Nordic Shingle Roof (ridgeAxis: 'x') & Sealed Gables
    const roofMesh = markNamedPart(makeMesh('longhall_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = markNamedPart(makeMesh('longhall_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.26 * S, 0.24 * S, 0.26 * S, 0.04 * S, 2, 2.5)), matTrim));
    ridgeBeam.position.set(0, ridgeTopY, 0);
    animGroup.add(ridgeBeam);

    // Gable Walls Sealed Exactly Against evalFlaredRoofY(..., 'x')
    const gHalfD = L.wallD * 0.47;
    const gablePts = [[-gHalfD, -0.04 * S]];
    for (let k = 0; k <= 10; k++) {
        const gz = -gHalfD + (k / 10) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.04 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.04 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gable = markNamedPart(makeMesh(`longhall_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matWall));
        gable.position.set(sgn * (L.wallW * 0.45), roofBaseY, 0);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    // 4. Twin Carved Dragon-Prow Finials (+X & -X Gable Peaks)
    const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.12 * S, 0.14 * S, 0.025 * S, 2, 2.4));
    const snoutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.18 * S, 0.18 * S, 0.04 * S, 2, 2.4));
    const eyeBeadGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.02 });
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const baseX = sgn * (L.roofW * 0.5 - 0.04 * S);
        const neckPts = [
            [baseX - sgn * 0.14 * S, ridgeTopY, 0],
            [baseX + sgn * 0.24 * S, ridgeTopY + 0.16 * S, 0],
            [baseX + sgn * 0.48 * S, ridgeTopY + 0.52 * S, 0],
            [baseX + sgn * 0.38 * S, ridgeTopY + 0.88 * S, 0],
            [baseX + sgn * 0.58 * S, ridgeTopY + 1.04 * S, 0]
        ];
        const neckGeo = makeTaperedTube(neckPts, [0.13 * S, 0.115 * S, 0.095 * S, 0.088 * S, 0.078 * S], 14, 8, { normalHint: [0, 0, 1], capEnds: true });
        const dragonNeck = markNamedPart(makeMesh(`dragon_prow_neck_${sideTag}`, neckGeo, matTrim));
        animGroup.add(dragonNeck);

        const headX = baseX + sgn * 0.66 * S;
        const headY = ridgeTopY + 1.06 * S;
        const dragonSnout = markNamedPart(makeMesh(`dragon_prow_head_${sideTag}`, snoutGeo, matBrass));
        dragonSnout.position.set(headX, headY + 0.03 * S, 0);
        dragonSnout.rotation.z = sgn * 0.18;
        const dragonJaw = makeMesh(`dragon_prow_jaw_${sideTag}`, jawGeo, matTrim);
        dragonJaw.position.set(headX - sgn * 0.02 * S, headY - 0.11 * S, 0);
        dragonJaw.rotation.z = -sgn * 0.24;
        animGroup.add(dragonSnout, dragonJaw);

        // Swept Viking Dragon Horns & Glowing Eye Beads
        for (const sz of [-1, 1]) {
            const hornPts = [
                [headX - sgn * 0.12 * S, headY + 0.08 * S, sz * 0.07 * S],
                [headX - sgn * 0.34 * S, headY + 0.26 * S, sz * 0.16 * S],
                [headX - sgn * 0.50 * S, headY + 0.18 * S, sz * 0.20 * S]
            ];
            const horn = makeMesh(`dragon_horn_${sideTag}_${sz > 0 ? 'f' : 'b'}`, makeTaperedTube(hornPts, [0.042 * S, 0.028 * S, 0.012 * S], 8, 6, { capEnds: true }), matBrass);
            const eye = makeMesh(`dragon_eye_${sideTag}_${sz > 0 ? 'f' : 'b'}`, eyeBeadGeo, matGlow, false);
            eye.position.set(headX + sgn * 0.03 * S, headY + 0.06 * S, sz * 0.088 * S);
            animGroup.add(horn, eye);
        }

        // Dorsal Fin Crest along Dragon Neck
        const crestPts = [
            [baseX + sgn * 0.18 * S, ridgeTopY + 0.28 * S, 0],
            [baseX + sgn * 0.34 * S, ridgeTopY + 0.60 * S, 0],
            [baseX + sgn * 0.26 * S, ridgeTopY + 0.96 * S, 0]
        ];
        const crest = makeMesh(`dragon_crest_${sideTag}`, makeTaperedTube(crestPts, [0.035 * S, 0.045 * S, 0.018 * S], 8, 6, { profile: 'ribbon', aspect: 1.8, normalHint: [sgn, 0, 0], capEnds: true }), matBrass);
        animGroup.add(crest);
    }
    jawGeo.dispose();
    snoutGeo.dispose();
    eyeBeadGeo.dispose();

    // 5. Grand Front Porch, Recessed Double Doors & Stepped Stone Stairs (+Z Hero Facade)
    const frontWallZ = L.wallD * 0.5;
    const doorFrame = markNamedPart(makeMesh('longhall_front_door_frame', makeRecessedPanel(1.34 * S, 1.86 * S, 0.28 * S, 0.12 * S, 0.18 * S, 0.022 * S), matTrim));
    doorFrame.position.set(0, wallBaseY + 0.93 * S, frontWallZ + 0.04 * S);
    animGroup.add(doorFrame);

    // Double Door Leaf Seam & Iron Hinges + Brass Pull Rings
    const doorSeam = makeMesh('door_center_mullion', makeRoundedBox(0.06 * S, 1.62 * S, 0.04 * S, 0.01 * S, 1, 2.5), matIron);
    doorSeam.position.set(0, wallBaseY + 0.93 * S, frontWallZ + 0.05 * S);
    animGroup.add(doorSeam);

    const hingeGeo = makeRoundedBox(0.34 * S, 0.065 * S, 0.03 * S, 0.01 * S, 1, 2.6);
    const ringGeo = makeLatheProfile([[0.055 * S, -0.015 * S], [0.075 * S, 0], [0.055 * S, 0.015 * S], [0.038 * S, 0], [0.055 * S, -0.015 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const hy of [0.56 * S, 1.32 * S]) {
            const hinge = makeMesh(`door_hinge_${sx > 0 ? 'l' : 'r'}_${hy > S ? 't' : 'b'}`, hingeGeo, matIron);
            hinge.position.set(sx * 0.36 * S, wallBaseY + hy, frontWallZ + 0.055 * S);
            animGroup.add(hinge);
        }
        const ring = makeMesh(`door_ring_${sx > 0 ? 'l' : 'r'}`, ringGeo, matBrass);
        ring.position.set(sx * 0.14 * S, wallBaseY + 0.90 * S, frontWallZ + 0.072 * S);
        ring.rotation.x = Math.PI * 0.5;
        animGroup.add(ring);
    }
    hingeGeo.dispose();
    ringGeo.dispose();

    // Pitched Porch Roof Canopy (ridgeAxis: 'z' for front-facing entry gable)
    const porchZ = frontWallZ + L.porchD * 0.5;
    const porchRoofY = wallBaseY + 1.92 * S;
    const porchRoof = markNamedPart(makeMesh('longhall_porch_roof', makeFlaredRoof(L.porchW, L.porchPitchH, L.porchD + 0.24 * S, 0.12 * S, 0.06 * S, { ridgeAxis: 'z' }), matRoof));
    porchRoof.position.set(0, porchRoofY, porchZ);
    animGroup.add(porchRoof);

    // Porch Front Gable Fill & Timber Columns
    const pgHalfW = L.porchW * 0.42;
    const porchGablePts = [[-pgHalfW, -0.03 * S]];
    for (let k = 0; k <= 6; k++) {
        const gx = -pgHalfW + (k / 6) * pgHalfW * 2;
        const gy = evalFlaredRoofY(gx, porchZ, L.porchW, L.porchPitchH, L.porchD + 0.24 * S, 0.06 * S, 'z') + 0.03 * S;
        porchGablePts.push([gx, gy]);
    }
    porchGablePts.push([pgHalfW, -0.03 * S]);
    const porchGable = makeMesh('longhall_porch_gable', makeBeveledExtrude(porchGablePts, 0.14 * S, 0.02 * S, { axis: 'z', cornerRadius: 0.015 * S }), matWall);
    porchGable.position.set(0, porchRoofY, frontWallZ + L.porchD - 0.08 * S);
    animGroup.add(porchGable);

    const porchColGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 1.94 * S, 0.18 * S, 0.03 * S, 2, 2.5));
    const colBaseGeo = makeRoundedBox(0.28 * S, 0.18 * S, 0.28 * S, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const cx = sx * (L.porchW * 0.40);
        const cz = frontWallZ + L.porchD - 0.14 * S;
        const col = makeMesh(`porch_column_${sx > 0 ? 'l' : 'r'}`, porchColGeo, matTrim);
        col.position.set(cx, wallBaseY + 0.97 * S, cz);
        const colBase = makeMesh(`porch_col_base_${sx > 0 ? 'l' : 'r'}`, colBaseGeo, matStone);
        colBase.position.set(cx, L.plinthH + 0.09 * S, cz);
        animGroup.add(col, colBase);
        makeStrutBetween(`porch_brace_${sx > 0 ? 'l' : 'r'}`, [cx, wallBaseY + 1.50 * S, cz], [cx, porchRoofY - 0.02 * S, frontWallZ + 0.08 * S], 0.045 * S, matTrim, { parent: animGroup, embed: 0.03 * S });
    }
    porchColGeo.dispose();
    colBaseGeo.dispose();

    // Non-Overlapping Stepped Entry Stones (Clamped Inside Plinth)
    const stepTop = makeMesh('entry_step_upper', makeRoundedBox(1.56 * S, 0.12 * S, 0.44 * S, 0.025 * S, 1, 2.5), matStone);
    stepTop.position.set(0, L.plinthH + 0.06 * S, frontWallZ + 0.28 * S);
    const stepLow = makeMesh('entry_step_lower', makeRoundedBox(1.74 * S, 0.08 * S, 0.34 * S, 0.02 * S, 1, 2.5), matStone);
    stepLow.position.set(0, L.plinthH + 0.04 * S, frontWallZ + 0.67 * S);
    animGroup.add(stepTop, stepLow);

    // 512px Norse Knotwork Lintel Medallion (Mounted via mountSurfaceDecal)
    const medallionMat = makeCanvasDecal('mat_nordic_medallion', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.trim, primaryColor: pal.brass, accentColor: pal.cloth });
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = w * 0.035;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = `bold ${Math.round(w * 0.16)}px serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('VALHALL', w * 0.5, h * 0.5, w * 0.62);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22, clipCircle: true });
    mountSurfaceDecal('porch_lintel_medallion', porchGable, medallionMat, [0.48 * S, 0.48 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.28 * S], surfaceOffset: 0.012 * S, parent: animGroup
    });

    // 6. Recessed Hearth Windows (Front, Back & Gable Ends — Full 4-View Polish)
    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.82 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.56 * S, 0.62 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winMullionVGeo = makeRoundedBox(0.045 * S, 0.62 * S, 0.03 * S, 0.008 * S, 1, 2.5);
    const winMullionHGeo = makeRoundedBox(0.56 * S, 0.045 * S, 0.03 * S, 0.008 * S, 1, 2.5);
    const winSillGeo = makeRoundedBox(0.90 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);

    const winY = wallBaseY + 1.38 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    const frontWinX = Math.max(1.52 * S, L.wallW * 0.31);
    const backWinX = L.wallW * 0.28;

    const winPlacements = [
        [1, frontWinX, L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [2, -frontWinX, L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [3, 0, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [4, -backWinX, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [5, L.wallW * 0.5 * taperAtWin + 0.02 * S, 0, Math.PI * 0.5, -slopeX],
        [6, -(L.wallW * 0.5 * taperAtWin + 0.02 * S), 0, -Math.PI * 0.5, -slopeX]
    ];
    for (const [wi, wx, wz, ry, tilt] of winPlacements) {
        const nx = Math.sin(ry), nz = Math.cos(ry);
        const wf = makeMesh(`longhall_win_frame_${wi}`, winFrameGeo, matTrim);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`longhall_win_glow_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + nx * 0.02 * S, winY, wz + nz * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const mv = makeMesh(`longhall_win_mullion_v_${wi}`, winMullionVGeo, matIron);
        mv.position.set(wx + nx * 0.048 * S, winY, wz + nz * 0.048 * S);
        mv.rotation.set(0, ry, 0);
        mv.rotateX(tilt);
        const mh = makeMesh(`longhall_win_mullion_h_${wi}`, winMullionHGeo, matIron);
        mh.position.set(wx + nx * 0.056 * S, winY, wz + nz * 0.056 * S);
        mh.rotation.set(0, ry, 0);
        mh.rotateX(tilt);
        const ws = makeMesh(`longhall_win_sill_${wi}`, winSillGeo, matTrim);
        ws.position.set(wx + nx * 0.05 * S, winY - 0.42 * S, wz + nz * 0.05 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, mv, mh, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); winMullionVGeo.dispose(); winMullionHGeo.dispose(); winSillGeo.dispose();

    // 7. Structure Knob 1: Nordic Wall Shields, Skinned Hanging War Banner, Porch Braziers & Mead Barrels
    if (hasShieldsAndBanners) {
        const rShield = 0.28 * S;
        const shieldDiscGeo = makeLatheProfile([
            [0, -0.022 * S], [rShield, -0.022 * S], [rShield + 0.012 * S, 0],
            [rShield, 0.022 * S], [0, 0.028 * S]
        ], 14);
        const shieldBossGeo = makeLatheProfile([
            [0, 0], [0.082 * S, 0], [0.068 * S, 0.042 * S], [0.026 * S, 0.062 * S], [0, 0.066 * S]
        ], 10);
        const shieldDecalMat = makeCanvasDecal('mat_nordic_shield_face', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.cloth;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = pal.brass;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 0.5);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, Math.PI, Math.PI * 1.5);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.strokeStyle = '#383F49';
            ctx2d.lineWidth = w * 0.055;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
            ctx2d.stroke();
        }, { width: 256, height: 256, roughness: 0.54, metalness: 0.14, clipCircle: true });

        const shieldY = wallBaseY + L.wallH - 0.18 * S;
        const shieldZ = L.wallD * 0.5 * L.wallTaper + 0.14 * S;
        const shieldSlots = [
            [1, -L.wallW * 0.36, shieldZ, 1],
            [2, -L.wallW * 0.22, shieldZ, 1],
            [3, L.wallW * 0.22, shieldZ, 1],
            [4, L.wallW * 0.36, shieldZ, 1],
            [5, -L.wallW * 0.16, -shieldZ, -1],
            [6, L.wallW * 0.16, -shieldZ, -1]
        ];
        for (const [si, sx, sz, dirZ] of shieldSlots) {
            const shieldDisc = makeMesh(`nordic_shield_${si}`, shieldDiscGeo, matTrim);
            shieldDisc.position.set(sx, shieldY, sz);
            shieldDisc.rotation.x = dirZ > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            const boss = makeMesh(`nordic_shield_boss_${si}`, shieldBossGeo, matIron);
            boss.position.set(sx, shieldY, sz + dirZ * 0.02 * S);
            boss.rotation.x = dirZ > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            animGroup.add(shieldDisc, boss);
            mountSurfaceDecal(`nordic_shield_art_${si}`, shieldDisc, shieldDecalMat, [rShield * 1.82, rShield * 1.82], {
                face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
            });
        }
        shieldDiscGeo.dispose();
        shieldBossGeo.dispose();

        // Skinned Asymmetric Hanging Viking War Banner (Front-Right Outrigger)
        const banX = -L.wallW * 0.44;
        const banY = wallBaseY + L.wallH - 0.22 * S;
        const banZ = frontWallZ + 0.36 * S;
        makeStrutBetween('banner_pole_arm', [banX, banY, frontWallZ - 0.04 * S], [banX, banY, banZ + 0.14 * S], 0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const bannerGeo = makeSubdividedSheet(0.46 * S, 1.08 * S, 0.018 * S, {
            segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.78, curveZ: 0.04 * S, pleatAmp: 0.018 * S, pleatCount: 2, centered: false
        });
        const bannerRig = bindAutoSkinByAxis('longhall_war_banner', bannerGeo, matCloth, {
            boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: animGroup
        });
        bannerRig.group.position.set(banX, banY - 0.03 * S, banZ);
        bannerRig.mesh.receiveShadow = false;

        // Twin Porch Iron Fire Braziers (Clamped Strictly Inside Plinth)
        const rBrazier = 0.21 * S;
        const brazierBowlGeo = makeLatheProfile([
            [0, 0], [0.09 * S, 0.02 * S], [rBrazier, 0.18 * S],
            [rBrazier + 0.02 * S, 0.22 * S], [rBrazier - 0.03 * S, 0.22 * S], [0, 0.09 * S]
        ], 10);
        const emberGeo = makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleY: 0.75 });
        const brazierX = Math.min(1.16 * S, L.plinthW * 0.5 - rBrazier - 0.16 * S);
        const brazierZ = Math.min(frontWallZ + 0.52 * S, L.plinthD * 0.5 - rBrazier - 0.14 * S);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const bx = sx * brazierX;
            const bowl = markNamedPart(makeMesh(`porch_brazier_${tag}`, brazierBowlGeo, matIron));
            bowl.position.set(bx, L.plinthH + 0.34 * S, brazierZ);
            const ember = makeMesh(`porch_brazier_ember_${tag}`, emberGeo, matGlow, false);
            ember.position.set(bx, L.plinthH + 0.50 * S, brazierZ);
            animGroup.add(bowl, ember);
            for (let leg = 0; leg < 3; leg++) {
                const ang = (leg / 3) * Math.PI * 2 + 0.4;
                makeStrutBetween(`brazier_leg_${tag}_${leg}`, [bx + Math.cos(ang) * 0.16 * S, L.plinthH, brazierZ + Math.sin(ang) * 0.16 * S], [bx + Math.cos(ang) * 0.09 * S, L.plinthH + 0.38 * S, brazierZ + Math.sin(ang) * 0.09 * S], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
            }
        }
        brazierBowlGeo.dispose();
        emberGeo.dispose();

        // Asymmetric Oak Mead Barrel Pair (Front-Left Apron, Clamped Inside Plinth)
        const rBarrel = 0.22 * S;
        const barrelGeo = makeLatheProfile([
            [0, 0], [rBarrel * 0.84, 0], [rBarrel, 0.26 * S],
            [rBarrel, 0.42 * S], [rBarrel * 0.84, 0.66 * S], [0, 0.66 * S]
        ], 12);
        const hoopGeo = makeLatheProfile([
            [rBarrel * 0.94, 0], [rBarrel * 1.03, 0], [rBarrel * 1.03, 0.045 * S], [rBarrel * 0.94, 0.045 * S]
        ], 12);
        const barrelBaseX = Math.min(L.wallW * 0.40, L.plinthW * 0.5 - rBarrel - 0.16 * S);
        const barrelBaseZ = Math.min(frontWallZ + 0.36 * S, L.plinthD * 0.5 - rBarrel - 0.16 * S);
        for (const [bi, dx, dz, tilt] of [[1, 0, 0, 0.02], [2, 0.42 * S, -0.06 * S, -0.03]]) {
            const bx = Math.min(barrelBaseX + dx, L.plinthW * 0.5 - rBarrel - 0.12 * S);
            const bz = barrelBaseZ + dz;
            const barrel = makeMesh(`mead_barrel_${bi}`, barrelGeo, matWall);
            barrel.position.set(bx, L.plinthH + 0.02 * S, bz);
            barrel.rotation.z = tilt;
            const hoop = makeMesh(`mead_barrel_hoop_${bi}`, hoopGeo, matIron);
            hoop.position.set(bx, L.plinthH + 0.48 * S, bz);
            hoop.rotation.z = tilt;
            animGroup.add(barrel, hoop);
        }
        barrelGeo.dispose();
        hoopGeo.dispose();
    }

    // 8. Structure Knob 2: Central Ridge Smoke-Louvre Cupola, Asymmetric Stone Hearth Chimney & Standing Rune Stone
    if (hasSmokeLouvreAndHearth) {
        const louvreW = 1.18 * S, louvreH = 0.62 * S, louvreD = 0.88 * S;
        const louvreBody = markNamedPart(makeMesh('smoke_louvre_body', makeRoundedBox(louvreW, louvreH, louvreD, 0.04 * S, 2, 2.5), matTrim));
        louvreBody.position.set(0, ridgeTopY + louvreH * 0.34, 0);
        const louvreGlow = makeMesh('smoke_louvre_hearth_glow', makeRoundedBox(louvreW - 0.16 * S, 0.18 * S, louvreD + 0.02 * S, 0.02 * S, 1, 2.5), matGlow, false);
        louvreGlow.position.set(0, ridgeTopY + louvreH * 0.44, 0);
        const louvreRoof = markNamedPart(makeMesh('smoke_louvre_roof', makeFlaredRoof(louvreW + 0.36 * S, 0.46 * S, louvreD + 0.36 * S, 0.09 * S, 0.04 * S, { ridgeAxis: 'x' }), matRoof));
        louvreRoof.position.set(0, ridgeTopY + louvreH * 0.66, 0);
        animGroup.add(louvreBody, louvreGlow, louvreRoof);

        // Asymmetric Back-Left Fieldstone Hearth Chimney Buttress
        const chimX = L.wallW * 0.30;
        const chimZ = -L.wallD * 0.34;
        const chimH = L.wallH + L.pitchH + 0.28 * S;
        const chimney = markNamedPart(makeMesh('longhall_hearth_chimney', makeRoundedBox(0.76 * S, chimH, 0.76 * S, 0.06 * S, 2, 2.5, 0.86), matStone));
        chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
        const chimCap = makeMesh('longhall_chimney_cap', makeRoundedBox(0.92 * S, 0.18 * S, 0.92 * S, 0.04 * S, 2, 2.5), matStone);
        chimCap.position.set(chimX, wallBaseY + chimH + 0.04 * S, chimZ);
        animGroup.add(chimney, chimCap);

        // Asymmetric Standing Rune Stone on Back-Right Plinth Apron (Clamped Inside Plinth)
        const runeX = Math.max(-L.plinthW * 0.5 + 0.34 * S, -L.wallW * 0.42);
        const runeZ = Math.max(-L.plinthD * 0.5 + 0.34 * S, -L.wallD * 0.5 - 0.38 * S);
        const runeStone = markNamedPart(makeMesh('nordic_standing_runestone', makeRoundedBox(0.42 * S, 1.06 * S, 0.22 * S, 0.06 * S, 2, 2.35, 0.72), matStone));
        runeStone.position.set(runeX, L.plinthH + 0.50 * S, runeZ);
        runeStone.rotation.set(0.03, -0.35, -0.04);
        animGroup.add(runeStone);
    }

    // 9. Plinth Corner Cloud-Puff Pine Shrubs (Clamped Inside Plinth)
    const shrubGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.24, scaleY: 0.80, scaleZ: 1.12 });
    const shrubCoords = [
        [1, -L.plinthW * 0.5 + 0.46 * S, L.plinthD * 0.5 - 0.44 * S],
        [2, L.plinthW * 0.5 - 0.46 * S, -L.plinthD * 0.5 + 0.44 * S],
        [3, -L.plinthW * 0.5 + 0.48 * S, -L.plinthD * 0.5 + 0.48 * S]
    ];
    for (const [bi, bx, bz] of shrubCoords) {
        const shrub = makeMesh(`nordic_shrub_${bi}`, shrubGeo, matTurf);
        shrub.position.set(bx, L.plinthH + 0.18 * S, bz);
        shrub.rotation.y = (rand() - 0.5) * 1.4;
        animGroup.add(shrub);
    }
    shrubGeo.dispose();

    // 10. Standard Building Sockets & Analytical Colliders (AABB + OBB Pitched Roofs)
    addSocket('front_entry', animGroup, [0, L.plinthH + 0.02 * S, frontWallZ + 0.92 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, ridgeTopY + (hasSmokeLouvreAndHearth ? 0.92 * S : 0.16 * S), 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('wall_mount', animGroup, [0, wallBaseY + 1.98 * S, frontWallZ + L.porchD + 0.06 * S], [0, 0, 0], {
        accepts: ['shield', 'prop_small']
    });

    addAutoCollider(plinth, { name: 'col_longhall_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(wallMesh, { name: 'col_longhall_walls', type: 'box', parentNode: animGroup, layer: 'architecture' });

    const roofPitchRad = Math.atan2(L.pitchH, L.roofD * 0.5);
    const roofSlopeLen = Math.hypot(L.pitchH, L.roofD * 0.5);
    addCollider({
        name: 'col_longhall_roof_f', type: 'box', parentNode: animGroup,
        center: [0, roofBaseY + L.pitchH * 0.5, L.roofD * 0.25],
        rot: [roofPitchRad, 0, 0],
        halfExtents: [L.roofW * 0.5, L.roofThick * 0.65, roofSlopeLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_longhall_roof_b', type: 'box', parentNode: animGroup,
        center: [0, roofBaseY + L.pitchH * 0.5, -L.roofD * 0.25],
        rot: [-roofPitchRad, 0, 0],
        halfExtents: [L.roofW * 0.5, L.roofThick * 0.65, roofSlopeLen * 0.5],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}