// Asset: victorian_gothic_clocktower_observatory | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (Victorian Gothic Clocktower Observatory) | Rig: static_diorama
// Autonomous Joints: dome_yaw_pivot -> telescope_pitch_pivot, clock_hour_pivot, clock_minute_pivot

export const meta = {
    id: 'victorian_gothic_clocktower_observatory',
    name: 'Victorian Gothic Clocktower Observatory',
    pack: 'victorian_gothic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'clocktower', 'observatory_dome', 'equippable_sockets'],
    sceneTags: ['victorian', 'gothic', 'clocktower', 'observatory', 'tower', 'telescope', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'slate_brass', options: ['slate_brass', 'obsidian_crimson', 'ivory_verdigris'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerFloors: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasSideSpireAndOrrery: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Slate & Brass Observatory', values: { colorway: 'slate_brass', accentColor: '', towerFloors: 3, hasSideSpireAndOrrery: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Watchtower', values: { colorway: 'ivory_verdigris', accentColor: '', towerFloors: 2, hasSideSpireAndOrrery: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Obsidian Citadel', values: { colorway: 'obsidian_crimson', accentColor: '', towerFloors: 4, hasSideSpireAndOrrery: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Stargazer', values: { colorway: 'slate_brass', accentColor: '#FF9E2C', towerFloors: 3, hasSideSpireAndOrrery: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Verdigris Spire Solo', values: { colorway: 'ivory_verdigris', accentColor: '#00E5FF', towerFloors: 3, hasSideSpireAndOrrery: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['victorian_gas_streetlamp', 'victorian_gothic_manor_gate', 'steampunk_brass_orrery', 'victorian_carriage_coach'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeCogPoints, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['slate_brass', 'obsidian_crimson', 'ivory_verdigris'], 'slate_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerFloors = clampInt(options.towerFloors, 2, 4, 3);
    const hasSideSpireAndOrrery = options.hasSideSpireAndOrrery !== undefined ? Boolean(options.hasSideSpireAndOrrery) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerFloors, hasSideSpireAndOrrery, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        slate_brass: {
            stone: '#4D5563', trim: '#8B929E', roof: '#2E4057',
            timber: '#5C3B22', iron: '#2C313A', brass: '#D4A24C',
            dialBg: '#F4ECDA', glow: '#FF9E2C'
        },
        obsidian_crimson: {
            stone: '#393E48', trim: '#7F7972', roof: '#6E2E3A',
            timber: '#4D301C', iron: '#23272E', brass: '#C97B4B',
            dialBg: '#F2E7D3', glow: '#FFAE36'
        },
        ivory_verdigris: {
            stone: '#C6C0B2', trim: '#989082', roof: '#3A6E60',
            timber: '#634228', iron: '#313740', brass: '#D6AC58',
            dialBg: '#FAF4E6', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.slate_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const floorH = 1.68 * S;
    const L = strictLayout({
        S,
        towerFloors,
        hasSideSpireAndOrrery: hasSideSpireAndOrrery ? 1 : 0,
        plinthW: 5.5 * S,
        plinthH: 0.36 * S,
        plinthD: 5.5 * S,
        stepW: 4.65 * S,
        stepH: 0.28 * S,
        baseW: 3.65 * S,
        baseH: 2.35 * S,
        shaftW: 3.05 * S,
        shaftH: floorH * towerFloors,
        floorH,
        clockW: 3.18 * S,
        clockH: 2.30 * S,
        parapetW: 3.52 * S,
        parapetH: 0.42 * S,
        rDrum: 1.24 * S,
        drumH: 1.02 * S,
        rDome: 1.28 * S,
        domeH: 1.38 * S,
        rClock: 0.86 * S,
        rDial: 0.74 * S,
        rTurret: 0.62 * S,
        rScope: 0.19 * S
    });

    const wallTaper = clamp(roleProfile.wallTaper, 0.90, 0.96, 0.94);

    const matStone = makeMat('mat_vg_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matTrim = makeMat('mat_vg_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.03, microKind: 'stone'
    });
    const matRoof = makeMat('mat_vg_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.56, metalness: 0.08, microKind: 'roof_tiles'
    });
    const matTimber = makeMat('mat_vg_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matIron = makeMat('mat_vg_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_vg_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matGlass = makeMat('mat_vg_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.16,
        transparent: true, opacity: 0.58, depthWrite: false
    });
    const matGlow = makeMat('mat_vg_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.slate_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vg_stone) matByName.mat_vg_stone.color.set(p.stone);
        if (matByName.mat_vg_trim) matByName.mat_vg_trim.color.set(p.trim);
        if (matByName.mat_vg_roof) matByName.mat_vg_roof.color.set(p.roof);
        if (matByName.mat_vg_timber) matByName.mat_vg_timber.color.set(p.timber);
        if (matByName.mat_vg_iron) matByName.mat_vg_iron.color.set(p.iron);
        if (matByName.mat_vg_brass) matByName.mat_vg_brass.color.set(p.brass);
        if (matByName.mat_vg_glow) {
            matByName.mat_vg_glow.color.set(g);
            setDayEmissive(matByName.mat_vg_glow, g, 0.24);
            setNightEmissive(matByName.mat_vg_glow, g, 1.50);
        }
    });

    const baseGroup = makeGroup('tower_base_group');
    const shaftGroup = makeGroup('tower_shaft_group');
    animGroup.add(baseGroup, shaftGroup);

    // 1. Stepped Cobblestone Plinth & Terrace
    const plinth = markNamedPart(makeMesh(
        'observatory_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.45),
        matTrim
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    baseGroup.add(plinth);

    const terraceY = L.plinthH - 0.015 * S;
    const terrace = markNamedPart(makeMesh(
        'observatory_terrace',
        makeRoundedBox(L.stepW, L.stepH, L.stepW, 0.07 * S, 2, 2.5),
        matStone
    ));
    terrace.position.set(0, terraceY + L.stepH * 0.5, 0);
    baseGroup.add(terrace);

    const stairBaseY = L.plinthH - 0.01 * S;
    for (let si = 0; si < 3; si++) {
        const sw = (1.68 - si * 0.14) * S;
        const sh = (0.11 + si * 0.09) * S;
        const sd = 0.26 * S;
        const stGeo = makeRoundedBox(sw, sh, sd, 0.025 * S, 1, 2.5);
        const st = makeMesh(`entry_step_${si + 1}`, stGeo, matTrim);
        st.position.set(0, stairBaseY + sh * 0.5, L.stepW * 0.5 + (0.36 - si * 0.18) * S);
        baseGroup.add(st);
        stGeo.dispose();
    }

    // 2. Ground Floor Base Block, Corner Buttresses & Gothic Portal
    const baseFloorY = terraceY + L.stepH - 0.02 * S;
    const baseBody = markNamedPart(makeMesh(
        'tower_base_block',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseW, 0.08 * S, 2, 2.45, wallTaper)),
        matStone
    ));
    baseBody.position.set(0, baseFloorY + L.baseH * 0.5, 0);
    baseGroup.add(baseBody);

    const dadoBelt = makeMesh(
        'tower_base_dado',
        makeRoundedBox(L.baseW + 0.16 * S, 0.42 * S, L.baseW + 0.16 * S, 0.05 * S, 2, 2.5),
        matTrim
    );
    dadoBelt.position.set(0, baseFloorY + 0.21 * S, 0);
    baseGroup.add(dadoBelt);

    const baseCorniceY = baseFloorY + L.baseH;
    const baseCornice = markNamedPart(makeMesh(
        'tower_base_cornice',
        makeRoundedBox(L.baseW + 0.24 * S, 0.26 * S, L.baseW + 0.24 * S, 0.05 * S, 2, 2.5),
        matTrim
    ));
    baseCornice.position.set(0, baseCorniceY - 0.06 * S, 0);
    baseGroup.add(baseCornice);

    // 4 Corner Stepped Gothic Buttresses
    const butLowGeo = makeRoundedBox(0.56 * S, 1.45 * S, 0.56 * S, 0.06 * S, 2, 2.5, 0.88);
    const butHighGeo = makeRoundedBox(0.42 * S, 1.05 * S, 0.42 * S, 0.05 * S, 1, 2.5, 0.84);
    const butCapGeo = makeFaceted(new THREE.ConeGeometry(0.28 * S, 0.44 * S, 4));
    butCapGeo.rotateY(Math.PI * 0.25);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bx = sx * (L.baseW * 0.49);
            const bz = sz * (L.baseW * 0.49);
            const bLow = makeMesh(`buttress_low_${tag}`, butLowGeo, matTrim);
            bLow.position.set(bx, baseFloorY + 0.72 * S, bz);
            const bHigh = makeMesh(`buttress_high_${tag}`, butHighGeo, matStone);
            bHigh.position.set(sx * (L.baseW * 0.45), baseFloorY + 1.88 * S, sz * (L.baseW * 0.45));
            const bCap = makeMesh(`buttress_cap_${tag}`, butCapGeo, matRoof);
            bCap.position.set(sx * (L.baseW * 0.45), baseFloorY + 2.58 * S, sz * (L.baseW * 0.45));
            baseGroup.add(bLow, bHigh, bCap);
        }
    }
    butLowGeo.dispose(); butHighGeo.dispose(); butCapGeo.dispose();

    // Front Gothic Arch Portal (+Z) with deep recessed vestibule (>= 0.18m)
    const portalFrame = markNamedPart(makeMesh(
        'gothic_front_portal',
        makeRecessedPanel(1.38 * S, 1.84 * S, 0.34 * S, 0.16 * S, 0.24 * S, 0.03 * S),
        matTrim
    ));
    portalFrame.position.set(0, baseFloorY + 0.92 * S, L.baseW * 0.5 + 0.06 * S);
    baseGroup.add(portalFrame);

    const doorPanel = makeMesh(
        'gothic_oak_doors',
        makeRoundedBox(1.02 * S, 1.50 * S, 0.08 * S, 0.02 * S, 1, 2.5),
        matTimber
    );
    doorPanel.position.set(0, baseFloorY + 0.88 * S, L.baseW * 0.5 + 0.04 * S);
    baseGroup.add(doorPanel);

    const doorSeam = makeMesh(
        'gothic_door_mullion',
        makeRoundedBox(0.06 * S, 1.48 * S, 0.06 * S, 0.015 * S, 1, 2.5),
        matIron
    );
    doorSeam.position.set(0, baseFloorY + 0.88 * S, L.baseW * 0.5 + 0.09 * S);
    baseGroup.add(doorSeam);

    const ringGeo = new THREE.TorusGeometry(0.055 * S, 0.016 * S, 6, 12);
    for (const sx of [-1, 1]) {
        const ring = makeMesh(`door_knocker_${sx > 0 ? 'l' : 'r'}`, ringGeo, matBrass);
        ring.position.set(sx * 0.20 * S, baseFloorY + 0.86 * S, L.baseW * 0.5 + 0.11 * S);
        baseGroup.add(ring);
    }
    ringGeo.dispose();

    // Pointed Gothic Gable Pediment over Portal
    const pedPts = [
        [-0.82 * S, 0],
        [-0.82 * S, 0.12 * S],
        [0, 0.72 * S],
        [0.82 * S, 0.12 * S],
        [0.82 * S, 0]
    ];
    const pedGeo = makeBeveledExtrude(pedPts, 0.36 * S, 0.035 * S, { axis: 'z', cornerRadius: 0.03 * S });
    const pediment = markNamedPart(makeMesh('gothic_portal_pediment', pedGeo, matRoof));
    pediment.position.set(0, baseFloorY + 1.80 * S, L.baseW * 0.5 + 0.06 * S);
    baseGroup.add(pediment);
    pedGeo.dispose();

    // 512px Heraldic Observatory Crest above Door
    const crestMat = makeCanvasDecal('mat_vg_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.iron, primaryColor: pal.brass, accentColor: pal.roof
        });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.28, clipCircle: true });
    mountSurfaceDecal('observatory_portal_crest', pediment, crestMat, [0.40 * S, 0.40 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, -0.05 * S], surfaceOffset: 0.014 * S, parent: baseGroup
    });

    // Ground Floor Side & Back Lancet Windows (rich back-3/4 detail)
    const baseWinGeo = makeRecessedPanel(0.74 * S, 1.24 * S, 0.22 * S, 0.09 * S, 0.12 * S, 0.02 * S);
    const basePaneGeo = makeRoundedBox(0.52 * S, 1.02 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const baseWinY = baseFloorY + 1.24 * S;
    const baseTaperAtWin = 1 - (1 - wallTaper) * ((baseWinY - baseFloorY) / L.baseH);
    for (const [wi, wx, wz, ry] of [
        [1, 0, -(L.baseW * 0.5 * baseTaperAtWin + 0.04 * S), Math.PI],
        [2, L.baseW * 0.5 * baseTaperAtWin + 0.04 * S, 0, Math.PI * 0.5],
        [3, -(L.baseW * 0.5 * baseTaperAtWin + 0.04 * S), 0, -Math.PI * 0.5]
    ]) {
        const wf = makeMesh(`base_lancet_frame_${wi}`, baseWinGeo, matTrim);
        wf.position.set(wx, baseWinY, wz);
        wf.rotation.y = ry;
        const wp = makeMesh(`base_lancet_pane_${wi}`, basePaneGeo, matGlow, false);
        wp.position.set(wx + Math.sin(ry) * 0.02 * S, baseWinY, wz + Math.cos(ry) * 0.02 * S);
        wp.rotation.y = ry;
        baseGroup.add(wf, wp);
    }
    baseWinGeo.dispose(); basePaneGeo.dispose();

    // 3. Multi-Tier Gothic Clocktower Shaft
    const shaftBaseY = baseCorniceY + 0.04 * S;
    const shaftMesh = markNamedPart(makeMesh(
        'clocktower_main_shaft',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftW, 0.08 * S, 2, 2.5, 0.93)),
        matStone
    ));
    shaftMesh.position.set(0, shaftBaseY + L.shaftH * 0.5, 0);
    shaftGroup.add(shaftMesh);

    // Corner Pilaster Ribs on Shaft
    const shaftRibGeo = makeRoundedBox(0.28 * S, L.shaftH + 0.06 * S, 0.28 * S, 0.04 * S, 1, 2.5, 0.93);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const rib = makeMesh(`shaft_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, shaftRibGeo, matTrim);
            rib.position.set(sx * (L.shaftW * 0.475), shaftBaseY + L.shaftH * 0.5, sz * (L.shaftW * 0.475));
            shaftGroup.add(rib);
        }
    }
    shaftRibGeo.dispose();

    // Floor Belt Courses & Lancet Windows per Tier
    const lancetFrameGeo = makeRecessedPanel(0.62 * S, 1.12 * S, 0.20 * S, 0.08 * S, 0.10 * S, 0.018 * S);
    const lancetGlowGeo = makeRoundedBox(0.42 * S, 0.90 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const lancetMullionGeo = makeRoundedBox(0.045 * S, 0.92 * S, 0.06 * S, 0.01 * S, 1, 2.5);
    const shaftSlope = Math.atan2(L.shaftW * 0.5 * 0.07, L.shaftH);

    for (let fi = 0; fi < L.towerFloors; fi++) {
        const tierMidY = shaftBaseY + (fi + 0.52) * L.floorH;
        const fracMid = (tierMidY - shaftBaseY) / L.shaftH;
        const halfAtMid = L.shaftW * 0.5 * (1 - 0.07 * fracMid);

        if (fi > 0) {
            const beltY = shaftBaseY + fi * L.floorH;
            const fracBelt = (beltY - shaftBaseY) / L.shaftH;
            const beltW = L.shaftW * (1 - 0.07 * fracBelt) + 0.20 * S;
            const beltGeo = makeRoundedBox(beltW, 0.16 * S, beltW, 0.035 * S, 1, 2.5);
            const belt = makeMesh(`shaft_belt_tier_${fi}`, beltGeo, matTrim);
            belt.position.set(0, beltY, 0);
            shaftGroup.add(belt);
            beltGeo.dispose();
        }

        for (const [dirIdx, dx, dz, ry] of [
            [1, 0, halfAtMid + 0.035 * S, 0],
            [2, 0, -(halfAtMid + 0.035 * S), Math.PI],
            [3, halfAtMid + 0.035 * S, 0, Math.PI * 0.5],
            [4, -(halfAtMid + 0.035 * S), 0, -Math.PI * 0.5]
        ]) {
            const lf = makeMesh(`shaft_lancet_f${fi + 1}_d${dirIdx}`, lancetFrameGeo, matTrim);
            lf.position.set(dx, tierMidY, dz);
            lf.rotation.set(0, ry, 0);
            lf.rotateX(-shaftSlope);

            const lg = makeMesh(`shaft_lancet_glow_f${fi + 1}_d${dirIdx}`, lancetGlowGeo, matGlow, false);
            lg.position.set(dx + Math.sin(ry) * 0.02 * S, tierMidY, dz + Math.cos(ry) * 0.02 * S);
            lg.rotation.set(0, ry, 0);
            lg.rotateX(-shaftSlope);

            const lm = makeMesh(`shaft_lancet_mul_f${fi + 1}_d${dirIdx}`, lancetMullionGeo, matIron);
            lm.position.set(dx + Math.sin(ry) * 0.045 * S, tierMidY, dz + Math.cos(ry) * 0.045 * S);
            lm.rotation.set(0, ry, 0);
            lm.rotateX(-shaftSlope);

            shaftGroup.add(lf, lg, lm);
        }
    }
    lancetFrameGeo.dispose(); lancetGlowGeo.dispose(); lancetMullionGeo.dispose();

    // 4. Corbeled Clock Chamber (4-Sided Illuminated Roman Clock Faces)
    const clockBaseY = shaftBaseY + L.shaftH - 0.04 * S;
    const corbelNeck = makeMesh(
        'clock_corbel_neck',
        makeRoundedBox(L.clockW + 0.14 * S, 0.28 * S, L.clockW + 0.14 * S, 0.05 * S, 2, 2.5),
        matTrim
    );
    corbelNeck.position.set(0, clockBaseY + 0.06 * S, 0);
    shaftGroup.add(corbelNeck);

    const clockBody = markNamedPart(makeMesh(
        'clock_chamber_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.clockW, L.clockH, L.clockW, 0.08 * S, 2, 2.5, 0.98)),
        matStone
    ));
    clockBody.position.set(0, clockBaseY + L.clockH * 0.5 + 0.12 * S, 0);
    shaftGroup.add(clockBody);

    const clockCenterY = clockBaseY + L.clockH * 0.5 + 0.14 * S;
    const clockFaceOffset = L.clockW * 0.5 + 0.04 * S;

    // 512px Ornate Victorian Roman Clock Dial Decal
    const clockDialMat = makeCanvasDecal('mat_vg_clock_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.47;
        ctx2d.fillStyle = pal.dialBg;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = pal.iron;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter - 10, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * 0.64, 0, Math.PI * 2);
        ctx2d.stroke();

        for (let i = 0; i < 60; i++) {
            const ang = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
            const isMajor = i % 5 === 0;
            const r0 = rOuter * (isMajor ? 0.86 : 0.90);
            const r1 = rOuter * 0.95;
            ctx2d.strokeStyle = pal.iron;
            ctx2d.lineWidth = isMajor ? 5 : 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx2d.stroke();
        }

        const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
        ctx2d.fillStyle = pal.iron;
        ctx2d.font = 'bold 34px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            const nr = rOuter * 0.76;
            ctx2d.fillText(numerals[i], cx + Math.cos(ang) * nr, cy + Math.sin(ang) * nr, 44);
        }

        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * 0.18, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, clipCircle: true,
        roughness: 0.28, metalness: 0.08,
        dayEmissive: pal.dialBg, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05,
        nightUseAccent: true
    });

    // Watertight Lathe Clock Bezel + Backing Disc
    const bezelLathe = makeLatheProfile([
        [0, 0],
        [L.rClock, 0],
        [L.rClock, 0.10 * S],
        [L.rDial + 0.04 * S, 0.14 * S],
        [L.rDial, 0.08 * S],
        [0, 0.08 * S]
    ], lodSeg(20, 12));
    bezelLathe.rotateX(Math.PI * 0.5);

    const staticHandHGeo = makeRoundedBox(0.065 * S, 0.42 * S, 0.03 * S, 0.01 * S, 1, 2.5);
    const staticHandMGeo = makeRoundedBox(0.048 * S, 0.58 * S, 0.03 * S, 0.01 * S, 1, 2.5);
    const bossGeo = new THREE.SphereGeometry(0.075 * S, 10, 8);

    const clockFaces = [
        { tag: 'front', pos: [0, clockCenterY, clockFaceOffset], ry: 0, face: '+z', articulated: true },
        { tag: 'back', pos: [0, clockCenterY, -clockFaceOffset], ry: Math.PI, face: '-z', articulated: false },
        { tag: 'left', pos: [clockFaceOffset, clockCenterY, 0], ry: Math.PI * 0.5, face: '+x', articulated: false },
        { tag: 'right', pos: [-clockFaceOffset, clockCenterY, 0], ry: -Math.PI * 0.5, face: '-x', articulated: false }
    ];

    for (const cf of clockFaces) {
        const bezel = makeMesh(`clock_bezel_${cf.tag}`, bezelLathe, matBrass);
        bezel.position.set(cf.pos[0], cf.pos[1], cf.pos[2]);
        bezel.rotation.y = cf.ry;
        shaftGroup.add(bezel);

        const dialD = L.rDial * 1.82;
        mountSurfaceDecal(`clock_dial_${cf.tag}`, bezel, clockDialMat, [dialD, dialD], {
            face: cf.face, shape: 'circle', surfaceOffset: 0.014 * S, parent: shaftGroup
        });

        const nx = Math.sin(cf.ry);
        const nz = Math.cos(cf.ry);
        const handZ = 0.165 * S;
        const boss = makeMesh(`clock_boss_${cf.tag}`, bossGeo, matBrass);
        boss.position.set(cf.pos[0] + nx * (handZ + 0.02 * S), cf.pos[1], cf.pos[2] + nz * (handZ + 0.02 * S));
        shaftGroup.add(boss);

        if (cf.articulated) {
            const hourPivot = markNamedPart(mountPivotAtLocal('clock_hour_pivot', animGroup, [cf.pos[0], cf.pos[1], cf.pos[2] + handZ - 0.01 * S], {
                role: 'clock_hand_hour', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
                limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 0.08, spinAxis: 'z' }
            }));
            const hourOffset = makeOffsetGroup(hourPivot, 'clock_hour_offset', { rot: [0, 0, Math.PI / 3] });
            const hMesh = makeMesh('clock_hand_hour_front', staticHandHGeo, matIron);
            hMesh.position.set(0, 0.17 * S, 0);
            hourOffset.add(hMesh);

            const minPivot = markNamedPart(mountPivotAtLocal('clock_minute_pivot', animGroup, [cf.pos[0], cf.pos[1], cf.pos[2] + handZ + 0.015 * S], {
                role: 'clock_hand_minute', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
                limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 1.0, spinAxis: 'z' }
            }));
            const minOffset = makeOffsetGroup(minPivot, 'clock_minute_offset', { rot: [0, 0, -Math.PI / 3] });
            const mMesh = makeMesh('clock_hand_minute_front', staticHandMGeo, matIron);
            mMesh.position.set(0, 0.24 * S, 0);
            minOffset.add(mMesh);
        } else {
            const hGrp = makeGroup(`static_clock_hands_${cf.tag}`);
            hGrp.position.set(cf.pos[0] + nx * handZ, cf.pos[1], cf.pos[2] + nz * handZ);
            hGrp.rotation.y = cf.ry;
            const sh = makeMesh(`clock_hand_h_${cf.tag}`, staticHandHGeo, matIron);
            sh.position.set(-0.14 * S, 0.09 * S, 0);
            sh.rotation.z = Math.PI / 3;
            const sm = makeMesh(`clock_hand_m_${cf.tag}`, staticHandMGeo, matIron);
            sm.position.set(0.18 * S, 0.12 * S, 0.018 * S);
            sm.rotation.z = -Math.PI / 3;
            hGrp.add(sh, sm);
            shaftGroup.add(hGrp);
        }
    }
    bezelLathe.dispose(); staticHandHGeo.dispose(); staticHandMGeo.dispose(); bossGeo.dispose();

    // 5. Crenellated Gothic Parapet & 4 Corner Pinnacles
    const parapetY = clockBaseY + L.clockH + 0.12 * S;
    const parapetDeck = markNamedPart(makeMesh(
        'clock_parapet_deck',
        makeRoundedBox(L.parapetW, L.parapetH, L.parapetW, 0.06 * S, 2, 2.5),
        matTrim
    ));
    parapetDeck.position.set(0, parapetY + L.parapetH * 0.5, 0);
    shaftGroup.add(parapetDeck);

    const pinShaftGeo = makeRoundedBox(0.36 * S, 0.72 * S, 0.36 * S, 0.04 * S, 1, 2.5, 0.86);
    const pinSpireGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.24 * S, 0.72 * S, 4)));
    pinSpireGeo.rotateY(Math.PI * 0.25);
    const pinFinialGeo = new THREE.SphereGeometry(0.065 * S, 8, 6);
    const pinOffset = L.parapetW * 0.44;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * pinOffset;
            const pz = sz * pinOffset;
            const pShaft = makeMesh(`gothic_pinnacle_base_${tag}`, pinShaftGeo, matStone);
            pShaft.position.set(px, parapetY + L.parapetH + 0.34 * S, pz);
            const pSpire = makeMesh(`gothic_pinnacle_spire_${tag}`, pinSpireGeo, matRoof);
            pSpire.position.set(px, parapetY + L.parapetH + 1.04 * S, pz);
            const pFin = makeMesh(`gothic_pinnacle_finial_${tag}`, pinFinialGeo, matBrass);
            pFin.position.set(px, parapetY + L.parapetH + 1.42 * S, pz);
            shaftGroup.add(pShaft, pSpire, pFin);
        }
    }
    pinShaftGeo.dispose(); pinSpireGeo.dispose(); pinFinialGeo.dispose();

    // 6. Raised Observatory Drum & Brass Azimuth Gear Ring
    const drumBaseY = parapetY + L.parapetH - 0.02 * S;
    const drumGeo = makeLatheProfile([
        [0, 0],
        [L.rDrum + 0.14 * S, 0],
        [L.rDrum + 0.14 * S, 0.18 * S],
        [L.rDrum, 0.24 * S],
        [L.rDrum, L.drumH - 0.14 * S],
        [L.rDrum + 0.08 * S, L.drumH - 0.08 * S],
        [L.rDrum + 0.08 * S, L.drumH],
        [0, L.drumH]
    ], lodSeg(24, 14));
    const drumMesh = markNamedPart(makeMesh('observatory_stone_drum', drumGeo, matStone));
    drumMesh.position.set(0, drumBaseY, 0);
    shaftGroup.add(drumMesh);
    drumGeo.dispose();

    const gearRingGeo = makeBeveledExtrude(
        makeCogPoints(24, L.rDrum + 0.12 * S, L.rDrum + 0.02 * S, 0.44),
        0.12 * S, 0.016 * S, { axis: 'y' }
    );
    const gearRing = markNamedPart(makeMesh('observatory_azimuth_gear', gearRingGeo, matBrass));
    gearRing.position.set(0, drumBaseY + L.drumH - 0.16 * S, 0);
    shaftGroup.add(gearRing);
    gearRingGeo.dispose();

    // 7. Rotating Observatory Dome & Articulated Refracting Telescope
    const domePivotY = drumBaseY + L.drumH - 0.02 * S;
    const domeYawPivot = markNamedPart(mountPivotAtLocal('dome_yaw_pivot', animGroup, [0, domePivotY, 0], {
        role: 'observatory_dome', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const domeSegs = 12;
    const domePairs = [[0, 0], [L.rDome, 0]];
    for (let di = 1; di <= domeSegs; di++) {
        const ang = (di / domeSegs) * Math.PI * 0.5;
        const r = Math.cos(ang) * L.rDome;
        const y = Math.sin(ang) * L.domeH;
        domePairs.push([r < 0.005 * S ? 0 : r, y]);
    }
    const domeGeo = makeLatheProfile(domePairs, lodSeg(24, 14));
    const domeShell = markNamedPart(makeMesh('observatory_dome_shell', domeGeo, matRoof));
    domeYawPivot.add(domeShell);
    domeGeo.dispose();

    // Brass Meridian Ribs hugging Dome
    for (let ri = 0; ri < 8; ri++) {
        const az = (ri / 8) * Math.PI * 2 + Math.PI / 8;
        const ribPts = [];
        for (let k = 0; k <= 8; k++) {
            const el = (k / 8) * Math.PI * 0.48;
            const rad = Math.cos(el) * (L.rDome + 0.025 * S);
            ribPts.push([Math.sin(az) * rad, Math.sin(el) * (L.domeH + 0.025 * S), Math.cos(az) * rad]);
        }
        const ribGeo = makeTaperedTube(ribPts, 0.042 * S, 10, 6, { profile: 'd_trim' });
        domeYawPivot.add(makeMesh(`dome_meridian_rib_${ri + 1}`, ribGeo, matBrass));
        ribGeo.dispose();
    }

    // Dome Shutter Bay (+Z) with warm glowing interior slit
    const slitGlow = makeMesh(
        'dome_shutter_interior',
        makeRoundedBox(0.56 * S, 0.96 * S, 0.34 * S, 0.04 * S, 1, 2.5),
        matGlow, false
    );
    slitGlow.position.set(0, 0.58 * S, L.rDome * 0.72);
    slitGlow.rotation.x = -0.35;
    domeYawPivot.add(slitGlow);

    const shutterGeo = makeRoundedBox(0.14 * S, 1.06 * S, 0.32 * S, 0.03 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const sh = makeMesh(`dome_shutter_cheek_${sx > 0 ? 'l' : 'r'}`, shutterGeo, matBrass);
        sh.position.set(sx * 0.34 * S, 0.62 * S, L.rDome * 0.78);
        sh.rotation.x = -0.35;
        domeYawPivot.add(sh);
    }
    shutterGeo.dispose();

    // Crown Astrolabe Spire Finial on Dome
    const spireGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.16 * S, 0.14 * S],
        [0.08 * S, 0.34 * S], [0.11 * S, 0.46 * S], [0.03 * S, 0.88 * S], [0, 0.94 * S]
    ], 12);
    const domeSpire = markNamedPart(makeMesh('dome_crown_spire', spireGeo, matBrass));
    domeSpire.position.set(0, L.domeH - 0.04 * S, 0);
    domeYawPivot.add(domeSpire);
    spireGeo.dispose();

    // Articulated Refracting Brass Telescope inside Dome Slit
    const scopePivot = markNamedPart(mountPivotAtLocal('telescope_pitch_pivot', domeYawPivot, [0, 0.56 * S, 0.24 * S], {
        role: 'telescope_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-48, 8] }
    }));
    const scopeOffset = makeOffsetGroup(scopePivot, 'telescope_preview_offset', { rot: [-0.52, 0, 0] });

    const scopeGeo = makeLatheProfile([
        [0, -0.30 * S],
        [L.rScope * 0.82, -0.30 * S],
        [L.rScope * 0.82, 0.45 * S],
        [L.rScope * 0.96, 0.48 * S],
        [L.rScope * 0.96, 1.25 * S],
        [L.rScope * 1.12, 1.28 * S],
        [L.rScope * 1.12, 1.62 * S],
        [L.rScope * 0.92, 1.62 * S],
        [0, 1.56 * S]
    ], lodSeg(16, 10));
    scopeGeo.rotateX(Math.PI * 0.5);
    const scopeTube = markNamedPart(makeMesh('brass_refracting_telescope', scopeGeo, matBrass));
    scopeOffset.add(scopeTube);
    scopeGeo.dispose();

    const scopeCollarGeo = makeRoundedBox(L.rScope * 2.35, L.rScope * 2.35, 0.14 * S, 0.04 * S, 1, 2.5);
    const scopeCollar = makeMesh('telescope_cradle_collar', scopeCollarGeo, matIron);
    scopeCollar.position.set(0, 0, 0.35 * S);
    scopeOffset.add(scopeCollar);
    scopeCollarGeo.dispose();

    const lensGeo = new THREE.SphereGeometry(L.rScope * 0.94, 14, 10);
    lensGeo.scale(1, 1, 0.28);
    const scopeLens = makeMesh('telescope_objective_lens', lensGeo, matGlass, false);
    scopeLens.position.set(0, 0, 1.58 * S);
    scopeOffset.add(scopeLens);
    lensGeo.dispose();

    const finderGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.055 * S, 0.62 * S], [0.068 * S, 0.64 * S], [0.068 * S, 0.74 * S], [0, 0.74 * S]
    ], 10);
    finderGeo.rotateX(Math.PI * 0.5);
    const finderMesh = makeMesh('telescope_finder_scope', finderGeo, matIron);
    finderMesh.position.set(L.rScope * 1.18, L.rScope * 0.85, 0.42 * S);
    scopeOffset.add(finderMesh);
    finderGeo.dispose();

    for (const fz of [0.56 * S, 0.94 * S]) {
        makeStrutBetween(`finder_strut_${fz > 0.7 * S ? 'f' : 'b'}`, [L.rScope * 0.55, L.rScope * 0.40, fz], [L.rScope * 1.18, L.rScope * 0.85, fz], 0.024 * S, matBrass, { parent: scopeOffset, embed: 0.02 * S });
    }

    // 8. Hero Asymmetric Focal Accents (Side Stair Spirelet, Brass Orrery Balcony & Street Gaslamp)
    if (hasSideSpireAndOrrery) {
        const turretX = -(L.shaftW * 0.5 + L.rTurret * 0.56);
        const turretZ = -0.34 * S;
        const turretH = L.baseH + L.shaftH * 0.76;
        const turretGeo = makeLatheProfile([
            [0, 0], [L.rTurret + 0.08 * S, 0], [L.rTurret + 0.08 * S, 0.45 * S],
            [L.rTurret, 0.52 * S], [L.rTurret * 0.95, turretH - 0.14 * S],
            [L.rTurret + 0.07 * S, turretH - 0.08 * S], [L.rTurret + 0.07 * S, turretH], [0, turretH]
        ], 10);
        const sideTurret = markNamedPart(makeMesh('side_stair_turret', turretGeo, matStone));
        sideTurret.position.set(turretX, baseFloorY, turretZ);
        shaftGroup.add(sideTurret);
        turretGeo.dispose();

        const sideRoofH = 2.05 * S;
        const sideRoofGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(L.rTurret + 0.18 * S, sideRoofH, 8)));
        const sideRoof = markNamedPart(makeMesh('side_turret_spire', sideRoofGeo, matRoof));
        sideRoof.position.set(turretX, baseFloorY + turretH + sideRoofH * 0.5 - 0.04 * S, turretZ);
        shaftGroup.add(sideRoof);
        sideRoofGeo.dispose();

        const spireRibbonGeo = wrapRibbonOnSurface(
            (y, t) => (L.rTurret + 0.14 * S) * (1 - 0.84 * t) + 0.02 * S,
            baseFloorY + turretH + 0.12 * S,
            baseFloorY + turretH + sideRoofH - 0.25 * S,
            { turns: 1.5, samples: 22, thickness: 0.045 * S, width: 0.09 * S, embed: 0.015 * S }
        );
        const spireRibbon = makeMesh('side_spire_helical_trim', spireRibbonGeo, matBrass);
        spireRibbon.position.set(turretX, 0, turretZ);
        shaftGroup.add(spireRibbon);
        spireRibbonGeo.dispose();

        // Cantilevered Brass Armillary Orrery Balcony on +X
        const balX = L.shaftW * 0.5 + 0.46 * S;
        const balY = shaftBaseY + L.floorH * 0.92;
        const balDeck = markNamedPart(makeMesh('orrery_balcony_deck', makeRoundedBox(0.96 * S, 0.14 * S, 1.18 * S, 0.03 * S, 2, 2.5), matIron));
        balDeck.position.set(balX, balY, 0);
        shaftGroup.add(balDeck);
        for (const bz of [-0.42 * S, 0.42 * S]) {
            makeStrutBetween(`orrery_corbel_${bz > 0 ? 'f' : 'b'}`, [L.shaftW * 0.46, balY - 0.62 * S, bz], [balX + 0.34 * S, balY - 0.04 * S, bz], 0.042 * S, matIron, { parent: shaftGroup, embed: 0.03 * S });
        }

        const orreryStem = makeMesh('orrery_pedestal', makeRoundedBox(0.24 * S, 0.42 * S, 0.24 * S, 0.04 * S, 1, 2.5), matBrass);
        orreryStem.position.set(balX + 0.08 * S, balY + 0.26 * S, 0);
        shaftGroup.add(orreryStem);

        const rOrrery = 0.36 * S;
        const orreryRingGeo = new THREE.TorusGeometry(rOrrery, 0.028 * S, 8, 18);
        for (const [oi, rx, ry] of [[1, 0, 0], [2, Math.PI * 0.35, Math.PI * 0.25], [3, -Math.PI * 0.32, Math.PI * 0.5]]) {
            const oRing = makeMesh(`orrery_armillary_ring_${oi}`, orreryRingGeo, matBrass);
            oRing.position.set(balX + 0.08 * S, balY + 0.78 * S, 0);
            oRing.rotation.set(rx, ry, 0);
            shaftGroup.add(oRing);
        }
        orreryRingGeo.dispose();

        const orreryCore = makeMesh('orrery_sun_core', new THREE.SphereGeometry(0.11 * S, 10, 8), matGlow, false);
        orreryCore.position.set(balX + 0.08 * S, balY + 0.78 * S, 0);
        shaftGroup.add(orreryCore);

        // Victorian Cast-Iron Street Gaslamp seated strictly inside Plinth (+X, +Z)
        const lampGroup = makeGroup('victorian_gaslamp_assembly');
        const lampPostGeo = makeLatheProfile([
            [0, 0], [0.18 * S, 0], [0.16 * S, 0.24 * S], [0.09 * S, 0.42 * S],
            [0.065 * S, 1.95 * S], [0.12 * S, 2.02 * S], [0, 2.04 * S]
        ], 10);
        lampGroup.add(markNamedPart(makeMesh('gaslamp_iron_post', lampPostGeo, matIron)));
        lampPostGeo.dispose();

        const lampHead = makeMesh('gaslamp_lantern_core', makeRoundedBox(0.24 * S, 0.34 * S, 0.24 * S, 0.04 * S, 1, 2.5), matGlow, false);
        lampHead.position.set(0, 2.20 * S, 0);
        const lampCapGeo = makeFaceted(new THREE.ConeGeometry(0.22 * S, 0.24 * S, 6));
        const lampCap = makeMesh('gaslamp_cap', lampCapGeo, matIron);
        lampCap.position.set(0, 2.48 * S, 0);
        lampGroup.add(lampHead, lampCap);
        lampCapGeo.dispose();

        placeOnPlinth(lampGroup, plinth, { xRatio: 0.78, zRatio: 0.78, margin: 0.24 * S, embed: 0.03 * S });
        baseGroup.add(lampGroup);
    }

    // 9. Standard Architectural Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + L.stepH, L.stepW * 0.5 + 0.45 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', domeYawPivot, [0, L.domeH + 0.94 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('wall_mount', animGroup, [0, baseFloorY + 2.18 * S, L.baseW * 0.5 + 0.26 * S], [0, 0, 0], {
        accepts: ['prop_small']
    });

    addAutoCollider(baseGroup, { name: 'col_observatory_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(shaftGroup, { name: 'col_observatory_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(domeYawPivot, { name: 'col_observatory_dome', type: 'box', parentNode: domeYawPivot, layer: 'architecture' });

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