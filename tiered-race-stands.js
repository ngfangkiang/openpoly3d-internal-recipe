// Asset: tiered_race_stands | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16D_world_landmark) | Rig: static_diorama | Pivot: bottom-center
// Primary: Stepped concrete concourse + tiered spectator bowl + swept cantilever canopy + asymmetric VIP timing tower

export const meta = {
    id: 'tiered_race_stands',
    name: 'Tiered Race Stands',
    pack: 'racing_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 12.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'spectator_seating', 'night_beacon'],
    sceneTags: ['racing', 'grandstand', 'stands', 'bleachers', 'motorsport', 'stadium', 'landmark', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gp_crimson', options: ['gp_crimson', 'apex_cobalt', 'night_carbon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tierCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 7, step: 1 },
        hasCanopy: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Grand Prix Main Stand',
            values: { colorway: 'gp_crimson', accentColor: '', tierCount: 6, hasCanopy: true, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Club Circuit Bleachers',
            values: { colorway: 'apex_cobalt', accentColor: '', tierCount: 4, hasCanopy: false, hasFloodlights: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Championship Mega Stand',
            values: { colorway: 'gp_crimson', accentColor: '#FF9E2C', tierCount: 7, hasCanopy: true, hasFloodlights: true, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Endurance Stand',
            values: { colorway: 'night_carbon', accentColor: '#00E5FF', tierCount: 6, hasCanopy: true, hasFloodlights: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open-Air Apex Bleachers',
            values: { colorway: 'apex_cobalt', accentColor: '#FF3B6B', tierCount: 5, hasCanopy: false, hasFloodlights: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'racing_start_finish_gantry',
        'racing_pit_lane_garage',
        'racing_apex_curb_straight',
        'racing_podium_stage'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeSubdividedSheet,
        makeStrutBetween, makeLatheProfile, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addSocketArray, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gp_crimson', 'apex_cobalt', 'night_carbon'], 'gp_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tierCount = clampInt(options.tierCount, 4, 7, 6);
    const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, tierCount, hasCanopy, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        gp_crimson: {
            concrete: '#D8DCE2', darkBase: '#383E48', seatMain: '#C93B4B', seatAlt: '#F2F4F8',
            trim: '#D93848', steel: '#B8C4D0', darkSteel: '#3A414A', glow: '#FF9E2C'
        },
        apex_cobalt: {
            concrete: '#DCE2EA', darkBase: '#323A46', seatMain: '#2F6FD6', seatAlt: '#F2B830',
            trim: '#255EC0', steel: '#C0CCD8', darkSteel: '#343D4A', glow: '#00E5FF'
        },
        night_carbon: {
            concrete: '#606876', darkBase: '#262B34', seatMain: '#3A4352', seatAlt: '#00C2D8',
            trim: '#2D3542', steel: '#9AA8B8', darkSteel: '#202630', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.gp_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierRun = 1.12 * S;
    const tierRise = 0.72 * S;
    const bowlD = tierCount * tierRun;
    const standD = bowlD + 3.4 * S;
    const bowlFrontZ = standD * 0.5 - 1.75 * S;
    const bowlBackZ = bowlFrontZ - bowlD;
    const topTierY = 1.35 * S + tierCount * tierRise;
    const canopyRearY = topTierY + 3.65 * S;
    const canopyFrontY = canopyRearY + 1.55 * S;
    const towerTopY = Math.max(24.2 * S, canopyFrontY + 11.4 * S);

    const L = strictLayout({
        S,
        tierCount,
        hasCanopy,
        hasFloodlights,
        standW: 21.6 * S,
        standD,
        baseH: 1.35 * S,
        bowlW: 20.4 * S,
        bowlD,
        tierRun,
        tierRise,
        bowlFrontZ,
        bowlBackZ,
        topTierY,
        aisleX: 4.35 * S,
        aisleW: 1.48 * S,
        rearColZ: bowlBackZ - 0.55 * S,
        canopyRearY,
        canopyFrontY,
        towerX: 8.6 * S,
        towerZ: bowlBackZ + 0.65 * S,
        towerTopY,
        floodRHeight: Math.max(18.5 * S, canopyFrontY + 6.4 * S),
        floodLHeight: Math.max(21.4 * S, canopyFrontY + 9.0 * S)
    });

    const matConcrete = makeMat('mat_rs_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matDarkBase = makeMat('mat_rs_dark_base', 'stone_mineral', {
        color: pal.darkBase, roughness: 0.90, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matSeatMain = makeMat('mat_rs_seat_main', 'primary_surface', {
        color: pal.seatMain, roughness: 0.44, metalness: 0.05
    });
    const matSeatAlt = makeMat('mat_rs_seat_alt', 'cloth_accent', {
        color: pal.seatAlt, roughness: 0.48, metalness: 0.04
    });
    const matTrim = makeMat('mat_rs_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.32, hdrMetalness: 0.68
    });
    const matSteel = makeMat('mat_rs_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkSteel = makeMat('mat_rs_dark_steel', 'metal_hardware', {
        color: pal.darkSteel, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.85
    });
    const matGlass = makeMat('mat_rs_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.52, depthWrite: false
    });
    const matGlow = makeMat('mat_rs_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matFloodBeam = makeMat('mat_rs_flood_lens', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.06,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.85 : 0.20,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.20,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gp_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rs_concrete) matByName.mat_rs_concrete.color.set(p.concrete);
        if (matByName.mat_rs_dark_base) matByName.mat_rs_dark_base.color.set(p.darkBase);
        if (matByName.mat_rs_seat_main) matByName.mat_rs_seat_main.color.set(p.seatMain);
        if (matByName.mat_rs_seat_alt) matByName.mat_rs_seat_alt.color.set(p.seatAlt);
        if (matByName.mat_rs_trim) matByName.mat_rs_trim.color.set(p.trim);
        if (matByName.mat_rs_steel) matByName.mat_rs_steel.color.set(p.steel);
        if (matByName.mat_rs_dark_steel) matByName.mat_rs_dark_steel.color.set(p.darkSteel);
        if (matByName.mat_rs_glow) {
            matByName.mat_rs_glow.color.set(g);
            setDayEmissive(matByName.mat_rs_glow, g, 0.32);
            setNightEmissive(matByName.mat_rs_glow, g, 1.75);
        }
        if (matByName.mat_rs_flood_lens) {
            setDayEmissive(matByName.mat_rs_flood_lens, '#FFF6E5', 0.20);
            setNightEmissive(matByName.mat_rs_flood_lens, '#FFF6E5', 1.85);
        }
    });

    // ---- 1. Ground Apron & Main Concrete Concourse Plinth ----
    const apron = markNamedPart(makeMesh(
        'stand_foundation_apron',
        makeRoundedBox(L.standW + 0.72 * S, 0.34 * S, L.standD + 0.72 * S, 0.08 * S, 1, 2.45),
        matDarkBase
    ));
    apron.position.set(0, 0.17 * S, 0);
    animGroup.add(apron);

    const plinth = markNamedPart(makeMesh(
        'stand_concourse_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.standW, L.baseH, L.standD, 0.12 * S, 2, 2.5)),
        matConcrete
    ));
    plinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinth);

    const entryPortal = markNamedPart(makeMesh(
        'stand_front_entry_portal',
        makeRecessedPanel(3.4 * S, 1.18 * S, 0.56 * S, 0.26 * S, 0.38 * S, 0.05 * S, { upAxis: '+z' }),
        matDarkBase
    ));
    entryPortal.position.set(0, 0.62 * S, L.standD * 0.5 + 0.08 * S);
    animGroup.add(entryPortal);

    // Front Trackside Parapet Wall + Sponsor Billboards
    const parapetH = 1.28 * S;
    const parapetD = 0.54 * S;
    const parapetZ = L.standD * 0.5 - 0.38 * S;
    const frontParapet = markNamedPart(makeMesh(
        'stand_front_parapet',
        makeRoundedBox(L.standW - 0.16 * S, parapetH, parapetD, 0.07 * S, 1, 2.45),
        matConcrete
    ));
    frontParapet.position.set(0, L.baseH + parapetH * 0.5 - 0.04 * S, parapetZ);
    animGroup.add(frontParapet);

    const railTopY = L.baseH + parapetH + 0.68 * S;
    const frontRailTop = makeMesh('stand_front_rail_top', makeRoundedBox(L.standW - 0.24 * S, 0.09 * S, 0.09 * S, 0.025 * S, 1, 2.4), matSteel);
    frontRailTop.position.set(0, railTopY, parapetZ + 0.06 * S);
    const frontRailMid = makeMesh('stand_front_rail_mid', makeRoundedBox(L.standW - 0.24 * S, 0.07 * S, 0.07 * S, 0.02 * S, 1, 2.4), matSteel);
    frontRailMid.position.set(0, railTopY - 0.34 * S, parapetZ + 0.06 * S);
    animGroup.add(frontRailTop, frontRailMid);

    const postGeo = makeRoundedBox(0.11 * S, 0.78 * S, 0.11 * S, 0.025 * S, 1, 2.4);
    for (let pi = 0; pi < 9; pi++) {
        const px = -L.standW * 0.46 + (L.standW * 0.92) * (pi / 8);
        const post = makeMesh(`stand_front_post_${pi + 1}`, postGeo, matDarkSteel);
        post.position.set(px, L.baseH + parapetH + 0.34 * S, parapetZ - 0.04 * S);
        animGroup.add(post);
    }
    postGeo.dispose();

    const matSponsorDecal = makeCanvasDecal('mat_rs_sponsor_board', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(0, 0, w, h);
        const sq = 24;
        for (let r = 0; r < 2; r++) {
            for (let c = 0; c < Math.ceil(w / sq); c++) {
                ctx2d.fillStyle = (r + c) % 2 === 0 ? '#F2F4F8' : '#1C222B';
                ctx2d.fillRect(c * sq, r * sq, sq, sq);
            }
        }
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(0, h - 22, w, 22);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('APEX CIRCUIT  •  SECTOR 1', w * 0.5, h * 0.56, w - 48);
    }, { width: 512, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.65 });

    mountSurfaceDecal('stand_sponsor_left', frontParapet, matSponsorDecal, [6.4 * S, 1.02 * S], {
        face: '+z', offsetUV: [-5.6 * S, 0], surfaceOffset: 0.022 * S, parent: animGroup
    });
    mountSurfaceDecal('stand_sponsor_right', frontParapet, matSponsorDecal, [6.4 * S, 1.02 * S], {
        face: '+z', offsetUV: [5.6 * S, 0], surfaceOffset: 0.022 * S, parent: animGroup
    });

    // ---- 2. Tiered Seating Bowl, Colored Bucket Rows & Aisle Stairways ----
    const sideWingW = (L.bowlW * 0.5 - L.aisleX) - L.aisleW * 0.5;
    const centerSecW = L.aisleX * 2 - L.aisleW;
    const sectionSpecs = [
        { tag: 'l', x: L.aisleX + L.aisleW * 0.5 + sideWingW * 0.5, w: sideWingW - 0.18 * S },
        { tag: 'c', x: 0, w: centerSecW - 0.18 * S },
        { tag: 'r', x: -(L.aisleX + L.aisleW * 0.5 + sideWingW * 0.5), w: sideWingW - 0.18 * S }
    ];

    const stepSubGeo = makeRoundedBox(L.aisleW - 0.12 * S, L.tierRise * 0.52, L.tierRun * 0.54, 0.03 * S, 1, 2.35);
    const nosingGeo = makeRoundedBox(L.aisleW - 0.24 * S, 0.045 * S, 0.07 * S, 0.012 * S, 1, 2.3);

    for (let ti = 0; ti < L.tierCount; ti++) {
        const tierW = L.bowlW - ti * 0.036 * S;
        const yBot = L.baseH + ti * L.tierRise;
        const yTop = yBot + L.tierRise;
        const zFront = L.bowlFrontZ - ti * L.tierRun;
        const slabD = L.tierRun + 0.16 * S;
        const zCenter = zFront - slabD * 0.5;

        const tierSlab = makeMesh(
            `stand_tier_slab_${ti + 1}`,
            makeRoundedBox(tierW, L.tierRise + 0.08 * S, slabD, 0.05 * S, 1, 2.4),
            ti % 2 === 0 ? matConcrete : matDarkBase
        );
        tierSlab.position.set(0, yBot + L.tierRise * 0.5 - 0.04 * S, zCenter);
        if (ti === 0 || ti === L.tierCount - 1) markNamedPart(tierSlab);
        animGroup.add(tierSlab);

        const isStripeRow = ti === Math.floor(L.tierCount * 0.5);
        for (const sec of sectionSpecs) {
            const seatMat = (isStripeRow || (sec.tag === 'c' && ti % 2 === 1)) ? matSeatAlt : matSeatMain;
            const seatPan = makeMesh(
                `stand_seat_t${ti + 1}_${sec.tag}`,
                makeRoundedBox(sec.w, 0.14 * S, 0.44 * S, 0.04 * S, 1, 2.35),
                seatMat
            );
            seatPan.position.set(sec.x, yTop + 0.28 * S, zFront - L.tierRun * 0.56);
            animGroup.add(seatPan);

            const seatBack = makeMesh(
                `stand_backrest_t${ti + 1}_${sec.tag}`,
                makeRoundedBox(sec.w - 0.04 * S, 0.36 * S, 0.12 * S, 0.035 * S, 1, 2.35),
                seatMat
            );
            seatBack.position.set(sec.x, yTop + 0.48 * S, zFront - L.tierRun * 0.78);
            seatBack.rotation.x = -0.14;
            animGroup.add(seatBack);

            const legBar = makeMesh(
                `stand_seat_base_t${ti + 1}_${sec.tag}`,
                makeRoundedBox(sec.w * 0.84, 0.28 * S, 0.16 * S, 0.03 * S, 1, 2.3),
                matDarkSteel
            );
            legBar.position.set(sec.x, yTop + 0.11 * S, zFront - L.tierRun * 0.58);
            animGroup.add(legBar);
        }

        for (const [ai, ax] of [-L.aisleX, L.aisleX].entries()) {
            const subStep = makeMesh(`stand_aisle_step_t${ti + 1}_${ai + 1}`, stepSubGeo, matDarkBase);
            subStep.position.set(ax, yBot + L.tierRise * 0.26, zFront + L.tierRun * 0.24);
            animGroup.add(subStep);

            const nose = makeMesh(`stand_aisle_nosing_t${ti + 1}_${ai + 1}`, nosingGeo, matGlow, false);
            nose.position.set(ax, yTop + 0.018 * S, zFront - 0.04 * S);
            animGroup.add(nose);
        }
    }
    stepSubGeo.dispose();
    nosingGeo.dispose();

    // Aisle Center Handrails along the bowl slope
    for (const [ai, ax] of [-L.aisleX, L.aisleX].entries()) {
        const railBot = [ax, L.baseH + 1.05 * S, L.bowlFrontZ + 0.15 * S];
        const railTop = [ax, L.topTierY + 0.95 * S, L.bowlBackZ + 0.25 * S];
        makeStrutBetween(`stand_aisle_rail_${ai + 1}`, railBot, railTop, 0.045 * S, matSteel, { embed: 0.03 * S, parent: animGroup });
        for (let si = 0; si < 3; si++) {
            const t = si / 2;
            const px = ax;
            const pyTop = railBot[1] + (railTop[1] - railBot[1]) * t;
            const pz = railBot[2] + (railTop[2] - railBot[2]) * t;
            makeStrutBetween(`stand_aisle_stanchion_${ai + 1}_${si + 1}`, [px, pyTop - 0.98 * S, pz], [px, pyTop, pz], 0.038 * S, matDarkSteel, { embed: 0.04 * S, parent: animGroup });
        }
    }

    // Side End-Walls flanking the sloped bowl (clean stepped architectural cheek walls)
    const cheekH = L.topTierY - L.baseH + 0.85 * S;
    for (const [si, sx] of [-1, 1].entries()) {
        const cheekWall = markNamedPart(makeMesh(
            `stand_side_cheek_${si === 0 ? 'r' : 'l'}`,
            makeRoundedBox(0.56 * S, cheekH * 0.58, L.bowlD + 0.8 * S, 0.08 * S, 1, 2.45),
            matConcrete
        ));
        cheekWall.position.set(sx * (L.bowlW * 0.5 + 0.26 * S), L.baseH + cheekH * 0.29 - 0.04 * S, (L.bowlFrontZ + L.bowlBackZ) * 0.5);
        animGroup.add(cheekWall);

        makeStrutBetween(
            `stand_side_cap_rail_${si === 0 ? 'r' : 'l'}`,
            [sx * (L.bowlW * 0.5 + 0.26 * S), L.baseH + 1.15 * S, L.bowlFrontZ + 0.3 * S],
            [sx * (L.bowlW * 0.5 + 0.26 * S), L.topTierY + 0.92 * S, L.bowlBackZ - 0.1 * S],
            0.14 * S, matTrim, { embed: 0.06 * S, parent: animGroup }
        );
    }

    // ---- 3. Rear Structural Frame, Raker Beams & Back-3/4 Concourse Bays ----
    const rearWallH = L.topTierY - L.baseH + 0.65 * S;
    const rearWall = markNamedPart(makeMesh(
        'stand_rear_enclosure_wall',
        makeRoundedBox(L.bowlW - 0.3 * S, rearWallH, 0.48 * S, 0.08 * S, 1, 2.45),
        matDarkBase
    ));
    rearWall.position.set(0, L.baseH + rearWallH * 0.5 - 0.04 * S, L.bowlBackZ - 0.28 * S);
    animGroup.add(rearWall);

    // Rear Concourse Recessed Service Bays (Back-3/4 visual richness)
    const bayGeo = makeRecessedPanel(3.2 * S, 1.05 * S, 0.42 * S, 0.22 * S, 0.28 * S, 0.04 * S, { upAxis: '-z' });
    for (const [bi, bx] of [-6.2 * S, 0, 6.2 * S].entries()) {
        const bay = makeMesh(`stand_rear_bay_${bi + 1}`, bayGeo, matConcrete);
        bay.position.set(bx, L.baseH * 0.52, -L.standD * 0.5 - 0.06 * S);
        animGroup.add(bay);
    }
    bayGeo.dispose();

    // 5 Main Rear Structural Columns + Under-Bowl Raker Beams + Cross-Braces
    const colXs = [-9.2 * S, -4.6 * S, 0, 4.6 * S, 9.2 * S];
    const colTopY = L.hasCanopy ? L.canopyRearY + 0.55 * S : L.topTierY + 1.55 * S;
    const colGeo = makeRoundedBox(0.56 * S, colTopY - L.baseH + 0.15 * S, 0.64 * S, 0.08 * S, 1, 2.45);
    for (let ci = 0; ci < colXs.length; ci++) {
        const cx = colXs[ci];
        const col = makeMesh(`stand_rear_col_${ci + 1}`, colGeo, matSteel);
        col.position.set(cx, L.baseH + (colTopY - L.baseH) * 0.5 - 0.06 * S, L.rearColZ);
        if (ci === 2) markNamedPart(col);
        animGroup.add(col);

        makeStrutBetween(
            `stand_raker_beam_${ci + 1}`,
            [cx, L.baseH + 0.12 * S, L.bowlFrontZ - 0.4 * S],
            [cx, L.topTierY - 0.35 * S, L.rearColZ],
            0.20 * S, matDarkSteel, { embed: 0.08 * S, parent: animGroup }
        );
    }
    colGeo.dispose();

    // Diagonal rear X-braces (offset 0.08*S in Z so crossing struts never z-fight)
    for (let bi = 0; bi < colXs.length - 1; bi++) {
        const xA = colXs[bi];
        const xB = colXs[bi + 1];
        const yLo = L.baseH + 0.55 * S;
        const yHi = L.topTierY - 0.45 * S;
        makeStrutBetween(`stand_rear_brace_a_${bi + 1}`, [xA, yLo, L.rearColZ - 0.12 * S], [xB, yHi, L.rearColZ - 0.12 * S], 0.085 * S, matDarkSteel, { embed: 0.06 * S, parent: animGroup });
        makeStrutBetween(`stand_rear_brace_b_${bi + 1}`, [xB, yLo, L.rearColZ - 0.22 * S], [xA, yHi, L.rearColZ - 0.22 * S], 0.085 * S, matDarkSteel, { embed: 0.06 * S, parent: animGroup });
    }

    // ---- 4. Sweeping Cantilevered Roof Canopy & Jumbotron (Structure Knob) ----
    const canopyFrontZ = L.bowlFrontZ + 0.75 * S;
    const canopyRearZ = L.rearColZ - 0.95 * S;
    const canopySpanZ = canopyFrontZ - canopyRearZ;
    const canopyPitchRad = Math.atan2(L.canopyFrontY - L.canopyRearY, canopySpanZ);
    const canopyMidY = (L.canopyFrontY + L.canopyRearY) * 0.5;
    const canopyMidZ = (canopyFrontZ + canopyRearZ) * 0.5;

    const matJumbotron = makeCanvasDecal('mat_rs_jumbotron', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#11161F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(0, 0, w, 52);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GRAND PRIX LIVE', 22, 27, w * 0.55);
        ctx2d.textAlign = 'right';
        ctx2d.fillText('LAP 42 / 58', w - 22, 27, w * 0.38);

        const rows = [
            { pos: 'P1', code: 'APEX', gap: '1:24.318', col: '#FFD147' },
            { pos: 'P2', code: 'VORT', gap: '+0.412s', col: '#00E5FF' },
            { pos: 'P3', code: 'NOVA', gap: '+1.185s', col: '#FF5A72' }
        ];
        rows.forEach((r, idx) => {
            const ry = 88 + idx * 54;
            ctx2d.fillStyle = '#1E2634';
            ctx2d.fillRect(20, ry - 20, w - 40, 42);
            ctx2d.fillStyle = r.col;
            ctx2d.fillRect(20, ry - 20, 12, 42);
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.fillText(`${r.pos}  ${r.code}`, 46, ry + 2, 220);
            ctx2d.fillStyle = '#E8EEF6';
            ctx2d.textAlign = 'right';
            ctx2d.fillText(r.gap, w - 34, ry + 2, 180);
        });
    }, { width: 512, height: 256, dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.25, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15 });

    if (L.hasCanopy) {
        for (let ci = 0; ci < colXs.length; ci++) {
            const cx = colXs[ci];
            makeStrutBetween(
                `stand_canopy_rib_${ci + 1}`,
                [cx, L.canopyRearY - 0.12 * S, L.rearColZ],
                [cx, L.canopyFrontY - 0.18 * S, canopyFrontZ - 0.22 * S],
                [0.24 * S, 0.14 * S], matSteel, { embed: 0.08 * S, parent: animGroup }
            );
            makeStrutBetween(
                `stand_canopy_tieback_${ci + 1}`,
                [cx, L.canopyRearY + 0.45 * S, L.rearColZ],
                [cx, L.baseH + 0.15 * S, -L.standD * 0.5 + 0.25 * S],
                0.095 * S, matDarkSteel, { embed: 0.06 * S, parent: animGroup }
            );
        }

        const canopyDeck = markNamedPart(makeMesh(
            'stand_canopy_roof_deck',
            bakeConvexEdgeHighlight(makeRoundedBox(L.standW + 0.55 * S, 0.34 * S, canopySpanZ + 0.35 * S, 0.08 * S, 2, 2.5)),
            matConcrete
        ));
        canopyDeck.position.set(0, canopyMidY + 0.18 * S, canopyMidZ);
        canopyDeck.rotation.x = -canopyPitchRad;
        animGroup.add(canopyDeck);

        const canopyFascia = markNamedPart(makeMesh(
            'stand_canopy_front_fascia',
            makeRoundedBox(L.standW + 0.65 * S, 0.68 * S, 0.38 * S, 0.07 * S, 1, 2.45),
            matTrim
        ));
        canopyFascia.position.set(0, L.canopyFrontY + 0.18 * S, canopyFrontZ + 0.18 * S);
        animGroup.add(canopyFascia);

        const canopyGlowStrip = makeMesh(
            'stand_canopy_led_strip',
            makeRoundedBox(L.standW - 0.4 * S, 0.12 * S, 0.10 * S, 0.03 * S, 1, 2.3),
            matGlow, false
        );
        canopyGlowStrip.position.set(0, L.canopyFrontY - 0.18 * S, canopyFrontZ + 0.24 * S);
        animGroup.add(canopyGlowStrip);

        const jumboBox = markNamedPart(makeMesh(
            'stand_jumbotron_housing',
            makeRoundedBox(6.8 * S, 3.2 * S, 0.62 * S, 0.10 * S, 2, 2.45),
            matDarkSteel
        ));
        jumboBox.position.set(0, L.canopyFrontY + 2.05 * S, canopyFrontZ + 0.10 * S);
        animGroup.add(jumboBox);

        for (const [ji, jx] of [-2.4 * S, 2.4 * S].entries()) {
            makeStrutBetween(
                `stand_jumbotron_strut_${ji + 1}`,
                [jx, L.canopyFrontY + 0.30 * S, canopyFrontZ + 0.10 * S],
                [jx, L.canopyFrontY + 0.72 * S, canopyFrontZ + 0.10 * S],
                0.14 * S, matSteel, { embed: 0.08 * S, parent: animGroup }
            );
        }
        mountSurfaceDecal('stand_jumbotron_screen', jumboBox, matJumbotron, [6.2 * S, 2.75 * S], {
            face: '+z', surfaceOffset: 0.022 * S, parent: animGroup
        });
    } else {
        // Open-Air Rear Telemetry Board mounted on central rear columns
        const openBoard = markNamedPart(makeMesh(
            'stand_openair_scoreboard',
            makeRoundedBox(6.6 * S, 3.1 * S, 0.56 * S, 0.10 * S, 2, 2.45),
            matDarkSteel
        ));
        openBoard.position.set(0, L.topTierY + 3.05 * S, L.rearColZ + 0.12 * S);
        animGroup.add(openBoard);

        for (const [si, sx] of [-2.3 * S, 2.3 * S].entries()) {
            makeStrutBetween(
                `stand_openboard_post_${si + 1}`,
                [sx, L.topTierY + 0.45 * S, L.rearColZ],
                [sx, L.topTierY + 1.65 * S, L.rearColZ + 0.10 * S],
                0.15 * S, matSteel, { embed: 0.08 * S, parent: animGroup }
            );
        }
        mountSurfaceDecal('stand_openboard_screen', openBoard, matJumbotron, [6.0 * S, 2.65 * S], {
            face: '+z', surfaceOffset: 0.022 * S, parent: animGroup
        });
    }

    // ---- 5. Asymmetric Macro Hero: VIP Commentary Box & Race Timing Tower (+X Side) ----
    const vipCoreH = L.topTierY + 4.4 * S;
    const vipCore = markNamedPart(makeMesh(
        'stand_vip_tower_core',
        bakeConvexEdgeHighlight(makeRoundedBox(3.4 * S, vipCoreH, 3.2 * S, 0.12 * S, 2, 2.5)),
        matConcrete
    ));
    vipCore.position.set(L.towerX, vipCoreH * 0.5, L.towerZ - 1.15 * S);
    animGroup.add(vipCore);

    const vipBoxY = vipCoreH + 1.25 * S;
    const vipBox = markNamedPart(makeMesh(
        'stand_vip_commentary_box',
        makeRoundedBox(4.8 * S, 2.75 * S, 4.2 * S, 0.14 * S, 2, 2.5),
        matDarkSteel
    ));
    vipBox.position.set(L.towerX - 0.45 * S, vipBoxY, L.towerZ - 0.35 * S);
    animGroup.add(vipBox);

    const vipGlass = makeMesh(
        'stand_vip_panoramic_glass',
        makeRoundedBox(4.35 * S, 1.55 * S, 0.16 * S, 0.04 * S, 1, 2.4),
        matGlass, false
    );
    vipGlass.position.set(L.towerX - 0.45 * S, vipBoxY + 0.12 * S, L.towerZ + 1.78 * S);
    animGroup.add(vipGlass);

    const vipRoof = makeMesh(
        'stand_vip_box_roof',
        makeRoundedBox(5.2 * S, 0.38 * S, 4.6 * S, 0.08 * S, 1, 2.45),
        matTrim
    );
    vipRoof.position.set(L.towerX - 0.45 * S, vipBoxY + 1.52 * S, L.towerZ - 0.35 * S);
    animGroup.add(vipRoof);

    // Tall Timing Pylon Spire rising to ~24.5m for Monumental 16D Skyline
    const spireBaseY = vipBoxY + 1.68 * S;
    const spireH = L.towerTopY - spireBaseY;
    const timingSpire = markNamedPart(makeMesh(
        'stand_timing_pylon_spire',
        bakeConvexEdgeHighlight(makeRoundedBox(1.42 * S, spireH, 1.42 * S, 0.10 * S, 2, 2.5, 0.62)),
        matDarkSteel
    ));
    timingSpire.position.set(L.towerX - 0.45 * S, spireBaseY + spireH * 0.5, L.towerZ - 0.85 * S);
    animGroup.add(timingSpire);

    const spireStrip = makeMesh(
        'stand_timing_led_column',
        makeRoundedBox(0.32 * S, spireH * 0.78, 0.14 * S, 0.04 * S, 1, 2.3),
        matGlow, false
    );
    spireStrip.position.set(L.towerX - 0.45 * S, spireBaseY + spireH * 0.48, L.towerZ - 0.16 * S);
    animGroup.add(spireStrip);

    // Comms Dish on VIP Roof (Watertight Lathe)
    const dishGeo = makeLatheProfile([[0, 0], [0.58 * S, 0.16 * S], [0.64 * S, 0.24 * S], [0.12 * S, 0.06 * S], [0, 0.04 * S]], 14);
    const commsDish = makeMesh('stand_vip_comms_dish', dishGeo, matSteel);
    commsDish.position.set(L.towerX + 1.15 * S, spireBaseY + 0.58 * S, L.towerZ + 0.35 * S);
    commsDish.rotation.x = 0.65;
    animGroup.add(commsDish);
    dishGeo.dispose();

    const dishPedestal = makeMesh('stand_vip_comms_post', makeRoundedBox(0.18 * S, 0.65 * S, 0.18 * S, 0.04 * S, 1, 2.3), matDarkSteel);
    dishPedestal.position.set(L.towerX + 1.15 * S, spireBaseY + 0.28 * S, L.towerZ + 0.35 * S);
    animGroup.add(dishPedestal);

    const beacon = makeMesh('stand_aviation_beacon', new THREE.SphereGeometry(0.28 * S, 10, 8), matGlow, false);
    beacon.position.set(L.towerX - 0.45 * S, L.towerTopY + 0.20 * S, L.towerZ - 0.85 * S);
    animGroup.add(beacon);

    // ---- 6. Checkered Race Flagpole on Right Front Corner (-X Asymmetric Accent) ----
    const flagX = -L.standW * 0.46;
    const flagZ = parapetZ - 0.12 * S;
    const flagH = 5.4 * S;
    makeStrutBetween(
        'stand_checkered_flagpole',
        [flagX, L.baseH + parapetH - 0.15 * S, flagZ],
        [flagX, L.baseH + parapetH + flagH, flagZ],
        [0.075 * S, 0.045 * S], matSteel, { embed: 0.05 * S, parent: animGroup }
    );

    const matCheckerFlag = makeCanvasDecal('mat_rs_checker_flag', (ctx2d, w, h) => {
        const cols = 8;
        const rows = 5;
        const cw = w / cols;
        const ch = h / rows;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                ctx2d.fillStyle = (r + c) % 2 === 0 ? '#F6F8FC' : '#181C24';
                ctx2d.fillRect(c * cw, r * ch, cw + 1, ch + 1);
            }
        }
    }, { width: 256, height: 160, doubleSide: true, roughness: 0.68 });

    const flagGeo = makeSubdividedSheet(2.2 * S, 1.35 * S, 0.03 * S, {
        segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.94, pleatAmp: 0.14 * S, pleatCount: 2, centered: true
    });
    const checkerFlag = makeMesh('stand_checkered_flag', flagGeo, matCheckerFlag);
    checkerFlag.position.set(flagX - 1.08 * S, L.baseH + parapetH + flagH - 0.72 * S, flagZ);
    animGroup.add(checkerFlag);
    flagGeo.dispose();

    // ---- 7. Twin Stadium Floodlight Masts (Structure Knob) ----
    if (L.hasFloodlights) {
        const floodSpecs = [
            { tag: 'r', x: -L.standW * 0.46, z: L.rearColZ - 0.55 * S, h: L.floodRHeight },
            { tag: 'l', x: L.standW * 0.46, z: L.rearColZ - 0.55 * S, h: L.floodLHeight }
        ];
        const bankHousingGeo = makeRoundedBox(3.4 * S, 1.45 * S, 0.52 * S, 0.08 * S, 1, 2.4);
        const bankLensGeo = makeRoundedBox(3.0 * S, 1.12 * S, 0.12 * S, 0.03 * S, 1, 2.3);

        for (const fl of floodSpecs) {
            makeStrutBetween(
                `stand_flood_mast_${fl.tag}`,
                [fl.x, L.baseH - 0.1 * S, fl.z],
                [fl.x, fl.h, fl.z],
                [0.34 * S, 0.16 * S], matSteel, { embed: 0.08 * S, parent: animGroup }
            );
            const headPivot = new THREE.Group();
            headPivot.position.set(fl.x, fl.h, fl.z + 0.18 * S);
            headPivot.rotation.x = 0.42;
            const housing = markNamedPart(makeMesh(`stand_flood_bank_${fl.tag}`, bankHousingGeo, matDarkSteel));
            const lens = makeMesh(`stand_flood_lens_${fl.tag}`, bankLensGeo, matFloodBeam, false);
            lens.position.set(0, 0, 0.25 * S);
            headPivot.add(housing, lens);
            animGroup.add(headPivot);
        }
        bankHousingGeo.dispose();
        bankLensGeo.dispose();
    }

    // ---- 8. Sockets & Analytical Architecture Colliders ----
    addSocket('front_entry', animGroup, [0, 0, L.standD * 0.5 + 0.55 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('roof_mount', animGroup, [L.towerX - 0.45 * S, L.towerTopY + 0.55 * S, L.towerZ - 0.85 * S], [0, 0, 0], { accepts: ['vfx_status'] });

    addSocketArray({
        baseName: 'seat_point',
        parent: animGroup,
        origin: [-3.2 * S, L.baseH + L.tierRise + 0.40 * S, L.bowlFrontZ - L.tierRun * 0.56],
        step: [0.80 * S, L.tierRise, -L.tierRun],
        counts: [9, L.tierCount, 1],
        rot: [0, 0, 0],
        accepts: ['character_rider'],
        description: 'Center grandstand spectator seating grid'
    });

    addCollider({
        name: 'col_stand_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.baseH * 0.5, 0],
        halfExtents: [L.standW * 0.5, L.baseH * 0.5, L.standD * 0.5],
        layer: 'architecture'
    });

    addCollider({
        name: 'col_stand_bowl',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.baseH + (L.topTierY - L.baseH) * 0.5, (L.bowlFrontZ + L.bowlBackZ) * 0.5],
        halfExtents: [L.bowlW * 0.5, (L.topTierY - L.baseH) * 0.5 + 0.4 * S, L.bowlD * 0.5 + 0.2 * S],
        layer: 'architecture'
    });

    addCollider({
        name: 'col_stand_vip_tower',
        type: 'box',
        parentNode: animGroup,
        center: [L.towerX - 0.45 * S, L.towerTopY * 0.5, L.towerZ - 0.75 * S],
        halfExtents: [2.4 * S, L.towerTopY * 0.5, 2.2 * S],
        layer: 'architecture'
    });

    if (L.hasCanopy) {
        addCollider({
            name: 'col_stand_canopy',
            type: 'box',
            parentNode: animGroup,
            center: [0, canopyMidY + 0.25 * S, canopyMidZ],
            rot: [-canopyPitchRad, 0, 0],
            halfExtents: [L.standW * 0.5 + 0.3 * S, 0.35 * S, canopySpanZ * 0.5 + 0.2 * S],
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}