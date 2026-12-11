// Asset: racing_spectator_stand | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16D_world_landmark) | Rig: static_diorama
// Tiered Grand Prix spectator grandstand with cantilevered truss canopy, VIP commentary box & floodlight masts.

export const meta = {
    id: 'racing_spectator_stand',
    name: 'Racing Spectator Stand',
    pack: 'racing_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 9.2,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['world_landmark', 'spectator_seating', 'night_beacon'],
    sceneTags: ['racing', 'grandstand', 'spectator_stand', 'bleachers', 'motorsport', 'stadium', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'apex_red',
            options: ['apex_red', 'circuit_blue', 'heritage_green']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        tierRows: {
            type: 'number',
            group: 'proportion',
            default: 5,
            min: 4,
            max: 7,
            step: 1
        },
        hasCanopyRoof: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        hasFloodlights: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.9,
            max: 1.1,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Apex Red Grandstand',
            values: {
                colorway: 'apex_red',
                accentColor: '',
                tierRows: 5,
                hasCanopyRoof: true,
                hasFloodlights: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Open-Air Club Bleachers',
            values: {
                colorway: 'heritage_green',
                accentColor: '',
                tierRows: 4,
                hasCanopyRoof: false,
                hasFloodlights: false,
                nightMode: false,
                scale: 0.9
            }
        },
        grand_max: {
            label: 'Grand Prix Main Stand',
            values: {
                colorway: 'apex_red',
                accentColor: '',
                tierRows: 7,
                hasCanopyRoof: true,
                hasFloodlights: true,
                nightMode: false,
                scale: 1.1
            }
        },
        night_or_state: {
            label: 'Night Race Floodlit Stand',
            values: {
                colorway: 'circuit_blue',
                accentColor: '#00E5FF',
                tierRows: 6,
                hasCanopyRoof: true,
                hasFloodlights: true,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Daylight Covered Stand',
            values: {
                colorway: 'circuit_blue',
                accentColor: '#FF9E2C',
                tierRows: 5,
                hasCanopyRoof: true,
                hasFloodlights: false,
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: [
        'racing_start_finish_gantry',
        'racing_pit_lane_garage',
        'racing_apex_track_straight',
        'racing_gt_supercar'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeSubdividedSheet, makeStrutBetween, bindAutoSkinByAxis,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addSocketArray, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apex_red', 'circuit_blue', 'heritage_green'], 'apex_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tierRows = clampInt(options.tierRows, 4, 7, 5);
    const hasCanopyRoof = options.hasCanopyRoof !== undefined ? Boolean(options.hasCanopyRoof) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({
        colorway,
        accentColor,
        tierRows,
        hasCanopyRoof,
        hasFloodlights,
        nightMode,
        scale: S
    });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        apex_red: {
            primary: '#C93B4B',
            seatAlt: '#FFF6E5',
            concrete: '#D6D8DD',
            dark: '#383F4B',
            steel: '#B8C4D0',
            trim: '#E8B048',
            glow: '#FF9E2C'
        },
        circuit_blue: {
            primary: '#2F6FD6',
            seatAlt: '#EEF5FB',
            concrete: '#D4DBE4',
            dark: '#2D3542',
            steel: '#C0CCD8',
            trim: '#00C8E8',
            glow: '#00E5FF'
        },
        heritage_green: {
            primary: '#2E7D52',
            seatAlt: '#F4E8C8',
            concrete: '#DDD7CB',
            dark: '#353C38',
            steel: '#B2BEC8',
            trim: '#D4A24C',
            glow: '#FFB74D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.apex_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rowDepthVal = 1.12 * S;
    const rowRiseVal = 0.78 * S;
    const standWVal = 15.6 * S;
    const concourseDVal = 2.0 * S;
    const standDVal = concourseDVal + tierRows * rowDepthVal + 0.9 * S;
    const plinthHVal = 1.65 * S;
    const deckTopYVal = plinthHVal + tierRows * rowRiseVal;
    const canopyClearHVal = 3.55 * S;
    const canopyRearYVal = deckTopYVal + canopyClearHVal;
    const canopyFrontYVal = canopyRearYVal + 0.95 * S;

    const L = strictLayout({
        S,
        tierRows,
        standW: standWVal,
        standD: standDVal,
        halfW: standWVal * 0.5,
        halfD: standDVal * 0.5,
        plinthH: plinthHVal,
        concourseD: concourseDVal,
        rowDepth: rowDepthVal,
        rowRise: rowRiseVal,
        endWallT: 0.42 * S,
        aisleW: 1.85 * S,
        deckTopY: deckTopYVal,
        canopyRearY: canopyRearYVal,
        canopyFrontY: canopyFrontYVal,
        rearWallZ: -standDVal * 0.5 + 0.32 * S,
        frontWallZ: standDVal * 0.5 - 0.24 * S,
        mastTopY: canopyFrontYVal + 3.6 * S
    });

    const matConcrete = makeMat('mat_stand_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset
    });
    const matDark = makeMat('mat_stand_dark', 'stone_mineral', {
        color: pal.dark,
        roughness: 0.84,
        metalness: 0.06,
        microKind: 'panel_lines'
    });
    const matPrimary = makeMat('mat_stand_primary', 'primary_surface', {
        color: pal.primary,
        roughness: 0.42,
        metalness: 0.06,
        aoMode: 'warm'
    });
    const matSeatAlt = makeMat('mat_stand_seat_alt', 'secondary_trim', {
        color: pal.seatAlt,
        roughness: 0.46,
        metalness: 0.04
    });
    const matSteel = makeMat('mat_stand_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.26,
        metalness: 0.54,
        hdrMetalness: 0.88
    });
    const matTrim = makeMat('mat_stand_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.30,
        metalness: 0.48,
        hdrMetalness: 0.82
    });
    const matGlass = makeMat('mat_stand_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.18,
        transparent: true,
        opacity: 0.58,
        depthWrite: false
    });
    const matCloth = makeMat('mat_stand_flag', 'cloth_accent', {
        color: '#FFFFFF',
        roughness: 0.72,
        metalness: 0.02,
        microKind: 'cloth_fold',
        side: THREE.DoubleSide
    });
    const matGlow = makeMat('mat_stand_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apex_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stand_primary) matByName.mat_stand_primary.color.set(p.primary);
        if (matByName.mat_stand_seat_alt) matByName.mat_stand_seat_alt.color.set(p.seatAlt);
        if (matByName.mat_stand_concrete) matByName.mat_stand_concrete.color.set(p.concrete);
        if (matByName.mat_stand_dark) matByName.mat_stand_dark.color.set(p.dark);
        if (matByName.mat_stand_steel) matByName.mat_stand_steel.color.set(p.steel);
        if (matByName.mat_stand_trim) matByName.mat_stand_trim.color.set(p.trim);
        if (matByName.mat_stand_glow) {
            matByName.mat_stand_glow.color.set(g);
            setDayEmissive(matByName.mat_stand_glow, g, 0.30);
            setNightEmissive(matByName.mat_stand_glow, g, 1.65);
        }
    });

    // ---- 1. Primary Plinth, Concourse Base & Retaining Walls ----
    const plinth = markNamedPart(makeMesh(
        'stand_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.standW + 0.45 * S, 0.42 * S, L.standD + 0.45 * S, 0.08 * S, 2, 2.45)),
        matDark
    ));
    plinth.position.set(0, 0.21 * S, 0);
    animGroup.add(plinth);

    const lowerBodyH = L.plinthH - 0.36 * S;
    const lowerCore = markNamedPart(makeMesh(
        'stand_concourse_apron',
        makeRoundedBox(L.standW, lowerBodyH, L.standD, 0.08 * S, 2, 2.45),
        matConcrete
    ));
    lowerCore.position.set(0, 0.38 * S + lowerBodyH * 0.5, 0);
    animGroup.add(lowerCore);

    // Front entry tunnel portal (recessed alcove) & flanking steps
    const entryPortal = markNamedPart(makeMesh(
        'stand_entry_portal',
        makeRecessedPanel(2.35 * S, 1.32 * S, 0.48 * S, 0.22 * S, 0.32 * S, 0.04 * S),
        matDark
    ));
    entryPortal.position.set(0, 0.38 * S + 0.66 * S, L.halfD + 0.10 * S);
    animGroup.add(entryPortal);

    const stepGeo = makeRoundedBox(2.55 * S, 0.24 * S, 0.52 * S, 0.04 * S, 1, 2.4);
    const entryStep = makeMesh('stand_front_entry_step', stepGeo, matSteel);
    entryStep.position.set(0, 0.12 * S, L.halfD + 0.36 * S);
    animGroup.add(entryStep);
    stepGeo.dispose();

    // Front trackside parapet wall & checkered sponsor decal
    const parapetH = 0.88 * S;
    const frontParapet = markNamedPart(makeMesh(
        'stand_front_parapet',
        makeRoundedBox(L.standW - 0.06 * S, parapetH, 0.34 * S, 0.05 * S, 2, 2.45),
        matPrimary
    ));
    frontParapet.position.set(0, L.plinthH + parapetH * 0.5 - 0.02 * S, L.frontWallZ);
    animGroup.add(frontParapet);

    const matSponsorDecal = makeCanvasDecal('mat_stand_sponsor_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        const sq = 22;
        for (let r = 0; r < 2; r++) {
            for (let c = 0; c < Math.ceil(w / sq); c++) {
                ctx2d.fillStyle = (r + c) % 2 === 0 ? '#FFFFFF' : '#1E242E';
                ctx2d.fillRect(c * sq, r * sq, sq, sq);
                ctx2d.fillRect(c * sq, h - (r + 1) * sq, sq, sq);
            }
        }
        ctx2d.fillStyle = pal.primary;
        ctx2d.fillRect(16, 48, w - 32, h - 96);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('APEX GRAND PRIX · SECTOR 1', w * 0.5, h * 0.5, w - 64);
    }, {
        width: 512,
        height: 160,
        roughness: 0.38,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.55
    });
    mountSurfaceDecal('stand_sponsor_decal_front', frontParapet, matSponsorDecal, [L.standW * 0.72, parapetH * 0.74], {
        face: '+z',
        surfaceOffset: 0.018 * S,
        parent: animGroup
    });

    // Stepped side retaining end-walls (profiled with makeBeveledExtrude along X)
    const endWallPts = [
        [L.halfD - 0.14 * S, 0],
        [L.halfD - 0.14 * S, parapetH + 0.18 * S],
        [L.halfD - L.concourseD, parapetH + 0.18 * S],
        [-L.halfD + 0.12 * S, L.deckTopY - L.plinthH + 0.95 * S],
        [-L.halfD + 0.12 * S, 0]
    ];
    const endWallGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(endWallPts, L.endWallT, 0.05 * S, {
        axis: 'x',
        cornerRadius: 0.08 * S,
        bevelSegments: 2
    }));
    for (const sx of [-1, 1]) {
        const ew = markNamedPart(makeMesh(`stand_endwall_${sx > 0 ? 'l' : 'r'}`, endWallGeo, matConcrete));
        ew.position.set(sx * (L.halfW - L.endWallT * 0.5), L.plinthH - 0.03 * S, 0);
        animGroup.add(ew);
    }
    endWallGeo.dispose();

    // Rear structural enclosure wall, buttresses & recessed concession alcoves (back-3/4 polish)
    const rearWallH = L.deckTopY - 0.36 * S + 0.78 * S;
    const rearWall = markNamedPart(makeMesh(
        'stand_rear_wall',
        makeRoundedBox(L.standW - 0.14 * S, rearWallH, 0.42 * S, 0.06 * S, 2, 2.45),
        matConcrete
    ));
    rearWall.position.set(0, 0.38 * S + rearWallH * 0.5, L.rearWallZ);
    animGroup.add(rearWall);

    const rearPortalGeo = makeRecessedPanel(2.4 * S, 1.95 * S, 0.46 * S, 0.20 * S, 0.30 * S, 0.04 * S, { face: '-z' });
    for (const sx of [-1, 1]) {
        const rp = markNamedPart(makeMesh(`stand_rear_portal_${sx > 0 ? 'l' : 'r'}`, rearPortalGeo, matDark));
        rp.position.set(sx * (L.halfW * 0.48), 0.38 * S + 0.98 * S, -L.halfD - 0.06 * S);
        animGroup.add(rp);
    }
    rearPortalGeo.dispose();

    const buttressGeo = makeRoundedBox(0.46 * S, rearWallH - 0.16 * S, 0.62 * S, 0.06 * S, 1, 2.45, 0.82);
    const buttressXs = [-L.halfW + 0.9 * S, -L.halfW * 0.33, L.halfW * 0.33, L.halfW - 0.9 * S];
    for (const [bi, bx] of buttressXs.entries()) {
        const but = makeMesh(`stand_rear_buttress_${bi + 1}`, buttressGeo, matDark);
        but.position.set(bx, 0.38 * S + (rearWallH - 0.16 * S) * 0.5, -L.halfD - 0.16 * S);
        animGroup.add(but);
    }
    buttressGeo.dispose();

    // Rear diagonal steel cross-bracing struts
    for (let bi = 0; bi < 3; bi++) {
        const xA = buttressXs[bi];
        const xB = buttressXs[bi + 1];
        const zBrace = -L.halfD - 0.24 * S;
        const yBot = 2.45 * S;
        const yTop = L.deckTopY + 0.35 * S;
        animGroup.add(makeStrutBetween(`stand_rear_brace_a_${bi + 1}`, [xA, yBot, zBrace], [xB, yTop, zBrace], 0.065 * S, matSteel, { embed: 0.04 * S }));
        if (bi === 1) {
            animGroup.add(makeStrutBetween(`stand_rear_brace_b_${bi + 1}`, [xB, yBot, zBrace], [xA, yTop, zBrace], 0.065 * S, matSteel, { embed: 0.04 * S }));
        }
    }

    const matRearSign = makeCanvasDecal('mat_stand_rear_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#202630';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GRANDSTAND A · GATE 01', w * 0.5, h * 0.5, w - 48);
    }, { width: 512, height: 128, roughness: 0.40 });
    mountSurfaceDecal('stand_sector_decal_rear', rearWall, matRearSign, [4.6 * S, 0.92 * S], {
        face: '-z',
        offsetUV: [0, rearWallH * 0.22],
        surfaceOffset: 0.022 * S,
        parent: animGroup
    });

    // ---- 2. Tiered Bleacher Slabs, Molded Vinyl Seats & Center Aisle Stairs ----
    const innerSpanW = L.standW - L.endWallT * 2 + 0.04 * S;
    const seatWingW = (L.standW - L.endWallT * 2 - L.aisleW) * 0.5 - 0.16 * S;
    const seatWingCenterX = L.aisleW * 0.5 + seatWingW * 0.5 + 0.08 * S;
    const firstRowFrontZ = L.halfD - L.concourseD;

    const slabGeo = makeRoundedBox(innerSpanW, L.rowRise + 0.06 * S, L.rowDepth + 0.06 * S, 0.04 * S, 1, 2.4);
    const seatBaseGeo = makeRoundedBox(seatWingW, 0.24 * S, 0.44 * S, 0.05 * S, 1, 2.5);
    const seatBackGeo = makeRoundedBox(seatWingW - 0.04 * S, 0.36 * S, 0.14 * S, 0.04 * S, 1, 2.5);
    const aisleStepGeo = makeRoundedBox(L.aisleW - 0.12 * S, L.rowRise * 0.52, L.rowDepth * 0.54, 0.03 * S, 1, 2.4);

    for (let i = 0; i < L.tierRows; i++) {
        const tierTopY = L.plinthH + (i + 1) * L.rowRise;
        const tierCenterZ = firstRowFrontZ - (i + 0.5) * L.rowDepth;
        const slab = makeMesh(`stand_tier_slab_${i + 1}`, slabGeo, matConcrete);
        slab.position.set(0, tierTopY - L.rowRise * 0.5 - 0.02 * S, tierCenterZ);
        animGroup.add(slab);

        // Under-tier riser fill block so back/underneath stays watertight
        if (i > 0) {
            const underH = i * L.rowRise;
            const underGeo = makeRoundedBox(innerSpanW - 0.08 * S, underH + 0.04 * S, L.rowDepth - 0.04 * S, 0.03 * S, 1, 2.3);
            const under = makeMesh(`stand_tier_riser_${i + 1}`, underGeo, matDark);
            under.position.set(0, L.plinthH + underH * 0.5 - 0.02 * S, tierCenterZ);
            animGroup.add(under);
            underGeo.dispose();
        }

        // Left & right sculpted seat benches (alternating team color & cream rows for vibrant vinyl rhythm)
        const seatMat = i % 2 === 0 ? matPrimary : matSeatAlt;
        for (const sx of [-1, 1]) {
            const sb = makeMesh(`stand_seat_base_${i + 1}_${sx > 0 ? 'l' : 'r'}`, seatBaseGeo, seatMat);
            sb.position.set(sx * seatWingCenterX, tierTopY + 0.11 * S, tierCenterZ + 0.08 * S);
            animGroup.add(sb);

            const back = makeMesh(`stand_seat_back_${i + 1}_${sx > 0 ? 'l' : 'r'}`, seatBackGeo, seatMat);
            back.position.set(sx * seatWingCenterX, tierTopY + 0.34 * S, tierCenterZ - 0.14 * S);
            back.rotation.x = -0.14;
            animGroup.add(back);
        }

        // Center aisle intermediate stair tread
        const step = makeMesh(`stand_aisle_step_${i + 1}`, aisleStepGeo, matDark);
        step.position.set(0, tierTopY - L.rowRise * 0.25 + 0.015 * S, tierCenterZ + L.rowDepth * 0.24);
        animGroup.add(step);
    }
    slabGeo.dispose();
    seatBaseGeo.dispose();
    seatBackGeo.dispose();
    aisleStepGeo.dispose();

    // ---- 3. Front Trackside Catch-Fence, Safety Glass & Center Aisle Handrails ----
    const fenceBaseY = L.plinthH + parapetH - 0.04 * S;
    const fenceH = 0.92 * S;
    const fencePostGeo = makeRoundedBox(0.11 * S, fenceH, 0.11 * S, 0.025 * S, 1, 2.4);
    for (let pi = 0; pi < 5; pi++) {
        const px = -L.halfW + 0.65 * S + (pi / 4) * (L.standW - 1.3 * S);
        const fPost = makeMesh(`stand_fence_post_${pi + 1}`, fencePostGeo, matSteel);
        fPost.position.set(px, fenceBaseY + fenceH * 0.5, L.frontWallZ);
        animGroup.add(fPost);
    }
    fencePostGeo.dispose();

    const fenceRailGeo = makeRoundedBox(L.standW - 1.1 * S, 0.08 * S, 0.09 * S, 0.02 * S, 1, 2.4);
    const fenceRailTop = makeMesh('stand_fence_rail_top', fenceRailGeo, matTrim);
    fenceRailTop.position.set(0, fenceBaseY + fenceH - 0.04 * S, L.frontWallZ);
    const fenceRailMid = makeMesh('stand_fence_rail_mid', fenceRailGeo, matSteel);
    fenceRailMid.position.set(0, fenceBaseY + fenceH * 0.48, L.frontWallZ);
    animGroup.add(fenceRailTop, fenceRailMid);
    fenceRailGeo.dispose();

    const safetyGlass = markNamedPart(makeMesh(
        'stand_safety_glass',
        makeRoundedBox(L.standW - 1.35 * S, fenceH - 0.14 * S, 0.04 * S, 0.01 * S, 1, 2.3),
        matGlass,
        false
    ));
    safetyGlass.position.set(0, fenceBaseY + fenceH * 0.5, L.frontWallZ - 0.03 * S);
    animGroup.add(safetyGlass);

    // Aisle sloped handrails + stanchions
    const railStartZ = firstRowFrontZ - 0.15 * S;
    const railEndZ = firstRowFrontZ - (L.tierRows - 0.35) * L.rowDepth;
    const railStartY = L.plinthH + L.rowRise + 0.78 * S;
    const railEndY = L.deckTopY + 0.78 * S;
    for (const sx of [-1, 1]) {
        const rx = sx * (L.aisleW * 0.5 - 0.04 * S);
        animGroup.add(makeStrutBetween(`stand_aisle_rail_${sx > 0 ? 'l' : 'r'}`, [rx, railStartY, railStartZ], [rx, railEndY, railEndZ], 0.045 * S, matTrim, { embed: 0.03 * S }));
        animGroup.add(makeStrutBetween(`stand_aisle_post_f_${sx > 0 ? 'l' : 'r'}`, [rx, L.plinthH + L.rowRise - 0.04 * S, railStartZ], [rx, railStartY, railStartZ], 0.04 * S, matSteel, { embed: 0.03 * S }));
        animGroup.add(makeStrutBetween(`stand_aisle_post_r_${sx > 0 ? 'l' : 'r'}`, [rx, L.deckTopY - 0.04 * S, railEndZ], [rx, railEndY, railEndZ], 0.04 * S, matSteel, { embed: 0.03 * S }));
    }

    // ---- 4. Hero Asymmetry: Elevated VIP Commentary / Broadcast Booth (Left-Rear Corner) ----
    const vipW = 3.8 * S;
    const vipH = 2.35 * S;
    const vipD = 2.15 * S;
    const vipX = L.halfW - vipW * 0.5 - 0.55 * S;
    const vipY = L.deckTopY + 0.68 * S;
    const vipZ = L.rearWallZ + 0.42 * S;

    const vipBody = markNamedPart(makeMesh(
        'stand_vip_booth_body',
        bakeConvexEdgeHighlight(makeRoundedBox(vipW, vipH, vipD, 0.09 * S, 2, 2.5)),
        matDark
    ));
    vipBody.position.set(vipX, vipY + vipH * 0.5, vipZ);
    animGroup.add(vipBody);

    const vipRoof = makeMesh(
        'stand_vip_booth_roof',
        makeRoundedBox(vipW + 0.24 * S, 0.22 * S, vipD + 0.24 * S, 0.05 * S, 1, 2.45),
        matPrimary
    );
    vipRoof.position.set(vipX, vipY + vipH + 0.08 * S, vipZ);
    animGroup.add(vipRoof);

    const vipWindow = markNamedPart(makeMesh(
        'stand_vip_booth_window',
        makeRecessedPanel(vipW - 0.48 * S, 1.15 * S, 0.24 * S, 0.14 * S, 0.16 * S, 0.03 * S),
        matSteel
    ));
    vipWindow.position.set(vipX, vipY + vipH * 0.56, vipZ + vipD * 0.5 + 0.04 * S);
    animGroup.add(vipWindow);

    const vipGlass = makeMesh(
        'stand_vip_booth_glass',
        makeRoundedBox(vipW - 0.80 * S, 0.84 * S, 0.05 * S, 0.01 * S, 1, 2.3),
        matGlass,
        false
    );
    vipGlass.position.set(vipX, vipY + vipH * 0.56, vipZ + vipD * 0.5 + 0.02 * S);
    animGroup.add(vipGlass);

    const vipAntenna = makeMesh(
        'stand_vip_broadcast_mast',
        makeRoundedBox(0.10 * S, 1.55 * S, 0.10 * S, 0.03 * S, 1, 2.4, 0.55),
        matSteel
    );
    vipAntenna.position.set(vipX + vipW * 0.34, vipY + vipH + 0.90 * S, vipZ - 0.25 * S);
    animGroup.add(vipAntenna);

    const vipBeacon = makeMesh(
        'stand_vip_mast_beacon',
        new THREE.SphereGeometry(0.14 * S, 8, 6),
        matGlow,
        false
    );
    vipBeacon.position.set(vipX + vipW * 0.34, vipY + vipH + 1.68 * S, vipZ - 0.25 * S);
    animGroup.add(vipBeacon);

    // ---- 5. Side Checkered Racing Flags (Skinned Banners via bindAutoSkinByAxis) ----
    const matFlagDecal = makeCanvasDecal('mat_stand_flag_tex', (ctx2d, w, h) => {
        const cols = 8;
        const rows = 5;
        const cw = w / cols;
        const ch = h / rows;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                ctx2d.fillStyle = (r + c) % 2 === 0 ? '#FFFFFF' : '#1A1F28';
                ctx2d.fillRect(c * cw, r * ch, cw + 1, ch + 1);
            }
        }
        ctx2d.fillStyle = pal.primary;
        ctx2d.fillRect(0, 0, w, 18);
        ctx2d.fillRect(0, h - 18, w, 18);
    }, { width: 256, height: 160, doubleSide: true, roughness: 0.72 });

    const poleH = 3.2 * S;
    const poleGeo = makeRoundedBox(0.10 * S, poleH, 0.10 * S, 0.03 * S, 1, 2.4, 0.75);
    const flagW = 1.45 * S;
    const flagH = 0.88 * S;
    for (const sx of [-1, 1]) {
        const px = sx * (L.halfW - L.endWallT * 0.5);
        const pz = L.halfD - 0.65 * S;
        const poleBaseY = L.plinthH + parapetH;
        const pole = makeMesh(`stand_flag_pole_${sx > 0 ? 'l' : 'r'}`, poleGeo, matSteel);
        pole.position.set(px, poleBaseY + poleH * 0.5 - 0.05 * S, pz);
        animGroup.add(pole);

        const fGeo = makeSubdividedSheet(flagW, flagH, 0.03 * S, {
            segX: 8,
            segY: 3,
            pleatAmp: 0.07 * S,
            pleatCount: 2.5,
            centered: true
        });
        const flagRig = bindAutoSkinByAxis(`stand_flag_cloth_${sx > 0 ? 'l' : 'r'}`, fGeo, matFlagDecal, {
            boneCount: 3,
            bonePrefix: `flag_${sx > 0 ? 'l' : 'r'}`,
            axis: 'x',
            invert: sx < 0,
            pinRoot: true,
            parent: animGroup
        });
        flagRig.mesh.receiveShadow = false;
        flagRig.group.position.set(px + sx * (flagW * 0.5 - 0.02 * S), poleBaseY + poleH - flagH * 0.58, pz);
        fGeo.dispose();
    }
    poleGeo.dispose();

    // ---- 6. Structure Knob A: Cantilevered Steel Truss Canopy Roof ----
    let roofTopY = L.deckTopY + vipH + 1.0 * S;
    if (hasCanopyRoof) {
        const canopyW = L.standW + 0.55 * S;
        const canopyD = L.standD - 0.35 * S;
        const canopyTiltX = Math.atan2(L.canopyFrontY - L.canopyRearY, canopyD);
        const canopyMidY = (L.canopyRearY + L.canopyFrontY) * 0.5;
        const canopyMidZ = 0.25 * S;
        roofTopY = L.canopyFrontY + 0.42 * S;

        // 4 rear steel C-columns supporting cantilevered roof trusses
        const colXs = [-L.halfW + 0.9 * S, -L.halfW * 0.33, L.halfW * 0.33, L.halfW - 0.9 * S];
        const colH = L.canopyRearY - L.deckTopY + 1.2 * S;
        const colGeo = makeRoundedBox(0.36 * S, colH, 0.44 * S, 0.05 * S, 1, 2.45);
        for (const [ci, cx] of colXs.entries()) {
            const col = markNamedPart(makeMesh(`stand_canopy_column_${ci + 1}`, colGeo, matSteel));
            col.position.set(cx, L.deckTopY - 0.65 * S + colH * 0.5, L.rearWallZ - 0.04 * S);
            animGroup.add(col);

            // Cantilevered main truss beam + diagonal knee brace
            const pRear = [cx, L.canopyRearY - 0.14 * S, L.rearWallZ];
            const pFront = [cx, L.canopyFrontY - 0.14 * S, L.halfD - 0.45 * S];
            animGroup.add(makeStrutBetween(`stand_canopy_truss_${ci + 1}`, pRear, pFront, [0.16 * S, 0.11 * S], matSteel, { embed: 0.06 * S }));
            animGroup.add(makeStrutBetween(`stand_canopy_brace_${ci + 1}`, [cx, L.deckTopY + 0.85 * S, L.rearWallZ + 0.08 * S], [cx, canopyMidY - 0.16 * S, canopyMidZ - 0.6 * S], 0.095 * S, matDark, { embed: 0.05 * S }));
        }
        colGeo.dispose();

        // Main sloped cantilevered roof shell
        const roofDeck = markNamedPart(makeMesh(
            'stand_canopy_roof_deck',
            bakeConvexEdgeHighlight(makeRoundedBox(canopyW, 0.30 * S, canopyD, 0.06 * S, 2, 2.45)),
            matSeatAlt
        ));
        roofDeck.position.set(0, canopyMidY, canopyMidZ);
        roofDeck.rotation.x = -canopyTiltX;
        animGroup.add(roofDeck);

        // Front aerodynamic racing fascia valance & glowing accent strip
        const fasciaH = 0.72 * S;
        const canopyFascia = markNamedPart(makeMesh(
            'stand_canopy_fascia',
            makeRoundedBox(canopyW + 0.08 * S, fasciaH, 0.28 * S, 0.05 * S, 2, 2.45),
            matPrimary
        ));
        canopyFascia.position.set(0, L.canopyFrontY - 0.12 * S, canopyMidZ + canopyD * 0.5 - 0.04 * S);
        animGroup.add(canopyFascia);

        const accentStrip = makeMesh(
            'stand_canopy_glow_strip',
            makeRoundedBox(canopyW - 0.45 * S, 0.12 * S, 0.10 * S, 0.02 * S, 1, 2.4),
            matGlow,
            false
        );
        accentStrip.position.set(0, L.canopyFrontY - fasciaH * 0.5 + 0.04 * S, canopyMidZ + canopyD * 0.5 + 0.08 * S);
        animGroup.add(accentStrip);

        // Top-down roof ribs for crisp aerial silhouette
        const ribGeo = makeRoundedBox(0.18 * S, 0.14 * S, canopyD - 0.35 * S, 0.03 * S, 1, 2.4);
        for (let ri = -3; ri <= 3; ri++) {
            const rib = makeMesh(`stand_canopy_rib_${ri + 4}`, ribGeo, matSteel);
            rib.position.set(ri * (canopyW / 7.5), canopyMidY + 0.17 * S, canopyMidZ);
            rib.rotation.x = -canopyTiltX;
            animGroup.add(rib);
        }
        ribGeo.dispose();

        // Roof fascia banner decal
        const matCanopySign = makeCanvasDecal('mat_stand_canopy_sign', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.primary;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.fillRect(0, 0, w, 16);
            ctx2d.fillRect(0, h - 16, w, 16);
            ctx2d.font = 'bold 58px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('GRAND PRIX CIRCUIT', w * 0.5, h * 0.5, w - 48);
        }, { width: 512, height: 128, roughness: 0.36 });
        mountSurfaceDecal('stand_canopy_header_decal', canopyFascia, matCanopySign, [canopyW * 0.62, fasciaH * 0.72], {
            face: '+z',
            surfaceOffset: 0.018 * S,
            parent: animGroup
        });
    }

    // ---- 7. Structure Knob B: Twin Stadium Floodlight Towers & LED Race Leaderboard ----
    if (hasFloodlights) {
        const mastBaseY = L.deckTopY - 0.25 * S;
        const mastH = L.mastTopY - mastBaseY;
        const mastGeo = makeRoundedBox(0.30 * S, mastH, 0.30 * S, 0.05 * S, 1, 2.45, 0.72);
        const bankGeo = makeRoundedBox(2.25 * S, 0.78 * S, 0.42 * S, 0.06 * S, 1, 2.45);
        const lensGeo = makeRoundedBox(1.96 * S, 0.52 * S, 0.10 * S, 0.02 * S, 1, 2.3);

        for (const sx of [-1, 1]) {
            const mx = sx * (L.halfW - 1.25 * S);
            const mz = L.rearWallZ - 0.16 * S;
            const mast = markNamedPart(makeMesh(`stand_flood_mast_${sx > 0 ? 'l' : 'r'}`, mastGeo, matSteel));
            mast.position.set(mx, mastBaseY + mastH * 0.5, mz);
            animGroup.add(mast);

            const bank = markNamedPart(makeMesh(`stand_flood_bank_${sx > 0 ? 'l' : 'r'}`, bankGeo, matDark));
            bank.position.set(mx, L.mastTopY + 0.18 * S, mz + 0.32 * S);
            bank.rotation.x = 0.32;
            animGroup.add(bank);

            const lens = makeMesh(`stand_flood_lens_${sx > 0 ? 'l' : 'r'}`, lensGeo, matGlow, false);
            lens.position.set(mx, L.mastTopY + 0.10 * S, mz + 0.54 * S);
            lens.rotation.x = 0.32;
            animGroup.add(lens);
        }
        mastGeo.dispose();
        bankGeo.dispose();
        lensGeo.dispose();

        // Center-mounted LED Race Timing Jumbotron above rear gantry
        const jumboW = 4.6 * S;
        const jumboH = 1.65 * S;
        const jumboY = (hasCanopyRoof ? L.canopyRearY + 1.45 * S : L.deckTopY + 2.65 * S);
        const jumboZ = L.rearWallZ + 0.12 * S;

        const jumboFrame = markNamedPart(makeMesh(
            'stand_timing_jumbotron',
            makeRoundedBox(jumboW, jumboH, 0.38 * S, 0.06 * S, 2, 2.45),
            matDark
        ));
        jumboFrame.position.set(0, jumboY, jumboZ);
        animGroup.add(jumboFrame);

        for (const sx of [-1, 1]) {
            animGroup.add(makeStrutBetween(
                `stand_jumbo_strut_${sx > 0 ? 'l' : 'r'}`,
                [sx * 1.45 * S, L.deckTopY + 0.1 * S, L.rearWallZ],
                [sx * 1.45 * S, jumboY - jumboH * 0.45, jumboZ],
                0.11 * S,
                matSteel,
                { embed: 0.06 * S }
            ));
        }

        const matLedScreen = makeCanvasDecal('mat_stand_led_screen', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D131D';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(8, 8, w - 16, h - 16);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 42px monospace';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('LAP 42/58   01:24.812', 28, h * 0.30, w - 56);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 34px monospace';
            ctx2d.fillText('P1 VER  P2 HAM  P3 LEC', 28, h * 0.70, w - 56);
        }, {
            width: 512,
            height: 192,
            transparent: false,
            roughness: 0.18,
            dayEmissive: glowHex,
            dayEmissiveIntensity: 0.45,
            nightEmissive: glowHex,
            nightEmissiveIntensity: 1.45,
            nightUseAccent: true
        });
        mountSurfaceDecal('stand_jumbotron_screen', jumboFrame, matLedScreen, [jumboW - 0.36 * S, jumboH - 0.30 * S], {
            face: '+z',
            surfaceOffset: 0.018 * S,
            parent: animGroup
        });

        roofTopY = Math.max(roofTopY, L.mastTopY + 0.65 * S);
    }

    // ---- 8. Mandatory Building Sockets, Spectator Seat Array & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, 0.38 * S, L.halfD + 0.75 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [0, roofTopY + 0.25 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });

    addSocketArray({
        baseName: 'spectator_seat',
        parent: animGroup,
        origin: [-L.halfW + 1.8 * S, L.plinthH + L.rowRise + 0.28 * S, firstRowFrontZ - 0.5 * L.rowDepth],
        step: [2.4 * S, L.rowRise, -L.rowDepth],
        counts: [6, L.tierRows, 1],
        rot: [0, 0, 0],
        accepts: ['character_rider'],
        description: 'Tiered spectator bleacher seating grid'
    });

    addAutoCollider([plinth, lowerCore, frontParapet, rearWall], {
        name: 'col_stand_main',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
    });
    addAutoCollider([vipBody, vipRoof], {
        name: 'col_stand_vip_booth',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
    });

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