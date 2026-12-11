// Asset: battle_tech_laboratory | Pack: rts_base | OpenPoly3D V1.0 Recipe
// RTS Battle Tech Laboratory with armored bunker hull, quantum containment chamber,
// rotating tactical radar array, cryo-coolant manifold, and localized day/night telemetry.

export const meta = {
    id: 'battle_tech_laboratory',
    name: 'Battle Tech Laboratory',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'rotating_scanner', 'tech_core'],
    sceneTags: ['building', 'rts', 'laboratory', 'tech_center', 'scifi', 'military', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'allied_cobalt', options: ['allied_cobalt', 'vanguard_crimson', 'aegis_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.4, step: 0.3 },
        labTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        hasCommsArray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Allied Tech Lab',
            values: { colorway: 'allied_cobalt', accentColor: '', footprintWidth: 4.8, labTiers: 2, hasCommsArray: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Field Research Bunker',
            values: { colorway: 'aegis_olive', accentColor: '', footprintWidth: 4.2, labTiers: 1, hasCommsArray: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Command Science Citadel',
            values: { colorway: 'vanguard_crimson', accentColor: '', footprintWidth: 5.4, labTiers: 2, hasCommsArray: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Ops Quantum Lab',
            values: { colorway: 'allied_cobalt', accentColor: '#00E5FF', footprintWidth: 5.1, labTiers: 2, hasCommsArray: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Low-Profile Relay Lab',
            values: { colorway: 'aegis_olive', accentColor: '#FF9E2C', footprintWidth: 4.8, labTiers: 1, hasCommsArray: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_power_plant', 'rts_war_factory', 'rts_laser_turret', 'rts_command_center'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['allied_cobalt', 'vanguard_crimson', 'aegis_olive'], 'allied_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.2, 5.4, 4.8);
    const labTiers = clampInt(options.labTiers, 1, 2, 2);
    const hasCommsArray = options.hasCommsArray !== undefined ? Boolean(options.hasCommsArray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, labTiers, hasCommsArray, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        allied_cobalt: {
            armor: '#D2DAE4', trim: '#2A63B8', concrete: '#727B86', steel: '#3B434E',
            brass: '#D4A24C', tank: '#8CA3BA', glow: '#00E5FF'
        },
        vanguard_crimson: {
            armor: '#CFC9C2', trim: '#B8323C', concrete: '#6A6E75', steel: '#353A42',
            brass: '#CFA04A', tank: '#94867E', glow: '#FF9E2C'
        },
        aegis_olive: {
            armor: '#C8CEBE', trim: '#466B47', concrete: '#6F756D', steel: '#39403A',
            brass: '#C99B45', tank: '#7D8E7A', glow: '#3DF5A8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.allied_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = 0.92;
    const plinthW = (footprintWidth + 1.16) * S;
    const plinthD = 4.75 * S;
    const plinthH = 0.28 * S;
    const wallW = footprintWidth * S;
    const wallH = 2.18 * S;
    const wallD = 3.55 * S;
    const wallBaseY = plinthH - 0.02 * S;
    const roofDeckY = wallBaseY + wallH;
    const upperW = wallW * 0.64;
    const upperH = 1.24 * S;
    const upperD = wallD * 0.66;
    const upperTopY = roofDeckY + (labTiers >= 2 ? upperH : 0.22 * S);

    const L = strictLayout({
        S,
        labTiers,
        hasCommsArray,
        wallTaper,
        plinthW, plinthD, plinthH,
        wallW, wallH, wallD, wallBaseY, roofDeckY,
        upperW, upperH, upperD, upperTopY,
        rDome: 0.72 * S,
        rCore: 0.30 * S,
        rDish: 0.62 * S,
        rTank: 0.24 * S,
        doorX: -0.46 * S,
        obsX: 1.02 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matConcrete = makeMat('mat_lab_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matArmor = makeMat('mat_lab_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_lab_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.48, metalness: 0.18, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_lab_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_lab_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.86
    });
    const matTank = makeMat('mat_lab_tank', 'secondary_trim', {
        color: pal.tank, roughness: 0.38, metalness: 0.34, hdrMetalness: 0.62
    });
    const matGlass = makeMat('mat_lab_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false
    });
    const matGlow = makeMat('mat_lab_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matCoreGlow = makeMat('mat_lab_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    registerMaterialEffect(matCoreGlow, { pulseHz: 0.85, pulseAmpRange: [0.75, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.allied_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lab_concrete) matByName.mat_lab_concrete.color.set(p.concrete);
        if (matByName.mat_lab_armor) matByName.mat_lab_armor.color.set(p.armor);
        if (matByName.mat_lab_trim) matByName.mat_lab_trim.color.set(p.trim);
        if (matByName.mat_lab_steel) matByName.mat_lab_steel.color.set(p.steel);
        if (matByName.mat_lab_brass) matByName.mat_lab_brass.color.set(p.brass);
        if (matByName.mat_lab_tank) matByName.mat_lab_tank.color.set(p.tank);
        if (matByName.mat_lab_glow) {
            matByName.mat_lab_glow.color.set(g);
            setDayEmissive(matByName.mat_lab_glow, g, 0.30);
            setNightEmissive(matByName.mat_lab_glow, g, 1.55);
        }
        if (matByName.mat_lab_core_glow) {
            matByName.mat_lab_core_glow.color.set(g);
            setDayEmissive(matByName.mat_lab_core_glow, g, 0.65);
            setNightEmissive(matByName.mat_lab_core_glow, g, 1.85);
        }
    });

    // ---- 1. Foundation Plinth & Corner Bollards ----
    const plinth = markNamedPart(makeMesh(
        'lab_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, L.smooth, 0.96),
        matConcrete
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const apron = makeMesh(
        'lab_plinth_apron',
        makeRoundedBox(L.wallW + 0.36 * S, 0.14 * S, L.wallD + 0.36 * S, 0.04 * S, 2, 2.5),
        matSteel
    );
    apron.position.set(0, L.plinthH + 0.04 * S, 0);
    animGroup.add(apron);

    const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.24 * S, 0.04 * S, 2, 2.5, 0.88));
    const bollardCapGeo = makeRoundedBox(0.18 * S, 0.06 * S, 0.18 * S, 0.015 * S, 1, 2.5);
    const bxLim = L.plinthW * 0.5 - 0.24 * S;
    const bzLim = L.plinthD * 0.5 - 0.24 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const b = makeMesh(`lab_bollard_${tag}`, bollardGeo, matSteel);
            b.position.set(sx * bxLim, L.plinthH + 0.14 * S, sz * bzLim);
            const cap = makeMesh(`lab_bollard_cap_${tag}`, bollardCapGeo, matBrass);
            cap.position.set(sx * bxLim, L.plinthH + 0.33 * S, sz * bzLim);
            animGroup.add(b, cap);
        }
    }
    bollardGeo.dispose();
    bollardCapGeo.dispose();

    // ---- 2. Primary Lower Bunker Hull, Buttresses & Cornice ----
    const lowerHull = markNamedPart(makeMesh(
        'lab_lower_hull',
        makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.10 * S, 2, L.smooth, L.wallTaper),
        matArmor
    ));
    lowerHull.position.set(0, L.wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(lowerHull);

    const factionBand = makeMesh(
        'lab_faction_band',
        makeRoundedBox(L.wallW * 0.995, 0.32 * S, L.wallD * 0.995, 0.05 * S, 2, 2.5, 0.985),
        matTrim
    );
    factionBand.position.set(0, L.wallBaseY + L.wallH * 0.62, 0);
    animGroup.add(factionBand);

    const midCornice = markNamedPart(makeMesh(
        'lab_mid_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * 0.96, 0.24 * S, L.wallD * 0.96, 0.06 * S, 2, 2.5)),
        matSteel
    ));
    midCornice.position.set(0, L.roofDeckY - 0.04 * S, 0);
    animGroup.add(midCornice);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, L.wallH * 0.94, 0.42 * S, 0.06 * S, 2, 2.45, 0.72));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bt = makeMesh(`lab_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matConcrete);
            bt.position.set(sx * (L.wallW * 0.46), L.wallBaseY + L.wallH * 0.47, sz * (L.wallD * 0.46));
            animGroup.add(bt);
        }
    }
    buttressGeo.dispose();

    // ---- 3. Front Blast-Door Vestibule (+Z) & Entry Steps ----
    const taperAtDoor = 1 - (1 - L.wallTaper) * (0.76 * S / L.wallH);
    const doorZ = L.wallD * 0.5 * taperAtDoor + 0.14 * S;
    const doorFrame = markNamedPart(makeMesh(
        'lab_blast_door_frame',
        makeRecessedPanel(1.26 * S, 1.56 * S, 0.32 * S, 0.14 * S, 0.20 * S, 0.025 * S),
        matSteel
    ));
    doorFrame.position.set(L.doorX, L.wallBaseY + 0.80 * S, doorZ);
    animGroup.add(doorFrame);

    const doorLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 1.24 * S, 0.08 * S, 0.02 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const leaf = makeMesh(`lab_blast_door_${sx > 0 ? 'l' : 'r'}`, doorLeafGeo, matTrim);
        leaf.position.set(L.doorX + sx * 0.24 * S, L.wallBaseY + 0.78 * S, doorZ - 0.04 * S);
        animGroup.add(leaf);
    }
    doorLeafGeo.dispose();

    const entryCanopy = makeMesh(
        'lab_entry_canopy',
        bakeConvexEdgeHighlight(makeRoundedBox(1.58 * S, 0.18 * S, 0.68 * S, 0.04 * S, 2, 2.5)),
        matSteel
    );
    entryCanopy.position.set(L.doorX, L.wallBaseY + 1.66 * S, doorZ + 0.24 * S);
    animGroup.add(entryCanopy);

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `entry_strut_${sx > 0 ? 'l' : 'r'}`,
            [L.doorX + sx * 0.62 * S, L.wallBaseY + 1.18 * S, doorZ - 0.02 * S],
            [L.doorX + sx * 0.62 * S, L.wallBaseY + 1.62 * S, doorZ + 0.46 * S],
            0.04 * S, matBrass, { parent: animGroup, embed: 0.03 * S }
        );
    }

    const entrySteps = makeMesh(
        'lab_entry_ramp',
        makeRoundedBox(1.36 * S, 0.14 * S, 0.44 * S, 0.03 * S, 2, 2.4, 0.92),
        matConcrete
    );
    entrySteps.position.set(L.doorX, L.plinthH + 0.05 * S, Math.min(doorZ + 0.28 * S, L.plinthD * 0.5 - 0.26 * S));
    animGroup.add(entrySteps);

    const badgeMat = makeCanvasDecal('mat_lab_badge_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', {
            bgColor: '#1C2634', primaryColor: pal.trim, accentColor: glowHex
        });
        ctx2d.fillStyle = 'rgba(18, 26, 36, 0.82)';
        ctx2d.fillRect(w * 0.10, h * 0.30, w * 0.80, h * 0.40);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(w * 0.10, h * 0.30, w * 0.80, h * 0.40);
        ctx2d.fillStyle = '#F2F7FC';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('TECH LAB 04', w * 0.5, h * 0.50, w * 0.72);
    }, { width: 512, height: 256, roughness: 0.32, metalness: 0.22 });
    mountSurfaceDecal('lab_entry_sign', entryCanopy, badgeMat, [0.92 * S, 0.16 * S], {
        face: '+z', surfaceOffset: 0.012 * S, conformToSurface: 'auto', parent: animGroup
    });

    // ---- 4. Observation Viewports (+Z, +X, -X) ----
    const winY = L.wallBaseY + 1.24 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - L.wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    const obsFrame = markNamedPart(makeMesh(
        'lab_front_obs_bay',
        makeRecessedPanel(1.38 * S, 0.74 * S, 0.22 * S, 0.10 * S, 0.12 * S, 0.02 * S),
        matSteel
    ));
    obsFrame.position.set(L.obsX, winY, L.wallD * 0.5 * taperAtWin + 0.05 * S);
    obsFrame.rotation.x = -slopeZ;
    animGroup.add(obsFrame);

    const obsScreen = makeMesh('lab_front_obs_glow', makeRoundedBox(1.14 * S, 0.50 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    obsScreen.position.set(L.obsX, winY, L.wallD * 0.5 * taperAtWin + 0.07 * S);
    obsScreen.rotation.x = -slopeZ;
    animGroup.add(obsScreen);

    const obsVisor = makeMesh('lab_front_obs_visor', makeRoundedBox(1.48 * S, 0.10 * S, 0.30 * S, 0.025 * S, 1, 2.5), matTrim);
    obsVisor.position.set(L.obsX, winY + 0.40 * S, L.wallD * 0.5 * taperAtWin + 0.12 * S);
    obsVisor.rotation.x = 0.22;
    animGroup.add(obsVisor);

    const sideWinFrameGeo = makeRecessedPanel(1.18 * S, 0.62 * S, 0.20 * S, 0.09 * S, 0.10 * S, 0.018 * S);
    const sideWinGlowGeo = makeRoundedBox(0.96 * S, 0.42 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    for (const [si, sx, ry] of [[1, -1, -Math.PI * 0.5], [2, 1, Math.PI * 0.5]]) {
        const wx = sx * (L.wallW * 0.5 * taperAtWin + 0.04 * S);
        const sf = makeMesh(`lab_side_win_frame_${si}`, sideWinFrameGeo, matSteel);
        sf.position.set(wx, winY + 0.12 * S, -0.25 * S);
        sf.rotation.set(0, ry, 0);
        sf.rotateX(-slopeX);
        const sg = makeMesh(`lab_side_win_glow_${si}`, sideWinGlowGeo, matGlow, false);
        sg.position.set(wx + sx * 0.02 * S, winY + 0.12 * S, -0.25 * S);
        sg.rotation.set(0, ry, 0);
        sg.rotateX(-slopeX);
        animGroup.add(sf, sg);
    }
    sideWinFrameGeo.dispose();
    sideWinGlowGeo.dispose();

    // ---- 5. Rear Exhaust & Cooling Stacks (-Z Back-3/4 Detail) ----
    const rearZ = -(L.wallD * 0.5 * taperAtWin + 0.08 * S);
    const rearExhaustBay = markNamedPart(makeMesh(
        'lab_rear_exhaust_bay',
        makeRecessedPanel(1.64 * S, 1.02 * S, 0.26 * S, 0.12 * S, 0.14 * S, 0.02 * S),
        matSteel
    ));
    rearExhaustBay.position.set(0, L.wallBaseY + 1.05 * S, rearZ);
    rearExhaustBay.rotation.y = Math.PI;
    animGroup.add(rearExhaustBay);

    const louverGeo = makeRoundedBox(1.36 * S, 0.08 * S, 0.14 * S, 0.015 * S, 1, 2.5);
    for (let li = 0; li < 4; li++) {
        const lv = makeMesh(`lab_rear_louver_${li + 1}`, louverGeo, matArmor);
        lv.position.set(0, L.wallBaseY + (0.74 + li * 0.20) * S, rearZ - 0.06 * S);
        lv.rotation.x = 0.28;
        animGroup.add(lv);
    }
    louverGeo.dispose();

    const stackProfile = [
        [0, 0], [0.22 * S, 0], [0.22 * S, 0.14 * S], [0.16 * S, 0.20 * S],
        [0.15 * S, 1.38 * S], [0.20 * S, 1.44 * S], [0.19 * S, 1.56 * S], [0, 1.56 * S]
    ];
    const stackGeo = makeLatheProfile(stackProfile, 12);
    for (const sx of [-1, 1]) {
        const stX = sx * (L.wallW * 0.28);
        const stZ = -(L.wallD * 0.5 + 0.18 * S);
        const stack = makeMesh(`lab_exhaust_stack_${sx > 0 ? 'l' : 'r'}`, stackGeo, matSteel);
        stack.position.set(stX, L.wallBaseY + 0.56 * S, stZ);
        animGroup.add(stack);
        makeStrutBetween(
            `exhaust_brace_${sx > 0 ? 'l' : 'r'}`,
            [stX, L.wallBaseY + 1.32 * S, -(L.wallD * 0.44)],
            [stX, L.wallBaseY + 1.32 * S, stZ],
            0.045 * S, matBrass, { parent: animGroup, embed: 0.04 * S }
        );
    }
    stackGeo.dispose();

    // ---- 6. Upper Research Deck & Quantum Containment Core (Tier 2 vs Tier 1) ----
    if (L.labTiers >= 2) {
        const upperHull = markNamedPart(makeMesh(
            'lab_upper_chamber',
            makeRoundedBox(L.upperW, L.upperH, L.upperD, 0.10 * S, 2, L.smooth, 0.90),
            matArmor
        ));
        upperHull.position.set(0.18 * S, L.roofDeckY + L.upperH * 0.5 - 0.04 * S, 0.08 * S);
        animGroup.add(upperHull);

        const upperCap = makeMesh(
            'lab_upper_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(L.upperW * 0.94, 0.18 * S, L.upperD * 0.94, 0.05 * S, 2, 2.5)),
            matTrim
        );
        upperCap.position.set(0.18 * S, L.upperTopY - 0.04 * S, 0.08 * S);
        animGroup.add(upperCap);

        // Quantum Containment Dome on top of upper chamber
        const domeBaseX = 0.18 * S;
        const domeBaseZ = 0.08 * S;
        const domeBaseY = L.upperTopY + 0.04 * S;

        const domeCollarGeo = makeLatheProfile([
            [0, 0], [L.rDome + 0.14 * S, 0], [L.rDome + 0.12 * S, 0.18 * S],
            [L.rDome + 0.04 * S, 0.24 * S], [0, 0.24 * S]
        ], 16);
        const domeCollar = markNamedPart(makeMesh('lab_quantum_collar', domeCollarGeo, matSteel));
        domeCollar.position.set(domeBaseX, domeBaseY - 0.03 * S, domeBaseZ);
        animGroup.add(domeCollar);

        // Emitter spindle + energy core inside core_pivot
        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [domeBaseX, domeBaseY + 0.52 * S, domeBaseZ], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 0.8 }
        });

        const coreGeo = makeLatheProfile([
            [0, -0.32 * S], [0.10 * S, -0.26 * S], [L.rCore, 0], [0.10 * S, 0.26 * S], [0, 0.32 * S]
        ], 12);
        const coreCrystal = markNamedPart(makeMesh('lab_quantum_core', coreGeo, matCoreGlow, false));
        corePivot.add(coreCrystal);

        const coreRingGeo = makeLatheProfile([
            [L.rCore + 0.06 * S, -0.04 * S], [L.rCore + 0.13 * S, -0.04 * S],
            [L.rCore + 0.13 * S, 0.04 * S], [L.rCore + 0.06 * S, 0.04 * S], [L.rCore + 0.06 * S, -0.04 * S]
        ], 16);
        const coreRing = makeMesh('lab_core_gyro_ring', coreRingGeo, matBrass);
        coreRing.rotation.x = 0.35;
        corePivot.add(coreRing);

        // Emitter pedestal bridging collar to core
        makeStrutBetween(
            'lab_core_emitter_spindle',
            [domeBaseX, domeBaseY + 0.14 * S, domeBaseZ],
            [domeBaseX, domeBaseY + 0.32 * S, domeBaseZ],
            0.08 * S, matBrass, { parent: animGroup, embed: 0.04 * S }
        );

        // Translucent outer containment glass dome (FrontSide, depthWrite: false)
        const domeGlassGeo = makeLatheProfile([
            [0, 0], [L.rDome, 0], [L.rDome, 0.42 * S], [L.rDome * 0.86, 0.72 * S],
            [L.rDome * 0.56, 0.94 * S], [L.rDome * 0.24, 1.04 * S], [0, 1.06 * S]
        ], 18);
        const domeGlass = markNamedPart(makeMesh('lab_quantum_dome_glass', domeGlassGeo, matGlass, false));
        domeGlass.position.set(domeBaseX, domeBaseY + 0.16 * S, domeBaseZ);
        animGroup.add(domeGlass);

        // 4 Armored containment ribs arching over dome
        const ribCap = makeMesh(
            'lab_dome_apex_cap',
            makeLatheProfile([[0, 0], [0.24 * S, 0], [0.20 * S, 0.16 * S], [0.08 * S, 0.34 * S], [0, 0.36 * S]], 12),
            matSteel
        );
        ribCap.position.set(domeBaseX, domeBaseY + 1.18 * S, domeBaseZ);
        animGroup.add(ribCap);

        for (let ri = 0; ri < 4; ri++) {
            const ang = (ri * Math.PI * 0.5) + Math.PI * 0.25;
            const c = Math.cos(ang), sn = Math.sin(ang);
            makeStrutBetween(
                `lab_dome_rib_lower_${ri + 1}`,
                [domeBaseX + c * (L.rDome + 0.06 * S), domeBaseY + 0.14 * S, domeBaseZ + sn * (L.rDome + 0.06 * S)],
                [domeBaseX + c * (L.rDome * 0.92), domeBaseY + 0.80 * S, domeBaseZ + sn * (L.rDome * 0.92)],
                0.055 * S, matSteel, { parent: animGroup, embed: 0.04 * S }
            );
            makeStrutBetween(
                `lab_dome_rib_upper_${ri + 1}`,
                [domeBaseX + c * (L.rDome * 0.92), domeBaseY + 0.80 * S, domeBaseZ + sn * (L.rDome * 0.92)],
                [domeBaseX + c * 0.16 * S, domeBaseY + 1.24 * S, domeBaseZ + sn * 0.16 * S],
                0.05 * S, matSteel, { parent: animGroup, embed: 0.04 * S }
            );
        }

        // Upper deck status strip
        const upperVisor = makeMesh('lab_upper_status_strip', makeRoundedBox(L.upperW * 0.56, 0.24 * S, 0.08 * S, 0.02 * S, 1, 2.5), matGlow, false);
        upperVisor.position.set(domeBaseX, L.roofDeckY + L.upperH * 0.54, domeBaseZ + L.upperD * 0.48);
        animGroup.add(upperVisor);
    } else {
        // Tier 1 Compact Roof Hatch + Heatsink Fins
        const roofHatch = markNamedPart(makeMesh(
            'lab_roof_armored_hatch',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * 0.48, 0.24 * S, L.wallD * 0.48, 0.06 * S, 2, 2.5, 0.92)),
            matTrim
        ));
        roofHatch.position.set(0.24 * S, L.roofDeckY + 0.10 * S, 0.10 * S);
        animGroup.add(roofHatch);

        const skylight = makeMesh('lab_roof_skylight', makeRoundedBox(L.wallW * 0.30, 0.08 * S, L.wallD * 0.28, 0.02 * S, 1, 2.5), matGlow, false);
        skylight.position.set(0.24 * S, L.roofDeckY + 0.23 * S, 0.10 * S);
        animGroup.add(skylight);

        const finGeo = makeRoundedBox(0.10 * S, 0.22 * S, 0.92 * S, 0.02 * S, 1, 2.5);
        for (let fi = -1; fi <= 1; fi++) {
            const fin = makeMesh(`lab_roof_heatsink_${fi + 2}`, finGeo, matSteel);
            fin.position.set(-0.92 * S + fi * 0.22 * S, L.roofDeckY + 0.12 * S, 0.45 * S);
            animGroup.add(fin);
        }
        finGeo.dispose();
    }

    // ---- 7. Asymmetric Comms Radar Array & Side Cryo-Coolant Manifold (hasCommsArray) ----
    if (L.hasCommsArray) {
        // Rotating rooftop radar tower on rear-left corner (-X, -Z) clear of dome
        const towerX = -(L.wallW * 0.33);
        const towerZ = -(L.wallD * 0.26);
        const towerH = (L.labTiers >= 2 ? 1.56 : 0.92) * S;

        const radarTower = markNamedPart(makeMesh(
            'lab_radar_tower',
            bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, towerH, 0.68 * S, 0.06 * S, 2, 2.5, 0.84)),
            matSteel
        ));
        radarTower.position.set(towerX, L.roofDeckY + towerH * 0.5 - 0.04 * S, towerZ);
        animGroup.add(radarTower);

        const radarYawY = L.roofDeckY + towerH + 0.08 * S;
        const radarPivot = mountPivotAtLocal('radar_yaw_pivot', animGroup, [towerX, radarYawY, towerZ], {
            role: 'radar_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 12, spinAxis: 'y' }
        });

        const radarHub = makeMesh('lab_radar_hub', makeRoundedBox(0.32 * S, 0.28 * S, 0.34 * S, 0.04 * S, 2, 2.5), matTrim);
        radarHub.position.set(0, 0.14 * S, 0);
        radarPivot.add(radarHub);

        const dishOffset = makeOffsetGroup(radarPivot, 'radar_dish_offset', { rot: [-0.42, 0, 0], pos: [0, 0.36 * S, 0.06 * S] });
        const dishGeo = makeLatheProfile([
            [0, -0.06 * S], [0.22 * S, -0.05 * S], [L.rDish * 0.72, 0.06 * S], [L.rDish, 0.20 * S],
            [L.rDish * 0.96, 0.24 * S], [L.rDish * 0.68, 0.11 * S], [0.18 * S, 0.02 * S], [0, 0.02 * S]
        ], 18);
        const dishMesh = markNamedPart(makeMesh('lab_radar_dish', dishGeo, matArmor));
        dishMesh.rotation.x = Math.PI * 0.5;
        dishOffset.add(dishMesh);

        const feedHorn = makeMesh(
            'lab_radar_feed_horn',
            makeLatheProfile([[0, 0], [0.045 * S, 0], [0.035 * S, 0.38 * S], [0.09 * S, 0.44 * S], [0, 0.48 * S]], 10),
            matBrass
        );
        feedHorn.rotation.x = Math.PI * 0.5;
        dishOffset.add(feedHorn);

        const beaconTip = makeMesh('lab_radar_beacon', makeRoundedBox(0.10 * S, 0.10 * S, 0.10 * S, 0.03 * S, 1, 2.5), matGlow, false);
        beaconTip.position.set(0, 0, 0.49 * S);
        dishOffset.add(beaconTip);

        // Side Cryo-Coolant Tank Manifold on +X flank (strictly clamped inside plinthW)
        const tankX = Math.min(L.wallW * 0.5 + 0.28 * S, L.plinthW * 0.5 - L.rTank - 0.06 * S);
        const cradle = makeMesh('lab_cryo_cradle', makeRoundedBox(0.56 * S, 0.16 * S, 1.48 * S, 0.04 * S, 2, 2.5), matSteel);
        cradle.position.set(tankX, L.plinthH + 0.06 * S, 0.42 * S);
        animGroup.add(cradle);

        const tankGeo = makeLatheProfile([
            [0, 0], [L.rTank * 0.85, 0], [L.rTank, 0.10 * S], [L.rTank, 1.12 * S],
            [L.rTank * 0.84, 1.26 * S], [L.rTank * 0.42, 1.34 * S], [0, 1.36 * S]
        ], 14);
        for (const [ti, tz] of [[1, 0.08 * S], [2, 0.76 * S]]) {
            const tank = markNamedPart(makeMesh(`lab_cryo_tank_${ti}`, tankGeo, matTank));
            tank.position.set(tankX, L.plinthH + 0.12 * S, tz);
            animGroup.add(tank);

            makeStrutBetween(
                `cryo_pipe_${ti}`,
                [tankX, L.plinthH + 1.38 * S, tz],
                [L.wallW * 0.44, L.plinthH + 1.38 * S, tz],
                0.055 * S, matBrass, { parent: animGroup, embed: 0.04 * S }
            );
        }
        tankGeo.dispose();

        // Circular pressure gauge decal on front cryo tank
        const gaugeMat = makeCanvasDecal('mat_lab_pressure_gauge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#1B232E';
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = 14;
            ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.8, Math.PI * 2.1);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#FF5252';
            ctx2d.lineWidth = 8;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.72, h * 0.30);
            ctx2d.stroke();
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.20, metalness: 0.15 });
        const gaugeMount = makeMesh('lab_cryo_gauge_housing', makeRoundedBox(0.24 * S, 0.24 * S, 0.08 * S, 0.03 * S, 1, 2.5), matSteel);
        gaugeMount.position.set(tankX, L.plinthH + 0.86 * S, 0.98 * S);
        animGroup.add(gaugeMount);
        mountSurfaceDecal('lab_cryo_gauge_dial', gaugeMount, gaugeMat, [0.19 * S, 0.19 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
        });
    }

    // ---- 8. Standard Sockets & Analytical Colliders ----
    const roofMountY = L.labTiers >= 2 ? L.upperTopY + 1.56 * S : L.roofDeckY + 0.26 * S;
    addSocket('front_entry', animGroup, [L.doorX, L.plinthH, L.wallD * 0.5 + 0.38 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0.18 * S, roofMountY, 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_exhaust', animGroup, [L.wallW * 0.28, L.wallBaseY + 2.14 * S, -(L.wallD * 0.5 + 0.18 * S)], [0, Math.PI, 0], { accepts: ['vfx_thruster', 'vfx_status'] });

    addAutoCollider([plinth, lowerHull, midCornice], { name: 'col_lab_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (L.labTiers >= 2) {
        addAutoCollider([animGroup], { name: 'col_lab_full', type: 'box', parentNode: animGroup, layer: 'architecture' });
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