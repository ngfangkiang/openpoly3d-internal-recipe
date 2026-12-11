// Asset: wooden_broadsword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi wooden training broadsword with sculpted diamond oak blade, iron reinforcement bands,
// carved guild crest decal, leather-wrapped ergonomic grip, rune core_pivot, and skinned pommel tassel.

export const meta = {
    id: 'wooden_broadsword',
    name: 'Wooden Broadsword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.60, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'training_weapon', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'broadsword', 'wooden', 'training', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'oak_training', options: ['oak_training', 'walnut_veteran', 'enchanted_elder'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.62, max: 0.96, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.30, min: 0.24, max: 0.38, step: 0.02 },
        hasIronBands: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oak Training Broadsword', values: { woodFinish: 'oak_training', accentColor: '', bladeLength: 0.78, guardWidth: 0.30, hasIronBands: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Squire Practice Blade', values: { woodFinish: 'oak_training', accentColor: '', bladeLength: 0.62, guardWidth: 0.24, hasIronBands: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Veteran Walnut Claymore', values: { woodFinish: 'walnut_veteran', accentColor: '', bladeLength: 0.96, guardWidth: 0.38, hasIronBands: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runed Elderwood Blade', values: { woodFinish: 'enchanted_elder', accentColor: '#00E5FF', bladeLength: 0.84, guardWidth: 0.30, hasIronBands: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Carved Broad-Guard Trainer', values: { woodFinish: 'walnut_veteran', accentColor: '#FF9E2C', bladeLength: 0.72, guardWidth: 0.36, hasIronBands: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_round_buckler', 'training_dummy_post', 'squire_vinyl_knight', 'oak_weapon_rack'],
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

    const woodFinish = pick(options.woodFinish, ['oak_training', 'walnut_veteran', 'enchanted_elder'], 'oak_training');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.62, 0.96, 0.78);
    const guardWidth = clamp(options.guardWidth, 0.24, 0.38, 0.30);
    const hasIronBands = options.hasIronBands !== undefined ? Boolean(options.hasIronBands) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodFinish, accentColor, bladeLength, guardWidth, hasIronBands, nightMode, scale: S });

    const rarityMap = { oak_training: 'common', walnut_veteran: 'rare', enchanted_elder: 'epic' };
    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[woodFinish] || 'common'
    });

    const PALETTES = {
        oak_training: {
            woodBlade: '#A87849', woodDark: '#6E4726', iron: '#48505C', brass: '#D4A24C',
            grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C'
        },
        walnut_veteran: {
            woodBlade: '#7C5434', woodDark: '#4B311C', iron: '#3A414A', brass: '#C89642',
            grip: '#3E2718', tassel: '#2F6FD6', glow: '#F2A93B'
        },
        enchanted_elder: {
            woodBlade: '#8F7A62', woodDark: '#4D4138', iron: '#566272', brass: '#DFB660',
            grip: '#3A2E3D', tassel: '#3B8C5A', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[woodFinish] || PALETTES.oak_training;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.24 * S,
        rGrip: 0.025 * S,
        guardW: guardWidth * S,
        guardH: 0.088 * S,
        guardThickX: 0.066 * S,
        ricassoH: 0.105 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.148 * S,
        bladeWShoulder: 0.176 * S,
        bladeThickX: 0.054 * S,
        hasIronBands
    });

    const matWoodBlade = makeMat('mat_wpn_wood_blade', 'wood_natural', {
        color: pal.woodBlade, roughness: 0.70, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_wpn_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_wpn_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matBrass = makeMat('mat_wpn_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRuneGem = makeMat('mat_wpn_rune_gem', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.oak_training;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_wood_blade) matByName.mat_wpn_wood_blade.color.set(p.woodBlade);
        if (matByName.mat_wpn_wood_dark) matByName.mat_wpn_wood_dark.color.set(p.woodDark);
        if (matByName.mat_wpn_iron) matByName.mat_wpn_iron.color.set(p.iron);
        if (matByName.mat_wpn_brass) matByName.mat_wpn_brass.color.set(p.brass);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_rune_gem) {
            matByName.mat_wpn_rune_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_rune_gem, g, 0.22);
            setNightEmissive(matByName.mat_wpn_rune_gem, g, 1.40);
        }
    });

    // 1. Wrapped ergonomic grip + weighted wooden/brass pommel centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matWoodDark, gem: matBrass }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'weapon_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Sculpted chunky wooden crossguard + stepped cheeks + quillon end-knobs
    const guardY = gripRes.topY + 0.024 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.022 * S], [-hw * 0.68, -0.028 * S], [0, -0.042 * S],
        [hw * 0.68, -0.028 * S], [hw, 0.022 * S], [hw * 0.88, 0.052 * S],
        [hw * 0.34, 0.036 * S], [0, 0.056 * S], [-hw * 0.34, 0.036 * S], [-hw * 0.88, 0.052 * S]
    ], L.guardThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matWoodDark));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.054 * S, L.guardW * 0.54, 0.006 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`guard_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matWoodBlade);
        cheek.position.set(sx * (L.guardThickX * 0.5 + 0.005 * S), guardY + 0.006 * S, 0);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const knobGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.78, 0.052 * S, 0.044 * S, 0.012 * S, 2, 2.45));
    for (const sz of [-1, 1]) {
        const knob = makeMesh(`guard_quillon_knob_${sz > 0 ? 'f' : 'b'}`, knobGeo, L.hasIronBands ? matIron : matWoodBlade);
        knob.position.set(0, guardY + 0.024 * S, sz * (hw - 0.008 * S));
        animGroup.add(knob);
    }
    knobGeo.dispose();

    // 3. Carved dark-wood ricasso collar + 4 dowel pegs + dual-sided guild crest decals
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.88, L.ricassoH, L.bladeWBase * 1.14, 0.014 * S, 2, 2.45));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matWoodDark));
    ricasso.position.set(0, guardY + 0.068 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const rPeg = 0.010 * S;
    const pegGeo = new THREE.SphereGeometry(rPeg, 8, 6);
    for (const sz of [-1, 1]) {
        for (const sx of [-1, 1]) {
            const peg = makeMesh(`ricasso_peg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pegGeo, matBrass);
            peg.position.set(sx * (L.guardThickX * 0.43), guardY + 0.068 * S, sz * (L.bladeWBase * 0.42));
            animGroup.add(peg);
        }
    }
    pegGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wpn_guild_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.woodDark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = pal.woodBlade;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.24, h * 0.24);
        ctx2d.lineTo(w * 0.76, h * 0.76);
        ctx2d.moveTo(w * 0.76, h * 0.24);
        ctx2d.lineTo(w * 0.24, h * 0.76);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.14, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.20 });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.066 * S, 0.066 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.066 * S, 0.066 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 4. Focal rune stone inside core_pivot + flanking brass bezels
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.005 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)), 0.14);
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matRuneGem, false));
    gemGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(0.026 * S, 0.006 * S, 6, 12);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matBrass);
        bezel.rotation.y = Math.PI * 0.5;
        bezel.position.set(sx * (L.guardThickX * 0.5 + 0.012 * S), guardY + 0.005 * S, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    // 5. Chunky sculpted wooden diamond broadsword blade + carved parrying lugs
    const bladeBaseY = guardY + 0.078 * S;
    const bladeRes = buildHeroBlade({ blade: matWoodBlade, core: matWoodDark, emissive: matRuneGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: nightMode || woodFinish === 'enchanted_elder',
        name: 'wooden_blade'
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 0.72, 0.056 * S, 0.032 * S, 0.008 * S, 2, 2.4));
    for (const sz of [-1, 1]) {
        const lug = makeMesh(`blade_parry_lug_${sz > 0 ? 'f' : 'b'}`, lugGeo, matWoodDark);
        lug.position.set(0, bladeBaseY + L.bladeLen * 0.18, sz * (L.bladeWBase * 0.52));
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // 6. Optional forged iron reinforcement straps, guard collars, and brass rivets
    if (L.hasIronBands) {
        const guardStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX + 0.016 * S, 0.072 * S, 0.030 * S, 0.006 * S, 2, 2.4));
        for (const sz of [-1, 1]) {
            const strap = makeMesh(`iron_guard_strap_${sz > 0 ? 'f' : 'b'}`, guardStrapGeo, matIron);
            strap.position.set(0, guardY + 0.012 * S, sz * (hw * 0.62));
            animGroup.add(strap);
        }
        guardStrapGeo.dispose();

        const bandFracs = [0.28, 0.56];
        const rBandRivet = 0.009 * S;
        const bandRivetGeo = new THREE.SphereGeometry(rBandRivet, 8, 6);
        for (const [idx, frac] of bandFracs.entries()) {
            const bandY = bladeBaseY + L.bladeLen * frac;
            const bandZ = L.bladeWBase + (L.bladeWShoulder - L.bladeWBase) * frac + 0.014 * S;
            const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX + 0.016 * S, 0.036 * S, bandZ, 0.007 * S, 2, 2.4));
            const band = makeMesh(`iron_blade_band_${idx + 1}`, bandGeo, matIron);
            band.position.set(0, bandY, 0);
            animGroup.add(band);
            bandGeo.dispose();

            for (const sx of [-1, 1]) {
                const riv = makeMesh(`iron_band_rivet_${idx + 1}_${sx > 0 ? 'l' : 'r'}`, bandRivetGeo, matBrass);
                riv.position.set(sx * ((L.bladeThickX + 0.016 * S) * 0.5 + 0.002 * S), bandY, 0);
                animGroup.add(riv);
            }
        }
        bandRivetGeo.dispose();
    }

    // 7. Pommel ring + skinned training cloth tassel
    const rPommelRing = 0.020 * S;
    const ringGeo = new THREE.TorusGeometry(rPommelRing, 0.006 * S, 6, 12);
    const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matBrass);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('weapon_tassel', [
        [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.014 * S, -0.140 * S, -0.016 * S]
    ], [0.015 * S, 0.023 * S, 0.008 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 8. Standard hardware sockets & analytical physics collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.092 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}