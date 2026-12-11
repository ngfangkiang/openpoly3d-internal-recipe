// Asset: iron_greataxe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Two-handed forged iron greataxe with double-bit / bearded-cleaver silhouette, honed steel bevels, oval ash haft, spiral leather grips, forge-ember core, and skinned pommel tassel.

export const meta = {
    id: 'iron_greataxe',
    name: 'Iron Greataxe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'axe', 'greataxe', 'battleaxe', 'dwarf', 'iron', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        haftLength: { type: 'number', group: 'proportion', default: 1.12, min: 0.90, max: 1.32, step: 0.06 },
        bladeSpan: { type: 'number', group: 'proportion', default: 0.50, min: 0.36, max: 0.62, step: 0.04 },
        bladeStyle: { type: 'select', group: 'structure', default: 'double_bit', options: ['double_bit', 'bearded_cleaver'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forged Iron Greataxe', values: { rarity: 'rare', accentColor: '', haftLength: 1.12, bladeSpan: 0.50, bladeStyle: 'double_bit', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bearded Camp Axe', values: { rarity: 'common', accentColor: '', haftLength: 0.90, bladeSpan: 0.38, bladeStyle: 'bearded_cleaver', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Labrys Greataxe', values: { rarity: 'legendary', accentColor: '', haftLength: 1.32, bladeSpan: 0.62, bladeStyle: 'double_bit', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Forge-Ember Nightaxe', values: { rarity: 'epic', accentColor: '#FF6B00', haftLength: 1.16, bladeSpan: 0.52, bladeStyle: 'double_bit', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Frostbeard War Cleaver', values: { rarity: 'epic', accentColor: '#00E5FF', haftLength: 1.04, bladeSpan: 0.56, bladeStyle: 'bearded_cleaver', nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['dwarf_ironbreaker_hero', 'iron_round_shield', 'forged_warhammer', 'wooden_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeRecessedPanel, makeLatheProfile, makeDiamondBlade, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const haftLength = clamp(options.haftLength, 0.90, 1.32, 1.12);
    const bladeSpan = clamp(options.bladeSpan, 0.36, 0.62, 0.50);
    const bladeStyle = pick(options.bladeStyle, ['double_bit', 'bearded_cleaver'], 'double_bit');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, haftLength, bladeSpan, bladeStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { ironBody: '#525A64', steelEdge: '#B6C0CC', ironDark: '#353B44', brass: '#8D7B5C', wood: '#8B5E38', grip: '#4E3320', tassel: '#6E4726', glow: '#D9822B' },
        rare: { ironBody: '#4A5462', steelEdge: '#C4D0DC', ironDark: '#2E343E', brass: '#C49A48', wood: '#7E5230', grip: '#4A2F1E', tassel: '#B03A3E', glow: '#FF8C2B' },
        epic: { ironBody: '#3E4454', steelEdge: '#BCCCE0', ironDark: '#242834', brass: '#9E82B8', wood: '#5E3D28', grip: '#3A262E', tassel: '#6B3FA0', glow: '#FF6B00' },
        legendary: { ironBody: '#48505C', steelEdge: '#DCE6F0', ironDark: '#292E38', brass: '#D8A648', wood: '#6E4424', grip: '#54321E', tassel: '#C93B4B', glow: '#FFB02E' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const haftLen = haftLength * S;
    const haftBelow = haftLen * 0.43;
    const haftAbove = haftLen * 0.57;
    const headY = haftAbove - 0.145 * S;
    const finialLen = 0.165 * S;

    const L = strictLayout({
        S,
        haftLen,
        haftBelow,
        haftAbove,
        rHaft: 0.024 * S,
        offhandY: -0.24 * S,
        headY,
        hubW: 0.092 * S,
        hubH: 0.215 * S,
        hubD: 0.128 * S,
        bladeSpan: bladeSpan * S,
        bladeH: 0.34 * S,
        bladeThickX: 0.044 * S,
        edgeThickX: 0.022 * S,
        finialBaseY: headY + 0.115 * S,
        finialLen,
        tipY: headY + 0.115 * S + finialLen + 0.02 * S,
        pommelY: -haftBelow - 0.022 * S,
        rRivet: 0.011 * S,
        rGem: 0.032 * S,
        isDoubleBit: bladeStyle === 'double_bit' ? 1 : 0
    });

    const matIronBody = makeMat('mat_axe_iron_body', 'metal_hardware', {
        color: pal.ironBody, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, weathering: roleProfile.weatheringPreset
    });
    const matSteelEdge = makeMat('mat_axe_steel_edge', 'metal_hardware', {
        color: pal.steelEdge, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matIronDark = makeMat('mat_axe_iron_dark', 'metal_hardware', {
        color: pal.ironDark, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82
    });
    const matBrass = makeMat('mat_axe_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_axe_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood'
    });
    const matGrip = makeMat('mat_axe_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_axe_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_axe_ember_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_axe_iron_body) matByName.mat_axe_iron_body.color.set(p.ironBody);
        if (matByName.mat_axe_steel_edge) matByName.mat_axe_steel_edge.color.set(p.steelEdge);
        if (matByName.mat_axe_iron_dark) matByName.mat_axe_iron_dark.color.set(p.ironDark);
        if (matByName.mat_axe_brass) matByName.mat_axe_brass.color.set(p.brass);
        if (matByName.mat_axe_wood) matByName.mat_axe_wood.color.set(p.wood);
        if (matByName.mat_axe_grip) matByName.mat_axe_grip.color.set(p.grip);
        if (matByName.mat_axe_tassel) matByName.mat_axe_tassel.color.set(p.tassel);
        if (matByName.mat_axe_ember_core) {
            matByName.mat_axe_ember_core.color.set(g);
            setDayEmissive(matByName.mat_axe_ember_core, g, 0.30);
            setNightEmissive(matByName.mat_axe_ember_core, g, 1.55);
        }
    });

    // 1. Contoured oval wooden haft (watertight lathe)
    const haftGeo = makeLatheProfile([
        [0, -L.haftBelow],
        [L.rHaft * 1.05, -L.haftBelow],
        [L.rHaft * 0.96, L.offhandY - 0.08 * S],
        [L.rHaft * 1.06, L.offhandY],
        [L.rHaft * 0.94, -0.11 * S],
        [L.rHaft * 1.04, 0],
        [L.rHaft * 0.96, 0.12 * S],
        [L.rHaft * 1.08, L.headY - 0.14 * S],
        [L.rHaft * 1.24, L.headY],
        [L.rHaft * 1.18, L.haftAbove],
        [0, L.haftAbove]
    ], 14, [0.88, 1.0, 1.16]);
    const haftMesh = markNamedPart(makeMesh('axe_wooden_haft', haftGeo, matWood));
    animGroup.add(haftMesh);
    haftGeo.dispose();

    // 2. Dual ergonomic spiral leather grips (primary at y=0, offhand below) + brass ferrules
    const wrapRadiusAtY = () => L.rHaft * 1.14;
    const upperWrapGeo = wrapRibbonOnSurface(wrapRadiusAtY, -0.105 * S, 0.105 * S, {
        turns: 5.5, samples: 44, thickness: 0.008 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap'
    });
    const upperWrap = markNamedPart(makeMesh('axe_grip_wrap_main', upperWrapGeo, matGrip));
    animGroup.add(upperWrap);
    upperWrapGeo.dispose();

    const lowerWrapGeo = wrapRibbonOnSurface(wrapRadiusAtY, L.offhandY - 0.085 * S, L.offhandY + 0.085 * S, {
        turns: 4.5, samples: 38, thickness: 0.008 * S, width: 0.022 * S, embed: 0.002 * S, startDeg: 90, profile: 'strap'
    });
    const lowerWrap = markNamedPart(makeMesh('axe_grip_wrap_offhand', lowerWrapGeo, matGrip));
    animGroup.add(lowerWrap);
    lowerWrapGeo.dispose();

    const ferruleYs = [0.115 * S, -0.115 * S, L.offhandY + 0.095 * S, L.offhandY - 0.095 * S];
    const ferruleGeo = makeLatheProfile([
        [0, -0.015 * S],
        [L.rHaft * 1.22, -0.015 * S],
        [L.rHaft * 1.38, -0.006 * S],
        [L.rHaft * 1.38, 0.006 * S],
        [L.rHaft * 1.22, 0.015 * S],
        [0, 0.015 * S]
    ], 12, [0.90, 1.0, 1.14]);
    for (const [idx, fy] of ferruleYs.entries()) {
        const ring = makeMesh(`axe_grip_ferrule_${idx + 1}`, ferruleGeo, idx % 2 === 0 ? matBrass : matIronDark);
        ring.position.set(0, fy, 0);
        animGroup.add(ring);
    }
    ferruleGeo.dispose();

    // 3. Heavy forged pommel counterweight + pommel ring + skinned tassel
    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.082 * S],
        [L.rHaft * 0.72, -0.072 * S],
        [L.rHaft * 1.65, -0.036 * S],
        [L.rHaft * 1.72, -0.012 * S],
        [L.rHaft * 1.36, 0.016 * S],
        [L.rHaft * 1.24, 0.034 * S],
        [0, 0.034 * S]
    ], 10, [0.94, 1.0, 1.12]), 0.14);
    const pommelMesh = markNamedPart(makeMesh('axe_pommel_weight', pommelGeo, matIronDark));
    pommelMesh.position.set(0, L.pommelY, 0);
    animGroup.add(pommelMesh);
    pommelGeo.dispose();

    const pommelCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
    const pommelCap = makeMesh('axe_pommel_cap', pommelCapGeo, matBrass);
    pommelCap.position.set(0, L.pommelY - 0.074 * S, 0);
    pommelCap.scale.set(0.95, 0.75, 0.95);
    animGroup.add(pommelCap);
    pommelCapGeo.dispose();

    const pommelRingGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
    const pommelRing = makeMesh('axe_pommel_ring', pommelRingGeo, matBrass);
    pommelRing.position.set(0, L.pommelY - 0.094 * S, 0);
    animGroup.add(pommelRing);
    pommelRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.pommelY - 0.102 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('axe_pommel_tassel', [
        [0, 0, 0], [0.007 * S, -0.068 * S, -0.010 * S], [0.012 * S, -0.135 * S, -0.016 * S]
    ], [0.015 * S, 0.023 * S, 0.008 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 4. Forged iron axe-head eye hub, stepped collars, and reinforced shaft langets
    const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hubW, L.hubH, L.hubD, 0.016 * S, 2, 2.45), 0.15);
    const hubMesh = markNamedPart(makeMesh('axe_head_hub', hubGeo, matIronDark));
    hubMesh.position.set(0, L.headY, 0);
    animGroup.add(hubMesh);
    hubGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.024 * S],
        [L.rHaft * 1.48, -0.024 * S],
        [L.rHaft * 1.66, -0.008 * S],
        [L.rHaft * 1.66, 0.008 * S],
        [L.rHaft * 1.48, 0.024 * S],
        [0, 0.024 * S]
    ], 12, [0.94, 1.0, 1.18]), 0.12);
    const lowerCollar = markNamedPart(makeMesh('axe_collar_lower', collarGeo, matBrass));
    lowerCollar.position.set(0, L.headY - L.hubH * 0.5 - 0.012 * S, 0);
    animGroup.add(lowerCollar);

    const upperCollar = markNamedPart(makeMesh('axe_collar_upper', collarGeo, matBrass));
    upperCollar.position.set(0, L.headY + L.hubH * 0.5 + 0.010 * S, 0);
    animGroup.add(upperCollar);
    collarGeo.dispose();

    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.22 * S, 0.028 * S, 0.005 * S, 2, 2.4), 0.12);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const langet = makeMesh(`axe_langet_${sx > 0 ? 'l' : 'r'}`, langetGeo, matIronDark);
        langet.position.set(sx * (L.rHaft * 0.88 + 0.004 * S), L.headY - L.hubH * 0.5 - 0.105 * S, 0);
        animGroup.add(langet);
        for (const [rIdx, ry] of [L.headY - L.hubH * 0.5 - 0.065 * S, L.headY - L.hubH * 0.5 - 0.145 * S].entries()) {
            const riv = makeMesh(`axe_langet_rivet_${sx > 0 ? 'l' : 'r'}_${rIdx + 1}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.rHaft * 0.88 + 0.012 * S), ry, 0);
            animGroup.add(riv);
        }
        for (const sz of [-1, 1]) {
            const hubRiv = makeMesh(`axe_hub_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteelEdge);
            hubRiv.position.set(sx * (L.hubW * 0.50), L.headY + sz * 0.072 * S, sz * (L.hubD * 0.28));
            animGroup.add(hubRiv);
        }
    }
    langetGeo.dispose();

    // 5. Sculpted axe blades (double_bit vs bearded_cleaver) with honed steel bevels & recessed cheek fullers
    const halfSpan = L.bladeSpan * 0.5;
    const bh = L.bladeH * 0.5;
    const frontReach = L.isDoubleBit ? halfSpan : L.bladeSpan * 0.68;
    const beardDrop = L.isDoubleBit ? bh * 1.12 : bh * 1.38;

    const bladeBodyPts = [
        [L.hubD * 0.24, bh * 0.42],
        [frontReach * 0.54, bh * 0.64],
        [frontReach * 0.88, bh * 1.02],
        [frontReach * 0.94, bh * 0.36],
        [frontReach * 0.94, -bh * 0.36],
        [frontReach * 0.86, -beardDrop],
        [frontReach * 0.48, -beardDrop * 0.72],
        [L.hubD * 0.24, -bh * 0.44]
    ];
    const bladeEdgePts = [
        [frontReach * 0.72, bh * 0.88],
        [frontReach * 0.96, bh * 1.08],
        [frontReach * 1.08, bh * 0.44],
        [frontReach * 1.08, -bh * 0.44],
        [frontReach * 0.95, -beardDrop * 1.06],
        [frontReach * 0.68, -beardDrop * 0.86],
        [frontReach * 0.78, -bh * 0.32],
        [frontReach * 0.78, bh * 0.32]
    ];

    const frontBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladeBodyPts, L.bladeThickX, 0.009 * S, {
        axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
    }), 0.16);
    const frontEdgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladeEdgePts, L.edgeThickX, 0.006 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.22);

    const bladeSides = L.isDoubleBit ? [1, -1] : [1];
    const cheekD = 0.014 * S;
    const fullerH = bh * 0.74;
    const fullerZ = frontReach * 0.34;
    const runeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.044 * S, 0.018 * S, 0.003 * S, 2, 2.3), 0.10);

    for (const sz of bladeSides) {
        const tag = sz > 0 ? 'front' : 'rear';
        const bodyMesh = markNamedPart(makeMesh(`axe_blade_body_${tag}`, frontBodyGeo, matIronBody));
        bodyMesh.position.set(0, L.headY, 0);
        if (sz < 0) bodyMesh.rotation.y = Math.PI;
        animGroup.add(bodyMesh);

        const edgeMesh = markNamedPart(makeMesh(`axe_blade_edge_${tag}`, frontEdgeGeo, matSteelEdge));
        edgeMesh.position.set(0, L.headY, 0);
        if (sz < 0) edgeMesh.rotation.y = Math.PI;
        animGroup.add(edgeMesh);

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const fullerGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
                cheekD, fullerH, fullerZ, 0.010 * S, 0.005 * S, 0.003 * S,
                { upAxis: sx > 0 ? '+x' : '-x' }
            ), 0.12);
            const fullerMesh = makeMesh(`axe_cheek_fuller_${tag}_${sideTag}`, fullerGeo, matIronDark);
            fullerMesh.position.set(sx * (L.bladeThickX * 0.5 + cheekD * 0.22), L.headY, sz * (frontReach * 0.52));
            animGroup.add(fullerMesh);
            fullerGeo.dispose();

            const runePip = makeMesh(`axe_cheek_rune_${tag}_${sideTag}`, runeGeo, matGem, false);
            runePip.position.set(sx * (L.bladeThickX * 0.5 + cheekD * 0.45), L.headY, sz * (frontReach * 0.52));
            animGroup.add(runePip);
        }
    }
    frontBodyGeo.dispose();
    frontEdgeGeo.dispose();
    runeGeo.dispose();

    // Rear forged war-pick counterweight for bearded_cleaver variant
    if (!L.isDoubleBit) {
        const rearSpan = L.bladeSpan * 0.34;
        const pickPts = [
            [L.hubD * 0.22, 0.056 * S],
            [rearSpan * 0.64, 0.042 * S],
            [rearSpan * 1.04, -0.018 * S],
            [rearSpan * 0.72, -0.058 * S],
            [L.hubD * 0.22, -0.052 * S]
        ];
        const pickGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pickPts, L.bladeThickX * 0.92, 0.009 * S, {
            axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
        }), 0.18);
        const pickMesh = markNamedPart(makeMesh('axe_rear_warpick', pickGeo, matIronBody));
        pickMesh.position.set(0, L.headY + 0.018 * S, 0);
        pickMesh.rotation.y = Math.PI;
        animGroup.add(pickMesh);
        pickGeo.dispose();

        const spikeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 0.76, 0.046 * S, 0.042 * S, 0.010 * S, 2, 2.4), 0.14);
        const spikeCap = makeMesh('axe_rear_pick_collar', spikeCapGeo, matBrass);
        spikeCap.position.set(0, L.headY + 0.018 * S, -(L.hubD * 0.46));
        animGroup.add(spikeCap);
        spikeCapGeo.dispose();
    }

    // 6. Top diamond spear-finial spike (+Y tip)
    const finialGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.finialLen, 0.068 * S, 0.084 * S, 0.036 * S, 0.55), 0.18);
    const finialMesh = markNamedPart(makeMesh('axe_top_finial_spike', finialGeo, matSteelEdge));
    finialMesh.position.set(0, L.finialBaseY, 0);
    animGroup.add(finialMesh);
    finialGeo.dispose();

    // 7. Central forge-ember core_pivot + dual circular dwarven emblem decals (+X / -X)
    const bezelGeo = new THREE.TorusGeometry(L.rGem * 1.18, 0.009 * S, 8, 16);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`axe_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matBrass);
        bezel.position.set(sx * (L.hubW * 0.50), L.headY, 0);
        bezel.rotation.y = Math.PI * 0.5;
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), 0.14);
    const gemMesh = makeMesh('weapon_core_gem', gemGeo, matGem, false);
    gemMesh.scale.set(1.62, 1.0, 1.0);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    const forgeCrestMat = makeCanvasDecal('mat_axe_forge_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.ironDark;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.72, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.lineTo(w * 0.28, h * 0.5);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.28);
        ctx2d.lineTo(w * 0.5, h * 0.72);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });

    mountSurfaceDecal('axe_hub_crest_l', hubMesh, forgeCrestMat, [0.068 * S, 0.068 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.048 * S], parent: animGroup
    });
    mountSurfaceDecal('axe_hub_crest_r', hubMesh, forgeCrestMat, [0.068 * S, 0.068 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.048 * S], parent: animGroup
    });

    rivetGeo.dispose();

    // 8. Standard hardware sockets & analytical collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}