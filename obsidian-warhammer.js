// Asset: obsidian_warhammer | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi volcanic obsidian warhammer with forged bronze hardware, magma core & skinned pommel tassel.

export const meta = {
    id: 'obsidian_warhammer',
    name: 'Obsidian Warhammer',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'warhammer', 'hammer', 'obsidian', 'volcanic', 'dwarf', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        haftLength: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.25, step: 0.08 },
        headWidth: { type: 'number', group: 'proportion', default: 0.44, min: 0.36, max: 0.54, step: 0.04 },
        hasBackSpike: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Magma Forge Maul',
            values: { rarity: 'legendary', accentColor: '', haftLength: 1.05, headWidth: 0.44, hasBackSpike: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Basalt Crag Hammer',
            values: { rarity: 'rare', accentColor: '', haftLength: 0.85, headWidth: 0.36, hasBackSpike: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Titan Obsidian Greatmaul',
            values: { rarity: 'legendary', accentColor: '', haftLength: 1.25, headWidth: 0.54, hasBackSpike: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Ember Core Breaker',
            values: { rarity: 'epic', accentColor: '#FF5E1A', haftLength: 1.08, headWidth: 0.46, hasBackSpike: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Twin-Face Siege Maul',
            values: { rarity: 'epic', accentColor: '#A371F7', haftLength: 0.96, headWidth: 0.50, hasBackSpike: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['obsidian_tower_shield', 'volcanic_battle_axe', 'ember_knight_helm', 'dwarf_forge_anvil'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const haftLength = clamp(options.haftLength, 0.85, 1.25, 1.05);
    const headWidth = clamp(options.headWidth, 0.36, 0.54, 0.44);
    const hasBackSpike = options.hasBackSpike !== undefined ? Boolean(options.hasBackSpike) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, haftLength, headWidth, hasBackSpike, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { obsidian: '#2A303C', iron: '#434B58', trim: '#9AA6B5', haft: '#593E2B', grip: '#4A3122', tassel: '#2F6FD6', glow: '#38BDF8' },
        epic: { obsidian: '#231D30', iron: '#3A3548', trim: '#8A70AD', haft: '#463038', grip: '#3C2736', tassel: '#8E5CE6', glow: '#A371F7' },
        legendary: { obsidian: '#1E2029', iron: '#383E49', trim: '#D49B45', haft: '#4B3222', grip: '#5A3722', tassel: '#C93B4B', glow: '#FF6B1A' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const headHVal = (0.19 + (headWidth - 0.36) * 0.28) * S;
    const headCenterYVal = (haftLength - 0.24) * S;
    const crownHVal = 0.145 * S;

    const L = strictLayout({
        S,
        gripLen: 0.25 * S,
        rGrip: 0.025 * S,
        haftLen: haftLength * S,
        rHaft: 0.024 * S,
        offhandY: (haftLength * 0.34) * S,
        headCenterY: headCenterYVal,
        headW: headWidth * S,
        headH: headHVal,
        headThickX: (0.145 + (headWidth - 0.36) * 0.16) * S,
        crownH: crownHVal,
        crownTipY: headCenterYVal + headHVal * 0.5 + crownHVal + 0.03 * S,
        hasBackSpike
    });

    const matObsidian = makeMat('mat_wpn_obsidian', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.18, metalness: 0.16, hdrMetalness: 0.36, microKind: 'stone', weathering: 'subtle'
    });
    const matIron = makeMat('mat_wpn_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_wpn_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matHaft = makeMat('mat_wpn_haft', 'wood_natural', {
        color: pal.haft, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_obsidian) matByName.mat_wpn_obsidian.color.set(p.obsidian);
        if (matByName.mat_wpn_iron) matByName.mat_wpn_iron.color.set(p.iron);
        if (matByName.mat_wpn_trim) matByName.mat_wpn_trim.color.set(p.trim);
        if (matByName.mat_wpn_haft) matByName.mat_wpn_haft.color.set(p.haft);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.42);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.55);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'warhammer_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const haftBotY = gripRes.topY - 0.022 * S;
    const haftTopY = L.headCenterY + L.headH * 0.40;
    const haftSpan = haftTopY - haftBotY;
    const haftGeo = makeLatheProfile([
        [0, haftBotY],
        [L.rHaft * 0.96, haftBotY],
        [L.rHaft * 1.12, haftBotY + haftSpan * 0.06],
        [L.rHaft * 0.94, haftBotY + haftSpan * 0.24],
        [L.rHaft * 1.10, L.offhandY],
        [L.rHaft * 0.98, haftBotY + haftSpan * 0.62],
        [L.rHaft * 1.24, L.headCenterY - L.headH * 0.68],
        [L.rHaft * 1.48, L.headCenterY - L.headH * 0.45],
        [L.rHaft * 1.40, haftTopY],
        [0, haftTopY]
    ], 14);
    const haftMesh = markNamedPart(makeMesh('warhammer_haft', haftGeo, matHaft));
    animGroup.add(haftMesh);
    haftGeo.dispose();

    const offWrapY0 = L.offhandY - 0.09 * S;
    const offWrapY1 = L.offhandY + 0.09 * S;
    const offWrapGeo = wrapRibbonOnSurface(L.rHaft * 1.12, offWrapY0, offWrapY1, {
        turns: 4.5, samples: 44, thickness: 0.006 * S, width: 0.024 * S, embed: 0.003 * S, profile: 'strap'
    });
    const offWrapMesh = markNamedPart(makeMesh('warhammer_offhand_wrap', offWrapGeo, matGrip));
    animGroup.add(offWrapMesh);
    offWrapGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S], [L.rHaft * 1.22, -0.018 * S], [L.rHaft * 1.38, -0.008 * S],
        [L.rHaft * 1.38, 0.008 * S], [L.rHaft * 1.22, 0.018 * S], [0, 0.018 * S]
    ], 12), 0.12);
    for (const [idx, fy] of [offWrapY0 - 0.012 * S, offWrapY1 + 0.012 * S].entries()) {
        const fer = makeMesh(`haft_ferrule_${idx + 1}`, ferruleGeo, matTrim);
        fer.position.set(0, fy, 0);
        animGroup.add(fer);
    }
    ferruleGeo.dispose();

    const throatY = L.headCenterY - L.headH * 0.56;
    const throatGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.055 * S], [L.rHaft * 1.36, -0.055 * S], [L.rHaft * 1.85, -0.022 * S],
        [L.rHaft * 2.20, 0.020 * S], [L.rHaft * 2.38, 0.058 * S], [0, 0.058 * S]
    ], 12), 0.14);
    const throatMesh = markNamedPart(makeMesh('warhammer_throat_collar', throatGeo, matIron));
    throatMesh.position.set(0, throatY, 0);
    animGroup.add(throatMesh);
    throatGeo.dispose();

    const langetLen = 0.19 * S;
    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, langetLen, 0.036 * S, 0.004 * S, 2, 2.4));
    const rivetSmallGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const langet = makeMesh(`haft_langet_${sx > 0 ? 'l' : 'r'}`, langetGeo, matTrim);
        langet.position.set(sx * (L.rHaft * 1.18), throatY - langetLen * 0.42, 0);
        animGroup.add(langet);
        for (const [rIdx, ry] of [-0.048 * S, 0.006 * S, 0.054 * S].entries()) {
            const riv = makeMesh(`langet_rivet_${sx > 0 ? 'l' : 'r'}_${rIdx}`, rivetSmallGeo, matIron);
            riv.position.set(sx * (L.rHaft * 1.46), throatY - langetLen * 0.42 + ry, 0);
            animGroup.add(riv);
        }
    }
    langetGeo.dispose();
    rivetSmallGeo.dispose();

    const hubW = L.headThickX * 0.92;
    const hubH = L.headH * 0.88;
    const hubD = L.headW * 0.36;
    const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(hubW, hubH, hubD, 0.018 * S, 2, 2.5), 0.14);
    const hubMesh = markNamedPart(makeMesh('warhammer_head_hub', hubGeo, matIron));
    hubMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(hubMesh);
    hubGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(hubW + 0.022 * S, 0.032 * S, hubD + 0.024 * S, 0.008 * S, 2, 2.4), 0.14);
    for (const sy of [-1, 1]) {
        const band = makeMesh(`hub_clamp_band_${sy > 0 ? 'top' : 'bot'}`, bandGeo, matTrim);
        band.position.set(0, L.headCenterY + sy * (hubH * 0.44), 0);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const frontStartZ = hubD * 0.32;
    const frontEndZ = L.headW * 0.46;
    const fh = L.headH * 0.50;
    const frontBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [frontStartZ, -fh * 0.72],
        [frontEndZ - 0.028 * S, -fh * 0.96],
        [frontEndZ, -fh * 0.68],
        [frontEndZ, fh * 0.68],
        [frontEndZ - 0.028 * S, fh * 0.96],
        [frontStartZ, fh * 0.72]
    ], L.headThickX, 0.016 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.16);
    const frontBody = markNamedPart(makeMesh('warhammer_front_block', frontBodyGeo, matObsidian));
    frontBody.position.set(0, L.headCenterY, 0);
    animGroup.add(frontBody);
    frontBodyGeo.dispose();

    const faceThickZ = 0.044 * S;
    const faceW = L.headThickX * 1.12;
    const faceH = L.headH * 1.06;
    const anvilGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        faceW, faceH, faceThickZ, 0.022 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }
    ), 0.16);
    const anvilFront = markNamedPart(makeMesh('warhammer_impact_face', anvilGeo, matObsidian));
    anvilFront.position.set(0, L.headCenterY, frontEndZ + faceThickZ * 0.42);
    animGroup.add(anvilFront);
    anvilGeo.dispose();

    const collarFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 1.08, L.headH * 0.96, 0.032 * S, 0.008 * S, 2, 2.4), 0.14);
    const collarFront = makeMesh('warhammer_front_collar', collarFrontGeo, matTrim);
    collarFront.position.set(0, L.headCenterY, frontStartZ + 0.032 * S);
    animGroup.add(collarFront);
    collarFrontGeo.dispose();

    const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), 0.15);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const stud = makeMesh(`impact_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, studGeo, matTrim);
            stud.position.set(sx * (faceW * 0.38), L.headCenterY + sy * (faceH * 0.36), frontEndZ + faceThickZ * 0.86);
            animGroup.add(stud);
        }
    }

    if (L.hasBackSpike) {
        const spikeTipZ = -L.headW * 0.56;
        const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-frontStartZ, -fh * 0.62],
            [spikeTipZ + 0.065 * S, -fh * 0.36],
            [spikeTipZ, -fh * 0.16],
            [spikeTipZ + 0.048 * S, fh * 0.34],
            [-frontStartZ, fh * 0.70]
        ], L.headThickX * 0.66, 0.014 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.18);
        const backSpike = markNamedPart(makeMesh('warhammer_back_spike', spikeGeo, matObsidian));
        backSpike.position.set(0, L.headCenterY, 0);
        animGroup.add(backSpike);
        spikeGeo.dispose();

        const spikeCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 0.88, L.headH * 0.82, 0.036 * S, 0.008 * S, 2, 2.4), 0.14);
        const spikeCollar = makeMesh('warhammer_spike_collar', spikeCollarGeo, matTrim);
        spikeCollar.position.set(0, L.headCenterY, -frontStartZ - 0.022 * S);
        animGroup.add(spikeCollar);
        spikeCollarGeo.dispose();

        const dorsalFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-frontStartZ - 0.01 * S, fh * 0.56],
            [spikeTipZ + 0.08 * S, fh * 0.22],
            [spikeTipZ + 0.055 * S, fh * 0.56],
            [-frontStartZ - 0.02 * S, fh * 0.92]
        ], 0.028 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.16);
        const dorsalFin = makeMesh('warhammer_spike_fin', dorsalFinGeo, matIron);
        dorsalFin.position.set(0, L.headCenterY, 0);
        animGroup.add(dorsalFin);
        dorsalFinGeo.dispose();
    } else {
        const rearBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-frontEndZ, -fh * 0.68],
            [-frontEndZ + 0.028 * S, -fh * 0.96],
            [-frontStartZ, -fh * 0.72],
            [-frontStartZ, fh * 0.72],
            [-frontEndZ + 0.028 * S, fh * 0.96],
            [-frontEndZ, fh * 0.68]
        ], L.headThickX, 0.016 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.16);
        const rearBody = markNamedPart(makeMesh('warhammer_rear_block', rearBodyGeo, matObsidian));
        rearBody.position.set(0, L.headCenterY, 0);
        animGroup.add(rearBody);
        rearBodyGeo.dispose();

        const rearAnvilGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            faceW, faceH, faceThickZ, 0.022 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' }
        ), 0.16);
        const rearAnvil = markNamedPart(makeMesh('warhammer_rear_impact_face', rearAnvilGeo, matObsidian));
        rearAnvil.position.set(0, L.headCenterY, -frontEndZ - faceThickZ * 0.42);
        animGroup.add(rearAnvil);
        rearAnvilGeo.dispose();

        const rearCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 1.08, L.headH * 0.96, 0.032 * S, 0.008 * S, 2, 2.4), 0.14);
        const rearCollar = makeMesh('warhammer_rear_collar', rearCollarGeo, matTrim);
        rearCollar.position.set(0, L.headCenterY, -frontStartZ - 0.032 * S);
        animGroup.add(rearCollar);
        rearCollarGeo.dispose();

        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                const stud = makeMesh(`rear_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, studGeo, matTrim);
                stud.position.set(sx * (faceW * 0.38), L.headCenterY + sy * (faceH * 0.36), -frontEndZ - faceThickZ * 0.86);
                animGroup.add(stud);
            }
        }
    }
    studGeo.dispose();

    const cheekW = 0.026 * S;
    const cheekH = L.headH * 0.76;
    const cheekD = L.headW * 0.34;
    const cheekPlateLGeo = bakeConvexEdgeHighlight(makeRoundedBox(cheekW, cheekH, cheekD, 0.006 * S, 2, 2.4), 0.14);
    const cheekL = markNamedPart(makeMesh('warhammer_cheek_l', cheekPlateLGeo, matIron));
    cheekL.position.set(L.headThickX * 0.50 + cheekW * 0.25, L.headCenterY, 0);
    animGroup.add(cheekL);
    const cheekR = markNamedPart(makeMesh('warhammer_cheek_r', cheekPlateLGeo, matIron));
    cheekR.position.set(-(L.headThickX * 0.50 + cheekW * 0.25), L.headCenterY, 0);
    animGroup.add(cheekR);
    cheekPlateLGeo.dispose();

    const runeDecalMat = makeCanvasDecal('mat_wpn_obsidian_rune', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.obsidian;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 18;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.76, h * 0.44);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.24, h * 0.44);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.28);
        ctx2d.lineTo(w * 0.5, h * 0.72);
        ctx2d.moveTo(w * 0.34, h * 0.46);
        ctx2d.lineTo(w * 0.66, h * 0.46);
        ctx2d.stroke();
    }, {
        width: 512, height: 512, roughness: 0.22, metalness: 0.25,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    const decalSize = Math.min(cheekH, cheekD) * 0.76;
    mountSurfaceDecal('warhammer_rune_decal_l', cheekL, runeDecalMat, [decalSize, decalSize], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('warhammer_rune_decal_r', cheekR, runeDecalMat, [decalSize, decalSize], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    if (roleProfile.enableEnergyCore) {
        const veinGeo = makeRoundedBox(L.headThickX + 0.012 * S, 0.014 * S, (frontEndZ - frontStartZ) * 0.58, 0.004 * S, 2, 2.2);
        const veinMesh = makeMesh('warhammer_magma_vein', veinGeo, matGem, false);
        veinMesh.position.set(0, L.headCenterY, (frontStartZ + frontEndZ) * 0.52);
        animGroup.add(veinMesh);
        veinGeo.dispose();
    }

    const crownBaseY = L.headCenterY + L.headH * 0.46;
    const crownCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.064 * S, 0.016 * S], [0.048 * S, 0.036 * S], [0, 0.036 * S]
    ], 8), 0.14);
    const crownCollar = markNamedPart(makeMesh('warhammer_crown_collar', crownCollarGeo, matTrim));
    crownCollar.position.set(0, crownBaseY, 0);
    animGroup.add(crownCollar);
    crownCollarGeo.dispose();

    const crownSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.036 * S, L.crownH * 0.35], [0.018 * S, L.crownH * 0.78], [0, L.crownH]
    ], 6)), 0.18);
    const crownSpike = markNamedPart(makeMesh('warhammer_crown_spike', crownSpikeGeo, matObsidian));
    crownSpike.position.set(0, crownBaseY + 0.026 * S, 0);
    animGroup.add(crownSpike);
    crownSpikeGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, crownBaseY + 0.022 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreRingGeo = new THREE.TorusGeometry(0.056 * S, 0.009 * S, 6, 14);
    const coreRing = makeMesh('warhammer_core_halo', coreRingGeo, matGem, false);
    coreRing.rotation.x = Math.PI * 0.5;
    corePivot.add(coreRing);
    coreRingGeo.dispose();

    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)), 0.16);
    const coreGem = makeMesh('warhammer_core_crystal', coreGemGeo, matGem, false);
    coreGem.position.set(0, 0.006 * S, 0.068 * S);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 6, 12);
    const pommelRing = markNamedPart(makeMesh('warhammer_pommel_ring', ringGeo, matTrim));
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('warhammer_pommel_tassel', [
        [0, 0, 0], [0.008 * S, -0.068 * S, -0.012 * S], [0.014 * S, -0.142 * S, -0.018 * S]
    ], [0.018 * S, 0.026 * S, 0.010 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.crownTipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_warhammer_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addCollider({
        name: 'col_warhammer_head',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.headCenterY, 0],
        halfExtents: [L.headThickX * 0.62, L.headH * 0.56, L.headW * 0.54],
        layer: 'equipment'
    });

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