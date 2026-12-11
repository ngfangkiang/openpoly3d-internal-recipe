// Asset: obsidian_magic_wand | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi obsidian arcane wand with faceted volcanic shaft,
// sculpted talon crown, volumetric floating core, counter-rotating gyro rings & skinned tassel.

export const meta = {
    id: 'obsidian_magic_wand',
    name: 'Obsidian Magic Wand',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'arcane_focus', 'energy_core'],
    sceneTags: ['weapon', 'wand', 'magic', 'obsidian', 'mage', 'arcane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wandLength: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.56, step: 0.04 },
        crownStyle: { type: 'select', group: 'structure', default: 'tri_talon', options: ['twin_crescent', 'tri_talon', 'imperial_quad'] },
        hasGyroRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Arcanist', values: { rarity: 'epic', accentColor: '', wandLength: 0.44, crownStyle: 'tri_talon', hasGyroRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Crescent', values: { rarity: 'rare', accentColor: '', wandLength: 0.34, crownStyle: 'twin_crescent', hasGyroRings: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Archmage Sovereign', values: { rarity: 'legendary', accentColor: '', wandLength: 0.56, crownStyle: 'imperial_quad', hasGyroRings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Astral Void Conduit', values: { rarity: 'epic', accentColor: '#00E5FF', wandLength: 0.48, crownStyle: 'tri_talon', hasGyroRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Relic Wand', values: { rarity: 'legendary', accentColor: '#FF3B6B', wandLength: 0.40, crownStyle: 'imperial_quad', hasGyroRings: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['arcane_spell_tome', 'obsidian_mage_staff', 'crystal_mana_potion', 'starlight_wizard_hat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, wrapRibbonOnSurface,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeVolumetricShellPair,
        makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wandLength = clamp(options.wandLength, 0.34, 0.56, 0.44);
    const crownStyle = pick(options.crownStyle, ['twin_crescent', 'tri_talon', 'imperial_quad'], 'tri_talon');
    const hasGyroRings = options.hasGyroRings !== undefined ? Boolean(options.hasGyroRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, wandLength, crownStyle, hasGyroRings, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { obsidian: '#232836', gold: '#B8C4D0', iron: '#383F4C', grip: '#3A2E42', tassel: '#2F6FD6', glow: '#38BDF8', halo: '#7DD3FC' },
        epic: { obsidian: '#1E1D29', gold: '#D4A24C', iron: '#323542', grip: '#4A2B3D', tassel: '#7C3AED', glow: '#B64CFF', halo: '#D8B4FE' },
        legendary: { obsidian: '#1A1822', gold: '#E0AE52', iron: '#2F2C38', grip: '#5A3424', tassel: '#C93B4B', glow: '#FF9E2C', halo: '#FCD34D' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);
    const haloHex = resolveHex(accentColor, pal.halo);

    const shaftLenVal = wandLength * 0.58 * S;
    const crownHVal = wandLength * 0.42 * S;
    const L = strictLayout({
        S,
        gripLen: 0.21 * S,
        rGrip: 0.022 * S,
        guardW: 0.162 * S,
        guardH: 0.068 * S,
        guardThickX: 0.058 * S,
        shaftLen: shaftLenVal,
        rShaftBot: 0.027 * S,
        rShaftWaist: 0.017 * S,
        rShaftTop: 0.033 * S,
        crownH: crownHVal,
        rCrown: (crownStyle === 'imperial_quad' ? 0.104 : crownStyle === 'tri_talon' ? 0.094 : 0.088) * S,
        rCore: 0.044 * S,
        rRing1: 0.070 * S,
        rRing2: 0.084 * S,
        tasselLen: 0.132 * S
    });

    const matObsidian = makeMat('mat_wand_obsidian', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.18, metalness: 0.22, hdrMetalness: 0.36,
        clearcoat: 0.55, clearcoatRoughness: 0.12, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matGold = makeMat('mat_wand_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_wand_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80
    });
    const matGrip = makeMat('mat_wand_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_wand_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_wand_core', 'emissive_core', {
        color: glowHex, roughness: 0.08, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matHalo = makeMat('mat_wand_halo', 'glass_clear', {
        color: haloHex, roughness: 0.12, metalness: 0.05,
        transparent: true, opacity: nightMode ? 0.34 : 0.22, depthWrite: false,
        transparentLayer: 'outer', emissive: haloHex, emissiveIntensity: nightMode ? 0.85 : 0.22,
        dayEmissive: haloHex, dayEmissiveIntensity: 0.22,
        nightEmissive: haloHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerMaterialEffect(matCore, { pulseHz: 1.4, pulseAmpRange: [0.85, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        const h = rHex(applied.accentColor, p.halo);
        if (matByName.mat_wand_obsidian) matByName.mat_wand_obsidian.color.set(p.obsidian);
        if (matByName.mat_wand_gold) matByName.mat_wand_gold.color.set(p.gold);
        if (matByName.mat_wand_iron) matByName.mat_wand_iron.color.set(p.iron);
        if (matByName.mat_wand_grip) matByName.mat_wand_grip.color.set(p.grip);
        if (matByName.mat_wand_tassel) matByName.mat_wand_tassel.color.set(p.tassel);
        if (matByName.mat_wand_core) {
            matByName.mat_wand_core.color.set(g);
            setDayEmissive(matByName.mat_wand_core, g, 0.45);
            setNightEmissive(matByName.mat_wand_core, g, 1.55);
        }
        if (matByName.mat_wand_halo) {
            matByName.mat_wand_halo.color.set(h);
            matByName.mat_wand_halo.opacity = applied.nightMode ? 0.34 : 0.22;
            setDayEmissive(matByName.mat_wand_halo, h, 0.22);
            setNightEmissive(matByName.mat_wand_halo, h, 0.85);
        }
    });

    // 1. Ergonomic Sculpted Grip & Obsidian Pommel Shard
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGold, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'wand_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelShardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.042 * S], [0.016 * S, -0.022 * S], [0.027 * S, 0.004 * S], [0.021 * S, 0.022 * S], [0, 0.022 * S]
    ], 6)), 0.16);
    const pommelShard = markNamedPart(makeMesh('wand_pommel_obsidian', pommelShardGeo, matObsidian));
    pommelShard.position.set(0, gripRes.pommelBottomY - 0.008 * S, 0);
    animGroup.add(pommelShard);
    pommelShardGeo.dispose();

    const pommelRingGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
    const pommelRing = makeMesh('wand_pommel_ring', pommelRingGeo, matGold);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.046 * S, 0);
    animGroup.add(pommelRing);
    pommelRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.052 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('wand_tassel', [
        [0, 0, 0], [0.007 * S, -L.tasselLen * 0.48, -0.010 * S], [0.013 * S, -L.tasselLen, -0.016 * S]
    ], [0.014 * S, 0.021 * S, 0.007 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 2. Sculpted Obsidian Calyx Guard & Arcane Medallion
    const guardY = gripRes.topY + 0.020 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.024 * S], [-hw * 0.65, -0.022 * S], [0, -0.034 * S],
        [hw * 0.65, -0.022 * S], [hw, 0.024 * S], [hw * 0.78, 0.044 * S],
        [hw * 0.34, 0.026 * S], [0, 0.046 * S], [-hw * 0.34, 0.026 * S], [-hw * 0.78, 0.044 * S]
    ], L.guardThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.16);
    const guardMesh = markNamedPart(makeMesh('wand_obsidian_guard', guardGeo, matObsidian));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const calyxHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 1.14, 0.068 * S, 0.072 * S, 0.014 * S, 2, 2.45));
    const calyxHub = markNamedPart(makeMesh('wand_calyx_hub', calyxHubGeo, matIron));
    calyxHub.position.set(0, guardY + 0.008 * S, 0);
    animGroup.add(calyxHub);
    calyxHubGeo.dispose();

    const sigilMat = makeCanvasDecal('mat_wand_sigil', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx2d.fillStyle = pal.obsidian;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r - 8, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * r * 0.64;
            const py = cy + Math.sin(a) * r * 0.64;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.22, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.24, metalness: 0.28, clipCircle: true });

    mountSurfaceDecal('wand_sigil_l', calyxHub, sigilMat, [0.048 * S, 0.048 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('wand_sigil_r', calyxHub, sigilMat, [0.048 * S, 0.048 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    const studGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.72, 0.036 * S, 0.034 * S, 0.009 * S, 2, 2.4));
        const tipCap = makeMesh(`guard_gold_tip_${sz > 0 ? 'f' : 'b'}`, tipCapGeo, matGold);
        tipCap.position.set(0, guardY + 0.028 * S, sz * (hw - 0.008 * S));
        animGroup.add(tipCap);
        tipCapGeo.dispose();

        for (const sx of [-1, 1]) {
            const stud = makeMesh(`guard_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matGold);
            stud.position.set(sx * (L.guardThickX * 0.50), guardY + 0.008 * S, sz * (hw * 0.54));
            animGroup.add(stud);
        }
    }
    studGeo.dispose();

    // 3. Faceted Obsidian Shaft, Spiral Gold Conduit & Rune Collar
    const shaftStartY = guardY + 0.024 * S;
    const shaftTopY = shaftStartY + L.shaftLen;
    const evalShaftRadius = (yVal) => {
        const t = clamp((yVal - shaftStartY) / Math.max(0.01, L.shaftLen), 0, 1, 0);
        if (t < 0.55) {
            const u = t / 0.55;
            return L.rShaftBot * (1 - u) + L.rShaftWaist * u;
        }
        const u = (t - 0.55) / 0.45;
        return L.rShaftWaist * (1 - u * u) + L.rShaftTop * (u * u);
    };

    const shaftPairs = [[0, shaftStartY]];
    for (let i = 0; i <= 8; i++) {
        const yP = shaftStartY + (L.shaftLen * i) / 8;
        shaftPairs.push([evalShaftRadius(yP), yP]);
    }
    shaftPairs.push([0, shaftTopY]);
    const shaftGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(shaftPairs, 8)), 0.16);
    const shaftMesh = markNamedPart(makeMesh('wand_obsidian_shaft', shaftGeo, matObsidian));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const lowerCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, shaftStartY], [L.rShaftBot * 1.24, shaftStartY],
        [L.rShaftBot * 1.32, shaftStartY + 0.014 * S], [L.rShaftBot * 1.18, shaftStartY + 0.028 * S],
        [0, shaftStartY + 0.028 * S]
    ], lodSeg(14, 10)), 0.12);
    animGroup.add(markNamedPart(makeMesh('wand_lower_collar', lowerCollarGeo, matGold)));
    lowerCollarGeo.dispose();

    const spiralGeo = wrapRibbonOnSurface((yVal) => evalShaftRadius(yVal), shaftStartY + 0.018 * S, shaftTopY - 0.016 * S, {
        turns: 2.5, samples: 40, thickness: 0.0055 * S, width: 0.011 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('wand_spiral_conduit', spiralGeo, matGold)));
    spiralGeo.dispose();

    const midY = shaftStartY + L.shaftLen * 0.46;
    const rMid = evalShaftRadius(midY);
    const midCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, midY - 0.016 * S], [rMid * 1.30, midY - 0.014 * S],
        [rMid * 1.44, midY], [rMid * 1.30, midY + 0.014 * S], [0, midY + 0.016 * S]
    ], lodSeg(12, 8)), 0.12);
    animGroup.add(markNamedPart(makeMesh('wand_mid_collar', midCollarGeo, matIron)));
    midCollarGeo.dispose();

    const runePipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0085 * S, 0)));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const pip = makeMesh(`wand_shaft_rune_${i + 1}`, runePipGeo, matCore, false);
        pip.position.set(Math.cos(ang) * (rMid * 1.40), midY, Math.sin(ang) * (rMid * 1.40));
        pip.scale.set(0.75, 1.35, 0.75);
        animGroup.add(pip);
    }
    runePipGeo.dispose();

    // 4. Upper Crown Cup & Sculpted Obsidian Talons
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, shaftTopY - 0.018 * S], [L.rShaftTop * 1.05, shaftTopY - 0.012 * S],
        [L.rShaftTop * 1.46, shaftTopY + 0.012 * S], [L.rShaftTop * 1.32, shaftTopY + 0.032 * S],
        [0, shaftTopY + 0.022 * S]
    ], lodSeg(14, 10)), 0.14);
    animGroup.add(markNamedPart(makeMesh('wand_crown_cup', cupGeo, matGold)));
    cupGeo.dispose();

    const prongCount = crownStyle === 'imperial_quad' ? 4 : crownStyle === 'tri_talon' ? 3 : 2;
    const baseAngleOffset = crownStyle === 'twin_crescent' ? Math.PI * 0.5 : 0;
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.030 * S, 0.024 * S, 0.006 * S, 2, 2.4));

    for (let i = 0; i < prongCount; i++) {
        const ang = baseAngleOffset + (i * Math.PI * 2) / prongCount;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const r0 = L.rShaftTop * 1.12;
        const r1 = L.rCrown * 0.88;
        const r2 = L.rCrown * 1.04;
        const r3 = L.rCrown * 0.52;
        const pts = [
            [ca * r0, shaftTopY - 0.004 * S, sa * r0],
            [ca * r1, shaftTopY + L.crownH * 0.28, sa * r1],
            [ca * r2, shaftTopY + L.crownH * 0.64, sa * r2],
            [ca * r3, shaftTopY + L.crownH * 0.98, sa * r3]
        ];
        const prongGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube(
            pts, [0.020 * S, 0.018 * S, 0.013 * S, 0.005 * S],
            lodSeg(12, 8), 6, { profile: 'blade_lock', aspect: 0.58 }
        )), 0.16);
        animGroup.add(markNamedPart(makeMesh(`wand_crown_talon_${i + 1}`, prongGeo, matObsidian)));
        prongGeo.dispose();

        const clasp = makeMesh(`wand_crown_clasp_${i + 1}`, claspGeo, matIron);
        clasp.position.set(ca * (L.rShaftTop * 1.24), shaftTopY + 0.014 * S, sa * (L.rShaftTop * 1.24));
        clasp.rotation.y = -ang;
        animGroup.add(clasp);
    }
    claspGeo.dispose();

    // Asymmetric filigree crest fin on the crown cup for hero silhouette variety
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.048 * S, 0.022 * S], [0.068 * S, 0.062 * S], [0.036 * S, 0.056 * S], [0.008 * S, 0.032 * S]
    ], 0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    const crestFin = markNamedPart(makeMesh('wand_crown_crest_fin', finGeo, matGold));
    crestFin.position.set(0, shaftTopY + 0.006 * S, L.rShaftTop * 1.15);
    animGroup.add(crestFin);
    if (crownStyle === 'imperial_quad') {
        const crestFinBack = makeMesh('wand_crown_crest_fin_b', finGeo, matGold);
        crestFinBack.position.set(0, shaftTopY + 0.006 * S, -L.rShaftTop * 1.15);
        crestFinBack.rotation.y = Math.PI;
        animGroup.add(crestFinBack);
    }
    finGeo.dispose();

    // 5. Floating Volumetric Arcane Core & Counter-Rotating Gyro Rings
    const coreCenterY = shaftTopY + L.crownH * 0.56;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.4 }
    }));

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.18);
    coreGeo.scale(0.80, 1.52, 0.80);
    const corePair = makeVolumetricShellPair('wand_arcane_core', coreGeo, matCore, matHalo, {
        coreScale: 0.72, gltfSafeOpaqueCore: true
    });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(corePair.group);
    coreGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)), 0.16);
    for (const sgn of [-1, 1]) {
        const shard = makeMesh(`wand_core_shard_${sgn > 0 ? 'top' : 'bot'}`, shardGeo, matObsidian);
        shard.position.set(sgn * 0.032 * S, sgn * 0.048 * S, 0);
        shard.scale.set(0.65, 1.65, 0.65);
        shard.userData.allowFloat = true;
        corePivot.add(shard);
    }
    shardGeo.dispose();

    if (crownStyle === 'imperial_quad') {
        const apexGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), 0.16);
        apexGeo.scale(0.72, 1.75, 0.72);
        const apexCrystal = markNamedPart(makeMesh('wand_apex_spire', apexGeo, matCore, false));
        apexCrystal.position.set(0, L.crownH * 0.54, 0);
        apexCrystal.userData.allowFloat = true;
        corePivot.add(apexCrystal);
        apexGeo.dispose();
    }

    if (hasGyroRings) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, coreCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.48, 0, 0.24] });
        const ring1Geo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing1, 0.0058 * S, 8, lodSeg(24, 16)), 0.12);
        const ring1Mesh = makeMesh('wand_gyro_ring_1', ring1Geo, matGold);
        ring1Mesh.userData.allowFloat = true;
        ring1Offset.add(ring1Mesh);
        ring1Geo.dispose();

        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, coreCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
            idleMotion: { spinRpm: -18, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.46, 0.35, -0.22] });
        const ring2Geo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing2, 0.0048 * S, 8, lodSeg(24, 16)), 0.12);
        const ring2Mesh = makeMesh('wand_gyro_ring_2', ring2Geo, matIron);
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(ring2Mesh);
        ring2Geo.dispose();

        const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0085 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const pip1 = makeMesh(`ring_1_pip_${i + 1}`, pipGeo, matCore, false);
            pip1.position.set(Math.cos(a) * L.rRing1, Math.sin(a) * L.rRing1, 0);
            pip1.userData.allowFloat = true;
            ring1Offset.add(pip1);

            const pip2 = makeMesh(`ring_2_pip_${i + 1}`, pipGeo, matGold);
            pip2.position.set(Math.cos(a + Math.PI * 0.25) * L.rRing2, Math.sin(a + Math.PI * 0.25) * L.rRing2, 0);
            pip2.userData.allowFloat = true;
            ring2Offset.add(pip2);
        }
        pipGeo.dispose();
    }

    const tipFxY = shaftTopY + L.crownH + (crownStyle === 'imperial_quad' ? 0.048 * S : 0.022 * S);

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipFxY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_wand_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}