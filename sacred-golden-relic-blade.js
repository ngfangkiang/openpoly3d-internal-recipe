// Asset: sacred_golden_relic_blade | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | RigClass: handheld_showcase | Shading: hybrid
// A divine relic blade forged in sacred gold, possessing an energy-reactive core and cultural engravings.

export const meta = {
    id: 'sacred_golden_relic_blade',
    name: 'Sacred Golden Relic Blade',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.60, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core', 'relic_power'],
    sceneTags: ['weapon', 'sword', 'relic', 'divine', 'gold', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.90, min: 0.70, max: 1.10, step: 0.05 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.44, step: 0.04 },
        hasRelicRibbons: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sacred Golden Relic', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.90, guardWidth: 0.36, hasRelicRibbons: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Relic Shortsword', values: { rarity: 'rare', accentColor: '', bladeLength: 0.70, guardWidth: 0.28, hasRelicRibbons: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Celestial Greatsword', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.10, guardWidth: 0.44, hasRelicRibbons: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Glow Relic Nightblade', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.95, guardWidth: 0.36, hasRelicRibbons: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Golden Bastard', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.85, guardWidth: 0.40, hasRelicRibbons: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['sacred_relic_chest', 'golden_relic_shield', 'sacred_relic_altar', 'vinyl_relic_guardian'],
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
    const bladeLength = clamp(options.bladeLength, 0.70, 1.10, 0.90);
    const guardWidth = clamp(options.guardWidth, 0.28, 0.44, 0.36);
    const hasRelicRibbons = options.hasRelicRibbons !== undefined ? Boolean(options.hasRelicRibbons) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasRelicRibbons, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    // Golden Palette Configurations
    const PALETTES = {
        rare: { blade: '#E2C285', guard: '#9C6B3F', core: '#3A414A', grip: '#5A3A22', tassel: '#EEF5FB', glow: '#FF9E2C' },
        epic: { blade: '#EBD2A0', guard: '#D4A24C', core: '#2E333B', grip: '#4A3222', tassel: '#C93B4B', glow: '#00E5FF' },
        legendary: { blade: '#F5E2B3', guard: '#D4A24C', core: '#232732', grip: '#3A2212', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, gripLen: 0.25 * S, gripR: 0.024 * S,
        guardW: guardWidth * S, guardH: 0.10 * S, guardThickX: 0.07 * S,
        bladeLen: bladeLength * S, bladeWBase: 0.14 * S, bladeWShoulder: 0.16 * S, bladeThickX: 0.05 * S
    });

    const matBlade = makeMat('mat_relic_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matGuard = makeMat('mat_relic_guard', 'metal_hardware', { color: pal.guard, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matCore = makeMat('mat_relic_core', 'metal_hardware', { color: pal.core, roughness: 0.35, metalness: 0.50, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_relic_grip', 'secondary_trim', { color: pal.grip, roughness: 0.70, metalness: 0.05, microKind: 'leather' });
    const matTassel = makeMat('mat_relic_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_relic_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_relic_blade) matByName.mat_relic_blade.color.set(p.blade);
        if (matByName.mat_relic_guard) matByName.mat_relic_guard.color.set(p.guard);
        if (matByName.mat_relic_tassel) matByName.mat_relic_tassel.color.set(p.tassel);
        if (matByName.mat_relic_gem) {
            matByName.mat_relic_gem.color.set(g);
            setDayEmissive(matByName.mat_relic_gem, g, 0.40);
            setNightEmissive(matByName.mat_relic_gem, g, 1.50);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.gripR, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const guardY = gripRes.topY + 0.025 * S;
    const hw = L.guardW * 0.5;

    // Wing-shaped sacred crossguard
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.03 * S], [-hw * 0.55, -0.02 * S], [0, -0.04 * S],
        [hw * 0.55, -0.02 * S], [hw, 0.03 * S], [hw * 0.80, 0.06 * S],
        [hw * 0.30, 0.04 * S], [0, 0.06 * S], [-hw * 0.30, 0.04 * S], [-hw * 0.80, 0.06 * S]
    ], L.guardThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.15);
    const guardMesh = markNamedPart(makeMesh('relic_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.85, 0.12 * S, L.bladeWBase * 1.10, 0.015 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('relic_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.07 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    // Sacred gold geometric motifs on ricasso sides
    const motifDecal = makeCanvasDecal('mat_relic_motif', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.blade;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(15, 15, w - 30, h - 30);
        
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.22, 0, Math.PI * 2);
        ctx2d.closePath();
        ctx2d.fill();

        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.1);
        ctx2d.lineTo(w * 0.9, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.9);
        ctx2d.lineTo(w * 0.1, h * 0.5);
        ctx2d.closePath();
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.40 });
    mountSurfaceDecal('relic_ricasso_motif', ricasso, motifDecal, [0.075 * S, 0.075 * S], { face: '+x', surfaceOffset: 0.005 * S, parent: animGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('relic_core_pivot', animGroup, [0, guardY + 0.005 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
    corePivot.add(makeMesh('relic_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // Sculpted hero blade with runic energy carvings
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore
    });
    bladeRes.group.position.set(0, guardY + 0.085 * S, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    if (hasRelicRibbons) {
        const ringGeo = new THREE.TorusGeometry(0.024 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('relic_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('relic_tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('relic_ribbon', [
            [0, 0, 0], [0.006 * S, -0.08 * S, -0.012 * S], [0.012 * S, -0.16 * S, -0.018 * S]
        ], [0.015 * S, 0.022 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'ribbon', parent: tasselPivot, profile: 'ribbon', aspect: 0.20
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.10 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, guardY + 0.085 * S + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_relic_blade', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}