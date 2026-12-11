// Asset: goblin_war_tent | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Blueprint: Squat vinyl_chibi goblin war tent with flared stitched-hide roof, bone-horn ridge, recessed hearth alcove, skinned clan banner, brazier, and spike palisades.
export const meta = {
    id: 'goblin_war_tent',
    name: 'Goblin War Tent',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_brazier', 'equippable_sockets'],
    sceneTags: ['building', 'tent', 'goblin', 'war_camp', 'fantasy', 'rts', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_hide', options: ['crimson_hide', 'swamp_raider', 'ash_clan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tentWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.3 },
        hasWarBannerAndBrazier: { type: 'boolean', group: 'structure', default: true },
        hasSpikePalisade: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson War Tent', values: { colorway: 'crimson_hide', accentColor: '', tentWidth: 4.2, hasWarBannerAndBrazier: true, hasSpikePalisade: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Outpost Tent', values: { colorway: 'swamp_raider', accentColor: '', tentWidth: 3.6, hasWarBannerAndBrazier: false, hasSpikePalisade: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Warchief Command Tent', values: { colorway: 'crimson_hide', accentColor: '', tentWidth: 4.8, hasWarBannerAndBrazier: true, hasSpikePalisade: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Raid Camp', values: { colorway: 'ash_clan', accentColor: '#FF9E2C', tentWidth: 4.2, hasWarBannerAndBrazier: true, hasSpikePalisade: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Fortified Swamp Tent', values: { colorway: 'swamp_raider', accentColor: '#76FF03', tentWidth: 4.5, hasWarBannerAndBrazier: false, hasSpikePalisade: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['goblin_watchtower', 'goblin_war_drum', 'goblin_raider_chibi', 'goblin_loot_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile, makeFaceted,
        makeTaperedTube, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_hide', 'swamp_raider', 'ash_clan'], 'crimson_hide');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tentWidth = clamp(options.tentWidth, 3.6, 4.8, 4.2);
    const hasWarBannerAndBrazier = options.hasWarBannerAndBrazier !== undefined ? Boolean(options.hasWarBannerAndBrazier) : true;
    const hasSpikePalisade = options.hasSpikePalisade !== undefined ? Boolean(options.hasSpikePalisade) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tentWidth, hasWarBannerAndBrazier, hasSpikePalisade, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_hide: { hide: '#9E3832', patch: '#C87D4B', timber: '#6B4426', earth: '#6D5C4B', bone: '#E8DEC6', glow: '#FF9E2C' },
        swamp_raider: { hide: '#4E6B42', patch: '#8A7348', timber: '#593F27', earth: '#575B4B', bone: '#DDD7BF', glow: '#9AE63A' },
        ash_clan: { hide: '#564E54', patch: '#9A483A', timber: '#4C3628', earth: '#585356', bone: '#E2D8C8', glow: '#FF7A2F' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_hide;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hasWarBannerAndBrazier,
        hasSpikePalisade,
        plinthW: (tentWidth + 1.45) * S,
        plinthH: 0.24 * S,
        plinthD: 5.0 * S,
        wallW: tentWidth * S,
        wallH: 1.95 * S,
        wallD: 3.35 * S,
        roofW: (tentWidth + 0.88) * S,
        roofD: 4.18 * S,
        pitchH: 1.92 * S,
        roofThick: 0.16 * S,
        roofSag: Math.max(0.11, roleProfile.roofSag || 0.12) * S
    });

    const matHide = makeMat('mat_tent_hide', 'primary_surface', { color: pal.hide, roughness: 0.78, metalness: 0.02, microKind: 'leather', weathering: 'subtle' });
    const matPatch = makeMat('mat_tent_patch', 'cloth_accent', { color: pal.patch, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matTimber = makeMat('mat_tent_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.03, microKind: 'bark' });
    const matEarth = makeMat('mat_tent_earth', 'stone_mineral', { color: pal.earth, roughness: 0.90, metalness: 0.01, microKind: 'stone' });
    const matRock = makeMat('mat_tent_rock', 'stone_mineral', { color: '#70757D', roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matBone = makeMat('mat_tent_bone', 'secondary_trim', { color: pal.bone, roughness: 0.52, metalness: 0.04, microKind: 'horn_bone' });
    const matIron = makeMat('mat_tent_iron', 'metal_hardware', { color: '#393F49', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_tent_brass', 'metal_hardware', { color: '#C99742', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matRope = makeMat('mat_tent_rope', 'cloth_accent', { color: '#B59668', roughness: 0.86, metalness: 0.01, microKind: 'woven_basket' });
    const matGlow = makeMat('mat_tent_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_hide;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tent_hide) matByName.mat_tent_hide.color.set(p.hide);
        if (matByName.mat_tent_patch) matByName.mat_tent_patch.color.set(p.patch);
        if (matByName.mat_tent_timber) matByName.mat_tent_timber.color.set(p.timber);
        if (matByName.mat_tent_earth) matByName.mat_tent_earth.color.set(p.earth);
        if (matByName.mat_tent_bone) matByName.mat_tent_bone.color.set(p.bone);
        if (matByName.mat_tent_glow) {
            matByName.mat_tent_glow.color.set(g);
            setDayEmissive(matByName.mat_tent_glow, g, 0.28);
            setNightEmissive(matByName.mat_tent_glow, g, 1.55);
        }
    });

    // 1. Miniature Diorama Plinth & Packed-Earth Floor Pad
    const plinth = markNamedPart(makeMesh('tent_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matEarth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const floorPad = makeMesh('tent_dirt_pad', makeRoundedBox(L.plinthW - 0.36 * S, 0.06 * S, L.plinthD - 0.36 * S, 0.025 * S, 1, 2.5), matRock);
    floorPad.position.set(0, L.plinthH + 0.015 * S, 0);
    animGroup.add(floorPad);

    const plinthTopY = L.plinthH + 0.03 * S;
    const wallBaseY = plinthTopY - 0.02 * S;

    // 2. Primary Tapered Hide Walls, Skirt & Flared Stitched Roof
    const wallMesh = markNamedPart(makeMesh('tent_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.14 * S, 2, 2.4, 0.84), matHide));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const hideSkirt = makeMesh('tent_hide_skirt', makeRoundedBox(L.wallW + 0.12 * S, 0.48 * S, L.wallD + 0.12 * S, 0.08 * S, 2, 2.45, 0.92), matPatch);
    hideSkirt.position.set(0, wallBaseY + 0.24 * S, 0);
    animGroup.add(hideSkirt);

    const roofBaseY = wallBaseY + L.wallH - 0.08 * S;
    const roofMesh = markNamedPart(makeMesh('tent_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matHide));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    // Matching Gable Infills (ridgeAxis: 'x')
    const gHalfD = L.wallD * 0.41;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.41, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gable = makeMesh(`tent_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matHide);
        gable.position.set(sgn * (L.wallW * 0.39), roofBaseY, 0);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    // Ridge Beam & Protruding Crossed Bone Horns on Both Ends
    const ridgeY = roofBaseY + L.pitchH + 0.05 * S;
    const ridgeBeam = markNamedPart(makeMesh('tent_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.34 * S, 0.22 * S, 0.22 * S, 0.05 * S, 2, 2.5)), matTimber));
    ridgeBeam.position.set(0, ridgeY, 0);
    animGroup.add(ridgeBeam);

    for (const sx of [-1, 1]) {
        const capX = sx * (L.roofW * 0.5 + 0.14 * S);
        const capBand = makeMesh(`ridge_iron_band_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.14 * S, 0.26 * S, 0.26 * S, 0.03 * S, 1, 2.5), matIron);
        capBand.position.set(capX, ridgeY, 0);
        animGroup.add(capBand);
        for (const sz of [-1, 1]) {
            const hornGeo = makeTaperedTube(
                [
                    [capX - sx * 0.04 * S, ridgeY - 0.02 * S, 0],
                    [capX + sx * 0.24 * S, ridgeY + 0.22 * S, sz * 0.22 * S],
                    [capX + sx * 0.44 * S, ridgeY + 0.56 * S, sz * 0.36 * S]
                ],
                [0.08 * S, 0.055 * S, 0.015 * S],
                8, 7
            );
            const horn = makeMesh(`ridge_horn_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, hornGeo, matBone);
            animGroup.add(horn);
        }
    }

    // Stitched Leather Roof Patches (Top-Down & Back-3/4 Visual Interest)
    const patchConfigs = [
        { id: 1, x: -L.roofW * 0.22, z: L.roofD * 0.22, rotX: 0.68, rotY: 0.08 },
        { id: 2, x: L.roofW * 0.20, z: -L.roofD * 0.22, rotX: -0.68, rotY: -0.10 }
    ];
    for (const pc of patchConfigs) {
        const py = roofBaseY + evalFlaredRoofY(pc.x, pc.z, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + L.roofThick * 0.62;
        const patch = makeMesh(`roof_patch_${pc.id}`, makeRoundedBox(0.88 * S, 0.05 * S, 0.66 * S, 0.018 * S, 1, 2.4), matPatch);
        patch.position.set(pc.x, py, pc.z);
        patch.rotation.set(pc.rotX, pc.rotY, 0);
        animGroup.add(patch);
    }

    // 3. Corner Timber Support Poles, Guy Ropes & Ground Stakes (Clamped Inside Plinth)
    const stakeMaxX = L.plinthW * 0.5 - 0.22 * S;
    const stakeMaxZ = L.plinthD * 0.5 - 0.22 * S;
    const stakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.36 * S, 0.11 * S, 0.02 * S, 1, 2.5, 0.72));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const botX = sx * (L.wallW * 0.49);
            const botZ = sz * (L.wallD * 0.49);
            const topX = sx * (L.wallW * 0.43);
            const topZ = sz * (L.wallD * 0.43);
            makeStrutBetween(`tent_pole_${tag}`, [botX, wallBaseY, botZ], [topX, roofBaseY + 0.18 * S, topZ], 0.095 * S, matTimber, { parent: animGroup, embed: 0.04 * S });

            const stX = sx * Math.min(L.wallW * 0.5 + 0.48 * S, stakeMaxX);
            const stZ = sz * Math.min(L.wallD * 0.5 + 0.52 * S, stakeMaxZ);
            const stake = makeMesh(`tent_stake_${tag}`, stakeGeo, matTimber);
            stake.position.set(stX, plinthTopY + 0.14 * S, stZ);
            stake.rotation.set(sz * 0.22, 0, -sx * 0.22);
            animGroup.add(stake);

            const eaveX = sx * (L.roofW * 0.46);
            const eaveZ = sz * (L.roofD * 0.46);
            const eaveY = roofBaseY + evalFlaredRoofY(eaveX, eaveZ, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x');
            makeStrutBetween(`guy_rope_${tag}`, [eaveX, eaveY, eaveZ], [stX, plinthTopY + 0.20 * S, stZ], 0.022 * S, matRope, { parent: animGroup, embed: 0.02 * S });
        }
    }
    stakeGeo.dispose();

    // 4. Recessed Front Entrance Alcove, Draped Flaps, Crossed Tusks & Clan Crest Decal
    const frontZ = L.wallD * 0.5;
    const entryAlcove = markNamedPart(makeMesh('tent_entry_alcove', makeRecessedPanel(1.38 * S, 1.72 * S, 0.34 * S, 0.13 * S, 0.24 * S, 0.025 * S), matTimber));
    entryAlcove.position.set(0, wallBaseY + 0.86 * S, frontZ + 0.04 * S);
    animGroup.add(entryAlcove);

    // Interior Warm Hearth Glow (Localized Accent <= 10%)
    const hearthGlow = makeMesh('tent_interior_glow', makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.3, scaleY: 0.72, scaleZ: 0.65 }), matGlow, false);
    hearthGlow.position.set(0, wallBaseY + 0.32 * S, frontZ + 0.02 * S);
    animGroup.add(hearthGlow);

    // Draped Tied-Back Hide Entry Flaps
    for (const sgn of [-1, 1]) {
        const flapGeo = makeSubdividedSheet(0.46 * S, 1.48 * S, 0.04 * S, {
            segX: 4, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: 0.12 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: true
        });
        const flap = makeMesh(`entry_flap_${sgn > 0 ? 'l' : 'r'}`, flapGeo, matPatch);
        flap.position.set(sgn * 0.62 * S, wallBaseY + 0.84 * S, frontZ + 0.22 * S);
        flap.rotation.set(0, sgn * 0.36, -sgn * 0.16);
        animGroup.add(flap);

        const tuskGeo = makeTaperedTube(
            [
                [sgn * 0.74 * S, wallBaseY + 0.04 * S, frontZ + 0.24 * S],
                [sgn * 0.82 * S, wallBaseY + 0.96 * S, frontZ + 0.30 * S],
                [sgn * 0.36 * S, wallBaseY + 1.84 * S, frontZ + 0.36 * S]
            ],
            [0.095 * S, 0.072 * S, 0.022 * S],
            8, 7
        );
        const tusk = makeMesh(`entry_tusk_${sgn > 0 ? 'l' : 'r'}`, tuskGeo, matBone);
        animGroup.add(tusk);
    }

    // Front Awning & Struts
    const entryAwning = markNamedPart(makeMesh('tent_entry_awning', makeRoundedBox(1.88 * S, 0.13 * S, 0.84 * S, 0.04 * S, 2, 2.4), matHide));
    entryAwning.position.set(0, wallBaseY + 1.92 * S, frontZ + 0.38 * S);
    entryAwning.rotation.x = 0.28;
    animGroup.add(entryAwning);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`awning_brace_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.76 * S, wallBaseY + 1.38 * S, frontZ + 0.04 * S], [sgn * 0.76 * S, wallBaseY + 1.82 * S, frontZ + 0.68 * S], 0.048 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    }

    // Lintel Shield + 512px Procedural Goblin Clan War Crest Decal
    const lintelShield = markNamedPart(makeMesh('tent_lintel_shield', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.62 * S, 0.10 * S, 0.03 * S, 2, 2.5)), matIron));
    lintelShield.position.set(0, wallBaseY + 2.18 * S, frontZ + 0.42 * S);
    lintelShield.rotation.x = -0.10;
    animGroup.add(lintelShield);

    const crestMat = makeCanvasDecal('mat_tent_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#33241C';
        ctx.beginPath();
        ctx.roundRect(24, 24, w - 48, h - 48, 36);
        ctx.fill();
        ctx.strokeStyle = '#C99742';
        ctx.lineWidth = 18;
        ctx.stroke();
        // Crossed jagged goblin blades
        ctx.strokeStyle = '#B8C4D0';
        ctx.lineWidth = 24;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(96, 110); ctx.lineTo(w - 96, h - 110);
        ctx.moveTo(w - 96, 110); ctx.lineTo(96, h - 110);
        ctx.stroke();
        // Stylized goblin skull emblem
        ctx.fillStyle = '#E8DEC6';
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.48, 108, 92, 0, 0, Math.PI * 2);
        ctx.fill();
        // Pointed goblin ears
        ctx.beginPath();
        ctx.moveTo(w * 0.5 - 92, h * 0.44); ctx.lineTo(w * 0.5 - 178, h * 0.34); ctx.lineTo(w * 0.5 - 88, h * 0.56);
        ctx.moveTo(w * 0.5 + 92, h * 0.44); ctx.lineTo(w * 0.5 + 178, h * 0.34); ctx.lineTo(w * 0.5 + 88, h * 0.56);
        ctx.fill();
        // Fierce eye sockets
        ctx.fillStyle = '#9E3832';
        ctx.beginPath();
        ctx.ellipse(w * 0.5 - 42, h * 0.46, 24, 18, -0.25, 0, Math.PI * 2);
        ctx.ellipse(w * 0.5 + 42, h * 0.46, 24, 18, 0.25, 0, Math.PI * 2);
        ctx.fill();
        // Grinning fangs
        ctx.fillStyle = '#2B1F19';
        ctx.fillRect(w * 0.5 - 52, h * 0.60, 104, 24);
        ctx.fillStyle = '#E8DEC6';
        for (const fx of [-36, -12, 12, 36]) {
            ctx.beginPath();
            ctx.moveTo(w * 0.5 + fx - 8, h * 0.60);
            ctx.lineTo(w * 0.5 + fx, h * 0.60 + 22);
            ctx.lineTo(w * 0.5 + fx + 8, h * 0.60);
            ctx.fill();
        }
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.14 });
    mountSurfaceDecal('tent_clan_crest', lintelShield, crestMat, [0.64 * S, 0.52 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: lintelShield });

    // 5. Asymmetric Rear Chimney, Supply Crates, Barrel & Side War Drum (Back-3/4 + Top-Down Detail)
    const chimX = -L.wallW * 0.24;
    const chimZ = -L.wallD * 0.22;
    const chimBaseY = roofBaseY + evalFlaredRoofY(chimX, chimZ, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') - 0.08 * S;
    const smokeVent = makeMesh('tent_smoke_vent', makeRoundedBox(0.54 * S, 0.34 * S, 0.54 * S, 0.05 * S, 2, 2.4), matIron);
    smokeVent.position.set(chimX, chimBaseY + 0.14 * S, chimZ);
    animGroup.add(smokeVent);

    const chimPipeGeo = makeTaperedTube(
        [
            [chimX, chimBaseY + 0.24 * S, chimZ],
            [chimX - 0.08 * S, chimBaseY + 0.84 * S, chimZ - 0.06 * S],
            [chimX - 0.02 * S, chimBaseY + 1.38 * S, chimZ - 0.02 * S]
        ],
        [0.16 * S, 0.14 * S, 0.17 * S],
        8, 9
    );
    const chimPipe = markNamedPart(makeMesh('tent_chimney_pipe', chimPipeGeo, matIron));
    animGroup.add(chimPipe);

    const chimCap = makeMesh('tent_chimney_cap', makeLatheProfile([[0, 0], [0.26 * S, 0], [0.22 * S, 0.06 * S], [0.06 * S, 0.18 * S], [0, 0.20 * S]], 10), matIron);
    chimCap.position.set(chimX - 0.02 * S, chimBaseY + 1.44 * S, chimZ - 0.02 * S);
    animGroup.add(chimCap);

    // Rear Supply Crates & Barrel (Strictly Clamped Inside Plinth)
    const rearZ = -L.wallD * 0.5 - 0.38 * S;
    const crate1 = makeMesh('rear_crate_1', bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.52 * S, 0.52 * S, 0.03 * S, 1, 2.5)), matTimber);
    crate1.position.set(0.62 * S, plinthTopY + 0.25 * S, rearZ);
    crate1.rotation.y = 0.14;
    const crate2 = makeMesh('rear_crate_2', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.42 * S, 0.44 * S, 0.03 * S, 1, 2.5)), matTimber);
    crate2.position.set(0.58 * S, plinthTopY + 0.71 * S, rearZ + 0.03 * S);
    crate2.rotation.y = -0.22;
    const barrelGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.27 * S, 0.22 * S], [0.28 * S, 0.36 * S], [0.27 * S, 0.50 * S], [0.22 * S, 0.68 * S], [0, 0.68 * S]
    ], 12);
    const rearBarrel = makeMesh('rear_barrel', barrelGeo, matTimber);
    rearBarrel.position.set(-0.56 * S, plinthTopY - 0.01 * S, rearZ);
    const barrelHoop = makeMesh('rear_barrel_hoop', makeRoundedBox(0.58 * S, 0.08 * S, 0.58 * S, 0.02 * S, 1, 2.5), matIron);
    barrelHoop.position.set(-0.56 * S, plinthTopY + 0.34 * S, rearZ);
    animGroup.add(crate1, crate2, rearBarrel, barrelHoop);

    // Side War Drum on -X Flank
    const drumX = -Math.min(L.wallW * 0.5 + 0.36 * S, L.plinthW * 0.5 - 0.34 * S);
    const drumZ = -0.35 * S;
    const drumGeo = makeLatheProfile([
        [0, -0.26 * S], [0.24 * S, -0.26 * S], [0.28 * S, -0.10 * S], [0.28 * S, 0.10 * S], [0.24 * S, 0.26 * S], [0, 0.26 * S]
    ], 12);
    const warDrum = markNamedPart(makeMesh('side_war_drum', drumGeo, matBone));
    warDrum.position.set(drumX, plinthTopY + 0.46 * S, drumZ);
    warDrum.rotation.z = Math.PI * 0.34;
    animGroup.add(warDrum);
    for (const dz of [-0.22 * S, 0.22 * S]) {
        makeStrutBetween(`drum_stand_${dz > 0 ? 'f' : 'b'}`, [drumX - 0.14 * S, plinthTopY - 0.01 * S, drumZ + dz], [drumX + 0.12 * S, plinthTopY + 0.52 * S, drumZ + dz], 0.036 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
    }

    // Scattered Chiseled Diorama Rocks (Strictly Clamped Inside Plinth)
    const rockSpots = [
        [1, L.plinthW * 0.5 - 0.42 * S, -L.plinthD * 0.5 + 0.44 * S, 0.24 * S],
        [2, -L.plinthW * 0.5 + 0.44 * S, -L.plinthD * 0.5 + 0.48 * S, 0.28 * S],
        [3, L.wallW * 0.38, frontZ + 0.54 * S, 0.20 * S]
    ];
    for (const [ri, rx, rz, rRock] of rockSpots) {
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRock, { wSeg: 7, hSeg: 6, amp: 0.16, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: ri * 17 })));
        const rock = makeMesh(`tent_rock_${ri}`, rockGeo, matRock);
        rock.position.set(rx, plinthTopY + rRock * 0.38, rz);
        rock.rotation.y = (rand() - 0.5) * Math.PI;
        animGroup.add(rock);
    }

    // 6. Structure Knob 1: Skinned Goblin War Banner & Iron Fire Brazier
    if (L.hasWarBannerAndBrazier) {
        const banX = Math.min(L.wallW * 0.5 + 0.42 * S, L.plinthW * 0.5 - 0.34 * S);
        const banZ = Math.min(frontZ + 0.46 * S, L.plinthD * 0.5 - 0.34 * S);
        const banTopY = plinthTopY + 3.45 * S;

        makeStrutBetween('banner_pole', [banX, plinthTopY - 0.02 * S, banZ], [banX + 0.08 * S, banTopY, banZ + 0.04 * S], [0.068 * S, 0.052 * S], matTimber, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('banner_crossbar', [banX - 0.42 * S, banTopY - 0.38 * S, banZ + 0.04 * S], [banX + 0.58 * S, banTopY - 0.34 * S, banZ + 0.04 * S], 0.04 * S, matTimber, { parent: animGroup, embed: 0.02 * S });

        const skullFinial = makeMesh('banner_skull_finial', makeSmoothBlob(0.16 * S, { wSeg: 8, hSeg: 7, amp: 0.12, scaleX: 1.05, scaleY: 1.15, scaleZ: 0.95 }), matBone);
        skullFinial.position.set(banX + 0.08 * S, banTopY + 0.10 * S, banZ + 0.04 * S);
        animGroup.add(skullFinial);

        const bannerGeo = makeSubdividedSheet(0.76 * S, 1.32 * S, 0.03 * S, {
            segX: 5, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.58,
            curveZ: 0.14 * S, pleatAmp: 0.028 * S, pleatCount: 2, centered: false
        });
        const bannerRig = bindAutoSkinByAxis('goblin_war_banner', bannerGeo, matPatch, {
            boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: animGroup
        });
        bannerRig.group.position.set(banX + 0.08 * S, banTopY - 0.38 * S, banZ + 0.08 * S);
        bannerRig.mesh.receiveShadow = false;
        markNamedPart(bannerRig.mesh);

        // Front-Left Iron Fire Brazier (Clamped Inside Plinth)
        const brzX = -Math.min(L.wallW * 0.5 + 0.38 * S, L.plinthW * 0.5 - 0.38 * S);
        const brzZ = Math.min(frontZ + 0.46 * S, L.plinthD * 0.5 - 0.38 * S);
        const brzBowlY = plinthTopY + 0.72 * S;
        const brzBase = makeMesh('brazier_pedestal', makeRoundedBox(0.46 * S, 0.12 * S, 0.46 * S, 0.03 * S, 1, 2.5), matRock);
        brzBase.position.set(brzX, plinthTopY + 0.05 * S, brzZ);
        animGroup.add(brzBase);
        for (let legIdx = 0; legIdx < 3; legIdx++) {
            const ang = (legIdx / 3) * Math.PI * 2 + 0.4;
            makeStrutBetween(`brazier_leg_${legIdx + 1}`, [brzX + Math.cos(ang) * 0.18 * S, plinthTopY + 0.08 * S, brzZ + Math.sin(ang) * 0.18 * S], [brzX + Math.cos(ang) * 0.12 * S, brzBowlY, brzZ + Math.sin(ang) * 0.12 * S], 0.03 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0.02 * S], [0.28 * S, 0.16 * S], [0.32 * S, 0.26 * S],
            [0.26 * S, 0.26 * S], [0.20 * S, 0.14 * S], [0, 0.12 * S]
        ], 12);
        const brzBowl = markNamedPart(makeMesh('brazier_bowl', bowlGeo, matIron));
        brzBowl.position.set(brzX, brzBowlY - 0.02 * S, brzZ);
        const brzCoals = makeMesh('brazier_coals', makeSmoothBlob(0.20 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.12, scaleY: 0.65, scaleZ: 1.12 }), matGlow, false);
        brzCoals.position.set(brzX, brzBowlY + 0.16 * S, brzZ);
        animGroup.add(brzBowl, brzCoals);
    }

    // 7. Structure Knob 2: Defensive Sharpened-Log Spike Palisades (Clamped Inside Plinth)
    if (L.hasSpikePalisade) {
        const palMaxX = L.plinthW * 0.5 - 0.24 * S;
        const spikeGeo = makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.088 * S, 0.78 * S], [0.055 * S, 1.08 * S], [0, 1.24 * S]
        ], 8);
        for (const sx of [-1, 1]) {
            const px = sx * Math.min(L.wallW * 0.5 + 0.44 * S, palMaxX);
            const zList = [-0.92 * S, -0.34 * S, 0.24 * S];
            for (const [idx, pz] of zList.entries()) {
                const sp = makeMesh(`palisade_spike_${sx > 0 ? 'l' : 'r'}_${idx + 1}`, spikeGeo, matTimber);
                sp.position.set(px, plinthTopY - 0.02 * S, pz);
                sp.rotation.set((rand() - 0.5) * 0.08, 0, -sx * (0.24 + (rand() - 0.5) * 0.06));
                animGroup.add(sp);
            }
            makeStrutBetween(`palisade_rail_${sx > 0 ? 'l' : 'r'}`, [px + sx * 0.12 * S, plinthTopY + 0.48 * S, -1.04 * S], [px + sx * 0.12 * S, plinthTopY + 0.48 * S, 0.36 * S], 0.048 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        }
        spikeGeo.dispose();
    }

    // 8. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, plinthTopY, frontZ + 0.52 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, ridgeY + 0.14 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.wallW * 0.34, wallBaseY + 1.28 * S, frontZ + 0.06 * S], [0, 0, 0], { accepts: ['shield', 'weapon_melee', 'prop_small'] });

    addAutoCollider(plinth, { name: 'col_tent_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([wallMesh, roofMesh], { name: 'col_tent_body', type: 'box', parentNode: animGroup, layer: 'architecture' });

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