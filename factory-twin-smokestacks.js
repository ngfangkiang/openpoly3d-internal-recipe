// Asset: factory_twin_smokestacks | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | Pivot: bottom-center
// Sculpted brick-and-steel industrial factory with twin tapered smokestacks, sawtooth clerestory roof, and optional pipe gantry.

export const meta = {
    id: 'factory_twin_smokestacks',
    name: 'Factory Twin Smokestacks',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 9.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'industrial_factory', 'night_beacon', 'smoke_exhaust'],
    sceneTags: ['factory', 'smokestack', 'industrial', 'chimney', 'landmark', 'architecture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brick_iron', options: ['brick_iron', 'steel_hazard', 'copper_foundry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stackHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasPipeGantry: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.04 }
    },
    presets: {
        default_hero: { label: 'Red Brick Foundry', values: { colorway: 'brick_iron', accentColor: '', stackHeightRatio: 1.0, hasPipeGantry: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Mill Plant', values: { colorway: 'steel_hazard', accentColor: '', stackHeightRatio: 0.85, hasPipeGantry: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Copper Works', values: { colorway: 'copper_foundry', accentColor: '', stackHeightRatio: 1.18, hasPipeGantry: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Night Shift Foundry', values: { colorway: 'brick_iron', accentColor: '#FF9E2C', stackHeightRatio: 1.05, hasPipeGantry: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Steel Twin Stacks', values: { colorway: 'steel_hazard', accentColor: '#00E5FF', stackHeightRatio: 1.10, hasPipeGantry: false, nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['industrial_overhead_gantry_crane', 'factory_conveyor_sorter', 'warehouse_cargo_container_yard', 'steam_turbine_generator'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brick_iron', 'steel_hazard', 'copper_foundry'], 'brick_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stackHeightRatio = clamp(options.stackHeightRatio, 0.85, 1.18, 1.0);
    const hasPipeGantry = options.hasPipeGantry !== undefined ? Boolean(options.hasPipeGantry) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.12, 1.0);

    setAppliedOptions({ colorway, accentColor, stackHeightRatio, hasPipeGantry, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        brick_iron: {
            wall: '#A84E3A', concrete: '#838A92', steel: '#39404A',
            trim: '#626C78', hazard: '#E8A838', stripe: '#EDE8DC',
            silo: '#7A8694', glow: '#FF9E2C', beacon: '#FF3B30'
        },
        steel_hazard: {
            wall: '#5A6674', concrete: '#727A82', steel: '#2E343C',
            trim: '#8A96A4', hazard: '#F0B429', stripe: '#E4E9EE',
            silo: '#9AA6B2', glow: '#00E5FF', beacon: '#FF3B30'
        },
        copper_foundry: {
            wall: '#8A5238', concrete: '#7A7670', steel: '#353A42',
            trim: '#C48244', hazard: '#D9A03E', stripe: '#F2E7D5',
            silo: '#B57A42', glow: '#FFAE38', beacon: '#FF453A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.brick_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 19.6 * S, plinthH: 1.05 * S, plinthD: 15.2 * S,
        apronW: 20.4 * S, apronH: 0.42 * S, apronD: 16.0 * S,
        hallW: 13.8 * S, hallH: 7.8 * S, hallD: 9.8 * S,
        annexW: 4.2 * S, annexH: 5.2 * S, annexD: 6.4 * S,
        sawBays: 3, sawH: 2.15 * S,
        stackOffsetX: 3.55 * S, stackZ: -3.2 * S,
        pedestalW: 3.1 * S, pedestalH: 5.2 * S,
        stackShaftH: 19.8 * S * stackHeightRatio,
        rStackBot: 1.24 * S, rStackTop: 0.76 * S,
        rSilo: 1.85 * S, siloH: 6.6 * S
    });

    const matWall = makeMat('mat_fac_wall', 'primary_surface', {
        color: pal.wall, roughness: 0.86, metalness: 0.02, microKind: 'stone'
    });
    const matConcrete = makeMat('mat_fac_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matSteel = makeMat('mat_fac_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_fac_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.38, hdrMetalness: 0.72, microKind: 'panel_lines'
    });
    const matHazard = makeMat('mat_fac_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.50, metalness: 0.04
    });
    const matStripe = makeMat('mat_fac_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.56, metalness: 0.02
    });
    const matSilo = makeMat('mat_fac_silo', 'metal_hardware', {
        color: pal.silo, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, microKind: 'panel_lines'
    });
    const matGlass = makeMat('mat_fac_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.14, metalness: 0.16,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.65 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08, nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });
    const matGlow = makeMat('mat_fac_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_fac_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.12, metalness: 0.06,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.45, nightEmissive: pal.beacon, nightEmissiveIntensity: 1.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brick_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fac_wall) matByName.mat_fac_wall.color.set(p.wall);
        if (matByName.mat_fac_concrete) matByName.mat_fac_concrete.color.set(p.concrete);
        if (matByName.mat_fac_steel) matByName.mat_fac_steel.color.set(p.steel);
        if (matByName.mat_fac_trim) matByName.mat_fac_trim.color.set(p.trim);
        if (matByName.mat_fac_hazard) matByName.mat_fac_hazard.color.set(p.hazard);
        if (matByName.mat_fac_stripe) matByName.mat_fac_stripe.color.set(p.stripe);
        if (matByName.mat_fac_silo) matByName.mat_fac_silo.color.set(p.silo);
        if (matByName.mat_fac_glass) {
            setDayEmissive(matByName.mat_fac_glass, g, 0.08);
            setNightEmissive(matByName.mat_fac_glass, g, 0.65);
        }
        if (matByName.mat_fac_glow) {
            matByName.mat_fac_glow.color.set(g);
            setDayEmissive(matByName.mat_fac_glow, g, 0.24);
            setNightEmissive(matByName.mat_fac_glow, g, 1.55);
        }
    });

    const smooth = roleProfile ? roleProfile.smoothness : 2.45;
    const stackSeg = lodSeg(18, 12);

    // 1. Stepped Industrial Concrete Plinth
    const apron = makeMesh('factory_plinth_apron', makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.10 * S, 1, smooth), matSteel);
    apron.position.set(0, L.apronH * 0.5, 0);
    const plinth = markNamedPart(makeMesh('factory_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, smooth), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(apron, plinth);

    const hallBaseY = L.plinthH - 0.04 * S;
    const hallCenterX = 1.1 * S;
    const hallCenterZ = 0.8 * S;

    // 2. Main Factory Hall + Concrete Dado + Cornice + Structural Pilasters
    const hallMesh = markNamedPart(makeMesh(
        'factory_main_hall',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hallW, L.hallH, L.hallD, 0.16 * S, 2, smooth, 0.96)),
        matWall
    ));
    hallMesh.position.set(hallCenterX, hallBaseY + L.hallH * 0.5, hallCenterZ);
    animGroup.add(hallMesh);

    const dadoH = 1.55 * S;
    const hallDado = makeMesh('factory_hall_dado', makeRoundedBox(L.hallW + 0.24 * S, dadoH, L.hallD + 0.24 * S, 0.10 * S, 1, smooth), matConcrete);
    hallDado.position.set(hallCenterX, hallBaseY + dadoH * 0.5, hallCenterZ);

    const corniceY = hallBaseY + L.hallH - 0.18 * S;
    const hallCornice = makeMesh('factory_hall_cornice', makeRoundedBox(L.hallW + 0.36 * S, 0.44 * S, L.hallD + 0.36 * S, 0.08 * S, 1, smooth), matConcrete);
    hallCornice.position.set(hallCenterX, corniceY, hallCenterZ);
    animGroup.add(hallDado, hallCornice);

    const pilGeo = makeRoundedBox(0.46 * S, L.hallH - 0.32 * S, 0.42 * S, 0.06 * S, 1, smooth);
    for (let pi = 0; pi < 4; pi++) {
        const px = hallCenterX + (-0.46 + pi * 0.306) * L.hallW;
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`factory_pilaster_${pi + 1}_${sz > 0 ? 'f' : 'b'}`, pilGeo, matSteel);
            pil.position.set(px, hallBaseY + L.hallH * 0.5, hallCenterZ + sz * (L.hallD * 0.49));
            animGroup.add(pil);
        }
    }
    pilGeo.dispose();

    // 3. Sawtooth Clerestory Roof Bays
    const roofBaseY = hallBaseY + L.hallH + 0.02 * S;
    const bayD = (L.hallD - 0.6 * S) / L.sawBays;
    const sawPts = [
        [-bayD * 0.5, 0],
        [-bayD * 0.5, L.sawH],
        [bayD * 0.5, 0.18 * S],
        [bayD * 0.5, 0]
    ];
    const sawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sawPts, L.hallW - 0.6 * S, 0.06 * S, { axis: 'x', cornerRadius: 0.05 * S }));
    const clereGeo = makeRoundedBox(L.hallW - 1.2 * S, L.sawH * 0.66, 0.14 * S, 0.03 * S, 1, smooth);
    for (let bi = 0; bi < L.sawBays; bi++) {
        const bz = hallCenterZ - (L.hallD - 0.6 * S) * 0.5 + (bi + 0.5) * bayD;
        const bay = makeMesh(`factory_sawtooth_bay_${bi + 1}`, sawGeo, matTrim);
        bay.position.set(hallCenterX, roofBaseY, bz);
        const clere = makeMesh(`factory_clerestory_glass_${bi + 1}`, clereGeo, matGlass, false);
        clere.position.set(hallCenterX, roofBaseY + L.sawH * 0.52, bz - bayD * 0.48);
        animGroup.add(bay, clere);
    }
    sawGeo.dispose();
    clereGeo.dispose();

    // 4. Front Loading Bay, Recessed Roll-Up Shutter, Canopy & 512px Factory Nameplate
    const frontWallZ = hallCenterZ + L.hallD * 0.5;
    const bayX = hallCenterX - 1.6 * S;
    const loadingFrame = markNamedPart(makeMesh(
        'factory_loading_bay',
        makeRecessedPanel(4.2 * S, 4.1 * S, 0.58 * S, 0.34 * S, 0.38 * S, 0.05 * S),
        matSteel
    ));
    loadingFrame.position.set(bayX, hallBaseY + 2.15 * S, frontWallZ + 0.08 * S);

    const shutter = makeMesh('factory_rollup_shutter', makeRoundedBox(3.45 * S, 3.45 * S, 0.12 * S, 0.03 * S, 1, smooth), matTrim);
    shutter.position.set(bayX, hallBaseY + 2.08 * S, frontWallZ + 0.02 * S);

    const dockDeck = makeMesh('factory_loading_dock', makeRoundedBox(4.8 * S, 0.55 * S, 1.45 * S, 0.06 * S, 1, smooth), matConcrete);
    dockDeck.position.set(bayX, hallBaseY + 0.28 * S, frontWallZ + 0.72 * S);

    const dockCanopy = makeMesh('factory_dock_canopy', makeRoundedBox(4.8 * S, 0.22 * S, 1.65 * S, 0.05 * S, 1, smooth), matSteel);
    dockCanopy.position.set(bayX, hallBaseY + 4.45 * S, frontWallZ + 0.85 * S);
    dockCanopy.rotation.x = 0.14;
    animGroup.add(loadingFrame, shutter, dockDeck, dockCanopy);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `factory_canopy_brace_${sgn > 0 ? 'l' : 'r'}`,
            [bayX + sgn * 1.95 * S, hallBaseY + 5.55 * S, frontWallZ - 0.05 * S],
            [bayX + sgn * 1.95 * S, hallBaseY + 4.38 * S, frontWallZ + 1.48 * S],
            0.06 * S, matSteel, { parent: animGroup, embed: 0.08 * S }
        );
    }

    const signBacking = markNamedPart(makeMesh('factory_sign_board', makeRoundedBox(5.6 * S, 1.35 * S, 0.28 * S, 0.05 * S, 1, smooth), matSteel));
    signBacking.position.set(hallCenterX, hallBaseY + L.hallH - 1.15 * S, frontWallZ + 0.12 * S);
    animGroup.add(signBacking);

    const matSignDecal = makeCanvasDecal('mat_fac_nameplate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242A32';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.hazard;
        for (let i = 0; i < 6; i++) {
            ctx2d.fillRect(28 + i * 24, h - 38, 12, 14);
            ctx2d.fillRect(w - 40 - i * 24, h - 38, 12, 14);
        }
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('FOUNDRY WORKS 04', w * 0.5, h * 0.44, w - 72);
    }, {
        width: 512, height: 128, roughness: 0.40, metalness: 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('factory_nameplate_decal', signBacking, matSignDecal, [5.1 * S, 1.12 * S], {
        face: '+z', surfaceOffset: 0.025 * S, parent: animGroup
    });

    // 5. Industrial Multi-Bay Windows (Front, Right, Back)
    const winFrameGeo = makeRecessedPanel(1.95 * S, 2.65 * S, 0.34 * S, 0.18 * S, 0.18 * S, 0.03 * S);
    const winPaneGeo = makeRoundedBox(1.52 * S, 2.22 * S, 0.08 * S, 0.02 * S, 1, smooth);
    const winY = hallBaseY + 4.05 * S;
    const winSpecs = [
        [1, hallCenterX + 3.8 * S, frontWallZ + 0.04 * S, 0],
        [2, hallCenterX + L.hallW * 0.5 + 0.04 * S, hallCenterZ + 2.3 * S, Math.PI * 0.5],
        [3, hallCenterX + L.hallW * 0.5 + 0.04 * S, hallCenterZ - 1.9 * S, Math.PI * 0.5],
        [4, hallCenterX + 0.1 * S, hallCenterZ - L.hallD * 0.5 - 0.04 * S, Math.PI],
        [5, hallCenterX - 4.1 * S, hallCenterZ - L.hallD * 0.5 - 0.04 * S, Math.PI]
    ];
    for (const [wi, wx, wz, ry] of winSpecs) {
        const wf = makeMesh(`factory_win_frame_${wi}`, winFrameGeo, matSteel);
        wf.position.set(wx, winY, wz);
        wf.rotation.y = ry;
        const wp = makeMesh(`factory_win_glow_${wi}`, winPaneGeo, matGlow, false);
        wp.position.set(wx + Math.sin(ry) * 0.04 * S, winY, wz + Math.cos(ry) * 0.04 * S);
        wp.rotation.y = ry;
        animGroup.add(wf, wp);
    }
    winFrameGeo.dispose();
    winPaneGeo.dispose();

    // 6. Asymmetric Side Boiler Annex (-X)
    const annexX = hallCenterX - L.hallW * 0.5 - L.annexW * 0.46;
    const annexZ = hallCenterZ + 0.9 * S;
    const annexMesh = markNamedPart(makeMesh(
        'factory_boiler_annex',
        bakeConvexEdgeHighlight(makeRoundedBox(L.annexW, L.annexH, L.annexD, 0.14 * S, 2, smooth, 0.95)),
        matWall
    ));
    annexMesh.position.set(annexX, hallBaseY + L.annexH * 0.5, annexZ);

    const annexRoof = makeMesh('factory_annex_roof', makeRoundedBox(L.annexW + 0.36 * S, 0.36 * S, L.annexD + 0.36 * S, 0.08 * S, 1, smooth), matSteel);
    annexRoof.position.set(annexX, hallBaseY + L.annexH + 0.12 * S, annexZ);

    const annexLouver = makeMesh(
        'factory_annex_vent',
        makeRecessedPanel(0.38 * S, 1.85 * S, 2.2 * S, 0.16 * S, 0.20 * S, 0.03 * S, { upAxis: '-x' }),
        matSteel
    );
    annexLouver.position.set(annexX - L.annexW * 0.5 - 0.04 * S, hallBaseY + 2.9 * S, annexZ);

    const annexDoor = makeMesh('factory_annex_door', makeRecessedPanel(1.35 * S, 2.35 * S, 0.36 * S, 0.14 * S, 0.22 * S, 0.03 * S), matSteel);
    annexDoor.position.set(annexX, hallBaseY + 1.2 * S, annexZ + L.annexD * 0.5 + 0.04 * S);
    animGroup.add(annexMesh, annexRoof, annexLouver, annexDoor);

    // 7. Twin Tapered Smokestacks (Hero Monumental Focal Pair)
    const pedBaseY = hallBaseY;
    const shaftBaseY = pedBaseY + L.pedestalH - 0.15 * S;
    const stackTopY = shaftBaseY + L.stackShaftH;

    const stackProfile = [
        [0, 0],
        [L.rStackBot * 1.10, 0],
        [L.rStackBot * 1.10, 0.45 * S],
        [L.rStackBot, 0.72 * S],
        [L.rStackBot * 0.88, L.stackShaftH * 0.35],
        [L.rStackBot * 0.74, L.stackShaftH * 0.70],
        [L.rStackTop, L.stackShaftH - 0.65 * S],
        [L.rStackTop * 1.24, L.stackShaftH - 0.25 * S],
        [L.rStackTop * 1.28, L.stackShaftH],
        [0, L.stackShaftH]
    ];
    const stackShaftGeo = makeLatheProfile(stackProfile, stackSeg, null, 28);

    const crownProfile = [
        [0, 0],
        [L.rStackTop * 1.32, 0],
        [L.rStackTop * 1.38, 0.42 * S],
        [L.rStackTop * 1.12, 0.68 * S],
        [0, 0.68 * S]
    ];
    const stackCrownGeo = makeLatheProfile(crownProfile, stackSeg, null, 28);

    const stackXs = [hallCenterX - L.stackOffsetX, hallCenterX + L.stackOffsetX];
    const stackTags = ['l', 'r'];
    const stackNodes = [[], []];

    for (let si = 0; si < 2; si++) {
        const sx = stackXs[si];
        const tag = stackTags[si];

        const ped = markNamedPart(makeMesh(
            `smokestack_pedestal_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, L.pedestalH, L.pedestalW, 0.14 * S, 2, smooth, 0.88)),
            matConcrete
        ));
        ped.position.set(sx, pedBaseY + L.pedestalH * 0.5, L.stackZ);

        const pedCap = makeMesh(`smokestack_ped_cap_${tag}`, makeRoundedBox(L.pedestalW * 0.96, 0.36 * S, L.pedestalW * 0.96, 0.08 * S, 1, smooth), matSteel);
        pedCap.position.set(sx, pedBaseY + L.pedestalH - 0.08 * S, L.stackZ);

        const shaft = markNamedPart(makeMesh(`smokestack_shaft_${tag}`, stackShaftGeo, matWall));
        shaft.position.set(sx, shaftBaseY, L.stackZ);

        const crown = makeMesh(`smokestack_crown_${tag}`, stackCrownGeo, matSteel);
        crown.position.set(sx, stackTopY - 0.08 * S, L.stackZ);

        // Flue duct bridging rear hall into smokestack pedestal
        const flue = makeMesh(`smokestack_flue_${tag}`, makeRoundedBox(1.85 * S, 2.35 * S, 2.4 * S, 0.10 * S, 1, smooth), matSteel);
        flue.position.set(sx, pedBaseY + 2.85 * S, L.stackZ + 1.95 * S);

        animGroup.add(ped, pedCap, shaft, crown, flue);
        stackNodes[si].push(ped, shaft, crown);

        // Steel structural reinforcement bands + high-contrast aviation warning bands
        const bandFracs = [0.22, 0.48, 0.72, 0.84, 0.92];
        for (let bi = 0; bi < bandFracs.length; bi++) {
            const t = bandFracs[bi];
            const rAtT = L.rStackBot * (1 - t) + L.rStackTop * t;
            const isWarn = bi >= 3;
            const bandH = isWarn ? 1.15 * S : 0.28 * S;
            const bandR = rAtT + (isWarn ? 0.045 * S : 0.085 * S);
            const bandMat = bi === 3 ? matHazard : (bi === 4 ? matStripe : matSteel);
            const bGeo = makeLatheProfile([
                [0, -bandH * 0.5], [bandR, -bandH * 0.5], [bandR, bandH * 0.5], [0, bandH * 0.5]
            ], stackSeg, null, 24);
            const bandMesh = makeMesh(`smokestack_band_${tag}_${bi + 1}`, bGeo, bandMat);
            bandMesh.position.set(sx, shaftBaseY + L.stackShaftH * t, L.stackZ);
            animGroup.add(bandMesh);
            bGeo.dispose();
        }

        // Lightning rod mast + aviation warning beacon
        const rodX = sx + (si === 0 ? -1 : 1) * (L.rStackTop * 1.18);
        makeStrutBetween(
            `smokestack_rod_${tag}`,
            [rodX, stackTopY - 0.35 * S, L.stackZ],
            [rodX, stackTopY + 1.65 * S, L.stackZ],
            0.055 * S, matSteel, { parent: animGroup, embed: 0.08 * S }
        );
        const beacon = makeMesh(`smokestack_beacon_${tag}`, new THREE.SphereGeometry(0.24 * S, 10, 8), matBeacon, false);
        beacon.position.set(rodX, stackTopY + 1.68 * S, L.stackZ);
        animGroup.add(beacon);
    }
    stackShaftGeo.dispose();
    stackCrownGeo.dispose();

    // 8. Twin-Stack Elevated Steel Inspection Bridge & Cross-Braces
    const bridgeY = shaftBaseY + L.stackShaftH * 0.54;
    const bridgeSpan = Math.abs(stackXs[1] - stackXs[0]);
    const bridgeMidX = (stackXs[0] + stackXs[1]) * 0.5;
    const bridgeDeck = markNamedPart(makeMesh('smokestack_catwalk_deck', makeRoundedBox(bridgeSpan - 0.3 * S, 0.26 * S, 1.05 * S, 0.04 * S, 1, smooth), matSteel));
    bridgeDeck.position.set(bridgeMidX, bridgeY, L.stackZ);
    animGroup.add(bridgeDeck);

    for (const sz of [-1, 1]) {
        const railZ = L.stackZ + sz * 0.44 * S;
        makeStrutBetween(
            `catwalk_rail_${sz > 0 ? 'f' : 'b'}`,
            [stackXs[0], bridgeY + 0.95 * S, railZ],
            [stackXs[1], bridgeY + 0.95 * S, railZ],
            0.045 * S, matHazard, { parent: animGroup, embed: 0.12 * S }
        );
    }
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `catwalk_brace_${sgn > 0 ? 'r' : 'l'}`,
            [bridgeMidX + sgn * (bridgeSpan * 0.46), bridgeY - 1.55 * S, L.stackZ],
            [bridgeMidX + sgn * (bridgeSpan * 0.16), bridgeY - 0.05 * S, L.stackZ],
            0.075 * S, matSteel, { parent: animGroup, embed: 0.12 * S }
        );
    }

    // 9. Optional Overhead Steam Pipe Gantry + Cylindrical Storage Silo
    if (hasPipeGantry) {
        const siloX = annexX - 0.45 * S;
        const siloZ = L.stackZ + 0.35 * S;
        const siloBaseY = hallBaseY + 1.15 * S;
        const siloProfile = [
            [0, 0],
            [L.rSilo * 0.92, 0],
            [L.rSilo, 0.35 * S],
            [L.rSilo, L.siloH - 0.55 * S],
            [L.rSilo * 0.86, L.siloH - 0.15 * S],
            [L.rSilo * 0.42, L.siloH + 0.22 * S],
            [0, L.siloH + 0.32 * S]
        ];
        const siloMesh = markNamedPart(makeMesh('factory_storage_silo', makeLatheProfile(siloProfile, stackSeg, null, 28), matSilo));
        siloMesh.position.set(siloX, siloBaseY, siloZ);
        animGroup.add(siloMesh);

        for (let li = 0; li < 4; li++) {
            const ang = (li * Math.PI * 0.5) + Math.PI * 0.25;
            const lx = siloX + Math.cos(ang) * (L.rSilo * 0.72);
            const lz = siloZ + Math.sin(ang) * (L.rSilo * 0.72);
            makeStrutBetween(
                `silo_leg_${li + 1}`,
                [lx, hallBaseY, lz],
                [lx, siloBaseY + 0.45 * S, lz],
                0.14 * S, matSteel, { parent: animGroup, embed: 0.08 * S }
            );
        }

        // Overhead steam pipe manifold from silo -> boiler annex -> left smokestack
        const pipeY = hallBaseY + L.annexH + 0.95 * S;
        makeStrutBetween('steam_pipe_riser', [siloX, siloBaseY + L.siloH * 0.78, siloZ], [siloX, pipeY, siloZ], 0.22 * S, matTrim, { parent: animGroup, embed: 0.12 * S });
        makeStrutBetween('steam_pipe_run_x', [siloX, pipeY, siloZ], [stackXs[0], pipeY, L.stackZ], 0.22 * S, matTrim, { parent: animGroup, embed: 0.15 * S });
        makeStrutBetween('steam_pipe_to_annex', [siloX, pipeY, siloZ], [annexX, hallBaseY + L.annexH - 0.2 * S, annexZ], 0.20 * S, matTrim, { parent: animGroup, embed: 0.14 * S });

        const gantryPillar = makeMesh('pipe_gantry_pillar', makeRoundedBox(0.45 * S, pipeY - hallBaseY + 0.3 * S, 0.45 * S, 0.05 * S, 1, smooth), matSteel);
        gantryPillar.position.set((siloX + stackXs[0]) * 0.5, hallBaseY + (pipeY - hallBaseY) * 0.5, L.stackZ);
        animGroup.add(gantryPillar);

        // Rooftop steam drum on right hall edge
        const drumGeo = makeLatheProfile([
            [0, -1.6 * S], [0.72 * S, -1.4 * S], [0.72 * S, 1.4 * S], [0, 1.6 * S]
        ], lodSeg(14, 10), null, 24);
        const drumMesh = markNamedPart(makeMesh('factory_rooftop_steam_drum', drumGeo, matSilo));
        drumMesh.rotation.x = Math.PI * 0.5;
        drumMesh.position.set(hallCenterX + L.hallW * 0.32, roofBaseY + L.sawH + 0.72 * S, hallCenterZ + 0.4 * S);
        animGroup.add(drumMesh);
        drumGeo.dispose();

        for (const dz of [-0.95 * S, 0.95 * S]) {
            makeStrutBetween(
                `steam_drum_cradle_${dz > 0 ? 'f' : 'b'}`,
                [hallCenterX + L.hallW * 0.32, roofBaseY + 0.2 * S, hallCenterZ + 0.4 * S + dz],
                [hallCenterX + L.hallW * 0.32, roofBaseY + L.sawH + 0.65 * S, hallCenterZ + 0.4 * S + dz],
                0.12 * S, matSteel, { parent: animGroup, embed: 0.10 * S }
            );
        }
    }

    // 10. Yard Floodlight Bollards (Clamped Safely Inside Plinth)
    const bollardGeo = makeRoundedBox(0.44 * S, 1.15 * S, 0.44 * S, 0.06 * S, 1, smooth);
    const lensGeo = new THREE.SphereGeometry(0.18 * S, 8, 6);
    for (const [fi, fx, fz] of [
        [1, -0.88, 0.86],
        [2, 0.88, 0.86],
        [3, -0.88, -0.86],
        [4, 0.88, -0.86]
    ]) {
        const post = makeMesh(`factory_yard_lamp_${fi}`, bollardGeo, matSteel);
        placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.35 * S, embed: 0.04 * S });
        const lens = makeMesh(`factory_yard_lens_${fi}`, lensGeo, matGlow, false);
        lens.position.set(post.position.x, post.position.y + 0.62 * S, post.position.z);
        animGroup.add(post, lens);
    }
    bollardGeo.dispose();
    lensGeo.dispose();

    // 11. Sockets (Building Bounded-Autonomy Protocol) & Analytical Colliders
    addSocket('front_entry', animGroup, [bayX, L.plinthH, frontWallZ + 1.65 * S], [0, 0, 0], { accepts: ['character_driver', 'prop_small'] });
    addSocket('roof_mount', animGroup, [hallCenterX, roofBaseY + L.sawH + 0.15 * S, hallCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_exhaust_1', animGroup, [stackXs[0], stackTopY + 0.68 * S, L.stackZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addSocket('vfx_exhaust_2', animGroup, [stackXs[1], stackTopY + 0.68 * S, L.stackZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addSocket('pipe_port_1', animGroup, [annexX - L.annexW * 0.5 - 0.12 * S, hallBaseY + 2.9 * S, annexZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinth, hallMesh, annexMesh], { name: 'col_factory_hall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(stackNodes[0], { name: 'col_smokestack_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(stackNodes[1], { name: 'col_smokestack_r', type: 'box', parentNode: animGroup, layer: 'architecture' });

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