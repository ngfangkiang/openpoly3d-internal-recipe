// Asset: rts_command_bunker | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi armored RTS command bunker on octagonal concrete plinth with recessed blast vestibule,
// firing embrasures, asymmetric generator/sandbag props, and 360-degree twin-autocannon turret + spinning radar.

export const meta = {
    id: 'rts_command_bunker',
    name: 'RTS Command Bunker',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'turret_aim', 'night_windows', 'equippable_sockets'],
    sceneTags: ['rts', 'bunker', 'command', 'fortification', 'turret', 'military', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terran_olive', options: ['terran_olive', 'steel_blue', 'desert_tan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bunkerWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.4, step: 0.3 },
        hasBarricadeAndGen: { type: 'boolean', group: 'structure', default: true },
        armorStyle: { type: 'select', group: 'structure', default: 'fortified', options: ['standard', 'fortified'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Terran Command HQ', values: { colorway: 'terran_olive', accentColor: '', bunkerWidth: 4.8, hasBarricadeAndGen: true, armorStyle: 'fortified', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Forward Outpost', values: { colorway: 'terran_olive', accentColor: '', bunkerWidth: 4.2, hasBarricadeAndGen: false, armorStyle: 'standard', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Bastion Citadel', values: { colorway: 'steel_blue', accentColor: '', bunkerWidth: 5.4, hasBarricadeAndGen: true, armorStyle: 'fortified', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Alert Bunker', values: { colorway: 'steel_blue', accentColor: '#00E5FF', bunkerWidth: 4.8, hasBarricadeAndGen: true, armorStyle: 'standard', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Heavy Fort', values: { colorway: 'desert_tan', accentColor: '#FF9E2C', bunkerWidth: 5.1, hasBarricadeAndGen: false, armorStyle: 'fortified', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_radar_relay_tower', 'rts_supply_depot', 'rts_turret_emplacement', 'rts_barrack_bay'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terran_olive', 'steel_blue', 'desert_tan'], 'terran_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bunkerWidth = clamp(options.bunkerWidth, 4.2, 5.4, 4.8);
    const hasBarricadeAndGen = options.hasBarricadeAndGen !== undefined ? Boolean(options.hasBarricadeAndGen) : true;
    const armorStyle = pick(options.armorStyle, ['standard', 'fortified'], 'fortified');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bunkerWidth, hasBarricadeAndGen, armorStyle, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terran_olive: { armor: '#556B4E', concrete: '#7A828C', trim: '#3B424A', brass: '#D4A24C', sandbag: '#B9A482', glow: '#00E5FF' },
        steel_blue: { armor: '#425B78', concrete: '#747D88', trim: '#323A44', brass: '#E0AC48', sandbag: '#9EA49E', glow: '#00E5FF' },
        desert_tan: { armor: '#B59B74', concrete: '#8E8477', trim: '#463F38', brass: '#D68A3C', sandbag: '#C9B18A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.terran_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hullW = bunkerWidth * S;
    const hullH = 1.92 * S;
    const hullD = 3.85 * S;
    const plinthH = 0.26 * S;
    const wallBaseY = plinthH - 0.02 * S;
    const roofDeckH = 0.26 * S;
    const roofTopY = wallBaseY + hullH + roofDeckH - 0.04 * S;
    const riserH = 0.40 * S;
    const turretYawY = roofTopY + riserH - 0.02 * S;

    const L = strictLayout({
        S,
        plinthW: (bunkerWidth + 1.35) * S,
        plinthD: 5.15 * S,
        plinthH,
        plinthChamfer: 0.78 * S,
        hullW,
        hullH,
        hullD,
        hullTaper: 0.88,
        wallBaseY,
        roofDeckH,
        roofTopY,
        riserH,
        turretYawY,
        turretZ: -0.06 * S,
        barrelLen: 1.48 * S,
        recoilStroke: 0.24 * S,
        isFortified: armorStyle === 'fortified',
        hasBarricadeAndGen
    });

    const matConcrete = makeMat('mat_bunker_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matArmor = makeMat('mat_bunker_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.46, metalness: 0.16,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_bunker_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.54, metalness: 0.30,
        microKind: 'metal', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_bunker_steel', 'metal_hardware', {
        color: '#9BA7B4', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_bunker_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.84
    });
    const matSandbag = makeMat('mat_bunker_sandbag', 'cloth_accent', {
        color: pal.sandbag, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_bunker_glass', 'glass_clear', {
        color: '#223A4A', roughness: 0.12, metalness: 0.22, clearcoat: 0.72, clearcoatRoughness: 0.10
    });
    const matGlow = makeMat('mat_bunker_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const cmdDecalMat = makeCanvasDecal('mat_bunker_cmd_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B3138';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.brass;
        const stripeW = 36;
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h);
            ctx2d.lineTo(sx + stripeW, h);
            ctx2d.lineTo(sx + stripeW + 26, h - 38);
            ctx2d.lineTo(sx + 26, h - 38);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#9BA7B4';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CMD-01', w * 0.5, h * 0.42, w * 0.82);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terran_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bunker_armor) matByName.mat_bunker_armor.color.set(p.armor);
        if (matByName.mat_bunker_concrete) matByName.mat_bunker_concrete.color.set(p.concrete);
        if (matByName.mat_bunker_trim) matByName.mat_bunker_trim.color.set(p.trim);
        if (matByName.mat_bunker_brass) matByName.mat_bunker_brass.color.set(p.brass);
        if (matByName.mat_bunker_sandbag) matByName.mat_bunker_sandbag.color.set(p.sandbag);
        if (matByName.mat_bunker_glow) {
            matByName.mat_bunker_glow.color.set(g);
            setDayEmissive(matByName.mat_bunker_glow, g, 0.26);
            setNightEmissive(matByName.mat_bunker_glow, g, 1.55);
        }
    });

    // ---- 1. Octagonal Concrete Foundation Plinth ----
    const hwP = L.plinthW * 0.5;
    const hdP = L.plinthD * 0.5;
    const cP = L.plinthChamfer;
    const plinthPts = [
        [-hwP + cP, -hdP], [hwP - cP, -hdP],
        [hwP, -hdP + cP], [hwP, hdP - cP],
        [hwP - cP, hdP], [-hwP + cP, hdP],
        [-hwP, hdP - cP], [-hwP, -hdP + cP]
    ];
    const plinthGeo = makeBeveledExtrude(plinthPts, L.plinthH, 0.04 * S, { axis: 'y', cornerRadius: 0.06 * S, bevelSegments: 2 });
    const plinthMesh = markNamedPart(makeMesh('bunker_plinth', plinthGeo, matConcrete));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const apronStep = makeMesh('bunker_entry_apron', makeRoundedBox(1.76 * S, 0.14 * S, 0.68 * S, 0.03 * S, 2, 2.4), matTrim);
    apronStep.position.set(0, L.plinthH + 0.05 * S, L.hullD * 0.5 + 0.18 * S);
    animGroup.add(apronStep);

    // ---- 2. Primary Armored Bunker Casemate Hull ----
    const hullMesh = markNamedPart(makeMesh('bunker_main_hull', makeRoundedBox(L.hullW, L.hullH, L.hullD, 0.14 * S, 2, 2.4, L.hullTaper), matArmor));
    hullMesh.position.set(0, L.wallBaseY + L.hullH * 0.5, 0);
    animGroup.add(hullMesh);

    const dadoSkirt = makeMesh('bunker_concrete_skirt', makeRoundedBox(L.hullW + 0.18 * S, 0.48 * S, L.hullD + 0.18 * S, 0.08 * S, 2, 2.45, 0.94), matConcrete);
    dadoSkirt.position.set(0, L.wallBaseY + 0.24 * S, 0);
    animGroup.add(dadoSkirt);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, L.hullH + 0.06 * S, 0.76 * S, 0.08 * S, 2, 2.45, 0.82));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bMesh = makeMesh(`bunker_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matConcrete);
            bMesh.position.set(sx * (L.hullW * 0.44), L.wallBaseY + L.hullH * 0.5, sz * (L.hullD * 0.43));
            animGroup.add(bMesh);
        }
    }
    buttressGeo.dispose();

    const roofW = L.hullW * L.hullTaper + 0.18 * S;
    const roofD = L.hullD * L.hullTaper + 0.18 * S;
    const roofDeck = markNamedPart(makeMesh('bunker_roof_deck', bakeConvexEdgeHighlight(makeRoundedBox(roofW, L.roofDeckH, roofD, 0.07 * S, 2, 2.45, 0.95)), matTrim));
    roofDeck.position.set(0, L.roofTopY - L.roofDeckH * 0.5, 0);
    animGroup.add(roofDeck);

    // Roof corner bollards & top-down exhaust louver bays
    const lugGeo = makeRoundedBox(0.24 * S, 0.14 * S, 0.24 * S, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const lug = makeMesh(`bunker_roof_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lugGeo, matBrass);
            lug.position.set(sx * (roofW * 0.41), L.roofTopY + 0.05 * S, sz * (roofD * 0.40));
            animGroup.add(lug);
        }
    }
    lugGeo.dispose();

    const roofVentGeo = makeRecessedPanel(0.78 * S, 0.12 * S, 0.58 * S, 0.07 * S, 0.07 * S, 0.015 * S, { upAxis: '+y' });
    for (const sx of [-1, 1]) {
        const rv = makeMesh(`bunker_roof_vent_${sx > 0 ? 'l' : 'r'}`, roofVentGeo, matSteel);
        rv.position.set(sx * (roofW * 0.28), L.roofTopY + 0.03 * S, -roofD * 0.28);
        animGroup.add(rv);
    }
    roofVentGeo.dispose();

    // ---- 3. Recessed Front Armored Blast Vestibule & CMD-01 Header ----
    const entryZ = L.hullD * 0.5 * 0.94 + 0.08 * S;
    const entryHousing = markNamedPart(makeMesh('bunker_blast_door', makeRecessedPanel(1.38 * S, 1.44 * S, 0.46 * S, 0.15 * S, 0.22 * S, 0.03 * S), matTrim));
    entryHousing.position.set(0, L.wallBaseY + 0.72 * S, entryZ);
    animGroup.add(entryHousing);

    const doorLeafL = makeMesh('bunker_door_leaf_l', makeRoundedBox(0.49 * S, 1.08 * S, 0.08 * S, 0.02 * S, 1, 2.5), matSteel);
    doorLeafL.position.set(0.26 * S, L.wallBaseY + 0.72 * S, entryZ + 0.03 * S);
    const doorLeafR = makeMesh('bunker_door_leaf_r', makeRoundedBox(0.49 * S, 1.08 * S, 0.08 * S, 0.02 * S, 1, 2.5), matSteel);
    doorLeafR.position.set(-0.26 * S, L.wallBaseY + 0.72 * S, entryZ + 0.03 * S);
    animGroup.add(doorLeafL, doorLeafR);

    const entryLintel = markNamedPart(makeMesh('bunker_entry_lintel', bakeConvexEdgeHighlight(makeRoundedBox(1.52 * S, 0.34 * S, 0.38 * S, 0.04 * S, 2, 2.45)), matArmor));
    entryLintel.position.set(0, L.wallBaseY + 1.56 * S, entryZ + 0.04 * S);
    animGroup.add(entryLintel);

    mountSurfaceDecal('bunker_cmd_badge', entryLintel, cmdDecalMat, [0.92 * S, 0.28 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });

    const entryBeacon = makeMesh('bunker_entry_beacon', makeRoundedBox(0.44 * S, 0.07 * S, 0.08 * S, 0.015 * S, 1, 2.5), matGlow, false);
    entryBeacon.position.set(0, L.wallBaseY + 1.34 * S, entryZ + 0.23 * S);
    animGroup.add(entryBeacon);

    // ---- 4. Armored Firing Embrasures & Rear Maintenance Bay ----
    const slitY = L.wallBaseY + 1.18 * S;
    const taperAtSlit = 1 - (1 - L.hullTaper) * ((slitY - L.wallBaseY) / L.hullH);
    const slopeZ = Math.atan2(L.hullD * 0.5 * (1 - L.hullTaper), L.hullH);
    const slopeX = Math.atan2(L.hullW * 0.5 * (1 - L.hullTaper), L.hullH);

    const slitFrameGeo = makeRecessedPanel(1.24 * S, 0.44 * S, 0.26 * S, 0.08 * S, 0.14 * S, 0.02 * S);
    const slitGlassGeo = makeRoundedBox(1.02 * S, 0.24 * S, 0.05 * S, 0.01 * S, 1, 2.6);
    const slitGlowGeo = makeRoundedBox(0.92 * S, 0.09 * S, 0.03 * S, 0.008 * S, 1, 2.6);

    const frontSideSlitGeo = makeRecessedPanel(0.76 * S, 0.40 * S, 0.24 * S, 0.07 * S, 0.12 * S, 0.018 * S);
    const frontSideGlassGeo = makeRoundedBox(0.58 * S, 0.22 * S, 0.05 * S, 0.01 * S, 1, 2.6);
    const frontSideGlowGeo = makeRoundedBox(0.50 * S, 0.08 * S, 0.03 * S, 0.008 * S, 1, 2.6);

    for (const sx of [-1, 1]) {
        const fz = L.hullD * 0.5 * taperAtSlit + 0.06 * S;
        const fx = sx * (L.hullW * 0.28);
        const fFrame = makeMesh(`bunker_front_slit_${sx > 0 ? 'l' : 'r'}`, frontSideSlitGeo, matTrim);
        fFrame.position.set(fx, slitY, fz);
        fFrame.rotation.x = -slopeZ;
        const fGlass = makeMesh(`bunker_front_glass_${sx > 0 ? 'l' : 'r'}`, frontSideGlassGeo, matGlass, false);
        fGlass.position.set(fx, slitY, fz + 0.02 * S);
        fGlass.rotation.x = -slopeZ;
        const fGlow = makeMesh(`bunker_front_glow_${sx > 0 ? 'l' : 'r'}`, frontSideGlowGeo, matGlow, false);
        fGlow.position.set(fx, slitY, fz + 0.045 * S);
        fGlow.rotation.x = -slopeZ;
        animGroup.add(fFrame, fGlass, fGlow);

        const sideX = sx * (L.hullW * 0.5 * taperAtSlit + 0.06 * S);
        const ry = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        const sFrame = makeMesh(`bunker_side_slit_${sx > 0 ? 'l' : 'r'}`, slitFrameGeo, matTrim);
        sFrame.position.set(sideX, slitY, 0.12 * S);
        sFrame.rotation.set(0, ry, 0);
        sFrame.rotateX(-slopeX);
        const sGlass = makeMesh(`bunker_side_glass_${sx > 0 ? 'l' : 'r'}`, slitGlassGeo, matGlass, false);
        sGlass.position.set(sideX + sx * 0.02 * S, slitY, 0.12 * S);
        sGlass.rotation.set(0, ry, 0);
        sGlass.rotateX(-slopeX);
        const sGlow = makeMesh(`bunker_side_glow_${sx > 0 ? 'l' : 'r'}`, slitGlowGeo, matGlow, false);
        sGlow.position.set(sideX + sx * 0.045 * S, slitY, 0.12 * S);
        sGlow.rotation.set(0, ry, 0);
        sGlow.rotateX(-slopeX);
        animGroup.add(sFrame, sGlass, sGlow);
    }
    slitFrameGeo.dispose(); slitGlassGeo.dispose(); slitGlowGeo.dispose();
    frontSideSlitGeo.dispose(); frontSideGlassGeo.dispose(); frontSideGlowGeo.dispose();

    // Rear maintenance hatch & cooling pipes (back_34 polish)
    const rearZ = -(L.hullD * 0.5 * 0.94 + 0.06 * S);
    const rearHatch = markNamedPart(makeMesh('bunker_rear_hatch', makeRecessedPanel(1.32 * S, 1.06 * S, 0.28 * S, 0.11 * S, 0.14 * S, 0.02 * S, { upAxis: '-z' }), matTrim));
    rearHatch.position.set(0, L.wallBaseY + 0.88 * S, rearZ);
    animGroup.add(rearHatch);

    for (const sx of [-1, 1]) {
        const px = sx * 0.96 * S;
        makeStrutBetween(`bunker_rear_pipe_${sx > 0 ? 'l' : 'r'}`, [px, L.wallBaseY + 0.28 * S, rearZ - 0.06 * S], [px, L.wallBaseY + 1.56 * S, rearZ + 0.10 * S], 0.065 * S, matSteel, { parent: animGroup, embed: 0.04 * S });
    }

    // ---- 5. Fortified Armor Upgrade (Structure Knob) ----
    if (L.isFortified) {
        const glacisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.72 * S, L.hullD * 0.58, 0.05 * S, 2, 2.4, 0.78));
        for (const sx of [-1, 1]) {
            const glacis = makeMesh(`bunker_glacis_${sx > 0 ? 'l' : 'r'}`, glacisGeo, matArmor);
            glacis.position.set(sx * (L.hullW * 0.5 + 0.14 * S), L.wallBaseY + 0.36 * S, 0);
            animGroup.add(glacis);
        }
        glacisGeo.dispose();

        const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 1.44 * S, 0.03 * S, 1, 2.4));
        for (const sx of [-1, 1]) {
            const brow = makeMesh(`bunker_slit_brow_${sx > 0 ? 'l' : 'r'}`, browGeo, matBrass);
            brow.position.set(sx * (L.hullW * 0.5 * taperAtSlit + 0.14 * S), slitY + 0.28 * S, 0.12 * S);
            brow.rotation.z = -sx * 0.22;
            animGroup.add(brow);
        }
        browGeo.dispose();
    }

    // ---- 6. Asymmetric Generator, Barricade & Comms Mast (Clamped Inside Plinth, Strictly Below Turret Sweep) ----
    if (L.hasBarricadeAndGen) {
        // Rear-right auxiliary power generator (strictly clamped inside plinth)
        const genW = 0.72 * S;
        const genH = 0.96 * S;
        const genD = 1.12 * S;
        const genX = Math.max(-(L.plinthW * 0.5 - genW * 0.5 - 0.12 * S), -(L.hullW * 0.5 + 0.30 * S));
        const genZ = -L.hullD * 0.22;
        const genBody = markNamedPart(makeMesh('bunker_aux_generator', bakeConvexEdgeHighlight(makeRoundedBox(genW, genH, genD, 0.06 * S, 2, 2.45)), matTrim));
        genBody.position.set(genX, L.plinthH + genH * 0.5 - 0.02 * S, genZ);
        animGroup.add(genBody);

        const genCore = makeMesh('bunker_gen_core', makeRoundedBox(0.10 * S, 0.36 * S, 0.56 * S, 0.02 * S, 1, 2.5), matGlow, false);
        genCore.position.set(genX - genW * 0.48, L.plinthH + genH * 0.54, genZ);
        animGroup.add(genCore);

        const rStack = 0.075 * S;
        const stackGeo = makeLatheProfile([[0, 0], [rStack * 1.25, 0], [rStack * 1.25, 0.08 * S], [rStack, 0.10 * S], [rStack, 0.62 * S], [rStack * 1.32, 0.68 * S], [0, 0.68 * S]], 10);
        for (const dz of [-0.26 * S, 0.26 * S]) {
            const stack = makeMesh(`bunker_gen_stack_${dz > 0 ? 'f' : 'b'}`, stackGeo, matSteel);
            stack.position.set(genX - 0.06 * S, L.plinthH + genH - 0.04 * S, genZ + dz);
            animGroup.add(stack);
        }
        stackGeo.dispose();

        makeStrutBetween('bunker_gen_conduit', [genX + genW * 0.35, L.plinthH + 0.58 * S, genZ], [-(L.hullW * 0.46), L.plinthH + 0.68 * S, genZ], 0.07 * S, matBrass, { parent: animGroup, embed: 0.04 * S });

        // Front-left sandbag barricade & ammo crate (clamped inside plinth)
        const bagGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.45, scaleY: 0.62, scaleZ: 0.85, seed: 17 });
        const bagBaseX = Math.min(L.plinthW * 0.5 - 0.68 * S, L.hullW * 0.33);
        const bagBaseZ = Math.min(L.plinthD * 0.5 - 0.42 * S, L.hullD * 0.5 + 0.34 * S);
        const bagCoords = [
            [bagBaseX - 0.28 * S, L.plinthH + 0.12 * S, bagBaseZ, 0.12],
            [bagBaseX + 0.24 * S, L.plinthH + 0.12 * S, bagBaseZ - 0.06 * S, -0.18],
            [bagBaseX - 0.02 * S, L.plinthH + 0.33 * S, bagBaseZ - 0.03 * S, 0.04],
            [bagBaseX + 0.52 * S, L.plinthH + 0.12 * S, bagBaseZ - 0.34 * S, -0.68]
        ];
        for (let i = 0; i < bagCoords.length; i++) {
            const [bx, by, bz, bry] = bagCoords[i];
            const bag = makeMesh(`bunker_sandbag_${i + 1}`, bagGeo, matSandbag);
            bag.position.set(bx, by, bz);
            bag.rotation.set((rand() - 0.5) * 0.06, bry, (rand() - 0.5) * 0.06);
            animGroup.add(bag);
        }
        bagGeo.dispose();

        const crateMesh = markNamedPart(makeMesh('bunker_ammo_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.38 * S, 0.42 * S, 0.03 * S, 1, 2.5)), matArmor));
        crateMesh.position.set(bagBaseX - 0.04 * S, L.plinthH + 0.18 * S, bagBaseZ - 0.44 * S);
        crateMesh.rotation.y = 0.24;
        animGroup.add(crateMesh);
    }

    // ---- 7. Roof Turret Pedestal & Rotary Weapon Hierarchy ----
    const rRiser = 0.98 * S;
    const riserGeo = makeLatheProfile([
        [0, 0], [rRiser * 1.12, 0], [rRiser * 1.08, 0.12 * S],
        [rRiser * 0.96, 0.18 * S], [rRiser * 0.92, L.riserH], [0, L.riserH]
    ], 16);
    const riserMesh = markNamedPart(makeMesh('bunker_turret_riser', riserGeo, matConcrete));
    riserMesh.position.set(0, L.roofTopY - 0.03 * S, L.turretZ);
    animGroup.add(riserMesh);

    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.turretYawY, L.turretZ], {
        role: 'turret_yaw',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const turretHousing = markNamedPart(makeMesh('turret_housing', bakeConvexEdgeHighlight(makeRoundedBox(1.52 * S, 0.64 * S, 1.66 * S, 0.11 * S, 2, 2.4, 0.84)), matArmor));
    turretHousing.position.set(0, 0.30 * S, -0.04 * S);
    turretYawPivot.add(turretHousing);

    const turretBustle = makeMesh('turret_rear_bustle', bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.46 * S, 0.62 * S, 0.07 * S, 2, 2.45)), matTrim);
    turretBustle.position.set(0, 0.34 * S, -0.92 * S);
    turretYawPivot.add(turretBustle);

    const rHatch = 0.34 * S;
    const cmdHatchGeo = makeLatheProfile([[0, 0], [rHatch, 0], [rHatch * 0.92, 0.14 * S], [rHatch * 0.72, 0.20 * S], [0, 0.20 * S]], 12);
    const cmdHatch = makeMesh('turret_cmd_hatch', cmdHatchGeo, matTrim);
    cmdHatch.position.set(-0.26 * S, 0.60 * S, -0.08 * S);
    turretYawPivot.add(cmdHatch);

    const opticBox = makeMesh('turret_optic_pod', makeRoundedBox(0.32 * S, 0.22 * S, 0.30 * S, 0.03 * S, 1, 2.5), matTrim);
    opticBox.position.set(-0.32 * S, 0.74 * S, 0.32 * S);
    const opticLens = makeMesh('turret_optic_lens', makeRoundedBox(0.20 * S, 0.10 * S, 0.05 * S, 0.01 * S, 1, 2.6), matGlow, false);
    opticLens.position.set(-0.32 * S, 0.74 * S, 0.46 * S);
    turretYawPivot.add(opticBox, opticLens);

    if (L.isFortified) {
        const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.48 * S, 1.18 * S, 0.04 * S, 2, 2.45));
        for (const sx of [-1, 1]) {
            const cheek = makeMesh(`turret_cheek_shield_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matBrass);
            cheek.position.set(sx * 0.80 * S, 0.30 * S, 0.06 * S);
            cheek.rotation.z = sx * 0.14;
            turretYawPivot.add(cheek);
        }
        cheekGeo.dispose();
    }

    // Spinning Tactical Radar Dish mounted on rear-left turret bustle (zero sweep collision)
    const radarPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYawPivot, [0.44 * S, 0.58 * S, -0.76 * S], {
        role: 'radar_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y' }
    }));

    const rMast = 0.075 * S;
    const radarMastGeo = makeLatheProfile([[0, 0], [rMast * 1.4, 0], [rMast, 0.12 * S], [rMast * 0.85, 0.44 * S], [0, 0.44 * S]], 10);
    const radarMast = makeMesh('radar_mast', radarMastGeo, matSteel);
    radarPivot.add(radarMast);

    const rDish = 0.44 * S;
    const dishGeo = makeLatheProfile([
        [0, 0], [rDish * 0.45, 0.04 * S], [rDish * 0.88, 0.14 * S],
        [rDish, 0.20 * S], [rDish * 0.94, 0.24 * S], [rDish * 0.42, 0.11 * S], [0, 0.08 * S]
    ], 14);
    const radarDish = markNamedPart(makeMesh('radar_dish', dishGeo, matConcrete));
    radarDish.position.set(0, 0.48 * S, 0.06 * S);
    radarDish.rotation.x = Math.PI * 0.36;
    radarPivot.add(radarDish);

    makeStrutBetween('radar_feed_horn', [0, 0.48 * S, 0.08 * S], [0, 0.62 * S, 0.38 * S], 0.025 * S, matBrass, { parent: radarPivot, embed: 0.02 * S });
    const radarTip = makeMesh('radar_emitter_tip', makeRoundedBox(0.09 * S, 0.09 * S, 0.09 * S, 0.02 * S, 1, 2.6), matGlow, false);
    radarTip.position.set(0, 0.62 * S, 0.38 * S);
    radarPivot.add(radarTip);

    // Barrel Pitch -> Recoil Prismatic Slide -> Twin Autocannons
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, 0.30 * S, 0.62 * S], {
        role: 'barrel_pitch',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-28, 10] }
    }));

    const mantlet = markNamedPart(makeMesh('turret_mantlet', bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.40 * S, 0.44 * S, 0.07 * S, 2, 2.45)), matTrim));
    mantlet.position.set(0, 0, 0.10 * S);
    barrelPitchPivot.add(mantlet);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0], {
        role: 'barrel_recoil',
        kind: 'prismatic_slide',
        axes: ['z'],
        slideAxis: [0, 0, -1],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const rBarrel = 0.085 * S;
    const barrelGeo = makeLatheProfile([
        [0, 0], [rBarrel * 1.42, 0], [rBarrel * 1.42, 0.44 * S],
        [rBarrel * 1.10, 0.48 * S], [rBarrel * 0.94, L.barrelLen - 0.24 * S],
        [rBarrel * 1.38, L.barrelLen - 0.20 * S], [rBarrel * 1.38, L.barrelLen], [0, L.barrelLen]
    ], 12);
    for (const sx of [-1, 1]) {
        const barrel = markNamedPart(makeMesh(`turret_barrel_${sx > 0 ? 'l' : 'r'}`, barrelGeo, matSteel));
        barrel.position.set(sx * 0.22 * S, 0, 0.18 * S);
        barrel.rotation.x = Math.PI * 0.5;
        recoilPivot.add(barrel);
    }
    barrelGeo.dispose();

    const barrelClamp = makeMesh('turret_barrel_clamp', makeRoundedBox(0.64 * S, 0.20 * S, 0.22 * S, 0.03 * S, 1, 2.5), matBrass);
    barrelClamp.position.set(0, 0, 0.72 * S);
    recoilPivot.add(barrelClamp);

    // ---- 8. Standard Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.hullD * 0.5 + 0.44 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', turretYawPivot, [0, 0.64 * S, -0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.20 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('mount_point_1', animGroup, [roofW * 0.34, L.roofTopY, roofD * 0.30], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthMesh, { name: 'col_bunker_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([hullMesh, roofDeck, entryHousing], { name: 'col_bunker_hull', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([turretHousing, turretBustle], { name: 'col_bunker_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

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