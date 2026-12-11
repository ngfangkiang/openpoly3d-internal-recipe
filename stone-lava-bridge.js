// Asset: stone_lava_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6m volcanic stone arch bridge spanning a glowing magma channel with battlements and iron braziers.
export const meta = {
    id: 'stone_lava_bridge',
    name: 'Stone Lava Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'bridge_span'],
    sceneTags: ['bridge', 'stone', 'lava', 'volcanic', 'arch', 'modular', 'dungeon'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_basalt', options: ['obsidian_basalt', 'ash_granite', 'forged_brimstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 1.35, min: 1.0, max: 1.8, step: 0.05 },
        parapetHeight: { type: 'number', group: 'proportion', default: 0.78, min: 0.55, max: 1.05, step: 0.05 },
        crenelCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Lava Span',
            values: { colorway: 'obsidian_basalt', accentColor: '', archHeight: 1.35, parapetHeight: 0.78, crenelCount: 3, hasBraziers: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Ash Causeway',
            values: { colorway: 'ash_granite', accentColor: '', archHeight: 1.0, parapetHeight: 0.55, crenelCount: 2, hasBraziers: false, nightMode: false }
        },
        grand_max: {
            label: 'High Brimstone Viaduct',
            values: { colorway: 'forged_brimstone', accentColor: '', archHeight: 1.8, parapetHeight: 1.05, crenelCount: 4, hasBraziers: true, nightMode: false }
        },
        night_or_state: {
            label: 'Molten Night Crossing',
            values: { colorway: 'obsidian_basalt', accentColor: '#FF5A1F', archHeight: 1.4, parapetHeight: 0.85, crenelCount: 3, hasBraziers: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Battlement Stone Arch',
            values: { colorway: 'ash_granite', accentColor: '#FF9E2C', archHeight: 1.2, parapetHeight: 0.65, crenelCount: 4, hasBraziers: false, nightMode: false }
        }
    },
    relatedAssets: ['volcanic_lava_gate', 'obsidian_bridge_pier', 'iron_brazier_pillar', 'basalt_arch_tunnel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_basalt', 'ash_granite', 'forged_brimstone'], 'obsidian_basalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 1.0, 1.8, 1.35);
    const parapetHeight = clamp(options.parapetHeight, 0.55, 1.05, 0.78);
    const crenelCount = clampInt(options.crenelCount, 2, 4, 3);
    const hasBraziers = options.hasBraziers !== undefined ? Boolean(options.hasBraziers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, parapetHeight, crenelCount, hasBraziers, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_basalt: {
            stone: '#484D57', trim: '#6D7482', paver: '#585E6B',
            iron: '#323740', brass: '#C99645', crust: '#262429', glow: '#FF6B1A'
        },
        ash_granite: {
            stone: '#6D727A', trim: '#9297A0', paver: '#7E838C',
            iron: '#3C424B', brass: '#D4A24C', crust: '#323036', glow: '#FF8C24'
        },
        forged_brimstone: {
            stone: '#4E4340', trim: '#7A6860', paver: '#60524D',
            iron: '#2E323A', brass: '#D99B38', crust: '#292120', glow: '#FF4518'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_basalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const snap = 6.0;
    const roadW = 3.5;
    const curbW = 0.55;
    const bridgeW = roadW + curbW * 2;
    const deckH = 0.24;
    const deckBotY = archHeight;
    const deckTopY = archHeight + deckH;
    const curbH = 0.16;
    const curbTopY = deckTopY + curbH;
    const lavaBedH = 0.14;
    const archSpanHalfZ = 1.68;
    const archCrownY = Math.max(lavaBedH + 0.52, deckBotY - 0.14);

    const L = strictLayout({
        snap,
        halfSnap: snap * 0.5,
        roadW,
        curbW,
        bridgeW,
        halfBridgeW: bridgeW * 0.5,
        halfRoadW: roadW * 0.5,
        deckH,
        deckBotY,
        deckTopY,
        curbH,
        curbTopY,
        parapetH: parapetHeight,
        parapetWallH: parapetHeight * 0.58,
        merlonH: parapetHeight * 0.42,
        lavaBedH,
        archSpanHalfZ,
        archCrownY,
        crenelCount,
        smoothness: roleProfile.smoothness || 2.4
    });

    const matStone = makeMat('mat_bridge_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_bridge_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matPaver = makeMat('mat_bridge_paver', 'primary_surface', {
        color: pal.paver, roughness: 0.86, metalness: 0.03,
        microTexture: true, microKind: 'stone'
    });
    const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_brass_rivet', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCrust = makeMat('mat_lava_crust', 'stone_mineral', {
        color: pal.crust, roughness: 0.92, metalness: 0.02,
        microTexture: true, microKind: 'stone'
    });
    const matMagma = makeMat('mat_lava_magma', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.55,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_bridge_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.44;
        ctx.strokeStyle = '#9BA2AE';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.02;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.78, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            const x1 = cx + Math.cos(ang) * rOut * 0.50;
            const y1 = cy + Math.sin(ang) * rOut * 0.50;
            const x2 = cx + Math.cos(ang) * rOut * 0.78;
            const y2 = cy + Math.sin(ang) * rOut * 0.78;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
        }

        ctx.fillStyle = '#383D47';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOut * 0.34);
        ctx.lineTo(cx + rOut * 0.24, cy);
        ctx.lineTo(cx, cy + rOut * 0.34);
        ctx.lineTo(cx - rOut * 0.24, cy);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.65, metalness: 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_basalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_stone) matByName.mat_bridge_stone.color.set(p.stone);
        if (matByName.mat_bridge_trim) matByName.mat_bridge_trim.color.set(p.trim);
        if (matByName.mat_bridge_paver) matByName.mat_bridge_paver.color.set(p.paver);
        if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
        if (matByName.mat_brass_rivet) matByName.mat_brass_rivet.color.set(p.brass);
        if (matByName.mat_lava_crust) matByName.mat_lava_crust.color.set(p.crust);
        if (matByName.mat_lava_magma) {
            matByName.mat_lava_magma.color.set(g);
            setDayEmissive(matByName.mat_lava_magma, g, 0.55);
            setNightEmissive(matByName.mat_lava_magma, g, 1.55);
        }
        if (matByName.mat_bridge_rune_decal) {
            setDayEmissive(matByName.mat_bridge_rune_decal, g, 0.18);
            setNightEmissive(matByName.mat_bridge_rune_decal, g, 0.85);
        }
    });

    // 1. Volcanic Lava Bed & Localized Molten Magma Veins
    const lavaBed = markNamedPart(makeMesh(
        'lava_channel_bed',
        makeRoundedBox(L.bridgeW + 0.72, L.lavaBedH, L.snap, 0.018, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] }),
        matCrust
    ));
    lavaBed.position.set(0, L.lavaBedH * 0.5, 0);
    animGroup.add(lavaBed);

    const veinWidthX = L.bridgeW + 0.58;
    const mainLavaStrip = markNamedPart(makeMesh(
        'lava_magma_stream',
        makeRoundedBox(veinWidthX, 0.032, 0.96, 0.012, { segments: 1, smoothness: 2.6 }),
        matMagma,
        false
    ));
    mainLavaStrip.position.set(0, L.lavaBedH + 0.010, 0);
    animGroup.add(mainLavaStrip);

    const subVeinGeo = makeRoundedBox(veinWidthX - 0.12, 0.026, 0.24, 0.008, { segments: 1, smoothness: 2.6 });
    for (const vz of [-0.96, 0.96]) {
        const vein = makeMesh(`lava_magma_vein_${vz > 0 ? 'f' : 'b'}`, subVeinGeo, matMagma, false);
        vein.position.set(0, L.lavaBedH + 0.008, vz);
        animGroup.add(vein);
    }
    subVeinGeo.dispose();

    const crustConfigs = [
        { x: -1.45, z: -0.22, sx: 0.72, sz: 0.42, h: 0.09 },
        { x: 0.25, z: 0.18, sx: 0.84, sz: 0.46, h: 0.10 },
        { x: 1.55, z: -0.15, sx: 0.68, sz: 0.38, h: 0.08 },
        { x: -0.55, z: -0.78, sx: 0.62, sz: 0.34, h: 0.07 },
        { x: 0.88, z: 0.76, sx: 0.58, sz: 0.32, h: 0.07 }
    ];
    crustConfigs.forEach((c, idx) => {
        const rock = makeMesh(
            `lava_basalt_crust_${idx + 1}`,
            makeSmoothBlob(0.5, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.2, scaleX: c.sx, scaleY: c.h * 2.0, scaleZ: c.sz, seed: 101 + idx * 17 }),
            matCrust
        );
        rock.position.set(c.x, L.lavaBedH + 0.012, c.z);
        rock.rotation.y = (rand() - 0.5) * 0.5;
        animGroup.add(rock);
    });

    // 2. Sculpted Stone Arch Vault & Twin Abutment Piers
    const archPts = [];
    const archBotY = L.lavaBedH - 0.02;
    const archTopY = L.deckBotY + 0.05;
    const spanOuterZ = 2.48;
    archPts.push([-spanOuterZ, archBotY]);
    archPts.push([-spanOuterZ, archTopY]);
    archPts.push([spanOuterZ, archTopY]);
    archPts.push([spanOuterZ, archBotY]);
    archPts.push([L.archSpanHalfZ, archBotY]);

    const archSegs = 12;
    const archRise = L.archCrownY - archBotY;
    for (let i = 0; i <= archSegs; i++) {
        const ang = (i / archSegs) * Math.PI;
        const pz = Math.cos(ang) * L.archSpanHalfZ;
        const py = archBotY + Math.sin(ang) * archRise;
        archPts.push([pz, py]);
    }
    const archVaultGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(archPts, L.bridgeW - 0.14, 0.035, { axis: 'x', bevelSegments: 2, creaseDeg: 40 })
    );
    const archVault = markNamedPart(makeMesh('bridge_arch_vault', archVaultGeo, matStone));
    archVault.position.set(0, 0, 0);
    animGroup.add(archVault);

    const pierDepthZ = 1.06;
    const pierH = L.deckBotY - L.lavaBedH + 0.08;
    const pierGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.bridgeW + 0.06, pierH, pierDepthZ, 0.032, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] })
    );
    const plinthGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.bridgeW + 0.24, 0.26, pierDepthZ + 0.16, 0.028, { segments: 1, smoothness: L.smoothness })
    );
    const cutwaterPts = [
        [-0.36, 0], [0.36, 0], [0.22, 0.44], [-0.22, 0.44]
    ];
    const cutwaterGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(cutwaterPts, pierH * 0.72, 0.025, { axis: 'y', bevelSegments: 2 })
    );

    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'front' : 'rear';
        const pierZ = zSgn * (L.halfSnap - pierDepthZ * 0.5);
        const pier = markNamedPart(makeMesh(`bridge_abutment_pier_${zTag}`, pierGeo, matStone));
        pier.position.set(0, L.lavaBedH + pierH * 0.5 - 0.04, pierZ);
        animGroup.add(pier);

        const plinth = makeMesh(`bridge_pier_plinth_${zTag}`, plinthGeo, matCrust);
        plinth.position.set(0, L.lavaBedH + 0.11, pierZ - zSgn * 0.08);
        animGroup.add(plinth);

        for (const xSgn of [-1, 1]) {
            const cw = makeMesh(`bridge_cutwater_${zTag}_${xSgn > 0 ? 'l' : 'r'}`, cutwaterGeo, matTrim);
            cw.position.set(xSgn * (L.halfBridgeW + 0.02), L.lavaBedH + pierH * 0.34, pierZ - zSgn * 0.10);
            cw.rotation.y = xSgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            animGroup.add(cw);
        }
    }
    pierGeo.dispose();
    plinthGeo.dispose();
    cutwaterGeo.dispose();

    // 3. Arch Voussoir Stones, Oversized Keystones & Iron Tie-Struts
    const voussoirCount = 9;
    const voussoirGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.22, 0.26, 0.020, 1, 2.4));
    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.34, 0.34, 0.024, { segments: 1, smoothness: 2.3, taper: 1.24 }));
    const ironBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06, 0.16, 0.16, 0.012, 1, 2.4));

    for (const xSgn of [-1, 1]) {
        const xTag = xSgn > 0 ? 'l' : 'r';
        const faceX = xSgn * (L.halfBridgeW - 0.05);
        for (let i = 1; i < voussoirCount; i++) {
            const t = i / voussoirCount;
            const ang = Math.PI * (0.12 + 0.76 * t);
            const vz = Math.cos(ang) * (L.archSpanHalfZ + 0.08);
            const vy = archBotY + Math.sin(ang) * (archRise + 0.08);
            if (Math.abs(t - 0.5) < 0.06) continue;
            const vStone = makeMesh(`arch_voussoir_${xTag}_${i}`, voussoirGeo, matTrim);
            vStone.position.set(faceX, vy, vz);
            vStone.rotation.x = ang - Math.PI * 0.5;
            animGroup.add(vStone);
        }

        const ks = markNamedPart(makeMesh(`arch_keystone_${xTag}`, keystoneGeo, matTrim));
        ks.position.set(xSgn * (L.halfBridgeW - 0.02), L.archCrownY + 0.10, 0);
        animGroup.add(ks);

        const boss = makeMesh(`arch_keystone_boss_${xTag}`, ironBossGeo, matIron);
        boss.position.set(xSgn * (L.halfBridgeW + 0.09), L.archCrownY + 0.10, 0);
        animGroup.add(boss);
    }
    voussoirGeo.dispose();
    keystoneGeo.dispose();
    ironBossGeo.dispose();

    const rStrut = 0.036;
    for (const sz of [-1.25, 1.25]) {
        makeStrutBetween(
            `arch_tie_rod_${sz > 0 ? 'f' : 'b'}`,
            [-L.halfBridgeW + 0.18, L.lavaBedH + archRise * 0.54, sz],
            [L.halfBridgeW - 0.18, L.lavaBedH + archRise * 0.54, sz],
            rStrut, matIron, { embed: 0.04, radialSeg: 6, parent: animGroup }
        );
    }

    // 4. Bridge Roadway Deck, Flagstone Pavers, Expansion Joints & Recessed Heat Vents
    const roadDeck = markNamedPart(makeMesh(
        'bridge_deck_slab',
        makeRoundedBox(L.roadW + 0.16, L.deckH, L.snap, 0.018, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] }),
        matStone
    ));
    roadDeck.position.set(0, L.deckBotY + L.deckH * 0.5, 0);
    animGroup.add(roadDeck);

    const paverRows = 6;
    const paverCols = 3;
    const paverW = (L.roadW - 0.42) / paverCols;
    const paverD = (L.snap - 0.64) / paverRows;
    const paverGeo = bakeConvexEdgeHighlight(makeRoundedBox(paverW - 0.08, 0.032, paverD - 0.08, 0.010, 1, 2.5));
    for (let r = 0; r < paverRows; r++) {
        const pz = -L.halfSnap + 0.32 + (r + 0.5) * paverD;
        for (let c = 0; c < paverCols; c++) {
            const stagger = (r % 2 === 0 ? 0.05 : -0.05);
            const px = -(L.roadW - 0.42) * 0.5 + (c + 0.5) * paverW + stagger;
            if (Math.abs(pz) < 0.72 && Math.abs(px) < 0.72) continue;
            const paver = makeMesh(`deck_paver_${r + 1}_${c + 1}`, paverGeo, matPaver);
            paver.position.set(px, L.deckTopY + 0.012, pz);
            paver.rotation.set((rand() - 0.5) * 0.018, (rand() - 0.5) * 0.025, (rand() - 0.5) * 0.018);
            animGroup.add(paver);
        }
    }
    paverGeo.dispose();

    const medallionPad = markNamedPart(makeMesh(
        'deck_rune_plinth',
        makeLatheProfile([[0, 0], [0.64, 0], [0.62, 0.022], [0, 0.022]], 16),
        matTrim
    ));
    medallionPad.position.set(0, L.deckTopY, 0);
    animGroup.add(medallionPad);

    mountSurfaceDecal('deck_rune_emblem', medallionPad, matRuneDecal, [1.08, 1.08], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const expJointGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW - 0.10, 0.028, 0.14, 0.008, 1, 2.5));
    const rRivet = 0.022;
    const rivetGeo = new THREE.CylinderGeometry(rRivet, rRivet, 0.018, 6);
    for (const ez of [-L.halfSnap + 0.12, L.halfSnap - 0.12]) {
        const joint = markNamedPart(makeMesh(`deck_expansion_joint_${ez > 0 ? 'f' : 'b'}`, expJointGeo, matIron));
        joint.position.set(0, L.deckTopY + 0.010, ez);
        animGroup.add(joint);
        for (const rx of [-1.25, -0.45, 0.45, 1.25]) {
            const rv = makeMesh(`joint_rivet_${ez > 0 ? 'f' : 'b'}_${rx}`, rivetGeo, matBrass);
            rv.position.set(rx, L.deckTopY + 0.024, ez);
            animGroup.add(rv);
        }
    }
    expJointGeo.dispose();

    const ventGeo = makeRecessedPanel(0.38, 0.06, 0.56, 0.045, 0.042, 0.008, { upAxis: '+y' });
    const ventGlowGeo = makeRoundedBox(0.26, 0.016, 0.44, 0.004, 1, 2.5);
    for (const xSgn of [-1, 1]) {
        const tag = xSgn > 0 ? 'l' : 'r';
        const vx = xSgn * (L.halfRoadW - 0.28);
        const vz = xSgn * 1.42;
        const vent = markNamedPart(makeMesh(`deck_heat_vent_${tag}`, ventGeo, matIron));
        vent.position.set(vx, L.deckTopY - 0.016, vz);
        animGroup.add(vent);

        const vGlow = makeMesh(`deck_vent_glow_${tag}`, ventGlowGeo, matMagma, false);
        vGlow.position.set(vx, L.deckTopY - 0.022, vz);
        animGroup.add(vGlow);
    }
    ventGeo.dispose();
    ventGlowGeo.dispose();

    // 5. Side Curbs, Parapet Walls, Crenellated Merlons, End Pillars & Optional Iron Braziers
    const curbGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.curbW, L.deckH + L.curbH, L.snap, 0.022, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] })
    );
    const parapetWallGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(0.36, L.parapetWallH, L.snap, 0.020, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] })
    );
    const parapetLedgeGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(0.42, 0.065, L.snap, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] })
    );

    const newelW = 0.48;
    const newelH = L.parapetH + 0.18;
    const newelGeo = bakeConvexEdgeHighlight(makeRoundedBox(newelW, newelH, newelW, 0.026, 1, L.smoothness));
    const newelCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(newelW + 0.08, 0.09, newelW + 0.08, 0.018, 1, 2.4));

    const spanBetweenNewels = L.snap - 1.36;
    const merlonSpacing = spanBetweenNewels / L.crenelCount;
    const merlonLenZ = Math.min(0.84, merlonSpacing * 0.58);
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34, L.merlonH, merlonLenZ, 0.020, 1, L.smoothness));
    const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.40, 0.068, merlonLenZ + 0.06, 0.016, 1, 2.4));
    const ironClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.055, 0.10, 0.010, 1, 2.5));

    const rBrazier = 0.21;
    const brazierBowlGeo = makeLatheProfile([
        [0, 0], [0.11, 0], [0.13, 0.06], [0.09, 0.12],
        [rBrazier, 0.24], [rBrazier + 0.025, 0.29], [rBrazier - 0.02, 0.30],
        [rBrazier - 0.04, 0.20], [0, 0.16]
    ], 10);
    const emberGeo = makeSmoothBlob(0.16, { wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.5, scaleX: 1.0, scaleY: 0.52, scaleZ: 1.0, seed: 303 });
    const rChain = 0.024;

    for (const xSgn of [-1, 1]) {
        const tag = xSgn > 0 ? 'l' : 'r';
        const curbX = xSgn * (L.halfRoadW + L.curbW * 0.5);
        const wallX = xSgn * (L.halfBridgeW - 0.22);

        const curb = markNamedPart(makeMesh(`bridge_curb_${tag}`, curbGeo, matTrim));
        curb.position.set(curbX, L.deckBotY + (L.deckH + L.curbH) * 0.5, 0);
        animGroup.add(curb);

        const pWall = markNamedPart(makeMesh(`bridge_parapet_wall_${tag}`, parapetWallGeo, matStone));
        pWall.position.set(wallX, L.curbTopY + L.parapetWallH * 0.5 - 0.015, 0);
        animGroup.add(pWall);

        const pLedge = makeMesh(`bridge_parapet_ledge_${tag}`, parapetLedgeGeo, matTrim);
        pLedge.position.set(wallX, L.curbTopY + L.parapetWallH, 0);
        animGroup.add(pLedge);

        for (let m = 0; m < L.crenelCount; m++) {
            const mz = -spanBetweenNewels * 0.5 + (m + 0.5) * merlonSpacing;
            const merlon = makeMesh(`parapet_merlon_${tag}_${m + 1}`, merlonGeo, matStone);
            merlon.position.set(wallX, L.curbTopY + L.parapetWallH + L.merlonH * 0.5 + 0.01, mz);
            animGroup.add(merlon);

            const mCap = makeMesh(`parapet_merlon_cap_${tag}_${m + 1}`, merlonCapGeo, matTrim);
            mCap.position.set(wallX, L.curbTopY + L.parapetWallH + L.merlonH + 0.04, mz);
            animGroup.add(mCap);

            const clampBand = makeMesh(`parapet_iron_clamp_${tag}_${m + 1}`, ironClampGeo, matIron);
            clampBand.position.set(wallX, L.curbTopY + L.parapetWallH * 0.5, mz);
            animGroup.add(clampBand);
        }

        const newelZList = [-L.halfSnap + 0.34, L.halfSnap - 0.34];
        for (const nz of newelZList) {
            const zTag = nz > 0 ? 'f' : 'b';
            const newel = markNamedPart(makeMesh(`bridge_newel_${tag}_${zTag}`, newelGeo, matStone));
            newel.position.set(wallX, L.curbTopY + newelH * 0.5 - 0.02, nz);
            animGroup.add(newel);

            const nCap = makeMesh(`bridge_newel_cap_${tag}_${zTag}`, newelCapGeo, matTrim);
            nCap.position.set(wallX, L.curbTopY + newelH + 0.02, nz);
            animGroup.add(nCap);

            if (hasBraziers) {
                const bowlY = L.curbTopY + newelH + 0.055;
                const bowl = markNamedPart(makeMesh(`bridge_brazier_${tag}_${zTag}`, brazierBowlGeo, matIron));
                bowl.position.set(wallX, bowlY, nz);
                animGroup.add(bowl);

                const embers = makeMesh(`bridge_brazier_embers_${tag}_${zTag}`, emberGeo, matMagma, false);
                embers.position.set(wallX, bowlY + 0.25, nz);
                animGroup.add(embers);

                const collarRing = makeMesh(`brazier_ring_${tag}_${zTag}`, rivetGeo, matBrass);
                collarRing.scale.set(2.4, 1.4, 2.4);
                collarRing.position.set(wallX, bowlY + 0.08, nz);
                animGroup.add(collarRing);
            }
        }

        if (hasBraziers) {
            const chainY = L.curbTopY + L.parapetWallH + 0.14;
            const chainX = wallX + xSgn * 0.22;
            const chainPts = [
                [chainX, chainY, -L.halfSnap + 0.52],
                [chainX, chainY - 0.18, -1.2],
                [chainX, chainY - 0.08, 0],
                [chainX, chainY - 0.18, 1.2],
                [chainX, chainY, L.halfSnap - 0.52]
            ];
            const chainGeo = makeTaperedTube(chainPts, rChain, 18, 6, { profile: 'round' });
            const chain = markNamedPart(makeMesh(`bridge_guard_chain_${tag}`, chainGeo, matIron));
            animGroup.add(chain);
        }
    }

    curbGeo.dispose();
    parapetWallGeo.dispose();
    parapetLedgeGeo.dispose();
    newelGeo.dispose();
    newelCapGeo.dispose();
    merlonGeo.dispose();
    merlonCapGeo.dispose();
    ironClampGeo.dispose();
    brazierBowlGeo.dispose();
    emberGeo.dispose();
    rivetGeo.dispose();

    // 6. Modular Ports & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_bridge_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckBotY + L.deckH * 0.5, 0],
        halfExtents: [L.halfBridgeW, L.deckH * 0.5, L.halfSnap],
        layer: 'architecture'
    });
    for (const xSgn of [-1, 1]) {
        const tag = xSgn > 0 ? 'l' : 'r';
        addCollider({
            name: `col_parapet_${tag}`,
            type: 'box',
            parentNode: animGroup,
            center: [xSgn * (L.halfBridgeW - 0.22), L.curbTopY + L.parapetH * 0.5, 0],
            halfExtents: [0.24, L.parapetH * 0.5, L.halfSnap],
            layer: 'architecture'
        });
    }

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