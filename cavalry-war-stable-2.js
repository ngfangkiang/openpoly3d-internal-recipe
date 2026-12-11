// Asset: cavalry_war_stable | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Fortified medieval cavalry war stable with recessed twin stalls, flared roof, optional dormer hoist, paddock, farrier forge & skinned war banner.
// Uses unified vinyl_chibi miniature diorama proportions, 5-tier PBR roughness ladder, and 512px medieval heraldry decals.

export const meta = {
    id: 'cavalry_war_stable',
    name: 'Cavalry War Stable',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'skinned_banner'],
    sceneTags: ['building', 'stable', 'cavalry', 'medieval', 'rts', 'barracks', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_crimson', options: ['royal_crimson', 'iron_slate', 'emerald_vanguard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.4, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'fortified_dormer', options: ['fortified_dormer', 'gabled_tile'] },
        hasPaddockAndForge: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Cavalry Stable',
            values: { colorway: 'royal_crimson', accentColor: '', footprintWidth: 4.8, roofStyle: 'fortified_dormer', hasPaddockAndForge: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Outpost Field Stable',
            values: { colorway: 'iron_slate', accentColor: '', footprintWidth: 4.2, roofStyle: 'gabled_tile', hasPaddockAndForge: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Warhorse Citadel',
            values: { colorway: 'royal_crimson', accentColor: '#FF9E2C', footprintWidth: 5.4, roofStyle: 'fortified_dormer', hasPaddockAndForge: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Torchlit Watch Stable',
            values: { colorway: 'emerald_vanguard', accentColor: '#FF9E2C', footprintWidth: 5.1, roofStyle: 'fortified_dormer', hasPaddockAndForge: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Gabled Paddock Barn',
            values: { colorway: 'iron_slate', accentColor: '#FFBE42', footprintWidth: 4.5, roofStyle: 'gabled_tile', hasPaddockAndForge: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['armored_warhorse_steed', 'medieval_knight_paladin', 'wooden_supply_cart', 'castle_watchtower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeSubdividedSheet,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, mountPivotAtLocal, bindAutoSkinByAxis, registerJoint,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_crimson', 'iron_slate', 'emerald_vanguard'], 'royal_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.2, 5.4, 4.8);
    const roofStyle = pick(options.roofStyle, ['fortified_dormer', 'gabled_tile'], 'fortified_dormer');
    const hasPaddockAndForge = options.hasPaddockAndForge !== undefined ? Boolean(options.hasPaddockAndForge) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasPaddockAndForge, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        royal_crimson: {
            plaster: '#EFE4D2',
            timber: '#6E4726',
            darkWood: '#4E311A',
            stone: '#7A828E',
            roof: '#8F323E',
            banner: '#C93B4B',
            brass: '#D4A24C',
            glow: '#FF9E2C'
        },
        iron_slate: {
            plaster: '#EAE3D6',
            timber: '#5B3D24',
            darkWood: '#3F2918',
            stone: '#6B7482',
            roof: '#3C5069',
            banner: '#2F6FD6',
            brass: '#C9A458',
            glow: '#FFB347'
        },
        emerald_vanguard: {
            plaster: '#EDE7D9',
            timber: '#634124',
            darkWood: '#462C17',
            stone: '#6E7873',
            roof: '#2E6849',
            banner: '#3B8C5A',
            brass: '#D9AE54',
            glow: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = clamp(roleProfile && roleProfile.wallTaper, 0.90, 0.96, 0.94);
    const plinthPadX = hasPaddockAndForge ? 2.8 : 1.0;
    const plinthPadD = hasPaddockAndForge ? 5.3 : 4.55;

    const L = strictLayout({
        S,
        wallTaper,
        hasPaddockAndForge: hasPaddockAndForge ? 1 : 0,
        hasDormer: roofStyle === 'fortified_dormer' ? 1 : 0,
        plinthW: (footprintWidth + plinthPadX) * S,
        plinthH: 0.24 * S,
        plinthD: plinthPadD * S,
        barnZ: -0.22 * S,
        wallW: footprintWidth * S,
        wallH: 2.52 * S,
        wallD: 3.35 * S,
        dadoH: 0.62 * S,
        roofW: (footprintWidth + 0.88) * S,
        roofD: 4.25 * S,
        pitchH: 1.92 * S,
        roofThick: 0.16 * S,
        roofSag: 0.11 * S,
        stallW: Math.min(1.52, footprintWidth * 0.31) * S,
        stallH: 1.82 * S,
        stallSpacing: Math.min(1.16, footprintWidth * 0.235) * S
    });

    const matPlaster = makeMat('mat_stable_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.85, metalness: 0.02 });
    const matTimber = makeMat('mat_stable_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matDarkWood = makeMat('mat_stable_dark_wood', 'secondary_trim', { color: pal.darkWood, roughness: 0.70, metalness: 0.03, microKind: 'wood' });
    const matStone = makeMat('mat_stable_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matRoof = makeMat('mat_stable_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matBanner = makeMat('mat_stable_banner', 'cloth_accent', { color: pal.banner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matHay = makeMat('mat_stable_hay', 'primary_surface', { color: '#D9AE57', roughness: 0.90, metalness: 0.0, microKind: 'woven_basket' });
    const matEarth = makeMat('mat_stable_earth', 'stone_mineral', { color: '#8A6B4A', roughness: 0.91, metalness: 0.0 });
    const matGrass = makeMat('mat_stable_grass', 'primary_surface', { color: '#56A846', roughness: 0.84, metalness: 0.02 });
    const matIron = makeMat('mat_stable_iron', 'metal_hardware', { color: '#383E48', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_stable_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matWater = makeMat('mat_stable_water', 'glass_clear', { color: '#69C2E8', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.80, depthWrite: false });
    const matGlow = makeMat('mat_stable_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stable_plaster) matByName.mat_stable_plaster.color.set(p.plaster);
        if (matByName.mat_stable_timber) matByName.mat_stable_timber.color.set(p.timber);
        if (matByName.mat_stable_dark_wood) matByName.mat_stable_dark_wood.color.set(p.darkWood);
        if (matByName.mat_stable_stone) matByName.mat_stable_stone.color.set(p.stone);
        if (matByName.mat_stable_roof) matByName.mat_stable_roof.color.set(p.roof);
        if (matByName.mat_stable_banner) matByName.mat_stable_banner.color.set(p.banner);
        if (matByName.mat_stable_brass) matByName.mat_stable_brass.color.set(p.brass);
        if (matByName.mat_stable_glow) {
            matByName.mat_stable_glow.color.set(g);
            setDayEmissive(matByName.mat_stable_glow, g, 0.20);
            setNightEmissive(matByName.mat_stable_glow, g, 1.48);
        }
    });

    // 1. Plinth & Cobble/Dirt Yard Base
    const plinth = markNamedPart(makeMesh('stable_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const yardPad = makeMesh('stable_yard_pad', makeRoundedBox(L.plinthW - 0.30 * S, 0.05 * S, L.plinthD - 0.30 * S, 0.02 * S, 1, 2.5), matEarth);
    yardPad.position.set(0, L.plinthH + 0.015 * S, 0);
    animGroup.add(yardPad);

    // 2. Main Tapered Stable Barn & Stone Dado
    const wallBaseY = L.plinthH + 0.01 * S;
    const wallMesh = markNamedPart(makeMesh('stable_main_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matPlaster));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, L.barnZ);
    animGroup.add(wallMesh);

    const stoneBase = markNamedPart(makeMesh('stable_stone_dado', makeRoundedBox(L.wallW + 0.12 * S, L.dadoH, L.wallD + 0.12 * S, 0.05 * S, 2, 2.5), matStone));
    stoneBase.position.set(0, wallBaseY + L.dadoH * 0.5 - 0.02 * S, L.barnZ);
    animGroup.add(stoneBase);

    // Corner & Center Structural Timber Posts + Tie Beam
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.wallH + 0.06 * S, 0.24 * S, 0.035 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`stable_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            p.position.set(sx * (L.wallW * 0.48), wallBaseY + L.wallH * 0.5, L.barnZ + sz * (L.wallD * 0.48));
            animGroup.add(p);
        }
    }
    postGeo.dispose();

    const centerPier = makeMesh('stable_center_pier', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, L.wallH + 0.04 * S, 0.26 * S, 0.035 * S, 1, 2.55)), matTimber);
    centerPier.position.set(0, wallBaseY + L.wallH * 0.5, L.barnZ + L.wallD * 0.48);
    animGroup.add(centerPier);

    const frontBeam = makeMesh('stable_front_lintel_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.20 * S, 0.22 * S, 0.26 * S, 0.03 * S, 2, 2.5)), matTimber);
    frontBeam.position.set(0, wallBaseY + L.wallH - 0.16 * S, L.barnZ + L.wallD * 0.47);
    animGroup.add(frontBeam);

    // 3. Twin Recessed Horse Stalls & Dutch Stall Doors (+Z Facade)
    const stallFrameGeo = makeRecessedPanel(L.stallW, L.stallH, 0.28 * S, 0.11 * S, 0.18 * S, 0.02 * S);
    const stallDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stallW - 0.24 * S, L.stallH * 0.52, 0.08 * S, 0.02 * S, 1, 2.5));
    const strapGeo = makeRoundedBox(L.stallW - 0.30 * S, 0.06 * S, 0.03 * S, 0.01 * S, 1, 2.5);
    const lanternGlassGeo = makeRoundedBox(0.18 * S, 0.22 * S, 0.14 * S, 0.02 * S, 1, 2.5);
    const frontWallZ = L.barnZ + L.wallD * 0.5;

    for (const [si, sx] of [[-1, -L.stallSpacing], [1, L.stallSpacing]]) {
        const tag = si < 0 ? 'r' : 'l';
        const stallFrame = markNamedPart(makeMesh(`stable_stall_bay_${tag}`, stallFrameGeo, matDarkWood));
        stallFrame.position.set(sx, wallBaseY + L.stallH * 0.5, frontWallZ + 0.06 * S);
        animGroup.add(stallFrame);

        const dutchDoor = markNamedPart(makeMesh(`stable_stall_door_${tag}`, stallDoorGeo, matTimber));
        dutchDoor.position.set(sx, wallBaseY + L.stallH * 0.28, frontWallZ + 0.11 * S);
        animGroup.add(dutchDoor);

        for (const hy of [0.16, 0.40]) {
            const strap = makeMesh(`stall_strap_${tag}_${hy > 0.25 ? 'top' : 'bot'}`, strapGeo, matIron);
            strap.position.set(sx, wallBaseY + L.stallH * hy, frontWallZ + 0.155 * S);
            animGroup.add(strap);
        }

        const latchRing = makeMesh(`stall_ring_${tag}`, makeRoundedBox(0.09 * S, 0.09 * S, 0.05 * S, 0.025 * S, 1, 2.4), matBrass);
        latchRing.position.set(sx + (si < 0 ? 0.32 : -0.32) * S, wallBaseY + L.stallH * 0.46, frontWallZ + 0.165 * S);
        animGroup.add(latchRing);

        // Warm interior stall lamp tucked inside upper stall arch
        const stallLamp = makeMesh(`stall_lamp_glow_${tag}`, lanternGlassGeo, matGlow, false);
        stallLamp.position.set(sx, wallBaseY + L.stallH * 0.80, frontWallZ + 0.09 * S);
        animGroup.add(stallLamp);
    }
    stallFrameGeo.dispose(); stallDoorGeo.dispose(); strapGeo.dispose(); lanternGlassGeo.dispose();

    // Front Porch Overhang Canopy over Stalls
    const stallCanopy = markNamedPart(makeMesh('stable_front_canopy', makeRoundedBox(L.wallW * 0.90, 0.13 * S, 0.78 * S, 0.03 * S, 2, 2.4), matRoof));
    stallCanopy.position.set(0, wallBaseY + L.stallH + 0.28 * S, frontWallZ + 0.36 * S);
    stallCanopy.rotation.x = 0.26;
    animGroup.add(stallCanopy);

    for (const bx of [-L.wallW * 0.36, 0, L.wallW * 0.36]) {
        makeStrutBetween(
            `canopy_brace_${bx < -0.1 ? 'r' : bx > 0.1 ? 'l' : 'c'}`,
            [bx, wallBaseY + L.stallH - 0.14 * S, frontWallZ + 0.02 * S],
            [bx, wallBaseY + L.stallH + 0.20 * S, frontWallZ + 0.62 * S],
            0.048 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
        );
    }

    // 4. Heraldic Lintel Crest Plaque + 512px Civilization Motif Decal
    const crestPlaque = markNamedPart(makeMesh('stable_crest_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.70 * S, 0.72 * S, 0.12 * S, 0.03 * S, 2, 2.45)), matDarkWood));
    crestPlaque.position.set(0, wallBaseY + L.wallH - 0.14 * S, frontWallZ + 0.14 * S);
    animGroup.add(crestPlaque);

    const heraldryMat = makeCanvasDecal('mat_stable_heraldry_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.darkWood,
            primaryColor: pal.brass,
            accentColor: pal.banner
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('stable_heraldry_decal', crestPlaque, heraldryMat, [0.56 * S, 0.56 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 5. Flared Pitched Roof (ridgeAxis: 'x') + Watertight Matching Gables
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('stable_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, L.barnZ);
    animGroup.add(roofMesh);

    const ridgeBeam = markNamedPart(makeMesh('stable_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.22 * S, 0.24 * S, 0.26 * S, 0.04 * S, 2, 2.5)), matTimber));
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, L.barnZ);
    animGroup.add(ridgeBeam);

    // Iron Ridge Finials for Top-Down & Silhouette Polish
    const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.34 * S, 0.14 * S, 0.03 * S, 1, 2.4, 0.55));
    for (const sgn of [-1, 1]) {
        const fin = makeMesh(`roof_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matIron);
        fin.position.set(sgn * (L.roofW * 0.48), roofBaseY + L.pitchH + 0.26 * S, L.barnZ);
        animGroup.add(fin);
    }
    finialGeo.dispose();

    const gHalfD = L.wallD * 0.47;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.47, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`stable_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        g.position.set(sgn * (L.wallW * 0.44), roofBaseY, L.barnZ);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // 6. Optional Fortified Hayloft Dormer & Pulley Hoist (Structure Knob #1)
    if (roofStyle === 'fortified_dormer') {
        const dormY = roofBaseY + L.pitchH * 0.48;
        const dormZ = L.barnZ + L.roofD * 0.26;
        const dormerBody = markNamedPart(makeMesh('hayloft_dormer_body', makeRoundedBox(1.36 * S, 1.08 * S, 1.02 * S, 0.04 * S, 2, 2.45), matPlaster));
        dormerBody.position.set(0, dormY, dormZ);
        animGroup.add(dormerBody);

        const dormerRoof = markNamedPart(makeMesh('hayloft_dormer_roof', makeFlaredRoof(1.66 * S, 0.62 * S, 1.34 * S, 0.12 * S, 0.05 * S, { ridgeAxis: 'z' }), matRoof));
        dormerRoof.position.set(0, dormY + 0.48 * S, dormZ + 0.08 * S);
        animGroup.add(dormerRoof);

        const loftDoor = makeMesh('hayloft_door_frame', makeRecessedPanel(0.84 * S, 0.78 * S, 0.16 * S, 0.08 * S, 0.09 * S, 0.015 * S), matTimber);
        loftDoor.position.set(0, dormY - 0.04 * S, dormZ + 0.50 * S);
        animGroup.add(loftDoor);

        const loftGlow = makeMesh('hayloft_window_glow', makeRoundedBox(0.62 * S, 0.56 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
        loftGlow.position.set(0, dormY - 0.04 * S, dormZ + 0.51 * S);
        animGroup.add(loftGlow);

        const hoistBeam = markNamedPart(makeMesh('hayloft_hoist_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.16 * S, 1.15 * S, 0.025 * S, 1, 2.5)), matTimber));
        hoistBeam.position.set(0, dormY + 0.86 * S, dormZ + 0.56 * S);
        animGroup.add(hoistBeam);

        const rPulley = 0.12 * S;
        const pulleyWheel = makeMesh('hayloft_pulley', makeRoundedBox(0.08 * S, rPulley * 2, rPulley * 2, rPulley * 0.85, 2, 2.2), matIron);
        pulleyWheel.position.set(0, dormY + 0.70 * S, dormZ + 1.00 * S);
        animGroup.add(pulleyWheel);

        makeStrutBetween('hoist_rope', [0, dormY + 0.70 * S, dormZ + 1.00 * S], [0, dormY + 0.24 * S, dormZ + 1.00 * S], 0.018 * S, matHay, { parent: animGroup, embed: 0.01 * S });
        const hoistHook = makeMesh('hayloft_hook', makeRoundedBox(0.07 * S, 0.12 * S, 0.07 * S, 0.02 * S, 1, 2.4), matIron);
        hoistHook.position.set(0, dormY + 0.20 * S, dormZ + 1.00 * S);
        animGroup.add(hoistHook);
    }

    // 7. Back-3/4 & Side Facade Windows, Buttresses & Feed Bin
    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.78 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.015 * S);
    const winGlassGeo = makeRoundedBox(0.56 * S, 0.58 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const winY = wallBaseY + 1.56 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const backWallZ = L.barnZ - (L.wallD * 0.5 * taperAtWin + 0.02 * S);

    for (const [wi, wx] of [[1, -L.stallSpacing], [2, L.stallSpacing]]) {
        const wf = makeMesh(`stable_back_win_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, backWallZ);
        wf.rotation.set(0, Math.PI, 0);
        wf.rotateX(-slopeZ);
        const wg = makeMesh(`stable_back_glow_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx, winY, backWallZ - 0.02 * S);
        wg.rotation.set(0, Math.PI, 0);
        wg.rotateX(-slopeZ);
        animGroup.add(wf, wg);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose();

    const buttressGeo = makeRoundedBox(0.38 * S, 1.45 * S, 0.42 * S, 0.04 * S, 2, 2.5, 0.72);
    for (const bx of [-L.wallW * 0.36, 0, L.wallW * 0.36]) {
        const bt = makeMesh(`back_buttress_${bx < -0.1 ? 'r' : bx > 0.1 ? 'l' : 'c'}`, buttressGeo, matStone);
        bt.position.set(bx, wallBaseY + 0.70 * S, L.barnZ - L.wallD * 0.5 - 0.10 * S);
        animGroup.add(bt);
    }
    buttressGeo.dispose();

    // 8. Skinned War Banner Mast (Hero Asymmetry + Live Cloth Chain)
    const flagPoleX = -L.wallW * 0.48;
    const flagPoleZ = frontWallZ + 0.24 * S;
    const flagPoleH = L.wallH + L.pitchH * 0.85;
    const flagPole = markNamedPart(makeMesh('war_banner_pole', makeRoundedBox(0.11 * S, flagPoleH, 0.11 * S, 0.04 * S, 1, 2.3), matDarkWood));
    flagPole.position.set(flagPoleX, wallBaseY + flagPoleH * 0.5 - 0.02 * S, flagPoleZ);
    animGroup.add(flagPole);

    const poleCap = makeMesh('war_banner_spearhead', makeRoundedBox(0.16 * S, 0.28 * S, 0.16 * S, 0.03 * S, 1, 2.3, 0.35), matBrass);
    poleCap.position.set(flagPoleX, wallBaseY + flagPoleH + 0.10 * S, flagPoleZ);
    animGroup.add(poleCap);

    const flagCrossbarY = wallBaseY + flagPoleH - 0.22 * S;
    const crossbar = makeMesh('war_banner_crossbar', makeRoundedBox(0.84 * S, 0.08 * S, 0.08 * S, 0.025 * S, 1, 2.4), matIron);
    crossbar.position.set(flagPoleX - 0.34 * S, flagCrossbarY, flagPoleZ);
    animGroup.add(crossbar);

    const flagPivot = mountPivotAtLocal('flag_pivot', animGroup, [flagPoleX - 0.36 * S, flagCrossbarY - 0.03 * S, flagPoleZ], {
        role: 'cloth_banner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-24, 24] }
    });
    const flagGeo = makeSubdividedSheet(0.68 * S, 1.24 * S, 0.024 * S, {
        segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.68, curveZ: 0.06 * S, pleatAmp: 0.022 * S, pleatCount: 2, centered: false
    });
    const flagRig = bindAutoSkinByAxis('stable_war_banner', flagGeo, matBanner, {
        boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: flagPivot
    });
    flagRig.mesh.receiveShadow = false;
    for (const b of flagRig.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-22, 22], z: [-14, 14] } });
    }

    // 9. Optional Paddock Corral (+X) & Farrier Shoeing Forge (-X) (Structure Knob #2)
    const paddockNodes = [];
    if (hasPaddockAndForge) {
        // Right (+X) Paddock Fence strictly clamped inside plinth bounds
        const padXIn = L.wallW * 0.5 + 0.06 * S;
        const padXOut = L.plinthW * 0.5 - 0.20 * S;
        const padZFront = L.barnZ + L.wallD * 0.46;
        const padZBack = L.barnZ - L.wallD * 0.38;
        const fenceH = 0.88 * S;
        const fPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, fenceH, 0.14 * S, 0.025 * S, 1, 2.5));

        const postCoords = [
            [padXOut, padZFront],
            [padXOut, (padZFront + padZBack) * 0.5],
            [padXOut, padZBack],
            [(padXIn + padXOut) * 0.5, padZFront],
            [(padXIn + padXOut) * 0.5, padZBack]
        ];
        postCoords.forEach(([px, pz], idx) => {
            const fp = makeMesh(`paddock_post_${idx + 1}`, fPostGeo, matTimber);
            fp.position.set(px, wallBaseY + fenceH * 0.5 - 0.02 * S, pz);
            animGroup.add(fp);
            paddockNodes.push(fp);
        });
        fPostGeo.dispose();

        for (const ry of [0.34, 0.68]) {
            const yBar = wallBaseY + fenceH * ry;
            makeStrutBetween(`paddock_rail_out_${ry > 0.5 ? 't' : 'b'}`, [padXOut, yBar, padZBack], [padXOut, yBar, padZFront], 0.042 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
            makeStrutBetween(`paddock_rail_f_${ry > 0.5 ? 't' : 'b'}`, [padXIn, yBar, padZFront], [padXOut, yBar, padZFront], 0.042 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
            makeStrutBetween(`paddock_rail_b_${ry > 0.5 ? 't' : 'b'}`, [padXIn, yBar, padZBack], [padXOut, yBar, padZBack], 0.042 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        }

        // Water Trough inside Paddock
        const padMidX = (padXIn + padXOut) * 0.5;
        const trough = markNamedPart(makeMesh('paddock_water_trough', makeRecessedPanel(0.54 * S, 0.36 * S, 1.06 * S, 0.07 * S, 0.16 * S, 0.02 * S, { upAxis: '+y' }), matDarkWood));
        trough.position.set(padMidX, wallBaseY + 0.17 * S, padZFront - 0.72 * S);
        animGroup.add(trough);
        paddockNodes.push(trough);

        const waterSurf = makeMesh('paddock_water_surface', makeRoundedBox(0.38 * S, 0.04 * S, 0.90 * S, 0.01 * S, 1, 2.4), matWater, false);
        waterSurf.position.set(padMidX, wallBaseY + 0.27 * S, padZFront - 0.72 * S);
        animGroup.add(waterSurf);

        // Stacked Golden Hay Bales inside Paddock
        const hayGeo = makeRoundedBox(0.68 * S, 0.42 * S, 0.48 * S, 0.06 * S, 2, 2.35);
        for (const [hi, hx, hy, hz, hrot] of [
            [1, padMidX - 0.04 * S, wallBaseY + 0.20 * S, padZBack + 0.48 * S, 0.06],
            [2, padMidX + 0.02 * S, wallBaseY + 0.58 * S, padZBack + 0.52 * S, -0.14 + (rand() - 0.5) * 0.08]
        ]) {
            const bale = makeMesh(`paddock_hay_bale_${hi}`, hayGeo, matHay);
            bale.position.set(hx, hy, hz);
            bale.rotation.y = hrot;
            animGroup.add(bale);
            paddockNodes.push(bale);
        }
        hayGeo.dispose();

        // Left (-X) Farrier Shoeing Lean-To Awning, Anvil & Brazier
        const forgeXOut = -(L.plinthW * 0.5 - 0.24 * S);
        const forgeMidX = -(L.wallW * 0.5 + 0.58 * S);
        const forgeZMid = L.barnZ + 0.08 * S;

        const farrierRoof = markNamedPart(makeMesh('farrier_lean_to_roof', makeRoundedBox(1.36 * S, 0.13 * S, 2.18 * S, 0.03 * S, 2, 2.4), matRoof));
        farrierRoof.position.set(forgeMidX, wallBaseY + 1.88 * S, forgeZMid);
        farrierRoof.rotation.z = 0.24;
        animGroup.add(farrierRoof);

        const fColGeo = makeRoundedBox(0.15 * S, 1.78 * S, 0.15 * S, 0.025 * S, 1, 2.5);
        for (const fz of [forgeZMid - 0.88 * S, forgeZMid + 0.88 * S]) {
            const col = makeMesh(`farrier_post_${fz > forgeZMid ? 'f' : 'b'}`, fColGeo, matTimber);
            col.position.set(forgeXOut, wallBaseY + 0.87 * S, fz);
            animGroup.add(col);
        }
        fColGeo.dispose();

        // Anvil on Stump
        const anvilStump = makeMesh('farrier_anvil_stump', makeRoundedBox(0.38 * S, 0.44 * S, 0.38 * S, 0.08 * S, 2, 2.2), matDarkWood);
        anvilStump.position.set(forgeMidX, wallBaseY + 0.21 * S, forgeZMid + 0.44 * S);
        const anvilBody = markNamedPart(makeMesh('farrier_anvil', bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.24 * S, 0.52 * S, 0.04 * S, 2, 2.4, 1.15)), matIron));
        anvilBody.position.set(forgeMidX, wallBaseY + 0.52 * S, forgeZMid + 0.44 * S);
        animGroup.add(anvilStump, anvilBody);

        // Farrier Coal Brazier (Warm Glow in Night Mode)
        const brazierBase = markNamedPart(makeMesh('farrier_brazier_base', makeRoundedBox(0.52 * S, 0.56 * S, 0.52 * S, 0.05 * S, 2, 2.4, 0.86), matStone));
        brazierBase.position.set(forgeMidX, wallBaseY + 0.27 * S, forgeZMid - 0.42 * S);
        const brazierCoals = makeMesh('farrier_brazier_coals', makeSmoothBlob(0.20 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.1, scaleY: 0.55, scaleZ: 1.1 }), matGlow, false);
        brazierCoals.position.set(forgeMidX, wallBaseY + 0.56 * S, forgeZMid - 0.42 * S);
        animGroup.add(brazierBase, brazierCoals);

        // Twin-Chain Hanging Cavalry Signboard on Front-Right Corner
        const signX = L.wallW * 0.44;
        const signZ = frontWallZ + 0.46 * S;
        makeStrutBetween('sign_bracket_arm', [signX, wallBaseY + 2.26 * S, frontWallZ], [signX, wallBaseY + 2.26 * S, signZ + 0.34 * S], 0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const signBoard = markNamedPart(makeMesh('stable_hanging_sign', makeRoundedBox(0.10 * S, 0.46 * S, 0.58 * S, 0.02 * S, 2, 2.5), matTimber));
        signBoard.position.set(signX, wallBaseY + 1.80 * S, signZ + 0.08 * S);
        animGroup.add(signBoard);
        for (const dz of [-0.16 * S, 0.16 * S]) {
            makeStrutBetween(`sign_chain_${dz > 0 ? 'f' : 'b'}`, [signX, wallBaseY + 2.26 * S, signZ + 0.08 * S + dz], [signX, wallBaseY + 2.02 * S, signZ + 0.08 * S + dz], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }
    }

    // 10. Grounded Shrub Accents Clamped Inside Plinth
    const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.1 });
    for (const [bi, bx, bz] of [
        [1, L.wallW * 0.46, L.barnZ - L.wallD * 0.5 - 0.24 * S],
        [2, -L.wallW * 0.46, L.barnZ - L.wallD * 0.5 - 0.24 * S]
    ]) {
        const bush = makeMesh(`stable_bush_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, wallBaseY + 0.15 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 11. Standard Sockets & Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, frontWallZ + 0.52 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.22 * S, L.barnZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, wallBaseY + L.wallH - 0.14 * S, frontWallZ + 0.22 * S], [0, 0, 0], { accepts: ['prop_small', 'shield'] });

    addAutoCollider([plinth, wallMesh, stoneBase], { name: 'col_stable_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_stable_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (paddockNodes.length > 0) {
        addAutoCollider(paddockNodes, { name: 'col_stable_paddock', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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