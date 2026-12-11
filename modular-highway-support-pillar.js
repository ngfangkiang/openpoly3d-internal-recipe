// Asset: modular_highway_support_pillar | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6m elevated highway viaduct support pillar with hammerhead/portal/Y-flared pier styles, seismic bearings, utility rig, and flush-seam box-girder deck.
// Archetype: #13 road_track_bridge | Rig: static_diorama | GridSnap: 6.0m locked

export const meta = {
    id: 'modular_highway_support_pillar',
    name: 'Modular Highway Support Pillar',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: {
        surface: 'floor',
        clearanceRadius: 3.0,
        canStackOnTop: true,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['modular_road_6m', 'elevated_viaduct_pier', 'tiling_surface'],
    sceneTags: ['highway', 'pillar', 'bridge', 'viaduct', 'overpass', 'modular', 'concrete', 'infrastructure'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'civic_concrete',
            options: ['civic_concrete', 'weathered_viaduct', 'cyber_overpass']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        pillarHeight: {
            type: 'number',
            group: 'proportion',
            default: 4.4,
            min: 3.6,
            max: 5.6,
            step: 0.4
        },
        pierStyle: {
            type: 'select',
            group: 'structure',
            default: 'hammerhead_t',
            options: ['hammerhead_t', 'twin_portal', 'flared_y']
        },
        hasUtilityRig: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        }
    },
    presets: {
        default_hero: {
            label: 'Civic Hammerhead Pier',
            values: { colorway: 'civic_concrete', accentColor: '', pillarHeight: 4.4, pierStyle: 'hammerhead_t', hasUtilityRig: true, nightMode: false }
        },
        compact_min: {
            label: 'Low-Clearance Bare Pier',
            values: { colorway: 'civic_concrete', accentColor: '', pillarHeight: 3.6, pierStyle: 'hammerhead_t', hasUtilityRig: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Twin-Portal Viaduct',
            values: { colorway: 'weathered_viaduct', accentColor: '', pillarHeight: 5.6, pierStyle: 'twin_portal', hasUtilityRig: true, nightMode: false }
        },
        night_or_state: {
            label: 'Cyber Night Y-Pier',
            values: { colorway: 'cyber_overpass', accentColor: '#00E5FF', pillarHeight: 4.8, pierStyle: 'flared_y', hasUtilityRig: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Weathered Portal Span',
            values: { colorway: 'weathered_viaduct', accentColor: '#FF9E2C', pillarHeight: 4.0, pierStyle: 'twin_portal', hasUtilityRig: false, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_highway_straight_span',
        'modular_highway_onramp',
        'modular_suspension_bridge_tower',
        'highway_overhead_gantry'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['civic_concrete', 'weathered_viaduct', 'cyber_overpass'], 'civic_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pillarHeight = clamp(options.pillarHeight, 3.6, 5.6, 4.4);
    const pierStyle = pick(options.pierStyle, ['hammerhead_t', 'twin_portal', 'flared_y'], 'hammerhead_t');
    const hasUtilityRig = options.hasUtilityRig !== undefined ? Boolean(options.hasUtilityRig) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pillarHeight, pierStyle, hasUtilityRig, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        civic_concrete: {
            concrete: '#9DA4AE',
            concreteDark: '#6A717C',
            asphalt: '#2E333B',
            steel: '#B8C4D0',
            rubber: '#2B3038',
            stripe: '#F2C94C',
            hazard: '#E5A93C',
            glow: '#FF9E2C'
        },
        weathered_viaduct: {
            concrete: '#8A867E',
            concreteDark: '#5E5B55',
            asphalt: '#33363C',
            steel: '#7A838C',
            rubber: '#26292E',
            stripe: '#E8DEC8',
            hazard: '#D48A2E',
            glow: '#FF9E2C'
        },
        cyber_overpass: {
            concrete: '#474F5C',
            concreteDark: '#2C323C',
            asphalt: '#1D222B',
            steel: '#8899AC',
            rubber: '#1E222A',
            stripe: '#00E5FF',
            hazard: '#FF9E2C',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.civic_concrete;
    const glowHex = resolveHex(accentColor, pal.glow);
    const isTwin = pierStyle === 'twin_portal';
    const isY = pierStyle === 'flared_y';

    const snap = 6.0;
    const roadW = 4.4;
    const parapetW = 0.50;
    const deckW = roadW + parapetW * 2;
    const parapetH = 0.62;
    const deckSlabH = 0.28;
    const girderH = 0.56;
    const girderBotW = 2.86;
    const bearingH = 0.16;
    const capH = 0.68;
    const capTopW = 4.56;
    const capBotW = isTwin ? 3.96 : 1.92;
    const capD = 1.38;
    const plinthBotW = isTwin ? 4.48 : 3.40;
    const plinthBotH = 0.34;
    const plinthBotD = 2.26;
    const plinthTopW = isTwin ? 3.88 : 2.74;
    const plinthTopH = 0.30;
    const plinthTopD = 1.76;
    const plinthTopY = plinthBotH + plinthTopH;
    const girderBotY = pillarHeight;
    const capTopY = girderBotY - bearingH;
    const capBotY = capTopY - capH;
    const shaftH = capBotY - plinthTopY;
    const deckBotY = girderBotY + girderH;
    const roadTopY = deckBotY + deckSlabH;
    const parapetTopY = roadTopY + parapetH;
    const colSpanX = 1.18;

    const L = strictLayout({
        snap, roadW, parapetW, deckW, parapetH, deckSlabH, girderH, girderBotW,
        bearingH, capH, capTopW, capBotW, capD,
        plinthBotW, plinthBotH, plinthBotD, plinthTopW, plinthTopH, plinthTopD,
        plinthTopY, girderBotY, capTopY, capBotY, shaftH, deckBotY, roadTopY, parapetTopY,
        colSpanX,
        smooth: roleProfile.smoothness || 2.35
    });

    const matConcrete = makeMat('mat_pillar_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matConcreteDark = makeMat('mat_pillar_plinth', 'secondary_trim', {
        color: pal.concreteDark, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matAsphalt = makeMat('mat_deck_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone'
    });
    const matSteel = makeMat('mat_pillar_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal'
    });
    const matRubber = makeMat('mat_bearing_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matStripe = makeMat('mat_deck_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.58, metalness: 0.02
    });
    const matHazard = makeMat('mat_pillar_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.44, metalness: 0.04
    });
    const matBeacon = makeMat('mat_pillar_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const clearanceText = `${pillarHeight.toFixed(1)}M CLEARANCE`;
    const matClearanceDecal = makeCanvasDecal('mat_clearance_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F2B705';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E2228';
        ctx.lineWidth = Math.round(h * 0.08);
        ctx.strokeRect(h * 0.06, h * 0.06, w - h * 0.12, h - h * 0.12);
        ctx.fillStyle = '#1E2228';
        ctx.font = `bold ${Math.round(h * 0.42)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(clearanceText, w * 0.5, h * 0.52, w * 0.86);
    }, { width: 512, height: 128, transparent: false, roughness: 0.42, metalness: 0.06 });

    const matSectorDecal = makeCanvasDecal('mat_sector_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#24303E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#B8C4D0';
        ctx.lineWidth = Math.round(h * 0.07);
        ctx.strokeRect(h * 0.06, h * 0.06, w - h * 0.12, h - h * 0.12);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = `bold ${Math.round(h * 0.36)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VIADUCT PIER P-04', w * 0.5, h * 0.52, w * 0.86);
    }, { width: 512, height: 128, transparent: false, roughness: 0.40, metalness: 0.14 });

    const matChevronDecal = makeCanvasDecal('mat_plinth_chevron_decal', (ctx, w, h) => {
        ctx.fillStyle = '#E5A93C';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#20242B';
        const stripeW = w / 8;
        for (let i = -2; i < 10; i += 2) {
            ctx.beginPath();
            ctx.moveTo(i * stripeW, h);
            ctx.lineTo((i + 1) * stripeW, h);
            ctx.lineTo((i + 2) * stripeW, 0);
            ctx.lineTo((i + 1) * stripeW, 0);
            ctx.closePath();
            ctx.fill();
        }
    }, { width: 512, height: 96, transparent: false, roughness: 0.52, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.civic_concrete;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pillar_concrete) matByName.mat_pillar_concrete.color.set(p.concrete);
        if (matByName.mat_pillar_plinth) matByName.mat_pillar_plinth.color.set(p.concreteDark);
        if (matByName.mat_deck_asphalt) matByName.mat_deck_asphalt.color.set(p.asphalt);
        if (matByName.mat_pillar_steel) matByName.mat_pillar_steel.color.set(p.steel);
        if (matByName.mat_bearing_rubber) matByName.mat_bearing_rubber.color.set(p.rubber);
        if (matByName.mat_deck_stripe) matByName.mat_deck_stripe.color.set(p.stripe);
        if (matByName.mat_pillar_hazard) matByName.mat_pillar_hazard.color.set(p.hazard);
        if (matByName.mat_pillar_beacon) {
            matByName.mat_pillar_beacon.color.set(g);
            setDayEmissive(matByName.mat_pillar_beacon, g, 0.25);
            setNightEmissive(matByName.mat_pillar_beacon, g, 1.50);
        }
    });

    const pillarMeshes = [];
    const deckMeshes = [];

    // 1. Stepped Pile-Cap Foundation Plinth & Crash Apron
    const plinthLower = markNamedPart(makeMesh(
        'pier_plinth_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthBotW, L.plinthBotH, L.plinthBotD, 0.05, 2, L.smooth)),
        matConcreteDark
    ));
    plinthLower.position.set(0, L.plinthBotH * 0.5, 0);
    animGroup.add(plinthLower);
    pillarMeshes.push(plinthLower);

    const plinthUpper = markNamedPart(makeMesh(
        'pier_plinth_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthTopW, L.plinthTopH + 0.02, L.plinthTopD, 0.045, 2, L.smooth)),
        matConcrete
    ));
    plinthUpper.position.set(0, L.plinthBotH + L.plinthTopH * 0.5 - 0.01, 0);
    animGroup.add(plinthUpper);
    pillarMeshes.push(plinthUpper);

    // Hazard chevron bumper decals on front and back of upper plinth
    mountSurfaceDecal('plinth_chevron_front', plinthUpper, matChevronDecal, [L.plinthTopW * 0.78, L.plinthTopH * 0.58], { face: '+z', surfaceOffset: 0.0045 });
    mountSurfaceDecal('plinth_chevron_back', plinthUpper, matChevronDecal, [L.plinthTopW * 0.78, L.plinthTopH * 0.58], { face: '-z', surfaceOffset: 0.0045 });

    // Corner steel anchor plates with hex bolts on lower plinth
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.04, 0.32, 0.008, 1, 2.4));
    const rBolt = 0.022;
    const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.045, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const px = sx * (L.plinthBotW * 0.5 - 0.24);
            const pz = sz * (L.plinthBotD * 0.5 - 0.24);
            const plate = makeMesh(`plinth_anchor_plate_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, plateGeo, matSteel);
            plate.position.set(px, L.plinthBotH + 0.015, pz);
            animGroup.add(plate);
            const bolt = makeMesh(`plinth_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
            bolt.position.set(px, L.plinthBotH + 0.042, pz);
            animGroup.add(bolt);
        }
    }
    plateGeo.dispose();
    boltGeo.dispose();

    // 2. Pier Shaft(s) — Dynamic Structure Variant (hammerhead_t | twin_portal | flared_y)
    let ladderHostX = 0;
    let ladderHostBackZ = -0.55;

    if (isTwin) {
        const colW = 0.78;
        const colD = 1.06;
        const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(colW, L.shaftH + 0.12, colD, 0.055, 2, L.smooth));
        const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(colW + 0.14, 0.22, colD + 0.14, 0.035, 1, 2.4));
        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, L.shaftH - 0.32, 0.07, 0.014, 1, 2.4));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cx = sgn * L.colSpanX;
            const col = markNamedPart(makeMesh(`pier_portal_column_${tag}`, colGeo, matConcrete));
            col.position.set(cx, L.plinthTopY + L.shaftH * 0.5, 0);
            animGroup.add(col);
            pillarMeshes.push(col);

            const baseCollar = makeMesh(`pier_col_base_collar_${tag}`, collarGeo, matConcreteDark);
            baseCollar.position.set(cx, L.plinthTopY + 0.11, 0);
            animGroup.add(baseCollar);

            const topCollar = makeMesh(`pier_col_top_collar_${tag}`, collarGeo, matConcreteDark);
            topCollar.position.set(cx, L.capBotY - 0.11, 0);
            animGroup.add(topCollar);

            for (const fz of [-1, 1]) {
                const rib = makeMesh(`pier_col_rib_${tag}_${fz > 0 ? 'f' : 'b'}`, ribGeo, matConcreteDark);
                rib.position.set(cx, L.plinthTopY + L.shaftH * 0.5, fz * (colD * 0.5 + 0.02));
                animGroup.add(rib);
            }
        }
        // Mid-height portal tie-beam linking the twin columns
        const tieY = L.plinthTopY + L.shaftH * 0.46;
        const tieBeam = markNamedPart(makeMesh(
            'pier_portal_tie_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(L.colSpanX * 2 - colW + 0.16, 0.42, 0.72, 0.04, 2, L.smooth)),
            matConcreteDark
        ));
        tieBeam.position.set(0, tieY, 0);
        animGroup.add(tieBeam);
        pillarMeshes.push(tieBeam);

        colGeo.dispose();
        collarGeo.dispose();
        ribGeo.dispose();
        ladderHostX = L.colSpanX;
        ladderHostBackZ = -colD * 0.5;
    } else if (isY) {
        const stemH = L.shaftH * 0.50;
        const stemW = 1.46;
        const stemD = 1.12;
        const stem = markNamedPart(makeMesh(
            'pier_y_lower_stem',
            bakeConvexEdgeHighlight(makeRoundedBox(stemW, stemH + 0.10, stemD, 0.06, 2, L.smooth)),
            matConcrete
        ));
        stem.position.set(0, L.plinthTopY + stemH * 0.5, 0);
        animGroup.add(stem);
        pillarMeshes.push(stem);

        const stemCollar = makeMesh(
            'pier_y_base_collar',
            bakeConvexEdgeHighlight(makeRoundedBox(stemW + 0.16, 0.24, stemD + 0.16, 0.04, 1, 2.4)),
            matConcreteDark
        );
        stemCollar.position.set(0, L.plinthTopY + 0.12, 0);
        animGroup.add(stemCollar);

        const splitY = L.plinthTopY + stemH - 0.04;
        const armTopY = L.capBotY + 0.08;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const armPts = [
                [sgn * 0.14, 0],
                [sgn * 0.66, 0],
                [sgn * 1.64, armTopY - splitY],
                [sgn * 0.96, armTopY - splitY]
            ];
            if (sgn < 0) armPts.reverse();
            const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPts, 0.96, 0.035, {
                axis: 'z', cornerRadius: 0.03, bevelSegments: 2, smoothBevel: true
            }));
            const arm = markNamedPart(makeMesh(`pier_y_arm_${tag}`, armGeo, matConcrete));
            arm.position.set(0, splitY, 0);
            animGroup.add(arm);
            pillarMeshes.push(arm);
        }

        // Central concrete web gusset inside Y crotch
        const gusset = markNamedPart(makeMesh(
            'pier_y_crotch_gusset',
            bakeConvexEdgeHighlight(makeRoundedBox(0.92, 0.34, 0.62, 0.03, 1, 2.4)),
            matConcreteDark
        ));
        gusset.position.set(0, splitY + 0.16, 0);
        animGroup.add(gusset);
        ladderHostX = 0;
        ladderHostBackZ = -stemD * 0.5;
    } else {
        // Hammerhead T-Pier central fluted shaft
        const shaftW = 1.62;
        const shaftD = 1.12;
        const shaft = markNamedPart(makeMesh(
            'pier_main_shaft',
            bakeConvexEdgeHighlight(makeRoundedBox(shaftW, L.shaftH + 0.12, shaftD, 0.065, 2, L.smooth)),
            matConcrete
        ));
        shaft.position.set(0, L.plinthTopY + L.shaftH * 0.5, 0);
        animGroup.add(shaft);
        pillarMeshes.push(shaft);

        const baseCollar = makeMesh(
            'pier_shaft_base_collar',
            bakeConvexEdgeHighlight(makeRoundedBox(shaftW + 0.18, 0.24, shaftD + 0.18, 0.04, 1, 2.4)),
            matConcreteDark
        );
        baseCollar.position.set(0, L.plinthTopY + 0.12, 0);
        animGroup.add(baseCollar);

        // Vertical architectural concrete ribs on front & back faces
        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, L.shaftH - 0.34, 0.08, 0.016, 1, 2.4));
        for (const rx of [-0.46, 0.46]) {
            for (const fz of [-1, 1]) {
                const rib = makeMesh(`pier_shaft_rib_${rx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, ribGeo, matConcreteDark);
                rib.position.set(rx, L.plinthTopY + L.shaftH * 0.5, fz * (shaftD * 0.5 + 0.025));
                animGroup.add(rib);
            }
        }
        ribGeo.dispose();

        // Recessed steel inspection hatch on front shaft face
        const hatch = markNamedPart(makeMesh(
            'pier_inspection_hatch',
            makeRecessedPanel(0.48, 0.68, 0.08, 0.045, 0.045, 0.008, { upAxis: '+z' }),
            matSteel
        ));
        hatch.position.set(0, L.plinthTopY + 0.88, shaftD * 0.5 + 0.02);
        animGroup.add(hatch);

        ladderHostX = 0;
        ladderHostBackZ = -shaftD * 0.5;
    }

    // 3. Cantilevered Hammerhead Crosshead Cap Beam
    const capPts = [
        [-L.capBotW * 0.5, 0],
        [L.capBotW * 0.5, 0],
        [L.capTopW * 0.5, L.capH * 0.48],
        [L.capTopW * 0.5, L.capH],
        [-L.capTopW * 0.5, L.capH],
        [-L.capTopW * 0.5, L.capH * 0.48]
    ];
    const capBeam = markNamedPart(makeMesh(
        'pier_cap_beam',
        bakeConvexEdgeHighlight(makeBeveledExtrude(capPts, L.capD, 0.035, {
            axis: 'z', cornerRadius: 0.04, bevelSegments: 2, smoothBevel: true
        })),
        matConcrete
    ));
    capBeam.position.set(0, L.capBotY, 0);
    animGroup.add(capBeam);
    pillarMeshes.push(capBeam);

    // Front clearance sign plate & Back sector ID plaque mounted on upper cap beam
    const signPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.44, 0.36, 0.05, 0.01, 1, 2.4));
    const frontSignPlate = markNamedPart(makeMesh('pier_clearance_sign_plate', signPlateGeo, matSteel));
    frontSignPlate.position.set(0, L.capBotY + L.capH * 0.72, L.capD * 0.5 + 0.032);
    animGroup.add(frontSignPlate);
    mountSurfaceDecal('pier_clearance_sign_decal', frontSignPlate, matClearanceDecal, [1.34, 0.30], { face: '+z', surfaceOffset: 0.0045 });

    const backSignPlate = markNamedPart(makeMesh('pier_sector_plaque_plate', signPlateGeo, matSteel));
    backSignPlate.position.set(0, L.capBotY + L.capH * 0.72, -(L.capD * 0.5 + 0.032));
    animGroup.add(backSignPlate);
    mountSurfaceDecal('pier_sector_plaque_decal', backSignPlate, matSectorDecal, [1.34, 0.30], { face: '-z', surfaceOffset: 0.0045 });
    signPlateGeo.dispose();

    // Traffic clearance warning beacons on cap beam left/right shoulders
    const beaconHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.22, 0.18, 0.02, 1, 2.4));
    const beaconLensGeo = makeRoundedBox(0.06, 0.14, 0.12, 0.012, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * (L.capTopW * 0.5 + 0.04);
        const by = L.capBotY + L.capH * 0.72;
        const housing = makeMesh(`pier_beacon_housing_${tag}`, beaconHousingGeo, matSteel);
        housing.position.set(bx, by, 0);
        animGroup.add(housing);
        const lens = markNamedPart(makeMesh(`pier_beacon_lens_${tag}`, beaconLensGeo, matBeacon, false));
        lens.position.set(bx + sgn * 0.055, by, 0);
        animGroup.add(lens);
    }
    beaconHousingGeo.dispose();
    beaconLensGeo.dispose();

    // 4. Elastomeric Seismic Bearing Pads & Steel Rocker Shoes
    const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68, 0.06, 0.86, 0.012, 1, 2.4));
    const rubGeo = makeRoundedBox(0.56, 0.07, 0.72, 0.010, 1, 2.4);
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.62, 0.06, 0.78, 0.010, 1, 2.4));
    for (const bx of [-1.18, 0, 1.18]) {
        const tag = bx > 0 ? 'l' : bx < 0 ? 'r' : 'c';
        const ped = makeMesh(`seismic_pedestal_${tag}`, pedGeo, matConcreteDark);
        ped.position.set(bx, L.capTopY + 0.025, 0);
        animGroup.add(ped);
        const rub = markNamedPart(makeMesh(`seismic_bearing_pad_${tag}`, rubGeo, matRubber));
        rub.position.set(bx, L.capTopY + 0.085, 0);
        animGroup.add(rub);
        const shoe = makeMesh(`seismic_steel_shoe_${tag}`, shoeGeo, matSteel);
        shoe.position.set(bx, L.capTopY + 0.145, 0);
        animGroup.add(shoe);
    }
    pedGeo.dispose();
    rubGeo.dispose();
    shoeGeo.dispose();

    // 5. Modular 6.0m Flush-Seam Box-Girder Viaduct Deck (flatAxes: ['z'] for zero V-groove seams)
    const girderCore = markNamedPart(makeMesh(
        'viaduct_box_girder',
        bakeConvexEdgeHighlight(makeRoundedBox(L.girderBotW, L.girderH + 0.04, L.snap, 0.03, { segments: 1, smoothness: 2.5, flatAxes: ['z'] })),
        matConcreteDark
    ));
    girderCore.position.set(0, L.girderBotY + L.girderH * 0.5, 0);
    animGroup.add(girderCore);
    deckMeshes.push(girderCore);

    // Upper flared girder haunch wings spanning full 6.0m flush
    const haunchGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.12, 0.24, L.snap, 0.024, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    for (const sgn of [-1, 1]) {
        const haunch = makeMesh(`viaduct_girder_haunch_${sgn > 0 ? 'l' : 'r'}`, haunchGeo, matConcrete);
        haunch.position.set(sgn * (L.girderBotW * 0.5 + 0.42), L.deckBotY - 0.10, 0);
        animGroup.add(haunch);
        deckMeshes.push(haunch);
    }
    haunchGeo.dispose();

    // Structural concrete deck slab (6.0m flush)
    const deckSlab = markNamedPart(makeMesh(
        'viaduct_deck_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckSlabH, L.snap, 0.02, { segments: 1, smoothness: 2.5, flatAxes: ['z'] })),
        matConcrete
    ));
    deckSlab.position.set(0, L.deckBotY + L.deckSlabH * 0.5, 0);
    animGroup.add(deckSlab);
    deckMeshes.push(deckSlab);

    // Asphalt roadbed top layer (embedded slightly into deck slab, flush at z = ±3.0m)
    const asphaltH = 0.05;
    const asphaltDeck = markNamedPart(makeMesh(
        'viaduct_asphalt_roadbed',
        makeRoundedBox(L.roadW, asphaltH, L.snap, 0.008, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
        matAsphalt
    ));
    asphaltDeck.position.set(0, L.roadTopY - asphaltH * 0.5 + 0.015, 0);
    animGroup.add(asphaltDeck);
    deckMeshes.push(asphaltDeck);

    const surfaceY = L.roadTopY + 0.015;

    // Raised solid lane dashes (>= 0.014m thick, no polygonOffset)
    const dashGeo = makeRoundedBox(0.14, 0.016, 1.04, 0.004, 1, 2.6);
    for (let i = 0; i < 3; i++) {
        const dz = -L.snap * 0.5 + (i + 0.5) * (L.snap / 3);
        const dash = makeMesh(`viaduct_lane_dash_${i + 1}`, dashGeo, matStripe);
        dash.position.set(0, surfaceY + 0.008, dz);
        animGroup.add(dash);
    }
    dashGeo.dispose();

    // Side edge lines, Jersey parapets, and steel crash rails (all flatAxes: ['z'])
    const edgeLineGeo = makeRoundedBox(0.10, 0.015, L.snap - 0.02, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const parapetBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.parapetW, L.parapetH * 0.48, L.snap, 0.02, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const parapetTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.parapetW * 0.62, L.parapetH * 0.56, L.snap, 0.02, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.10, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const soffitStripGeo = makeRoundedBox(0.08, 0.03, L.snap - 0.30, 0.008, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.roadW * 0.5 + L.parapetW * 0.5);

        const edgeLine = makeMesh(`viaduct_edge_line_${tag}`, edgeLineGeo, matStripe);
        edgeLine.position.set(sgn * (L.roadW * 0.5 - 0.22), surfaceY + 0.0075, 0);
        animGroup.add(edgeLine);

        const pBase = markNamedPart(makeMesh(`viaduct_parapet_base_${tag}`, parapetBaseGeo, matConcreteDark));
        pBase.position.set(px, L.roadTopY + L.parapetH * 0.24 - 0.01, 0);
        animGroup.add(pBase);
        deckMeshes.push(pBase);

        const pTop = markNamedPart(makeMesh(`viaduct_parapet_wall_${tag}`, parapetTopGeo, matConcrete));
        pTop.position.set(px + sgn * 0.07, L.roadTopY + L.parapetH * 0.72, 0);
        animGroup.add(pTop);
        deckMeshes.push(pTop);

        const rail = makeMesh(`viaduct_steel_rail_${tag}`, railGeo, matSteel);
        rail.position.set(px + sgn * 0.07, L.parapetTopY + 0.10, 0);
        animGroup.add(rail);

        // Under-deck localized soffit light strip (night safety accent)
        const soffitStrip = makeMesh(`viaduct_soffit_light_${tag}`, soffitStripGeo, matBeacon, false);
        soffitStrip.position.set(sgn * (L.girderBotW * 0.5 + 0.14), L.deckBotY - 0.22, 0);
        animGroup.add(soffitStrip);
    }
    edgeLineGeo.dispose();
    parapetBaseGeo.dispose();
    parapetTopGeo.dispose();
    railGeo.dispose();
    soffitStripGeo.dispose();

    // Steel expansion joint plates at z = ±2.94m
    const jointGeo = makeRoundedBox(L.roadW - 0.06, 0.022, 0.10, 0.004, 1, 2.4);
    for (const sz of [-1, 1]) {
        const expJoint = makeMesh(`viaduct_expansion_joint_${sz > 0 ? 'exit' : 'entry'}`, jointGeo, matSteel);
        expJoint.position.set(0, surfaceY + 0.006, sz * (L.snap * 0.5 - 0.06));
        animGroup.add(expJoint);
    }
    jointGeo.dispose();

    // 6. Optional Utility & Seismic Retrofit Rig (adds/removes meshes via hasUtilityRig)
    if (hasUtilityRig) {
        // Steel rainwater downspout pipe from viaduct scupper down to plinth drain
        const pipeX = isTwin ? -(L.colSpanX + 0.46) : (isY ? -0.82 : -0.90);
        const rPipe = 0.065;
        const pipePts = [
            [pipeX - 0.16, L.deckBotY - 0.04, 0.22],
            [pipeX - 0.16, L.capTopY + 0.04, 0.22],
            [pipeX, L.capBotY - 0.06, 0.22],
            [pipeX, L.plinthTopY + 0.18, 0.22],
            [pipeX - 0.22, L.plinthTopY + 0.06, 0.22]
        ];
        const downspout = markNamedPart(makeMesh(
            'utility_downspout_pipe',
            makeTaperedTube(pipePts, rPipe, 14, 8),
            matSteel
        ));
        animGroup.add(downspout);

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.07, 0.18, 0.01, 1, 2.4));
        for (const frac of [0.22, 0.52, 0.80]) {
            const cy = L.plinthTopY + L.shaftH * frac;
            const pClamp = makeMesh(`utility_pipe_clamp_${Math.round(frac * 100)}`, clampGeo, matHazard);
            pClamp.position.set(pipeX + 0.05, cy, 0.22);
            animGroup.add(pClamp);
        }
        clampGeo.dispose();

        // Back-face bolted steel maintenance ladder
        const ladZ = ladderHostBackZ - 0.14;
        const ladBotY = L.plinthTopY + 0.14;
        const ladTopY = L.capBotY + 0.12;
        const ladH = ladTopY - ladBotY;
        const railHalfW = 0.20;
        const rRail = 0.022;
        const rRung = 0.016;
        const sideRailGeo = new THREE.CylinderGeometry(rRail, rRail, ladH, 6);
        for (const sx of [-1, 1]) {
            const sRail = makeMesh(`maintenance_ladder_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matSteel);
            sRail.position.set(ladderHostX + sx * railHalfW, ladBotY + ladH * 0.5, ladZ);
            animGroup.add(sRail);
        }
        sideRailGeo.dispose();

        const rungCount = Math.max(5, Math.floor(ladH / 0.34));
        const rungGeo = new THREE.CylinderGeometry(rRung, rRung, railHalfW * 2, 6);
        rungGeo.rotateZ(Math.PI * 0.5);
        for (let i = 0; i < rungCount; i++) {
            const ry = ladBotY + 0.18 + i * ((ladH - 0.32) / Math.max(1, rungCount - 1));
            const rung = makeMesh(`maintenance_ladder_rung_${i + 1}`, rungGeo, matSteel);
            rung.position.set(ladderHostX, ry, ladZ);
            animGroup.add(rung);
        }
        rungGeo.dispose();

        // Standoff anchor brackets embedding ladder into concrete shaft
        for (const frac of [0.15, 0.50, 0.88]) {
            const sy = ladBotY + ladH * frac;
            for (const sx of [-1, 1]) {
                makeStrutBetween(
                    `ladder_standoff_${sx > 0 ? 'l' : 'r'}_${Math.round(frac * 100)}`,
                    [ladderHostX + sx * railHalfW, sy, ladZ],
                    [ladderHostX + sx * railHalfW, sy, ladderHostBackZ + 0.04],
                    0.022,
                    matSteel,
                    { radialSeg: 6, parent: animGroup }
                );
            }
        }

        // Diagonal steel seismic retrofit knee-braces under cap beam shoulders
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const innerX = isTwin ? sgn * (L.colSpanX + 0.32) : sgn * 0.72;
            const outerX = sgn * (L.capTopW * 0.5 - 0.32);
            makeStrutBetween(
                `seismic_knee_brace_${tag}`,
                [innerX, L.capBotY - 0.58, 0],
                [outerX, L.capBotY + 0.28, 0],
                0.065,
                matSteel,
                { embed: 0.05, radialSeg: 8, parent: animGroup }
            );
        }

        // Back-face recessed electrical conduit junction box
        const jBox = markNamedPart(makeMesh(
            'utility_junction_box',
            makeRecessedPanel(0.38, 0.48, 0.14, 0.035, 0.035, 0.008, { upAxis: '-z' }),
            matSteel
        ));
        jBox.position.set(isTwin ? -L.colSpanX : 0.44, L.plinthTopY + 0.78, ladderHostBackZ - 0.05);
        animGroup.add(jBox);
    }

    // Standard Sockets & Colliders
    addSocket('entry_port', animGroup, [0, surfaceY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, surfaceY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('wall_mount', animGroup, [0, L.capBotY + L.capH * 0.72, L.capD * 0.5 + 0.06], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(deckMeshes, { name: 'col_viaduct_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(pillarMeshes, { name: 'col_highway_pillar', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}