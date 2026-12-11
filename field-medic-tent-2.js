// Asset: field_medic_tent | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi tactical field hospital tent with flared canvas roof, recessed entry vestibule,
// medical cross decals, guy-ropes, and toggleable field generator, beacon lantern, triage crates, and sandbags.

export const meta = {
    id: 'field_medic_tent',
    name: 'Field Medic Tent',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'medical_station'],
    sceneTags: ['building', 'tent', 'medic', 'hospital', 'rts_base', 'military', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_sand', 'arctic_relief'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tentWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.6, max: 5.2, step: 0.4 },
        roofStyle: { type: 'select', group: 'structure', default: 'double_fly', options: ['double_fly', 'arched_ridge'] },
        hasFieldGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Olive Field Hospital',
            values: { colorway: 'olive_drab', accentColor: '', tentWidth: 4.4, roofStyle: 'double_fly', hasFieldGear: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Forward Aid Post',
            values: { colorway: 'olive_drab', accentColor: '', tentWidth: 3.6, roofStyle: 'arched_ridge', hasFieldGear: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Command Triage Ward',
            values: { colorway: 'desert_sand', accentColor: '', tentWidth: 5.2, roofStyle: 'double_fly', hasFieldGear: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Triage Beacon',
            values: { colorway: 'arctic_relief', accentColor: '#FF9E2C', tentWidth: 4.8, roofStyle: 'double_fly', hasFieldGear: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Ribbed Field Shelter',
            values: { colorway: 'desert_sand', accentColor: '#FF9E2C', tentWidth: 4.4, roofStyle: 'arched_ridge', hasFieldGear: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['field_medical_crate', 'tactical_stretcher_cot', 'portable_field_generator', 'military_watch_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'arctic_relief'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tentWidth = clamp(options.tentWidth, 3.6, 5.2, 4.4);
    const roofStyle = pick(options.roofStyle, ['double_fly', 'arched_ridge'], 'double_fly');
    const hasFieldGear = options.hasFieldGear !== undefined ? Boolean(options.hasFieldGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tentWidth, roofStyle, hasFieldGear, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        olive_drab: {
            canvas: '#5E6B4C', fly: '#49563B', skirt: '#3E4833', trim: '#E5DCC8',
            soil: '#786954', cross: '#C93B4B', wood: '#8B6139', crate: '#667554',
            frame: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C'
        },
        desert_sand: {
            canvas: '#C8B088', fly: '#AD946B', skirt: '#8F7854', trim: '#F2E9D8',
            soil: '#B2966C', cross: '#C93B4B', wood: '#8F643A', crate: '#A98E63',
            frame: '#474A4E', brass: '#D4A24C', glow: '#FF9E2C'
        },
        arctic_relief: {
            canvas: '#DDE5EC', fly: '#B6C6D4', skirt: '#7D8E9E', trim: '#F6F9FC',
            soil: '#95A5B4', cross: '#D43445', wood: '#7D6046', crate: '#C5D3DF',
            frame: '#3B4450', brass: '#D4A24C', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isDoubleFly = roofStyle === 'double_fly';
    const L = strictLayout({
        S,
        plinthW: (tentWidth + 1.65) * S,
        plinthH: 0.22 * S,
        plinthD: 5.05 * S,
        wallW: tentWidth * S,
        wallH: 1.78 * S,
        wallD: 3.30 * S,
        wallTaper: 0.92,
        roofW: (tentWidth + 0.56) * S,
        roofD: 3.88 * S,
        pitchH: (isDoubleFly ? 1.46 : 1.32) * S,
        roofThick: 0.14 * S,
        roofSag: (isDoubleFly ? 0.10 : 0.04) * S,
        flyLift: 0.25 * S,
        isDoubleFly: isDoubleFly ? 1 : 0,
        hasFieldGear: hasFieldGear ? 1 : 0
    });

    const matCanvas = makeMat('mat_tent_canvas', 'primary_surface', {
        color: pal.canvas, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
    });
    const matFly = makeMat('mat_tent_fly', 'cloth_accent', {
        color: pal.fly, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matSkirt = makeMat('mat_tent_skirt', 'secondary_trim', {
        color: pal.skirt, roughness: 0.88, metalness: 0.02, microKind: 'cloth'
    });
    const matTrim = makeMat('mat_tent_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.02, microKind: 'cloth'
    });
    const matSoil = makeMat('mat_tent_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matWood = makeMat('mat_tent_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matCrate = makeMat('mat_tent_crate', 'primary_surface', {
        color: pal.crate, roughness: 0.54, metalness: 0.12, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_tent_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_tent_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matCross = makeMat('mat_tent_cross', 'cloth_accent', {
        color: pal.cross, roughness: 0.44, metalness: 0.04
    });
    const matGlow = makeMat('mat_tent_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tent_canvas) matByName.mat_tent_canvas.color.set(p.canvas);
        if (matByName.mat_tent_fly) matByName.mat_tent_fly.color.set(p.fly);
        if (matByName.mat_tent_skirt) matByName.mat_tent_skirt.color.set(p.skirt);
        if (matByName.mat_tent_trim) matByName.mat_tent_trim.color.set(p.trim);
        if (matByName.mat_tent_soil) matByName.mat_tent_soil.color.set(p.soil);
        if (matByName.mat_tent_crate) matByName.mat_tent_crate.color.set(p.crate);
        if (matByName.mat_tent_cross) matByName.mat_tent_cross.color.set(p.cross);
        if (matByName.mat_tent_glow) {
            matByName.mat_tent_glow.color.set(g);
            setDayEmissive(matByName.mat_tent_glow, g, 0.22);
            setNightEmissive(matByName.mat_tent_glow, g, 1.5);
        }
    });

    const plinth = markNamedPart(makeMesh('medic_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.35), matSoil));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const wallBaseY = L.plinthH - 0.02 * S;
    const tentWalls = markNamedPart(makeMesh('medic_tent_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.08 * S, 2, 2.4, L.wallTaper), matCanvas));
    tentWalls.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(tentWalls);

    const mudSkirt = markNamedPart(makeMesh('medic_mud_skirt', makeRoundedBox(L.wallW + 0.08 * S, 0.34 * S, L.wallD + 0.08 * S, 0.05 * S, 2, 2.45), matSkirt));
    mudSkirt.position.set(0, wallBaseY + 0.17 * S, 0);
    animGroup.add(mudSkirt);

    const duckboard = markNamedPart(makeMesh('medic_duckboard_deck', makeRoundedBox(1.56 * S, 0.07 * S, 0.72 * S, 0.02 * S, 1, 2.5), matWood));
    duckboard.position.set(0, L.plinthH + 0.015 * S, L.wallD * 0.5 + 0.38 * S);
    animGroup.add(duckboard);

    const slatGeo = makeRoundedBox(1.48 * S, 0.03 * S, 0.11 * S, 0.01 * S, 1, 2.5);
    for (let si = 0; si < 4; si++) {
        const slat = makeMesh(`medic_duck_slat_${si + 1}`, slatGeo, matWood);
        slat.position.set(0, L.plinthH + 0.055 * S, L.wallD * 0.5 + 0.16 * S + si * 0.15 * S);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const mainRoof = markNamedPart(makeMesh('medic_main_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matFly));
    mainRoof.position.set(0, roofBaseY, 0);
    animGroup.add(mainRoof);

    const ridgeBeam = makeMesh('medic_ridge_pole', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.18 * S, 0.14 * S, 0.16 * S, 0.03 * S, 2, 2.5)), matFrame);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.05 * S, 0);
    animGroup.add(ridgeBeam);

    const finialGeo = makeLatheProfile([[0, 0], [0.055 * S, 0.02 * S], [0.065 * S, 0.08 * S], [0.03 * S, 0.14 * S], [0, 0.16 * S]], 10);
    for (const sx of [-1, 1]) {
        const fin = makeMesh(`medic_ridge_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
        fin.position.set(sx * (L.roofW * 0.5 + 0.06 * S), roofBaseY + L.pitchH + 0.05 * S, 0);
        fin.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(fin);
    }
    finialGeo.dispose();

    const gHalfD = L.wallD * 0.455;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    const gableMeshes = [];
    for (const sgn of [-1, 1]) {
        const gMesh = makeMesh(`medic_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matCanvas);
        gMesh.position.set(sgn * (L.wallW * 0.445), roofBaseY, 0);
        animGroup.add(gMesh);
        gableMeshes.push({ mesh: gMesh, sgn });
    }
    gableGeo.dispose();

    if (L.isDoubleFly) {
        const flyW = L.roofW + 0.24 * S;
        const flyD = L.roofD + 0.22 * S;
        const flyPitch = L.pitchH * 0.94;
        const sunFly = markNamedPart(makeMesh('medic_sun_fly_canopy', makeFlaredRoof(flyW, flyPitch, flyD, 0.09 * S, L.roofSag * 1.15, { ridgeAxis: 'x' }), matCanvas));
        sunFly.position.set(0, roofBaseY + L.flyLift, 0);
        animGroup.add(sunFly);

        for (const sx of [-0.42, 0, 0.42]) {
            const rx = sx * L.roofW;
            makeStrutBetween(`fly_ridge_post_${sx < 0 ? 'r' : sx > 0 ? 'l' : 'c'}`, [rx, roofBaseY + L.pitchH, 0], [rx, roofBaseY + L.flyLift + flyPitch + 0.02 * S, 0], 0.032 * S, matFrame, { parent: animGroup, embed: 0.03 * S });
            for (const sz of [-1, 1]) {
                const ez = sz * (L.roofD * 0.45);
                const yBot = roofBaseY + evalFlaredRoofY(rx, ez, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x');
                const yTop = roofBaseY + L.flyLift + evalFlaredRoofY(rx, ez, flyW, flyPitch, flyD, L.roofSag * 1.15, 'x');
                makeStrutBetween(`fly_eave_strut_${sx < 0 ? 'r' : sx > 0 ? 'l' : 'c'}_${sz > 0 ? 'f' : 'b'}`, [rx, yBot, ez], [rx, yTop, ez], 0.024 * S, matFrame, { parent: animGroup, embed: 0.025 * S });
            }
        }
    } else {
        for (const [ri, rxFrac] of [-0.36, 0, 0.36].entries()) {
            const rx = rxFrac * L.roofW;
            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const u = -1 + (k / 8) * 2;
                const rz = u * (L.roofD * 0.49);
                const ry = roofBaseY + evalFlaredRoofY(rx, rz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.08 * S;
                ribPts.push([rx, ry, rz]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.052 * S, 16, 8);
            const ribMesh = makeMesh(`medic_arch_rib_${ri + 1}`, ribGeo, matFrame);
            animGroup.add(ribMesh);
        }
    }

    const poleGeo = makeRoundedBox(0.14 * S, L.wallH + 0.06 * S, 0.14 * S, 0.03 * S, 1, 2.5);
    const stakeGeo = makeLatheProfile([[0, 0], [0.028 * S, 0.04 * S], [0.038 * S, 0.22 * S], [0.052 * S, 0.25 * S], [0, 0.27 * S]], 8);
    const maxStakeX = L.plinthW * 0.5 - 0.16 * S;
    const maxStakeZ = L.plinthD * 0.5 - 0.16 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const px = sx * (L.wallW * 0.47);
            const pz = sz * (L.wallD * 0.47);
            const post = makeMesh(`tent_corner_pole_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, poleGeo, matFrame);
            post.position.set(px, wallBaseY + L.wallH * 0.5, pz);
            animGroup.add(post);

            const stX = clamp(sx * (L.roofW * 0.5 + 0.32 * S), -maxStakeX, maxStakeX, sx * maxStakeX);
            const stZ = clamp(sz * (L.roofD * 0.5 + 0.28 * S), -maxStakeZ, maxStakeZ, sz * maxStakeZ);
            const stake = makeMesh(`tent_stake_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, stakeGeo, matBrass);
            stake.position.set(stX, L.plinthH - 0.04 * S, stZ);
            stake.rotation.z = -sx * 0.22;
            stake.rotation.x = sz * 0.22;
            animGroup.add(stake);

            const eaveX = sx * (L.roofW * 0.48);
            const eaveZ = sz * (L.roofD * 0.48);
            const eaveY = roofBaseY + evalFlaredRoofY(eaveX, eaveZ, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.02 * S;
            makeStrutBetween(`tent_guyrope_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [eaveX, eaveY, eaveZ], [stX, L.plinthH + 0.18 * S, stZ], 0.012 * S, matTrim, { parent: animGroup, embed: 0.02 * S });
        }
    }
    poleGeo.dispose();
    stakeGeo.dispose();

    const entryZ = L.wallD * 0.5 + 0.06 * S;
    const vestibule = markNamedPart(makeMesh('medic_front_vestibule', makeRecessedPanel(1.38 * S, 1.62 * S, 0.28 * S, 0.14 * S, 0.19 * S, 0.022 * S), matFly));
    vestibule.position.set(0, wallBaseY + 0.81 * S, entryZ);
    animGroup.add(vestibule);

    const entryGlow = makeMesh('medic_entry_glow', makeRoundedBox(1.06 * S, 1.32 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    entryGlow.position.set(0, wallBaseY + 0.81 * S, entryZ - 0.02 * S);
    animGroup.add(entryGlow);

    const flapRollGeo = makeLatheProfile([[0, 0], [0.085 * S, 0.04 * S], [0.095 * S, 1.36 * S], [0.085 * S, 1.42 * S], [0, 1.44 * S]], 10);
    const strapBandGeo = makeRoundedBox(0.21 * S, 0.06 * S, 0.21 * S, 0.015 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const roll = makeMesh(`medic_door_flap_${sx > 0 ? 'l' : 'r'}`, flapRollGeo, matTrim);
        roll.position.set(sx * 0.58 * S, wallBaseY + 0.08 * S, entryZ + 0.13 * S);
        animGroup.add(roll);
        for (const ty of [0.46, 1.08]) {
            const tie = makeMesh(`medic_flap_tie_${sx > 0 ? 'l' : 'r'}_${ty > 0.8 ? 't' : 'b'}`, strapBandGeo, matBrass);
            tie.position.set(sx * 0.58 * S, wallBaseY + ty * S, entryZ + 0.13 * S);
            animGroup.add(tie);
        }
    }
    flapRollGeo.dispose();
    strapBandGeo.dispose();

    const entryAwning = markNamedPart(makeMesh('medic_entry_awning', makeRoundedBox(1.74 * S, 0.11 * S, 0.78 * S, 0.03 * S, 2, 2.4), matFly));
    entryAwning.position.set(0, wallBaseY + 1.72 * S, entryZ + 0.32 * S);
    entryAwning.rotation.x = 0.22;
    animGroup.add(entryAwning);
    for (const sx of [-1, 1]) {
        makeStrutBetween(`entry_awning_pole_${sx > 0 ? 'l' : 'r'}`, [sx * 0.76 * S, L.plinthH, entryZ + 0.62 * S], [sx * 0.76 * S, wallBaseY + 1.64 * S, entryZ + 0.62 * S], 0.032 * S, matFrame, { parent: animGroup, embed: 0.03 * S });
    }

    const headerSign = markNamedPart(makeMesh('medic_header_sign', makeRoundedBox(1.36 * S, 0.44 * S, 0.09 * S, 0.02 * S, 2, 2.5), matTrim));
    headerSign.position.set(0, wallBaseY + 1.98 * S, entryZ + 0.18 * S);
    animGroup.add(headerSign);

    const headerDecalMat = makeCanvasDecal('mat_medic_header_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F7F3EA';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#C93B4B';
        ctx2d.fillRect(46, h * 0.24, 34, h * 0.52);
        ctx2d.fillRect(24, h * 0.40, 78, h * 0.20);
        ctx2d.fillStyle = '#2B323B';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('FIELD MED-01', 124, h * 0.52, w - 150);
    }, { width: 512, height: 170, roughness: 0.42, metalness: 0.04 });
    mountSurfaceDecal('medic_header_decal', headerSign, headerDecalMat, [1.26 * S, 0.36 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    const crossBadgeMat = makeCanvasDecal('mat_medic_cross_circle', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.46;
        ctx2d.fillStyle = '#F7F3EA';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = w * 0.05;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter - w * 0.04, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#C93B4B';
        const armW = w * 0.18, armL = w * 0.56;
        ctx2d.fillRect(cx - armW * 0.5, cy - armL * 0.5, armW, armL);
        ctx2d.fillRect(cx - armL * 0.5, cy - armW * 0.5, armL, armW);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.40, metalness: 0.04 });

    for (const { mesh: gMesh, sgn } of gableMeshes) {
        mountSurfaceDecal(`medic_gable_emblem_${sgn > 0 ? 'l' : 'r'}`, gMesh, crossBadgeMat, [0.74 * S, 0.74 * S], {
            face: sgn > 0 ? '+x' : '-x',
            shape: 'circle',
            offsetUV: [0, 0.02 * S],
            surfaceOffset: 0.010 * S,
            parent: animGroup
        });
    }

    const roofDecalY = roofBaseY + (L.isDoubleFly ? L.flyLift : 0);
    const roofDecalPitch = L.isDoubleFly ? L.pitchH * 0.94 : L.pitchH;
    const roofDecalD = L.isDoubleFly ? L.roofD + 0.22 * S : L.roofD;
    const roofDecalW = L.isDoubleFly ? L.roofW + 0.24 * S : L.roofW;
    const roofDecalSag = L.isDoubleFly ? L.roofSag * 1.15 : L.roofSag;
    const roofPatchGeo = makeRoundedBox(1.18 * S, 0.045 * S, 1.18 * S, 0.015 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const zMid = sz * (roofDecalD * 0.23);
        const yMid = roofDecalY + evalFlaredRoofY(0, zMid, roofDecalW, roofDecalPitch, roofDecalD, roofDecalSag, 'x') + 0.075 * S;
        const yIn = roofDecalY + evalFlaredRoofY(0, zMid - sz * 0.25 * S, roofDecalW, roofDecalPitch, roofDecalD, roofDecalSag, 'x');
        const yOut = roofDecalY + evalFlaredRoofY(0, zMid + sz * 0.25 * S, roofDecalW, roofDecalPitch, roofDecalD, roofDecalSag, 'x');
        const slopeAng = Math.atan2(yIn - yOut, 0.50 * S) * sz;
        const patch = makeMesh(`medic_roof_cross_pad_${sz > 0 ? 'f' : 'b'}`, roofPatchGeo, matTrim);
        patch.position.set(0, yMid, zMid);
        patch.rotation.x = slopeAng;
        animGroup.add(patch);
        mountSurfaceDecal(`medic_roof_cross_${sz > 0 ? 'f' : 'b'}`, patch, crossBadgeMat, [1.02 * S, 1.02 * S], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.008 * S,
            parent: animGroup
        });
    }
    roofPatchGeo.dispose();

    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.64 * S, 0.16 * S, 0.07 * S, 0.09 * S, 0.014 * S);
    const winGlassGeo = makeRoundedBox(0.58 * S, 0.46 * S, 0.035 * S, 0.01 * S, 1, 2.6);
    const winRollGeo = makeLatheProfile([[0, 0], [0.055 * S, 0.03 * S], [0.055 * S, 0.78 * S], [0, 0.81 * S]], 8);
    const winY = wallBaseY + 1.08 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    const winSpecs = [
        [1, L.wallW * 0.30, L.wallD * 0.5 * taperAtWin + 0.035 * S, 0, -slopeZ],
        [2, -L.wallW * 0.30, L.wallD * 0.5 * taperAtWin + 0.035 * S, 0, -slopeZ],
        [3, 0, -(L.wallD * 0.5 * taperAtWin + 0.035 * S), Math.PI, -slopeZ],
        [4, L.wallW * 0.5 * taperAtWin + 0.035 * S, 0, Math.PI * 0.5, -slopeX],
        [5, -(L.wallW * 0.5 * taperAtWin + 0.035 * S), 0, -Math.PI * 0.5, -slopeX]
    ];
    for (const [wi, wx, wz, ry, tilt] of winSpecs) {
        const wf = makeMesh(`medic_win_frame_${wi}`, winFrameGeo, matSkirt);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`medic_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.015 * S, winY, wz + Math.cos(ry) * 0.015 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const wr = makeMesh(`medic_win_roll_${wi}`, winRollGeo, matTrim);
        wr.position.set(wx + Math.sin(ry) * 0.08 * S, winY + 0.34 * S, wz + Math.cos(ry) * 0.08 * S);
        wr.rotation.set(0, ry, Math.PI * 0.5);
        wr.translateY(-0.405 * S);
        animGroup.add(wf, wg, wr);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winRollGeo.dispose();

    const ventX = -L.wallW * 0.30;
    const ventZ = -L.roofD * 0.24;
    const ventY = roofDecalY + evalFlaredRoofY(ventX, ventZ, roofDecalW, roofDecalPitch, roofDecalD, roofDecalSag, 'x');
    const ventPipe = markNamedPart(makeMesh('medic_roof_vent_pipe', makeLatheProfile([[0, 0], [0.11 * S, 0.02 * S], [0.095 * S, 0.64 * S], [0.15 * S, 0.68 * S], [0, 0.78 * S]], 10), matFrame));
    ventPipe.position.set(ventX, ventY - 0.05 * S, ventZ);
    animGroup.add(ventPipe);

    if (L.hasFieldGear) {
        const maxPropX = L.plinthW * 0.5 - 0.42 * S;
        const maxPropZ = L.plinthD * 0.5 - 0.42 * S;

        const genX = clamp(-(L.wallW * 0.5 + 0.36 * S), -maxPropX, maxPropX, -maxPropX);
        const genZ = clamp(-0.35 * S, -maxPropZ, maxPropZ, -0.35 * S);
        const genBody = markNamedPart(makeMesh('medic_field_generator', makeRoundedBox(0.58 * S, 0.52 * S, 0.78 * S, 0.05 * S, 2, 2.5), matFrame));
        genBody.position.set(genX, L.plinthH + 0.25 * S, genZ);
        const genGrill = makeMesh('medic_generator_grill', makeRecessedPanel(0.08 * S, 0.34 * S, 0.52 * S, 0.05 * S, 0.04 * S, 0.01 * S, { upAxis: '-x' }), matBrass);
        genGrill.position.set(genX - 0.28 * S, L.plinthH + 0.26 * S, genZ);
        const genCap = makeMesh('medic_generator_cap', makeLatheProfile([[0, 0], [0.07 * S, 0.01 * S], [0.07 * S, 0.06 * S], [0, 0.07 * S]], 8), matCross);
        genCap.position.set(genX, L.plinthH + 0.50 * S, genZ + 0.16 * S);
        animGroup.add(genBody, genGrill, genCap);

        const cablePts = [
            [genX + 0.24 * S, L.plinthH + 0.14 * S, genZ],
            [genX + 0.36 * S, L.plinthH + 0.05 * S, genZ + 0.06 * S],
            [-(L.wallW * 0.5) + 0.04 * S, L.plinthH + 0.06 * S, genZ + 0.08 * S]
        ];
        const powerCable = makeMesh('medic_power_cable', makeTaperedTube(cablePts, 0.024 * S, 10, 6), matFrame);
        animGroup.add(powerCable);

        const lampX = clamp(-(L.wallW * 0.34), -maxPropX, maxPropX, -1.3 * S);
        const lampZ = clamp(L.wallD * 0.5 + 0.44 * S, -maxPropZ, maxPropZ, maxPropZ);
        makeStrutBetween('medic_beacon_post', [lampX, L.plinthH - 0.02 * S, lampZ], [lampX, L.plinthH + 2.35 * S, lampZ], [0.048 * S, 0.032 * S], matFrame, { parent: animGroup, embed: 0.03 * S });
        const beaconBase = makeMesh('medic_beacon_foot', makeRoundedBox(0.24 * S, 0.10 * S, 0.24 * S, 0.025 * S, 1, 2.5), matFrame);
        beaconBase.position.set(lampX, L.plinthH + 0.04 * S, lampZ);
        const beaconGlobe = markNamedPart(makeMesh('medic_beacon_lantern', makeLatheProfile([[0, 0], [0.11 * S, 0.03 * S], [0.12 * S, 0.20 * S], [0.08 * S, 0.26 * S], [0, 0.27 * S]], 10), matGlow, false));
        beaconGlobe.position.set(lampX, L.plinthH + 2.32 * S, lampZ);
        const beaconCap = makeMesh('medic_beacon_cap', makeLatheProfile([[0, 0], [0.16 * S, 0.02 * S], [0.06 * S, 0.09 * S], [0, 0.11 * S]], 10), matBrass);
        beaconCap.position.set(lampX, L.plinthH + 2.57 * S, lampZ);
        animGroup.add(beaconBase, beaconGlobe, beaconCap);

        const crateX = clamp(L.wallW * 0.35, -maxPropX, maxPropX, maxPropX);
        const crateZ = clamp(L.wallD * 0.5 + 0.36 * S, -maxPropZ, maxPropZ, maxPropZ);
        const crateBot = markNamedPart(makeMesh('medic_supply_crate_bot', makeRoundedBox(0.76 * S, 0.44 * S, 0.54 * S, 0.04 * S, 2, 2.45), matCrate));
        crateBot.position.set(crateX, L.plinthH + 0.21 * S, crateZ);
        const crateTop = makeMesh('medic_supply_crate_top', makeRoundedBox(0.56 * S, 0.32 * S, 0.42 * S, 0.035 * S, 2, 2.45), matTrim);
        crateTop.position.set(crateX - 0.04 * S, L.plinthH + 0.58 * S, crateZ - 0.02 * S);
        crateTop.rotation.y = 0.14;
        const crateLatch = makeMesh('medic_crate_latch', makeRoundedBox(0.14 * S, 0.08 * S, 0.05 * S, 0.01 * S, 1, 2.5), matBrass);
        crateLatch.position.set(crateX - 0.04 * S, L.plinthH + 0.62 * S, crateZ + 0.20 * S);
        animGroup.add(crateBot, crateTop, crateLatch);
        mountSurfaceDecal('medic_crate_cross_decal', crateTop, crossBadgeMat, [0.26 * S, 0.26 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup });

        const bagGeo = makeSmoothBlob(0.24 * S, { wSeg: 8, hSeg: 6, amp: 0.09, scaleX: 1.45, scaleY: 0.58, scaleZ: 0.85 });
        const bermBaseX = clamp(L.wallW * 0.5 + 0.22 * S, -maxPropX, maxPropX, maxPropX);
        const bermBaseZ = clamp(-L.wallD * 0.34, -maxPropZ, maxPropZ, -maxPropZ);
        const bagLayout = [
            [0, 0.11, -0.34, 0.18],
            [0.04, 0.11, 0.06, -0.08],
            [-0.02, 0.11, 0.44, 0.24],
            [0.02, 0.31, -0.14, -0.12],
            [0.01, 0.31, 0.24, 0.15]
        ];
        for (const [bi, [dx, dy, dz, rotY]] of bagLayout.entries()) {
            const bag = makeMesh(`medic_sandbag_${bi + 1}`, bagGeo, matTrim);
            bag.position.set(
                clamp(bermBaseX + dx * S, -maxPropX, maxPropX, bermBaseX),
                L.plinthH + dy * S,
                clamp(bermBaseZ + dz * S, -maxPropZ, maxPropZ, bermBaseZ)
            );
            bag.rotation.set((rand() - 0.5) * 0.07, Math.PI * 0.5 + rotY, (rand() - 0.5) * 0.07);
            animGroup.add(bag);
        }
        bagGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.plinthH + 0.05 * S, L.wallD * 0.5 + 0.62 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + (L.isDoubleFly ? L.flyLift + 0.12 * S : 0.16 * S), 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.wallW * 0.5 + 0.06 * S, wallBaseY + 1.15 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_field_medic_tent_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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