// Asset: rts_fortified_gate | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Fortified RTS perimeter gatehouse with twin tapered bastions, overhead bridge, and articulated blast doors + portcullis.
// Supports colorway/accent styling, gate span scaling, optional watchtower/comms pods, openAmount preview, and nightMode.

export const meta = {
    id: 'rts_fortified_gate',
    name: 'RTS Fortified Gate',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'articulated_gate', 'night_windows', 'equippable_sockets'],
    sceneTags: ['rts', 'gate', 'fortified', 'bastion', 'defense', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terran_steel', options: ['terran_steel', 'vanguard_cobalt', 'crimson_bastion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gateSpan: { type: 'number', group: 'proportion', default: 6.0, min: 5.2, max: 6.8, step: 0.4 },
        hasWatchtowerPods: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Terran Steel Gate',
            values: { colorway: 'terran_steel', accentColor: '', gateSpan: 6.0, hasWatchtowerPods: true, openAmount: 0.15, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Outpost Barrier',
            values: { colorway: 'terran_steel', accentColor: '', gateSpan: 5.2, hasWatchtowerPods: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Citadel Gate',
            values: { colorway: 'vanguard_cobalt', accentColor: '', gateSpan: 6.8, hasWatchtowerPods: true, openAmount: 0.35, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Alert Open',
            values: { colorway: 'crimson_bastion', accentColor: '#FF9E2C', gateSpan: 6.4, hasWatchtowerPods: true, openAmount: 0.85, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Armored Pass',
            values: { colorway: 'vanguard_cobalt', accentColor: '#00E5FF', gateSpan: 6.4, hasWatchtowerPods: false, openAmount: 0.65, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_perimeter_wall', 'rts_watch_turret', 'rts_command_bunker', 'rts_supply_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, bindAutoSkinByAxis,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terran_steel', 'vanguard_cobalt', 'crimson_bastion'], 'terran_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gateSpan = clamp(options.gateSpan, 5.2, 6.8, 6.0);
    const hasWatchtowerPods = options.hasWatchtowerPods !== undefined ? Boolean(options.hasWatchtowerPods) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.15);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, gateSpan, hasWatchtowerPods, openAmount, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terran_steel: {
            concrete: '#767E8A', armor: '#5A6778', trim: '#3D4652',
            banner: '#C93B4B', glow: '#00E5FF', stripe: '#E8A838'
        },
        vanguard_cobalt: {
            concrete: '#747D88', armor: '#2F5FA8', trim: '#2E394B',
            banner: '#2F6FD6', glow: '#00E5FF', stripe: '#F0C04A'
        },
        crimson_bastion: {
            concrete: '#6F727A', armor: '#8E333E', trim: '#3A3840',
            banner: '#C93B4B', glow: '#FF9E2C', stripe: '#E8A838'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.terran_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const gateW = gateSpan * S;
    const archW = (gateSpan * 0.44) * S;
    const towerW = (gateW - archW) * 0.5;
    const plinthH = 0.22 * S;
    const roadTopY = plinthH + 0.03 * S;
    const towerH = 3.85 * S;
    const archH = 2.65 * S;
    const bridgeH = 1.05 * S;

    const L = strictLayout({
        S,
        plinthW: gateW + 1.15 * S,
        plinthH,
        plinthD: 3.70 * S,
        roadTopY,
        gateW,
        archW,
        archH,
        towerW,
        towerH,
        towerD: 2.60 * S,
        towerCenterX: archW * 0.5 + towerW * 0.5,
        towerBaseY: plinthH - 0.02 * S,
        towerTopY: plinthH - 0.02 * S + towerH,
        bridgeW: archW + 0.44 * S,
        bridgeH,
        bridgeD: 2.22 * S,
        bridgeBotY: roadTopY + archH,
        bridgeTopY: roadTopY + archH + bridgeH,
        doorZ: 0.24 * S,
        doorThick: 0.18 * S,
        doorLeafW: archW * 0.485,
        doorLeafH: archH - 0.08 * S,
        portcullisZ: 0.56 * S,
        rBollard: 0.11 * S,
        rLamp: 0.10 * S,
        rRadar: 0.42 * S,
        hasWatchtowerPods: hasWatchtowerPods ? 1 : 0
    });

    const matConcrete = makeMat('mat_gate_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matRoad = makeMat('mat_gate_road', 'stone_mineral', {
        color: '#2E333B', roughness: 0.90, metalness: 0.02
    });
    const matArmor = makeMat('mat_gate_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.50, metalness: 0.24, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_gate_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.42, metalness: 0.36
    });
    const matSteel = makeMat('mat_gate_steel', 'metal_hardware', {
        color: '#A9B6C4', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
        color: pal.stripe, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBanner = makeMat('mat_gate_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.66, depthWrite: false
    });
    const matGlow = makeMat('mat_gate_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terran_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gate_concrete) matByName.mat_gate_concrete.color.set(p.concrete);
        if (matByName.mat_gate_armor) matByName.mat_gate_armor.color.set(p.armor);
        if (matByName.mat_gate_trim) matByName.mat_gate_trim.color.set(p.trim);
        if (matByName.mat_gate_banner) matByName.mat_gate_banner.color.set(p.banner);
        if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.stripe);
        if (matByName.mat_gate_glow) {
            matByName.mat_gate_glow.color.set(g);
            setDayEmissive(matByName.mat_gate_glow, g, 0.28);
            setNightEmissive(matByName.mat_gate_glow, g, 1.55);
        }
    });

    // ---- Plinth & Pass-Through Roadway Deck ----
    const plinth = markNamedPart(makeMesh(
        'gate_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, 2.4),
        matConcrete
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const roadSlab = markNamedPart(makeMesh(
        'gate_roadway_deck',
        makeRoundedBox(L.archW + 0.34 * S, 0.06 * S, L.plinthD - 0.14 * S, 0.02 * S, 1, 2.5),
        matRoad
    ));
    roadSlab.position.set(0, L.plinthH + 0.005 * S, 0);
    animGroup.add(roadSlab);

    const curbGeo = makeRoundedBox(0.14 * S, 0.11 * S, L.plinthD - 0.22 * S, 0.025 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const curb = makeMesh(`road_curb_${sgn > 0 ? 'l' : 'r'}`, curbGeo, matBrass);
        curb.position.set(sgn * (L.archW * 0.5 + 0.08 * S), L.roadTopY + 0.035 * S, 0);
        animGroup.add(curb);
    }
    curbGeo.dispose();

    const rampProfile = [
        [0, 0], [0.46 * S, 0], [0.46 * S, 0.04 * S], [0, L.plinthH + 0.015 * S]
    ];
    const rampGeo = makeBeveledExtrude(rampProfile, L.archW + 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.015 * S });
    const rampFront = makeMesh('road_ramp_front', rampGeo, matConcrete);
    rampFront.position.set(0, 0, L.plinthD * 0.5 - 0.04 * S);
    const rampRear = makeMesh('road_ramp_rear', rampGeo, matConcrete);
    rampRear.position.set(0, 0, -(L.plinthD * 0.5 - 0.04 * S));
    rampRear.rotation.y = Math.PI;
    animGroup.add(rampFront, rampRear);
    rampGeo.dispose();

    // ---- Twin Flanking Bastion Towers ----
    const towerGeo = makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.08 * S, 2, 2.4, 0.92);
    const skirtGeo = makeRoundedBox(L.towerW + 0.18 * S, 0.64 * S, L.towerD + 0.18 * S, 0.06 * S, 2, 2.45, 0.96);
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW + 0.14 * S, 0.24 * S, L.towerD + 0.14 * S, 0.05 * S, 2, 2.45));
    const buttressPts = [
        [0, 0], [0.34 * S, 0], [0.34 * S, 0.36 * S], [0.10 * S, 1.95 * S], [0, 2.05 * S]
    ];
    const buttressGeo = makeBeveledExtrude(buttressPts, 0.26 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.02 * S });
    const slitPanelGeo = makeRecessedPanel(L.towerW * 0.56, 0.44 * S, 0.20 * S, 0.07 * S, 0.11 * S, 0.018 * S);
    const slitGlassGeo = makeRoundedBox(L.towerW * 0.38, 0.22 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const flangeGeo = makeRoundedBox(0.18 * S, 2.35 * S, 1.42 * S, 0.04 * S, 2, 2.5);
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.38 * S, 0.24 * S, 0.03 * S, 1, 2.5));
    const merlonSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.38 * S, 0.38 * S, 0.03 * S, 1, 2.5));

    const bastionRefs = {};
    const slitY = L.towerBaseY + L.towerH * 0.72;
    const taperAtSlit = 1 - 0.08 * ((slitY - L.towerBaseY) / L.towerH);
    const towerZSlope = Math.atan2(L.towerD * 0.5 * 0.08, L.towerH);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tx = sgn * L.towerCenterX;

        const tower = markNamedPart(makeMesh(`bastion_tower_${side}`, towerGeo, matConcrete));
        tower.position.set(tx, L.towerBaseY + L.towerH * 0.5, 0);
        animGroup.add(tower);
        bastionRefs[side] = tower;

        const skirt = makeMesh(`bastion_skirt_${side}`, skirtGeo, matArmor);
        skirt.position.set(tx, L.towerBaseY + 0.32 * S, 0);
        animGroup.add(skirt);

        const cap = makeMesh(`bastion_crown_${side}`, capGeo, matTrim);
        cap.position.set(tx, L.towerTopY + 0.08 * S, 0);
        animGroup.add(cap);

        // Front & Rear structural buttresses
        for (const zDir of [-1, 1]) {
            const butt = makeMesh(`bastion_buttress_${side}_${zDir > 0 ? 'f' : 'b'}`, buttressGeo, matArmor);
            butt.position.set(tx + sgn * (L.towerW * 0.16), L.towerBaseY + 0.04 * S, zDir * (L.towerD * 0.5 - 0.06 * S));
            if (zDir < 0) butt.rotation.y = Math.PI;
            animGroup.add(butt);
        }

        // Front & Rear recessed observation slits proud of tapered tower face
        for (const zDir of [-1, 1]) {
            const zFace = L.towerD * 0.5 * taperAtSlit;
            const slit = makeMesh(`bastion_slit_${side}_${zDir > 0 ? 'f' : 'b'}`, slitPanelGeo, matTrim);
            slit.position.set(tx, slitY, zDir * (zFace + 0.06 * S));
            slit.rotation.set(0, zDir > 0 ? 0 : Math.PI, 0);
            slit.rotateX(-towerZSlope);
            const slitGlow = makeMesh(`bastion_slit_glow_${side}_${zDir > 0 ? 'f' : 'b'}`, slitGlassGeo, matGlow, false);
            slitGlow.position.set(tx, slitY, zDir * (zFace + 0.08 * S));
            slitGlow.rotation.set(0, zDir > 0 ? 0 : Math.PI, 0);
            slitGlow.rotateX(-towerZSlope);
            animGroup.add(slit, slitGlow);
        }

        // Outer wall-snap docking flange
        const flange = makeMesh(`wall_snap_flange_${side}`, flangeGeo, matTrim);
        flange.position.set(tx + sgn * (L.towerW * 0.5 + 0.03 * S), L.towerBaseY + 1.30 * S, 0);
        animGroup.add(flange);

        // Crenellated battlements on front, rear, and outer edges
        const crownY = L.towerTopY + 0.34 * S;
        const mOffX = L.towerW * 0.30;
        const mOffZ = L.towerD * 0.42;
        for (const zDir of [-1, 1]) {
            for (const xIdx of [-1, 1]) {
                const m = makeMesh(`merlon_${side}_${zDir > 0 ? 'f' : 'b'}_${xIdx > 0 ? 'a' : 'b'}`, merlonGeo, matArmor);
                m.position.set(tx + xIdx * mOffX, crownY, zDir * mOffZ);
                animGroup.add(m);
            }
        }
        for (const zIdx of [-0.55 * S, 0.55 * S]) {
            const ms = makeMesh(`merlon_side_${side}_${zIdx > 0 ? 'f' : 'b'}`, merlonSideGeo, matArmor);
            ms.position.set(tx + sgn * (L.towerW * 0.42), crownY, zIdx);
            animGroup.add(ms);
        }
    }
    towerGeo.dispose(); skirtGeo.dispose(); capGeo.dispose(); buttressGeo.dispose();
    slitPanelGeo.dispose(); slitGlassGeo.dispose(); flangeGeo.dispose();
    merlonGeo.dispose(); merlonSideGeo.dispose();

    // ---- Overhead Gatehouse Bridge & Command Lintel ----
    const bridgeCore = markNamedPart(makeMesh(
        'gate_bridge_core',
        makeRoundedBox(L.bridgeW, L.bridgeH, L.bridgeD, 0.06 * S, 2, 2.45),
        matConcrete
    ));
    bridgeCore.position.set(0, L.bridgeBotY + L.bridgeH * 0.5, 0);
    animGroup.add(bridgeCore);

    const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.archW + 0.32 * S, 0.32 * S, 0.28 * S, 0.04 * S, 2, 2.5));
    for (const zDir of [-1, 1]) {
        const brow = makeMesh(`bridge_brow_${zDir > 0 ? 'f' : 'b'}`, browGeo, matArmor);
        brow.position.set(0, L.bridgeBotY + 0.16 * S, zDir * (L.bridgeD * 0.5 + 0.06 * S));
        animGroup.add(brow);
    }
    browGeo.dispose();

    // Central armored heraldic plaque on front bridge face + 512px canvas decal
    const plaqueMesh = markNamedPart(makeMesh(
        'bridge_emblem_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(1.22 * S, 0.72 * S, 0.16 * S, 0.03 * S, 2, 2.5)),
        matTrim
    ));
    plaqueMesh.position.set(0, L.bridgeBotY + L.bridgeH * 0.58, L.bridgeD * 0.5 + 0.08 * S);
    animGroup.add(plaqueMesh);

    const gateDecalMat = makeCanvasDecal('mat_gate_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', {
            bgColor: pal.trim, primaryColor: pal.stripe, accentColor: glowHex
        });
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SECTOR 04', w * 0.5, h * 0.38, w * 0.80);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.font = 'bold 38px sans-serif';
        ctx2d.fillText('FORTIFIED GATE', w * 0.5, h * 0.66, w * 0.80);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.20 });
    mountSurfaceDecal('bridge_crest_decal', plaqueMesh, gateDecalMat, [1.06 * S, 0.54 * S], {
        face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // Top catwalk guard rails (front & rear) + top-down armored vent hatches
    const railBarGeo = makeRoundedBox(L.archW - 0.12 * S, 0.08 * S, 0.08 * S, 0.02 * S, 1, 2.5);
    const railPostGeo = makeRoundedBox(0.09 * S, 0.38 * S, 0.09 * S, 0.02 * S, 1, 2.5);
    for (const zDir of [-1, 1]) {
        const rz = zDir * (L.bridgeD * 0.42);
        const topRail = makeMesh(`bridge_rail_${zDir > 0 ? 'f' : 'b'}`, railBarGeo, matSteel);
        topRail.position.set(0, L.bridgeTopY + 0.34 * S, rz);
        animGroup.add(topRail);
        for (const px of [-L.archW * 0.38, 0, L.archW * 0.38]) {
            const rp = makeMesh(`bridge_post_${zDir > 0 ? 'f' : 'b'}_${px > 0 ? 'l' : (px < 0 ? 'r' : 'c')}`, railPostGeo, matTrim);
            rp.position.set(px, L.bridgeTopY + 0.16 * S, rz);
            animGroup.add(rp);
        }
    }
    railBarGeo.dispose(); railPostGeo.dispose();

    const ventGeo = makeRecessedPanel(0.72 * S, 0.12 * S, 0.72 * S, 0.08 * S, 0.06 * S, 0.015 * S, { upAxis: '+y' });
    for (const vx of [-0.56 * S, 0.56 * S]) {
        const vent = makeMesh(`bridge_roof_vent_${vx > 0 ? 'l' : 'r'}`, ventGeo, matTrim);
        vent.position.set(vx, L.bridgeTopY + 0.04 * S, 0);
        animGroup.add(vent);
    }
    ventGeo.dispose();

    // Rear (-Z) service ladder & power conduit for back_34 storytelling
    const ladderX = L.archW * 0.5 + 0.34 * S;
    const ladderZ = -(L.towerD * 0.5 + 0.08 * S);
    for (const dx of [-0.16 * S, 0.16 * S]) {
        makeStrutBetween(
            `rear_ladder_rail_${dx > 0 ? 'l' : 'r'}`,
            [ladderX + dx, L.plinthH + 0.04 * S, ladderZ],
            [ladderX + dx, L.towerTopY + 0.04 * S, ladderZ],
            0.025 * S, matSteel, { parent: animGroup, embed: 0.02 * S }
        );
    }
    for (let r = 0; r < 7; r++) {
        const ry = L.plinthH + (0.45 + r * 0.48) * S;
        makeStrutBetween(
            `rear_ladder_rung_${r + 1}`,
            [ladderX - 0.16 * S, ry, ladderZ],
            [ladderX + 0.16 * S, ry, ladderZ],
            0.018 * S, matSteel, { parent: animGroup, embed: 0.015 * S }
        );
    }
    for (const ty of [L.plinthH + 1.15 * S, L.plinthH + 2.65 * S]) {
        makeStrutBetween(
            `rear_ladder_tie_${ty > 2 * S ? 'top' : 'bot'}`,
            [ladderX, ty, ladderZ],
            [ladderX, ty, -(L.towerD * 0.5 - 0.12 * S)],
            0.024 * S, matTrim, { parent: animGroup, embed: 0.02 * S }
        );
    }

    // ---- Articulated Twin Blast Doors (gate_l_pivot, gate_r_pivot) ----
    const openRad = openAmount * 1.32;
    const doorSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorLeafW, L.doorLeafH, L.doorThick, 0.03 * S, 2, 2.5));
    const doorRibGeo = makeRoundedBox(L.doorLeafW - 0.12 * S, 0.16 * S, L.doorThick + 0.07 * S, 0.02 * S, 1, 2.5);
    const doorRivetGeo = makeRoundedBox(0.08 * S, 0.08 * S, L.doorThick + 0.10 * S, 0.02 * S, 1, 2.4);
    const hingePinGeo = makeLatheProfile([
        [0, 0], [0.075 * S, 0], [0.075 * S, 0.24 * S], [0, 0.24 * S]
    ], 10);

    const doorCautionMat = makeCanvasDecal('mat_door_caution', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        for (let i = -h; i < w + h; i += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 32, 0);
            ctx2d.lineTo(i + 32 - h * 0.6, h);
            ctx2d.lineTo(i - h * 0.6, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
    }, { width: 256, height: 128, roughness: 0.46, metalness: 0.20, transparent: false });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hingeX = sgn * (L.archW * 0.5 - 0.02 * S);
        const gatePivot = mountPivotAtLocal(`gate_${side}_pivot`, animGroup, [hingeX, L.roadTopY, L.doorZ], {
            role: 'gate_door',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: side === 'l' ? [-80, 0] : [0, 80] },
            defaultOpenRatio: openAmount
        });
        const gateOffset = makeOffsetGroup(gatePivot, `gate_${side}_offset`, {
            rot: [0, side === 'l' ? -openRad : openRad, 0]
        });

        const leafCenterX = -sgn * (L.doorLeafW * 0.5 + 0.015 * S);
        const leaf = markNamedPart(makeMesh(`blast_door_${side}`, doorSlabGeo, matArmor));
        leaf.position.set(leafCenterX, L.doorLeafH * 0.5 + 0.02 * S, 0);
        gateOffset.add(leaf);

        for (const ryFrac of [0.22, 0.52, 0.82]) {
            const rib = makeMesh(`door_rib_${side}_${Math.round(ryFrac * 10)}`, doorRibGeo, matTrim);
            rib.position.set(leafCenterX, L.doorLeafH * ryFrac + 0.02 * S, 0);
            gateOffset.add(rib);
        }
        for (const ryFrac of [0.22, 0.82]) {
            const rivet = makeMesh(`door_rivet_${side}_${Math.round(ryFrac * 10)}`, doorRivetGeo, matSteel);
            rivet.position.set(leafCenterX - sgn * (L.doorLeafW * 0.34), L.doorLeafH * ryFrac + 0.02 * S, 0);
            gateOffset.add(rivet);
        }

        // Hinge knuckles embedded between tower jamb & gate leaf
        for (const hy of [0.48 * S, L.doorLeafH - 0.44 * S]) {
            const kn = makeMesh(`door_hinge_${side}_${hy > S ? 'top' : 'bot'}`, hingePinGeo, matSteel);
            kn.position.set(0, hy - 0.12 * S, 0);
            gatePivot.add(kn);
        }

        mountSurfaceDecal(`door_caution_strip_${side}`, leaf, doorCautionMat, [L.doorLeafW * 0.78, 0.24 * S], {
            face: '+z', offsetUV: [0, -L.doorLeafH * 0.32], surfaceOffset: 0.008 * S, parent: gateOffset
        });
    }
    doorSlabGeo.dispose(); doorRibGeo.dispose(); doorRivetGeo.dispose(); hingePinGeo.dispose();

    // ---- Vertical Sliding Armored Portcullis (prismatic_slide) ----
    const portcullisPivot = mountPivotAtLocal('portcullis_pivot', animGroup, [0, L.bridgeBotY - 0.12 * S, L.portcullisZ], {
        role: 'portcullis_slide',
        kind: 'prismatic_slide',
        axes: ['y'],
        slideAxis: [0, 1, 0],
        limitsMeters: { y: [0, L.archH * 0.54] },
        defaultOpenRatio: openAmount
    });
    const portcullisOffset = makeOffsetGroup(portcullisPivot, 'portcullis_slide_offset', {
        pos: [0, openAmount * L.archH * 0.48, 0]
    });

    const portBarW = L.archW - 0.06 * S;
    const portHeader = markNamedPart(makeMesh(
        'portcullis_header',
        bakeConvexEdgeHighlight(makeRoundedBox(portBarW, 0.22 * S, 0.16 * S, 0.03 * S, 2, 2.5)),
        matTrim
    ));
    portHeader.position.set(0, 0, 0);
    portcullisOffset.add(portHeader);

    const portCoreGlow = makeMesh(
        'portcullis_status_strip',
        makeRoundedBox(portBarW * 0.55, 0.07 * S, 0.05 * S, 0.015 * S, 1, 2.5),
        matGlow, false
    );
    portCoreGlow.position.set(0, 0, 0.075 * S);
    portcullisOffset.add(portCoreGlow);

    const spikeCount = 5;
    const spikeLen = 0.72 * S;
    const spikeGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0.16 * S], [0.055 * S, spikeLen], [0, spikeLen]
    ], 8);
    for (let i = 0; i < spikeCount; i++) {
        const sx = -portBarW * 0.38 + (i / (spikeCount - 1)) * (portBarW * 0.76);
        const spike = makeMesh(`portcullis_spike_${i + 1}`, spikeGeo, matSteel);
        spike.position.set(sx, -spikeLen + 0.04 * S, 0);
        portcullisOffset.add(spike);
    }
    spikeGeo.dispose();

    // ---- Gatehouse Floodlights & Plinth-Clamped Anti-Vehicle Bollards ----
    const sconceGeo = makeRoundedBox(0.24 * S, 0.30 * S, 0.24 * S, 0.03 * S, 2, 2.5);
    const lensGeo = makeLatheProfile([[0, 0], [L.rLamp, 0], [L.rLamp, 0.05 * S], [0, 0.05 * S]], 10);
    const bollardGeo = makeLatheProfile([
        [0, 0], [L.rBollard * 1.18, 0], [L.rBollard, 0.44 * S], [L.rBollard * 0.78, 0.52 * S], [0, 0.54 * S]
    ], 10);
    const bollardRingGeo = makeLatheProfile([
        [0, 0], [L.rBollard * 1.08, 0], [L.rBollard * 1.08, 0.07 * S], [0, 0.07 * S]
    ], 10);

    for (const sgn of [-1, 1]) {
        const lx = sgn * (L.archW * 0.5 + 0.24 * S);
        const sconce = makeMesh(`gate_floodlight_${sgn > 0 ? 'l' : 'r'}`, sconceGeo, matTrim);
        sconce.position.set(lx, L.bridgeBotY + 0.28 * S, L.towerD * 0.5 + 0.04 * S);
        const lens = makeMesh(`gate_floodlight_lens_${sgn > 0 ? 'l' : 'r'}`, lensGeo, matGlow, false);
        lens.position.set(lx, L.bridgeBotY + 0.28 * S, L.towerD * 0.5 + 0.14 * S);
        lens.rotation.x = Math.PI * 0.5;
        animGroup.add(sconce, lens);

        // Strictly clamped inside plinth footprint
        const bx = sgn * Math.min(L.archW * 0.5 + 0.34 * S, L.plinthW * 0.5 - L.rBollard * 1.6);
        const bz = L.plinthD * 0.5 - L.rBollard * 2.1;
        const bollard = makeMesh(`gate_bollard_${sgn > 0 ? 'l' : 'r'}`, bollardGeo, matTrim);
        bollard.position.set(bx, L.plinthH - 0.02 * S, bz);
        const bRing = makeMesh(`gate_bollard_ring_${sgn > 0 ? 'l' : 'r'}`, bollardRingGeo, matBrass);
        bRing.position.set(bx, L.plinthH + 0.32 * S, bz);
        animGroup.add(bollard, bRing);
    }
    sconceGeo.dispose(); lensGeo.dispose(); bollardGeo.dispose(); bollardRingGeo.dispose();

    // ---- Hero Asymmetric Tactical Accents (Structure Knob: hasWatchtowerPods) ----
    if (hasWatchtowerPods) {
        // 1. Left Bastion Top: Comms / Radar Mast & Dish
        const radarX = L.towerCenterX + 0.06 * S;
        const radarZ = -0.18 * S;
        const mastBaseY = L.towerTopY + 0.16 * S;
        const mastPed = markNamedPart(makeMesh(
            'radar_pedestal',
            makeRoundedBox(0.62 * S, 0.36 * S, 0.62 * S, 0.04 * S, 2, 2.5),
            matTrim
        ));
        mastPed.position.set(radarX, mastBaseY + 0.16 * S, radarZ);
        animGroup.add(mastPed);

        makeStrutBetween(
            'radar_mast_pole',
            [radarX, mastBaseY + 0.30 * S, radarZ],
            [radarX, mastBaseY + 1.55 * S, radarZ],
            [0.065 * S, 0.042 * S], matSteel, { parent: animGroup, embed: 0.03 * S }
        );

        const dishGeo = makeLatheProfile([
            [0, 0], [L.rRadar * 0.45, 0.04 * S], [L.rRadar, 0.18 * S],
            [L.rRadar * 0.94, 0.22 * S], [0.06 * S, 0.07 * S], [0, 0.06 * S]
        ], 14);
        const radarDish = markNamedPart(makeMesh('radar_dish', dishGeo, matArmor));
        radarDish.position.set(radarX, mastBaseY + 1.12 * S, radarZ + 0.16 * S);
        radarDish.rotation.set(Math.PI * 0.36, 0.32, 0);
        animGroup.add(radarDish);
        dishGeo.dispose();

        const beaconTip = makeMesh(
            'radar_beacon_tip',
            makeLatheProfile([[0, 0], [0.07 * S, 0.02 * S], [0.07 * S, 0.11 * S], [0, 0.14 * S]], 10),
            matGlow, false
        );
        beaconTip.position.set(radarX, mastBaseY + 1.54 * S, radarZ);
        animGroup.add(beaconTip);

        // 2. Right Bastion Top: Armored Searchlight / Sentry Pod
        const podX = -L.towerCenterX;
        const podY = L.towerTopY + 0.16 * S;
        const podBase = markNamedPart(makeMesh(
            'sentry_pod_housing',
            makeRoundedBox(0.76 * S, 0.56 * S, 0.82 * S, 0.06 * S, 2, 2.45),
            matArmor
        ));
        podBase.position.set(podX, podY + 0.26 * S, 0.08 * S);
        const podLens = makeMesh(
            'sentry_pod_lens',
            makeRoundedBox(0.46 * S, 0.24 * S, 0.08 * S, 0.02 * S, 1, 2.5),
            matGlow, false
        );
        podLens.position.set(podX, podY + 0.30 * S, 0.49 * S);
        const podVisor = makeMesh(
            'sentry_pod_visor',
            makeRoundedBox(0.62 * S, 0.10 * S, 0.26 * S, 0.02 * S, 1, 2.5),
            matTrim
        );
        podVisor.position.set(podX, podY + 0.48 * S, 0.46 * S);
        const podGlass = makeMesh(
            'sentry_pod_canopy',
            makeRoundedBox(0.56 * S, 0.14 * S, 0.54 * S, 0.03 * S, 1, 2.5),
            matGlass, false
        );
        podGlass.position.set(podX, podY + 0.54 * S, 0.04 * S);
        animGroup.add(podBase, podLens, podVisor, podGlass);

        // 3. Asymmetric Skinned Faction Banner on Left Bastion Front Face
        const banX = L.towerCenterX - L.towerW * 0.12;
        const banY = L.towerBaseY + L.towerH * 0.56;
        const banZ = L.towerD * 0.5 + 0.16 * S;
        makeStrutBetween(
            'banner_bracket_bar',
            [banX - 0.30 * S, banY, banZ],
            [banX + 0.30 * S, banY, banZ],
            0.028 * S, matSteel, { parent: animGroup, embed: 0.015 * S }
        );
        makeStrutBetween(
            'banner_bracket_arm',
            [banX, banY, banZ],
            [banX, banY, L.towerD * 0.5 - 0.14 * S],
            0.028 * S, matTrim, { parent: animGroup, embed: 0.02 * S }
        );

        const bannerPivot = mountPivotAtLocal('banner_pivot', animGroup, [banX, banY, banZ], {
            role: 'cloth_anchor', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 25], z: [-15, 15] }
        });
        const bannerGeo = makeSubdividedSheet(0.50 * S, 1.24 * S, 0.02 * S, {
            segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.78,
            curveZ: 0.06 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: false
        });
        const bannerRig = bindAutoSkinByAxis('faction_banner', bannerGeo, matBanner, {
            boneCount: 3, bonePrefix: 'banner', axis: 'y', invert: true, pinRoot: true, parent: bannerPivot
        });
        if (bannerRig && bannerRig.mesh) bannerRig.mesh.receiveShadow = false;

        // 4. Grounded Tactical Supply Crate clamped inside right rear plinth corner
        const crateW = 0.56 * S, crateH = 0.44 * S, crateD = 0.56 * S;
        const crateX = -Math.min(L.towerCenterX + L.towerW * 0.24, L.plinthW * 0.5 - crateW * 0.65);
        const crateZ = -(L.plinthD * 0.5 - crateD * 0.72);
        const crate = makeMesh(
            'supply_crate_rear',
            bakeConvexEdgeHighlight(makeRoundedBox(crateW, crateH, crateD, 0.03 * S, 1, 2.5)),
            matBrass
        );
        crate.position.set(crateX, L.plinthH + crateH * 0.5 - 0.015 * S, crateZ);
        crate.rotation.y = 0.18;
        animGroup.add(crate);
    }

    // ---- Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.roadTopY, L.plinthD * 0.5 + 0.15 * S], [0, 0, 0], {
        accepts: ['character_driver', 'character_rider', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [0, L.bridgeTopY + 0.04 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('snap_left', animGroup, [L.gateW * 0.5 + 0.10 * S, L.plinthH, 0], [0, Math.PI * 0.5, 0], {
        accepts: ['prop_small']
    });
    addSocket('snap_right', animGroup, [-(L.gateW * 0.5 + 0.10 * S), L.plinthH, 0], [0, -Math.PI * 0.5, 0], {
        accepts: ['prop_small']
    });
    addSocket('mount_point_1', animGroup, [-L.towerCenterX, L.towerTopY + 0.18 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(bastionRefs.l, { name: 'col_bastion_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(bastionRefs.r, { name: 'col_bastion_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(bridgeCore, { name: 'col_bridge_lintel', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(plinth, { name: 'col_plinth_base', type: 'box', parentNode: animGroup, layer: 'architecture' });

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