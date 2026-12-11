// Asset: crystal_greatsword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center

export const meta = {
    id: 'crystal_greatsword',
    name: 'Crystal Greatsword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'greatsword', 'crystal', 'arcane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.94, min: 0.74, max: 1.14, step: 0.08 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.38, min: 0.28, max: 0.48, step: 0.04 },
        crystalClusterStyle: { type: 'select', group: 'structure', default: 'crowned', options: ['minimal', 'spired', 'crowned'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Prismatic Sovereign',
            values: { rarity: 'legendary', accentColor: '', bladeLength: 0.94, guardWidth: 0.38, crystalClusterStyle: 'crowned', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Quartz Bastard Sword',
            values: { rarity: 'rare', accentColor: '', bladeLength: 0.74, guardWidth: 0.28, crystalClusterStyle: 'minimal', nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Colossus Crystal Claymore',
            values: { rarity: 'legendary', accentColor: '', bladeLength: 1.14, guardWidth: 0.48, crystalClusterStyle: 'crowned', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Starlight Voidblade',
            values: { rarity: 'epic', accentColor: '#FF3B6B', bladeLength: 0.98, guardWidth: 0.38, crystalClusterStyle: 'crowned', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Amethyst Spired Greatsword',
            values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.86, guardWidth: 0.44, crystalClusterStyle: 'spired', nightMode: false, scale: 1.04 }
        }
    },
    relatedAssets: ['crystal_aegis_shield', 'arcane_crystal_staff', 'prismatic_crystal_wings', 'runic_loot_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeDiamondBlade, makeBeveledExtrude, makeRoundedBox, makeLatheProfile,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.74, 1.14, 0.94);
    const guardWidth = clamp(options.guardWidth, 0.28, 0.48, 0.38);
    const crystalClusterStyle = pick(options.crystalClusterStyle, ['minimal', 'spired', 'crowned'], 'crowned');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, crystalClusterStyle, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { crystal: '#7FD6F7', guard: '#B8C4D0', frame: '#2E3542', grip: '#43312A', tassel: '#2F6FD6', glow: '#00E5FF' },
        epic: { crystal: '#B88CFF', guard: '#9DA8C2', frame: '#262336', grip: '#3A283C', tassel: '#7C4DFF', glow: '#D05CE3' },
        legendary: { crystal: '#7BE8FF', guard: '#D4A24C', frame: '#2B313E', grip: '#4D3224', tassel: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.30 * S,
        rGrip: 0.025 * S,
        guardW: guardWidth * S,
        guardH: 0.105 * S,
        guardThickX: 0.072 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.156 * S,
        bladeWShoulder: 0.192 * S,
        bladeThickX: 0.056 * S,
        rRivet: 0.012 * S,
        rCore: 0.042 * S
    });

    const matCrystal = makeMat('mat_wpn_crystal', 'stone_mineral', {
        color: pal.crystal,
        roughness: 0.14,
        metalness: 0.16,
        hdrMetalness: 0.24,
        clearcoat: 0.65,
        clearcoatRoughness: 0.10
    });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', {
        color: pal.guard,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matFrame = makeMat('mat_wpn_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.38,
        metalness: 0.50,
        hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip,
        roughness: 0.74,
        metalness: 0.04,
        microKind: 'leather'
    });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', {
        color: pal.tassel,
        roughness: 0.82,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_wpn_core', 'emissive_core', {
        color: glowHex,
        roughness: 0.10,
        metalness: 0.12,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.50 : 0.36,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_crystal) matByName.mat_wpn_crystal.color.set(p.crystal);
        if (matByName.mat_wpn_guard) matByName.mat_wpn_guard.color.set(p.guard);
        if (matByName.mat_wpn_frame) matByName.mat_wpn_frame.color.set(p.frame);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_core) {
            matByName.mat_wpn_core.color.set(g);
            setDayEmissive(matByName.mat_wpn_core, g, 0.36);
            setNightEmissive(matByName.mat_wpn_core, g, 1.50);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matCore }, {
        scale: S,
        length: L.gripLen,
        radius: L.rGrip,
        wrapStyle: 'leather_spiral',
        name: 'weapon_grip_assembly'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const bolsterGeo = makeLatheProfile([
        [0, -0.016 * S],
        [L.rGrip * 1.18, -0.014 * S],
        [L.rGrip * 1.44, 0],
        [L.rGrip * 1.18, 0.014 * S],
        [0, 0.016 * S]
    ], 14);
    const midBolster = markNamedPart(makeMesh('grip_mid_bolster', bolsterGeo, matGuard));
    midBolster.position.set(0, -0.052 * S, 0);
    animGroup.add(midBolster);
    bolsterGeo.dispose();

    const pommelCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)), 0.16);
    const pommelCrystal = markNamedPart(makeMesh('pommel_crystal_cap', pommelCrystalGeo, matCrystal));
    pommelCrystal.scale.set(0.85, 1.25, 0.85);
    pommelCrystal.position.set(0, gripRes.pommelBottomY + 0.008 * S, 0);
    animGroup.add(pommelCrystal);
    pommelCrystalGeo.dispose();

    const guardY = gripRes.topY + 0.028 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.036 * S],
        [-hw * 0.68, -0.030 * S],
        [-hw * 0.24, -0.048 * S],
        [0, -0.054 * S],
        [hw * 0.24, -0.048 * S],
        [hw * 0.68, -0.030 * S],
        [hw, 0.036 * S],
        [hw * 0.86, 0.066 * S],
        [hw * 0.36, 0.042 * S],
        [0, 0.068 * S],
        [-hw * 0.36, 0.042 * S],
        [-hw * 0.86, 0.066 * S]
    ], L.guardThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.88, 0.125 * S, L.bladeWBase * 1.18, 0.014 * S, 2, 2.5), 0.12);
    const ricasso = markNamedPart(makeMesh('weapon_ricasso_cradle', ricassoGeo, matFrame));
    ricasso.position.set(0, guardY + 0.072 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.74, 0.052 * S, 0.048 * S, 0.012 * S, 2, 2.5), 0.12);
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`guard_tip_cap_${sz > 0 ? 'f' : 'b'}`, tipCapGeo, matFrame);
        cap.position.set(0, guardY + 0.036 * S, sz * (hw - 0.014 * S));
        animGroup.add(cap);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matGuard);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.008 * S, sz * (hw * 0.56));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();
    tipCapGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.092 * S, 0.022 * S, 0.006 * S, 2, 2.4), 0.12);
    for (const sz of [-1, 1]) {
        const prong = makeMesh(`core_bezel_prong_${sz > 0 ? 'f' : 'b'}`, prongGeo, matGuard);
        prong.position.set(0, guardY + 0.012 * S, sz * 0.052 * S);
        prong.rotation.x = sz * -0.18;
        animGroup.add(prong);
    }
    prongGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wpn_crystal_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.frame;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.78, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.22, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.22);
        ctx2d.lineTo(w * 0.5, h * 0.78);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.24, metalness: 0.28 });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.074 * S, 0.074 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.074 * S, 0.074 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const bladeBaseY = guardY + 0.088 * S;
    const bladeGeo = bakeConvexEdgeHighlight(
        makeDiamondBlade(L.bladeLen, L.bladeWBase, L.bladeWShoulder, L.bladeThickX, 0.24),
        0.18
    );
    const bladeMesh = markNamedPart(makeMesh('crystal_blade_main', bladeGeo, matCrystal));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const tangLen = L.bladeLen * 0.56;
    const tangGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 0.62, tangLen, 0.050 * S, 0.008 * S, 2, 2.5, 0.58), 0.12);
    const tangMesh = markNamedPart(makeMesh('blade_spine_core', tangGeo, matFrame));
    tangMesh.position.set(0, bladeBaseY + tangLen * 0.46, 0);
    animGroup.add(tangMesh);
    tangGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.042 * S, 0],
        [0.042 * S, 0],
        [0.026 * S, L.bladeLen * 0.34],
        [0, L.bladeLen * 0.42],
        [-0.026 * S, L.bladeLen * 0.34]
    ], 0.012 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    for (const sx of [-1, 1]) {
        const clampPlate = makeMesh(`blade_spine_clamp_${sx > 0 ? 'l' : 'r'}`, clampGeo, matGuard);
        clampPlate.position.set(sx * (L.bladeThickX * 0.50 + 0.006 * S), bladeBaseY + 0.024 * S, 0);
        animGroup.add(clampPlate);
    }
    clampGeo.dispose();

    const spurGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude([
        [0, 0],
        [0.058 * S, 0.052 * S],
        [0.072 * S, 0.175 * S],
        [0.022 * S, 0.255 * S],
        [0, 0.215 * S]
    ], L.bladeThickX * 0.72, 0.008 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 })), 0.18);
    for (const sz of [-1, 1]) {
        const spur = makeMesh(`blade_shoulder_spur_${sz > 0 ? 'f' : 'b'}`, spurGeo, matCrystal);
        spur.position.set(0, bladeBaseY + 0.025 * S, sz * (L.bladeWBase * 0.40));
        if (sz < 0) spur.rotation.y = Math.PI;
        animGroup.add(spur);
    }
    spurGeo.dispose();

    const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)), 0.14);
    const runeHeights = [0.16, 0.30, 0.44, 0.58];
    for (let i = 0; i < runeHeights.length; i++) {
        const ry = bladeBaseY + L.bladeLen * runeHeights[i];
        const sRune = (1.0 - i * 0.14) * S;
        for (const sx of [-1, 1]) {
            const rune = makeMesh(`blade_rune_gem_${i}_${sx > 0 ? 'l' : 'r'}`, runeGeo, matCore, false);
            rune.scale.set(0.45, 1.55 * (sRune / S), 0.75 * (sRune / S));
            rune.position.set(sx * (L.bladeThickX * 0.48 + 0.007 * S), ry, 0);
            animGroup.add(rune);
        }
    }
    runeGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.008 * S, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const heartGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.16);
    const heartMesh = makeMesh('weapon_core_crystal', heartGeo, matCore, false);
    heartMesh.scale.set(0.85, 1.32, 0.85);
    corePivot.add(heartMesh);
    heartGeo.dispose();

    if (crystalClusterStyle !== 'minimal') {
        const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [0.026 * S, 0.018 * S],
            [0.022 * S, 0.088 * S],
            [0, 0.148 * S]
        ], 6)), 0.18);
        for (const sz of [-1, 1]) {
            const outerSpire = makeMesh(`guard_crystal_spire_outer_${sz > 0 ? 'f' : 'b'}`, spireGeo, matCrystal);
            outerSpire.position.set(0, guardY + 0.028 * S, sz * (hw * 0.72));
            outerSpire.rotation.x = sz * 0.48;
            animGroup.add(outerSpire);

            const innerSpire = makeMesh(`guard_crystal_spire_inner_${sz > 0 ? 'f' : 'b'}`, spireGeo, matCrystal);
            innerSpire.scale.set(0.76, 0.72, 0.76);
            innerSpire.position.set(0, guardY + 0.036 * S, sz * (hw * 0.44));
            innerSpire.rotation.x = sz * 0.24;
            animGroup.add(innerSpire);
        }
        spireGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0],
            [0.008 * S, -0.072 * S, -0.010 * S],
            [0.014 * S, -0.145 * S, -0.016 * S]
        ], [0.016 * S, 0.024 * S, 0.008 * S], matTassel, {
            boneCount: 3,
            bonePrefix: 'tassel',
            parent: tasselPivot,
            profile: 'ribbon',
            aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    if (crystalClusterStyle === 'crowned') {
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)), 0.16);
        const shardSpecs = [
            { name: 'orbit_crystal_shard_f', pos: [0.018 * S, 0.21 * S, L.bladeWShoulder * 0.72], rot: [0.22, 0.35, -0.14], sy: 1.85 },
            { name: 'orbit_crystal_shard_b', pos: [-0.018 * S, 0.29 * S, -L.bladeWShoulder * 0.68], rot: [-0.26, -0.40, 0.16], sy: 1.55 }
        ];
        for (const sp of shardSpecs) {
            const shard = makeMesh(sp.name, shardGeo, matCore, false);
            shard.scale.set(0.62, sp.sy, 0.62);
            shard.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
            shard.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
            shard.userData.allowFloat = true;
            corePivot.add(shard);
        }
        shardGeo.dispose();
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.105 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + L.bladeLen, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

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