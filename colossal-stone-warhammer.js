// Asset: colossal_stone_warhammer | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'colossal_stone_warhammer',
    name: 'Colossal Stone Warhammer',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'hammer', 'warhammer', 'stone', 'dwarf', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        headMass: { type: 'number', group: 'proportion', default: 0.32, min: 0.24, max: 0.40, step: 0.04 },
        shaftLength: { type: 'number', group: 'proportion', default: 0.85, min: 0.70, max: 1.05, step: 0.05 },
        hasRunicGlow: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Veteran Runesmith Maul', values: { rarity: 'legendary', accentColor: '', headMass: 0.32, shaftLength: 0.85, hasRunicGlow: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Dwarven Forge Mallet', values: { rarity: 'rare', accentColor: '', headMass: 0.24, shaftLength: 0.70, hasRunicGlow: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Colossal Titan Breaker', values: { rarity: 'legendary', accentColor: '', headMass: 0.40, shaftLength: 1.05, hasRunicGlow: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Magma-Core Shatterer', values: { rarity: 'epic', accentColor: '#FF6B00', headMass: 0.34, shaftLength: 0.85, hasRunicGlow: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Obsidian Dread-Hammer', values: { rarity: 'epic', accentColor: '#FF3B6B', headMass: 0.38, shaftLength: 0.75, hasRunicGlow: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['dwarven_runeshield', 'magma_forged_anvil', 'deepstone_golem', 'loot_ore_node'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const headMass = clamp(options.headMass, 0.24, 0.40, 0.32);
    const shaftLength = clamp(options.shaftLength, 0.70, 1.05, 0.85);
    const hasRunicGlow = options.hasRunicGlow !== undefined ? Boolean(options.hasRunicGlow) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, headMass, shaftLength, hasRunicGlow, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { stone: '#5A626E', metal: '#8E99A8', core: '#1E232B', grip: '#503D30', rune: '#56A846', glow: '#56A846' },
        epic: { stone: '#3A3F47', metal: '#C49C54', core: '#15191E', grip: '#3A2838', rune: '#FF3B6B', glow: '#FF3B6B' },
        legendary: { stone: '#2B2F36', metal: '#D4A24C', core: '#121518', grip: '#5A3A22', rune: '#FF6B00', glow: '#FF6B00' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        shaftLen: shaftLength * S,
        gripLen: 0.32 * S,
        gripR: 0.026 * S,
        headW: headMass * 1.5 * S,
        headH: headMass * 1.1 * S,
        headD: headMass * 1.1 * S,
        pommelR: 0.046 * S
    });

    const matStone = makeMat('mat_wpn_stone', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.02 });
    const matMetal = makeMat('mat_wpn_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', { color: pal.core, roughness: 0.38, metalness: 0.52 });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.02, microKind: 'leather' });
    const matRune = makeMat('mat_wpn_rune', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_stone) matByName.mat_wpn_stone.color.set(p.stone);
        if (matByName.mat_wpn_metal) matByName.mat_wpn_metal.color.set(p.metal);
        if (matByName.mat_wpn_rune) {
            matByName.mat_wpn_rune.color.set(g);
            setDayEmissive(matByName.mat_wpn_rune, g, 0.25);
            setNightEmissive(matByName.mat_wpn_rune, g, 1.5);
        }
    });

    // 1. Shaft and Ergonomic Grip
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matMetal, gem: matRune }, {
        scale: S, length: L.gripLen, radius: L.gripR, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Wooden shaft extension above the grip
    const extensionLen = L.shaftLen - L.gripLen;
    if (extensionLen > 0.05 * S) {
        const extGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripR * 1.7, extensionLen, L.gripR * 1.7, 0.008 * S, 2, 2.5));
        const shaftExt = markNamedPart(makeMesh('weapon_shaft_extension', extGeo, matCore));
        shaftExt.position.set(0, L.gripLen * 0.5 + extensionLen * 0.5, 0);
        animGroup.add(shaftExt);
        extGeo.dispose();
    }

    const headY = L.shaftLen * 0.5 + 0.04 * S;

    // 2. Colossal Stone Hammer Head (Megalithic asymmetric structure with cracks and bevels)
    const stoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.headW * 0.5, -L.headH * 0.35],
        [-L.headW * 0.42, -L.headH * 0.5],
        [L.headW * 0.42, -L.headH * 0.5],
        [L.headW * 0.5, -L.headH * 0.35],
        [L.headW * 0.46, L.headH * 0.4],
        [L.headW * 0.2, L.headH * 0.5],
        [-L.headW * 0.2, L.headH * 0.5],
        [-L.headW * 0.46, L.headH * 0.4]
    ], L.headD, 0.016 * S, { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2 }), 0.16);

    const stoneHead = markNamedPart(makeMesh('weapon_stone_head', stoneGeo, matStone));
    stoneHead.position.set(0, headY, 0);
    animGroup.add(stoneHead);
    stoneGeo.dispose();

    // 3. Reinforced Heavy Metallic Bands, Rings, and Corner Caps
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.18, L.headH * 1.08, L.headD * 1.04, 0.012 * S, 2, 2.5));
    const metalBandVert = markNamedPart(makeMesh('weapon_metal_band_v', bandGeo, matMetal));
    metalBandVert.position.set(0, headY, 0);
    animGroup.add(metalBandVert);
    bandGeo.dispose();

    const bandHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 1.04, L.headH * 0.22, L.headD * 1.03, 0.012 * S, 2, 2.5));
    const metalBandHoriz = markNamedPart(makeMesh('weapon_metal_band_h', bandHGeo, matMetal));
    metalBandHoriz.position.set(0, headY, 0);
    animGroup.add(metalBandHoriz);
    bandHGeo.dispose();

    // Heavy iron rivets at the corner of bands
    const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    const rivetOffsetsX = [-L.headW * 0.42, L.headW * 0.42];
    const rivetOffsetsY = [-L.headH * 0.38, L.headH * 0.38];
    for (const rx of rivetOffsetsX) {
        for (const ry of rivetOffsetsY) {
            const rivF = makeMesh(`rivet_f_${rx > 0 ? 'r' : 'l'}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matMetal);
            rivF.position.set(rx, headY + ry, L.headD * 0.46);
            animGroup.add(rivF);

            const rivB = makeMesh(`rivet_b_${rx > 0 ? 'r' : 'l'}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matMetal);
            rivB.position.set(rx, headY + ry, -L.headD * 0.46);
            animGroup.add(rivB);
        }
    }
    rivetGeo.dispose();

    // 4. Runic Decal Decore on the Front Flat Surface
    const runeDecalMat = makeCanvasDecal('mat_wpn_rune_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(15, 15, w - 30, h - 30);
        ctx2d.fillStyle = glowHex;
        ctx2d.shadowColor = glowHex;
        ctx2d.shadowBlur = 15;
        // Draw Dwarven Rune symbol
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.2);
        ctx2d.lineTo(w * 0.25, h * 0.5);
        ctx2d.lineTo(w * 0.75, h * 0.5);
        ctx2d.closePath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.8);
        ctx2d.moveTo(w * 0.3, h * 0.8);
        ctx2d.lineTo(w * 0.7, h * 0.8);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.20, metalness: 0.15 });

    if (hasRunicGlow) {
        mountSurfaceDecal('rune_emblem_f', stoneHead, runeDecalMat, [L.headW * 0.35, L.headH * 0.35], {
            face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
        });
        mountSurfaceDecal('rune_emblem_b', stoneHead, runeDecalMat, [L.headW * 0.35, L.headH * 0.35], {
            face: '-z', surfaceOffset: 0.005 * S, parent: animGroup
        });
    }

    // 5. Energetic Core Gem / Fire Forge Valve inside Core Pivot
    if (roleProfile.enableEnergyCore) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, headY + L.headH * 0.54, 0], {
            role: 'energy_core', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 1.0 }
        }));
        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
        corePivot.add(makeMesh('weapon_core_gem', gemGeo, matRune, false));
        gemGeo.dispose();
    }

    // Sockets & Colliders setup
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -L.gripLen * 0.32, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [L.headW * 0.42, headY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_warhammer_head', type: 'box', size: [L.headW, L.headH, L.headD], offset: [0, headY, 0], layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}