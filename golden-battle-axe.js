// Asset: golden_battle_axe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'golden_battle_axe',
    name: 'Golden Battle Axe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'axe', 'battleaxe', 'golden', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.12, min: 0.90, max: 1.32, step: 0.06 },
        bladeSpread: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.62, step: 0.04 },
        isDoubleBit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Royal Greataxe', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.12, bladeSpread: 0.48, isDoubleBit: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Vanguard War Axe', values: { rarity: 'rare', accentColor: '', shaftLength: 0.90, bladeSpread: 0.36, isDoubleBit: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Sovereign Axe', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.32, bladeSpread: 0.62, isDoubleBit: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runeforged Nightaxe', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 1.16, bladeSpread: 0.50, isDoubleBit: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bearded Executioner', values: { rarity: 'legendary', accentColor: '#FF9E2C', shaftLength: 1.06, bladeSpread: 0.54, isDoubleBit: false, nightMode: false, scale: 1.02 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'aegis_kite_shield', 'dwarven_warhammer', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeLatheProfile, makeRoundedBox, makeDiamondBlade,
        makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.90, 1.32, 1.12);
    const bladeSpread = clamp(options.bladeSpread, 0.36, 0.62, 0.48);
    const isDoubleBit = options.isDoubleBit !== undefined ? Boolean(options.isDoubleBit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, bladeSpread, isDoubleBit, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { gold: '#C4CDD8', edge: '#E6EEF6', core: '#323A46', wood: '#7B5434', grip: '#4A3122', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { gold: '#C9A154', edge: '#F0DFB8', core: '#282436', wood: '#5C3D2E', grip: '#3C273A', tassel: '#9B5DE5', glow: '#A371F7' },
        legendary: { gold: '#E2B144', edge: '#F7E29C', core: '#2C313A', wood: '#6E4726', grip: '#52321D', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const gripLen = 0.28 * S;
    const headY = (shaftLength - 0.36) * S;
    const L = strictLayout({
        S,
        gripLen,
        rGrip: 0.026 * S,
        rShaft: 0.023 * S,
        rCollar: 0.036 * S,
        headY,
        headH: 0.29 * S,
        hubThickX: 0.072 * S,
        hubDepthZ: 0.135 * S,
        bladeHalfZ: bladeSpread * 0.5 * S,
        bladeThickX: 0.044 * S,
        edgeThickX: 0.024 * S,
        finialLen: 0.20 * S,
        rGem: 0.045 * S
    });

    const matGold = makeMat('mat_axe_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset
    });
    const matEdge = makeMat('mat_axe_edge', 'metal_hardware', {
        color: pal.edge, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matCore = makeMat('mat_axe_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.80
    });
    const matWood = makeMat('mat_axe_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_axe_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_axe_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_axe_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_axe_gold) matByName.mat_axe_gold.color.set(p.gold);
        if (matByName.mat_axe_edge) matByName.mat_axe_edge.color.set(p.edge);
        if (matByName.mat_axe_core) matByName.mat_axe_core.color.set(p.core);
        if (matByName.mat_axe_wood) matByName.mat_axe_wood.color.set(p.wood);
        if (matByName.mat_axe_grip) matByName.mat_axe_grip.color.set(p.grip);
        if (matByName.mat_axe_tassel) matByName.mat_axe_tassel.color.set(p.tassel);
        if (matByName.mat_axe_gem) {
            matByName.mat_axe_gem.color.set(g);
            setDayEmissive(matByName.mat_axe_gem, g, 0.35);
            setNightEmissive(matByName.mat_axe_gem, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGold, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'axe_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const haftBotY = gripRes.topY - 0.018 * S;
    const haftTopY = L.headY + L.headH * 0.44;
    const haftGeo = makeLatheProfile([
        [0, haftBotY],
        [L.rShaft * 0.96, haftBotY],
        [L.rShaft * 1.02, haftBotY + (haftTopY - haftBotY) * 0.35],
        [L.rShaft * 1.12, haftBotY + (haftTopY - haftBotY) * 0.72],
        [L.rShaft * 1.24, haftTopY - 0.02 * S],
        [L.rShaft * 1.16, haftTopY],
        [0, haftTopY]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('axe_wooden_haft', haftGeo, matWood)));
    haftGeo.dispose();

    const midWrapY0 = gripRes.topY + 0.055 * S;
    const midWrapY1 = Math.min(L.headY - L.headH * 0.62, midWrapY0 + 0.16 * S);
    if (midWrapY1 > midWrapY0 + 0.04 * S) {
        const upperWrapGeo = wrapRibbonOnSurface(L.rShaft * 1.04, midWrapY0, midWrapY1, {
            turns: 4.5, thickness: 0.006 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap'
        });
        animGroup.add(makeMesh('axe_upper_grip_wrap', upperWrapGeo, matGrip));
        upperWrapGeo.dispose();
    }

    const collarOffsets = [gripRes.topY + 0.012 * S, L.headY - L.headH * 0.56];
    for (const [idx, cy] of collarOffsets.entries()) {
        const rC = idx === 0 ? L.rCollar * 0.92 : L.rCollar * 1.12;
        const hC = idx === 0 ? 0.044 * S : 0.058 * S;
        const cGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -hC * 0.5],
            [rC * 0.88, -hC * 0.5],
            [rC, -hC * 0.22],
            [rC * 1.06, 0],
            [rC, hC * 0.22],
            [rC * 0.88, hC * 0.5],
            [0, hC * 0.5]
        ], 14), 0.12);
        const cMesh = makeMesh(`axe_shaft_collar_${idx + 1}`, cGeo, matGold);
        cMesh.position.set(0, cy, 0);
        animGroup.add(cMesh);
        cGeo.dispose();
    }

    const langetLen = 0.17 * S;
    const langetY = L.headY - L.headH * 0.42 - langetLen * 0.42;
    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, langetLen, 0.026 * S, 0.005 * S, 2, 2.4), 0.10);
    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const langet = makeMesh(`axe_langet_${sx > 0 ? 'l' : 'r'}`, langetGeo, matCore);
        langet.position.set(sx * (L.rShaft * 1.08), langetY, 0);
        animGroup.add(langet);
        for (const [ri, dy] of [-0.048 * S, 0.036 * S].entries()) {
            const riv = makeMesh(`axe_langet_rivet_${sx > 0 ? 'l' : 'r'}_${ri + 1}`, rivetGeo, matGold);
            riv.position.set(sx * (L.rShaft * 1.08 + 0.007 * S), langetY + dy, 0);
            animGroup.add(riv);
        }
    }
    langetGeo.dispose();

    const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hubThickX, L.headH * 0.74, L.hubDepthZ, 0.016 * S, 2, 2.5), 0.12);
    const hubMesh = markNamedPart(makeMesh('axe_head_hub', hubGeo, matCore));
    hubMesh.position.set(0, L.headY, 0);
    animGroup.add(hubMesh);
    hubGeo.dispose();

    const cheekPts = [
        [-L.hubDepthZ * 0.48, -L.headH * 0.30],
        [0, -L.headH * 0.44],
        [L.hubDepthZ * 0.48, -L.headH * 0.30],
        [L.hubDepthZ * 0.56, 0],
        [L.hubDepthZ * 0.48, L.headH * 0.30],
        [0, L.headH * 0.44],
        [-L.hubDepthZ * 0.48, L.headH * 0.30],
        [-L.hubDepthZ * 0.56, 0]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.hubThickX + 0.014 * S, 0.010 * S, {
        axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
    }), 0.14);
    const cheekMesh = markNamedPart(makeMesh('axe_cheek_frame', cheekGeo, matGold));
    cheekMesh.position.set(0, L.headY, 0);
    animGroup.add(cheekMesh);
    cheekGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(L.rGem * 0.94, 0.010 * S, 8, 16);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`axe_gem_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matGold);
        bezel.position.set(sx * (L.hubThickX * 0.5 + 0.008 * S), L.headY, 0);
        bezel.rotation.y = Math.PI * 0.5;
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const crestMat = makeCanvasDecal('mat_axe_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.16, h * 0.5 + Math.sin(a) * h * 0.16);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.36, h * 0.5 + Math.sin(a) * h * 0.36);
            ctx2d.lineTo(w * 0.5 + Math.cos(a + 0.24) * w * 0.20, h * 0.5 + Math.sin(a + 0.24) * h * 0.20);
            ctx2d.closePath();
            ctx2d.fill();
        }
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.34, clipCircle: true });

    const buildCrescentBlade = (sideSign, tag) => {
        const z0 = sideSign * (L.hubDepthZ * 0.34);
        const zMid = sideSign * (L.bladeHalfZ * 0.68);
        const zTip = sideSign * (L.bladeHalfZ * 0.90);
        const zEdge = sideSign * L.bladeHalfZ;
        const hRoot = L.headH * 0.26;
        const hUpper = L.headH * 0.52;
        const hBeard = L.headH * 0.62;

        const bodyPts = sideSign > 0
            ? [
                [z0, -hRoot], [zMid, -hBeard * 0.82], [zTip, -hBeard],
                [zTip * 1.04, -hBeard * 0.35], [zTip * 1.06, hUpper * 0.25],
                [zTip, hUpper], [zMid, hUpper * 0.80], [z0, hRoot]
            ]
            : [
                [z0, hRoot], [zMid, hUpper * 0.80], [zTip, hUpper],
                [zTip * 1.06, hUpper * 0.25], [zTip * 1.04, -hBeard * 0.35],
                [zTip, -hBeard], [zMid, -hBeard * 0.82], [z0, -hRoot]
            ];
        const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bodyPts, L.bladeThickX, 0.011 * S, {
            axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
        }), 0.15);
        const bodyMesh = markNamedPart(makeMesh(`axe_blade_body_${tag}`, bodyGeo, matGold));
        bodyMesh.position.set(0, L.headY, 0);
        animGroup.add(bodyMesh);
        bodyGeo.dispose();

        const edgeInnerZ = sideSign * (L.bladeHalfZ * 0.78);
        const edgePts = sideSign > 0
            ? [
                [edgeInnerZ, -hBeard * 0.92], [zEdge * 0.96, -hBeard * 1.04],
                [zEdge * 1.03, -hBeard * 0.42], [zEdge * 1.05, hUpper * 0.28],
                [zEdge * 0.96, hUpper * 1.04], [edgeInnerZ, hUpper * 0.90]
            ]
            : [
                [edgeInnerZ, hUpper * 0.90], [zEdge * 0.96, hUpper * 1.04],
                [zEdge * 1.05, hUpper * 0.28], [zEdge * 1.03, -hBeard * 0.42],
                [zEdge * 0.96, -hBeard * 1.04], [edgeInnerZ, -hBeard * 0.92]
            ];
        const edgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(edgePts, L.edgeThickX, 0.008 * S, {
            axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
        }), 0.18);
        const edgeMesh = markNamedPart(makeMesh(`axe_blade_edge_${tag}`, edgeGeo, matEdge));
        edgeMesh.position.set(0, L.headY, 0);
        animGroup.add(edgeMesh);
        edgeGeo.dispose();

        if (roleProfile.enableEnergyCore) {
            const runeGeo = makeRoundedBox(L.bladeThickX + 0.010 * S, L.headH * 0.34, 0.022 * S, 0.005 * S, 2, 2.4);
            const runeMesh = makeMesh(`axe_blade_rune_${tag}`, runeGeo, matGem, false);
            runeMesh.position.set(0, L.headY - 0.012 * S, sideSign * (L.bladeHalfZ * 0.56));
            animGroup.add(runeMesh);
            runeGeo.dispose();
        }

        for (const sx of [-1, 1]) {
            const r1 = makeMesh(`axe_blade_rivet_${tag}_${sx > 0 ? 'l' : 'r'}_1`, rivetGeo, matEdge);
            r1.position.set(sx * (L.bladeThickX * 0.5 + 0.006 * S), L.headY + hRoot * 0.68, sideSign * (L.bladeHalfZ * 0.44));
            animGroup.add(r1);
            const r2 = makeMesh(`axe_blade_rivet_${tag}_${sx > 0 ? 'l' : 'r'}_2`, rivetGeo, matEdge);
            r2.position.set(sx * (L.bladeThickX * 0.5 + 0.006 * S), L.headY - hRoot * 0.72, sideSign * (L.bladeHalfZ * 0.44));
            animGroup.add(r2);
        }

        mountSurfaceDecal(`axe_blade_crest_${tag}_l`, bodyMesh, crestMat, [0.068 * S, 0.068 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S,
            offsetUV: [sideSign * (L.bladeHalfZ * 0.52), 0], parent: animGroup
        });
        mountSurfaceDecal(`axe_blade_crest_${tag}_r`, bodyMesh, crestMat, [0.068 * S, 0.068 * S], {
            face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S,
            offsetUV: [-sideSign * (L.bladeHalfZ * 0.52), 0], parent: animGroup
        });
    };

    buildCrescentBlade(1, 'front');

    if (isDoubleBit) {
        buildCrescentBlade(-1, 'back');
    } else {
        const pollLen = L.bladeHalfZ * 0.54;
        const pollGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hubThickX * 0.88, L.headH * 0.42, pollLen, 0.012 * S, 2, 2.5), 0.14);
        const pollMesh = markNamedPart(makeMesh('axe_back_poll', pollGeo, matGold));
        pollMesh.position.set(0, L.headY, -(L.hubDepthZ * 0.36 + pollLen * 0.42));
        animGroup.add(pollMesh);
        pollGeo.dispose();

        const spikeStart = -(L.hubDepthZ * 0.36 + pollLen * 0.78);
        const spikeTip = -(L.bladeHalfZ * 0.92);
        const spikePts = [
            [spikeStart, L.headH * 0.14],
            [spikeTip, -L.headH * 0.06],
            [spikeStart * 1.14, -L.headH * 0.16],
            [spikeStart, -L.headH * 0.12]
        ];
        const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spikePts, L.edgeThickX * 1.15, 0.007 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
        }), 0.16);
        const spikeMesh = markNamedPart(makeMesh('axe_back_spike', spikeGeo, matEdge));
        spikeMesh.position.set(0, L.headY, 0);
        animGroup.add(spikeMesh);
        spikeGeo.dispose();
    }
    rivetGeo.dispose();

    const crownY = haftTopY - 0.006 * S;
    const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCollar * 1.24, 0],
        [L.rCollar * 1.36, 0.022 * S],
        [L.rCollar * 1.05, 0.056 * S],
        [L.rCollar * 0.86, 0.072 * S],
        [0, 0.072 * S]
    ], 14), 0.14);
    const crownMesh = markNamedPart(makeMesh('axe_crown_collar', crownGeo, matGold));
    crownMesh.position.set(0, crownY, 0);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.finialLen, 0.062 * S, 0.078 * S, 0.044 * S, 0.44), 0.16);
    const finialMesh = markNamedPart(makeMesh('axe_top_finial', finialGeo, matEdge));
    finialMesh.position.set(0, crownY + 0.058 * S, 0);
    animGroup.add(finialMesh);
    finialGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), 0.15);
    corePivot.add(makeMesh('axe_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    if (roleProfile.enableTasselOrPlume) {
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('axe_pommel_ring', ringGeo, matGold);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('axe_pommel_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.014 * S, -0.140 * S, -0.016 * S]
        ], [0.015 * S, 0.023 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    const tipY = crownY + 0.058 * S + L.finialLen;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.11 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_axe_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}