// Asset: crossed_broadswords | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Description: Two heavy knightly broadswords crossed in an 'X' heraldic shield arrangement.
// Archetype: handheld_weapon | Rig: handheld_showcase | Shading: hybrid

export const meta = {
    id: 'crossed_broadswords',
    name: 'Crossed Broadswords',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'broadsword', 'heraldry', 'medieval', 'knight', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.85, min: 0.65, max: 1.05, step: 0.05 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.32, min: 0.24, max: 0.40, step: 0.04 },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        crossAngle: { type: 'number', group: 'structure', default: 45, min: 30, max: 60, step: 5 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Cross', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.85, guardWidth: 0.32, hasPommelTassel: true, crossAngle: 45, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Gladiator Cross', values: { rarity: 'rare', accentColor: '', bladeLength: 0.65, guardWidth: 0.24, hasPommelTassel: false, crossAngle: 35, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Royal Cross', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.05, guardWidth: 0.40, hasPommelTassel: true, crossAngle: 55, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Voidcrossed Blades', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.90, guardWidth: 0.32, hasPommelTassel: true, crossAngle: 45, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Citadel Guard', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.75, guardWidth: 0.36, hasPommelTassel: false, crossAngle: 40, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'aegis_kite_shield', 'golden_vinyl_ranger', 'stylized_treasure_chest'],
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
    const bladeLength = clamp(options.bladeLength, 0.65, 1.05, 0.85);
    const guardWidth = clamp(options.guardWidth, 0.24, 0.40, 0.32);
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const crossAngle = clamp(options.crossAngle, 30, 60, 45);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.20, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasPommelTassel, crossAngle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C4D0DC', guard: '#8E99A8', core: '#2E3440', grip: '#4A3222', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#B8C4D8', guard: '#5A4A78', core: '#232732', grip: '#3A2838', tassel: '#A371F7', glow: '#A371F7' },
        legendary: { blade: '#DCE4EC', guard: '#D4A24C', core: '#2C313A', grip: '#5A3A22', tassel: '#C93B4B', glow: '#F2A93B' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.24 * S,
        gripR: 0.024 * S,
        guardW: guardWidth * S,
        guardH: 0.090 * S,
        guardThickX: 0.062 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.135 * S,
        bladeWShoulder: 0.160 * S,
        bladeThickX: 0.048 * S
    });

    // Material allocations conforming to standard system slots
    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', { color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', { color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_guard) matByName.mat_wpn_guard.color.set(p.guard);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.35);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.45);
        }
    });

    // Helper function to build a single complete sword node group aligned locally
    function buildSingleSword(namePrefix, angleSign) {
        const swordGroup = new THREE.Group();
        swordGroup.name = `${namePrefix}_assembly`;

        // 1. Grip & Pommel
        const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
            scale: S, length: L.gripLen, radius: L.gripR, wrapStyle: 'leather_spiral'
        });
        swordGroup.add(markNamedPart(gripRes.group));

        // 2. Guard
        const guardY = gripRes.topY + 0.024 * S;
        const hw = L.guardW * 0.5;
        const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-hw, 0.026 * S], [-hw * 0.60, -0.026 * S], [0, -0.040 * S],
            [hw * 0.60, -0.026 * S], [hw, 0.026 * S], [hw * 0.85, 0.052 * S],
            [hw * 0.30, 0.034 * S], [0, 0.054 * S], [-hw * 0.30, 0.034 * S], [-hw * 0.85, 0.052 * S]
        ], L.guardThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
        
        const guardMesh = markNamedPart(makeMesh(`${namePrefix}_crossguard`, guardGeo, matGuard));
        guardMesh.position.set(0, guardY, 0);
        swordGroup.add(guardMesh);
        guardGeo.dispose();

        // 3. Ricasso & Decorative Emblem
        const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.86, 0.10 * S, L.bladeWBase * 1.10, 0.012 * S, 2, 2.5));
        const ricasso = markNamedPart(makeMesh(`${namePrefix}_ricasso`, ricassoGeo, matCore));
        ricasso.position.set(0, guardY + 0.064 * S, 0);
        swordGroup.add(ricasso);
        ricassoGeo.dispose();

        const crestMat = makeCanvasDecal(`mat_wpn_crest_${namePrefix}`, (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.core;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.guard;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.16);
            ctx2d.lineTo(w * 0.82, h * 0.5);
            ctx2d.lineTo(w * 0.5, h * 0.84);
            ctx2d.lineTo(w * 0.18, h * 0.5);
            ctx2d.closePath();
            ctx2d.fill();
        }, { width: 256, height: 256, roughness: 0.28, metalness: 0.30 });
        
        mountSurfaceDecal(`${namePrefix}_ricasso_crest`, ricasso, crestMat, [0.068 * S, 0.068 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: swordGroup });

        // 4. Core Pivot Energy Gem
        const corePivot = markNamedPart(mountPivotAtLocal(`${namePrefix}_core_pivot`, swordGroup, [0, guardY + 0.006 * S, 0], {
            role: 'energy_core', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 16 * angleSign, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
        corePivot.add(makeMesh(`${namePrefix}_core_gem`, gemGeo, matGem, false));
        gemGeo.dispose();

        // 5. Blade
        const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
            scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
            thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore
        });
        bladeRes.group.position.set(0, guardY + 0.075 * S, 0);
        swordGroup.add(markNamedPart(bladeRes.group));

        // 6. Skinned Pommel Tassel
        if (hasPommelTassel) {
            const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.005 * S, 6, 12);
            const pommelRing = makeMesh(`${namePrefix}_pommel_ring`, ringGeo, matGuard);
            pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
            swordGroup.add(pommelRing);
            ringGeo.dispose();

            const tasselPivot = markNamedPart(makeBonePivot(`${namePrefix}_tassel_pivot`, swordGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
            }));
            const tassel = makeSkinnedTube(`${namePrefix}_tassel`, [
                [0, 0, 0], [0.006 * S, -0.065 * S, -0.008 * S], [0.012 * S, -0.135 * S, -0.014 * S]
            ], [0.014 * S, 0.022 * S, 0.008 * S], matTassel, {
                boneCount: 3, bonePrefix: `${namePrefix}_tassel`, parent: tasselPivot, profile: 'ribbon', aspect: 0.22
            });
            for (const b of tassel.bones) {
                registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
            }
        }

        return swordGroup;
    }

    const radAngle = (crossAngle * Math.PI) / 180;

    // Sword A: Tilted Left (positive rotation around Z, offset slightly on X to avoid blade intersection)
    const swordA = buildSingleSword('sword_a', 1);
    const offsetA = makeOffsetGroup(animGroup, 'sword_a_offset', { rot: [0, 0, radAngle], pos: [-0.012 * S, 0, 0.016 * S] });
    offsetA.add(swordA);

    // Sword B: Tilted Right (negative rotation around Z, offset slightly back on X to interlock depth)
    const swordB = buildSingleSword('sword_b', -1);
    const offsetB = makeOffsetGroup(animGroup, 'sword_b_offset', { rot: [0, 0, -radAngle], pos: [0.012 * S, 0, -0.016 * S] });
    offsetB.add(swordB);

    // Common sockets mapping both melee grip centers and VFX output channels
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.080 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx_a', offsetA, [0, 0.75 * S + L.bladeLen, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('tip_fx_b', offsetB, [0, 0.75 * S + L.bladeLen, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    
    addAutoCollider(animGroup, { name: 'col_crossed_swords', type: 'box', parentNode: animGroup, layer: 'equipment' });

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