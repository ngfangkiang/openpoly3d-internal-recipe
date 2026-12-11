// Asset: obsidian_greataxe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi volcanic obsidian two-handed greataxe with forged iron socket, magma core_pivot, and skinned war-tassel.

export const meta = {
    id: 'obsidian_greataxe',
    name: 'Obsidian Greataxe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'axe', 'greataxe', 'obsidian', 'volcanic', 'orc', 'dwarf', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        haftLength: { type: 'number', group: 'proportion', default: 0.94, min: 0.78, max: 1.14, step: 0.06 },
        headWidth: { type: 'number', group: 'proportion', default: 0.48, min: 0.38, max: 0.62, step: 0.04 },
        doubleBit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Volcanic Labrys', values: { rarity: 'legendary', accentColor: '', haftLength: 0.94, headWidth: 0.48, doubleBit: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Obsidian Cleaver', values: { rarity: 'rare', accentColor: '', haftLength: 0.78, headWidth: 0.38, doubleBit: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Magma Axe', values: { rarity: 'legendary', accentColor: '', haftLength: 1.14, headWidth: 0.62, doubleBit: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember Rift Axe', values: { rarity: 'epic', accentColor: '#FF3B6B', haftLength: 0.98, headWidth: 0.50, doubleBit: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bearded Breaker', values: { rarity: 'epic', accentColor: '#FF6B00', haftLength: 0.88, headWidth: 0.54, doubleBit: false, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['volcanic_war_shield', 'obsidian_battle_helm', 'magma_rune_hammer', 'iron_forge_anvil'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, wrapRibbonOnSurface,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeDiamondBlade,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const haftLength = clamp(options.haftLength, 0.78, 1.14, 0.94);
    const headWidth = clamp(options.headWidth, 0.38, 0.62, 0.48);
    const doubleBit = options.doubleBit !== undefined ? Boolean(options.doubleBit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, haftLength, headWidth, doubleBit, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { obsidian: '#252630', edge: '#3B3E4D', iron: '#48505C', brass: '#98A4B4', haft: '#543C2C', grip: '#3A281E', tassel: '#3B5E8C', glow: '#2F81F7' },
        epic: { obsidian: '#211C2C', edge: '#3A2F4F', iron: '#3A3846', brass: '#B07AD8', haft: '#442E28', grip: '#2E1E28', tassel: '#8E3B7A', glow: '#C84BFF' },
        legendary: { obsidian: '#1E1C24', edge: '#332E3E', iron: '#383E47', brass: '#D49A42', haft: '#4C3222', grip: '#362218', tassel: '#B8333E', glow: '#FF6B00' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const haftBotY = -0.35 * S;
    const haftTopY = (haftLength - 0.35) * S;
    const headY = haftTopY - 0.085 * S;
    const crownLen = 0.19 * S;

    const L = strictLayout({
        S,
        haftBotY,
        haftTopY,
        headY,
        offhandY: -0.215 * S,
        rHaft: 0.024 * S,
        rPommel: 0.044 * S,
        rRivet: 0.010 * S,
        rCore: 0.040 * S,
        rRing: 0.022 * S,
        socketW: 0.088 * S,
        socketH: 0.195 * S,
        socketD: 0.125 * S,
        headHalfZ: headWidth * 0.5 * S,
        bladeH: 0.34 * S,
        bladeThickX: 0.046 * S,
        edgeThickX: 0.022 * S,
        crownLen,
        tipY: haftTopY + crownLen + 0.02 * S,
        doubleBit
    });

    const matObsidian = makeMat('mat_axe_obsidian', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.16, metalness: 0.18, hdrMetalness: 0.38,
        clearcoat: 0.45, clearcoatRoughness: 0.14, microKind: 'stone', aoMode: 'cool'
    });
    const matEdge = makeMat('mat_axe_edge', 'stone_mineral', {
        color: pal.edge, roughness: 0.12, metalness: 0.24, hdrMetalness: 0.46,
        clearcoat: 0.55, clearcoatRoughness: 0.10, aoMode: 'cool'
    });
    const matIron = makeMat('mat_axe_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_axe_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matHaft = makeMat('mat_axe_haft', 'wood_natural', {
        color: pal.haft, roughness: 0.74, metalness: 0.04, microKind: 'wood'
    });
    const matGrip = makeMat('mat_axe_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_axe_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMagma = makeMat('mat_axe_magma', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_axe_obsidian) matByName.mat_axe_obsidian.color.set(p.obsidian);
        if (matByName.mat_axe_edge) matByName.mat_axe_edge.color.set(p.edge);
        if (matByName.mat_axe_iron) matByName.mat_axe_iron.color.set(p.iron);
        if (matByName.mat_axe_brass) matByName.mat_axe_brass.color.set(p.brass);
        if (matByName.mat_axe_haft) matByName.mat_axe_haft.color.set(p.haft);
        if (matByName.mat_axe_grip) matByName.mat_axe_grip.color.set(p.grip);
        if (matByName.mat_axe_tassel) matByName.mat_axe_tassel.color.set(p.tassel);
        if (matByName.mat_axe_magma) {
            matByName.mat_axe_magma.color.set(g);
            setDayEmissive(matByName.mat_axe_magma, g, 0.40);
            setNightEmissive(matByName.mat_axe_magma, g, 1.55);
        }
    });

    // ---- Layer 1: Oval Ironwood Haft, Dual Wrapped Grips & Heavy Pommel ----
    const haftProfile = [
        [0, L.haftBotY],
        [L.rHaft * 1.18, L.haftBotY + 0.02 * S],
        [L.rHaft * 0.96, L.offhandY - 0.05 * S],
        [L.rHaft * 1.04, L.offhandY],
        [L.rHaft * 0.94, -0.115 * S],
        [L.rHaft * 1.06, 0],
        [L.rHaft * 0.98, 0.115 * S],
        [L.rHaft * 1.12, L.headY - 0.14 * S],
        [L.rHaft * 1.28, L.headY - 0.02 * S],
        [L.rHaft * 1.24, L.haftTopY],
        [0, L.haftTopY]
    ];
    const haftGeo = makeLatheProfile(haftProfile, 14, [0.88, 1.0, 1.18]);
    const haftMesh = markNamedPart(makeMesh('axe_haft_shaft', haftGeo, matHaft));
    animGroup.add(haftMesh);
    haftGeo.dispose();

    const gripMainGeo = wrapRibbonOnSurface(L.rHaft * 1.12, -0.105 * S, 0.105 * S, {
        turns: 5.5, samples: 44, thickness: 0.008 * S, width: 0.028 * S, embed: 0.003 * S, profile: 'strap'
    });
    const gripMain = markNamedPart(makeMesh('axe_grip_primary', gripMainGeo, matGrip));
    gripMain.scale.set(0.92, 1.0, 1.12);
    animGroup.add(gripMain);
    gripMainGeo.dispose();

    const gripOffGeo = wrapRibbonOnSurface(L.rHaft * 1.08, L.offhandY - 0.075 * S, L.offhandY + 0.075 * S, {
        turns: 4.0, samples: 36, thickness: 0.008 * S, width: 0.026 * S, embed: 0.003 * S, startDeg: 45, profile: 'strap'
    });
    const gripOff = markNamedPart(makeMesh('axe_grip_offhand', gripOffGeo, matGrip));
    gripOff.scale.set(0.92, 1.0, 1.12);
    animGroup.add(gripOff);
    gripOffGeo.dispose();

    const bolsterYs = [0.118 * S, -0.118 * S, L.offhandY - 0.082 * S, L.headY - 0.145 * S];
    for (const [idx, by] of bolsterYs.entries()) {
        const rBol = idx === 3 ? L.rHaft * 1.48 : L.rHaft * 1.32;
        const hBol = idx === 3 ? 0.042 * S : 0.026 * S;
        const bGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -hBol * 0.5],
            [rBol * 0.92, -hBol * 0.5],
            [rBol, -hBol * 0.22],
            [rBol * 1.06, 0],
            [rBol, hBol * 0.22],
            [rBol * 0.92, hBol * 0.5],
            [0, hBol * 0.5]
        ], 12, [0.90, 1.0, 1.15]), 0.12);
        const bMesh = makeMesh(`axe_haft_bolster_${idx + 1}`, bGeo, idx % 2 === 0 ? matBrass : matIron);
        bMesh.position.set(0, by, 0);
        animGroup.add(bMesh);
        bGeo.dispose();
    }

    const pommelTopY = L.haftBotY + 0.025 * S;
    const pommelBotY = L.haftBotY - 0.078 * S;
    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, pommelBotY],
        [L.rPommel * 0.42, pommelBotY + 0.012 * S],
        [L.rPommel * 1.05, pommelBotY + 0.044 * S],
        [L.rPommel * 0.94, pommelTopY - 0.022 * S],
        [L.rHaft * 1.26, pommelTopY],
        [0, pommelTopY]
    ], 12, [0.92, 1.0, 1.12]), 0.14);
    const pommelMesh = markNamedPart(makeMesh('axe_pommel_cap', pommelGeo, matIron));
    animGroup.add(pommelMesh);
    pommelGeo.dispose();

    const pommelGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    const pommelGem = makeMesh('axe_pommel_obsidian', pommelGemGeo, matObsidian);
    pommelGem.scale.set(0.85, 1.35, 0.85);
    pommelGem.position.set(0, pommelBotY - 0.012 * S, 0);
    animGroup.add(pommelGem);
    pommelGemGeo.dispose();

    // ---- Layer 2: Forged Iron Head Socket, Cheek Plates & Reinforcing Langets ----
    const socketGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.socketW, L.socketH, L.socketD, 0.016 * S, { segments: 2, smoothness: 2.45, taper: 1.08 }),
        0.14
    );
    const socketMesh = markNamedPart(makeMesh('axe_head_socket', socketGeo, matIron));
    socketMesh.position.set(0, L.headY, 0);
    animGroup.add(socketMesh);
    socketGeo.dispose();

    for (const [ci, sx] of [-1, 1].entries()) {
        const tag = sx > 0 ? 'l' : 'r';
        const cheekGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            0.022 * S, L.socketH * 0.82, L.socketD * 0.84, 0.018 * S, 0.010 * S, 0.006 * S,
            { upAxis: sx > 0 ? '+x' : '-x' }
        ), 0.12);
        const cheekMesh = markNamedPart(makeMesh(`axe_cheek_plate_${tag}`, cheekGeo, matBrass));
        cheekMesh.position.set(sx * (L.socketW * 0.5 + 0.005 * S), L.headY, 0);
        animGroup.add(cheekMesh);
        cheekGeo.dispose();

        const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.21 * S, 0.036 * S, 0.006 * S, 2, 2.4), 0.12);
        const langet = makeMesh(`axe_langet_${tag}`, langetGeo, matIron);
        langet.position.set(sx * (L.rHaft * 0.96), L.headY - L.socketH * 0.5 - 0.085 * S, 0);
        animGroup.add(langet);
        langetGeo.dispose();

        if (ci === 0 || ci === 1) {
            const runeMat = makeCanvasDecal(`mat_axe_rune_${tag}`, (ctx2d, w, h) => {
                ctx2d.clearRect(0, 0, w, h);
                ctx2d.fillStyle = pal.obsidian;
                ctx2d.beginPath();
                ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
                ctx2d.fill();
                ctx2d.strokeStyle = pal.brass;
                ctx2d.lineWidth = 10;
                ctx2d.beginPath();
                ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
                ctx2d.stroke();
                ctx2d.strokeStyle = glowHex;
                ctx2d.lineWidth = 12;
                ctx2d.beginPath();
                ctx2d.moveTo(w * 0.5, h * 0.18);
                ctx2d.lineTo(w * 0.72, h * 0.52);
                ctx2d.lineTo(w * 0.5, h * 0.82);
                ctx2d.lineTo(w * 0.28, h * 0.52);
                ctx2d.closePath();
                ctx2d.stroke();
                ctx2d.beginPath();
                ctx2d.moveTo(w * 0.5, h * 0.26);
                ctx2d.lineTo(w * 0.5, h * 0.74);
                ctx2d.stroke();
            }, {
                width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.30,
                dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
            });
            mountSurfaceDecal(`axe_cheek_medallion_${tag}`, cheekMesh, runeMat, [0.068 * S, 0.068 * S], {
                face: sx > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
            });
        }
    }

    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.socketD * 0.64, -0.024 * S], [L.socketD * 0.64, -0.024 * S],
        [L.socketD * 0.78, 0.012 * S], [L.socketD * 0.44, 0.032 * S],
        [-L.socketD * 0.44, 0.032 * S], [-L.socketD * 0.78, 0.012 * S]
    ], L.socketW * 1.12, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const upperCollar = makeMesh('axe_collar_upper', collarGeo, matBrass);
    upperCollar.position.set(0, L.headY + L.socketH * 0.48, 0);
    animGroup.add(upperCollar);
    const lowerCollar = makeMesh('axe_collar_lower', collarGeo, matBrass);
    lowerCollar.rotation.z = Math.PI;
    lowerCollar.position.set(0, L.headY - L.socketH * 0.48, 0);
    animGroup.add(lowerCollar);
    collarGeo.dispose();

    // ---- Layer 3: Sculpted Volcanic Obsidian Blades (+Z Main + -Z Double-Bit or War-Spike) ----
    const rZ = L.socketD * 0.34;
    const fTipZ = L.headHalfZ;
    const bH = L.bladeH;

    const frontBladePts = [
        [rZ, bH * 0.24],
        [fTipZ * 0.56, bH * 0.38],
        [fTipZ * 0.92, bH * 0.54],
        [fTipZ * 1.02, bH * 0.24],
        [fTipZ * 0.98, -bH * 0.10],
        [fTipZ * 0.86, -bH * 0.48],
        [fTipZ * 0.52, -bH * 0.60],
        [rZ * 1.25, -bH * 0.30],
        [rZ, -bH * 0.20]
    ];
    const frontBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frontBladePts, L.bladeThickX, 0.012 * S, {
        axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2
    }), 0.18);
    const frontBlade = markNamedPart(makeMesh('axe_blade_front_body', frontBladeGeo, matObsidian));
    frontBlade.position.set(0, L.headY, 0);
    animGroup.add(frontBlade);
    frontBladeGeo.dispose();

    const frontEdgePts = [
        [fTipZ * 0.64, bH * 0.38],
        [fTipZ * 0.98, bH * 0.58],
        [fTipZ * 1.12, bH * 0.24],
        [fTipZ * 1.08, -bH * 0.14],
        [fTipZ * 0.92, -bH * 0.54],
        [fTipZ * 0.56, -bH * 0.65],
        [fTipZ * 0.64, -bH * 0.34],
        [fTipZ * 0.72, 0.0]
    ];
    const frontEdgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frontEdgePts, L.edgeThickX, 0.008 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.22);
    const frontEdge = markNamedPart(makeMesh('axe_blade_front_edge', frontEdgeGeo, matEdge));
    frontEdge.position.set(0, L.headY, 0);
    animGroup.add(frontEdge);
    frontEdgeGeo.dispose();

    const frontVeinPts = [
        [rZ * 1.18, bH * 0.10],
        [fTipZ * 0.68, bH * 0.22],
        [fTipZ * 0.76, bH * 0.12],
        [fTipZ * 0.54, 0.0],
        [fTipZ * 0.72, -bH * 0.16],
        [fTipZ * 0.60, -bH * 0.28],
        [rZ * 1.18, -bH * 0.12]
    ];
    const frontVeinGeo = makeBeveledExtrude(frontVeinPts, L.bladeThickX + 0.010 * S, 0.004 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    });
    const frontVein = makeMesh('axe_blade_front_magma', frontVeinGeo, matMagma, false);
    frontVein.position.set(0, L.headY, 0);
    animGroup.add(frontVein);
    frontVeinGeo.dispose();

    const frontClaspPts = [
        [rZ * 0.85, bH * 0.26],
        [fTipZ * 0.44, bH * 0.34],
        [fTipZ * 0.36, bH * 0.12],
        [fTipZ * 0.28, -bH * 0.12],
        [fTipZ * 0.42, -bH * 0.36],
        [rZ * 0.85, -bH * 0.26]
    ];
    const frontClaspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frontClaspPts, L.bladeThickX + 0.018 * S, 0.006 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.14);
    const frontClasp = makeMesh('axe_blade_front_clasp', frontClaspGeo, matIron);
    frontClasp.position.set(0, L.headY, 0);
    animGroup.add(frontClasp);
    frontClaspGeo.dispose();

    if (L.doubleBit) {
        const bTipZ = -L.headHalfZ * 0.92;
        const rearBladePts = [
            [-rZ, -bH * 0.20],
            [-rZ * 1.25, -bH * 0.28],
            [bTipZ * 0.54, -bH * 0.52],
            [bTipZ * 0.88, -bH * 0.42],
            [bTipZ * 0.98, -bH * 0.06],
            [bTipZ * 0.84, bH * 0.12],
            [bTipZ * 0.96, bH * 0.28],
            [bTipZ * 0.86, bH * 0.48],
            [bTipZ * 0.52, bH * 0.34],
            [-rZ, bH * 0.22]
        ];
        const rearBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rearBladePts, L.bladeThickX, 0.012 * S, {
            axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
        }), 0.18);
        const rearBlade = markNamedPart(makeMesh('axe_blade_rear_body', rearBladeGeo, matObsidian));
        rearBlade.position.set(0, L.headY, 0);
        animGroup.add(rearBlade);
        rearBladeGeo.dispose();

        const rearEdgePts = [
            [bTipZ * 0.62, -bH * 0.34],
            [bTipZ * 0.56, -bH * 0.56],
            [bTipZ * 0.94, -bH * 0.46],
            [bTipZ * 1.08, -bH * 0.08],
            [bTipZ * 0.92, bH * 0.12],
            [bTipZ * 1.06, bH * 0.28],
            [bTipZ * 0.92, bH * 0.52],
            [bTipZ * 0.60, bH * 0.34],
            [bTipZ * 0.68, 0.0]
        ];
        const rearEdgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rearEdgePts, L.edgeThickX, 0.008 * S, {
            axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
        }), 0.22);
        const rearEdge = markNamedPart(makeMesh('axe_blade_rear_edge', rearEdgeGeo, matEdge));
        rearEdge.position.set(0, L.headY, 0);
        animGroup.add(rearEdge);
        rearEdgeGeo.dispose();

        const rearVeinPts = [
            [-rZ * 1.18, -bH * 0.10],
            [bTipZ * 0.62, -bH * 0.22],
            [bTipZ * 0.52, 0.0],
            [bTipZ * 0.68, bH * 0.20],
            [-rZ * 1.18, bH * 0.10]
        ];
        const rearVeinGeo = makeBeveledExtrude(rearVeinPts, L.bladeThickX + 0.010 * S, 0.004 * S, {
            axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
        });
        const rearVein = makeMesh('axe_blade_rear_magma', rearVeinGeo, matMagma, false);
        rearVein.position.set(0, L.headY, 0);
        animGroup.add(rearVein);
        rearVeinGeo.dispose();

        const rearClasp = makeMesh('axe_blade_rear_clasp', frontClaspGeo.clone(), matIron);
        rearClasp.rotation.y = Math.PI;
        rearClasp.position.set(0, L.headY, 0);
        animGroup.add(rearClasp);
    } else {
        const pollBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.socketW * 0.92, L.socketH * 0.66, 0.082 * S, 0.014 * S, 2, 2.5), 0.14);
        const pollBlock = markNamedPart(makeMesh('axe_rear_hammer_poll', pollBlockGeo, matIron));
        pollBlock.position.set(0, L.headY + 0.01 * S, -L.socketD * 0.5 - 0.028 * S);
        animGroup.add(pollBlock);
        pollBlockGeo.dispose();

        const spikePts = [
            [-rZ * 1.4, -0.048 * S],
            [-L.headHalfZ * 0.62, -0.022 * S],
            [-L.headHalfZ * 0.88, -0.058 * S],
            [-L.headHalfZ * 0.72, 0.024 * S],
            [-L.headHalfZ * 0.36, 0.052 * S],
            [-rZ * 1.4, 0.056 * S]
        ];
        const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spikePts, L.bladeThickX * 0.88, 0.010 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
        }), 0.18);
        const spikeMesh = markNamedPart(makeMesh('axe_rear_obsidian_spike', spikeGeo, matObsidian));
        spikeMesh.position.set(0, L.headY + 0.012 * S, 0);
        animGroup.add(spikeMesh);
        spikeGeo.dispose();

        const pollBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.socketW * 1.02, L.socketH * 0.72, 0.024 * S, 0.008 * S, 2, 2.4), 0.14);
        const pollBand = makeMesh('axe_rear_poll_band', pollBandGeo, matBrass);
        pollBand.position.set(0, L.headY + 0.01 * S, -L.socketD * 0.5 - 0.012 * S);
        animGroup.add(pollBand);
        pollBandGeo.dispose();
    }

    // ---- Crown Finial Spike (+Y Tip) & Volcanic Horns ----
    const crownGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.crownLen, 0.068 * S, 0.054 * S, 0.036 * S, 0.42), 0.18);
    const crownMesh = markNamedPart(makeMesh('axe_crown_spike', crownGeo, matObsidian));
    crownMesh.position.set(0, L.haftTopY - 0.012 * S, 0);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const hornPts = [
        [0.016 * S, 0],
        [0.064 * S, 0.042 * S],
        [0.072 * S, 0.092 * S],
        [0.038 * S, 0.062 * S],
        [0.010 * S, 0.044 * S]
    ];
    const hornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hornPts, 0.028 * S, 0.006 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.14);
    for (const sz of [-1, 1]) {
        const horn = makeMesh(`axe_crown_horn_${sz > 0 ? 'f' : 'b'}`, hornGeo, matBrass);
        horn.position.set(0, L.headY + L.socketH * 0.46, 0);
        if (sz < 0) horn.rotation.y = Math.PI;
        animGroup.add(horn);
    }
    hornGeo.dispose();

    // ---- Oversized 1.6x Domed Brass Rivets (All 4 Views Polish) ----
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetPositions = [
        [L.socketW * 0.52, L.headY + L.socketH * 0.34, L.socketD * 0.34],
        [L.socketW * 0.52, L.headY - L.socketH * 0.34, L.socketD * 0.34],
        [L.socketW * 0.52, L.headY + L.socketH * 0.34, -L.socketD * 0.34],
        [L.socketW * 0.52, L.headY - L.socketH * 0.34, -L.socketD * 0.34],
        [L.rHaft * 1.18, L.headY - L.socketH * 0.5 - 0.045 * S, 0],
        [L.rHaft * 1.18, L.headY - L.socketH * 0.5 - 0.135 * S, 0]
    ];
    for (const [ri, rp] of rivetPositions.entries()) {
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`axe_rivet_${ri + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
            riv.position.set(sx * rp[0], rp[1], rp[2]);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // ---- Layer 4: Core Pivot Molten Magma Heart ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headY + L.socketH * 0.5 + 0.032 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    const coreGem = makeMesh('axe_magma_core', coreGeo, matMagma, false);
    coreGem.scale.set(0.78, 1.25, 0.78);
    corePivot.add(coreGem);
    coreGeo.dispose();

    // ---- Layer 5: Pommel Ring & Skinned Volcanic War-Tassel ----
    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.006 * S, 6, 12);
    const pommelRing = makeMesh('axe_pommel_ring', ringGeo, matBrass);
    pommelRing.position.set(0, pommelBotY - 0.028 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    if (roleProfile.enableTasselOrPlume || rarity !== 'rare') {
        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, pommelBotY - 0.034 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('axe_pommel_tassel', [
            [0, 0, 0], [0.010 * S, -0.072 * S, -0.012 * S], [0.016 * S, -0.145 * S, -0.020 * S]
        ], [0.016 * S, 0.026 * S, 0.009 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // ---- Sockets & Analytical Physics Collider ----
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_obsidian_greataxe', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}