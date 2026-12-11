// Asset: racing_pit_garage | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | Twin-Bay Motorsport Pit Garage & Race Control Complex

export const meta = {
    id: 'racing_pit_garage',
    name: 'Motorsport Racing Pit Garage',
    pack: 'racing_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'pit_stop_service', 'night_beacon'],
    sceneTags: ['racing', 'motorsport', 'pit_garage', 'paddock', 'garage', 'track', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'scuderia_red', options: ['scuderia_red', 'apex_cyan', 'gt_carbon_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        roofHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.15, step: 0.05 },
        hasControlTower: { type: 'boolean', group: 'structure', default: true },
        hasPitEquipment: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Scuderia Pit Complex',
            values: { colorway: 'scuderia_red', accentColor: '', roofHeight: 1.0, hasControlTower: true, hasPitEquipment: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Paddock Bay',
            values: { colorway: 'gt_carbon_gold', accentColor: '', roofHeight: 0.88, hasControlTower: false, hasPitEquipment: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Grand Prix Flagship Box',
            values: { colorway: 'scuderia_red', accentColor: '', roofHeight: 1.15, hasControlTower: true, hasPitEquipment: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Endurance Night Pit',
            values: { colorway: 'apex_cyan', accentColor: '#00E5FF', roofHeight: 1.05, hasControlTower: true, hasPitEquipment: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sprint Pit Canopy',
            values: { colorway: 'apex_cyan', accentColor: '#FF9E2C', roofHeight: 0.95, hasControlTower: false, hasPitEquipment: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['apex_circuit_straight_track', 'formula_gt_race_car', 'pit_lane_timing_gantry', 'motorsport_grandstand_bleachers'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeStrutBetween,
        makeLatheProfile, makeCanvasDecal, mountSurfaceDecal, placeOnPlinth,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['scuderia_red', 'apex_cyan', 'gt_carbon_gold'], 'scuderia_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const roofHeight = clamp(options.roofHeight, 0.88, 1.15, 1.0);
    const hasControlTower = options.hasControlTower !== undefined ? Boolean(options.hasControlTower) : true;
    const hasPitEquipment = options.hasPitEquipment !== undefined ? Boolean(options.hasPitEquipment) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, roofHeight, hasControlTower, hasPitEquipment, nightMode, scale: S });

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
        scuderia_red: {
            livery: '#C93B4B',
            wall: '#E2E6EC',
            darkSteel: '#343B46',
            brightMetal: '#C0CAD6',
            stripe: '#F2B705',
            glow: '#FF9E2C',
            teamTitle: 'SCUDERIA APEX'
        },
        apex_cyan: {
            livery: '#1E6FD6',
            wall: '#DCE4EE',
            darkSteel: '#2B3340',
            brightMetal: '#C6D2DE',
            stripe: '#00D4FF',
            glow: '#00E5FF',
            teamTitle: 'APEX VELOCITY'
        },
        gt_carbon_gold: {
            livery: '#2F3642',
            wall: '#D8D4CA',
            darkSteel: '#232830',
            brightMetal: '#D4A24C',
            stripe: '#E0A838',
            glow: '#FFBE42',
            teamTitle: 'GT CARBON WORKS'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.scuderia_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        roofHeight,
        hasControlTower,
        hasPitEquipment,
        apronW: 12.6 * S,
        apronD: 9.2 * S,
        apronH: 0.28 * S,
        floorTopY: 0.34 * S,
        bldgW: 10.8 * S,
        bldgD: 5.6 * S,
        bldgCenterZ: -1.35 * S,
        bldgBackZ: -4.15 * S,
        bldgFrontZ: 1.45 * S,
        bayH: 3.75 * S * roofHeight,
        wallT: 0.42 * S,
        outerPierW: 0.96 * S,
        centerPierW: 0.86 * S,
        pierD: 0.68 * S,
        bayOffsetX: 2.52 * S,
        bayClearW: 3.92 * S,
        roofH: 0.44 * S,
        canopyD: 2.35 * S,
        canopyH: 0.36 * S,
        fasciaH: 0.82 * S,
        towerW: 6.1 * S,
        towerD: 4.35 * S,
        towerH: 2.85 * S * roofHeight,
        towerX: 1.85 * S,
        towerZ: -1.45 * S,
        mastH: 3.65 * S * roofHeight
    });

    const roofBaseY = L.floorTopY + L.bayH - 0.03 * S;
    const roofTopY = roofBaseY + L.roofH;
    const smooth = roleProfile.smoothness || 2.45;

    // ---- Materials (5-Tier PBR Roughness Ladder >= 0.70 spread) ----
    const matApron = makeMat('mat_pit_apron', 'stone_mineral', {
        color: '#2E333B', roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matWall = makeMat('mat_pit_wall', 'stone_mineral', {
        color: pal.wall, roughness: 0.82, metalness: 0.03, microKind: 'stone'
    });
    const matLivery = makeMat('mat_pit_livery', 'primary_surface', {
        color: pal.livery, roughness: 0.36, metalness: 0.14, microKind: 'panel_lines'
    });
    const matDarkSteel = makeMat('mat_pit_dark_steel', 'secondary_trim', {
        color: pal.darkSteel, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.80, microKind: 'metal'
    });
    const matBrightMetal = makeMat('mat_pit_bright_metal', 'metal_hardware', {
        color: pal.brightMetal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matStripe = makeMat('mat_pit_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.46, metalness: 0.06
    });
    const matRubber = makeMat('mat_pit_rubber', 'secondary_trim', {
        color: '#22262D', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_pit_glass', 'glass_clear', {
        color: '#7EC8EA', roughness: 0.12, metalness: 0.22, transparent: true, opacity: 0.56, depthWrite: false
    });
    const matGlow = makeMat('mat_pit_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matFasciaSign = makeCanvasDecal('mat_pit_fascia_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.livery;
        ctx2d.fillRect(0, 0, w, 26);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(0, h - 22, w, 22);
        const sq = 22;
        for (let r = 0; r < 5; r++) {
            for (let c = 0; c < 3; c++) {
                ctx2d.fillStyle = (r + c) % 2 === 0 ? '#F4F7FA' : '#181C22';
                ctx2d.fillRect(16 + c * sq, 38 + r * sq, sq, sq);
                ctx2d.fillRect(w - 16 - (c + 1) * sq, 38 + r * sq, sq, sq);
            }
        }
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(`PIT 01  |  ${pal.teamTitle}  |  PIT 02`, w * 0.5, h * 0.52, w - 180);
    }, {
        width: 512, height: 192, transparent: false,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95
    });

    const matTimingBoard = makeCanvasDecal('mat_pit_timing_board', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#14181F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.stripe;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('P1  1:28.4', w * 0.5, 86, w - 48);
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('BOX LAP 42', w * 0.5, 152, w - 48);
        ctx2d.fillStyle = '#38D678';
        ctx2d.fillRect(42, 188, w - 84, 24);
    }, {
        width: 256, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.scuderia_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pit_livery) matByName.mat_pit_livery.color.set(p.livery);
        if (matByName.mat_pit_wall) matByName.mat_pit_wall.color.set(p.wall);
        if (matByName.mat_pit_dark_steel) matByName.mat_pit_dark_steel.color.set(p.darkSteel);
        if (matByName.mat_pit_bright_metal) matByName.mat_pit_bright_metal.color.set(p.brightMetal);
        if (matByName.mat_pit_stripe) matByName.mat_pit_stripe.color.set(p.stripe);
        if (matByName.mat_pit_glow) {
            matByName.mat_pit_glow.color.set(g);
            setDayEmissive(matByName.mat_pit_glow, g, 0.35);
            setNightEmissive(matByName.mat_pit_glow, g, 1.65);
        }
        if (matByName.mat_pit_fascia_sign) {
            setNightEmissive(matByName.mat_pit_fascia_sign, g, 0.95);
        }
        if (matByName.mat_pit_timing_board) {
            setDayEmissive(matByName.mat_pit_timing_board, g, 0.22);
            setNightEmissive(matByName.mat_pit_timing_board, g, 1.25);
        }
    });

    // ---- 1. Primary Plinth / Pit Lane Apron & Curbs ----
    const apron = markNamedPart(makeMesh('pit_apron_base', makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.08 * S, 2, smooth), matApron));
    apron.position.set(0, L.apronH * 0.5, 0);
    animGroup.add(apron);

    const kerbGeo = makeRoundedBox(0.36 * S, 0.16 * S, L.apronD - 0.36 * S, 0.04 * S, 1, smooth);
    for (const [si, sx] of [-1, 1].entries()) {
        const kerb = makeMesh(`pit_apron_kerb_${si === 0 ? 'r' : 'l'}`, kerbGeo, si === 0 ? matLivery : matWall);
        kerb.position.set(sx * (L.apronW * 0.5 - 0.24 * S), L.apronH + 0.05 * S, 0);
        animGroup.add(kerb);
    }
    kerbGeo.dispose();

    const intFloor = markNamedPart(makeMesh('pit_interior_floor', makeRoundedBox(L.bldgW - 0.18 * S, 0.10 * S, L.bldgD - 0.18 * S, 0.03 * S, 1, smooth), matWall));
    intFloor.position.set(0, L.floorTopY - 0.05 * S, L.bldgCenterZ);
    animGroup.add(intFloor);

    // Raised pit-box stop markings (solid >= 0.018m, no polygonOffset)
    const boxStripeLongGeo = makeRoundedBox(0.14 * S, 0.022 * S, 2.15 * S, 0.008 * S, 1, 2.2);
    const boxStripeFrontGeo = makeRoundedBox(3.15 * S, 0.022 * S, 0.16 * S, 0.008 * S, 1, 2.2);
    for (const [bi, bx] of [-L.bayOffsetX, L.bayOffsetX].entries()) {
        const tag = bi === 0 ? '1' : '2';
        const frontBar = makeMesh(`pit_box_stop_bar_${tag}`, boxStripeFrontGeo, matStripe);
        frontBar.position.set(bx, L.apronH + 0.011 * S, L.bldgFrontZ + 2.45 * S);
        animGroup.add(frontBar);
        for (const [si, sx] of [-1, 1].entries()) {
            const sideBar = makeMesh(`pit_box_guide_${tag}_${si === 0 ? 'r' : 'l'}`, boxStripeLongGeo, matStripe);
            sideBar.position.set(bx + sx * 1.52 * S, L.apronH + 0.011 * S, L.bldgFrontZ + 1.45 * S);
            animGroup.add(sideBar);
        }
    }
    boxStripeLongGeo.dispose();
    boxStripeFrontGeo.dispose();

    // ---- 2. Main Hollow Garage Shell (Back, Side Walls, Divider & Front Piers) ----
    const backWall = markNamedPart(makeMesh('pit_back_wall', bakeConvexEdgeHighlight(makeRoundedBox(L.bldgW, L.bayH, L.wallT, 0.06 * S, 2, smooth)), matWall));
    backWall.position.set(0, L.floorTopY + L.bayH * 0.5 - 0.02 * S, L.bldgBackZ + L.wallT * 0.5);
    animGroup.add(backWall);

    const sideWallLen = L.bldgD - L.wallT - L.pierD + 0.06 * S;
    const sideWallZ = L.bldgBackZ + L.wallT + sideWallLen * 0.5 - 0.03 * S;
    const sideWallGeo = makeRoundedBox(L.wallT, L.bayH, sideWallLen, 0.05 * S, 2, smooth);
    for (const [si, sx] of [-1, 1].entries()) {
        const sw = markNamedPart(makeMesh(`pit_side_wall_${si === 0 ? 'r' : 'l'}`, sideWallGeo, matWall));
        sw.position.set(sx * (L.bldgW * 0.5 - L.wallT * 0.5 - 0.02 * S), L.floorTopY + L.bayH * 0.5 - 0.02 * S, sideWallZ);
        animGroup.add(sw);
    }
    sideWallGeo.dispose();

    const dividerLen = L.bldgD - L.wallT - L.pierD + 0.08 * S;
    const centerDivider = markNamedPart(makeMesh('pit_center_divider', makeRoundedBox(0.28 * S, L.bayH - 0.04 * S, dividerLen, 0.04 * S, 1, smooth), matDarkSteel));
    centerDivider.position.set(0, L.floorTopY + L.bayH * 0.5 - 0.04 * S, sideWallZ);
    animGroup.add(centerDivider);

    const outerPierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.outerPierW, L.bayH, L.pierD, 0.07 * S, 2, smooth));
    for (const [si, sx] of [-1, 1].entries()) {
        const pier = markNamedPart(makeMesh(`pit_pier_${si === 0 ? 'r' : 'l'}`, outerPierGeo, matDarkSteel));
        pier.position.set(sx * (L.bldgW * 0.5 - L.outerPierW * 0.5), L.floorTopY + L.bayH * 0.5 - 0.02 * S, L.bldgFrontZ - L.pierD * 0.5);
        animGroup.add(pier);
    }
    outerPierGeo.dispose();

    const centerPier = markNamedPart(makeMesh('pit_pier_center', bakeConvexEdgeHighlight(makeRoundedBox(L.centerPierW, L.bayH, L.pierD, 0.07 * S, 2, smooth)), matLivery));
    centerPier.position.set(0, L.floorTopY + L.bayH * 0.5 - 0.02 * S, L.bldgFrontZ - L.pierD * 0.5);
    animGroup.add(centerPier);

    // Rolled-up Shutter Drums & Upper Slatted Valances in each Pit Bay
    const drumGeo = makeRoundedBox(L.bayClearW + 0.08 * S, 0.44 * S, 0.44 * S, 0.09 * S, 2, smooth);
    const slatGeo = makeRoundedBox(L.bayClearW + 0.04 * S, 0.48 * S, 0.14 * S, 0.03 * S, 1, smooth);
    const bayLightGeo = makeRoundedBox(2.4 * S, 0.12 * S, 0.34 * S, 0.03 * S, 1, 2.2);
    for (const [bi, bx] of [-L.bayOffsetX, L.bayOffsetX].entries()) {
        const tag = bi === 0 ? '1' : '2';
        const drum = markNamedPart(makeMesh(`pit_shutter_drum_${tag}`, drumGeo, matDarkSteel));
        drum.position.set(bx, roofBaseY - 0.22 * S, L.bldgFrontZ - L.pierD * 0.5);
        animGroup.add(drum);

        const slat = makeMesh(`pit_shutter_valance_${tag}`, slatGeo, matBrightMetal);
        slat.position.set(bx, roofBaseY - 0.54 * S, L.bldgFrontZ - L.pierD * 0.5 + 0.04 * S);
        animGroup.add(slat);

        const bayLight = makeMesh(`pit_bay_ceiling_light_${tag}`, bayLightGeo, matGlow, false);
        bayLight.position.set(bx, roofBaseY - 0.08 * S, L.bldgCenterZ);
        animGroup.add(bayLight);
    }
    drumGeo.dispose();
    slatGeo.dispose();
    bayLightGeo.dispose();

    // Side & Back Structural Pilasters, Clerestory Windows & Livery Trim Bands
    const sidePilGeo = makeRoundedBox(0.24 * S, L.bayH - 0.08 * S, 0.36 * S, 0.04 * S, 1, smooth);
    const sideStripeGeo = makeRoundedBox(0.12 * S, 0.42 * S, sideWallLen - 0.12 * S, 0.03 * S, 1, smooth);
    const sideWinGeo = makeRecessedPanel(0.24 * S, 0.72 * S, 2.4 * S, 0.10 * S, 0.14 * S, 0.02 * S, { upAxis: '+x' });
    const sideWinNegGeo = makeRecessedPanel(0.24 * S, 0.72 * S, 2.4 * S, 0.10 * S, 0.14 * S, 0.02 * S, { upAxis: '-x' });
    for (const [si, sx] of [-1, 1].entries()) {
        const sideTag = si === 0 ? 'r' : 'l';
        const stripe = makeMesh(`pit_side_livery_band_${sideTag}`, sideStripeGeo, matLivery);
        stripe.position.set(sx * (L.bldgW * 0.5 + 0.01 * S), L.floorTopY + L.bayH * 0.42, sideWallZ);
        animGroup.add(stripe);

        const winPanel = makeMesh(`pit_side_clerestory_${sideTag}`, sx > 0 ? sideWinGeo : sideWinNegGeo, matDarkSteel);
        winPanel.position.set(sx * (L.bldgW * 0.5 + 0.04 * S), L.floorTopY + L.bayH * 0.76, sideWallZ);
        animGroup.add(winPanel);

        for (const [pi, pz] of [-2.85 * S, -0.55 * S].entries()) {
            const pil = makeMesh(`pit_side_pilaster_${sideTag}_${pi + 1}`, sidePilGeo, matDarkSteel);
            pil.position.set(sx * (L.bldgW * 0.5 + 0.02 * S), L.floorTopY + L.bayH * 0.5 - 0.04 * S, pz);
            animGroup.add(pil);
        }
    }
    sidePilGeo.dispose();
    sideStripeGeo.dispose();
    sideWinGeo.dispose();
    sideWinNegGeo.dispose();

    const backStripe = makeMesh('pit_back_livery_band', makeRoundedBox(L.bldgW + 0.06 * S, 0.42 * S, 0.12 * S, 0.03 * S, 1, smooth), matLivery);
    backStripe.position.set(0, L.floorTopY + L.bayH * 0.42, L.bldgBackZ - 0.03 * S);
    animGroup.add(backStripe);

    // ---- 3. Back-3/4 Paddock Service Detail (Recessed Door, HVAC Units, Downspouts) ----
    const rearAlcove = markNamedPart(makeMesh('pit_rear_door_alcove', makeRecessedPanel(1.55 * S, 2.25 * S, 0.36 * S, 0.16 * S, 0.24 * S, 0.03 * S, { upAxis: '-z' }), matDarkSteel));
    rearAlcove.position.set(-2.45 * S, L.floorTopY + 1.12 * S, L.bldgBackZ - 0.08 * S);
    animGroup.add(rearAlcove);

    const rearDoorLeaf = makeMesh('pit_rear_door_leaf', makeRoundedBox(1.12 * S, 1.92 * S, 0.10 * S, 0.02 * S, 1, 2.2), matBrightMetal);
    rearDoorLeaf.position.set(-2.45 * S, L.floorTopY + 1.06 * S, L.bldgBackZ - 0.04 * S);
    animGroup.add(rearDoorLeaf);

    const hvacGeo = makeRoundedBox(1.15 * S, 0.88 * S, 0.56 * S, 0.06 * S, 1, smooth);
    const grilleGeo = makeRoundedBox(0.76 * S, 0.56 * S, 0.08 * S, 0.02 * S, 1, 2.2);
    for (const [hi, hx] of [1.45 * S, 3.05 * S].entries()) {
        const box = makeMesh(`pit_rear_hvac_${hi + 1}`, hvacGeo, matBrightMetal);
        box.position.set(hx, L.apronH + 0.44 * S, L.bldgBackZ - 0.26 * S);
        animGroup.add(box);
        const gr = makeMesh(`pit_rear_hvac_grille_${hi + 1}`, grilleGeo, matDarkSteel);
        gr.position.set(hx, L.apronH + 0.46 * S, L.bldgBackZ - 0.55 * S);
        animGroup.add(gr);
    }
    hvacGeo.dispose();
    grilleGeo.dispose();

    for (const [di, dx] of [-L.bldgW * 0.46, L.bldgW * 0.46].entries()) {
        makeStrutBetween(
            `pit_rear_downspout_${di === 0 ? 'r' : 'l'}`,
            [dx, L.apronH + 0.04 * S, L.bldgBackZ - 0.08 * S],
            [dx, roofBaseY + 0.12 * S, L.bldgBackZ - 0.08 * S],
            0.075 * S,
            matDarkSteel,
            { embed: 0.04 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // ---- 4. Main Roof Deck, Parapet Coping & Cantilevered Pit Canopy ----
    const mainRoof = markNamedPart(makeMesh('pit_main_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.bldgW + 0.34 * S, L.roofH, L.bldgD + 0.34 * S, 0.08 * S, 2, smooth)), matDarkSteel));
    mainRoof.position.set(0, roofBaseY + L.roofH * 0.5, L.bldgCenterZ);
    animGroup.add(mainRoof);

    const parapetSideGeo = makeRoundedBox(0.24 * S, 0.26 * S, L.bldgD + 0.12 * S, 0.04 * S, 1, smooth);
    for (const [si, sx] of [-1, 1].entries()) {
        const ps = makeMesh(`pit_roof_parapet_${si === 0 ? 'r' : 'l'}`, parapetSideGeo, matBrightMetal);
        ps.position.set(sx * (L.bldgW * 0.5 + 0.02 * S), roofTopY + 0.10 * S, L.bldgCenterZ);
        animGroup.add(ps);
    }
    parapetSideGeo.dispose();

    const parapetBack = makeMesh('pit_roof_parapet_back', makeRoundedBox(L.bldgW - 0.24 * S, 0.26 * S, 0.24 * S, 0.04 * S, 1, smooth), matBrightMetal);
    parapetBack.position.set(0, roofTopY + 0.10 * S, L.bldgBackZ - 0.02 * S);
    animGroup.add(parapetBack);

    const canopyZ = L.bldgFrontZ + L.canopyD * 0.5 + 0.02 * S;
    const canopyDeck = markNamedPart(makeMesh('pit_canopy_deck', makeRoundedBox(L.bldgW + 0.48 * S, L.canopyH, L.canopyD, 0.07 * S, 2, smooth), matDarkSteel));
    canopyDeck.position.set(0, roofBaseY + L.canopyH * 0.5 + 0.04 * S, canopyZ);
    animGroup.add(canopyDeck);

    const canopyFascia = markNamedPart(makeMesh('pit_canopy_fascia', bakeConvexEdgeHighlight(makeRoundedBox(L.bldgW + 0.64 * S, L.fasciaH, 0.32 * S, 0.07 * S, 2, smooth)), matLivery));
    canopyFascia.position.set(0, roofBaseY + L.fasciaH * 0.5 - 0.04 * S, L.bldgFrontZ + L.canopyD + 0.12 * S);
    animGroup.add(canopyFascia);

    mountSurfaceDecal('pit_fascia_sign_decal', canopyFascia, matFasciaSign, [L.bldgW * 0.86, L.fasciaH * 0.78], {
        face: '+z', surfaceOffset: 0.018 * S, parent: animGroup
    });

    // Angled Steel Tension Struts supporting the Cantilever Canopy
    for (const [si, sx] of [-4.45 * S, 0, 4.45 * S].entries()) {
        makeStrutBetween(
            `pit_canopy_strut_${si + 1}`,
            [sx, roofBaseY - 0.85 * S, L.bldgFrontZ - 0.08 * S],
            [sx, roofBaseY + 0.08 * S, L.bldgFrontZ + L.canopyD * 0.78],
            0.095 * S,
            matBrightMetal,
            { embed: 0.05 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // Rooftop Skylights & Low-Profile Condenser (top-down polish across all presets)
    const skyGeo = makeRoundedBox(2.2 * S, 0.24 * S, 1.45 * S, 0.05 * S, 1, smooth);
    const skyGlassGeo = makeRoundedBox(1.88 * S, 0.08 * S, 1.15 * S, 0.02 * S, 1, 2.2);
    for (const [si, sx] of [-3.35 * S, -0.95 * S].entries()) {
        const frame = makeMesh(`pit_roof_skylight_${si + 1}`, skyGeo, matDarkSteel);
        frame.position.set(sx, roofTopY + 0.10 * S, L.bldgCenterZ + 0.35 * S);
        animGroup.add(frame);
        const glass = makeMesh(`pit_roof_skylight_glass_${si + 1}`, skyGlassGeo, matGlass, false);
        glass.position.set(sx, roofTopY + 0.22 * S, L.bldgCenterZ + 0.35 * S);
        animGroup.add(glass);
    }
    skyGeo.dispose();
    skyGlassGeo.dispose();

    const roofUnit = makeMesh('pit_roof_vent_unit', makeRoundedBox(1.45 * S, 0.62 * S, 1.15 * S, 0.06 * S, 1, smooth), matBrightMetal);
    roofUnit.position.set(-3.45 * S, roofTopY + 0.29 * S, L.bldgBackZ + 1.15 * S);
    animGroup.add(roofUnit);

    // ---- 5. Optional Upper Race Control Tower & VIP Terrace (hasControlTower) ----
    let roofMountY = roofTopY + 0.45 * S;
    if (L.hasControlTower) {
        const towerBaseY = roofTopY - 0.04 * S;
        const towerBody = markNamedPart(makeMesh('pit_control_tower_body', bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.10 * S, 2, smooth, 0.96)), matWall));
        towerBody.position.set(L.towerX, towerBaseY + L.towerH * 0.5, L.towerZ);
        animGroup.add(towerBody);

        const towerBand = makeMesh('pit_control_tower_band', makeRoundedBox(L.towerW + 0.12 * S, 0.36 * S, L.towerD + 0.12 * S, 0.05 * S, 1, smooth), matLivery);
        towerBand.position.set(L.towerX, towerBaseY + 0.32 * S, L.towerZ);
        animGroup.add(towerBand);

        const obsWindowFrame = markNamedPart(makeMesh('pit_control_obs_frame', makeRecessedPanel(L.towerW * 0.84, L.towerH * 0.48, 0.32 * S, 0.16 * S, 0.22 * S, 0.04 * S), matDarkSteel));
        obsWindowFrame.position.set(L.towerX, towerBaseY + L.towerH * 0.58, L.towerZ + L.towerD * 0.5 + 0.04 * S);
        animGroup.add(obsWindowFrame);

        const obsGlass = makeMesh('pit_control_obs_glass', makeRoundedBox(L.towerW * 0.76, L.towerH * 0.38, 0.08 * S, 0.02 * S, 1, 2.2), matGlass, false);
        obsGlass.position.set(L.towerX, towerBaseY + L.towerH * 0.58, L.towerZ + L.towerD * 0.5 + 0.08 * S);
        animGroup.add(obsGlass);

        const obsConsoleGlow = makeMesh('pit_control_console_glow', makeRoundedBox(L.towerW * 0.58, 0.16 * S, 0.18 * S, 0.03 * S, 1, 2.2), matGlow, false);
        obsConsoleGlow.position.set(L.towerX, towerBaseY + L.towerH * 0.46, L.towerZ + L.towerD * 0.5 - 0.04 * S);
        animGroup.add(obsConsoleGlow);

        const towerRoofY = towerBaseY + L.towerH;
        const towerRoof = markNamedPart(makeMesh('pit_control_tower_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.towerW + 0.62 * S, 0.38 * S, L.towerD + 0.72 * S, 0.08 * S, 2, smooth)), matDarkSteel));
        towerRoof.position.set(L.towerX, towerRoofY + 0.15 * S, L.towerZ + 0.14 * S);
        animGroup.add(towerRoof);

        // Race Control Timing Screen mounted on left side of tower front
        const timingHousing = makeMesh('pit_timing_screen_housing', makeRoundedBox(1.42 * S, 1.38 * S, 0.24 * S, 0.05 * S, 1, smooth), matDarkSteel);
        timingHousing.position.set(-2.15 * S, towerBaseY + 1.05 * S, L.bldgFrontZ - 0.25 * S);
        animGroup.add(timingHousing);

        mountSurfaceDecal('pit_timing_board_decal', timingHousing, matTimingBoard, [1.18 * S, 1.14 * S], {
            face: '+z', surfaceOffset: 0.015 * S, parent: animGroup
        });

        makeStrutBetween(
            'pit_timing_post_l',
            [-2.58 * S, roofTopY - 0.02 * S, L.bldgFrontZ - 0.25 * S],
            [-2.58 * S, towerBaseY + 0.48 * S, L.bldgFrontZ - 0.25 * S],
            0.07 * S,
            matBrightMetal,
            { embed: 0.04 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            'pit_timing_post_r',
            [-1.72 * S, roofTopY - 0.02 * S, L.bldgFrontZ - 0.25 * S],
            [-1.72 * S, towerBaseY + 0.48 * S, L.bldgFrontZ - 0.25 * S],
            0.07 * S,
            matBrightMetal,
            { embed: 0.04 * S, radialSeg: 8, parent: animGroup }
        );

        // Rooftop VIP Terrace Balustrade (left terrace, bridged by vertical balusters)
        const railY = roofTopY + 0.92 * S;
        const railFront = makeMesh('pit_terrace_rail_front', makeRoundedBox(3.75 * S, 0.09 * S, 0.09 * S, 0.02 * S, 1, 2.2), matBrightMetal);
        railFront.position.set(-3.15 * S, railY, L.bldgFrontZ - 0.25 * S);
        animGroup.add(railFront);

        const railSide = makeMesh('pit_terrace_rail_side', makeRoundedBox(0.09 * S, 0.09 * S, 4.75 * S, 0.02 * S, 1, 2.2), matBrightMetal);
        railSide.position.set(-4.98 * S, railY - 0.04 * S, L.bldgCenterZ - 0.12 * S);
        animGroup.add(railSide);

        const postGeo = makeRoundedBox(0.11 * S, 0.94 * S, 0.11 * S, 0.02 * S, 1, 2.2);
        for (const [pi, px, pz] of [
            [1, -4.98 * S, L.bldgFrontZ - 0.25 * S],
            [2, -3.15 * S, L.bldgFrontZ - 0.25 * S],
            [3, -1.32 * S, L.bldgFrontZ - 0.25 * S],
            [4, -4.98 * S, L.bldgCenterZ],
            [5, -4.98 * S, L.bldgBackZ + 0.35 * S]
        ]) {
            const p = makeMesh(`pit_terrace_post_${pi}`, postGeo, matDarkSteel);
            p.position.set(px, roofTopY + 0.46 * S, pz);
            animGroup.add(p);
        }
        postGeo.dispose();

        // Asymmetric Telemetry Mast, Radar Dish & Aviation Beacon (Hero Asymmetry)
        const mastX = L.towerX + L.towerW * 0.36;
        const mastZ = L.towerZ - L.towerD * 0.24;
        const mastBaseY = towerRoofY + 0.32 * S;
        const mastPlinth = makeMesh('pit_telemetry_mast_base', makeRoundedBox(0.76 * S, 0.34 * S, 0.76 * S, 0.06 * S, 1, smooth), matDarkSteel);
        mastPlinth.position.set(mastX, mastBaseY + 0.12 * S, mastZ);
        animGroup.add(mastPlinth);

        const rMast = 0.11 * S;
        makeStrutBetween(
            'pit_telemetry_mast_pole',
            [mastX, mastBaseY + 0.16 * S, mastZ],
            [mastX, mastBaseY + L.mastH, mastZ],
            [rMast, rMast * 0.55],
            matBrightMetal,
            { embed: 0.06 * S, radialSeg: 8, parent: animGroup }
        );

        const dishGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0.03 * S], [0.46 * S, 0.14 * S], [0.54 * S, 0.24 * S],
            [0.48 * S, 0.26 * S], [0.20 * S, 0.09 * S], [0, 0.06 * S]
        ], 12);
        const dish = markNamedPart(makeMesh('pit_telemetry_dish', dishGeo, matWall));
        dish.position.set(mastX + 0.16 * S, mastBaseY + L.mastH * 0.62, mastZ + 0.18 * S);
        dish.rotation.set(0.95, 0.42, 0);
        animGroup.add(dish);
        dishGeo.dispose();

        const rBeacon = 0.20 * S;
        const beacon = markNamedPart(makeMesh('pit_tower_beacon', new THREE.SphereGeometry(rBeacon, 10, 8), matGlow, false));
        beacon.position.set(mastX, mastBaseY + L.mastH + rBeacon * 0.65, mastZ);
        animGroup.add(beacon);

        roofMountY = mastBaseY + L.mastH + 0.45 * S;
    }

    // ---- 6. Optional Pit-Lane Equipment, Tire Stacks, Tool Chests & Floodlights (hasPitEquipment) ----
    if (L.hasPitEquipment) {
        // Low-poly slick tire stacks (lean Torus segments for tight tri budget)
        const rTire = 0.34 * S;
        const tireGeo = new THREE.TorusGeometry(rTire, 0.13 * S, 7, 12);
        tireGeo.rotateX(Math.PI * 0.5);
        const rimGeo = new THREE.CylinderGeometry(rTire * 0.58, rTire * 0.58, 0.22 * S, 8);
        for (const [si, sx, sz] of [[1, -4.35 * S, L.bldgFrontZ + 0.58 * S], [2, 4.35 * S, L.bldgFrontZ + 0.58 * S]]) {
            for (let ti = 0; ti < 3; ti++) {
                const ty = L.apronH + 0.12 * S + ti * 0.25 * S;
                const tire = makeMesh(`pit_tire_stack_${si}_${ti + 1}`, tireGeo, matRubber);
                tire.position.set(sx, ty, sz);
                animGroup.add(tire);
            }
            const rim = makeMesh(`pit_tire_rim_${si}`, rimGeo, matBrightMetal);
            rim.position.set(sx, L.apronH + 0.62 * S, sz);
            animGroup.add(rim);
        }
        tireGeo.dispose();
        rimGeo.dispose();

        // Mechanic Rolling Tool Chests inside both bays
        const chestGeo = makeRecessedPanel(1.32 * S, 1.04 * S, 0.68 * S, 0.12 * S, 0.10 * S, 0.03 * S);
        const chestTopGeo = makeRoundedBox(1.38 * S, 0.08 * S, 0.74 * S, 0.02 * S, 1, 2.2);
        for (const [ci, cx] of [-L.bayOffsetX - 1.05 * S, L.bayOffsetX + 1.05 * S].entries()) {
            const chest = markNamedPart(makeMesh(`pit_tool_chest_${ci + 1}`, chestGeo, matLivery));
            chest.position.set(cx, L.floorTopY + 0.50 * S, L.bldgBackZ + 0.92 * S);
            animGroup.add(chest);
            const cTop = makeMesh(`pit_tool_chest_top_${ci + 1}`, chestTopGeo, matDarkSteel);
            cTop.position.set(cx, L.floorTopY + 1.04 * S, L.bldgBackZ + 0.92 * S);
            animGroup.add(cTop);
        }
        chestGeo.dispose();
        chestTopGeo.dispose();

        // Nitrogen Air Bottle Tanks inside bays
        const rTank = 0.18 * S;
        const tankGeo = makeLatheProfile([
            [0, 0], [rTank, 0], [rTank, 1.05 * S], [rTank * 0.75, 1.24 * S],
            [rTank * 0.35, 1.32 * S], [rTank * 0.35, 1.44 * S], [0, 1.44 * S]
        ], 10);
        for (const [ni, nx] of [-0.62 * S, 0.62 * S].entries()) {
            const tank = makeMesh(`pit_air_tank_${ni + 1}`, tankGeo, matStripe);
            tank.position.set(nx, L.floorTopY - 0.02 * S, L.bldgBackZ + 0.84 * S);
            animGroup.add(tank);
        }
        tankGeo.dispose();

        // Overhead Pit-Lane Floodlights mounted cleanly under canopy lip
        const lampHousingGeo = makeRoundedBox(0.58 * S, 0.22 * S, 0.38 * S, 0.04 * S, 1, smooth);
        const lampLensGeo = makeRoundedBox(0.46 * S, 0.06 * S, 0.26 * S, 0.015 * S, 1, 2.2);
        for (const [li, lx] of [-3.65 * S, -1.35 * S, 1.35 * S, 3.65 * S].entries()) {
            const lz = L.bldgFrontZ + L.canopyD - 0.32 * S;
            const housing = makeMesh(`pit_floodlight_housing_${li + 1}`, lampHousingGeo, matDarkSteel);
            housing.position.set(lx, roofBaseY - 0.04 * S, lz);
            housing.rotation.x = 0.24;
            animGroup.add(housing);

            const lens = makeMesh(`pit_floodlight_lens_${li + 1}`, lampLensGeo, matGlow, false);
            lens.position.set(lx, roofBaseY - 0.14 * S, lz + 0.03 * S);
            lens.rotation.x = 0.24;
            animGroup.add(lens);
        }
        lampHousingGeo.dispose();
        lampLensGeo.dispose();

        // Overhead Pneumatic Wheel-Gun Booms bridged from canopy underside
        for (const [bi, bx] of [-L.bayOffsetX, L.bayOffsetX].entries()) {
            makeStrutBetween(
                `pit_air_boom_${bi + 1}`,
                [bx, roofBaseY + 0.06 * S, L.bldgFrontZ + 0.35 * S],
                [bx, roofBaseY - 0.45 * S, L.bldgFrontZ + 2.05 * S],
                0.055 * S,
                matStripe,
                { embed: 0.05 * S, radialSeg: 8, parent: animGroup }
            );
        }
    }

    // ---- 7. Standard Building Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.apronH, L.bldgFrontZ + 2.2 * S], [0, 0, 0], { accepts: ['character_driver', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofMountY, L.bldgCenterZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('pit_bay_1', animGroup, [-L.bayOffsetX, L.floorTopY, L.bldgFrontZ + 1.25 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });
    addSocket('pit_bay_2', animGroup, [L.bayOffsetX, L.floorTopY, L.bldgFrontZ + 1.25 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    addCollider({
        name: 'col_pit_apron',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.apronH * 0.5, 0],
        halfExtents: [L.apronW * 0.5, L.apronH * 0.5, L.apronD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pit_garage_main',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.floorTopY + (L.bayH + L.roofH) * 0.5, L.bldgCenterZ],
        halfExtents: [L.bldgW * 0.5 + 0.16 * S, (L.bayH + L.roofH) * 0.5, L.bldgD * 0.5 + 0.16 * S],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pit_canopy',
        type: 'box',
        parentNode: animGroup,
        center: [0, roofBaseY + L.fasciaH * 0.5, canopyZ],
        halfExtents: [L.bldgW * 0.5 + 0.32 * S, L.fasciaH * 0.5, L.canopyD * 0.5 + 0.14 * S],
        layer: 'architecture'
    });
    if (L.hasControlTower) {
        addCollider({
            name: 'col_pit_control_tower',
            type: 'box',
            parentNode: animGroup,
            center: [L.towerX, roofTopY + L.towerH * 0.5, L.towerZ],
            halfExtents: [L.towerW * 0.5 + 0.15 * S, L.towerH * 0.5 + 0.18 * S, L.towerD * 0.5 + 0.15 * S],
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