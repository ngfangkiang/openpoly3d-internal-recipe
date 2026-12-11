// Asset: modular_vault_wall_thick | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.0m grid-locked thick reinforced vault wall (0.48-0.76m) with 3-tier dado/shaft/cornice,
// front/back recessed blast bays, switchable buttress/coffer ribs, optional armored conduit & status beacon.

export const meta = {
    id: 'modular_vault_wall_thick',
    name: 'Modular Vault Wall Thick',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'heavy_cover', 'vault_bulkhead'],
    sceneTags: ['vault', 'wall', 'modular', 'bunker', 'thick', 'reinforced', 'industrial', 'security'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bunker_concrete', options: ['bunker_concrete', 'titanium_vault', 'brass_reserve'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        wallThickness: { type: 'number', group: 'proportion', default: 0.60, min: 0.48, max: 0.76, step: 0.04 },
        hasConduitCage: { type: 'boolean', group: 'structure', default: true },
        armorRibStyle: { type: 'select', group: 'structure', default: 'buttressed', options: ['buttressed', 'coffered', 'smooth_slab'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Reinforced Bunker Vault',
            values: { colorway: 'bunker_concrete', accentColor: '', wallHeight: 3.0, wallThickness: 0.60, hasConduitCage: true, armorRibStyle: 'buttressed', nightMode: false }
        },
        compact_min: {
            label: 'Low Smooth Slab',
            values: { colorway: 'bunker_concrete', accentColor: '', wallHeight: 2.6, wallThickness: 0.48, hasConduitCage: false, armorRibStyle: 'smooth_slab', nightMode: false }
        },
        grand_max: {
            label: 'Heavy Coffered Bastion',
            values: { colorway: 'titanium_vault', accentColor: '', wallHeight: 3.4, wallThickness: 0.76, hasConduitCage: true, armorRibStyle: 'coffered', nightMode: false }
        },
        night_or_state: {
            label: 'Lockdown Alert Night',
            values: { colorway: 'titanium_vault', accentColor: '#FF3B4E', wallHeight: 3.0, wallThickness: 0.64, hasConduitCage: true, armorRibStyle: 'buttressed', nightMode: true }
        },
        alt_silhouette: {
            label: 'Gold Reserve Bulkhead',
            values: { colorway: 'brass_reserve', accentColor: '#FFB830', wallHeight: 3.2, wallThickness: 0.68, hasConduitCage: false, armorRibStyle: 'coffered', nightMode: false }
        }
    },
    relatedAssets: ['modular_vault_blast_door', 'modular_vault_corner_pillar', 'modular_vault_floor_grate', 'security_keypad_terminal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeTaperedTube, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bunker_concrete', 'titanium_vault', 'brass_reserve'], 'bunker_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const wallThickness = clamp(options.wallThickness, 0.48, 0.76, 0.60);
    const hasConduitCage = options.hasConduitCage !== undefined ? Boolean(options.hasConduitCage) : true;
    const armorRibStyle = pick(options.armorRibStyle, ['buttressed', 'coffered', 'smooth_slab'], 'buttressed');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, wallThickness, hasConduitCage, armorRibStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        bunker_concrete: {
            primary: '#78808A',
            darkConcrete: '#505761',
            armor: '#3F4752',
            hardware: '#B4C0CC',
            stripe: '#E0A42B',
            beacon: '#00E5FF',
            stencilBg: '#343B44'
        },
        titanium_vault: {
            primary: '#64707D',
            darkConcrete: '#3C4550',
            armor: '#2D353F',
            hardware: '#C6D2DE',
            stripe: '#D9534F',
            beacon: '#FF3B4E',
            stencilBg: '#252C34'
        },
        brass_reserve: {
            primary: '#6E6C68',
            darkConcrete: '#484744',
            armor: '#36393F',
            hardware: '#D4A24C',
            stripe: '#D4A24C',
            beacon: '#FFB830',
            stencilBg: '#2C2E33'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.bunker_concrete;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: wallThickness,
        dadoH: 0.48,
        corniceH: 0.28,
        shaftH: wallHeight - 0.76,
        bayW: 1.24,
        bayH: Math.max(1.26, wallHeight - 1.04),
        bayCenterY: 0.48 + (wallHeight - 0.76) * 0.5,
        halfD: wallThickness * 0.5,
        inboardMaxX: 0.96,
        conduitX: -0.78,
        rConduit: 0.032,
        rBolt: 0.022
    });

    const matConcrete = makeMat('mat_vault_concrete', 'stone_mineral', {
        color: pal.primary,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matDarkConcrete = makeMat('mat_vault_trim_stone', 'stone_mineral', {
        color: pal.darkConcrete,
        roughness: 0.84,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matArmor = makeMat('mat_vault_armor', 'secondary_trim', {
        color: pal.armor,
        roughness: 0.38,
        metalness: 0.48,
        hdrMetalness: 0.82,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matHardware = makeMat('mat_vault_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microTexture: true,
        microKind: 'metal'
    });
    const matStripe = makeMat('mat_vault_stripe', 'cloth_accent', {
        color: pal.stripe,
        roughness: 0.46,
        metalness: 0.06
    });
    const matGlass = makeMat('mat_vault_glass', 'glass_clear', {
        color: '#9EE2FF',
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.42,
        depthWrite: false
    });
    const matBeacon = makeMat('mat_vault_beacon', 'emissive_core', {
        color: beaconHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: beaconHex,
        emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: beaconHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: beaconHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const decalFrontMat = makeCanvasDecal('mat_vault_decal_front', (ctx, w, h) => {
        ctx.fillStyle = pal.stencilBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = pal.stripe;
        for (let i = -h; i < w + h; i += 44) {
            ctx.beginPath();
            ctx.moveTo(i, h - 52);
            ctx.lineTo(i + 22, h - 52);
            ctx.lineTo(i + 4, h - 18);
            ctx.lineTo(i - 18, h - 18);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('VAULT SEC-04', w * 0.5, 92, w - 56);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 28px monospace';
        ctx.fillText('CLASS-V REINFORCED BULKHEAD', w * 0.5, 146, w - 56);
    }, { width: 512, height: 224, roughness: 0.54, metalness: 0.12, transparent: false });

    const decalBackMat = makeCanvasDecal('mat_vault_decal_back', (ctx, w, h) => {
        ctx.fillStyle = pal.stencilBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9BA7B4';
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SERVICE BAY B', w * 0.5, 86, w - 56);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 26px monospace';
        ctx.fillText('PRESSURE SEAL // DO NOT BREACH', w * 0.5, 142, w - 56);
    }, { width: 512, height: 200, roughness: 0.58, metalness: 0.10, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bunker_concrete;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_vault_concrete) matByName.mat_vault_concrete.color.set(p.primary);
        if (matByName.mat_vault_trim_stone) matByName.mat_vault_trim_stone.color.set(p.darkConcrete);
        if (matByName.mat_vault_armor) matByName.mat_vault_armor.color.set(p.armor);
        if (matByName.mat_vault_hardware) matByName.mat_vault_hardware.color.set(p.hardware);
        if (matByName.mat_vault_stripe) matByName.mat_vault_stripe.color.set(p.stripe);
        if (matByName.mat_vault_beacon) {
            matByName.mat_vault_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_vault_beacon, bHex, 0.32);
            setNightEmissive(matByName.mat_vault_beacon, bHex, 1.65);
        }
    });

    // ---- 1. Primary 3-Tier 2.000m Grid-Locked Masonry Core (Flat X Mating Faces) ----
    const dadoPlinth = markNamedPart(makeMesh(
        'wall_dado_plinth',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.08, 0.016, { segments: 2, smoothness: 2.5, flatAxes: ['x'] }),
        matDarkConcrete
    ));
    dadoPlinth.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoPlinth);

    const wallCore = markNamedPart(makeMesh(
        'wall_core_main',
        makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matConcrete
    ));
    wallCore.position.set(0, L.dadoH + L.shaftH * 0.5, 0);
    animGroup.add(wallCore);

    const corniceCap = markNamedPart(makeMesh(
        'wall_cornice_cap',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.10, 0.018, { segments: 2, smoothness: 2.5, flatAxes: ['x'] }),
        matDarkConcrete
    ));
    corniceCap.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceCap);

    // ---- 2. Secondary Kickplates, Cornice Rails & Top-Down Crane/Tie-Beam Hardware ----
    const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.94, 0.16, 0.028, 0.008, 1, 2.6));
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.94, 0.09, 0.032, 0.008, 1, 2.6));
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const kick = makeMesh(`dado_kickplate_${tag}`, kickGeo, matArmor);
        kick.position.set(0, 0.12, sgn * (L.halfD + 0.044));
        animGroup.add(kick);

        const rail = makeMesh(`cornice_crown_rail_${tag}`, railGeo, matArmor);
        rail.position.set(0, L.wallH - L.corniceH * 0.5, sgn * (L.halfD + 0.056));
        animGroup.add(rail);
    }
    kickGeo.dispose();
    railGeo.dispose();

    const topChannel = markNamedPart(makeMesh(
        'top_seam_channel',
        makeRecessedPanel(1.90, 0.042, L.wallD * 0.56, 0.07, 0.024, 0.006, { face: '+y' }),
        matArmor
    ));
    topChannel.position.set(0, L.wallH + 0.012, 0);
    animGroup.add(topChannel);

    const lugPts = [[-0.08, 0], [0.08, 0], [0.055, 0.11], [-0.055, 0.11]];
    const lugHole = [[-0.026, 0.042], [0.026, 0.042], [0.026, 0.082], [-0.026, 0.082]];
    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lugPts, 0.048, 0.008, { axis: 'z', cornerRadius: 0.012, holes: [lugHole] }));
    const topPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30, 0.026, L.wallD * 0.42, 0.006, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lug = makeMesh(`top_lifting_lug_${tag}`, lugGeo, matHardware);
        lug.position.set(sgn * 0.68, L.wallH - 0.014, 0);
        animGroup.add(lug);

        const plate = makeMesh(`top_tie_plate_${tag}`, topPlateGeo, matArmor);
        plate.position.set(sgn * 0.68, L.wallH + 0.006, 0);
        animGroup.add(plate);
    }
    lugGeo.dispose();
    topPlateGeo.dispose();

    // ---- 3. Front & Back Recessed Blast Bays + Center Stencil Plates ----
    const frontBayDepth = 0.084;
    const frontBay = markNamedPart(makeMesh(
        'front_vault_bay',
        makeRecessedPanel(L.bayW, L.bayH, frontBayDepth, 0.095, 0.052, 0.012, { face: '+z' }),
        matArmor
    ));
    frontBay.position.set(0, L.bayCenterY, L.halfD + frontBayDepth * 0.5 - 0.008);
    animGroup.add(frontBay);

    const backBayDepth = 0.078;
    const backBay = markNamedPart(makeMesh(
        'back_service_bay',
        makeRecessedPanel(L.bayW, L.bayH, backBayDepth, 0.095, 0.046, 0.012, { face: '-z' }),
        matArmor
    ));
    backBay.position.set(0, L.bayCenterY, -(L.halfD + backBayDepth * 0.5 - 0.008));
    animGroup.add(backBay);

    const frontPlate = markNamedPart(makeMesh(
        'center_armor_plate_f',
        bakeConvexEdgeHighlight(makeRoundedBox(0.92, 0.42, 0.036, 0.008, 1, 2.6)),
        matDarkConcrete
    ));
    frontPlate.position.set(0, L.bayCenterY + L.bayH * 0.16, L.halfD + 0.044);
    animGroup.add(frontPlate);

    const backPlate = markNamedPart(makeMesh(
        'center_armor_plate_b',
        bakeConvexEdgeHighlight(makeRoundedBox(0.90, 0.38, 0.034, 0.008, 1, 2.6)),
        matDarkConcrete
    ));
    backPlate.position.set(0, L.bayCenterY + L.bayH * 0.18, -(L.halfD + 0.042));
    animGroup.add(backPlate);

    mountSurfaceDecal('vault_stencil_front', frontPlate, decalFrontMat, [0.82, 0.34], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    mountSurfaceDecal('vault_stencil_back', backPlate, decalBackMat, [0.80, 0.30], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // ---- 4. Corner Anchor Gussets & Chunky Hex Anchor Bolts (All Presets) ----
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.22, 0.036, 0.008, 1, 2.6));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.028, 6);
    boltGeo.rotateX(Math.PI * 0.5);

    const gussetCoords = [
        [-0.82, L.dadoH + 0.16, 1, 'fl'],
        [0.82, L.dadoH + 0.16, 1, 'fr'],
        [-0.82, L.dadoH + 0.16, -1, 'bl'],
        [0.82, L.dadoH + 0.16, -1, 'br']
    ];
    for (const [gx, gy, gzSgn, gtag] of gussetCoords) {
        const gMesh = makeMesh(`anchor_gusset_${gtag}`, gussetGeo, matArmor);
        gMesh.position.set(gx, gy, gzSgn * (L.halfD + 0.012));
        animGroup.add(gMesh);

        const bMesh = makeMesh(`anchor_bolt_${gtag}`, boltGeo, matHardware);
        bMesh.position.set(gx, gy, gzSgn * (L.halfD + 0.034));
        animGroup.add(bMesh);
    }

    for (const [bi, bx] of [[1, -0.52], [2, 0.52]]) {
        const bTopF = makeMesh(`cornice_bolt_f_${bi}`, boltGeo, matHardware);
        bTopF.position.set(bx, L.wallH - L.corniceH * 0.5, L.halfD + 0.072);
        const bTopB = makeMesh(`cornice_bolt_b_${bi}`, boltGeo, matHardware);
        bTopB.position.set(bx, L.wallH - L.corniceH * 0.5, -(L.halfD + 0.072));
        animGroup.add(bTopF, bTopB);
    }
    gussetGeo.dispose();

    // ---- 5. Structure Knob: armorRibStyle ('buttressed' | 'coffered' | 'smooth_slab') ----
    if (armorRibStyle === 'buttressed') {
        const ribH = L.shaftH - 0.06;
        const buttressPts = [[0, 0], [0.11, 0], [0.065, ribH], [0, ribH]];
        const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.13, 0.010, { axis: 'x', cornerRadius: 0.012 }));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const ribF = markNamedPart(makeMesh(`blast_buttress_f_${tag}`, buttressGeo, matArmor));
            ribF.position.set(sgn * 0.78, L.dadoH + 0.03, L.halfD - 0.015);
            animGroup.add(ribF);

            const ribB = makeMesh(`blast_buttress_b_${tag}`, buttressGeo, matArmor);
            ribB.rotation.y = Math.PI;
            ribB.position.set(sgn * 0.78, L.dadoH + 0.03, -(L.halfD - 0.015));
            animGroup.add(ribB);
        }
        buttressGeo.dispose();

        const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.06, 0.085, 0.044, 0.008, 1, 2.6));
        const stripeGeo = makeRoundedBox(1.00, 0.034, 0.022, 0.004, 1, 2.6);
        for (const [ri, ry] of [[1, L.bayCenterY - L.bayH * 0.16], [2, L.bayCenterY - L.bayH * 0.34]]) {
            const barF = makeMesh(`blast_tiebar_f_${ri}`, barGeo, matHardware);
            barF.position.set(0, ry, L.halfD + 0.056);
            animGroup.add(barF);
        }
        const hazardBar = makeMesh('hazard_trim_bar_f', stripeGeo, matStripe);
        hazardBar.position.set(0, L.dadoH + 0.048, L.halfD + 0.044);
        animGroup.add(hazardBar);
        barGeo.dispose();
        stripeGeo.dispose();
    } else if (armorRibStyle === 'coffered') {
        const cofferGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.36, 0.046, 0.010, 2, 2.5));
        const cofferBoltY = L.bayCenterY - L.bayH * 0.22;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cofF = markNamedPart(makeMesh(`vault_coffer_f_${tag}`, cofferGeo, matArmor));
            cofF.position.set(sgn * 0.27, cofferBoltY, L.halfD + 0.048);
            animGroup.add(cofF);

            const cofB = makeMesh(`vault_coffer_b_${tag}`, cofferGeo, matArmor);
            cofB.position.set(sgn * 0.27, cofferBoltY, -(L.halfD + 0.046));
            animGroup.add(cofB);
        }
        const lockBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, L.shaftH - 0.12, 0.068, 0.010, 1, 2.6));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const beamF = makeMesh(`coffer_pilaster_f_${tag}`, lockBeamGeo, matHardware);
            beamF.position.set(sgn * 0.80, L.dadoH + L.shaftH * 0.5, L.halfD + 0.024);
            animGroup.add(beamF);
        }
        cofferGeo.dispose();
        lockBeamGeo.dispose();
    } else {
        const revealGeo = makeRoundedBox(1.86, 0.036, 0.022, 0.004, 1, 2.6);
        for (const sgn of [1, -1]) {
            const tag = sgn > 0 ? 'f' : 'b';
            const rev = makeMesh(`expansion_reveal_${tag}`, revealGeo, matStripe);
            rev.position.set(0, L.dadoH + 0.036, sgn * (L.halfD + 0.012));
            animGroup.add(rev);
        }
        revealGeo.dispose();
    }

    // ---- 6. Structure Knob: hasConduitCage (Asymmetric Power Conduits, Beacon & Rear Valve) ----
    if (hasConduitCage) {
        const pipeZFront = L.halfD + 0.062;
        const pipePtsF = [
            [L.conduitX, L.dadoH - 0.06, pipeZFront],
            [L.conduitX, L.dadoH + 0.12, pipeZFront + 0.024],
            [L.conduitX, L.wallH - L.corniceH - 0.12, pipeZFront + 0.024],
            [L.conduitX, L.wallH - L.corniceH + 0.06, pipeZFront]
        ];
        const conduitF = markNamedPart(makeMesh(
            'conduit_pipe_front',
            makeTaperedTube(pipePtsF, L.rConduit, 14, 8),
            matHardware
        ));
        animGroup.add(conduitF);

        const pipeZBack = -(L.halfD + 0.058);
        const pipePtsB = [
            [-L.conduitX, L.dadoH - 0.06, pipeZBack],
            [-L.conduitX, L.dadoH + 0.14, pipeZBack - 0.022],
            [-L.conduitX, L.wallH - L.corniceH - 0.14, pipeZBack - 0.022],
            [-L.conduitX, L.wallH - L.corniceH + 0.06, pipeZBack]
        ];
        const conduitB = makeMesh(
            'conduit_pipe_back',
            makeTaperedTube(pipePtsB, L.rConduit * 0.92, 14, 8),
            matHardware
        );
        animGroup.add(conduitB);

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.044, 0.088, 0.006, 1, 2.6));
        for (const [ci, cy] of [[1, L.dadoH + 0.42], [2, L.wallH - L.corniceH - 0.42]]) {
            const clF = makeMesh(`conduit_clamp_f_${ci}`, clampGeo, matArmor);
            clF.position.set(L.conduitX, cy, pipeZFront + 0.008);
            const clB = makeMesh(`conduit_clamp_b_${ci}`, clampGeo, matArmor);
            clB.position.set(-L.conduitX, cy, pipeZBack - 0.008);
            animGroup.add(clF, clB);
        }
        clampGeo.dispose();

        const jBoxY = L.wallH - L.corniceH - 0.30;
        const junctionBox = markNamedPart(makeMesh(
            'security_junction_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.28, 0.10, 0.012, 2, 2.5)),
            matArmor
        ));
        junctionBox.position.set(0.76, jBoxY, L.halfD + 0.042);
        animGroup.add(junctionBox);

        const beaconBase = makeMesh(
            'beacon_collar',
            new THREE.CylinderGeometry(0.052, 0.062, 0.036, 10),
            matHardware
        );
        beaconBase.rotation.x = Math.PI * 0.5;
        beaconBase.position.set(0.76, jBoxY + 0.04, L.halfD + 0.098);
        animGroup.add(beaconBase);

        const beaconCore = markNamedPart(makeMesh(
            'beacon_emissive_core',
            new THREE.SphereGeometry(0.034, 10, 8),
            matBeacon,
            false
        ));
        beaconCore.position.set(0.76, jBoxY + 0.04, L.halfD + 0.124);
        animGroup.add(beaconCore);

        const beaconDome = makeMesh(
            'beacon_glass_dome',
            new THREE.SphereGeometry(0.048, 12, 8),
            matGlass,
            false
        );
        beaconDome.position.set(0.76, jBoxY + 0.04, L.halfD + 0.122);
        animGroup.add(beaconDome);

        // Rear service pressure-relief handwheel (back_34 storytelling)
        const wheelY = L.bayCenterY - L.bayH * 0.18;
        const wheelZ = -(L.halfD + 0.092);
        const valveHub = makeMesh('rear_valve_hub', new THREE.CylinderGeometry(0.038, 0.044, 0.085, 8), matHardware);
        valveHub.rotation.x = Math.PI * 0.5;
        valveHub.position.set(-0.34, wheelY, -(L.halfD + 0.056));
        const valveRim = markNamedPart(makeMesh('rear_valve_wheel', new THREE.TorusGeometry(0.115, 0.016, 8, 16), matStripe));
        valveRim.position.set(-0.34, wheelY, wheelZ);
        const spokeH = makeMesh('rear_valve_spoke_h', makeRoundedBox(0.22, 0.022, 0.018, 0.004, 1, 2.5), matStripe);
        spokeH.position.set(-0.34, wheelY, wheelZ);
        const spokeV = makeMesh('rear_valve_spoke_v', makeRoundedBox(0.022, 0.22, 0.018, 0.004, 1, 2.5), matStripe);
        spokeV.position.set(-0.34, wheelY, wheelZ);
        animGroup.add(valveHub, valveRim, spokeH, spokeV);
    }

    boltGeo.dispose();

    // ---- 7. Standard Modular Sockets & Analytical Physics Collider ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.bayCenterY, L.halfD + 0.085], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['modular_wall'] });

    addAutoCollider(animGroup, { name: 'col_vault_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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