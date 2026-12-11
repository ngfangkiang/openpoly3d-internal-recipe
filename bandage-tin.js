// Asset: bandage_tin | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi hinged vintage first-aid bandage tin with recessed interior tray, gauze roll, stacked strips, and articulated lid.

export const meta = {
    id: 'bandage_tin',
    name: 'Bandage Tin',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_heal', 'openable_container'],
    sceneTags: ['bandage', 'first_aid', 'medical', 'tin', 'heal', 'pickup', 'loot', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_cream', options: ['classic_cream', 'rescue_red', 'field_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tinHeight: { type: 'number', group: 'proportion', default: 0.16, min: 0.12, max: 0.22, step: 0.02 },
        lidOpenAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        hasSideHandleAndClasp: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Bandage Tin',
            values: { colorway: 'classic_cream', accentColor: '', tinHeight: 0.16, lidOpenAmount: 0.35, hasSideHandleAndClasp: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Travel Tin',
            values: { colorway: 'rescue_red', accentColor: '', tinHeight: 0.12, lidOpenAmount: 0.0, hasSideHandleAndClasp: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Field Medic Case',
            values: { colorway: 'field_olive', accentColor: '', tinHeight: 0.22, lidOpenAmount: 0.65, hasSideHandleAndClasp: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Emergency Glow Kit',
            values: { colorway: 'rescue_red', accentColor: '#00E5FF', tinHeight: 0.17, lidOpenAmount: 0.50, hasSideHandleAndClasp: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open Vintage Tin',
            values: { colorway: 'classic_cream', accentColor: '#C93B4B', tinHeight: 0.16, lidOpenAmount: 0.85, hasSideHandleAndClasp: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'field_medkit_satchel', 'antiseptic_spray_bottle', 'gauze_roll_bundle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_cream', 'rescue_red', 'field_olive'], 'classic_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tinHeight = clamp(options.tinHeight, 0.12, 0.22, 0.16);
    const lidOpenAmount = clamp(options.lidOpenAmount, 0.0, 1.0, 0.35);
    const hasSideHandleAndClasp = options.hasSideHandleAndClasp !== undefined ? Boolean(options.hasSideHandleAndClasp) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, tinHeight, lidOpenAmount, hasSideHandleAndClasp, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        classic_cream: { body: '#F7EFE1', trim: '#C93B4B', hardware: '#C4CFD9', tube: '#2F6FD6', glow: '#FF3B6B' },
        rescue_red: { body: '#C93B4B', trim: '#FFF6E5', hardware: '#CDD6E0', tube: '#2F6FD6', glow: '#00E5FF' },
        field_olive: { body: '#4B6B4F', trim: '#D4A24C', hardware: '#B8C4D0', tube: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_cream;
    const trimHex = resolveHex(accentColor, pal.trim);
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseTinW = 0.42 * S;
    const baseTinD = 0.30 * S;
    const baseTinH = tinHeight * S;
    const baseWallT = 0.020 * S;
    const baseFootH = 0.012 * S;
    const baseFloorThick = 0.026 * S;
    const baseLidOverhang = 0.008 * S;

    const L = strictLayout({
        S,
        tinW: baseTinW,
        tinD: baseTinD,
        tinH: baseTinH,
        wallT: baseWallT,
        footH: baseFootH,
        floorThick: baseFloorThick,
        cavityDepth: Math.max(0.06 * S, baseTinH - baseFloorThick),
        interiorFloorY: baseFootH + baseFloorThick,
        innerW: baseTinW - baseWallT * 2 - 0.004 * S,
        innerD: baseTinD - baseWallT * 2 - 0.004 * S,
        lidW: baseTinW + baseLidOverhang * 2,
        lidD: baseTinD + baseLidOverhang * 2,
        lidH: 0.044 * S,
        lidOverhang: baseLidOverhang,
        hingeY: baseFootH + baseTinH + 0.003 * S,
        hingeZ: -baseTinD * 0.5 - 0.005 * S,
        lidCenterZ: (baseTinD + baseLidOverhang) * 0.5 + 0.005 * S,
        lidOpenRad: -(lidOpenAmount * 105) * (Math.PI / 180),
        rGauzeOuter: 0.048 * S,
        rGauzeInner: 0.015 * S,
        rTube: 0.018 * S,
        rHinge: 0.011 * S
    });

    const matTinBody = makeMat('mat_tin_body', 'primary_surface', {
        color: pal.body,
        roughness: 0.34,
        metalness: 0.24,
        hdrMetalness: 0.45,
        hdrClearcoat: 0.36,
        hdrClearcoatRoughness: 0.22,
        aoMode: 'warm',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTinTrim = makeMat('mat_tin_trim', 'secondary_trim', {
        color: trimHex,
        roughness: 0.38,
        metalness: 0.18,
        hdrMetalness: 0.36,
        aoMode: 'warm'
    });
    const matHardware = makeMat('mat_tin_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matGauze = makeMat('mat_gauze_cloth', 'cloth_accent', {
        color: '#FFF9F0',
        roughness: 0.88,
        metalness: 0.0,
        microKind: 'cloth_fold',
        aoMode: 'warm'
    });
    const matBandage = makeMat('mat_bandage_fabric', 'organic_skin', {
        color: '#E6B88A',
        roughness: 0.74,
        metalness: 0.0,
        microKind: 'woven_basket',
        aoMode: 'warm'
    });
    const matLiner = makeMat('mat_tray_liner', 'cloth_accent', {
        color: '#3A4A58',
        roughness: 0.86,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matTube = makeMat('mat_ointment_tube', 'secondary_trim', {
        color: pal.tube,
        roughness: 0.36,
        metalness: 0.16,
        hdrMetalness: 0.35
    });
    const matFoil = makeMat('mat_swab_foil', 'metal_hardware', {
        color: '#DDE6EE',
        roughness: 0.28,
        metalness: 0.52,
        hdrMetalness: 0.82
    });
    const matGlow = makeMat('mat_emergency_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.35 : 0.10,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matLidDecal = makeCanvasDecal('mat_lid_label_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF8EC';
        ctx.strokeStyle = trimHex;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.roundRect(14, 14, w - 28, h - 28, 30);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = trimHex;
        ctx.fillRect(34, 42, w - 68, 16);
        ctx.fillRect(34, h - 58, w - 68, 16);

        ctx.fillStyle = '#2B3440';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 66px sans-serif';
        ctx.fillText('FIRST AID', w * 0.5, h * 0.38, w - 76);

        ctx.fillStyle = trimHex;
        ctx.font = 'bold 48px sans-serif';
        ctx.fillText('BANDAGES', w * 0.5, h * 0.62, w - 76);

        ctx.fillStyle = '#525964';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('STERILE • ASSORTED', w * 0.5, h * 0.80, w - 76);
    }, { width: 512, height: 384, roughness: 0.42, metalness: 0.04 });

    const matFrontDecal = makeCanvasDecal('mat_front_strip_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF8EC';
        ctx.strokeStyle = trimHex;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.roundRect(8, 8, w - 16, h - 16, 18);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = trimHex;
        ctx.fillRect(24, h * 0.32, 34, h * 0.36);
        ctx.fillRect(34, h * 0.18, 14, h * 0.64);

        ctx.fillStyle = '#2B3440';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 40px sans-serif';
        ctx.fillText('24 STRIPS', 74, h * 0.52, w - 92);
    }, { width: 384, height: 128, roughness: 0.44, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_cream;
        const tHex = rHex(applied.accentColor, p.trim);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tin_body) matByName.mat_tin_body.color.set(p.body);
        if (matByName.mat_tin_trim) matByName.mat_tin_trim.color.set(tHex);
        if (matByName.mat_tin_hardware) matByName.mat_tin_hardware.color.set(p.hardware);
        if (matByName.mat_ointment_tube) matByName.mat_ointment_tube.color.set(p.tube);
        if (matByName.mat_emergency_glow) {
            matByName.mat_emergency_glow.color.set(gHex);
            setDayEmissive(matByName.mat_emergency_glow, gHex, 0.10);
            setNightEmissive(matByName.mat_emergency_glow, gHex, 1.35);
        }
    });

    // ---- 1. Primary Tin Base & Recessed Cavity ----
    const baseBodyGeo = bakeConvexEdgeHighlight(
        makeRecessedPanel(L.tinW, L.tinH, L.tinD, L.wallT, L.cavityDepth, 0.008 * S, { upAxis: '+y' })
    );
    const baseBodyMesh = markNamedPart(makeMesh('tin_base_shell', baseBodyGeo, matTinBody));
    baseBodyMesh.position.set(0, L.footH + L.tinH * 0.5, 0);
    animGroup.add(baseBodyMesh);
    baseBodyGeo.dispose();

    const bottomBeadGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.tinW + 0.012 * S, 0.018 * S, L.tinD + 0.012 * S, 0.007 * S, 2, 2.4)
    );
    const bottomBead = makeMesh('tin_bottom_bead', bottomBeadGeo, matHardware);
    bottomBead.position.set(0, L.footH + 0.009 * S, 0);
    animGroup.add(bottomBead);
    bottomBeadGeo.dispose();

    const accentBandGeo = makeRoundedBox(L.tinW + 0.012 * S, 0.016 * S, L.tinD + 0.012 * S, 0.005 * S, 2, 2.3);
    const accentBand = makeMesh('tin_accent_band', accentBandGeo, matTinTrim);
    accentBand.position.set(0, L.footH + 0.026 * S, 0);
    animGroup.add(accentBand);
    accentBandGeo.dispose();

    const footGeo = makeRoundedBox(0.044 * S, L.footH + 0.008 * S, 0.044 * S, 0.006 * S, 1, 2.3);
    let footIdx = 1;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`tin_foot_${footIdx++}`, footGeo, matLiner);
            foot.position.set(sx * (L.tinW * 0.5 - 0.038 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.tinD * 0.5 - 0.038 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // Top rolled lip rails around open cavity perimeter
    const lipRailFBGeo = makeRoundedBox(L.tinW + 0.008 * S, 0.012 * S, 0.014 * S, 0.005 * S, 1, 2.4);
    for (const [tag, sz] of [['front', 1], ['back', -1]]) {
        const rail = makeMesh(`tin_top_lip_${tag}`, lipRailFBGeo, matHardware);
        rail.position.set(0, L.footH + L.tinH - 0.004 * S, sz * (L.tinD * 0.5 - 0.004 * S));
        animGroup.add(rail);
    }
    lipRailFBGeo.dispose();

    const lipRailLRGeo = makeRoundedBox(0.014 * S, 0.012 * S, L.tinD - 0.012 * S, 0.005 * S, 1, 2.4);
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
        const rail = makeMesh(`tin_top_lip_${tag}`, lipRailLRGeo, matHardware);
        rail.position.set(sx * (L.tinW * 0.5 - 0.004 * S), L.footH + L.tinH - 0.004 * S, 0);
        animGroup.add(rail);
    }
    lipRailLRGeo.dispose();

    // Interior compartment divider & soft bottom liner
    const dividerH = Math.min(L.cavityDepth * 0.68, 0.072 * S);
    const dividerGeo = makeRoundedBox(0.010 * S, dividerH, L.innerD - 0.010 * S, 0.003 * S, 1, 2.2);
    const dividerMesh = markNamedPart(makeMesh('tin_inner_divider', dividerGeo, matLiner));
    dividerMesh.position.set(-0.026 * S, L.interiorFloorY + dividerH * 0.5 - 0.003 * S, 0);
    animGroup.add(dividerMesh);
    dividerGeo.dispose();

    // ---- 2. Interior Medical Contents (Non-Overlapping Zoned Layout) ----
    // Left Zone: Rolled Cotton Gauze Cylinder + Paper Band + Loose Tail
    const gauzeLen = Math.min(L.innerD - 0.044 * S, 0.195 * S);
    const gauzeGeo = makeLatheProfile([
        [L.rGauzeInner, -gauzeLen * 0.5],
        [L.rGauzeOuter, -gauzeLen * 0.5],
        [L.rGauzeOuter * 1.02, 0],
        [L.rGauzeOuter, gauzeLen * 0.5],
        [L.rGauzeInner, gauzeLen * 0.5],
        [L.rGauzeInner, -gauzeLen * 0.5]
    ], 18);
    const gauzeRoll = markNamedPart(makeMesh('gauze_roll_main', gauzeGeo, matGauze));
    gauzeRoll.rotation.x = Math.PI * 0.5;
    gauzeRoll.position.set(-0.108 * S, L.interiorFloorY + L.rGauzeOuter - 0.004 * S, 0);
    animGroup.add(gauzeRoll);
    gauzeGeo.dispose();

    const bandLen = gauzeLen * 0.28;
    const gauzeBandGeo = makeLatheProfile([
        [L.rGauzeOuter * 1.005, -bandLen * 0.5],
        [L.rGauzeOuter * 1.055, -bandLen * 0.5],
        [L.rGauzeOuter * 1.055, bandLen * 0.5],
        [L.rGauzeOuter * 1.005, bandLen * 0.5]
    ], 16);
    const gauzeBand = makeMesh('gauze_paper_band', gauzeBandGeo, matTinTrim);
    gauzeBand.rotation.x = Math.PI * 0.5;
    gauzeBand.position.copy(gauzeRoll.position);
    animGroup.add(gauzeBand);
    gauzeBandGeo.dispose();

    const gauzeFlapGeo = makeRoundedBox(0.024 * S, 0.007 * S, gauzeLen * 0.78, 0.003 * S, 1, 2.2);
    const gauzeFlap = makeMesh('gauze_loose_flap', gauzeFlapGeo, matGauze);
    gauzeFlap.position.set(-0.064 * S, L.interiorFloorY + L.rGauzeOuter * 1.38, 0);
    gauzeFlap.rotation.z = -0.35;
    animGroup.add(gauzeFlap);
    gauzeFlapGeo.dispose();

    // Right-Rear Zone: 3 Stacked Adhesive Bandage Strips with Sterile Pads
    const stripGeo = makeRoundedBox(0.142 * S, 0.013 * S, 0.046 * S, 0.006 * S, 2, 2.5);
    const padGeo = makeRoundedBox(0.042 * S, 0.006 * S, 0.036 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < 3; i++) {
        const yStrip = L.interiorFloorY + 0.005 * S + i * 0.0155 * S;
        const yaw = (rand() - 0.5) * 0.12;
        const xOff = 0.078 * S + (rand() - 0.5) * 0.010 * S;
        const zOff = -0.048 * S + (rand() - 0.5) * 0.008 * S;

        const strip = markNamedPart(makeMesh(`bandage_strip_${i + 1}`, stripGeo, matBandage));
        strip.position.set(xOff, yStrip, zOff);
        strip.rotation.y = yaw;
        animGroup.add(strip);

        const pad = makeMesh(`bandage_pad_${i + 1}`, padGeo, matGauze);
        pad.position.set(xOff, yStrip + 0.0075 * S, zOff);
        pad.rotation.y = yaw;
        animGroup.add(pad);
    }
    stripGeo.dispose();
    padGeo.dispose();

    // Right-Front Zone: Sterile Foil Swab Packet
    const swabGeo = makeRoundedBox(0.108 * S, 0.011 * S, 0.064 * S, 0.004 * S, 1, 2.3);
    const swabMesh = markNamedPart(makeMesh('sterile_swab_packet', swabGeo, matFoil));
    swabMesh.position.set(0.076 * S, L.interiorFloorY + 0.0045 * S, 0.056 * S);
    swabMesh.rotation.y = 0.04;
    animGroup.add(swabMesh);
    swabGeo.dispose();

    // ---- 3. Rear Piano Hinge & Back-3/4 Detail ----
    const hingePlateGeo = makeRoundedBox(L.tinW * 0.72, 0.026 * S, 0.010 * S, 0.003 * S, 1, 2.2);
    const hingePlate = makeMesh('tin_hinge_plate', hingePlateGeo, matHardware);
    hingePlate.position.set(0, L.footH + L.tinH - 0.016 * S, -L.tinD * 0.5 - 0.002 * S);
    animGroup.add(hingePlate);
    hingePlateGeo.dispose();

    const knuckleGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.036 * S, 10);
    for (let i = 0; i < 5; i++) {
        const kx = (-0.30 + i * 0.15) * L.tinW;
        const kn = makeMesh(`tin_hinge_knuckle_${i + 1}`, knuckleGeo, matHardware);
        kn.rotation.z = Math.PI * 0.5;
        kn.position.set(kx, L.hingeY, L.hingeZ);
        animGroup.add(kn);
    }
    knuckleGeo.dispose();

    const pinGeo = new THREE.CylinderGeometry(L.rHinge * 0.55, L.rHinge * 0.55, L.tinW * 0.74, 8);
    const hingePin = makeMesh('tin_hinge_pin', pinGeo, matLiner);
    hingePin.rotation.z = Math.PI * 0.5;
    hingePin.position.set(0, L.hingeY, L.hingeZ);
    animGroup.add(hingePin);
    pinGeo.dispose();

    const backPlateGeo = makeRoundedBox(L.tinW * 0.56, Math.max(0.042 * S, L.tinH * 0.42), 0.010 * S, 0.004 * S, 1, 2.3);
    const backPlate = makeMesh('tin_back_emboss_plate', backPlateGeo, matTinTrim);
    backPlate.position.set(0, L.footH + L.tinH * 0.54, -L.tinD * 0.5 - 0.003 * S);
    animGroup.add(backPlate);
    backPlateGeo.dispose();

    // ---- 4. Articulated Hinged Lid (Zeroed Rest Pose + Offset Sink) ----
    const lidPivot = mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
        role: 'hinge_lid',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-110, 0] },
        defaultOpenRatio: lidOpenAmount
    });
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [L.lidOpenRad, 0, 0] });

    const lidShellGeo = bakeConvexEdgeHighlight(
        makeRecessedPanel(L.lidW, L.lidH, L.lidD, 0.016 * S, L.lidH - 0.014 * S, 0.008 * S, { upAxis: '-y' })
    );
    const lidShell = markNamedPart(makeMesh('tin_lid_shell', lidShellGeo, matTinBody));
    lidShell.position.set(0, L.lidH * 0.5 - 0.005 * S, L.lidCenterZ);
    lidOffset.add(lidShell);
    lidShellGeo.dispose();

    const lidCrownGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.lidW - 0.026 * S, 0.016 * S, L.lidD - 0.026 * S, 0.007 * S, 2, 2.5)
    );
    const lidCrown = markNamedPart(makeMesh('tin_lid_crown', lidCrownGeo, matTinBody));
    lidCrown.position.set(0, L.lidH - 0.003 * S, L.lidCenterZ);
    lidOffset.add(lidCrown);
    lidCrownGeo.dispose();

    // Sculpted 3D Medical Cross Emblem on Left Side of Lid Crown
    const crossCenterX = -L.tinW * 0.27;
    const crossY = L.lidH + 0.007 * S;
    const crossHGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.011 * S, 0.028 * S, 0.004 * S, 1, 2.4));
    const crossH = markNamedPart(makeMesh('lid_cross_bar_h', crossHGeo, matTinTrim));
    crossH.position.set(crossCenterX, crossY, L.lidCenterZ);
    lidOffset.add(crossH);
    crossHGeo.dispose();

    const crossVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.013 * S, 0.088 * S, 0.004 * S, 1, 2.4));
    const crossV = makeMesh('lid_cross_bar_v', crossVGeo, matTinTrim);
    crossV.position.set(crossCenterX, crossY + 0.001 * S, L.lidCenterZ);
    lidOffset.add(crossV);
    crossVGeo.dispose();

    // Localized Emergency Glow Indicator Strip (< 2% surface area)
    const glowPipGeo = makeRoundedBox(0.056 * S, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.2);
    const glowPip = markNamedPart(makeMesh('lid_emergency_glow_pip', glowPipGeo, matGlow, false));
    glowPip.position.set(L.tinW * 0.25, L.lidH + 0.006 * S, L.lidCenterZ + L.tinD * 0.36);
    lidOffset.add(glowPip);
    glowPipGeo.dispose();

    // Crisp Lid Graphic Decal on Right Side of Lid Crown (clear of 3D cross and glow pip)
    mountSurfaceDecal('lid_graphic_decal', lidCrown, matLidDecal, [L.tinW * 0.44, L.tinD * 0.56], {
        face: '+y',
        offsetUV: [L.tinW * 0.14, 0.008 * S],
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: lidOffset
    });

    // Crisp Front Tin Decal in unobstructed central front zone
    const frontDecalH = Math.min(0.036 * S, L.tinH * 0.28);
    mountSurfaceDecal('tin_front_label_decal', baseBodyMesh, matFrontDecal, [L.tinW * 0.46, frontDecalH], {
        face: '+z',
        offsetUV: [0, 0.004 * S],
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // ---- 5. Structure Toggle: Clasp, Side Wire Handle, Corner Rivets & Ointment Tube ----
    if (hasSideHandleAndClasp) {
        // Upper clasp hasp on lid
        const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.026 * S, 0.014 * S, 0.005 * S, 1, 2.3));
        const claspHasp = markNamedPart(makeMesh('tin_clasp_hasp', haspGeo, matHardware));
        claspHasp.position.set(0, 0.004 * S, L.lidCenterZ + L.lidD * 0.5 + 0.002 * S);
        lidOffset.add(claspHasp);
        haspGeo.dispose();

        // Lower clasp catch on front body
        const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.024 * S, 0.014 * S, 0.005 * S, 1, 2.3));
        const claspCatch = markNamedPart(makeMesh('tin_clasp_catch', catchGeo, matHardware));
        claspCatch.position.set(0, L.footH + L.tinH - 0.018 * S, L.tinD * 0.5 + 0.004 * S);
        animGroup.add(claspCatch);
        catchGeo.dispose();

        // Side wire carry handle on +X side (hero asymmetry)
        const lugGeo = makeRoundedBox(0.014 * S, 0.026 * S, 0.024 * S, 0.004 * S, 1, 2.2);
        for (const [tag, sz] of [['f', 1], ['b', -1]]) {
            const lug = makeMesh(`tin_handle_lug_${tag}`, lugGeo, matHardware);
            lug.position.set(L.tinW * 0.5 + 0.004 * S, L.footH + L.tinH * 0.56, sz * 0.064 * S);
            animGroup.add(lug);
        }
        lugGeo.dispose();

        const handlePts = [
            [L.tinW * 0.5 + 0.004 * S, L.footH + L.tinH * 0.56, 0.064 * S],
            [L.tinW * 0.5 + 0.036 * S, L.footH + L.tinH * 0.42, 0.060 * S],
            [L.tinW * 0.5 + 0.044 * S, L.footH + L.tinH * 0.36, 0],
            [L.tinW * 0.5 + 0.036 * S, L.footH + L.tinH * 0.42, -0.060 * S],
            [L.tinW * 0.5 + 0.004 * S, L.footH + L.tinH * 0.56, -0.064 * S]
        ];
        const handleGeo = makeTaperedTube(handlePts, 0.0065 * S, 14, 8, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('tin_side_wire_handle', handleGeo, matHardware)));
        handleGeo.dispose();

        // 4 chunky front corner rivets
        const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
        let rIdx = 1;
        for (const sx of [-1, 1]) {
            for (const ry of [0.34, 0.78]) {
                const riv = makeMesh(`tin_corner_rivet_${rIdx++}`, rivetGeo, matHardware);
                riv.position.set(sx * (L.tinW * 0.5 - 0.026 * S), L.footH + L.tinH * ry, L.tinD * 0.5 + 0.003 * S);
                animGroup.add(riv);
            }
        }
        rivetGeo.dispose();

        // Interior Antiseptic Ointment Tube resting atop the foil swab packet
        const tubeY = L.interiorFloorY + 0.011 * S + L.rTube - 0.002 * S;
        const tubeGeo = makeLatheProfile([
            [0, -0.056 * S],
            [L.rTube * 0.85, -0.056 * S],
            [L.rTube, -0.015 * S],
            [L.rTube * 0.92, 0.036 * S],
            [L.rTube * 0.36, 0.050 * S],
            [0, 0.050 * S]
        ], 14);
        const tubeMesh = markNamedPart(makeMesh('ointment_tube_body', tubeGeo, matTube));
        tubeMesh.rotation.z = -Math.PI * 0.5;
        tubeMesh.position.set(0.072 * S, tubeY, 0.056 * S);
        animGroup.add(tubeMesh);
        tubeGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, 0.048 * S],
            [L.rTube * 0.44, 0.048 * S],
            [L.rTube * 0.40, 0.068 * S],
            [0, 0.068 * S]
        ], 10);
        const capMesh = makeMesh('ointment_tube_cap', capGeo, matGauze);
        capMesh.rotation.z = -Math.PI * 0.5;
        capMesh.position.copy(tubeMesh.position);
        animGroup.add(capMesh);
        capGeo.dispose();
    }

    // ---- 6. Standard Sockets & Colliders ----
    addSocket('pickup_center', animGroup, [0, L.footH + L.tinH * 0.55, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('top_stack', lidOffset, [0, L.lidH + 0.010 * S, L.lidCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_bandage_tin_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}