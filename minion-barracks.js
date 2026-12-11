// Asset: minion_barracks | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi RTS/MOBA Minion Barracks with flared roof, deep rallying archway,
// asymmetric watch bastion, skinned war banner, weapon rack awning, and citadel spawn crystal.

export const meta = {
    id: 'minion_barracks',
    name: 'Minion Barracks',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'faction_banner'],
    sceneTags: ['building', 'barracks', 'minion', 'rts', 'moba', 'fortress', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cobalt_vanguard', options: ['cobalt_vanguard', 'crimson_horde', 'emerald_bastion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.0, max: 5.6, step: 0.4 },
        fortificationTier: { type: 'select', group: 'structure', default: 'reinforced', options: ['outpost', 'reinforced', 'citadel'] },
        hasWarBannerAndForge: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cobalt Reinforced Barracks',
            values: { colorway: 'cobalt_vanguard', accentColor: '', footprintWidth: 4.8, fortificationTier: 'reinforced', hasWarBannerAndForge: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Outpost Hall',
            values: { colorway: 'cobalt_vanguard', accentColor: '', footprintWidth: 4.0, fortificationTier: 'outpost', hasWarBannerAndForge: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Crimson Grand Citadel',
            values: { colorway: 'crimson_horde', accentColor: '', footprintWidth: 5.6, fortificationTier: 'citadel', hasWarBannerAndForge: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Rally Citadel',
            values: { colorway: 'emerald_bastion', accentColor: '#00E5FF', footprintWidth: 4.8, fortificationTier: 'citadel', hasWarBannerAndForge: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Horde Outpost',
            values: { colorway: 'crimson_horde', accentColor: '#FF9E2C', footprintWidth: 5.2, fortificationTier: 'outpost', hasWarBannerAndForge: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_watch_tower', 'minion_footman_chibi', 'rts_supply_depot', 'rts_rally_banner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSubdividedSheet,
        makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        makeBonePivot, bindAutoSkinByAxis, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cobalt_vanguard', 'crimson_horde', 'emerald_bastion'], 'cobalt_vanguard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.6, 4.8);
    const fortificationTier = pick(options.fortificationTier, ['outpost', 'reinforced', 'citadel'], 'reinforced');
    const hasWarBannerAndForge = options.hasWarBannerAndForge !== undefined ? Boolean(options.hasWarBannerAndForge) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, fortificationTier, hasWarBannerAndForge, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cobalt_vanguard: { plaster: '#E8E3D8', stone: '#737D8A', timber: '#6B4729', roof: '#2B5EA8', banner: '#2F6FD6', glow: '#00E5FF' },
        crimson_horde: { plaster: '#E6DDD4', stone: '#686B74', timber: '#593620', roof: '#9E2F3B', banner: '#C93B4B', glow: '#FF9E2C' },
        emerald_bastion: { plaster: '#E5E7DC', stone: '#6A7572', timber: '#5D3E24', roof: '#2B6E4A', banner: '#3B8C5A', glow: '#66FFB2' }
    };
    const pal = PALETTES[colorway] || PALETTES.cobalt_vanguard;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasBastion = fortificationTier === 'reinforced' || fortificationTier === 'citadel';
    const hasCitadel = fortificationTier === 'citadel';

    const L = strictLayout({
        S,
        wallTaper: 0.92,
        plinthW: (footprintWidth + 1.55) * S,
        plinthH: 0.26 * S,
        plinthD: 5.15 * S,
        cobbleH: 0.06 * S,
        wallW: footprintWidth * S,
        wallH: 2.55 * S,
        wallD: 3.35 * S,
        roofW: (footprintWidth + 0.88) * S,
        roofD: 4.20 * S,
        pitchH: 1.72 * S,
        roofThick: 0.18 * S,
        roofSag: 0.10 * S,
        gateW: 1.74 * S,
        gateH: 2.02 * S,
        gateD: 0.54 * S,
        bastionW: 1.24 * S,
        bastionH: 4.25 * S,
        rBastionRoof: 0.96 * S,
        bastionRoofH: 1.32 * S,
        belfryH: 1.22 * S
    });

    const matStone = makeMat('mat_barracks_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matPlaster = makeMat('mat_barracks_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.84, metalness: 0.02 });
    const matTimber = makeMat('mat_barracks_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.03 });
    const matRoof = makeMat('mat_barracks_roof', 'primary_surface', { color: pal.roof, roughness: 0.56, metalness: 0.06, microKind: 'roof_tiles' });
    const matBanner = makeMat('mat_barracks_banner', 'cloth_accent', { color: pal.banner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matIron = makeMat('mat_barracks_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_barracks_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_barracks_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cobalt_vanguard;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_barracks_stone) matByName.mat_barracks_stone.color.set(p.stone);
        if (matByName.mat_barracks_plaster) matByName.mat_barracks_plaster.color.set(p.plaster);
        if (matByName.mat_barracks_timber) matByName.mat_barracks_timber.color.set(p.timber);
        if (matByName.mat_barracks_roof) matByName.mat_barracks_roof.color.set(p.roof);
        if (matByName.mat_barracks_banner) matByName.mat_barracks_banner.color.set(p.banner);
        if (matByName.mat_barracks_glow) {
            matByName.mat_barracks_glow.color.set(g);
            setDayEmissive(matByName.mat_barracks_glow, g, 0.28);
            setNightEmissive(matByName.mat_barracks_glow, g, 1.55);
        }
    });

    // 1. Stepped Miniature Diorama Plinth
    const plinth = markNamedPart(makeMesh('barracks_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const cobble = makeMesh('barracks_plinth_cobble', makeRoundedBox(L.plinthW - 0.26 * S, L.cobbleH, L.plinthD - 0.26 * S, 0.03 * S, 1, 2.5), matPlaster);
    cobble.position.set(0, L.plinthH + L.cobbleH * 0.5 - 0.01 * S, 0);
    animGroup.add(cobble);

    const deckY = L.plinthH + L.cobbleH - 0.01 * S;
    const wallBaseY = deckY - 0.02 * S;

    // 2. Main Tapered Barracks Hall & Armored Stone Buttresses
    const wallMesh = markNamedPart(makeMesh('barracks_main_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.45, L.wallTaper), matPlaster));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const dado = makeMesh('barracks_stone_dado', makeRoundedBox(L.wallW + 0.14 * S, 0.72 * S, L.wallD + 0.14 * S, 0.05 * S, 2, 2.5, 0.96), matStone);
    dado.position.set(0, wallBaseY + 0.36 * S, 0);
    animGroup.add(dado);

    const corniceY = wallBaseY + L.wallH - 0.14 * S;
    const cornice = makeMesh('barracks_cornice_band', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * L.wallTaper + 0.18 * S, 0.20 * S, L.wallD * L.wallTaper + 0.18 * S, 0.04 * S, 2, 2.5)), matTimber);
    cornice.position.set(0, corniceY, 0);
    animGroup.add(cornice);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, L.wallH + 0.04 * S, 0.46 * S, 0.05 * S, 2, 2.5, 0.84));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`corner_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matStone);
            b.position.set(sx * (L.wallW * 0.48), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.48));
            animGroup.add(b);
        }
    }
    buttressGeo.dispose();

    // 3. Flared Gable Roof, Ridge Beam & Exact Gable Walls (ridgeAxis: 'x')
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('barracks_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('barracks_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.24 * S, 0.26 * S, 0.04 * S, 2, 2.5)), matIron);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.34 * S, 0.20 * S, 0.04 * S, 2, 2.5, 0.72));
    for (const sgn of [-1, 1]) {
        const fin = makeMesh(`barracks_ridge_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
        fin.position.set(sgn * (L.roofW * 0.5 + 0.02 * S), roofBaseY + L.pitchH + 0.18 * S, 0);
        animGroup.add(fin);
    }
    finialGeo.dispose();

    const gHalfD = L.wallD * 0.45;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.45, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`barracks_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        g.position.set(sgn * (L.wallW * 0.43), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // Roof Dormers (Top-down & Back-3/4 visual density)
    const dormerGeo = makeRoundedBox(0.68 * S, 0.44 * S, 0.58 * S, 0.04 * S, 2, 2.45);
    const dormerCapGeo = makeRoundedBox(0.80 * S, 0.14 * S, 0.68 * S, 0.03 * S, 2, 2.4);
    for (const [di, dx, dz] of [[1, 0.85 * S, -0.68 * S], [2, -0.85 * S, 0.68 * S]]) {
        const dy = roofBaseY + evalFlaredRoofY(dx, dz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.08 * S;
        const dm = makeMesh(`barracks_roof_dormer_${di}`, dormerGeo, matTimber);
        dm.position.set(dx, dy, dz);
        const dc = makeMesh(`barracks_roof_dormer_cap_${di}`, dormerCapGeo, matIron);
        dc.position.set(dx, dy + 0.24 * S, dz);
        animGroup.add(dm, dc);
    }
    dormerGeo.dispose(); dormerCapGeo.dispose();

    // 4. Hero Front Rallying Gatehouse (Recessed Alcove + Portcullis + Braziers)
    const gateZ = L.wallD * 0.5 + 0.14 * S;
    const gateFrame = markNamedPart(makeMesh('barracks_gatehouse_frame', makeRecessedPanel(L.gateW, L.gateH, L.gateD, 0.20 * S, 0.30 * S, 0.03 * S), matStone));
    gateFrame.position.set(0, wallBaseY + L.gateH * 0.5, gateZ);
    animGroup.add(gateFrame);

    const gatePortal = makeMesh('barracks_gate_portal_glow', makeRoundedBox(L.gateW - 0.46 * S, L.gateH - 0.42 * S, 0.08 * S, 0.02 * S, 1, 2.6), matGlow, false);
    gatePortal.position.set(0, wallBaseY + L.gateH * 0.5 - 0.04 * S, gateZ + L.gateD * 0.5 - 0.25 * S);
    animGroup.add(gatePortal);

    const gateArchCap = markNamedPart(makeMesh('barracks_gate_arch_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.gateW + 0.24 * S, 0.34 * S, L.gateD + 0.16 * S, 0.05 * S, 2, 2.5)), matStone));
    gateArchCap.position.set(0, wallBaseY + L.gateH + 0.14 * S, gateZ + 0.02 * S);
    animGroup.add(gateArchCap);

    const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.36 * S, 0.10 * S, 0.02 * S, 1, 2.6, 0.55));
    for (const [ti, tx] of [-0.40 * S, 0, 0.40 * S].entries()) {
        const tooth = makeMesh(`barracks_portcullis_tooth_${ti + 1}`, toothGeo, matIron);
        tooth.position.set(tx, wallBaseY + L.gateH - 0.32 * S, gateZ + L.gateD * 0.5 - 0.10 * S);
        tooth.rotation.z = Math.PI;
        animGroup.add(tooth);
    }
    toothGeo.dispose();

    const step1 = makeMesh('barracks_gate_step_1', makeRoundedBox(L.gateW + 0.24 * S, 0.12 * S, 0.36 * S, 0.03 * S, 1, 2.5), matStone);
    step1.position.set(0, deckY + 0.05 * S, gateZ + L.gateD * 0.5 + 0.14 * S);
    const step2 = makeMesh('barracks_gate_step_2', makeRoundedBox(L.gateW + 0.44 * S, 0.07 * S, 0.26 * S, 0.02 * S, 1, 2.5), matStone);
    step2.position.set(0, deckY + 0.025 * S, gateZ + L.gateD * 0.5 + 0.40 * S);
    animGroup.add(step1, step2);

    const heraldryMat = makeCanvasDecal('mat_barracks_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.roof, primaryColor: '#E8BE54', accentColor: pal.banner });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('barracks_lintel_crest', gateArchCap, heraldryMat, [0.46 * S, 0.46 * S], {
        face: '+z', surfaceOffset: 0.010 * S, parent: animGroup
    });

    // Flanking Iron Braziers (Clamped Strictly Inside Plinth)
    const brazierProfile = [
        [0, 0], [0.22 * S, 0], [0.20 * S, 0.08 * S], [0.10 * S, 0.14 * S],
        [0.12 * S, 0.42 * S], [0.24 * S, 0.54 * S], [0.26 * S, 0.66 * S],
        [0.21 * S, 0.68 * S], [0.18 * S, 0.58 * S], [0, 0.56 * S]
    ];
    const brazierGeo = makeLatheProfile(brazierProfile, 12);
    const emberGeo = makeFaceted(makeLatheProfile([[0, 0], [0.15 * S, 0.06 * S], [0.11 * S, 0.18 * S], [0, 0.30 * S]], 6));
    const brazierX = Math.min(L.gateW * 0.5 + 0.38 * S, L.plinthW * 0.5 - 0.38 * S);
    const brazierZ = Math.min(gateZ + L.gateD * 0.5 + 0.22 * S, L.plinthD * 0.5 - 0.38 * S);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const br = makeMesh(`barracks_brazier_${tag}`, brazierGeo, matIron);
        br.position.set(sgn * brazierX, deckY - 0.01 * S, brazierZ);
        const em = makeMesh(`barracks_brazier_flame_${tag}`, emberGeo, matGlow, false);
        em.position.set(sgn * brazierX, deckY + 0.54 * S, brazierZ);
        animGroup.add(br, em);
    }
    brazierGeo.dispose(); emberGeo.dispose();

    // 5. Side Arrow-Slit Windows & Rear Service Door / Crates (Back-3/4 Polish)
    const slitFrameGeo = makeRecessedPanel(0.62 * S, 0.96 * S, 0.18 * S, 0.09 * S, 0.10 * S, 0.018 * S);
    const slitGlowGeo = makeRoundedBox(0.40 * S, 0.72 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const slitY = wallBaseY + 1.54 * S;
    const taperAtSlit = 1 - (1 - L.wallTaper) * ((slitY - wallBaseY) / L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    for (const [sgn, ry] of [[1, Math.PI * 0.5], [-1, -Math.PI * 0.5]]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sxPos = sgn * (L.wallW * 0.5 * taperAtSlit + 0.03 * S);
        const sf = makeMesh(`barracks_slit_frame_${tag}`, slitFrameGeo, matIron);
        sf.position.set(sxPos, slitY, 0);
        sf.rotation.set(0, ry, 0);
        sf.rotateX(-slopeX);
        const sg = makeMesh(`barracks_slit_glow_${tag}`, slitGlowGeo, matGlow, false);
        sg.position.set(sxPos + sgn * 0.02 * S, slitY, 0);
        sg.rotation.set(0, ry, 0);
        sg.rotateX(-slopeX);
        animGroup.add(sf, sg);
    }
    slitFrameGeo.dispose(); slitGlowGeo.dispose();

    const rearDoor = markNamedPart(makeMesh('barracks_rear_supply_door', makeRecessedPanel(1.04 * S, 1.54 * S, 0.22 * S, 0.10 * S, 0.12 * S, 0.02 * S), matTimber));
    rearDoor.position.set(0.35 * S, wallBaseY + 0.78 * S, -(L.wallD * 0.5 + 0.04 * S));
    rearDoor.rotation.y = Math.PI;
    animGroup.add(rearDoor);

    const crateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.50 * S, 0.54 * S, 0.04 * S, 2, 2.5));
    const rearCrateZ = -(L.wallD * 0.5 + 0.42 * S);
    const crate1 = makeMesh('barracks_rear_crate_1', crateGeo, matTimber);
    crate1.position.set(-0.78 * S, deckY + 0.24 * S, rearCrateZ);
    crate1.rotation.y = 0.14;
    const crate2 = makeMesh('barracks_rear_crate_2', crateGeo, matTimber);
    crate2.position.set(-1.38 * S, deckY + 0.24 * S, rearCrateZ + 0.06 * S);
    crate2.rotation.y = -0.18;
    animGroup.add(crate1, crate2);
    crateGeo.dispose();

    // 6. Reinforced & Citadel Fortification Tiers (Hero Asymmetric Watch Bastion & Parapets)
    let bastionShaft = null;
    if (hasBastion) {
        const bx = -(L.wallW * 0.36);
        const bz = -(L.wallD * 0.26);
        bastionShaft = markNamedPart(makeMesh('barracks_bastion_shaft', makeRoundedBox(L.bastionW, L.bastionH, L.bastionW, 0.08 * S, 2, 2.45, 0.88), matStone));
        bastionShaft.position.set(bx, wallBaseY + L.bastionH * 0.5, bz);
        animGroup.add(bastionShaft);

        const collarY = wallBaseY + L.bastionH - 0.12 * S;
        const bastionCollar = makeMesh('barracks_bastion_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.bastionW * 1.06, 0.28 * S, L.bastionW * 1.06, 0.04 * S, 2, 2.5)), matIron);
        bastionCollar.position.set(bx, collarY, bz);
        animGroup.add(bastionCollar);

        const spireGeo = makeLatheProfile([
            [0, 0], [L.rBastionRoof, 0], [L.rBastionRoof * 0.62, L.bastionRoofH * 0.45],
            [L.rBastionRoof * 0.20, L.bastionRoofH * 0.84], [0, L.bastionRoofH]
        ], 4);
        const bastionCap = markNamedPart(makeMesh('barracks_bastion_cap', spireGeo, matRoof));
        bastionCap.position.set(bx, collarY + 0.10 * S, bz);
        bastionCap.rotation.y = Math.PI * 0.25;
        animGroup.add(bastionCap);

        const spireFinial = makeMesh('barracks_bastion_finial', makeLatheProfile([[0, 0], [0.10 * S, 0.06 * S], [0.05 * S, 0.24 * S], [0, 0.42 * S]], 8), matBrass);
        spireFinial.position.set(bx, collarY + 0.08 * S + L.bastionRoofH, bz);
        animGroup.add(spireFinial);

        const bSlitGeo = makeRoundedBox(0.24 * S, 0.56 * S, 0.10 * S, 0.02 * S, 1, 2.6);
        for (const sz of [1, -1]) {
            const bs = makeMesh(`barracks_bastion_slit_${sz > 0 ? 'f' : 'b'}`, bSlitGeo, matGlow, false);
            bs.position.set(bx, wallBaseY + L.bastionH - 0.72 * S, bz + sz * (L.bastionW * 0.46));
            animGroup.add(bs);
        }
        bSlitGeo.dispose();

        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.30 * S, 0.22 * S, 0.03 * S, 1, 2.5));
        for (const [mi, mx] of [-0.72 * S, -0.24 * S, 0.24 * S, 0.72 * S].entries()) {
            const m = makeMesh(`barracks_gate_merlon_${mi + 1}`, merlonGeo, matStone);
            m.position.set(mx, wallBaseY + L.gateH + 0.44 * S, gateZ + L.gateD * 0.32);
            animGroup.add(m);
        }
        merlonGeo.dispose();
    }

    // 7. Citadel Tier: Roof Command Belfry & Glowing Faction Spawn Crystal (beacon_core)
    const roofTopY = roofBaseY + L.pitchH + 0.16 * S;
    if (hasCitadel) {
        const belfryBase = markNamedPart(makeMesh('barracks_belfry_base', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.34 * S, 1.16 * S, 0.05 * S, 2, 2.5)), matStone));
        belfryBase.position.set(0.30 * S, roofTopY + 0.04 * S, 0);
        animGroup.add(belfryBase);

        const bX = 0.30 * S;
        const bDeckY = roofTopY + 0.20 * S;
        const bTopY = bDeckY + L.belfryH;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `belfry_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [bX + sx * 0.42 * S, bDeckY, sz * 0.42 * S],
                    [bX + sx * 0.36 * S, bTopY, sz * 0.36 * S],
                    0.055 * S, matIron, { parent: animGroup, embed: 0.04 * S }
                );
            }
        }

        const belfryCap = makeMesh('barracks_belfry_cap', makeLatheProfile([
            [0, 0], [0.76 * S, 0], [0.54 * S, 0.36 * S], [0.16 * S, 0.72 * S], [0, 0.86 * S]
        ], 4), matRoof);
        belfryCap.position.set(bX, bTopY - 0.02 * S, 0);
        belfryCap.rotation.y = Math.PI * 0.25;
        animGroup.add(belfryCap);

        const crystalGeo = makeFaceted(makeLatheProfile([[0, -0.34 * S], [0.17 * S, -0.04 * S], [0.18 * S, 0.08 * S], [0, 0.38 * S]], 6));
        const beaconCore = markNamedPart(makeMesh('beacon_core', crystalGeo, matGlow, false));
        beaconCore.position.set(bX, bDeckY + L.belfryH * 0.50, 0);
        beaconCore.userData.allowFloat = true;
        animGroup.add(beaconCore);

        const shieldGeo = makeBeveledExtrude([
            [-0.22 * S, 0.26 * S], [0.22 * S, 0.26 * S], [0.24 * S, -0.02 * S], [0, -0.30 * S], [-0.24 * S, -0.02 * S]
        ], 0.08 * S, 0.02 * S, { cornerRadius: 0.03 * S });
        for (const sgn of [-1, 1]) {
            const sh = makeMesh(`barracks_buttress_shield_${sgn > 0 ? 'l' : 'r'}`, shieldGeo, matBrass);
            sh.position.set(sgn * (L.wallW * 0.48), wallBaseY + 1.56 * S, L.wallD * 0.48 + 0.24 * S);
            animGroup.add(sh);
        }
        shieldGeo.dispose();
    }

    // 8. Hero Asymmetry: Skinned Faction War Banner (Left-Front) & Weapon Rack Awning (Right Side)
    if (hasWarBannerAndForge) {
        const poleX = -(L.wallW * 0.5 + 0.36 * S);
        const poleZ = L.wallD * 0.5 + 0.22 * S;
        const poleH = 3.25 * S;

        const poleBase = makeMesh('barracks_banner_plinth', makeRoundedBox(0.42 * S, 0.22 * S, 0.42 * S, 0.04 * S, 1, 2.5), matStone);
        poleBase.position.set(poleX, deckY + 0.10 * S, poleZ);
        animGroup.add(poleBase);

        makeStrutBetween('barracks_banner_pole', [poleX, deckY + 0.14 * S, poleZ], [poleX, deckY + poleH, poleZ], 0.048 * S, matIron, { parent: animGroup, embed: 0.04 * S });
        const crossbarY = deckY + poleH - 0.26 * S;
        makeStrutBetween('barracks_banner_crossbar', [poleX - 0.38 * S, crossbarY, poleZ + 0.06 * S], [poleX + 0.38 * S, crossbarY, poleZ + 0.06 * S], 0.030 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
        const poleFinial = makeMesh('barracks_banner_finial', makeLatheProfile([[0, 0], [0.09 * S, 0.08 * S], [0.04 * S, 0.22 * S], [0, 0.32 * S]], 8), matBrass);
        poleFinial.position.set(poleX, deckY + poleH - 0.02 * S, poleZ);
        animGroup.add(poleFinial);

        const flagPivot = makeBonePivot('flag_pivot', animGroup, [poleX, crossbarY - 0.02 * S, poleZ + 0.07 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'z'], limitsDeg: { x: [-24, 24], z: [-18, 18] }
        });
        const bannerGeo = makeSubdividedSheet(0.68 * S, 1.48 * S, 0.018 * S, {
            segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.68,
            curveZ: 0.08 * S, pleatAmp: 0.022 * S, pleatCount: 3, centered: false
        });
        const bannerRig = bindAutoSkinByAxis('barracks_war_banner', bannerGeo, matBanner, {
            boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: flagPivot
        });
        bannerRig.mesh.receiveShadow = false;
        markNamedPart(bannerRig.mesh);

        // Right-Side Weapon Rack & Lean-To Canopy (Clamped inside +X plinth edge)
        const rackX = L.wallW * 0.5 + 0.34 * S;
        const awning = markNamedPart(makeMesh('barracks_side_awning', makeRoundedBox(0.76 * S, 0.10 * S, 1.72 * S, 0.03 * S, 2, 2.4), matRoof));
        awning.position.set(rackX, wallBaseY + 1.56 * S, 0);
        awning.rotation.z = -0.26;
        animGroup.add(awning);

        for (const sz of [-0.72 * S, 0.72 * S]) {
            makeStrutBetween(`awning_post_${sz > 0 ? 'f' : 'b'}`, [rackX + 0.24 * S, deckY, sz], [rackX + 0.24 * S, wallBaseY + 1.44 * S, sz], 0.042 * S, matTimber, { parent: animGroup, embed: 0.04 * S });
        }

        const rackBase = makeMesh('barracks_weapon_rack_base', makeRoundedBox(0.42 * S, 0.14 * S, 1.24 * S, 0.03 * S, 1, 2.5), matTimber);
        rackBase.position.set(rackX - 0.04 * S, deckY + 0.06 * S, 0);
        animGroup.add(rackBase);
        makeStrutBetween('barracks_weapon_rack_bar', [rackX - 0.04 * S, deckY + 0.68 * S, -0.52 * S], [rackX - 0.04 * S, deckY + 0.68 * S, 0.52 * S], 0.032 * S, matTimber, { parent: animGroup, embed: 0.02 * S });

        const swordBladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.05 * S, 0.86 * S, 0.13 * S, 0.015 * S, 1, 2.6, 0.62));
        for (const [si, sz] of [-0.30 * S, 0.12 * S].entries()) {
            const sw = makeMesh(`barracks_rack_sword_${si + 1}`, swordBladeGeo, matIron);
            sw.position.set(rackX - 0.02 * S, deckY + 0.52 * S, sz);
            sw.rotation.z = 0.12;
            animGroup.add(sw);
        }
        swordBladeGeo.dispose();

        const buckler = makeMesh('barracks_rack_buckler', makeLatheProfile([[0, 0], [0.24 * S, 0], [0.25 * S, 0.06 * S], [0.16 * S, 0.10 * S], [0, 0.12 * S]], 12), matBrass);
        buckler.position.set(rackX + 0.04 * S, deckY + 0.34 * S, 0.42 * S);
        buckler.rotation.z = -Math.PI * 0.5 + 0.18;
        animGroup.add(buckler);
    }

    // 9. Standard Sockets & Analytical Colliders
    const roofSocketY = hasCitadel ? roofTopY + L.belfryH + 1.04 * S : roofTopY + 0.08 * S;
    addSocket('front_entry', animGroup, [0, deckY, gateZ + L.gateD * 0.5 + 0.45 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [hasCitadel ? 0.30 * S : 0, roofSocketY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.wallW * 0.48, wallBaseY + 1.56 * S, L.wallD * 0.48 + 0.28 * S], [0, 0, 0], { accepts: ['shield', 'prop_small'] });

    addAutoCollider(plinth, { name: 'col_barracks_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(wallMesh, { name: 'col_barracks_hall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_barracks_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (bastionShaft) {
        addAutoCollider(bastionShaft, { name: 'col_barracks_bastion', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}