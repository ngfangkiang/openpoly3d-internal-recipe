// Asset: pioneer_adventure_shovel | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi handheld digging tool & melee spade with D-grip, forged socket, curved U-scoop, and optional skinned lanyard.
// Grip-center locked at [0, 0, 0], tip along +Y, scoop concavity facing +Z.

export const meta = {
    id: 'pioneer_adventure_shovel',
    name: 'Pioneer Adventure Shovel',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'digging_tool', 'two_handed_optional', 'energy_core'],
    sceneTags: ['shovel', 'spade', 'tool', 'weapon', 'mining', 'camping', 'dwarf', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'pioneer', options: ['pioneer', 'forged_iron', 'gilded_relic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.25, step: 0.05 },
        bladeWidth: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.36, step: 0.02 },
        hasToolLanyard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Pioneer Field Spade',
            values: { finish: 'pioneer', accentColor: '', shaftLength: 1.05, bladeWidth: 0.28, hasToolLanyard: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Trench Spade',
            values: { finish: 'forged_iron', accentColor: '', shaftLength: 0.85, bladeWidth: 0.22, hasToolLanyard: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Grand Dwarven Excavator',
            values: { finish: 'gilded_relic', accentColor: '', shaftLength: 1.25, bladeWidth: 0.36, hasToolLanyard: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Runed Night Excavator',
            values: { finish: 'gilded_relic', accentColor: '#00E5FF', shaftLength: 1.08, bladeWidth: 0.30, hasToolLanyard: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Heavy Broad-Scoop',
            values: { finish: 'forged_iron', accentColor: '#FF9E2C', shaftLength: 0.95, bladeWidth: 0.34, hasToolLanyard: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['dwarven_mining_pickaxe', 'pioneer_camp_lantern', 'reinforced_tool_crate', 'vinyl_trail_explorer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeLoftSurface,
        makeRoundedBox, makeTaperedTube, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['pioneer', 'forged_iron', 'gilded_relic'], 'pioneer');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.85, 1.25, 1.05);
    const bladeWidth = clamp(options.bladeWidth, 0.22, 0.36, 0.28);
    const hasToolLanyard = options.hasToolLanyard !== undefined ? Boolean(options.hasToolLanyard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, shaftLength, bladeWidth, hasToolLanyard, nightMode, scale: S });

    const rarityMap = { pioneer: 'uncommon', forged_iron: 'rare', gilded_relic: 'legendary' };
    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[finish] || 'rare' });

    const PALETTES = {
        pioneer: {
            blade: '#4A5360', edge: '#C4D0DC', brass: '#D4A24C',
            wood: '#9C6B3F', leather: '#5A3A22', lanyard: '#C93B4B', glow: '#FF9E2C'
        },
        forged_iron: {
            blade: '#3A414A', edge: '#B8C4D0', brass: '#8E99A8',
            wood: '#6E4726', leather: '#3B2C24', lanyard: '#3B8C5A', glow: '#FF9E2C'
        },
        gilded_relic: {
            blade: '#3E4858', edge: '#DCE4EC', brass: '#E2B455',
            wood: '#7E4F2C', leather: '#4D2C20', lanyard: '#2F6FD6', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[finish] || PALETTES.pioneer;
    const glowHex = resolveHex(accentColor, pal.glow);

    const upperLen = shaftLength * 0.44 * S;
    const lowerLen = shaftLength * 0.30 * S;
    const bladeLen = (0.34 + (bladeWidth - 0.22) * 0.45) * S;
    const socketY = upperLen;
    const bladeBaseY = socketY + 0.085 * S;
    const bladeTipY = bladeBaseY + bladeLen;
    const yokeBaseY = -lowerLen;
    const dCrossbarY = yokeBaseY - 0.125 * S;

    const L = strictLayout({
        S,
        shaftLen: shaftLength * S,
        upperLen,
        lowerLen,
        gripHalfH: 0.115 * S,
        rGrip: 0.026 * S,
        rShaft: 0.022 * S,
        rSocket: 0.036 * S,
        rCrossbar: 0.021 * S,
        rRivet: 0.0095 * S,
        rLanyardRing: 0.019 * S,
        yokeBaseY,
        dCrossbarY,
        dHalfW: 0.078 * S,
        socketY,
        bladeBaseY,
        bladeLen,
        bladeW: bladeWidth * S,
        bladeTipY,
        hasToolLanyard
    });

    const matBlade = makeMat('mat_shv_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
    });
    const matEdge = makeMat('mat_shv_edge', 'metal_hardware', {
        color: pal.edge, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_shv_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_shv_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matLeather = makeMat('mat_shv_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matLanyard = makeMat('mat_shv_lanyard', 'cloth_accent', {
        color: pal.lanyard, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_shv_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.pioneer;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shv_blade) matByName.mat_shv_blade.color.set(p.blade);
        if (matByName.mat_shv_edge) matByName.mat_shv_edge.color.set(p.edge);
        if (matByName.mat_shv_brass) matByName.mat_shv_brass.color.set(p.brass);
        if (matByName.mat_shv_wood) matByName.mat_shv_wood.color.set(p.wood);
        if (matByName.mat_shv_leather) matByName.mat_shv_leather.color.set(p.leather);
        if (matByName.mat_shv_lanyard) matByName.mat_shv_lanyard.color.set(p.lanyard);
        if (matByName.mat_shv_gem) {
            matByName.mat_shv_gem.color.set(g);
            setDayEmissive(matByName.mat_shv_gem, g, 0.32);
            setNightEmissive(matByName.mat_shv_gem, g, 1.45);
        }
    });

    // 1. Primary Ergonomic Grip centered at [0, 0, 0]
    const gripCoreGeo = makeLatheProfile([
        [0, -L.gripHalfH],
        [L.rGrip * 0.90, -L.gripHalfH],
        [L.rGrip * 0.96, -L.gripHalfH * 0.55],
        [L.rGrip * 1.05, 0],
        [L.rGrip * 0.96, L.gripHalfH * 0.55],
        [L.rGrip * 0.90, L.gripHalfH],
        [0, L.gripHalfH]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('shovel_grip_core', gripCoreGeo, matLeather)));
    gripCoreGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(
        (y) => L.rGrip * (0.94 + 0.10 * Math.cos((y / L.gripHalfH) * Math.PI * 0.5)),
        -L.gripHalfH * 0.88, L.gripHalfH * 0.88,
        { turns: 4.5, samples: 44, thickness: 0.0055 * S, width: 0.026 * S, embed: 0.002 * S, profile: 'strap' }
    );
    animGroup.add(markNamedPart(makeMesh('shovel_grip_wrap', wrapGeo, matLeather)));
    wrapGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S],
        [L.rGrip * 1.04, -0.016 * S],
        [L.rGrip * 1.18, -0.008 * S],
        [L.rGrip * 1.18, 0.008 * S],
        [L.rGrip * 1.04, 0.016 * S],
        [0, 0.016 * S]
    ], 16), 0.12);
    const gripCollarTop = markNamedPart(makeMesh('shovel_grip_collar_top', collarGeo, matBrass));
    gripCollarTop.position.set(0, L.gripHalfH, 0);
    animGroup.add(gripCollarTop);
    const gripCollarBot = markNamedPart(makeMesh('shovel_grip_collar_bot', collarGeo, matBrass));
    gripCollarBot.position.set(0, -L.gripHalfH, 0);
    animGroup.add(gripCollarBot);
    collarGeo.dispose();

    // 2. Sculpted Wood Upper & Lower Shaft + Mid-Shaft Reinforcement Band
    const upperShaftGeo = makeLatheProfile([
        [0, L.gripHalfH - 0.015 * S],
        [L.rShaft * 0.98, L.gripHalfH - 0.015 * S],
        [L.rShaft * 0.92, (L.gripHalfH + L.socketY) * 0.5],
        [L.rShaft * 1.04, L.socketY + 0.035 * S],
        [0, L.socketY + 0.035 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('shovel_shaft_upper', upperShaftGeo, matWood)));
    upperShaftGeo.dispose();

    const lowerShaftGeo = makeLatheProfile([
        [0, L.yokeBaseY - 0.018 * S],
        [L.rShaft * 1.05, L.yokeBaseY - 0.018 * S],
        [L.rShaft * 0.94, (L.yokeBaseY - L.gripHalfH) * 0.5],
        [L.rShaft * 0.98, -L.gripHalfH + 0.015 * S],
        [0, -L.gripHalfH + 0.015 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('shovel_shaft_lower', lowerShaftGeo, matWood)));
    lowerShaftGeo.dispose();

    const bandY = (L.gripHalfH + L.socketY) * 0.52;
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S],
        [L.rShaft * 1.12, -0.022 * S],
        [L.rShaft * 1.22, -0.012 * S],
        [L.rShaft * 1.22, 0.012 * S],
        [L.rShaft * 1.12, 0.022 * S],
        [0, 0.022 * S]
    ], 16), 0.12);
    const shaftBand = markNamedPart(makeMesh('shovel_shaft_band', bandGeo, matBrass));
    shaftBand.position.set(0, bandY, 0);
    animGroup.add(shaftBand);
    bandGeo.dispose();

    // Asymmetric utility clip on +X side of the mid-shaft band
    const clipGeo = makeTaperedTube([
        [L.rShaft * 1.05, bandY + 0.012 * S, 0],
        [L.rShaft * 1.95, bandY + 0.008 * S, 0],
        [L.rShaft * 2.05, bandY - 0.028 * S, 0],
        [L.rShaft * 1.28, bandY - 0.044 * S, 0]
    ], [0.0065 * S, 0.0075 * S, 0.007 * S, 0.0055 * S], 12, 8, { profile: 'd_trim' });
    animGroup.add(markNamedPart(makeMesh('shovel_collar_clip', clipGeo, matBrass)));
    clipGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        const sRiv = makeMesh(`shovel_shaft_rivet_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matEdge);
        sRiv.position.set(0, bandY, sz * (L.rShaft * 1.20));
        animGroup.add(sRiv);
    }

    // 3. Chunky D-Grip Handle Assembly at -Y end
    const yokeBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.032 * S],
        [L.rShaft * 1.38, -0.032 * S],
        [L.rShaft * 1.48, -0.012 * S],
        [L.rShaft * 1.32, 0.022 * S],
        [L.rShaft * 1.14, 0.036 * S],
        [0, 0.036 * S]
    ], 16), 0.12);
    const yokeBase = markNamedPart(makeMesh('shovel_d_yoke_collar', yokeBaseGeo, matBlade));
    yokeBase.position.set(0, L.yokeBaseY, 0);
    animGroup.add(yokeBase);
    yokeBaseGeo.dispose();

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const armGeo = makeTaperedTube([
            [sx * 0.014 * S, L.yokeBaseY - 0.018 * S, 0],
            [sx * (L.dHalfW * 0.72), L.yokeBaseY - 0.046 * S, 0],
            [sx * L.dHalfW, L.yokeBaseY - 0.088 * S, 0],
            [sx * L.dHalfW, L.dCrossbarY - 0.008 * S, 0]
        ], [0.015 * S, 0.014 * S, 0.0135 * S, 0.015 * S], 14, 10, { profile: 'd_trim' });
        animGroup.add(markNamedPart(makeMesh(`shovel_d_arm_${sideTag}`, armGeo, matBlade)));
        armGeo.dispose();

        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.044 * S, 0.044 * S, 0.010 * S, 2, 2.4));
        const capMesh = markNamedPart(makeMesh(`shovel_d_cap_${sideTag}`, capGeo, matBrass));
        capMesh.position.set(sx * (L.dHalfW + 0.004 * S), L.dCrossbarY, 0);
        animGroup.add(capMesh);
        capGeo.dispose();
    }

    const crossbarGeo = makeLatheProfile([
        [0, -L.dHalfW],
        [L.rCrossbar * 0.90, -L.dHalfW],
        [L.rCrossbar * 1.14, -L.dHalfW * 0.45],
        [L.rCrossbar * 1.22, 0],
        [L.rCrossbar * 1.14, L.dHalfW * 0.45],
        [L.rCrossbar * 0.90, L.dHalfW],
        [0, L.dHalfW]
    ], 16);
    const crossbar = markNamedPart(makeMesh('shovel_d_crossbar', crossbarGeo, matWood));
    crossbar.rotation.z = -Math.PI * 0.5;
    crossbar.position.set(0, L.dCrossbarY, 0);
    animGroup.add(crossbar);
    crossbarGeo.dispose();

    // 4. Forged Socket Collar, Reinforced Frog Neck & Emissive Beacon Core
    const socketGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.060 * S],
        [L.rShaft * 1.18, -0.060 * S],
        [L.rShaft * 1.32, -0.042 * S],
        [L.rSocket * 0.94, 0.015 * S],
        [L.rSocket * 1.16, 0.072 * S],
        [L.rSocket * 1.12, 0.115 * S],
        [0, 0.115 * S]
    ], 16), 0.14);
    const socketMesh = markNamedPart(makeMesh('shovel_socket_sleeve', socketGeo, matBlade));
    socketMesh.position.set(0, L.socketY, 0);
    animGroup.add(socketMesh);
    socketGeo.dispose();

    const socketRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S],
        [L.rShaft * 1.38, -0.014 * S],
        [L.rShaft * 1.48, 0],
        [L.rShaft * 1.38, 0.014 * S],
        [0, 0.014 * S]
    ], 16), 0.12);
    const socketRing = markNamedPart(makeMesh('shovel_socket_ring', socketRingGeo, matBrass));
    socketRing.position.set(0, L.socketY - 0.045 * S, 0);
    animGroup.add(socketRing);
    socketRingGeo.dispose();

    for (const [idx, ry] of [L.socketY - 0.018 * S, L.socketY + 0.042 * S].entries()) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`shovel_socket_rivet_${idx + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(0, ry, sz * (L.rSocket * (idx === 0 ? 0.88 : 1.02)));
            animGroup.add(riv);
        }
    }

    const frogGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.125 * S, 0.046 * S, 0.012 * S, 2, 2.4, 0.72), 0.12);
    const frogNeck = markNamedPart(makeMesh('shovel_frog_neck', frogGeo, matBlade));
    frogNeck.position.set(0, L.bladeBaseY + 0.048 * S, -0.008 * S);
    animGroup.add(frogNeck);
    frogGeo.dispose();

    const crestMat = makeCanvasDecal('mat_shv_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.blade;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.78, h * 0.52);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.lineTo(w * 0.22, h * 0.52);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.50, w * 0.12, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.34 });
    mountSurfaceDecal('shovel_frog_crest', frogNeck, crestMat, [0.052 * S, 0.052 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.012 * S], parent: animGroup
    });

    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.050 * S, 0.022 * S, 0.010 * S, 2, 2.4));
    const coreBezel = markNamedPart(makeMesh('shovel_core_bezel', bezelGeo, matBrass));
    coreBezel.position.set(0, L.socketY + 0.012 * S, L.rSocket * 0.92);
    animGroup.add(coreBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.socketY + 0.012 * S, L.rSocket * 1.08], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
    corePivot.add(makeMesh('shovel_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 5. Chunky Lofted U-Scoop Blade + Honed Edge Rim + Back Spine + Foot-Step Treads
    const scoopProfile = [
        [0.50, 0.026], [0.32, 0.008], [0.14, -0.002], [0.0, -0.006],
        [-0.14, -0.002], [-0.32, 0.008], [-0.50, 0.026],
        [-0.50, 0.008], [-0.32, -0.010], [-0.14, -0.019], [0.0, -0.026],
        [0.14, -0.019], [0.32, -0.010], [0.50, 0.008]
    ];
    const bladePath = [
        [0, 0, 0],
        [0, L.bladeLen * 0.34, -0.008 * S],
        [0, L.bladeLen * 0.68, -0.003 * S],
        [0, L.bladeLen, 0.010 * S]
    ];
    const bladeStations = [
        { t: 0.0, profile: scoopProfile, scaleX: L.bladeW * 0.96, scaleY: S * 1.08 },
        { t: 0.18, profile: scoopProfile, scaleX: L.bladeW * 1.04, scaleY: S * 1.14 },
        { t: 0.48, profile: scoopProfile, scaleX: L.bladeW * 0.98, scaleY: S * 1.08 },
        { t: 0.78, profile: scoopProfile, scaleX: L.bladeW * 0.66, scaleY: S * 0.84 },
        { t: 0.94, profile: scoopProfile, scaleX: L.bladeW * 0.30, scaleY: S * 0.56 },
        { t: 1.0, profile: scoopProfile, scaleX: L.bladeW * 0.12, scaleY: S * 0.38 }
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeLoftSurface(bladePath, bladeStations, {
        tubularSeg: 18, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    }), 0.14);
    const bladeMesh = markNamedPart(makeMesh('shovel_blade_scoop', bladeGeo, matBlade));
    bladeMesh.position.set(0, L.bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const edgeRimGeo = makeTaperedTube([
        [L.bladeW * 0.47, L.bladeBaseY + L.bladeLen * 0.48, 0.012 * S],
        [L.bladeW * 0.33, L.bladeBaseY + L.bladeLen * 0.76, 0.008 * S],
        [L.bladeW * 0.14, L.bladeBaseY + L.bladeLen * 0.94, 0.010 * S],
        [0, L.bladeTipY + 0.003 * S, 0.012 * S],
        [-L.bladeW * 0.14, L.bladeBaseY + L.bladeLen * 0.94, 0.010 * S],
        [-L.bladeW * 0.33, L.bladeBaseY + L.bladeLen * 0.76, 0.008 * S],
        [-L.bladeW * 0.47, L.bladeBaseY + L.bladeLen * 0.48, 0.012 * S]
    ], [0.007 * S, 0.009 * S, 0.010 * S, 0.011 * S, 0.010 * S, 0.009 * S, 0.007 * S], 22, 8, { profile: 'blade_lock' });
    animGroup.add(markNamedPart(makeMesh('shovel_blade_edge_rim', edgeRimGeo, matEdge)));
    edgeRimGeo.dispose();

    const backSpineGeo = makeTaperedTube([
        [0, L.bladeBaseY + 0.02 * S, -0.022 * S],
        [0, L.bladeBaseY + L.bladeLen * 0.28, -0.032 * S],
        [0, L.bladeBaseY + L.bladeLen * 0.56, -0.025 * S],
        [0, L.bladeBaseY + L.bladeLen * 0.76, -0.014 * S]
    ], [0.024 * S, 0.020 * S, 0.014 * S, 0.007 * S], 14, 10, { profile: 'd_trim' });
    animGroup.add(markNamedPart(makeMesh('shovel_blade_back_spine', backSpineGeo, matBrass)));
    backSpineGeo.dispose();

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const treadW = L.bladeW * 0.40;
        const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(treadW, 0.026 * S, 0.044 * S, 0.008 * S, 2, 2.4));
        const tread = markNamedPart(makeMesh(`shovel_step_tread_${sideTag}`, treadGeo, matBlade));
        tread.position.set(sx * (L.bladeW * 0.28), L.bladeBaseY + 0.004 * S, 0.012 * S);
        animGroup.add(tread);
        treadGeo.dispose();

        const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(treadW * 0.72, 0.010 * S, 0.024 * S, 0.003 * S, 2, 2.3));
        const cleat = markNamedPart(makeMesh(`shovel_step_cleat_${sideTag}`, cleatGeo, matBrass));
        cleat.position.set(sx * (L.bladeW * 0.28), L.bladeBaseY - 0.010 * S, 0.012 * S);
        animGroup.add(cleat);
        cleatGeo.dispose();
    }

    // 6. Optional Skinned Tool Lanyard on D-Handle
    if (hasToolLanyard) {
        const ringGeo = new THREE.TorusGeometry(L.rLanyardRing, 0.0055 * S, 6, 12);
        const lanyardRing = markNamedPart(makeMesh('shovel_lanyard_ring', ringGeo, matBrass));
        lanyardRing.position.set(0, L.dCrossbarY - L.rCrossbar * 1.15 - L.rLanyardRing * 0.65, 0);
        animGroup.add(lanyardRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.dCrossbarY - L.rCrossbar * 1.15 - L.rLanyardRing * 1.35, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('shovel_lanyard', [
            [0, 0, 0],
            [0.010 * S, -0.068 * S, -0.010 * S],
            [0.016 * S, -0.140 * S, -0.016 * S]
        ], [0.014 * S, 0.020 * S, 0.009 * S], matLanyard, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.28
        });
        for (const b of lanyard.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        const beadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.024 * S, 0.022 * S, 0.007 * S, 2, 2.4));
        const bead = makeMesh('shovel_lanyard_bead', beadGeo, matBrass);
        bead.position.set(0, -0.014 * S, 0);
        tasselPivot.add(bead);
        beadGeo.dispose();
    }

    rivetGeo.dispose();

    // 7. Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.dCrossbarY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.bladeTipY + 0.008 * S, 0.012 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_shovel_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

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