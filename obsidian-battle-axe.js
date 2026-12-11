// Asset: obsidian_battle_axe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi volcanic obsidian battle axe with optional double-bit or spiked war-poll,
// spinning magma core crystal, dwarven cheek runes, and skinned pommel tassel.

export const meta = {
    id: 'obsidian_battle_axe',
    name: 'Obsidian Battle Axe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'axe', 'battle_axe', 'obsidian', 'volcanic', 'dwarf_veteran', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        haftLength: { type: 'number', group: 'proportion', default: 1.12, min: 0.92, max: 1.32, step: 0.08 },
        headSpan: { type: 'number', group: 'proportion', default: 0.46, min: 0.36, max: 0.58, step: 0.04 },
        doubleBit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Magma Obsidian Greataxe', values: { rarity: 'legendary', accentColor: '', haftLength: 1.12, headSpan: 0.46, doubleBit: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bearded Obsidian Hatchet', values: { rarity: 'rare', accentColor: '', haftLength: 0.92, headSpan: 0.36, doubleBit: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Twin-Bit Cleaver', values: { rarity: 'legendary', accentColor: '', haftLength: 1.32, headSpan: 0.58, doubleBit: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember-Vein Night Axe', values: { rarity: 'epic', accentColor: '#FF3B6B', haftLength: 1.16, headSpan: 0.48, doubleBit: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Spiked Poll War Axe', values: { rarity: 'epic', accentColor: '#FF9E2C', haftLength: 1.04, headSpan: 0.52, doubleBit: false, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['obsidian_round_shield', 'volcanic_dwarf_warrior', 'magma_rune_hammer', 'obsidian_loot_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const haftLength = clamp(options.haftLength, 0.92, 1.32, 1.12);
    const headSpan = clamp(options.headSpan, 0.36, 0.58, 0.46);
    const doubleBit = options.doubleBit !== undefined ? Boolean(options.doubleBit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, haftLength, headSpan, doubleBit, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { obsidian: '#222834', edge: '#3B4558', iron: '#3A414A', brass: '#98A6B8', haft: '#563B28', grip: '#4A3222', tassel: '#2F6FD6', glow: '#00E5FF' },
        epic: { obsidian: '#211D2E', edge: '#3C3352', iron: '#343644', brass: '#9B7BC4', haft: '#462E32', grip: '#3C2836', tassel: '#9B4FD6', glow: '#D44BFF' },
        legendary: { obsidian: '#1C1F28', edge: '#333A4A', iron: '#383E48', brass: '#D4A24C', haft: '#4E3322', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF6B1A' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const headYVal = haftLength * 0.57 * S;
    const socketHVal = 0.19 * S;
    const L = strictLayout({
        S,
        doubleBit,
        gripLen: 0.28 * S,
        rGrip: 0.026 * S,
        rShaftBot: 0.023 * S,
        rShaftTop: 0.031 * S,
        headY: headYVal,
        socketH: socketHVal,
        socketD: 0.106 * S,
        headThickX: 0.078 * S,
        cheekThickX: 0.016 * S,
        bladeThickX: 0.044 * S,
        edgeThickX: 0.024 * S,
        headSpan: headSpan * S,
        frontReach: headSpan * 0.54 * S,
        rearReach: headSpan * 0.48 * S,
        bladeH: headSpan * 0.82 * S,
        coreY: headYVal + socketHVal * 0.5 + 0.064 * S,
        tipY: headYVal + socketHVal * 0.5 + 0.215 * S,
        rRivet: 0.011 * S,
        rCrystal: 0.042 * S
    });

    const matObsidian = makeMat('mat_axe_obsidian', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.18, metalness: 0.24, hdrMetalness: 0.52,
        clearcoat: 0.65, clearcoatRoughness: 0.14, microKind: 'stone', normalScale: 0.35, weathering: 'subtle'
    });
    const matEdge = makeMat('mat_axe_obsidian_edge', 'stone_mineral', {
        color: pal.edge, roughness: 0.12, metalness: 0.32, hdrMetalness: 0.64,
        clearcoat: 0.78, clearcoatRoughness: 0.10
    });
    const matIron = makeMat('mat_axe_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_axe_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matHaft = makeMat('mat_axe_haft', 'wood_natural', {
        color: pal.haft, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_axe_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_axe_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_axe_ember', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_axe_obsidian) matByName.mat_axe_obsidian.color.set(p.obsidian);
        if (matByName.mat_axe_obsidian_edge) matByName.mat_axe_obsidian_edge.color.set(p.edge);
        if (matByName.mat_axe_brass) matByName.mat_axe_brass.color.set(p.brass);
        if (matByName.mat_axe_tassel) matByName.mat_axe_tassel.color.set(p.tassel);
        if (matByName.mat_axe_ember) {
            matByName.mat_axe_ember.color.set(g);
            setDayEmissive(matByName.mat_axe_ember, g, 0.40);
            setNightEmissive(matByName.mat_axe_ember, g, 1.55);
        }
    });

    // Layer 1: Sculpted Grip, Ironwood Haft & Skinned Pommel Tassel
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matEmber }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const shaftY0 = gripRes.topY - 0.02 * S;
    const shaftY1 = L.headY + L.socketH * 0.42;
    const shaftMidY = shaftY0 + (shaftY1 - shaftY0) * 0.55;
    const shaftGeo = makeLatheProfile([
        [0, shaftY0],
        [L.rShaftBot, shaftY0],
        [L.rShaftBot * 0.94, shaftY0 + 0.06 * S],
        [L.rShaftBot * 1.10, shaftMidY],
        [L.rShaftTop, shaftY1 - 0.06 * S],
        [L.rShaftTop * 1.06, shaftY1],
        [0, shaftY1]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('axe_haft_shaft', shaftGeo, matHaft)));
    shaftGeo.dispose();

    const guardCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, gripRes.topY - 0.012 * S],
        [L.rGrip * 1.52, gripRes.topY - 0.004 * S],
        [L.rGrip * 1.68, gripRes.topY + 0.014 * S],
        [L.rShaftBot * 1.24, gripRes.topY + 0.036 * S],
        [0, gripRes.topY + 0.036 * S]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('axe_guard_collar', guardCollarGeo, matIron)));
    guardCollarGeo.dispose();

    const upperWrapY0 = shaftY0 + (shaftY1 - shaftY0) * 0.36;
    const upperWrapY1 = upperWrapY0 + 0.13 * S;
    const upperWrapGeo = wrapRibbonOnSurface(L.rShaftBot * 1.12, upperWrapY0, upperWrapY1, {
        turns: 4.5, width: 0.022 * S, thickness: 0.007 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(makeMesh('axe_upper_wrap', upperWrapGeo, matGrip));
    upperWrapGeo.dispose();

    for (const [idx, fy] of [upperWrapY0 - 0.010 * S, upperWrapY1 + 0.010 * S].entries()) {
        const ferGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, fy - 0.012 * S],
            [L.rShaftTop * 1.18, fy - 0.012 * S],
            [L.rShaftTop * 1.28, fy],
            [L.rShaftTop * 1.18, fy + 0.012 * S],
            [0, fy + 0.012 * S]
        ], 12));
        animGroup.add(makeMesh(`axe_ferrule_${idx === 0 ? 'low' : 'high'}`, ferGeo, matBrass));
        ferGeo.dispose();
    }

    const pommelSpikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, gripRes.pommelBottomY + 0.012 * S],
        [L.rGrip * 1.32, gripRes.pommelBottomY + 0.006 * S],
        [L.rGrip * 0.72, gripRes.pommelBottomY - 0.028 * S],
        [0, gripRes.pommelBottomY - 0.062 * S]
    ], 8));
    animGroup.add(makeMesh('axe_pommel_spike', pommelSpikeGeo, matIron));
    pommelSpikeGeo.dispose();

    const pommelRingGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
    const pommelRing = makeMesh('axe_pommel_ring', pommelRingGeo, matBrass);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.044 * S, 0);
    animGroup.add(pommelRing);
    pommelRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.052 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('axe_tassel', [
        [0, 0, 0], [0.009 * S, -0.068 * S, -0.010 * S], [0.015 * S, -0.142 * S, -0.016 * S]
    ], [0.017 * S, 0.025 * S, 0.009 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // Layer 2: Forged Eye-Socket, Bolster Collars, Cheek Plates & Runic Decals
    const socketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX, L.socketH, L.socketD, 0.015 * S, 2, 2.45), 0.14);
    const socketMesh = markNamedPart(makeMesh('axe_head_socket', socketGeo, matIron));
    socketMesh.position.set(0, L.headY, 0);
    animGroup.add(socketMesh);
    socketGeo.dispose();

    for (const [idx, sy] of [-1, 1].entries()) {
        const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX + 0.016 * S, 0.032 * S, L.socketD + 0.018 * S, 0.010 * S, 2, 2.45), 0.14);
        const colMesh = makeMesh(`axe_collar_${idx === 0 ? 'bot' : 'top'}`, colGeo, matBrass);
        colMesh.position.set(0, L.headY + sy * (L.socketH * 0.5 - 0.006 * S), 0);
        animGroup.add(colMesh);
        colGeo.dispose();
    }

    const cheekHalfH = L.socketH * 0.42;
    const cheekHalfZ = L.socketD * 0.46;
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-cheekHalfZ, -cheekHalfH * 0.72],
        [0, -cheekHalfH],
        [cheekHalfZ, -cheekHalfH * 0.72],
        [cheekHalfZ, cheekHalfH * 0.72],
        [0, cheekHalfH],
        [-cheekHalfZ, cheekHalfH * 0.72]
    ], L.cheekThickX, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);

    const runeMat = makeCanvasDecal('mat_axe_rune_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.78, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.22, h * 0.5);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.30);
        ctx2d.lineTo(w * 0.64, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.70);
        ctx2d.lineTo(w * 0.36, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.32, emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.20, dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true });

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cheek = makeMesh(`axe_cheek_${tag}`, cheekGeo, matIron);
        cheek.position.set(sx * (L.headThickX * 0.5 + L.cheekThickX * 0.5 - 0.004 * S), L.headY, 0);
        animGroup.add(cheek);

        mountSurfaceDecal(`axe_rune_decal_${tag}`, cheek, runeMat, [0.064 * S, 0.064 * S], {
            face: sx > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        for (const sz of [-1, 1]) {
            for (const sy of [-1, 1]) {
                const riv = makeMesh(`axe_cheek_rivet_${tag}_${sz > 0 ? 'f' : 'b'}_${sy > 0 ? 't' : 'd'}`, rivetGeo, matBrass);
                riv.position.set(sx * (L.headThickX * 0.5 + L.cheekThickX - 0.003 * S), L.headY + sy * (cheekHalfH * 0.66), sz * (cheekHalfZ * 0.72));
                animGroup.add(riv);
            }
        }
    }
    cheekGeo.dispose();

    // Layer 3: Sculpted Faceted Obsidian Blade(s) & Forged Clamps
    const buildObsidianBit = (dirZ, reach, bitTag, heightScale) => {
        const hh = L.bladeH * 0.5 * heightScale;
        const neckZ = dirZ * (L.socketD * 0.36);
        const midZ = dirZ * (reach * 0.64);
        const tipZ = dirZ * reach;
        const ptsBody = dirZ > 0 ? [
            [neckZ, -0.058 * S],
            [midZ, -hh * 0.78],
            [tipZ * 0.84, -hh],
            [tipZ, -hh * 0.42],
            [tipZ, hh * 0.44],
            [tipZ * 0.82, hh * 0.96],
            [midZ, hh * 0.72],
            [neckZ, 0.062 * S]
        ] : [
            [neckZ, 0.062 * S],
            [midZ, hh * 0.72],
            [tipZ * 0.82, hh * 0.96],
            [tipZ, hh * 0.44],
            [tipZ, -hh * 0.42],
            [tipZ * 0.84, -hh],
            [midZ, -hh * 0.78],
            [neckZ, -0.058 * S]
        ];
        const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ptsBody, L.bladeThickX, 0.013 * S, {
            axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
        }), 0.16);
        const bodyMesh = markNamedPart(makeMesh(`axe_blade_${bitTag}`, bodyGeo, matObsidian));
        bodyMesh.position.set(0, L.headY, 0);
        animGroup.add(bodyMesh);
        bodyGeo.dispose();

        const edgeInZ = dirZ * (reach * 0.66);
        const edgeOutZ = dirZ * (reach + 0.026 * S);
        const ptsEdge = dirZ > 0 ? [
            [edgeInZ, -hh * 0.82],
            [edgeOutZ * 0.90, -hh * 1.04],
            [edgeOutZ, -hh * 0.40],
            [edgeOutZ, hh * 0.42],
            [edgeOutZ * 0.88, hh * 1.00],
            [edgeInZ, hh * 0.76]
        ] : [
            [edgeInZ, hh * 0.76],
            [edgeOutZ * 0.88, hh * 1.00],
            [edgeOutZ, hh * 0.42],
            [edgeOutZ, -hh * 0.40],
            [edgeOutZ * 0.90, -hh * 1.04],
            [edgeInZ, -hh * 0.82]
        ];
        const edgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ptsEdge, L.edgeThickX, 0.008 * S, {
            axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
        }), 0.18);
        const edgeMesh = makeMesh(`axe_edge_${bitTag}`, edgeGeo, matEdge);
        edgeMesh.position.set(0, L.headY, 0);
        animGroup.add(edgeMesh);
        edgeGeo.dispose();

        if (roleProfile.enableEnergyCore) {
            const v0 = dirZ * (L.socketD * 0.44);
            const v1 = dirZ * (reach * 0.60);
            const v2 = dirZ * (reach * 0.74);
            const ptsVein = dirZ > 0 ? [
                [v0, -0.012 * S], [v1, -0.036 * S], [v2, -0.024 * S],
                [v1 + dirZ * 0.018 * S, 0.002 * S], [v2, 0.032 * S], [v1, 0.038 * S], [v0, 0.012 * S]
            ] : [
                [v0, 0.012 * S], [v1, 0.038 * S], [v2, 0.032 * S],
                [v1 + dirZ * 0.018 * S, 0.002 * S], [v2, -0.024 * S], [v1, -0.036 * S], [v0, -0.012 * S]
            ];
            const veinGeo = makeBeveledExtrude(ptsVein, L.bladeThickX + 0.010 * S, 0.003 * S, {
                axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
            });
            const veinMesh = makeMesh(`axe_vein_${bitTag}`, veinGeo, matEmber, false);
            veinMesh.position.set(0, L.headY, 0);
            animGroup.add(veinMesh);
            veinGeo.dispose();
        }

        for (const sy of [-1, 1]) {
            const c0 = dirZ * (L.socketD * 0.34);
            const c1 = dirZ * (reach * 0.44);
            const yInner = sy * 0.044 * S;
            const yOuter = sy * (0.088 * S);
            const ptsClaw = (dirZ * sy) > 0 ? [
                [c0, yInner], [c1, yInner * 1.15], [c1 * 0.88, yOuter * 1.18], [c0, yOuter]
            ] : [
                [c0, yOuter], [c1 * 0.88, yOuter * 1.18], [c1, yInner * 1.15], [c0, yInner]
            ];
            const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ptsClaw, L.bladeThickX + 0.018 * S, 0.005 * S, {
                axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
            }), 0.14);
            const clawMesh = makeMesh(`axe_claw_${bitTag}_${sy > 0 ? 'top' : 'bot'}`, clawGeo, matBrass);
            clawMesh.position.set(0, L.headY, 0);
            animGroup.add(clawMesh);
            clawGeo.dispose();
        }
    };

    buildObsidianBit(1, L.frontReach, 'front', 1.0);

    if (doubleBit) {
        buildObsidianBit(-1, L.rearReach, 'rear', 0.92);
    } else {
        const pollBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 0.86, 0.125 * S, 0.095 * S, 0.014 * S, 2, 2.45), 0.14);
        const pollBlock = markNamedPart(makeMesh('axe_poll_block', pollBlockGeo, matIron));
        pollBlock.position.set(0, L.headY, -(L.socketD * 0.5 + 0.032 * S));
        animGroup.add(pollBlock);
        pollBlockGeo.dispose();

        const pollBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 0.94, 0.138 * S, 0.032 * S, 0.008 * S, 2, 2.4), 0.14);
        const pollBand = makeMesh('axe_poll_band', pollBandGeo, matBrass);
        pollBand.position.set(0, L.headY, -(L.socketD * 0.5 + 0.018 * S));
        animGroup.add(pollBand);
        pollBandGeo.dispose();

        const spikeReach = L.rearReach * 0.92;
        const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-(L.socketD * 0.5 + 0.055 * S), 0.044 * S],
            [-spikeReach, 0.008 * S],
            [-spikeReach, -0.012 * S],
            [-(L.socketD * 0.5 + 0.055 * S), -0.048 * S]
        ], L.bladeThickX * 0.92, 0.008 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.16);
        const spikeMesh = markNamedPart(makeMesh('axe_poll_spike', spikeGeo, matObsidian));
        spikeMesh.position.set(0, L.headY, 0);
        animGroup.add(spikeMesh);
        spikeGeo.dispose();

        for (const sx of [-1, 1]) {
            const pRiv = makeMesh(`axe_poll_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
            pRiv.position.set(sx * (L.headThickX * 0.44), L.headY, -(L.socketD * 0.5 + 0.056 * S));
            animGroup.add(pRiv);
        }
    }
    rivetGeo.dispose();

    // Layer 4: Twin Cradle Horns, Obsidian Crown Spike & Floating Magma Core
    const cradleBaseY = L.headY + L.socketH * 0.5 - 0.010 * S;
    for (const sz of [-1, 1]) {
        const ptsHorn = sz > 0 ? [
            [0.022 * S, 0],
            [0.058 * S, 0.028 * S],
            [0.068 * S, 0.078 * S],
            [0.036 * S, 0.128 * S],
            [0.016 * S, 0.116 * S],
            [0.042 * S, 0.072 * S],
            [0.034 * S, 0.024 * S],
            [0.008 * S, 0]
        ] : [
            [-0.008 * S, 0],
            [-0.034 * S, 0.024 * S],
            [-0.042 * S, 0.072 * S],
            [-0.016 * S, 0.116 * S],
            [-0.036 * S, 0.128 * S],
            [-0.068 * S, 0.078 * S],
            [-0.058 * S, 0.028 * S],
            [-0.022 * S, 0]
        ];
        const hornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ptsHorn, 0.034 * S, 0.006 * S, {
            axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
        }), 0.14);
        const hornMesh = makeMesh(`axe_cradle_horn_${sz > 0 ? 'f' : 'b'}`, hornGeo, matIron);
        hornMesh.position.set(0, cradleBaseY, 0);
        animGroup.add(hornMesh);
        hornGeo.dispose();
    }

    const crownBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.028 * S, 0.088 * S, 0.008 * S, 2, 2.4), 0.14);
    const crownBridge = makeMesh('axe_crown_bridge', crownBridgeGeo, matBrass);
    crownBridge.position.set(0, cradleBaseY + 0.122 * S, 0);
    animGroup.add(crownBridge);
    crownBridgeGeo.dispose();

    const crownSpikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.026 * S, 0],
        [0.026 * S, 0],
        [0.012 * S, 0.058 * S],
        [0, 0.098 * S],
        [-0.012 * S, 0.058 * S]
    ], 0.028 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.16);
    const crownSpike = markNamedPart(makeMesh('axe_crown_spike', crownSpikeGeo, matObsidian));
    crownSpike.position.set(0, cradleBaseY + 0.128 * S, 0);
    animGroup.add(crownSpike);
    crownSpikeGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCrystal, 0)));
    corePivot.add(makeMesh('axe_core_gem', gemGeo, matEmber, false));
    gemGeo.dispose();

    // Layer 5: Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.11 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_axe_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addCollider({
        name: 'col_axe_head', type: 'box', parentNode: animGroup,
        center: [0, L.headY, doubleBit ? 0 : 0.04 * S],
        halfExtents: [L.headThickX * 0.68, L.bladeH * 0.50, L.headSpan * 0.54],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}