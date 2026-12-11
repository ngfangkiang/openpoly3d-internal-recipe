// Asset: archery_training_range | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (#15) | Rig: static_diorama | Vinyl Chibi Miniature Diorama
// Features: Flared-roof timber pavilion, 2-4 bullseye straw targets with stuck arrows, skinned guild banner, bow/quiver rack & warm night lanterns.

export const meta = {
    id: 'archery_training_range',
    name: 'Archery Training Range',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_lanterns', 'equippable_sockets', 'skinned_banner'],
    sceneTags: ['archery', 'training_range', 'medieval', 'targets', 'pavilion', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_oak', options: ['royal_oak', 'ranger_emerald', 'crimson_keep'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rangeWidth: { type: 'number', group: 'proportion', default: 4.6, min: 3.8, max: 5.4, step: 0.4 },
        targetCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasBannerAndRack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Oak Range',
            values: { colorway: 'royal_oak', accentColor: '', rangeWidth: 4.6, targetCount: 3, hasBannerAndRack: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Village Practice Yard',
            values: { colorway: 'royal_oak', accentColor: '', rangeWidth: 3.8, targetCount: 2, hasBannerAndRack: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Tournament Gallery',
            values: { colorway: 'crimson_keep', accentColor: '', rangeWidth: 5.4, targetCount: 4, hasBannerAndRack: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Lit Dusk Range',
            values: { colorway: 'ranger_emerald', accentColor: '#FF9E2C', rangeWidth: 4.6, targetCount: 3, hasBannerAndRack: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open Four-Lane Butt',
            values: { colorway: 'ranger_emerald', accentColor: '#FFBE42', rangeWidth: 5.0, targetCount: 4, hasBannerAndRack: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['medieval_watchtower', 'ranger_recurve_bow', 'leather_arrow_quiver', 'medieval_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeTaperedTube,
        makeSubdividedSheet, makeStrutBetween, bindAutoSkinByAxis,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_oak', 'ranger_emerald', 'crimson_keep'], 'royal_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rangeWidth = clamp(options.rangeWidth, 3.8, 5.4, 4.6);
    const targetCount = clampInt(options.targetCount, 2, 4, 3);
    const hasBannerAndRack = options.hasBannerAndRack !== undefined ? Boolean(options.hasBannerAndRack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, rangeWidth, targetCount, hasBannerAndRack, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_oak: {
            plaster: '#EFE5D4', timber: '#7A4E2A', stone: '#78818D', roof: '#365278',
            cloth: '#2F6FD6', fletch: '#C93B4B', glow: '#FF9E2C', turf: '#56A846'
        },
        ranger_emerald: {
            plaster: '#EAE3D2', timber: '#664325', stone: '#6D7670', roof: '#2E6648',
            cloth: '#3B8C5A', fletch: '#E0A838', glow: '#FFBE42', turf: '#4E9A42'
        },
        crimson_keep: {
            plaster: '#F3E9DC', timber: '#5B3720', stone: '#6E727C', roof: '#8E323C',
            cloth: '#C93B4B', fletch: '#2F6FD6', glow: '#FF9E2C', turf: '#5DA347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = clamp(roleProfile && roleProfile.wallTaper, 0.90, 0.96, 0.94);
    const roofSagVal = clamp(roleProfile && roleProfile.roofSag, 0.08, 0.14, 0.11);

    const L = strictLayout({
        S,
        targetCount,
        hasBannerAndRack,
        plinthW: (rangeWidth + 1.0) * S,
        plinthH: 0.24 * S,
        plinthD: 5.0 * S,
        turfH: 0.06 * S,
        pavW: rangeWidth * S,
        pavD: 1.68 * S,
        pavZ: -1.32 * S,
        wallH: 2.28 * S,
        wallD: 0.34 * S,
        wallTaper,
        roofW: (rangeWidth + 0.76) * S,
        roofD: 2.48 * S,
        pitchH: 1.32 * S,
        roofThick: 0.15 * S,
        roofSag: roofSagVal * S,
        rDrum: 0.38 * S,
        drumThick: 0.18 * S,
        firingZ: 1.56 * S
    });

    const turfTopY = L.plinthH + 0.045 * S;
    const wallBaseY = turfTopY - 0.025 * S;
    const roofBaseY = wallBaseY + L.wallH - 0.04 * S;
    const backWallZ = L.pavZ - L.pavD * 0.38;

    const matStone = makeMat('mat_range_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matPlaster = makeMat('mat_range_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.85, metalness: 0.02 });
    const matTurf = makeMat('mat_range_turf', 'primary_surface', { color: pal.turf, roughness: 0.86, metalness: 0.02 });
    const matTimber = makeMat('mat_range_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matStraw = makeMat('mat_range_straw', 'wood_natural', { color: '#D8B464', roughness: 0.82, metalness: 0.02, microKind: 'woven_basket' });
    const matRoof = makeMat('mat_range_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matCloth = makeMat('mat_range_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matLeather = makeMat('mat_range_leather', 'secondary_trim', { color: '#5A3A22', roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matFletch = makeMat('mat_range_fletch', 'cloth_accent', { color: pal.fletch, roughness: 0.66, metalness: 0.02 });
    const matIron = makeMat('mat_range_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_range_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_range_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_range_plaster) matByName.mat_range_plaster.color.set(p.plaster);
        if (matByName.mat_range_timber) matByName.mat_range_timber.color.set(p.timber);
        if (matByName.mat_range_stone) matByName.mat_range_stone.color.set(p.stone);
        if (matByName.mat_range_roof) matByName.mat_range_roof.color.set(p.roof);
        if (matByName.mat_range_cloth) matByName.mat_range_cloth.color.set(p.cloth);
        if (matByName.mat_range_fletch) matByName.mat_range_fletch.color.set(p.fletch);
        if (matByName.mat_range_turf) matByName.mat_range_turf.color.set(p.turf);
        if (matByName.mat_range_lantern_glow) {
            matByName.mat_range_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_range_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_range_lantern_glow, g, 1.55);
        }
    });

    const plinth = markNamedPart(makeMesh('range_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const turfBed = markNamedPart(makeMesh('range_turf_lane', makeRoundedBox(L.plinthW - 0.24 * S, L.turfH, L.plinthD - 0.24 * S, 0.03 * S, 2, 2.5), matTurf));
    turfBed.position.set(0, L.plinthH + 0.015 * S, 0);
    animGroup.add(turfBed);

    const pavGroup = makeGroup('range_pavilion_group');
    animGroup.add(pavGroup);

    const backWall = markNamedPart(makeMesh('range_backstop_wall', makeRoundedBox(L.pavW - 0.14 * S, L.wallH, L.wallD, 0.04 * S, 2, 2.45, L.wallTaper), matPlaster));
    backWall.position.set(0, wallBaseY + L.wallH * 0.5, backWallZ);
    pavGroup.add(backWall);

    const stoneDado = makeMesh('range_backstop_dado', makeRoundedBox(L.pavW - 0.04 * S, 0.64 * S, L.wallD + 0.08 * S, 0.04 * S, 2, 2.5), matStone);
    stoneDado.position.set(0, wallBaseY + 0.32 * S, backWallZ);
    pavGroup.add(stoneDado);

    const buttressGeo = makeRoundedBox(0.32 * S, 1.48 * S, 0.28 * S, 0.04 * S, 2, 2.5, 0.78);
    for (const [bi, bx] of [-L.pavW * 0.34, 0, L.pavW * 0.34].entries()) {
        const bMesh = makeMesh(`backstop_buttress_${bi + 1}`, buttressGeo, matStone);
        bMesh.position.set(bx, wallBaseY + 0.74 * S, backWallZ - L.wallD * 0.5 - 0.08 * S);
        pavGroup.add(bMesh);
    }
    buttressGeo.dispose();

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.wallH + 0.08 * S, 0.22 * S, 0.03 * S, 1, 2.6));
    const frontPostZ = L.pavZ + L.pavD * 0.44;
    const rearPostZ = L.pavZ - L.pavD * 0.44;
    const postHalfX = L.pavW * 0.46;
    for (const sx of [-1, 1]) {
        for (const [tag, pz] of [['f', frontPostZ], ['b', rearPostZ]]) {
            const p = makeMesh(`pavilion_post_${sx > 0 ? 'l' : 'r'}_${tag}`, postGeo, matTimber);
            p.position.set(sx * postHalfX, wallBaseY + (L.wallH + 0.08 * S) * 0.5, pz);
            pavGroup.add(p);
        }
    }
    postGeo.dispose();

    const lintelY = roofBaseY - 0.08 * S;
    const frontLintel = markNamedPart(makeMesh('pavilion_front_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.pavW + 0.24 * S, 0.22 * S, 0.24 * S, 0.03 * S, 2, 2.5)), matTimber));
    frontLintel.position.set(0, lintelY, frontPostZ);
    pavGroup.add(frontLintel);

    const sideBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.20 * S, L.pavD + 0.16 * S, 0.03 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        const sb = makeMesh(`pavilion_side_beam_${sx > 0 ? 'l' : 'r'}`, sideBeamGeo, matTimber);
        sb.position.set(sx * postHalfX, lintelY + 0.02 * S, L.pavZ);
        pavGroup.add(sb);
        makeStrutBetween(
            `pavilion_knee_brace_f_${sx > 0 ? 'l' : 'r'}`,
            [sx * postHalfX, lintelY - 0.56 * S, frontPostZ],
            [sx * (postHalfX - 0.52 * S), lintelY, frontPostZ],
            0.052 * S, matTimber, { parent: pavGroup, embed: 0.03 * S }
        );
        makeStrutBetween(
            `pavilion_knee_brace_s_${sx > 0 ? 'l' : 'r'}`,
            [sx * postHalfX, lintelY - 0.52 * S, frontPostZ],
            [sx * postHalfX, lintelY, frontPostZ - 0.48 * S],
            0.048 * S, matTimber, { parent: pavGroup, embed: 0.03 * S }
        );
    }
    sideBeamGeo.dispose();

    const roofMesh = markNamedPart(makeMesh('range_pavilion_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, L.pavZ);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('pavilion_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matTimber);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.05 * S, L.pavZ);
    animGroup.add(ridgeBeam);

    const gHalfD = L.pavD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(postHalfX, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gMesh = makeMesh(`pavilion_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        gMesh.position.set(sgn * (postHalfX - 0.02 * S), roofBaseY, L.pavZ);
        pavGroup.add(gMesh);
    }
    gableGeo.dispose();

    const crestPlaque = markNamedPart(makeMesh('range_crest_plaque', makeRoundedBox(0.56 * S, 0.56 * S, 0.09 * S, 0.02 * S, 2, 2.4), matTimber));
    crestPlaque.position.set(0, lintelY + 0.06 * S, frontPostZ + 0.14 * S);
    pavGroup.add(crestPlaque);

    const heraldryMat = makeCanvasDecal('mat_range_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timber, primaryColor: '#E6B84C', accentColor: pal.cloth });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('range_lintel_crest', crestPlaque, heraldryMat, [0.46 * S, 0.46 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: pavGroup });

    const bullseyeMat = makeCanvasDecal('mat_archery_bullseye', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rMax = w * 0.48;
        ctx2d.fillStyle = '#D8B464';
        ctx2d.fillRect(0, 0, w, h);
        const rings = [
            [1.00, '#F5EFE2'],
            [0.80, '#2B303A'],
            [0.60, '#2F6FD6'],
            [0.40, '#C93B4B'],
            [0.20, '#F2C14E']
        ];
        for (const [frac, col] of rings) {
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rMax * frac, 0, Math.PI * 2);
            ctx2d.fillStyle = col;
            ctx2d.fill();
            ctx2d.lineWidth = 4;
            ctx2d.strokeStyle = '#3B2818';
            ctx2d.stroke();
        }
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax * 0.05, 0, Math.PI * 2);
        ctx2d.fillStyle = '#8C232C';
        ctx2d.fill();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.72, metalness: 0.02 });

    const rD = L.rDrum;
    const hT = L.drumThick * 0.5;
    const drumGeo = makeLatheProfile([
        [0, -hT],
        [rD * 0.92, -hT],
        [rD, -hT + 0.03 * S],
        [rD, hT - 0.03 * S],
        [rD * 0.92, hT],
        [0, hT]
    ], 20);
    drumGeo.rotateX(Math.PI * 0.5);

    const arrowTipGeo = makeLatheProfile([[0, 0], [0.022 * S, 0.01 * S], [0, 0.06 * S]], 8);
    arrowTipGeo.rotateX(-Math.PI * 0.5);
    const fletchGeo = makeRoundedBox(0.012 * S, 0.065 * S, 0.13 * S, 0.004 * S, 1, 2.5);

    const targetSpan = L.pavW * 0.33;
    const targetZ = L.pavZ + 0.10 * S;
    const targetCenterY = turfTopY + 0.94 * S;

    for (let i = 0; i < L.targetCount; i++) {
        const frac = L.targetCount === 1 ? 0 : (i / (L.targetCount - 1)) * 2 - 1;
        const tx = frac * targetSpan;
        const tGroup = makeGroup(`archery_target_${i + 1}`);
        tGroup.position.set(tx, 0, targetZ);
        pavGroup.add(tGroup);

        const legTopY = targetCenterY + rD * 0.72;
        const legBotY = turfTopY - 0.02 * S;
        makeStrutBetween(`target_${i + 1}_leg_l`, [0.30 * S, legBotY, 0.14 * S], [0.04 * S, legTopY, -0.06 * S], 0.034 * S, matTimber, { parent: tGroup, embed: 0.02 * S });
        makeStrutBetween(`target_${i + 1}_leg_r`, [-0.30 * S, legBotY, 0.14 * S], [-0.04 * S, legTopY, -0.06 * S], 0.034 * S, matTimber, { parent: tGroup, embed: 0.02 * S });
        makeStrutBetween(`target_${i + 1}_leg_b`, [0, legBotY, -0.44 * S], [0, legTopY, -0.08 * S], 0.034 * S, matTimber, { parent: tGroup, embed: 0.02 * S });

        const ledger = makeMesh(`target_${i + 1}_ledger`, makeRoundedBox(0.68 * S, 0.07 * S, 0.11 * S, 0.015 * S, 1, 2.5), matTimber);
        ledger.position.set(0, targetCenterY - rD * 0.86, 0.08 * S);
        tGroup.add(ledger);

        const drumHolder = makeGroup(`target_${i + 1}_drum_holder`);
        drumHolder.position.set(0, targetCenterY, 0.04 * S);
        drumHolder.rotation.x = -0.10;
        tGroup.add(drumHolder);

        const drumMesh = markNamedPart(makeMesh(`target_${i + 1}_drum`, drumGeo, matStraw));
        drumHolder.add(drumMesh);

        mountSurfaceDecal(`target_${i + 1}_bullseye`, drumMesh, bullseyeMat, [rD * 1.78, rD * 1.78], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: drumHolder
        });

        const arrowSpecs = [
            [0.03 * S, 0.04 * S, 0.06, -0.04],
            [-0.14 * S, 0.11 * S, -0.05, 0.08],
            [0.12 * S, -0.10 * S, 0.04, 0.06]
        ];
        const numArrows = i % 2 === 0 ? 3 : 2;
        for (let a = 0; a < numArrows; a++) {
            const [ax, ay, pitchOff, yawOff] = arrowSpecs[a];
            const arrowLen = 0.56 * S;
            const endX = ax + Math.sin(yawOff) * arrowLen;
            const endY = ay + Math.sin(pitchOff) * arrowLen;
            const startZ = hT - 0.05 * S;
            const endZ = hT + arrowLen;
            makeStrutBetween(
                `target_${i + 1}_arrow_${a + 1}_shaft`,
                [ax, ay, startZ], [endX, endY, endZ],
                0.011 * S, matTimber, { parent: drumHolder, embed: 0.01 * S }
            );
            const flMesh = makeMesh(`target_${i + 1}_arrow_${a + 1}_fletch`, fletchGeo, matFletch);
            flMesh.position.set(endX, endY, endZ - 0.06 * S);
            flMesh.rotation.set(-pitchOff, yawOff, (a * 0.9) + (rand() - 0.5) * 0.3);
            drumHolder.add(flMesh);
        }
    }
    drumGeo.dispose();
    arrowTipGeo.dispose();
    fletchGeo.dispose();

    const eavesLanternX = Math.min(postHalfX - 0.65 * S, 1.05 * S);
    const eavesLanternY = lintelY - 0.44 * S;
    makeStrutBetween('eaves_lantern_chain', [eavesLanternX, lintelY - 0.06 * S, frontPostZ + 0.08 * S], [eavesLanternX, eavesLanternY + 0.16 * S, frontPostZ + 0.08 * S], 0.014 * S, matIron, { parent: pavGroup, embed: 0.015 * S });
    const lCapGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.11 * S, 0.06 * S], [0.03 * S, 0.13 * S], [0, 0.13 * S]], 10);
    const lCoreGeo = makeRoundedBox(0.16 * S, 0.22 * S, 0.16 * S, 0.03 * S, 2, 2.4);
    const lBaseGeo = makeRoundedBox(0.20 * S, 0.05 * S, 0.20 * S, 0.015 * S, 1, 2.5);

    const eCap = makeMesh('eaves_lantern_cap', lCapGeo, matIron);
    eCap.position.set(eavesLanternX, eavesLanternY + 0.10 * S, frontPostZ + 0.08 * S);
    const eCore = markNamedPart(makeMesh('eaves_lantern_core', lCoreGeo, matGlow, false));
    eCore.position.set(eavesLanternX, eavesLanternY, frontPostZ + 0.08 * S);
    const eBase = makeMesh('eaves_lantern_base', lBaseGeo, matIron);
    eBase.position.set(eavesLanternX, eavesLanternY - 0.12 * S, frontPostZ + 0.08 * S);
    pavGroup.add(eCap, eCore, eBase);

    const firingPlank = markNamedPart(makeMesh('firing_line_plank', bakeConvexEdgeHighlight(makeRoundedBox(L.pavW * 0.72, 0.07 * S, 0.28 * S, 0.02 * S, 2, 2.5)), matTimber));
    firingPlank.position.set(0, turfTopY + 0.015 * S, L.firingZ);
    animGroup.add(firingPlank);

    const pegGeo = makeRoundedBox(0.06 * S, 0.12 * S, 0.06 * S, 0.015 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const peg = makeMesh(`firing_peg_${sx > 0 ? 'l' : 'r'}`, pegGeo, matIron);
        peg.position.set(sx * (L.pavW * 0.34), turfTopY + 0.04 * S, L.firingZ);
        animGroup.add(peg);
    }
    pegGeo.dispose();

    const fenceX = -L.plinthW * 0.5 + 0.34 * S;
    const fencePostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.78 * S, 0.14 * S, 0.025 * S, 1, 2.5));
    const fenceZs = [L.pavZ + 0.95 * S, 0.55 * S, L.firingZ + 0.12 * S];
    for (let fi = 0; fi < fenceZs.length; fi++) {
        const fp = makeMesh(`side_fence_post_${fi + 1}`, fencePostGeo, matTimber);
        fp.position.set(fenceX, turfTopY + 0.37 * S, fenceZs[fi]);
        fp.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(fp);
    }
    fencePostGeo.dispose();
    for (const ry of [turfTopY + 0.28 * S, turfTopY + 0.58 * S]) {
        makeStrutBetween(`side_fence_rail_${ry > turfTopY + 0.4 * S ? 'top' : 'bot'}`, [fenceX, ry, fenceZs[0]], [fenceX, ry, fenceZs[2]], 0.036 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
    }

    const stakeGeo = makeRoundedBox(0.07 * S, 0.36 * S, 0.07 * S, 0.015 * S, 1, 2.5);
    for (const [si, sz] of [[1, 0.05 * S], [2, 0.85 * S]]) {
        const st = makeMesh(`yardage_stake_${si}`, stakeGeo, matTimber);
        st.position.set(L.plinthW * 0.5 - 0.42 * S, turfTopY + 0.16 * S, sz);
        st.rotation.y = 0.2 * si;
        animGroup.add(st);
    }
    stakeGeo.dispose();

    const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.13, scaleX: 1.25, scaleY: 0.82, scaleZ: 1.1 });
    const bushCoords = [
        [1, L.plinthW * 0.5 - 0.48 * S, L.plinthD * 0.5 - 0.48 * S],
        [2, -L.plinthW * 0.5 + 0.48 * S, L.plinthD * 0.5 - 0.48 * S],
        [3, L.plinthW * 0.5 - 0.48 * S, -L.plinthD * 0.5 + 0.48 * S]
    ];
    for (const [bi, bx, bz] of bushCoords) {
        const b = makeMesh(`range_bush_${bi}`, bushGeo, matTurf);
        b.position.set(bx, turfTopY + 0.16 * S, bz);
        animGroup.add(b);
    }
    bushGeo.dispose();

    const rackX = -L.pavW * 0.34;
    const rackZ = L.firingZ + 0.34 * S;

    if (L.hasBannerAndRack) {
        const poleX = L.plinthW * 0.5 - 0.52 * S;
        const poleZ = L.firingZ - 0.10 * S;
        const poleH = 2.95 * S;
        const poleMesh = markNamedPart(makeMesh('guild_banner_pole', makeLatheProfile([
            [0, 0], [0.09 * S, 0], [0.08 * S, 0.25 * S], [0.055 * S, poleH - 0.18 * S], [0.075 * S, poleH - 0.10 * S], [0, poleH]
        ], 12), matTimber));
        poleMesh.position.set(poleX, turfTopY - 0.02 * S, poleZ);
        animGroup.add(poleMesh);

        const finial = makeMesh('guild_banner_finial', makeLatheProfile([
            [0, 0], [0.065 * S, 0.06 * S], [0.03 * S, 0.18 * S], [0, 0.28 * S]
        ], 10), matBrass);
        finial.position.set(poleX, turfTopY + poleH - 0.04 * S, poleZ);
        animGroup.add(finial);

        const crossBarY = turfTopY + poleH - 0.36 * S;
        makeStrutBetween('guild_banner_crossbar', [poleX - 0.42 * S, crossBarY, poleZ], [poleX + 0.26 * S, crossBarY, poleZ], 0.026 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

        const flagPivot = mountPivotAtLocal('flag_pivot', animGroup, [poleX - 0.08 * S, crossBarY - 0.02 * S, poleZ], {
            role: 'cloth_chain', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 25], z: [-25, 25] }
        });
        const bannerGeo = makeSubdividedSheet(0.56 * S, 1.18 * S, 0.024 * S, {
            segX: 4, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.58,
            curveZ: 0.08 * S, pleatAmp: 0.026 * S, pleatCount: 2, centered: false
        });
        const bannerRes = bindAutoSkinByAxis('range_guild_banner', bannerGeo, matCloth, {
            boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true,
            parent: flagPivot, ignoreGroundAlign: true, shadow: true
        });
        bannerRes.mesh.receiveShadow = false;
        markNamedPart(bannerRes.mesh);

        const pLanternY = turfTopY + 1.88 * S;
        const pLanternX = poleX - 0.36 * S;
        makeStrutBetween('pole_lantern_arm', [poleX, pLanternY + 0.30 * S, poleZ], [pLanternX - 0.06 * S, pLanternY + 0.30 * S, poleZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('pole_lantern_chain', [pLanternX, pLanternY + 0.30 * S, poleZ], [pLanternX, pLanternY + 0.14 * S, poleZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        const pCap = makeMesh('pole_lantern_cap', lCapGeo, matIron);
        pCap.position.set(pLanternX, pLanternY + 0.10 * S, poleZ);
        const pCore = markNamedPart(makeMesh('pole_lantern_core', lCoreGeo, matGlow, false));
        pCore.position.set(pLanternX, pLanternY, poleZ);
        const pBase = makeMesh('pole_lantern_base', lBaseGeo, matIron);
        pBase.position.set(pLanternX, pLanternY - 0.12 * S, poleZ);
        animGroup.add(pCap, pCore, pBase);

        const rackGroup = makeGroup('archery_bow_rack_group');
        rackGroup.position.set(rackX, 0, rackZ);
        animGroup.add(rackGroup);

        for (const sx of [-0.42 * S, 0.42 * S]) {
            makeStrutBetween(`rack_post_${sx > 0 ? 'l' : 'r'}`, [sx, turfTopY - 0.02 * S, 0], [sx, turfTopY + 1.08 * S, 0], 0.042 * S, matTimber, { parent: rackGroup, embed: 0.02 * S });
            const foot = makeMesh(`rack_foot_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.12 * S, 0.09 * S, 0.48 * S, 0.02 * S, 1, 2.5), matTimber);
            foot.position.set(sx, turfTopY + 0.03 * S, 0);
            rackGroup.add(foot);
        }
        makeStrutBetween('rack_bar_top', [-0.46 * S, turfTopY + 0.96 * S, 0], [0.46 * S, turfTopY + 0.96 * S, 0], 0.032 * S, matTimber, { parent: rackGroup, embed: 0.02 * S });
        makeStrutBetween('rack_bar_bot', [-0.46 * S, turfTopY + 0.34 * S, 0], [0.46 * S, turfTopY + 0.34 * S, 0], 0.032 * S, matTimber, { parent: rackGroup, embed: 0.02 * S });

        const bowGeo = makeTaperedTube([
            [0, -0.46 * S, 0.06 * S],
            [0, -0.26 * S, 0.14 * S],
            [0, 0, 0.08 * S],
            [0, 0.26 * S, 0.14 * S],
            [0, 0.46 * S, 0.06 * S]
        ], [0.014 * S, 0.024 * S, 0.028 * S, 0.024 * S, 0.014 * S], 16, 8);
        for (const [bi, bx] of [[-0.20 * S], [0.04 * S]].entries()) {
            const bowX = bx[0];
            const bowMesh = markNamedPart(makeMesh(`rack_recurve_bow_${bi + 1}`, bowGeo, matTimber));
            bowMesh.position.set(bowX, turfTopY + 0.65 * S, 0.02 * S);
            bowMesh.rotation.y = 0.22;
            rackGroup.add(bowMesh);
            makeStrutBetween(`rack_bow_string_${bi + 1}`, [bowX, turfTopY + 0.19 * S, 0.08 * S], [bowX, turfTopY + 1.11 * S, 0.08 * S], 0.006 * S, matLeather, { parent: rackGroup, embed: 0.01 * S });
        }
        bowGeo.dispose();

        const quiverGeo = makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.115 * S, 0.56 * S], [0.125 * S, 0.62 * S], [0, 0.62 * S]
        ], 12);
        const quiverMesh = markNamedPart(makeMesh('rack_standing_quiver', quiverGeo, matLeather));
        quiverMesh.position.set(0.28 * S, turfTopY - 0.01 * S, 0.06 * S);
        rackGroup.add(quiverMesh);
        quiverGeo.dispose();

        for (let qa = 0; qa < 3; qa++) {
            const qAng = qa * 2.1;
            const qx = 0.28 * S + Math.cos(qAng) * 0.045 * S;
            const qz = 0.06 * S + Math.sin(qAng) * 0.045 * S;
            makeStrutBetween(`quiver_arrow_${qa + 1}`, [qx, turfTopY + 0.52 * S, qz], [qx + Math.cos(qAng) * 0.04 * S, turfTopY + 0.86 * S, qz + Math.sin(qAng) * 0.04 * S], 0.010 * S, matTimber, { parent: rackGroup, embed: 0.02 * S });
        }

        const rBale = 0.24 * S;
        const baleGeo = makeLatheProfile([
            [0, -0.34 * S], [rBale * 0.92, -0.34 * S], [rBale, -0.30 * S],
            [rBale, 0.30 * S], [rBale * 0.92, 0.34 * S], [0, 0.34 * S]
        ], 14);
        baleGeo.rotateZ(Math.PI * 0.5);
        const baleCoords = [
            [1, -L.plinthW * 0.5 + 0.68 * S, turfTopY + rBale - 0.02 * S, -L.plinthD * 0.5 + 0.56 * S, 0.14],
            [2, -L.plinthW * 0.5 + 1.38 * S, turfTopY + rBale - 0.02 * S, -L.plinthD * 0.5 + 0.52 * S, -0.08],
            [3, -L.plinthW * 0.5 + 1.02 * S, turfTopY + rBale * 2.75 - 0.04 * S, -L.plinthD * 0.5 + 0.54 * S, 0.05]
        ];
        for (const [bi, bx, by, bz, ry] of baleCoords) {
            const bm = makeMesh(`spare_straw_bale_${bi}`, baleGeo, matStraw);
            bm.position.set(bx, by, bz);
            bm.rotation.y = ry;
            animGroup.add(bm);
        }
        baleGeo.dispose();
    }

    lCapGeo.dispose();
    lCoreGeo.dispose();
    lBaseGeo.dispose();

    addSocket('front_entry', animGroup, [0, turfTopY, L.plinthD * 0.5 - 0.35 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.16 * S, L.pavZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('quiver_slot', animGroup, [rackX, turfTopY + 0.65 * S, rackZ], [0, 0, 0], { accepts: ['ammo_quiver', 'weapon_ranged'] });

    addAutoCollider(plinth, { name: 'col_range_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(pavGroup, { name: 'col_range_pavilion', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_range_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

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