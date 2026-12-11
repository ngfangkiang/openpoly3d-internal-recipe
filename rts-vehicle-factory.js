// Asset: rts_vehicle_factory | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi RTS Vehicle Factory with articulated blast door, control tower annex, coolant silo, and rooftop gantry/radar.

export const meta = {
    id: 'rts_vehicle_factory',
    name: 'RTS Vehicle Factory',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'vehicle_production_bay', 'articulated_blast_door', 'night_windows', 'equippable_sockets'],
    sceneTags: ['rts', 'building', 'vehicle_factory', 'war_factory', 'industrial', 'military', 'sci_fi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'steel_cobalt', options: ['steel_cobalt', 'desert_olive', 'crimson_vanguard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.8, min: 5.0, max: 6.6, step: 0.4 },
        bayDoorOpen: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        hasCraneAndRadar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cobalt War Factory',
            values: { colorway: 'steel_cobalt', accentColor: '', footprintWidth: 5.8, bayDoorOpen: 0.25, hasCraneAndRadar: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Field Motor Pool',
            values: { colorway: 'desert_olive', accentColor: '', footprintWidth: 5.0, bayDoorOpen: 0.0, hasCraneAndRadar: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Armor Foundry',
            values: { colorway: 'crimson_vanguard', accentColor: '', footprintWidth: 6.6, bayDoorOpen: 0.75, hasCraneAndRadar: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Shift Assembly',
            values: { colorway: 'steel_cobalt', accentColor: '#00E5FF', footprintWidth: 5.4, bayDoorOpen: 1.0, hasCraneAndRadar: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Low-Profile Bunker Bay',
            values: { colorway: 'desert_olive', accentColor: '#FF9E2C', footprintWidth: 6.2, bayDoorOpen: 0.5, hasCraneAndRadar: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_command_center', 'rts_power_plant', 'rts_defense_turret', 'rts_heavy_tank'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['steel_cobalt', 'desert_olive', 'crimson_vanguard'], 'steel_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 5.0, 6.6, 5.8);
    const bayDoorOpen = clamp(options.bayDoorOpen, 0.0, 1.0, 0.25);
    const hasCraneAndRadar = options.hasCraneAndRadar !== undefined ? Boolean(options.hasCraneAndRadar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, bayDoorOpen, hasCraneAndRadar, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        steel_cobalt: {
            armor: '#7F8FA0', trim: '#2F6FD6', roof: '#465260', concrete: '#7D848D',
            steel: '#3A414A', hazard: '#E8B028', copper: '#C78A42', glow: '#00E5FF'
        },
        desert_olive: {
            armor: '#A99C7C', trim: '#4F6E46', roof: '#585A4E', concrete: '#8E887B',
            steel: '#3D3E39', hazard: '#E5A424', copper: '#B87A3C', glow: '#FF9E2C'
        },
        crimson_vanguard: {
            armor: '#7B808A', trim: '#B83440', roof: '#3D424C', concrete: '#72767E',
            steel: '#30343C', hazard: '#E8B42C', copper: '#C98944', glow: '#FF5A36'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.steel_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallW = (footprintWidth - 1.4) * S;
    const wallH = 2.65 * S;
    const wallD = 3.5 * S;
    const plinthH = 0.28 * S;
    const wallBaseY = plinthH - 0.02 * S;
    const roofBaseY = wallBaseY + wallH - 0.06 * S;
    const bayW = Math.min(wallW * 0.66, 2.75 * S);

    const L = strictLayout({
        S,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.55, 2.38),
        plinthW: (footprintWidth + 1.2) * S,
        plinthH,
        plinthD: 5.4 * S,
        wallW,
        wallH,
        wallD,
        wallBaseY,
        roofBaseY,
        roofW: wallW + 0.68 * S,
        roofD: wallD + 0.72 * S,
        pitchH: 1.12 * S,
        roofThick: 0.16 * S,
        roofSag: 0.04 * S,
        bayW,
        bayH: 1.96 * S,
        bayD: 0.52 * S,
        bayRecess: 0.36 * S,
        bayZ: wallD * 0.5 + 0.24 * S,
        bayDoorH: 1.56 * S,
        baySlideMax: 1.02 * S,
        annexW: 1.14 * S,
        annexH: 3.15 * S,
        annexD: 2.32 * S,
        annexX: wallW * 0.5 + 0.48 * S,
        annexZ: 0.18 * S,
        rTank: 0.42 * S,
        tankH: 2.15 * S,
        tankX: -(wallW * 0.5 + 0.62 * S),
        tankZ: -0.35 * S,
        rStack: 0.20 * S,
        rDish: 0.52 * S,
        rBollard: 0.09 * S,
        rBeacon: 0.11 * S
    });

    const matConcrete = makeMat('mat_fac_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
    });
    const matArmor = makeMat('mat_fac_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.52, metalness: 0.14, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_fac_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.20, microKind: 'panel_lines'
    });
    const matRoof = makeMat('mat_fac_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.58, metalness: 0.18, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_fac_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_fac_brass', 'metal_hardware', {
        color: pal.copper, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matHazard = makeMat('mat_fac_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.48, metalness: 0.08
    });
    const matGlow = makeMat('mat_fac_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.steel_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fac_armor) matByName.mat_fac_armor.color.set(p.armor);
        if (matByName.mat_fac_trim) matByName.mat_fac_trim.color.set(p.trim);
        if (matByName.mat_fac_roof) matByName.mat_fac_roof.color.set(p.roof);
        if (matByName.mat_fac_concrete) matByName.mat_fac_concrete.color.set(p.concrete);
        if (matByName.mat_fac_hazard) matByName.mat_fac_hazard.color.set(p.hazard);
        if (matByName.mat_fac_glow) {
            matByName.mat_fac_glow.color.set(g);
            setDayEmissive(matByName.mat_fac_glow, g, 0.26);
            setNightEmissive(matByName.mat_fac_glow, g, 1.55);
        }
    });

    // 1. Reinforced Concrete Plinth & Vehicle Rollout Ramp
    const plinth = markNamedPart(makeMesh(
        'factory_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, L.smooth),
        matConcrete
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const upperPad = makeMesh(
        'factory_upper_pad',
        makeRoundedBox(L.plinthW - 0.28 * S, 0.07 * S, L.plinthD - 0.28 * S, 0.025 * S, 2, L.smooth),
        matSteel
    );
    upperPad.position.set(0, L.plinthH + 0.02 * S, 0);
    animGroup.add(upperPad);

    const rampPts = [
        [0, 0],
        [0.58 * S, 0],
        [0.08 * S, L.plinthH],
        [-0.08 * S, L.plinthH],
        [-0.08 * S, 0]
    ];
    const rampMesh = markNamedPart(makeMesh(
        'factory_rollout_ramp',
        makeBeveledExtrude(rampPts, L.bayW + 0.42 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.015 * S }),
        matConcrete
    ));
    rampMesh.position.set(0, 0, L.plinthD * 0.5 - 0.02 * S);
    animGroup.add(rampMesh);

    // Painted Rollout Apron Hazard Chevron Decal
    const apronDecalMat = makeCanvasDecal('mat_fac_apron_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#383E46';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E8B028';
        const stripeW = w / 10;
        for (let i = -2; i < 14; i += 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * stripeW, 0);
            ctx2d.lineTo((i + 1) * stripeW, 0);
            ctx2d.lineTo((i - 0.4) * stripeW, h);
            ctx2d.lineTo((i - 1.4) * stripeW, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#1E2228';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(5, 5, w - 10, h - 10);
    }, { width: 512, height: 128, roughness: 0.72, metalness: 0.04 });
    mountSurfaceDecal('factory_apron_hazard', upperPad, apronDecalMat, [L.bayW + 0.16 * S, 0.36 * S], {
        face: '+y',
        offsetUV: [0, -(L.plinthD * 0.5 - 0.54 * S)],
        surfaceOffset: 0.008 * S,
        parent: animGroup
    });

    // 2. Main Armored Hangar Hall & Buttress Ribs
    const hangarBody = markNamedPart(makeMesh(
        'factory_hangar_body',
        makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.08 * S, 2, L.smooth, 0.92),
        matArmor
    ));
    hangarBody.position.set(0, L.wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(hangarBody);

    const dadoSkirt = makeMesh(
        'factory_armor_dado',
        makeRoundedBox(L.wallW + 0.12 * S, 0.62 * S, L.wallD + 0.12 * S, 0.05 * S, 2, L.smooth),
        matSteel
    );
    dadoSkirt.position.set(0, L.wallBaseY + 0.31 * S, 0);
    animGroup.add(dadoSkirt);

    const trimBand = makeMesh(
        'factory_faction_trim_band',
        makeRoundedBox(L.wallW + 0.09 * S, 0.22 * S, L.wallD + 0.09 * S, 0.03 * S, 2, L.smooth),
        matTrim
    );
    trimBand.position.set(0, L.wallBaseY + L.wallH - 0.34 * S, 0);
    animGroup.add(trimBand);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, L.wallH - 0.12 * S, 0.32 * S, 0.04 * S, 2, L.smooth, 0.88));
    for (const sgn of [-1, 1]) {
        for (const bz of [-1.18 * S, 1.18 * S]) {
            const b = makeMesh(`hangar_buttress_${sgn > 0 ? 'l' : 'r'}_${bz > 0 ? 'f' : 'b'}`, buttressGeo, matSteel);
            b.position.set(sgn * (L.wallW * 0.49), L.wallBaseY + (L.wallH - 0.12 * S) * 0.5, bz);
            animGroup.add(b);
        }
    }
    buttressGeo.dispose();

    // 3. Armored Flared Roof, Gable Bulkheads & Clerestory Skylight
    const roofMesh = markNamedPart(makeMesh(
        'factory_armored_roof',
        makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
        matRoof
    ));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);

    const gHalfD = L.wallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.22 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`factory_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matArmor);
        g.position.set(sgn * (L.wallW * 0.44), L.roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    const clerestoryW = L.wallW * 0.72;
    const clerestory = markNamedPart(makeMesh(
        'factory_roof_clerestory',
        makeRoundedBox(clerestoryW, 0.44 * S, 1.02 * S, 0.05 * S, 2, L.smooth, 0.90),
        matSteel
    ));
    clerestory.position.set(0, L.roofBaseY + L.pitchH + 0.14 * S, 0);
    animGroup.add(clerestory);

    const clerestoryCap = makeMesh(
        'factory_clerestory_cap',
        makeRoundedBox(clerestoryW + 0.24 * S, 0.14 * S, 1.24 * S, 0.04 * S, 2, L.smooth),
        matTrim
    );
    clerestoryCap.position.set(0, L.roofBaseY + L.pitchH + 0.39 * S, 0);
    animGroup.add(clerestoryCap);

    const skylightGeo = makeRoundedBox(clerestoryW - 0.36 * S, 0.14 * S, 0.06 * S, 0.015 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const sl = makeMesh(`factory_skylight_${sz > 0 ? 'f' : 'b'}`, skylightGeo, matGlow, false);
        sl.position.set(0, L.roofBaseY + L.pitchH + 0.16 * S, sz * 0.50 * S);
        animGroup.add(sl);
    }
    skylightGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.16 * S, L.roofD - 0.18 * S, 0.03 * S, 2, L.smooth));
    for (const rx of [-L.wallW * 0.32, L.wallW * 0.32]) {
        const rib = makeMesh(`factory_roof_rib_${rx > 0 ? 'l' : 'r'}`, ribGeo, matSteel);
        rib.position.set(rx, L.roofBaseY + L.pitchH * 0.54, 0);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 4. Deep Recessed Vehicle Assembly Bay & Articulated Blast Door
    const bayFrame = markNamedPart(makeMesh(
        'factory_bay_vestibule',
        makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.20 * S, L.bayRecess, 0.03 * S),
        matSteel
    ));
    bayFrame.position.set(0, L.wallBaseY + L.bayH * 0.5, L.bayZ);
    animGroup.add(bayFrame);

    const bayHeader = markNamedPart(makeMesh(
        'factory_bay_header_housing',
        makeRoundedBox(L.bayW + 0.34 * S, 1.12 * S, L.bayD + 0.22 * S, 0.06 * S, 2, L.smooth),
        matTrim
    ));
    bayHeader.position.set(0, L.wallBaseY + L.bayH + 0.46 * S, L.bayZ + 0.02 * S);
    animGroup.add(bayHeader);

    const bayLightStrip = makeMesh(
        'factory_bay_interior_light',
        makeRoundedBox(L.bayW - 0.56 * S, 0.10 * S, 0.08 * S, 0.02 * S, 1, 2.5),
        matGlow,
        false
    );
    bayLightStrip.position.set(0, L.wallBaseY + L.bayH - 0.26 * S, L.bayZ - 0.04 * S);
    animGroup.add(bayLightStrip);

    const doorRestY = L.wallBaseY + L.bayDoorH * 0.5 + 0.06 * S;
    const bayDoorPivot = markNamedPart(mountPivotAtLocal(
        'bay_door_pivot',
        animGroup,
        [0, doorRestY, L.bayZ + 0.06 * S],
        {
            role: 'blast_door_slide',
            kind: 'prismatic_slide',
            axes: ['y'],
            limitsMeters: { y: [0, L.baySlideMax] },
            defaultOpenRatio: bayDoorOpen
        }
    ));
    const bayDoorOffset = makeOffsetGroup(bayDoorPivot, 'bay_door_offset', {
        rot: [0, 0, 0],
        pos: [0, bayDoorOpen * L.baySlideMax, 0]
    });

    const doorSlabW = L.bayW - 0.42 * S;
    const doorSlab = markNamedPart(makeMesh(
        'factory_blast_door_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(doorSlabW, L.bayDoorH, 0.10 * S, 0.025 * S, 2, L.smooth)),
        matArmor
    ));
    bayDoorOffset.add(doorSlab);

    const doorRibGeo = makeRoundedBox(doorSlabW - 0.10 * S, 0.10 * S, 0.14 * S, 0.02 * S, 1, 2.5);
    for (const dy of [-0.46 * S, 0, 0.46 * S]) {
        const rib = makeMesh(`blast_door_rib_${dy > 0 ? 't' : dy < 0 ? 'b' : 'm'}`, doorRibGeo, matSteel);
        rib.position.set(0, dy, 0.01 * S);
        bayDoorOffset.add(rib);
    }
    doorRibGeo.dispose();

    const doorHazardBar = makeMesh(
        'blast_door_bottom_bumper',
        makeRoundedBox(doorSlabW - 0.06 * S, 0.16 * S, 0.15 * S, 0.02 * S, 1, 2.5),
        matHazard
    );
    doorHazardBar.position.set(0, -L.bayDoorH * 0.5 + 0.10 * S, 0.01 * S);
    bayDoorOffset.add(doorHazardBar);

    const bayStencilMat = makeCanvasDecal('mat_fac_bay_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B313A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E8B028';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 112px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BAY-01', w * 0.5, h * 0.54, w - 64);
    }, { width: 512, height: 192, roughness: 0.44, metalness: 0.16 });
    mountSurfaceDecal('factory_bay_header_sign', bayHeader, bayStencilMat, [1.35 * S, 0.48 * S], {
        face: '+z',
        offsetUV: [0, 0.04 * S],
        surfaceOffset: 0.010 * S,
        parent: animGroup
    });

    // 5. Hero Asymmetric Left (+X): Armored Control Tower / Dispatch Annex
    const annexBody = markNamedPart(makeMesh(
        'factory_control_annex',
        makeRoundedBox(L.annexW, L.annexH, L.annexD, 0.07 * S, 2, L.smooth, 0.94),
        matArmor
    ));
    annexBody.position.set(L.annexX, L.wallBaseY + L.annexH * 0.5, L.annexZ);
    animGroup.add(annexBody);

    const annexCap = makeMesh(
        'factory_annex_roof_cap',
        makeRoundedBox(L.annexW + 0.18 * S, 0.22 * S, L.annexD + 0.18 * S, 0.05 * S, 2, L.smooth),
        matTrim
    );
    annexCap.position.set(L.annexX, L.wallBaseY + L.annexH + 0.06 * S, L.annexZ);
    animGroup.add(annexCap);

    const annexWinY = L.wallBaseY + L.annexH - 0.68 * S;
    const annexWinFrame = makeMesh(
        'factory_annex_window_frame',
        makeRecessedPanel(0.76 * S, 0.58 * S, 0.20 * S, 0.08 * S, 0.12 * S, 0.018 * S),
        matSteel
    );
    annexWinFrame.position.set(L.annexX, annexWinY, L.annexZ + L.annexD * 0.5 + 0.04 * S);
    animGroup.add(annexWinFrame);

    const annexWinGlow = makeMesh(
        'factory_annex_window_glow',
        makeRoundedBox(0.58 * S, 0.40 * S, 0.05 * S, 0.012 * S, 1, 2.5),
        matGlow,
        false
    );
    annexWinGlow.position.set(L.annexX, annexWinY, L.annexZ + L.annexD * 0.5 + 0.06 * S);
    animGroup.add(annexWinGlow);

    const annexSideWin = makeMesh(
        'factory_annex_side_window',
        makeRecessedPanel(0.20 * S, 0.54 * S, 0.92 * S, 0.07 * S, 0.10 * S, 0.016 * S, { upAxis: '+x' }),
        matSteel
    );
    annexSideWin.position.set(L.annexX + L.annexW * 0.5 + 0.03 * S, annexWinY, L.annexZ);
    animGroup.add(annexSideWin);

    const annexSideGlow = makeMesh(
        'factory_annex_side_glow',
        makeRoundedBox(0.05 * S, 0.36 * S, 0.74 * S, 0.012 * S, 1, 2.5),
        matGlow,
        false
    );
    annexSideGlow.position.set(L.annexX + L.annexW * 0.5 + 0.05 * S, annexWinY, L.annexZ);
    animGroup.add(annexSideGlow);

    const emblemMat = makeCanvasDecal('mat_fac_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', {
            bgColor: '#252B34', primaryColor: pal.trim, accentColor: glowHex
        });
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 86px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('VF-01', w * 0.5, h * 0.52, w - 80);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22 });
    mountSurfaceDecal('factory_annex_emblem', annexBody, emblemMat, [0.66 * S, 0.66 * S], {
        face: '+z',
        offsetUV: [0, -0.34 * S],
        surfaceOffset: 0.012 * S,
        parent: animGroup
    });

    const beaconBaseY = L.wallBaseY + L.annexH + 0.16 * S;
    const beaconBase = makeMesh(
        'factory_beacon_base',
        makeRoundedBox(0.26 * S, 0.14 * S, 0.26 * S, 0.03 * S, 1, 2.5),
        matSteel
    );
    beaconBase.position.set(L.annexX + 0.24 * S, beaconBaseY + 0.07 * S, L.annexZ + 0.72 * S);
    animGroup.add(beaconBase);

    const beaconCore = markNamedPart(makeMesh(
        'beacon_core',
        makeLatheProfile([
            [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.14 * S], [L.rBeacon * 0.65, 0.22 * S], [0, 0.24 * S]
        ], 12),
        matGlow,
        false
    ));
    beaconCore.position.set(L.annexX + 0.24 * S, beaconBaseY + 0.12 * S, L.annexZ + 0.72 * S);
    animGroup.add(beaconCore);

    // 6. Hero Asymmetric Right (-X): Coolant Pressure Silo, Pipes & Clamped Supply Crates
    const siloGeo = makeLatheProfile([
        [0, 0], [L.rTank * 1.06, 0], [L.rTank * 1.06, 0.16 * S], [L.rTank, 0.20 * S],
        [L.rTank, L.tankH - 0.26 * S], [L.rTank * 0.78, L.tankH - 0.08 * S],
        [L.rTank * 0.36, L.tankH], [0, L.tankH]
    ], 16);
    const siloMesh = markNamedPart(makeMesh('factory_coolant_silo', siloGeo, matBrass));
    siloMesh.position.set(L.tankX, L.wallBaseY, L.tankZ);
    animGroup.add(siloMesh);

    const siloBandGeo = makeLatheProfile([
        [0, 0], [L.rTank * 1.07, 0], [L.rTank * 1.07, 0.12 * S], [0, 0.12 * S]
    ], 16);
    for (const by of [0.68 * S, 1.38 * S]) {
        const band = makeMesh(`silo_collar_${by > S ? 'top' : 'bot'}`, siloBandGeo, matSteel);
        band.position.set(L.tankX, L.wallBaseY + by, L.tankZ);
        animGroup.add(band);
    }
    siloBandGeo.dispose();

    for (const py of [0.95 * S, 1.62 * S]) {
        makeStrutBetween(
            `silo_pipe_${py > 1.2 * S ? 'hi' : 'lo'}`,
            [L.tankX + L.rTank * 0.75, L.wallBaseY + py, L.tankZ],
            [-L.wallW * 0.46, L.wallBaseY + py, L.tankZ],
            0.075 * S,
            matSteel,
            { parent: animGroup, embed: 0.04 * S }
        );
    }

    const crateMesh = makeMesh(
        'factory_supply_crate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.56 * S, 0.68 * S, 0.04 * S, 2, L.smooth)),
        matHazard
    );
    crateMesh.position.set(L.tankX + 0.04 * S, L.plinthH + 0.30 * S, 0.78 * S);
    animGroup.add(crateMesh);

    const crateLid = makeMesh(
        'factory_supply_crate_lid',
        makeRoundedBox(0.82 * S, 0.10 * S, 0.74 * S, 0.025 * S, 1, 2.5),
        matSteel
    );
    crateLid.position.set(L.tankX + 0.04 * S, L.plinthH + 0.60 * S, 0.78 * S);
    animGroup.add(crateLid);

    // Clamped Front Safety Bollards
    const bollardGeo = makeLatheProfile([
        [0, 0], [L.rBollard * 1.2, 0], [L.rBollard * 1.2, 0.08 * S],
        [L.rBollard, 0.10 * S], [L.rBollard, 0.46 * S], [L.rBollard * 0.7, 0.52 * S], [0, 0.54 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        const bx = sx * Math.min(L.bayW * 0.5 + 0.36 * S, L.plinthW * 0.5 - 0.32 * S);
        const bol = makeMesh(`factory_bollard_${sx > 0 ? 'l' : 'r'}`, bollardGeo, matHazard);
        bol.position.set(bx, L.plinthH + 0.03 * S, L.plinthD * 0.5 - 0.32 * S);
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    // 7. Back-3/4 Detail (-Z): Rear Maintenance Hatch, Heat Exchanger Fins & Power Conduits
    const rearHatch = markNamedPart(makeMesh(
        'factory_rear_hatch',
        makeRecessedPanel(1.24 * S, 1.48 * S, 0.24 * S, 0.12 * S, 0.14 * S, 0.02 * S, { upAxis: '-z' }),
        matSteel
    ));
    rearHatch.position.set(-0.62 * S, L.wallBaseY + 0.88 * S, -(L.wallD * 0.5 + 0.08 * S));
    animGroup.add(rearHatch);

    const radiatorHousing = makeMesh(
        'factory_rear_radiator_box',
        makeRoundedBox(1.18 * S, 1.24 * S, 0.36 * S, 0.05 * S, 2, L.smooth),
        matSteel
    );
    radiatorHousing.position.set(0.86 * S, L.wallBaseY + 1.18 * S, -(L.wallD * 0.5 + 0.12 * S));
    animGroup.add(radiatorHousing);

    const finGeo = makeRoundedBox(1.04 * S, 0.07 * S, 0.16 * S, 0.015 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`rear_radiator_fin_${f + 1}`, finGeo, matBrass);
        fin.position.set(0.86 * S, L.wallBaseY + 0.78 * S + f * 0.26 * S, -(L.wallD * 0.5 + 0.28 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    // 8. Structure Knob: Rooftop Assembly Gantry, Twin Smokestacks & Rotating Tactical Radar
    let exhaustSocketPos = [0.86 * S, L.wallBaseY + 1.86 * S, -(L.wallD * 0.5 + 0.12 * S)];
    let gantryGroup = null;

    if (hasCraneAndRadar) {
        gantryGroup = makeMesh(
            'factory_gantry_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.54 * S, 0.24 * S, 0.32 * S, 0.04 * S, 2, L.smooth)),
            matHazard
        );
        const gantryY = L.wallBaseY + L.bayH + 1.18 * S;
        const gantryZ = L.bayZ + 0.44 * S;
        gantryGroup.position.set(0, gantryY, gantryZ);
        animGroup.add(gantryGroup);

        for (const sgn of [-1, 1]) {
            const gx = sgn * (L.bayW * 0.5 + 0.16 * S);
            makeStrutBetween(
                `gantry_strut_upper_${sgn > 0 ? 'l' : 'r'}`,
                [gx, L.roofBaseY + 0.22 * S, L.wallD * 0.38],
                [gx, gantryY, gantryZ],
                0.08 * S,
                matSteel,
                { parent: animGroup, embed: 0.04 * S }
            );
            makeStrutBetween(
                `gantry_strut_lower_${sgn > 0 ? 'l' : 'r'}`,
                [gx, L.wallBaseY + L.bayH + 0.22 * S, L.bayZ + 0.08 * S],
                [gx, gantryY - 0.04 * S, gantryZ],
                0.065 * S,
                matSteel,
                { parent: animGroup, embed: 0.04 * S }
            );
        }

        const trolley = makeMesh(
            'factory_gantry_trolley',
            makeRoundedBox(0.52 * S, 0.22 * S, 0.44 * S, 0.03 * S, 1, 2.5),
            matSteel
        );
        trolley.position.set(0.32 * S, gantryY - 0.16 * S, gantryZ);
        animGroup.add(trolley);

        makeStrutBetween(
            'factory_hoist_cable',
            [0.32 * S, gantryY - 0.24 * S, gantryZ],
            [0.32 * S, gantryY - 0.68 * S, gantryZ],
            0.024 * S,
            matSteel,
            { parent: animGroup, embed: 0.02 * S }
        );
        const hoistBlock = makeMesh(
            'factory_hoist_block',
            makeRoundedBox(0.24 * S, 0.20 * S, 0.18 * S, 0.03 * S, 1, 2.5),
            matHazard
        );
        hoistBlock.position.set(0.32 * S, gantryY - 0.72 * S, gantryZ);
        animGroup.add(hoistBlock);

        // Twin Industrial Smokestacks on Rear-Right Roof
        const stackH = 1.65 * S;
        const stackGeo = makeLatheProfile([
            [0, 0], [L.rStack * 1.25, 0], [L.rStack * 1.25, 0.22 * S],
            [L.rStack, 0.30 * S], [L.rStack * 0.84, stackH - 0.14 * S],
            [L.rStack * 1.04, stackH - 0.08 * S], [L.rStack * 1.04, stackH], [0, stackH]
        ], 14);
        const stackBaseY = L.roofBaseY + L.pitchH * 0.48;
        for (const [idx, sxOff] of [[-L.wallW * 0.34, 1], [-L.wallW * 0.16, 2]]) {
            const st = makeMesh(`factory_smokestack_${sxOff}`, stackGeo, matSteel);
            st.position.set(idx, stackBaseY, -L.wallD * 0.24);
            animGroup.add(st);
        }
        stackGeo.dispose();
        exhaustSocketPos = [-L.wallW * 0.34, stackBaseY + stackH + 0.04 * S, -L.wallD * 0.24];

        // Rotating Tactical Radar Dish on Control Annex Roof
        const radarBaseY = L.wallBaseY + L.annexH + 0.18 * S;
        const radarPedestal = makeMesh(
            'factory_radar_pedestal',
            makeLatheProfile([
                [0, 0], [0.26 * S, 0], [0.22 * S, 0.34 * S], [0.16 * S, 0.42 * S], [0, 0.42 * S]
            ], 12),
            matSteel
        );
        radarPedestal.position.set(L.annexX - 0.08 * S, radarBaseY, L.annexZ - 0.28 * S);
        animGroup.add(radarPedestal);

        const radarPivot = markNamedPart(mountPivotAtLocal(
            'radar_pivot',
            animGroup,
            [L.annexX - 0.08 * S, radarBaseY + 0.42 * S, L.annexZ - 0.28 * S],
            {
                role: 'radar_spinner',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['y'],
                limitsDeg: { y: [-360, 360] },
                idleMotion: { spinRpm: 12, spinAxis: 'y' }
            }
        ));
        const radarOffset = makeOffsetGroup(radarPivot, 'radar_dish_offset', { rot: [-0.32, 0.35, 0], pos: [0, 0.28 * S, 0] });

        const dishGeo = makeLatheProfile([
            [0, 0], [L.rDish * 0.36, 0.02 * S], [L.rDish * 0.78, 0.10 * S],
            [L.rDish, 0.22 * S], [L.rDish * 0.94, 0.25 * S], [L.rDish * 0.34, 0.08 * S], [0, 0.06 * S]
        ], 16);
        const dishMesh = markNamedPart(makeMesh('factory_radar_dish', dishGeo, matArmor));
        dishMesh.rotation.x = Math.PI * 0.5;
        radarOffset.add(dishMesh);

        makeStrutBetween('radar_feed_horn_strut', [0, 0, 0.02 * S], [0, 0, 0.44 * S], 0.028 * S, matSteel, { parent: radarOffset, embed: 0.02 * S });
        const feedTip = makeMesh('radar_feed_tip', makeRoundedBox(0.10 * S, 0.10 * S, 0.12 * S, 0.025 * S, 1, 2.5), matGlow, false);
        feedTip.position.set(0, 0, 0.44 * S);
        radarOffset.add(feedTip);

        const radarYoke = makeMesh('factory_radar_yoke', makeRoundedBox(0.24 * S, 0.30 * S, 0.18 * S, 0.03 * S, 1, 2.5), matTrim);
        radarYoke.position.set(0, 0.14 * S, 0);
        radarPivot.add(radarYoke);
    }

    // 9. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.55 * S], [0, 0, 0], {
        accepts: ['character_driver', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [0, L.roofBaseY + L.pitchH + 0.48 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('vfx_exhaust', animGroup, exhaustSocketPos, [0, 0, 0], {
        accepts: ['vfx_thruster', 'vfx_status']
    });
    addSocket('mount_point_1', animGroup, [L.annexX, L.wallBaseY + L.annexH + 0.20 * S, L.annexZ + 0.55 * S], [0, 0, 0], {
        accepts: ['prop_small', 'weapon_ranged']
    });

    addAutoCollider([plinth, rampMesh], { name: 'col_factory_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([hangarBody, roofMesh, clerestory, bayFrame, bayHeader], { name: 'col_factory_hangar', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([annexBody, annexCap], { name: 'col_factory_annex', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([siloMesh, crateMesh], { name: 'col_factory_silo', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (gantryGroup) {
        addAutoCollider([gantryGroup], { name: 'col_factory_gantry', type: 'box', parentNode: animGroup, layer: 'architecture' });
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