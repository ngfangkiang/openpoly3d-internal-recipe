// Asset: racing_spectator_stand | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Tiered motorsport spectator grandstand with swept cantilever canopy, VIP broadcast booth, LED timing tower, and trackside kerbs.
// Rig: static_diorama (16D_world_landmark) | Front +Z (trackside) | Up +Y | Pivot bottom-center.

export const meta = {
    id: 'racing_spectator_stand',
    name: 'Racing Spectator Grandstand',
    pack: 'racing_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 8.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'spectator_seating', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['racing', 'grandstand', 'spectator_stand', 'stadium', 'motorsport', 'architecture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apex_crimson', options: ['apex_crimson', 'circuit_cobalt', 'paddock_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tierRows: { type: 'number', group: 'proportion', default: 5, min: 4, max: 7, step: 1 },
        standWidth: { type: 'number', group: 'proportion', default: 12.0, min: 10.0, max: 14.0, step: 1.0 },
        hasCanopyAndLights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Apex Grandstand', values: { colorway: 'apex_crimson', accentColor: '', tierRows: 5, standWidth: 12.0, hasCanopyAndLights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Club Open Bleachers', values: { colorway: 'paddock_emerald', accentColor: '', tierRows: 4, standWidth: 10.0, hasCanopyAndLights: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Prix Pavilion', values: { colorway: 'apex_crimson', accentColor: '', tierRows: 7, standWidth: 14.0, hasCanopyAndLights: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Night Race Stadium', values: { colorway: 'circuit_cobalt', accentColor: '#00E5FF', tierRows: 6, standWidth: 12.0, hasCanopyAndLights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Circuit Terrace', values: { colorway: 'circuit_cobalt', accentColor: '#FF9E2C', tierRows: 6, standWidth: 13.0, hasCanopyAndLights: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['racing_start_finish_gantry', 'racing_pit_lane_garage', 'racing_apex_curb_straight', 'racing_podium_stage'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addSocketArray, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apex_crimson', 'circuit_cobalt', 'paddock_emerald'], 'apex_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tierRows = clampInt(options.tierRows, 4, 7, 5);
    const standWidth = clamp(options.standWidth, 10.0, 14.0, 12.0);
    const hasCanopyAndLights = options.hasCanopyAndLights !== undefined ? Boolean(options.hasCanopyAndLights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tierRows, standWidth, hasCanopyAndLights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16D_world_landmark',
        rigClass: 'static_diorama',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        apex_crimson: { primary: '#C93B4B', secondary: '#EEF2F7', darkTrim: '#2D333D', concrete: '#7D8591', glow: '#FF9E2C', flagAlt: '#F2C94C' },
        circuit_cobalt: { primary: '#2F6FD6', secondary: '#EEF4FA', darkTrim: '#262D38', concrete: '#78808C', glow: '#00E5FF', flagAlt: '#FF5E5B' },
        paddock_emerald: { primary: '#348A58', secondary: '#F2F4EC', darkTrim: '#28322E', concrete: '#7D827E', glow: '#FFB830', flagAlt: '#E8E4D8' }
    };
    const pal = PALETTES[colorway] || PALETTES.apex_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rowDepth = 0.92 * S;
    const rowRise = 0.56 * S;
    const frontWalkD = 0.96 * S;
    const rearDeckD = 0.82 * S;
    const standD = frontWalkD + tierRows * rowDepth + rearDeckD;
    const standW = standWidth * S;
    const plinthH = 0.36 * S;
    const parapetH = 1.38 * S;
    const deckBaseY = plinthH + 0.78 * S;
    const topTierY = deckBaseY + tierRows * rowRise;
    const frontZ = standD * 0.5;
    const rearZ = -standD * 0.5;
    const canopyRearY = topTierY + 2.85 * S;
    const canopyFrontY = topTierY + 3.55 * S;

    const L = strictLayout({
        S,
        tierRows,
        hasCanopyAndLights,
        standW,
        standD,
        plinthW: standW + 1.35 * S,
        plinthH,
        plinthD: standD + 1.55 * S,
        rowDepth,
        rowRise,
        frontWalkD,
        rearDeckD,
        frontZ,
        rearZ,
        parapetH,
        parapetD: 0.38 * S,
        cheekThick: 0.28 * S,
        aisleW: 1.62 * S,
        deckBaseY,
        topTierY,
        canopyRearY,
        canopyFrontY,
        canopyW: standW + 0.85 * S,
        canopyD: standD + 0.95 * S,
        canopyThick: 0.22 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matConcrete = makeMat('mat_gs_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matAsphalt = makeMat('mat_gs_asphalt', 'stone_mineral', { color: '#343A44', roughness: 0.90, metalness: 0.02, weathering: 'subtle' });
    const matPrimary = makeMat('mat_gs_primary', 'primary_surface', { color: pal.primary, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines' });
    const matSecondary = makeMat('mat_gs_secondary', 'secondary_trim', { color: pal.secondary, roughness: 0.48, metalness: 0.06 });
    const matSteel = makeMat('mat_gs_steel', 'metal_hardware', { color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matDarkIron = makeMat('mat_gs_dark_iron', 'metal_hardware', { color: pal.darkTrim, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
    const matBrass = makeMat('mat_gs_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matFlag = makeMat('mat_gs_flag', 'cloth_accent', { color: pal.flagAlt, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matGlass = makeMat('mat_gs_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.62, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_gs_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apex_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gs_primary) matByName.mat_gs_primary.color.set(p.primary);
        if (matByName.mat_gs_secondary) matByName.mat_gs_secondary.color.set(p.secondary);
        if (matByName.mat_gs_concrete) matByName.mat_gs_concrete.color.set(p.concrete);
        if (matByName.mat_gs_dark_iron) matByName.mat_gs_dark_iron.color.set(p.darkTrim);
        if (matByName.mat_gs_flag) matByName.mat_gs_flag.color.set(p.flagAlt);
        if (matByName.mat_gs_glow) {
            matByName.mat_gs_glow.color.set(g);
            setDayEmissive(matByName.mat_gs_glow, g, 0.32);
            setNightEmissive(matByName.mat_gs_glow, g, 1.65);
        }
    });

    // 1. Stepped Plinth & Trackside Apex Kerbs
    const plinth = markNamedPart(makeMesh('grandstand_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, L.smooth), matAsphalt));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const apronPad = makeMesh('grandstand_concourse_pad', makeRoundedBox(L.standW + 0.55 * S, 0.14 * S, L.standD + 0.52 * S, 0.06 * S, 1, L.smooth), matConcrete);
    apronPad.position.set(0, L.plinthH + 0.05 * S, 0);
    animGroup.add(apronPad);

    const kerbCount = 8;
    const kerbSpan = L.standW + 0.20 * S;
    const kerbW = (kerbSpan / kerbCount) - 0.06 * S;
    const kerbGeo = makeRoundedBox(kerbW, 0.14 * S, 0.36 * S, 0.04 * S, 1, 2.4);
    for (let k = 0; k < kerbCount; k++) {
        const kx = -kerbSpan * 0.5 + (k + 0.5) * (kerbSpan / kerbCount);
        const kerb = makeMesh(`trackside_kerb_${k + 1}`, kerbGeo, k % 2 === 0 ? matPrimary : matSecondary);
        kerb.position.set(kx, L.plinthH + 0.06 * S, L.plinthD * 0.5 - 0.24 * S);
        animGroup.add(kerb);
    }
    kerbGeo.dispose();

    // 2. Front Trackside Parapet Wall, Sponsor Banner Decal & Safety Rail
    const parapetZ = L.frontZ - L.parapetD * 0.5;
    const parapet = markNamedPart(makeMesh('grandstand_front_parapet', bakeConvexEdgeHighlight(makeRoundedBox(L.standW - 0.56 * S, L.parapetH, L.parapetD, 0.06 * S, 2, L.smooth)), matSecondary));
    parapet.position.set(0, L.plinthH + L.parapetH * 0.5 + 0.02 * S, parapetZ);
    animGroup.add(parapet);

    const parapetCap = makeMesh('grandstand_parapet_cap', makeRoundedBox(L.standW - 0.44 * S, 0.12 * S, L.parapetD + 0.10 * S, 0.03 * S, 1, L.smooth), matPrimary);
    parapetCap.position.set(0, L.plinthH + L.parapetH + 0.06 * S, parapetZ);
    animGroup.add(parapetCap);

    const matBannerDecal = makeCanvasDecal('mat_gs_banner_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        const sq = 22;
        for (let r = 0; r < 2; r++) {
            for (let c = 0; c < Math.ceil(w / sq); c++) {
                ctx2d.fillStyle = (r + c) % 2 === 0 ? '#F4F7FB' : '#1E242E';
                ctx2d.fillRect(c * sq, r * sq, sq, sq);
                ctx2d.fillRect(c * sq, h - (r + 1) * sq, sq, sq);
            }
        }
        ctx2d.fillStyle = pal.primary;
        ctx2d.fillRect(0, 44, w, h - 88);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('APEX CIRCUIT GRANDSTAND', w * 0.5, h * 0.5, w - 48);
    }, { width: 512, height: 160, roughness: 0.42, metalness: 0.08 });
    mountSurfaceDecal('grandstand_sponsor_banner', parapet, matBannerDecal, [L.standW * 0.72, L.parapetH * 0.74], {
        face: '+z', surfaceOffset: 0.018 * S, parent: animGroup
    });

    const railTopY = L.plinthH + L.parapetH + 0.54 * S;
    const frontRailSpan = L.standW - 0.72 * S;
    makeStrutBetween('front_rail_top', [-frontRailSpan * 0.5, railTopY, parapetZ], [frontRailSpan * 0.5, railTopY, parapetZ], 0.036 * S, matSteel, { parent: animGroup, embed: 0.02 * S, radialSeg: 7 });
    makeStrutBetween('front_rail_mid', [-frontRailSpan * 0.5, railTopY - 0.22 * S, parapetZ], [frontRailSpan * 0.5, railTopY - 0.22 * S, parapetZ], 0.024 * S, matSteel, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
    const fPostCount = 6;
    for (let i = 0; i < fPostCount; i++) {
        const px = -frontRailSpan * 0.5 + (i / (fPostCount - 1)) * frontRailSpan;
        makeStrutBetween(`front_rail_post_${i + 1}`, [px, L.plinthH + L.parapetH + 0.04 * S, parapetZ], [px, railTopY, parapetZ], 0.032 * S, matDarkIron, { parent: animGroup, embed: 0.04 * S, radialSeg: 6 });
    }

    // 3. Sculpted Side Cheek Walls (Sloped Profile)
    const cheekPts = [
        [L.frontZ, L.plinthH],
        [L.frontZ, L.plinthH + L.parapetH + 0.14 * S],
        [L.frontZ - L.frontWalkD, L.deckBaseY + 0.48 * S],
        [L.rearZ + L.rearDeckD, L.topTierY + 0.68 * S],
        [L.rearZ, L.topTierY + 0.68 * S],
        [L.rearZ, L.plinthH]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.03 * S, { axis: 'x', cornerRadius: 0.05 * S }));
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`grandstand_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matConcrete));
        cheek.position.set(sgn * (L.standW * 0.5 - L.cheekThick * 0.5), 0, 0);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    // 4. Lower Concourse Service Building & Rear Under-Structure (Back-3/4 Polish)
    const concourseD = L.standD * 0.46;
    const concourseH = Math.max(1.85 * S, L.deckBaseY + Math.floor(L.tierRows * 0.45) * L.rowRise - L.plinthH);
    const concourseW = L.standW - 1.12 * S;
    const concourseZ = L.rearZ + concourseD * 0.5 + 0.16 * S;
    const concourse = markNamedPart(makeMesh('grandstand_concourse_box', makeRoundedBox(concourseW, concourseH, concourseD, 0.06 * S, 2, L.smooth), matConcrete));
    concourse.position.set(0, L.plinthH + concourseH * 0.5 + 0.04 * S, concourseZ);
    animGroup.add(concourse);

    const rearDoorPortal = markNamedPart(makeMesh('grandstand_rear_portal', makeRecessedPanel(2.25 * S, 1.85 * S, 0.36 * S, 0.18 * S, 0.24 * S, 0.03 * S, { face: '-z' }), matDarkIron));
    rearDoorPortal.position.set(0, L.plinthH + 0.98 * S, L.rearZ + 0.14 * S);
    animGroup.add(rearDoorPortal);

    const rearVentGeo = makeRecessedPanel(1.35 * S, 0.72 * S, 0.22 * S, 0.10 * S, 0.14 * S, 0.02 * S, { face: '-z' });
    for (const sgn of [-1, 1]) {
        const vent = makeMesh(`grandstand_rear_vent_${sgn > 0 ? 'l' : 'r'}`, rearVentGeo, matSteel);
        vent.position.set(sgn * (concourseW * 0.32), L.plinthH + 1.12 * S, L.rearZ + 0.15 * S);
        animGroup.add(vent);
    }
    rearVentGeo.dispose();

    // Front walkway slab
    const walkDeck = makeMesh('grandstand_front_walkway', makeRoundedBox(L.standW - 0.44 * S, 0.26 * S, L.frontWalkD + 0.12 * S, 0.04 * S, 1, L.smooth), matConcrete);
    walkDeck.position.set(0, L.deckBaseY - 0.13 * S, L.frontZ - L.frontWalkD * 0.5 - 0.10 * S);
    animGroup.add(walkDeck);

    // 5. Terraced Seating Tiers, Molded Benches, Backrests & Central Stair Aisle
    const tierSlabW = L.standW - 0.44 * S;
    const benchHalfSpan = (L.standW - L.cheekThick * 2 - L.aisleW) * 0.5 - 0.14 * S;
    const benchOffsetX = L.aisleW * 0.5 + benchHalfSpan * 0.5 + 0.05 * S;

    const slabGeo = makeRoundedBox(tierSlabW, L.rowRise + 0.12 * S, L.rowDepth + 0.04 * S, 0.04 * S, 1, L.smooth);
    const seatGeo = makeRoundedBox(benchHalfSpan, 0.12 * S, 0.38 * S, 0.04 * S, 1, 2.35);
    const backGeo = makeRoundedBox(benchHalfSpan, 0.32 * S, 0.10 * S, 0.03 * S, 1, 2.35);
    const bracketGeo = makeRoundedBox(0.08 * S, 0.28 * S, 0.32 * S, 0.02 * S, 1, 2.5);
    const stairGeo = makeRoundedBox(L.aisleW - 0.12 * S, 0.14 * S, L.rowDepth * 0.52, 0.03 * S, 1, 2.5);
    const stepLightGeo = makeRoundedBox(L.aisleW - 0.36 * S, 0.04 * S, 0.05 * S, 0.01 * S, 1, 2.5);

    for (let r = 0; r < L.tierRows; r++) {
        const tierFrontZ = L.frontZ - L.frontWalkD - r * L.rowDepth;
        const tierCenterZ = tierFrontZ - L.rowDepth * 0.5;
        const tierTopY = L.deckBaseY + (r + 1) * L.rowRise;

        const slab = makeMesh(`tier_slab_${r + 1}`, slabGeo, matConcrete);
        slab.position.set(0, tierTopY - (L.rowRise + 0.12 * S) * 0.5, tierCenterZ);
        animGroup.add(slab);

        const rowSeatMat = r % 2 === 0 ? matPrimary : matSecondary;
        const rowBackMat = r % 2 === 0 ? matSecondary : matPrimary;
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const seat = makeMesh(`bench_seat_${r + 1}_${sideTag}`, seatGeo, rowSeatMat);
            seat.position.set(sgn * benchOffsetX, tierTopY + 0.28 * S, tierCenterZ - 0.06 * S);
            const backrest = makeMesh(`bench_back_${r + 1}_${sideTag}`, backGeo, rowBackMat);
            backrest.position.set(sgn * benchOffsetX, tierTopY + 0.50 * S, tierCenterZ - 0.24 * S);
            backrest.rotation.x = -0.14;
            animGroup.add(seat, backrest);

            for (const bxOff of [-benchHalfSpan * 0.36, benchHalfSpan * 0.36]) {
                const brk = makeMesh(`bench_brk_${r + 1}_${sideTag}_${bxOff > 0 ? 'a' : 'b'}`, bracketGeo, matDarkIron);
                brk.position.set(sgn * benchOffsetX + bxOff, tierTopY + 0.12 * S, tierCenterZ - 0.08 * S);
                animGroup.add(brk);
            }
        }

        // Two intermediate stair treads per tier row inside the central aisle
        for (let st = 0; st < 2; st++) {
            const sy = tierTopY - L.rowRise + (st + 0.5) * (L.rowRise * 0.5);
            const sz = tierFrontZ - (st + 0.5) * (L.rowDepth * 0.5);
            const tread = makeMesh(`aisle_stair_${r + 1}_${st + 1}`, stairGeo, matAsphalt);
            tread.position.set(0, sy, sz);
            animGroup.add(tread);
        }
        const sLight = makeMesh(`aisle_step_led_${r + 1}`, stepLightGeo, matGlow, false);
        sLight.position.set(0, tierTopY + 0.02 * S, tierFrontZ - 0.04 * S);
        animGroup.add(sLight);
    }
    slabGeo.dispose(); seatGeo.dispose(); backGeo.dispose(); bracketGeo.dispose(); stairGeo.dispose(); stepLightGeo.dispose();

    // Central Aisle Handrail
    const stairStartZ = L.frontZ - L.frontWalkD + 0.08 * S;
    const stairEndZ = L.rearZ + L.rearDeckD;
    makeStrutBetween('aisle_handrail_bar', [0, L.deckBaseY + 0.88 * S, stairStartZ], [0, L.topTierY + 0.88 * S, stairEndZ], 0.032 * S, matSteel, { parent: animGroup, embed: 0.02 * S, radialSeg: 7 });
    for (let pi = 0; pi <= 2; pi++) {
        const u = pi / 2;
        const pz = stairStartZ + (stairEndZ - stairStartZ) * u;
        const pyBot = L.deckBaseY + (L.topTierY - L.deckBaseY) * u;
        makeStrutBetween(`aisle_handrail_post_${pi + 1}`, [0, pyBot - 0.04 * S, pz], [0, pyBot + 0.88 * S, pz], 0.028 * S, matDarkIron, { parent: animGroup, embed: 0.04 * S, radialSeg: 6 });
    }

    // 6. Rear Top Deck, Windscreen Wall & Rear Structural Raker Braces
    const rearDeck = makeMesh('grandstand_rear_deck', makeRoundedBox(tierSlabW, 0.28 * S, L.rearDeckD + 0.08 * S, 0.04 * S, 1, L.smooth), matConcrete);
    rearDeck.position.set(0, L.topTierY - 0.14 * S, L.rearZ + L.rearDeckD * 0.5);
    animGroup.add(rearDeck);

    const rearWallH = 1.18 * S;
    const rearWall = markNamedPart(makeMesh('grandstand_rear_windscreen', makeRoundedBox(tierSlabW - 0.04 * S, rearWallH, 0.24 * S, 0.04 * S, 2, L.smooth), matSecondary));
    rearWall.position.set(0, L.topTierY + rearWallH * 0.5 - 0.04 * S, L.rearZ + 0.16 * S);
    animGroup.add(rearWall);

    const rearStripe = makeMesh('grandstand_rear_stripe', makeRoundedBox(tierSlabW + 0.08 * S, 0.28 * S, 0.28 * S, 0.03 * S, 1, L.smooth), matPrimary);
    rearStripe.position.set(0, L.topTierY + rearWallH - 0.22 * S, L.rearZ + 0.16 * S);
    animGroup.add(rearStripe);

    // Rear structural steel columns + diagonal X-bracing (visible from back_34)
    const rearColCount = 4;
    const rearColSpan = L.standW - 1.40 * S;
    for (let ci = 0; ci < rearColCount; ci++) {
        const cx = -rearColSpan * 0.5 + (ci / (rearColCount - 1)) * rearColSpan;
        makeStrutBetween(`rear_support_col_${ci + 1}`, [cx, L.plinthH, L.rearZ + 0.28 * S], [cx, L.topTierY + 0.10 * S, L.rearZ + 0.28 * S], 0.13 * S, matDarkIron, { parent: animGroup, embed: 0.06 * S, radialSeg: 8 });
        makeStrutBetween(`raker_beam_${ci + 1}`, [cx, L.deckBaseY - 0.12 * S, L.frontZ - L.frontWalkD], [cx, L.topTierY - 0.14 * S, L.rearZ + 0.28 * S], 0.11 * S, matSteel, { parent: animGroup, embed: 0.06 * S, radialSeg: 7 });
        if (ci < rearColCount - 1) {
            const nx = -rearColSpan * 0.5 + ((ci + 1) / (rearColCount - 1)) * rearColSpan;
            makeStrutBetween(`rear_xbrace_a_${ci + 1}`, [cx, L.plinthH + 0.25 * S, L.rearZ + 0.28 * S], [nx, L.topTierY - 0.35 * S, L.rearZ + 0.28 * S], 0.048 * S, matSteel, { parent: animGroup, embed: 0.04 * S, radialSeg: 6 });
            makeStrutBetween(`rear_xbrace_b_${ci + 1}`, [nx, L.plinthH + 0.25 * S, L.rearZ + 0.28 * S], [cx, L.topTierY - 0.35 * S, L.rearZ + 0.28 * S], 0.048 * S, matSteel, { parent: animGroup, embed: 0.04 * S, radialSeg: 6 });
        }
    }

    // 7. Hero Asymmetric Accent #1: Trackside LED Timing Tower (+X Front-Left)
    const towerX = L.standW * 0.5 + 0.08 * S;
    const towerZ = L.frontZ - 0.35 * S;
    const towerH = L.parapetH + 2.65 * S;
    makeStrutBetween('timing_tower_post_l', [towerX - 0.22 * S, L.plinthH, towerZ], [towerX - 0.22 * S, L.plinthH + towerH, towerZ], 0.07 * S, matDarkIron, { parent: animGroup, embed: 0.05 * S, radialSeg: 7 });
    makeStrutBetween('timing_tower_post_r', [towerX + 0.22 * S, L.plinthH, towerZ], [towerX + 0.22 * S, L.plinthH + towerH, towerZ], 0.07 * S, matDarkIron, { parent: animGroup, embed: 0.05 * S, radialSeg: 7 });

    const scoreHousing = markNamedPart(makeMesh('grandstand_timing_board', makeRecessedPanel(1.75 * S, 1.18 * S, 0.34 * S, 0.12 * S, 0.14 * S, 0.03 * S), matDarkIron));
    scoreHousing.position.set(towerX, L.plinthH + towerH + 0.38 * S, towerZ);
    scoreHousing.rotation.y = -0.22;
    animGroup.add(scoreHousing);

    const matScoreDecal = makeCanvasDecal('mat_gs_scoreboard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.primary;
        ctx2d.fillRect(0, 0, w, 54);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('LAP 24 / 50  LIVE', 24, 38, w - 48);
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillStyle = '#00E5FF';
        ctx2d.fillText('P1  APX   1:18.42', 24, 108, w - 48);
        ctx2d.fillStyle = '#FFB830';
        ctx2d.fillText('P2  VEL   +0.34s', 24, 162, w - 48);
        ctx2d.fillStyle = '#EEF2F7';
        ctx2d.fillText('P3  STR   +1.12s', 24, 216, w - 48);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.35
    });
    mountSurfaceDecal('grandstand_timing_screen', scoreHousing, matScoreDecal, [1.46 * S, 0.90 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 8. Hero Asymmetric Accent #2: Trackside Flagpole Cluster (-X Right Side)
    const flagBaseX = -(L.standW * 0.5 - L.cheekThick * 0.5);
    const flagGeo = makeSubdividedSheet(0.95 * S, 0.52 * S, 0.025 * S, { segX: 6, segY: 3, curveZ: 0.08 * S, pleatAmp: 0.03 * S, pleatCount: 2, centered: false });
    const finialGeo = new THREE.SphereGeometry(0.065 * S, 8, 6);
    for (let fi = 0; fi < 3; fi++) {
        const fz = L.frontZ - 0.55 * S - fi * (L.standD * 0.34);
        const fyBase = L.deckBaseY + (L.topTierY - L.deckBaseY) * (fi / 2.2) + 0.40 * S;
        const poleTopY = fyBase + 2.15 * S;
        makeStrutBetween(`flag_pole_${fi + 1}`, [flagBaseX, fyBase - 0.15 * S, fz], [flagBaseX, poleTopY, fz], 0.032 * S, matSteel, { parent: animGroup, embed: 0.05 * S, radialSeg: 6 });
        const finial = makeMesh(`flag_finial_${fi + 1}`, finialGeo, matBrass);
        finial.position.set(flagBaseX, poleTopY + 0.04 * S, fz);
        const flagMesh = makeMesh(`flag_banner_${fi + 1}`, flagGeo, fi === 1 ? matPrimary : matFlag);
        flagMesh.position.set(flagBaseX - 0.02 * S, poleTopY - 0.08 * S, fz);
        flagMesh.rotation.y = Math.PI + (rand() - 0.5) * 0.24;
        flagMesh.receiveShadow = false;
        animGroup.add(finial, flagMesh);
    }
    flagGeo.dispose();
    finialGeo.dispose();

    // 9. Structure Knob: Swept Cantilever Canopy, VIP Broadcast Booth & Stadium Floodlights
    let roofTopY = L.topTierY + rearWallH;
    if (L.hasCanopyAndLights) {
        const canopyMidY = (L.canopyRearY + L.canopyFrontY) * 0.5;
        const canopyTilt = -Math.atan2(L.canopyFrontY - L.canopyRearY, L.canopyD);

        // Rear cantilever steel columns & angled roof truss arms
        for (let ci = 0; ci < rearColCount; ci++) {
            const cx = -rearColSpan * 0.5 + (ci / (rearColCount - 1)) * rearColSpan;
            const colTopY = L.canopyRearY + 0.15 * S;
            makeStrutBetween(`canopy_col_${ci + 1}`, [cx, L.topTierY - 0.15 * S, L.rearZ + 0.28 * S], [cx, colTopY, L.rearZ + 0.28 * S], 0.15 * S, matDarkIron, { parent: animGroup, embed: 0.08 * S, radialSeg: 8 });
            makeStrutBetween(`canopy_arm_${ci + 1}`, [cx, L.canopyRearY - 0.10 * S, L.rearZ + 0.28 * S], [cx, L.canopyFrontY - 0.14 * S, L.frontZ + 0.22 * S], 0.11 * S, matSteel, { parent: animGroup, embed: 0.08 * S, radialSeg: 7 });
            makeStrutBetween(`canopy_strut_${ci + 1}`, [cx, L.topTierY + 1.15 * S, L.rearZ + 0.28 * S], [cx, canopyMidY - 0.10 * S, 0.20 * S], 0.075 * S, matSteel, { parent: animGroup, embed: 0.06 * S, radialSeg: 6 });
        }

        // Main aerodynamic cantilever roof slab
        const canopyRoof = markNamedPart(makeMesh('grandstand_canopy_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW, L.canopyThick, L.canopyD, 0.08 * S, 2, L.smooth)), matSecondary));
        canopyRoof.position.set(0, canopyMidY, 0.12 * S);
        canopyRoof.rotation.x = canopyTilt;
        animGroup.add(canopyRoof);

        // Front colored aerodynamic fascia lip + under-canopy LED accent bar
        const fasciaFront = markNamedPart(makeMesh('grandstand_canopy_fascia', makeRoundedBox(L.canopyW + 0.12 * S, 0.44 * S, 0.24 * S, 0.05 * S, 2, L.smooth), matPrimary));
        fasciaFront.position.set(0, L.canopyFrontY - 0.04 * S, L.frontZ + 0.56 * S);
        animGroup.add(fasciaFront);

        const canopyLed = makeMesh('grandstand_canopy_led_strip', makeRoundedBox(L.canopyW - 0.48 * S, 0.08 * S, 0.10 * S, 0.02 * S, 1, 2.4), matGlow, false);
        canopyLed.position.set(0, L.canopyFrontY - 0.28 * S, L.frontZ + 0.46 * S);
        animGroup.add(canopyLed);

        // VIP Commentary / Broadcast Booth tucked asymmetrically under rear canopy (-X)
        const boothW = 3.45 * S;
        const boothH = 1.72 * S;
        const boothD = 1.55 * S;
        const boothX = -L.standW * 0.22;
        const boothY = L.topTierY + boothH * 0.5 + 0.35 * S;
        const boothZ = L.rearZ + boothD * 0.5 + 0.32 * S;
        const vipBooth = markNamedPart(makeMesh('grandstand_vip_booth', makeRecessedPanel(boothW, boothH, boothD, 0.18 * S, 0.24 * S, 0.04 * S), matDarkIron));
        vipBooth.position.set(boothX, boothY, boothZ);
        animGroup.add(vipBooth);

        const vipGlass = makeMesh('grandstand_vip_glass', makeRoundedBox(boothW - 0.38 * S, boothH - 0.44 * S, 0.08 * S, 0.02 * S, 1, 2.5), matGlass, false);
        vipGlass.position.set(boothX, boothY + 0.06 * S, boothZ + boothD * 0.5 - 0.14 * S);
        const vipTrim = makeMesh('grandstand_vip_trim', makeRoundedBox(boothW + 0.10 * S, 0.16 * S, boothD + 0.10 * S, 0.04 * S, 1, L.smooth), matPrimary);
        vipTrim.position.set(boothX, boothY + boothH * 0.5 + 0.04 * S, boothZ);
        animGroup.add(vipGlass, vipTrim);

        // Twin Stadium Floodlight Masts rising above canopy corners
        const lightHeadGeo = makeRoundedBox(1.52 * S, 0.56 * S, 0.34 * S, 0.06 * S, 2, 2.4);
        const lightLensGeo = makeRoundedBox(1.30 * S, 0.36 * S, 0.08 * S, 0.02 * S, 1, 2.4);
        const mastTopY = L.canopyFrontY + 2.35 * S;
        for (const sgn of [-1, 1]) {
            const mx = sgn * (L.canopyW * 0.40);
            const mz = L.frontZ - 0.25 * S;
            makeStrutBetween(`flood_mast_${sgn > 0 ? 'l' : 'r'}`, [mx, L.canopyFrontY - 0.18 * S, mz], [mx, mastTopY, mz], 0.10 * S, matSteel, { parent: animGroup, embed: 0.08 * S, radialSeg: 8 });
            const head = markNamedPart(makeMesh(`flood_head_${sgn > 0 ? 'l' : 'r'}`, lightHeadGeo, matDarkIron));
            head.position.set(mx, mastTopY + 0.18 * S, mz + 0.14 * S);
            head.rotation.x = 0.42;
            const lens = makeMesh(`flood_lens_${sgn > 0 ? 'l' : 'r'}`, lightLensGeo, matGlow, false);
            lens.position.set(mx, mastTopY + 0.10 * S, mz + 0.30 * S);
            lens.rotation.x = 0.42;
            animGroup.add(head, lens);
        }
        lightHeadGeo.dispose();
        lightLensGeo.dispose();
        roofTopY = mastTopY + 0.48 * S;
    } else {
        // Open-air top safety guardrail along rear windscreen when canopy is off
        const topRailY = L.topTierY + rearWallH + 0.36 * S;
        const topRailSpan = tierSlabW - 0.36 * S;
        makeStrutBetween('open_rear_rail', [-topRailSpan * 0.5, topRailY, L.rearZ + 0.16 * S], [topRailSpan * 0.5, topRailY, L.rearZ + 0.16 * S], 0.032 * S, matSteel, { parent: animGroup, embed: 0.02 * S, radialSeg: 7 });
        for (let i = 0; i < 5; i++) {
            const rx = -topRailSpan * 0.5 + (i / 4) * topRailSpan;
            makeStrutBetween(`open_rear_post_${i + 1}`, [rx, L.topTierY + rearWallH - 0.04 * S, L.rearZ + 0.16 * S], [rx, topRailY, L.rearZ + 0.16 * S], 0.028 * S, matDarkIron, { parent: animGroup, embed: 0.04 * S, radialSeg: 6 });
        }
        roofTopY = topRailY + 0.06 * S;
    }

    // 10. Hardware Interface Contracts: Mandatory Sockets, Spectator Seat Array & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.35 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [0, roofTopY + 0.12 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addSocketArray({
        baseName: 'seat_point',
        parentNode: animGroup,
        origin: [-(benchOffsetX + benchHalfSpan * 0.30), L.deckBaseY + L.rowRise + 0.34 * S, L.frontZ - L.frontWalkD - L.rowDepth * 0.5],
        step: [benchHalfSpan * 0.42, L.rowRise, -L.rowDepth],
        counts: [4, 1, L.tierRows],
        rot: [0, 0, 0],
        accepts: ['character_rider'],
        description: 'Terraced spectator seating anchor grid facing +Z racetrack'
    });

    // Analytical Architecture Colliders (Base + Sloped Tiers OBB + Optional Canopy OBB)
    addCollider({
        name: 'col_grandstand_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.plinthH + L.deckBaseY) * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, (L.plinthH + L.deckBaseY) * 0.5, L.plinthD * 0.5],
        layer: 'architecture'
    });
    const slopeRad = Math.atan2(L.rowRise, L.rowDepth);
    const tierSpanZ = L.tierRows * L.rowDepth;
    addCollider({
        name: 'col_grandstand_tiers',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.deckBaseY + L.topTierY) * 0.5, L.frontZ - L.frontWalkD - tierSpanZ * 0.5],
        rot: [-slopeRad, 0, 0],
        halfExtents: [L.standW * 0.5, 0.55 * S, Math.hypot(tierSpanZ, L.tierRows * L.rowRise) * 0.5],
        layer: 'architecture'
    });
    if (L.hasCanopyAndLights) {
        addCollider({
            name: 'col_grandstand_canopy',
            type: 'box',
            parentNode: animGroup,
            center: [0, (L.canopyRearY + L.canopyFrontY) * 0.5, 0.12 * S],
            rot: [-Math.atan2(L.canopyFrontY - L.canopyRearY, L.canopyD), 0, 0],
            halfExtents: [L.canopyW * 0.5, 0.25 * S, L.canopyD * 0.5],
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