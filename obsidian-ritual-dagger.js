// Asset: obsidian_ritual_dagger | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: A stylized, high-fidelity obsidian sacrificial dagger with runic serrated edges, a gold-clasped pommel, and an inner glowing magical core.

export const meta = {
    id: 'obsidian_ritual_dagger',
    name: 'Obsidian Ritual Dagger',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'one_handed', 'energy_core'],
    sceneTags: ['weapon', 'dagger', 'obsidian', 'ritual', 'cultist', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 32, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.42, min: 0.32, max: 0.52, step: 0.04 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.24, step: 0.02 },
        hasRunicSerrations: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Doomsday Sacrificial Blade', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.42, guardWidth: 0.18, hasRunicSerrations: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Initiate Cultist Shiv', values: { rarity: 'rare', accentColor: '', bladeLength: 0.32, guardWidth: 0.14, hasRunicSerrations: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Abyssal Overlord Kris', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.52, guardWidth: 0.24, hasRunicSerrations: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Sanguine Eclipse Stiletto', values: { rarity: 'epic', accentColor: '#FF3B6B', bladeLength: 0.46, guardWidth: 0.18, hasRunicSerrations: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Shattered Obsidian Spike', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.38, guardWidth: 0.20, hasRunicSerrations: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cultist_hooded_vinyl', 'ritual_sacrificial_altar', 'unholy_relic_chest', 'shadow_bolt_projectile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.32, 0.52, 0.42);
    const guardWidth = clamp(options.guardWidth, 0.14, 0.24, 0.18);
    const hasRunicSerrations = options.hasRunicSerrations !== undefined ? Boolean(options.hasRunicSerrations) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasRunicSerrations, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    // Palette Configuration: Obsidian bases (pitch blacks/deep purples) with vibrant ritual colors
    const PALETTES = {
        rare: { blade: '#1F232B', guard: '#5C6370', core: '#282C34', grip: '#3E4451', tassel: '#4B5263', glow: '#5C6370' },
        epic: { blade: '#18122B', guard: '#635985', core: '#393053', grip: '#443C68', tassel: '#865DFF', glow: '#865DFF' },
        legendary: { blade: '#0F0E17', guard: '#D4A24C', core: '#1F1E26', grip: '#322F3D', tassel: '#FF3B6B', glow: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, gripLen: 0.18 * S, gripR: 0.018 * S,
        guardW: guardWidth * S, guardH: 0.052 * S, guardThickX: 0.046 * S,
        bladeLen: bladeLength * S, bladeWBase: 0.082 * S, bladeWShoulder: 0.098 * S, bladeThickX: 0.028 * S
    });

    const matBlade = makeMat('mat_wpn_blade', 'stone_mineral', { color: pal.blade, roughness: 0.12, metalness: 0.08 }); // Shiny volcanic glass texture
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', { color: pal.guard, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.90 });
    const matCore = makeMat('mat_wpn_core', 'secondary_trim', { color: pal.core, roughness: 0.42, metalness: 0.15 });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', { color: pal.grip, roughness: 0.78, metalness: 0.02, microKind: 'leather' });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.01, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_guard) matByName.mat_wpn_guard.color.set(p.guard);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.45);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.65);
        }
    });

    // 1. Grip Build
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.gripR, wrapStyle: 'diamond_braid'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Winged Ritual Guard
    const guardY = gripRes.topY + 0.016 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.012 * S], [-hw * 0.5, -0.018 * S], [0, -0.026 * S],
        [hw * 0.5, -0.018 * S], [hw, 0.012 * S], [hw * 0.72, 0.032 * S],
        [0, 0.018 * S], [-hw * 0.72, 0.032 * S]
    ], L.guardThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.12);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    // 3. Obsidian Blade Collar (Ricasso)
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.82, 0.062 * S, L.bladeWBase * 1.15, 0.008 * S, 2, 2.5));
    const collar = markNamedPart(makeMesh('weapon_collar', collarGeo, matCore));
    collar.position.set(0, guardY + 0.032 * S, 0);
    animGroup.add(collar);
    collarGeo.dispose();

    // 4. Gold Clasp & Rivets
    const rivetGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const clasp = makeMesh(`collar_clasp_${sz > 0 ? 'f' : 'b'}`, bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.62, 0.026 * S, 0.024 * S, 0.006 * S, 2, 2.5)), matGuard);
        clasp.position.set(0, guardY + 0.018 * S, sz * (hw - 0.008 * S));
        animGroup.add(clasp);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matGuard);
            riv.position.set(sx * (L.guardThickX * 0.45), guardY + 0.004 * S, sz * (hw * 0.62));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 5. Runes decal on the Blade Collar
    const runeDecalMat = makeCanvasDecal('mat_wpn_runes', (ctx, w, h) => {
        ctx.fillStyle = pal.core;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = glowHex;
        ctx.shadowColor = glowHex;
        ctx.shadowBlur = 10;
        
        // Drawing an arcane triangular ritual symbol
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.2);
        ctx.lineTo(w * 0.8, h * 0.75);
        ctx.lineTo(w * 0.2, h * 0.75);
        ctx.closePath();
        ctx.lineWidth = 12;
        ctx.strokeStyle = glowHex;
        ctx.stroke();

        ctx.font = 'bold 36px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('ᛉ', w * 0.5, h * 0.62);
    }, { width: 256, height: 256, roughness: 0.15, metalness: 0.10 });
    mountSurfaceDecal('collar_rune_sigil', collar, runeDecalMat, [0.038 * S, 0.038 * S], { face: '+x', surfaceOffset: 0.004 * S, parent: animGroup });

    // 6. Floating Sacrificial Heart Gem (Core)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 1.2 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    corePivot.add(makeMesh('weapon_core_gem', coreGemGeo, matGem, false));
    coreGemGeo.dispose();

    // 7. Hero Obsidian Blade
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore || hasRunicSerrations
    });
    bladeRes.group.position.set(0, guardY + 0.042 * S, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    // 8. Tassel Chain (Sacrificial Ribbon)
    const ringGeo = new THREE.TorusGeometry(0.012 * S, 0.003 * S, 6, 12);
    const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.006 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.010 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const tassel = makeSkinnedTube('weapon_tassel', [
        [0, 0, 0], [0.004 * S, -0.04 * S, -0.006 * S], [0.008 * S, -0.09 * S, -0.010 * S]
    ], [0.010 * S, 0.014 * S, 0.004 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.18
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-30, 30], z: [-30, 30] } });
    }

    // Equipment Sockets and Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, guardY + 0.042 * S + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}