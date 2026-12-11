// Asset: medieval_siege_trebuchet | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Rig: rotary_mechanism (barrel_pitch_pivot -> counterweight_pivot, rotor_pivot windlass)
// Silhouette: Chunky vinyl_chibi timber A-frame, gravity-plumb counterweight hopper, iron-rimmed siege wheels & asymmetric brazier

export const meta = {
    id: 'medieval_siege_trebuchet',
    name: 'Medieval Siege Trebuchet',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['siege_artillery', 'rotary_mechanism', 'projectile_launcher'],
    sceneTags: ['trebuchet', 'siege', 'medieval', 'catapult', 'turret', 'defense', 'castle'],
    region: ['europe'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_oak', options: ['royal_oak', 'iron_siege', 'crimson_keep'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armAngleRatio: { type: 'number', group: 'proportion', default: 0.25, min: 0.0, max: 1.0, step: 0.05 },
        hasWheelsAndMantlet: { type: 'boolean', group: 'structure', default: true },
        hasFlameBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Oak Siege',
            values: { colorway: 'royal_oak', accentColor: '', armAngleRatio: 0.25, hasWheelsAndMantlet: true, hasFlameBrazier: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Cocked Skid Frame',
            values: { colorway: 'iron_siege', accentColor: '', armAngleRatio: 0.0, hasWheelsAndMantlet: false, hasFlameBrazier: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Crimson Engine',
            values: { colorway: 'crimson_keep', accentColor: '', armAngleRatio: 0.45, hasWheelsAndMantlet: true, hasFlameBrazier: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Night Fire Siege',
            values: { colorway: 'royal_oak', accentColor: '#FF9E2C', armAngleRatio: 0.75, hasWheelsAndMantlet: true, hasFlameBrazier: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'High-Arc Iron Battery',
            values: { colorway: 'iron_siege', accentColor: '#C93B4B', armAngleRatio: 0.90, hasWheelsAndMantlet: true, hasFlameBrazier: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['medieval_stone_keep', 'medieval_battering_ram', 'medieval_boulder_ammo', 'medieval_wooden_palisade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        inferWorldTerrainRoleProfile, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_oak', 'iron_siege', 'crimson_keep'], 'royal_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armAngleRatio = clamp(options.armAngleRatio, 0.0, 1.0, 0.25);
    const hasWheelsAndMantlet = options.hasWheelsAndMantlet !== undefined ? Boolean(options.hasWheelsAndMantlet) : true;
    const hasFlameBrazier = options.hasFlameBrazier !== undefined ? Boolean(options.hasFlameBrazier) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, armAngleRatio, hasWheelsAndMantlet, hasFlameBrazier, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_oak: { wood: '#9C6B3F', woodDark: '#6A4424', iron: '#3A414A', brass: '#D4A24C', banner: '#2F6FD6', stone: '#7A828E', glow: '#FF9E2C' },
        iron_siege: { wood: '#7D5A3C', woodDark: '#4C3625', iron: '#2F3640', brass: '#B8C4D0', banner: '#C93B4B', stone: '#68707C', glow: '#FF7B29' },
        crimson_keep: { wood: '#8D5432', woodDark: '#59321C', iron: '#363C46', brass: '#DFB15B', banner: '#B82E3D', stone: '#848A94', glow: '#FFAA33' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        skidLen: 3.10 * S,
        skidW: 0.22 * S,
        skidH: 0.22 * S,
        skidX: 0.72 * S,
        skidBaseY: hasWheelsAndMantlet ? 0.20 * S : 0.0,
        frameX: 0.68 * S,
        postW: 0.19 * S,
        axleY: (hasWheelsAndMantlet ? 2.38 : 2.18) * S,
        axleZ: 0.34 * S,
        rAxle: 0.075 * S,
        shortArm: 0.68 * S,
        longArm: 1.96 * S,
        cwW: 0.76 * S,
        cwH: 0.54 * S,
        cwD: 0.66 * S,
        cwDrop: 0.72 * S,
        winchY: (hasWheelsAndMantlet ? 0.88 : 0.68) * S,
        winchZ: -1.18 * S,
        rDrum: 0.13 * S,
        rGear: 0.24 * S,
        rWheel: 0.35 * S,
        wheelW: 0.16 * S,
        wheelFrontZ: 1.05 * S,
        wheelRearZ: -1.02 * S,
        rBoulder: 0.19 * S
    });

    const skidTopY = L.skidBaseY + L.skidH;
    const skidMidY = L.skidBaseY + L.skidH * 0.5;
    const armPitchDeg = -38 + armAngleRatio * 63;
    const armPitchRad = (armPitchDeg * Math.PI) / 180;

    const matWood = makeMat('mat_treb_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.75, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_treb_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.80, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_treb_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matBrass = makeMat('mat_treb_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGear = makeMat('mat_treb_gear', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matWheelWood = makeMat('mat_treb_wheel_wood', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_y'
    });
    const matWheelIron = makeMat('mat_treb_wheel_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.55, hdrMetalness: 0.86, aoAxis: 'radial_y'
    });
    const matStone = makeMat('mat_treb_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matRope = makeMat('mat_treb_rope', 'cloth_accent', {
        color: '#C8AE82', roughness: 0.86, metalness: 0.0, microKind: 'woven_basket'
    });
    const matLeather = makeMat('mat_treb_leather', 'secondary_trim', {
        color: '#5A3A22', roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matBanner = makeMat('mat_treb_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matEmber = makeMat('mat_treb_ember', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matHeraldry = makeCanvasDecal('mat_treb_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.banner, primaryColor: pal.brass, accentColor: '#FFF6E5'
        });
    }, { width: 512, height: 512, roughness: 0.62, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_treb_wood) matByName.mat_treb_wood.color.set(p.wood);
        if (matByName.mat_treb_wood_dark) matByName.mat_treb_wood_dark.color.set(p.woodDark);
        if (matByName.mat_treb_wheel_wood) matByName.mat_treb_wheel_wood.color.set(p.woodDark);
        if (matByName.mat_treb_iron) matByName.mat_treb_iron.color.set(p.iron);
        if (matByName.mat_treb_wheel_iron) matByName.mat_treb_wheel_iron.color.set(p.iron);
        if (matByName.mat_treb_brass) matByName.mat_treb_brass.color.set(p.brass);
        if (matByName.mat_treb_gear) matByName.mat_treb_gear.color.set(p.brass);
        if (matByName.mat_treb_stone) matByName.mat_treb_stone.color.set(p.stone);
        if (matByName.mat_treb_banner) matByName.mat_treb_banner.color.set(p.banner);
        if (matByName.mat_treb_ember) {
            matByName.mat_treb_ember.color.set(g);
            setDayEmissive(matByName.mat_treb_ember, g, 0.35);
            setNightEmissive(matByName.mat_treb_ember, g, 1.65);
        }
    });

    // ---- 1. Primary Timber Base Frame & Sling Guide Trough ----
    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidLen, 0.028 * S, 2, 2.45));
    const shoeGeo = makeRoundedBox(L.skidW + 0.03 * S, 0.09 * S, 0.24 * S, 0.015 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skid = markNamedPart(makeMesh(`treb_base_skid_${tag}`, skidGeo, matWood));
        skid.position.set(sgn * L.skidX, skidMidY, 0);
        animGroup.add(skid);
        for (const zSgn of [-1, 1]) {
            const shoe = makeMesh(`treb_skid_cap_${tag}_${zSgn > 0 ? 'f' : 'b'}`, shoeGeo, matIron);
            shoe.position.set(sgn * L.skidX, skidMidY - 0.02 * S, zSgn * (L.skidLen * 0.5 - 0.11 * S));
            animGroup.add(shoe);
        }
    }
    skidGeo.dispose();
    shoeGeo.dispose();

    const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidX * 2 + L.skidW + 0.18 * S, 0.18 * S, 0.22 * S, 0.024 * S, 2, 2.5));
    for (const [idx, zPos] of [1.22 * S, 0.34 * S, -0.58 * S, -1.26 * S].entries()) {
        const cross = makeMesh(`treb_cross_beam_${idx + 1}`, crossBeamGeo, matWoodDark);
        cross.position.set(0, skidTopY + 0.05 * S, zPos);
        animGroup.add(cross);
    }
    crossBeamGeo.dispose();

    const troughFloor = markNamedPart(makeMesh(
        'treb_sling_trough',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.08 * S, 2.48 * S, 0.016 * S, 2, 2.5)),
        matWoodDark
    ));
    troughFloor.position.set(0, skidTopY + 0.14 * S, -0.04 * S);
    animGroup.add(troughFloor);

    const railGeo = makeRoundedBox(0.08 * S, 0.12 * S, 2.42 * S, 0.014 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`treb_trough_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matWood);
        rail.position.set(sgn * 0.26 * S, skidTopY + 0.21 * S, -0.04 * S);
        animGroup.add(rail);
    }
    railGeo.dispose();

    // ---- 2. Heavy A-Frame Towers, Struts & Main Trunnion Axle ----
    const towerH = L.axleY - skidTopY + 0.16 * S;
    const uprightGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, towerH, 0.22 * S, 0.024 * S, 2, 2.45));
    const capGeo = makeRoundedBox(L.postW + 0.05 * S, 0.10 * S, 0.28 * S, 0.018 * S, 1, 2.5);
    const bearingGeo = makeRoundedBox(0.14 * S, 0.24 * S, 0.26 * S, 0.022 * S, 2, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.frameX;

        const post = markNamedPart(makeMesh(`treb_tower_post_${tag}`, uprightGeo, matWood));
        post.position.set(px, skidTopY + towerH * 0.5 - 0.04 * S, L.axleZ);
        animGroup.add(post);

        const cap = makeMesh(`treb_tower_cap_${tag}`, capGeo, matIron);
        cap.position.set(px, L.axleY + 0.14 * S, L.axleZ);
        animGroup.add(cap);

        const bearing = makeMesh(`treb_axle_bearing_${tag}`, bearingGeo, matIron);
        bearing.position.set(px - sgn * 0.04 * S, L.axleY, L.axleZ);
        animGroup.add(bearing);

        makeStrutBetween(
            `treb_front_brace_${tag}`,
            [px, skidTopY + 0.02 * S, 1.30 * S],
            [px, L.axleY - 0.12 * S, L.axleZ + 0.02 * S],
            [0.095 * S, 0.085 * S], matWood, { embed: 0.06 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            `treb_rear_brace_${tag}`,
            [px, skidTopY + 0.02 * S, -0.78 * S],
            [px, L.axleY - 0.12 * S, L.axleZ - 0.02 * S],
            [0.095 * S, 0.085 * S], matWood, { embed: 0.06 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            `treb_outer_buttress_${tag}`,
            [px + sgn * 0.34 * S, skidTopY + 0.02 * S, L.axleZ],
            [px, skidTopY + towerH * 0.58, L.axleZ],
            [0.075 * S, 0.065 * S], matWoodDark, { embed: 0.05 * S, radialSeg: 8, parent: animGroup }
        );

        const outrigger = makeMesh(
            `treb_outrigger_foot_${tag}`,
            makeRoundedBox(0.36 * S, 0.16 * S, 0.32 * S, 0.020 * S, 1, 2.5),
            matWoodDark
        );
        outrigger.position.set(px + sgn * 0.22 * S, skidMidY + 0.04 * S, L.axleZ);
        animGroup.add(outrigger);
    }
    uprightGeo.dispose();
    capGeo.dispose();
    bearingGeo.dispose();

    const mainAxleGeo = makeLatheProfile([
        [0, -L.frameX - 0.22 * S],
        [L.rAxle * 1.35, -L.frameX - 0.22 * S],
        [L.rAxle * 1.35, -L.frameX - 0.12 * S],
        [L.rAxle, -L.frameX - 0.12 * S],
        [L.rAxle, L.frameX + 0.12 * S],
        [L.rAxle * 1.35, L.frameX + 0.12 * S],
        [L.rAxle * 1.35, L.frameX + 0.22 * S],
        [0, L.frameX + 0.22 * S]
    ], 14);
    mainAxleGeo.rotateZ(Math.PI * 0.5);
    const mainAxle = markNamedPart(makeMesh('treb_main_axle', mainAxleGeo, matIron));
    mainAxle.position.set(0, L.axleY, L.axleZ);
    animGroup.add(mainAxle);
    mainAxleGeo.dispose();

    // ---- 3. Articulated Throwing Arm (`barrel_pitch_pivot`) & Gravity-Plumb Counterweight ----
    const armPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', animGroup, [0, L.axleY, L.axleZ], {
        role: 'trebuchet_arm', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-55, 65] }
    }));
    const armOffset = makeOffsetGroup(armPivot, 'arm_pitch_offset', { rot: [armPitchRad, 0, 0] });

    const armBeamGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [[0, 0, L.shortArm + 0.06 * S], [0, 0, 0], [0, 0, -L.longArm * 0.52], [0, 0, -L.longArm]],
        [
            { t: 0.0, profile: 'rect', scaleX: 0.16 * S, scaleY: 0.20 * S },
            { t: 0.26, profile: 'rect', scaleX: 0.18 * S, scaleY: 0.22 * S },
            { t: 0.65, profile: 'rect', scaleX: 0.13 * S, scaleY: 0.15 * S },
            { t: 1.0, profile: 'rect', scaleX: 0.085 * S, scaleY: 0.095 * S }
        ],
        { tubularSeg: 14, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
    ));
    const armBeam = markNamedPart(makeMesh('treb_throwing_arm', armBeamGeo, matWood));
    armOffset.add(armBeam);
    armBeamGeo.dispose();

    const armCollarGeo = makeRoundedBox(0.22 * S, 0.26 * S, 0.12 * S, 0.016 * S, 1, 2.5);
    for (const [idx, zCol] of [0.56 * S, 0.0, -0.58 * S, -1.24 * S].entries()) {
        const sScale = idx < 2 ? 1.0 : idx === 2 ? 0.80 : 0.62;
        const collar = makeMesh(`treb_arm_band_${idx + 1}`, armCollarGeo, idx === 1 ? matBrass : matIron);
        collar.scale.set(sScale, sScale, 1.0);
        collar.position.set(0, 0, zCol);
        armOffset.add(collar);
    }
    armCollarGeo.dispose();

    const releaseProng = makeMesh(
        'treb_release_prong',
        makeTaperedTube([[0, 0, -L.longArm + 0.04 * S], [0, 0.03 * S, -L.longArm - 0.14 * S], [0, 0.10 * S, -L.longArm - 0.22 * S]], [0.034 * S, 0.024 * S, 0.014 * S], 8, 8),
        matIron
    );
    armOffset.add(releaseProng);

    const slingTailZ = -L.longArm + 0.24 * S;
    const slingDropY = -0.34 * S;
    for (const sgn of [-1, 1]) {
        const cord = makeMesh(
            `treb_sling_cord_${sgn > 0 ? 'l' : 'r'}`,
            makeTaperedTube(
                [[sgn * 0.05 * S, -0.02 * S, -L.longArm + 0.02 * S], [sgn * 0.11 * S, slingDropY * 0.55, slingTailZ - 0.10 * S], [sgn * 0.12 * S, slingDropY, slingTailZ]],
                0.016 * S, 8, 6
            ),
            matRope
        );
        armOffset.add(cord);
    }

    const slingPouch = markNamedPart(makeMesh(
        'treb_sling_pouch',
        makeRoundedBox(0.30 * S, 0.10 * S, 0.28 * S, 0.032 * S, 2, 2.3),
        matLeather
    ));
    slingPouch.position.set(0, slingDropY - 0.04 * S, slingTailZ);
    armOffset.add(slingPouch);

    const ammoGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rBoulder, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.3, seed: 41 })));
    const loadedBoulder = markNamedPart(makeMesh('treb_loaded_boulder', ammoGeo, nightMode ? matEmber : matStone));
    loadedBoulder.position.set(0, slingDropY + L.rBoulder * 0.72, slingTailZ);
    armOffset.add(loadedBoulder);
    ammoGeo.dispose();

    // ---- 4. Hinged Counterweight Basket (`counterweight_pivot`, gravity-plumb) ----
    const cwPivot = markNamedPart(mountPivotAtLocal('counterweight_pivot', armOffset, [0, 0, L.shortArm], {
        role: 'hinged_counterweight', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-70, 70] }
    }));
    const cwOffset = makeOffsetGroup(cwPivot, 'cw_plumb_offset', { rot: [-armPitchRad, 0, 0] });

    const cwPinGeo = makeLatheProfile([[0, -0.44 * S], [0.055 * S, -0.44 * S], [0.055 * S, 0.44 * S], [0, 0.44 * S]], 10);
    cwPinGeo.rotateZ(Math.PI * 0.5);
    cwOffset.add(makeMesh('treb_cw_hinge_pin', cwPinGeo, matBrass));
    cwPinGeo.dispose();

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `treb_cw_hanger_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.34 * S, 0, 0],
            [sgn * (L.cwW * 0.46), -L.cwDrop + 0.06 * S, 0],
            [0.052 * S, 0.056 * S], matIron, { embed: 0.05 * S, radialSeg: 8, parent: cwOffset }
        );
    }

    const cwHopper = markNamedPart(makeMesh(
        'treb_counterweight_box',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cwW, L.cwH, L.cwD, 0.032 * S, 2, 2.45, 1.16)),
        matWoodDark
    ));
    cwHopper.position.set(0, -L.cwDrop - L.cwH * 0.46, 0);
    cwOffset.add(cwHopper);

    const cwBandGeo = makeRoundedBox(L.cwW + 0.05 * S, 0.075 * S, L.cwD + 0.05 * S, 0.016 * S, 1, 2.5);
    for (const [idx, yFrac] of [-0.26, -0.68].entries()) {
        const band = makeMesh(`treb_cw_iron_band_${idx + 1}`, cwBandGeo, matIron);
        band.position.set(0, -L.cwDrop + L.cwH * yFrac, 0);
        cwOffset.add(band);
    }
    cwBandGeo.dispose();

    mountSurfaceDecal('treb_cw_heraldry', cwHopper, matHeraldry, [0.36 * S, 0.36 * S], {
        face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: cwOffset
    });

    const cwStoneOffsets = [[-0.18, 0.14], [0.16, 0.12], [-0.14, -0.15], [0.17, -0.14]];
    for (const [idx, [ox, oz]] of cwStoneOffsets.entries()) {
        const sGeo = makeFaceted(makeSmoothBlob((0.17 + (idx % 2) * 0.03) * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.2, seed: 70 + idx }));
        const st = makeMesh(`treb_cw_stone_${idx + 1}`, sGeo, matStone);
        st.position.set(ox * S, -L.cwDrop + 0.05 * S, oz * S);
        st.rotation.set(rand() * 0.4, rand() * 3.1, rand() * 0.4);
        cwOffset.add(st);
        sGeo.dispose();
    }

    // ---- 5. Rear Windlass Trestle & Spinning Winch (`rotor_pivot`) ----
    const winchPostH = L.winchY - skidTopY + 0.12 * S;
    const winchPostGeo = makeRoundedBox(0.14 * S, winchPostH, 0.16 * S, 0.018 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const wp = makeMesh(`treb_winch_post_${sgn > 0 ? 'l' : 'r'}`, winchPostGeo, matWood);
        wp.position.set(sgn * (L.skidX - 0.02 * S), skidTopY + winchPostH * 0.5 - 0.03 * S, L.winchZ);
        animGroup.add(wp);
    }
    winchPostGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.winchY, L.winchZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const drumGeo = makeLatheProfile([
        [0, -0.78 * S], [0.06 * S, -0.78 * S], [0.06 * S, -0.58 * S],
        [L.rDrum * 1.15, -0.58 * S], [L.rDrum * 1.15, -0.50 * S],
        [L.rDrum, -0.50 * S], [L.rDrum, 0.50 * S],
        [L.rDrum * 1.15, 0.50 * S], [L.rDrum * 1.15, 0.58 * S],
        [0.06 * S, 0.58 * S], [0.06 * S, 0.78 * S], [0, 0.78 * S]
    ], 14);
    drumGeo.rotateZ(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('treb_winch_drum', drumGeo, matWheelWood)));
    drumGeo.dispose();

    const ropeCoilGeo = makeLatheProfile([
        [L.rDrum * 0.96, -0.36 * S], [L.rDrum * 1.24, -0.32 * S],
        [L.rDrum * 1.28, 0], [L.rDrum * 1.24, 0.32 * S], [L.rDrum * 0.96, 0.36 * S]
    ], 12);
    ropeCoilGeo.rotateZ(Math.PI * 0.5);
    rotorPivot.add(makeMesh('treb_winch_rope_coil', ropeCoilGeo, matRope));
    ropeCoilGeo.dispose();

    const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.44), 0.06 * S, 0.010 * S, { axis: 'x', bevelSegments: 1 }
    ));
    const ratchet = markNamedPart(makeMesh('treb_winch_ratchet', ratchetGeo, matGear));
    ratchet.position.set(0.54 * S, 0, 0);
    rotorPivot.add(ratchet);
    ratchetGeo.dispose();

    const crankRimGeo = new THREE.TorusGeometry(0.32 * S, 0.032 * S, 8, 16);
    crankRimGeo.rotateY(Math.PI * 0.5);
    const crankSpokeGeo = makeRoundedBox(0.036 * S, 0.62 * S, 0.042 * S, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rim = makeMesh(`treb_crank_rim_${tag}`, crankRimGeo, matWheelIron);
        rim.position.set(sgn * 0.84 * S, 0, 0);
        rotorPivot.add(rim);
        for (let k = 0; k < 2; k++) {
            const sp = makeMesh(`treb_crank_spoke_${tag}_${k + 1}`, crankSpokeGeo, matWheelWood);
            sp.position.set(sgn * 0.84 * S, 0, 0);
            sp.rotation.x = k * Math.PI * 0.5;
            rotorPivot.add(sp);
        }
    }
    crankRimGeo.dispose();
    crankSpokeGeo.dispose();

    const triggerLever = makeMesh(
        'treb_release_lever',
        makeTaperedTube([[0.58 * S, L.winchY + 0.14 * S, L.winchZ - 0.06 * S], [0.64 * S, L.winchY + 0.34 * S, L.winchZ - 0.24 * S]], [0.026 * S, 0.034 * S], 6, 8),
        matIron
    );
    animGroup.add(triggerLever);

    // ---- 6. Asymmetric Hero Accents (Left Heraldic Pennant Pole + Optional Right Brazier & Ammo) ----
    const poleX = L.skidX + 0.14 * S;
    const poleZ = -0.92 * S;
    const bannerPole = markNamedPart(makeMesh(
        'treb_banner_pole',
        makeTaperedTube([[poleX, skidTopY - 0.04 * S, poleZ], [poleX, skidTopY + 2.15 * S, poleZ]], [0.036 * S, 0.024 * S], 8, 8),
        matWoodDark
    ));
    animGroup.add(bannerPole);

    const poleFinial = makeMesh('treb_banner_finial', new THREE.SphereGeometry(0.055 * S, 10, 8), matBrass);
    poleFinial.position.set(poleX, skidTopY + 2.18 * S, poleZ);
    animGroup.add(poleFinial);

    const pennantGeo = makeSubdividedSheet(0.62 * S, 0.30 * S, 0.012 * S, {
        segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.72, curveZ: 0.08 * S, pleatAmp: 0.024 * S, pleatCount: 2
    });
    const pennant = markNamedPart(makeMesh('treb_heraldic_pennant', pennantGeo, matBanner, false));
    pennant.rotation.y = Math.PI * 0.5;
    pennant.position.set(poleX, skidTopY + 1.92 * S, poleZ - 0.31 * S);
    animGroup.add(pennant);
    pennantGeo.dispose();

    if (hasFlameBrazier) {
        const bx = -L.skidX - 0.30 * S;
        const bz = -0.32 * S;
        const brazierDeck = makeMesh(
            'treb_brazier_pallet',
            makeRoundedBox(0.56 * S, 0.12 * S, 0.92 * S, 0.020 * S, 1, 2.5),
            matWoodDark
        );
        brazierDeck.position.set(bx, skidMidY + 0.04 * S, bz);
        animGroup.add(brazierDeck);

        const bowlGeo = makeLatheProfile([
            [0, 0], [0.12 * S, 0], [0.08 * S, 0.24 * S], [0.22 * S, 0.34 * S],
            [0.24 * S, 0.44 * S], [0.19 * S, 0.44 * S], [0.16 * S, 0.34 * S], [0, 0.32 * S]
        ], 12);
        const brazierBowl = markNamedPart(makeMesh('treb_fire_brazier', bowlGeo, matIron));
        brazierBowl.position.set(bx, skidMidY + 0.08 * S, bz + 0.20 * S);
        animGroup.add(brazierBowl);
        bowlGeo.dispose();

        const emberGeo = makeFaceted(makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.6, scaleY: 0.75, seed: 91 }));
        const embers = markNamedPart(makeMesh('treb_brazier_embers', emberGeo, matEmber, false));
        embers.position.set(bx, skidMidY + 0.46 * S, bz + 0.20 * S);
        animGroup.add(embers);
        emberGeo.dispose();

        const spareGeo = makeFaceted(makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.2, seed: 105 }));
        for (const [idx, [ox, oy, oz]] of [[-0.08, 0.20, -0.22], [0.11, 0.20, -0.18], [0.02, 0.36, -0.20]].entries()) {
            const spBoulder = makeMesh(`treb_spare_boulder_${idx + 1}`, spareGeo, matStone);
            spBoulder.position.set(bx + ox * S, skidMidY + oy * S, bz + oz * S);
            spBoulder.rotation.set(idx * 0.7, idx * 1.1, idx * 0.4);
            animGroup.add(spBoulder);
        }
        spareGeo.dispose();
    }

    // ---- 7. Optional Iron-Rimmed Siege Wheels & Front Protective Timber Mantlet ----
    if (hasWheelsAndMantlet) {
        const wheelRimGeo = makeLatheProfile([
            [0, -L.wheelW * 0.5], [L.rWheel * 0.86, -L.wheelW * 0.5], [L.rWheel * 0.86, L.wheelW * 0.5], [0, L.wheelW * 0.5]
        ], 16);
        wheelRimGeo.rotateZ(Math.PI * 0.5);
        const tireGeo = makeLatheProfile([
            [L.rWheel * 0.84, -L.wheelW * 0.52], [L.rWheel, -L.wheelW * 0.48],
            [L.rWheel, L.wheelW * 0.48], [L.rWheel * 0.84, L.wheelW * 0.52]
        ], 16);
        tireGeo.rotateZ(Math.PI * 0.5);
        const hubGeo = makeLatheProfile([
            [0, -L.wheelW * 0.72], [0.11 * S, -L.wheelW * 0.72], [0.11 * S, L.wheelW * 0.72], [0, L.wheelW * 0.72]
        ], 12);
        hubGeo.rotateZ(Math.PI * 0.5);

        for (const [zTag, zPos] of [['f', L.wheelFrontZ], ['b', L.wheelRearZ]]) {
            for (const sgn of [-1, 1]) {
                const xTag = sgn > 0 ? 'l' : 'r';
                const wx = sgn * (L.skidX + L.skidW * 0.5 + L.wheelW * 0.52);
                const wRim = makeMesh(`treb_wheel_disc_${xTag}_${zTag}`, wheelRimGeo, matWheelWood);
                const wTire = makeMesh(`treb_wheel_tire_${xTag}_${zTag}`, tireGeo, matWheelIron);
                const wHub = makeMesh(`treb_wheel_hub_${xTag}_${zTag}`, hubGeo, matBrass);
                for (const m of [wRim, wTire, wHub]) {
                    m.position.set(wx, L.rWheel, zPos);
                    animGroup.add(m);
                }
            }
            const axleBar = makeMesh(
                `treb_wheel_axle_${zTag}`,
                makeRoundedBox((L.skidX + L.skidW * 0.5 + L.wheelW * 0.35) * 2, 0.11 * S, 0.11 * S, 0.018 * S, 1, 2.5),
                matIron
            );
            axleBar.position.set(0, L.rWheel, zPos);
            animGroup.add(axleBar);
        }
        wheelRimGeo.dispose();
        tireGeo.dispose();
        hubGeo.dispose();

        const mantlet = markNamedPart(makeMesh(
            'treb_front_mantlet',
            bakeConvexEdgeHighlight(makeRoundedBox(1.56 * S, 0.92 * S, 0.12 * S, 0.022 * S, 2, 2.45)),
            matWood
        ));
        mantlet.position.set(0, skidTopY + 0.44 * S, L.skidLen * 0.5 + 0.02 * S);
        mantlet.rotation.x = -0.14;
        animGroup.add(mantlet);

        const mantletTrim = makeMesh(
            'treb_mantlet_trim',
            makeRoundedBox(1.60 * S, 0.10 * S, 0.15 * S, 0.018 * S, 1, 2.5),
            matIron
        );
        mantletTrim.position.set(0, skidTopY + 0.88 * S, L.skidLen * 0.5 - 0.04 * S);
        mantletTrim.rotation.x = -0.14;
        animGroup.add(mantletTrim);

        mountSurfaceDecal('treb_mantlet_heraldry', mantlet, matHeraldry, [0.54 * S, 0.54 * S], {
            face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
        });
    }

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', armOffset, [0, slingDropY + L.rBoulder * 0.72, slingTailZ], [0, 0, 0], {
        accepts: ['vfx_muzzle', 'projectile']
    });
    addSocket('slot_1', animGroup, [-L.skidX - 0.30 * S, skidTopY + 0.18 * S, -0.52 * S], [0, 0, 0], {
        accepts: ['projectile', 'pickup']
    });

    addAutoCollider(animGroup, { name: 'col_trebuchet_chassis', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(armOffset, { name: 'col_trebuchet_arm', type: 'box', parentNode: armOffset, layer: 'mechanism' });
    addAutoCollider(cwOffset, { name: 'col_trebuchet_counterweight', type: 'box', parentNode: cwOffset, layer: 'mechanism' });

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