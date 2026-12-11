// Asset: soul_reaper_scythe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// 5-layer chunky vinyl_chibi crescent reaper scythe with soul core, optional hanging soul lantern & skinned shroud ribbon.

export const meta = {
    id: 'soul_reaper_scythe',
    name: 'Soul Reaper Scythe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'scythe', 'polearm', 'reaper', 'necromancer', 'dark_fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.68, min: 1.42, max: 1.92, step: 0.10 },
        bladeSweep: { type: 'number', group: 'proportion', default: 0.78, min: 0.60, max: 0.96, step: 0.06 },
        hasSoulLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spectral Harvester', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.68, bladeSweep: 0.78, hasSoulLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wraith Sickle-Halberd', values: { rarity: 'rare', accentColor: '', shaftLength: 1.42, bladeSweep: 0.60, hasSoulLantern: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Dread Sovereign Scythe', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.92, bladeSweep: 0.96, hasSoulLantern: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Eclipse Soulfire', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 1.72, bladeSweep: 0.82, hasSoulLantern: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bone-Cleaver Polearm', values: { rarity: 'epic', accentColor: '#FF3B6B', shaftLength: 1.56, bladeSweep: 0.88, hasSoulLantern: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['spectral_reaper_hood', 'soul_lantern_prop', 'cursed_bone_shield', 'phantom_cloak_wings'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, wrapRibbonOnSurface,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeRecessedPanel, makeFaceted, makeSkinnedTube, makeVolumetricShellPair,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 1.42, 1.92, 1.68);
    const bladeSweep = clamp(options.bladeSweep, 0.60, 0.96, 0.78);
    const hasSoulLantern = options.hasSoulLantern !== undefined ? Boolean(options.hasSoulLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, bladeSweep, hasSoulLantern, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C2D0DE', spine: '#343C48', trim: '#8A96A8', bone: '#DDD6C2', shaft: '#3A2E2A', grip: '#4A3228', cloth: '#2C4E62', glow: '#00E5FF' },
        epic: { blade: '#BCC4DC', spine: '#2A2838', trim: '#745C96', bone: '#E2D8CE', shaft: '#322634', grip: '#42283A', cloth: '#542B68', glow: '#B266FF' },
        legendary: { blade: '#D4E0EC', spine: '#2B323C', trim: '#D4A24C', bone: '#E8DFCA', shaft: '#3D2B22', grip: '#543524', cloth: '#7A2438', glow: '#2EF2B8' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const upperLen = shaftLength * 0.56 * S;
    const lowerLen = shaftLength * 0.44 * S;
    const L = strictLayout({
        S,
        upperLen,
        lowerLen,
        headY: upperLen,
        pommelY: -lowerLen,
        offhandY: -0.34 * S,
        gripLen: 0.25 * S,
        rGrip: 0.024 * S,
        rShaftMid: 0.023 * S,
        rShaftTop: 0.032 * S,
        rShaftBot: 0.025 * S,
        rRivet: 0.011 * S,
        rCoreGem: 0.044 * S,
        bladeReach: bladeSweep * S,
        bladeThickX: 0.036 * S,
        spineThickX: 0.056 * S,
        collarThickX: 0.092 * S,
        collarH: 0.21 * S,
        collarD: 0.22 * S,
        bladeTipY: upperLen - 0.255 * S,
        bladeTipZ: bladeSweep * S + 0.015 * S
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matSpine = makeMat('mat_wpn_spine', 'metal_hardware', { color: pal.spine, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matTrim = makeMat('mat_wpn_trim', 'metal_hardware', { color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matBone = makeMat('mat_wpn_bone', 'secondary_trim', { color: pal.bone, roughness: 0.68, metalness: 0.02, microKind: 'horn_bone' });
    const matShaft = makeMat('mat_wpn_shaft', 'wood_natural', { color: pal.shaft, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', { color: pal.grip, roughness: 0.76, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_wpn_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matSoulCore = makeMat('mat_wpn_soul_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matSoulHalo = makeMat('mat_wpn_soul_halo', 'glass_clear', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        transparent: true, opacity: nightMode ? 0.34 : 0.22, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true,
        transparentLayer: 'outer'
    });
    registerMaterialEffect(matSoulCore, { pulseHz: 1.25, pulseAmpRange: [0.35, 1.45] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_spine) matByName.mat_wpn_spine.color.set(p.spine);
        if (matByName.mat_wpn_trim) matByName.mat_wpn_trim.color.set(p.trim);
        if (matByName.mat_wpn_cloth) matByName.mat_wpn_cloth.color.set(p.cloth);
        if (matByName.mat_wpn_soul_core) {
            matByName.mat_wpn_soul_core.color.set(g);
            setDayEmissive(matByName.mat_wpn_soul_core, g, 0.42);
            setNightEmissive(matByName.mat_wpn_soul_core, g, 1.55);
        }
        if (matByName.mat_wpn_soul_halo) {
            matByName.mat_wpn_soul_halo.color.set(g);
            matByName.mat_wpn_soul_halo.opacity = applied.nightMode ? 0.34 : 0.22;
            setDayEmissive(matByName.mat_wpn_soul_halo, g, 0.25);
            setNightEmissive(matByName.mat_wpn_soul_halo, g, 0.95);
        }
    });

    // Layer 4: Primary sculpted grip centered strictly at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matSoulCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Layer 1: Curved organic ebony shaft (upper & lower sections embedding cleanly into grip)
    const upperShaftGeo = makeTaperedTube([
        [0, 0.08 * S, 0],
        [0, 0.24 * S, 0],
        [0, L.headY * 0.56, -0.044 * S],
        [0, L.headY * 0.84, -0.022 * S],
        [0, L.headY + 0.03 * S, 0.014 * S]
    ], [L.rShaftMid, L.rShaftMid * 1.02, L.rShaftMid * 1.12, L.rShaftTop * 0.95, L.rShaftTop], 20, 12, { normalHint: [0, 0, 1] });
    const upperShaft = markNamedPart(makeMesh('scythe_shaft_upper', upperShaftGeo, matShaft));
    animGroup.add(upperShaft);
    upperShaftGeo.dispose();

    const lowerShaftGeo = makeTaperedTube([
        [0, -0.08 * S, 0],
        [0, L.offhandY + 0.09 * S, 0],
        [0, L.offhandY - 0.09 * S, 0],
        [0, L.pommelY * 0.78, 0.024 * S],
        [0, L.pommelY + 0.02 * S, 0]
    ], [L.rShaftMid, L.rShaftMid, L.rShaftMid * 1.04, L.rShaftBot, L.rShaftBot * 1.1], 18, 12, { normalHint: [0, 0, 1] });
    const lowerShaft = markNamedPart(makeMesh('scythe_shaft_lower', lowerShaftGeo, matShaft));
    animGroup.add(lowerShaft);
    lowerShaftGeo.dispose();

    // Offhand two-handed leather wrap + forged reinforcement collars around L.offhandY
    const offhandWrapGeo = wrapRibbonOnSurface(L.rShaftMid + 0.002 * S, L.offhandY - 0.095 * S, L.offhandY + 0.095 * S, {
        turns: 6.5, samples: 64, thickness: 0.008 * S, width: 0.024 * S, embed: 0.003 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('scythe_offhand_wrap', offhandWrapGeo, matGrip)));
    offhandWrapGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S], [L.rShaftMid * 1.24, -0.022 * S], [L.rShaftMid * 1.46, -0.008 * S],
        [L.rShaftMid * 1.46, 0.008 * S], [L.rShaftMid * 1.24, 0.022 * S], [0, 0.022 * S]
    ], 12), 0.12);
    for (const [idx, yPos] of [L.offhandY + 0.105 * S, L.offhandY - 0.105 * S, L.headY * 0.44].entries()) {
        const band = makeMesh(`scythe_shaft_band_${idx + 1}`, bandGeo, matTrim);
        band.position.set(0, yPos, idx === 2 ? -0.036 * S : 0);
        if (idx === 2) band.rotation.x = 0.09;
        animGroup.add(band);
    }
    bandGeo.dispose();

    // Heavy counterweight pommel + 4 flanged gothic fins
    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.145 * S], [0.016 * S, -0.115 * S], [0.044 * S, -0.048 * S],
        [0.052 * S, -0.012 * S], [0.042 * S, 0.028 * S], [0.034 * S, 0.055 * S], [0, 0.055 * S]
    ], 14), 0.14);
    const pommelMesh = markNamedPart(makeMesh('scythe_pommel', pommelGeo, matSpine));
    pommelMesh.position.set(0, L.pommelY, 0);
    animGroup.add(pommelMesh);
    pommelGeo.dispose();

    const pommelFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.018 * S, 0.035 * S], [0.064 * S, -0.008 * S], [0.056 * S, -0.056 * S], [0.014 * S, -0.105 * S]
    ], 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`scythe_pommel_fin_${i + 1}`, pommelFinGeo, matTrim);
        fin.position.set(0, L.pommelY, 0);
        fin.rotation.y = (i * Math.PI) * 0.5;
        animGroup.add(fin);
    }
    pommelFinGeo.dispose();

    // Layer 3: Oversized sculpted reaper collar housing + gothic crest + bone-horn cradle
    const collarMesh = markNamedPart(makeMesh('scythe_collar_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.collarThickX, L.collarH, L.collarD, 0.022 * S, 2, 2.45), 0.14), matSpine));
    collarMesh.position.set(0, L.headY + 0.03 * S, 0.015 * S);
    animGroup.add(collarMesh);

    const neckCrownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.12 * S, -0.02 * S], [0.13 * S, -0.01 * S], [0.16 * S, 0.08 * S],
        [0.06 * S, 0.165 * S], [-0.04 * S, 0.195 * S], [-0.14 * S, 0.11 * S]
    ], L.collarThickX * 0.72, 0.012 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.14);
    const neckCrown = markNamedPart(makeMesh('scythe_collar_crown', neckCrownGeo, matTrim));
    neckCrown.position.set(0, L.headY + 0.075 * S, 0.012 * S);
    animGroup.add(neckCrown);
    neckCrownGeo.dispose();

    // Recessed side cheek plates (+X / -X) with 256px skull-sigil canvas decal
    const cheekDecalMat = makeCanvasDecal('mat_wpn_sigil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.spine;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.48, w * 0.24, Math.PI * 0.2, Math.PI * 1.8);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.64, h * 0.48);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.lineTo(w * 0.36, h * 0.48);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.32 });

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cheekGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.024 * S, 0.135 * S, 0.145 * S, 0.016 * S, 0.008 * S, 0.004 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        }), 0.10);
        const cheek = makeMesh(`scythe_collar_cheek_${tag}`, cheekGeo, matTrim);
        cheek.position.set(sx * (L.collarThickX * 0.5 + 0.006 * S), L.headY + 0.03 * S, 0.015 * S);
        animGroup.add(cheek);
        cheekGeo.dispose();

        mountSurfaceDecal(`scythe_collar_sigil_${tag}`, cheek, cheekDecalMat, [0.088 * S, 0.088 * S], {
            face: sx > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // Curved bone-horn cheek guards flanking the collar
        const hornGeo = makeTaperedTube([
            [sx * (L.collarThickX * 0.36), L.headY - 0.01 * S, -0.02 * S],
            [sx * (L.collarThickX * 0.72), L.headY + 0.09 * S, -0.045 * S],
            [sx * (L.collarThickX * 0.88), L.headY + 0.22 * S, 0.02 * S],
            [sx * (L.collarThickX * 0.58), L.headY + 0.30 * S, 0.095 * S]
        ], [0.024 * S, 0.022 * S, 0.015 * S, 0.006 * S], 14, 10, { normalHint: [0, 0, 1] });
        animGroup.add(markNamedPart(makeMesh(`scythe_bone_horn_${tag}`, hornGeo, matBone)));
        hornGeo.dispose();
    }

    // Back-spur counter-blade (-Z) for balanced Big-Medium-Small silhouette
    const spurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.02 * S, 0.04 * S], [-0.08 * S, 0.085 * S], [-0.21 * S, 0.065 * S],
        [-0.28 * S, -0.015 * S], [-0.24 * S, -0.032 * S], [-0.15 * S, 0.005 * S], [0.02 * S, -0.045 * S]
    ], L.bladeThickX * 1.15, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const spurMesh = markNamedPart(makeMesh('scythe_back_spur', spurGeo, matBlade));
    spurMesh.position.set(0, L.headY + 0.055 * S, -0.04 * S);
    animGroup.add(spurMesh);
    spurGeo.dispose();

    // Layer 2: Swept chunky crescent reaper blade (+Z cutting arc, X spine thickness)
    const bw = L.bladeReach;
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.04 * S, -0.045 * S],
        [bw * 0.18, -0.022 * S],
        [bw * 0.44, 0.018 * S],
        [bw * 0.68, -0.018 * S],
        [bw * 0.86, -0.115 * S],
        [bw * 0.96, -0.235 * S],
        [bw * 1.00, -0.255 * S],
        [bw * 1.02, -0.212 * S],
        [bw * 0.94, -0.042 * S],
        [bw * 0.78, 0.108 * S],
        [bw * 0.54, 0.188 * S],
        [bw * 0.26, 0.188 * S],
        [bw * 0.04, 0.138 * S],
        [-0.04 * S, 0.075 * S]
    ], L.bladeThickX, 0.014 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2, bevelHighlight: 0.16 }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('scythe_crescent_blade', bladeGeo, matBlade));
    bladeMesh.position.set(0, L.headY + 0.055 * S, 0.015 * S);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    // Forged dark-iron dorsal spine reinforcing the upper arch of the crescent blade
    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.05 * S, 0.032 * S],
        [bw * 0.24, 0.125 * S],
        [bw * 0.52, 0.132 * S],
        [bw * 0.74, 0.060 * S],
        [bw * 0.78, 0.098 * S],
        [bw * 0.55, 0.208 * S],
        [bw * 0.25, 0.208 * S],
        [bw * 0.02, 0.158 * S],
        [-0.05 * S, 0.095 * S]
    ], L.spineThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const spineMesh = markNamedPart(makeMesh('scythe_blade_spine', spineGeo, matSpine));
    spineMesh.position.set(0, L.headY + 0.055 * S, 0.015 * S);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    // Localized spectral rune fuller inlays (cleanly stepped proud of blade X faces, <= 10% emissive budget)
    if (roleProfile.enableEnergyCore) {
        const runeArcGeo = makeTaperedTube([
            [0, L.headY + 0.145 * S, 0.10 * S],
            [0, L.headY + 0.180 * S, bw * 0.34],
            [0, L.headY + 0.165 * S, bw * 0.58],
            [0, L.headY + 0.085 * S, bw * 0.76]
        ], [0.008 * S, 0.011 * S, 0.010 * S, 0.005 * S], 16, 8, { profile: 'ribbon', aspect: 0.45, normalHint: [1, 0, 0] });
        for (const sx of [-1, 1]) {
            const rune = makeMesh(`scythe_blade_rune_${sx > 0 ? 'l' : 'r'}`, runeArcGeo, matSoulCore, false);
            rune.position.x = sx * (L.bladeThickX * 0.5 + 0.005 * S);
            animGroup.add(rune);
        }
        runeArcGeo.dispose();
    }

    // Chunky 1.8x domed rivets along the dorsal spine and collar
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const spineRivets = [
        [0.16 * bw, 0.168 * S],
        [0.38 * bw, 0.178 * S],
        [0.58 * bw, 0.155 * S]
    ];
    for (const [idx, [rz, ry]] of spineRivets.entries()) {
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`scythe_spine_rivet_${idx + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matTrim);
            riv.position.set(sx * (L.spineThickX * 0.5 + 0.003 * S), L.headY + 0.055 * S + ry, 0.015 * S + rz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // Layer 5A: Kinetic energy core cradled atop the reaper collar (`core_pivot` + orbital rune ring)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headY + 0.25 * S, 0.025 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.1 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCoreGem, 0)));
    const corePair = makeVolumetricShellPair('scythe_soul_core', coreGemGeo, matSoulCore, matSoulHalo, {
        coreScale: 0.82, gltfSafeOpaqueCore: true
    });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(corePair.group);
    coreGemGeo.dispose();

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', corePivot, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: -24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const orbitRingGeo = new THREE.TorusGeometry(L.rCoreGem * 1.48, 0.006 * S, 8, 20);
    const orbitRing = makeMesh('scythe_core_ring', orbitRingGeo, matTrim, false);
    orbitRing.userData.allowFloat = true;
    ringPivot.add(orbitRing);
    orbitRingGeo.dispose();

    // Layer 5B: Optional Hanging Soul Lantern (`hasSoulLantern` structural knob)
    if (hasSoulLantern) {
        const hookY = L.headY - 0.025 * S;
        const hookZ = 0.16 * S;
        const hookGeo = makeTaperedTube([
            [0, hookY + 0.06 * S, hookZ - 0.08 * S],
            [0, hookY + 0.03 * S, hookZ],
            [0, hookY - 0.015 * S, hookZ + 0.01 * S]
        ], [0.016 * S, 0.012 * S, 0.009 * S], 10, 8, { normalHint: [1, 0, 0] });
        animGroup.add(markNamedPart(makeMesh('scythe_lantern_hook', hookGeo, matSpine)));
        hookGeo.dispose();

        const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', animGroup, [0, hookY - 0.018 * S, hookZ + 0.01 * S], {
            role: 'pendulum_hinge', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-30, 30], z: [-30, 30] },
            idleMotion: { swayAmpDeg: 5, swayHz: 0.7 }
        }));

        const chainGeo = new THREE.TorusGeometry(0.015 * S, 0.0045 * S, 6, 12);
        const link1 = makeMesh('lantern_chain_1', chainGeo, matTrim);
        link1.position.set(0, -0.010 * S, 0);
        lanternPivot.add(link1);
        const link2 = makeMesh('lantern_chain_2', chainGeo, matTrim);
        link2.position.set(0, -0.032 * S, 0);
        link2.rotation.y = Math.PI * 0.5;
        lanternPivot.add(link2);
        chainGeo.dispose();

        const capTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.025 * S], [0.022 * S, 0.015 * S], [0.056 * S, -0.018 * S], [0.048 * S, -0.032 * S], [0, -0.032 * S]
        ], 8), 0.12);
        const capTop = makeMesh('lantern_cap_top', capTopGeo, matSpine);
        capTop.position.set(0, -0.062 * S, 0);
        lanternPivot.add(capTop);
        capTopGeo.dispose();

        const capBotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.035 * S], [0.014 * S, -0.016 * S], [0.046 * S, 0.008 * S], [0.052 * S, 0.022 * S], [0, 0.022 * S]
        ], 8), 0.12);
        const capBot = makeMesh('lantern_cap_bot', capBotGeo, matSpine);
        capBot.position.set(0, -0.195 * S, 0);
        lanternPivot.add(capBot);
        capBotGeo.dispose();

        const ribGeo = makeTaperedTube([
            [0.040 * S, -0.088 * S, 0],
            [0.054 * S, -0.135 * S, 0],
            [0.040 * S, -0.180 * S, 0]
        ], [0.006 * S, 0.007 * S, 0.006 * S], 8, 6, { normalHint: [0, 0, 1] });
        for (let i = 0; i < 4; i++) {
            const rib = makeMesh(`lantern_cage_rib_${i + 1}`, ribGeo, matTrim);
            rib.rotation.y = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            lanternPivot.add(rib);
        }
        ribGeo.dispose();

        const lanternCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0));
        const lanternCore = makeMesh('lantern_soul_ember', lanternCoreGeo, matSoulCore, false);
        lanternCore.position.set(0, -0.135 * S, 0);
        lanternCore.userData.allowFloat = true;
        lanternPivot.add(lanternCore);
        lanternCoreGeo.dispose();
    }

    // Layer 5C: Skinned tattered reaper shroud ribbon hanging from pommel ring (<= 0.16 m)
    const pommelRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const pommelRing = makeMesh('scythe_pommel_ring', pommelRingGeo, matTrim);
    pommelRing.position.set(0, L.pommelY - 0.148 * S, 0);
    animGroup.add(pommelRing);
    pommelRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.pommelY - 0.154 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('scythe_shroud_ribbon', [
        [0, 0, 0], [0.008 * S, -0.068 * S, -0.012 * S], [0.016 * S, -0.142 * S, -0.018 * S]
    ], [0.018 * S, 0.026 * S, 0.008 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // Standard handheld_showcase sockets & analytical colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.bladeTipY, L.bladeTipZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider([upperShaft, lowerShaft, pommelMesh, collarMesh], {
        name: 'col_scythe_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment'
    });
    addCollider({
        name: 'col_scythe_blade', type: 'box', parentNode: animGroup,
        center: [0, L.headY + 0.02 * S, L.bladeReach * 0.45],
        halfExtents: [L.collarThickX * 0.65, 0.24 * S, L.bladeReach * 0.58],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}