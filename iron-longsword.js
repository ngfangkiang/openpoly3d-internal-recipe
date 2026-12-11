// Asset: iron_longsword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center

export const meta = {
    id: 'iron_longsword',
    name: 'Iron Longsword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'longsword', 'iron', 'medieval', 'knight', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.82, min: 0.66, max: 0.98, step: 0.08 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.30, min: 0.24, max: 0.38, step: 0.02 },
        hiltAccessory: { type: 'select', group: 'structure', default: 'rings_and_tassel', options: ['rings_and_tassel', 'rings_only', 'tassel_only', 'plain'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tempered Knight Longsword', values: { rarity: 'rare', accentColor: '', bladeLength: 0.82, guardWidth: 0.30, hiltAccessory: 'rings_and_tassel', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Militia Arming Sword', values: { rarity: 'common', accentColor: '', bladeLength: 0.66, guardWidth: 0.24, hiltAccessory: 'plain', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Runeforged Bastard Sword', values: { rarity: 'epic', accentColor: '', bladeLength: 0.98, guardWidth: 0.38, hiltAccessory: 'rings_and_tassel', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember-Forged Nightblade', values: { rarity: 'epic', accentColor: '#FF6B00', bladeLength: 0.86, guardWidth: 0.32, hiltAccessory: 'tassel_only', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tournament Ring-Guard', values: { rarity: 'common', accentColor: '#2F81F7', bladeLength: 0.74, guardWidth: 0.36, hiltAccessory: 'rings_only', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['iron_kite_shield', 'medieval_knight_helm', 'steel_warhammer', 'dungeon_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.66, 0.98, 0.82);
    const guardWidth = clamp(options.guardWidth, 0.24, 0.38, 0.30);
    const hiltAccessory = pick(options.hiltAccessory, ['rings_and_tassel', 'rings_only', 'tassel_only', 'plain'], 'rings_and_tassel');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    const hasSideRings = hiltAccessory === 'rings_and_tassel' || hiltAccessory === 'rings_only';
    const hasPommelTassel = hiltAccessory === 'rings_and_tassel' || hiltAccessory === 'tassel_only';

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hiltAccessory, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { blade: '#AEB8C2', iron: '#434A54', brass: '#9E8968', grip: '#523826', tassel: '#7D3C3C', glow: '#FF9E2C' },
        rare: { blade: '#C2CDD8', iron: '#3A414A', brass: '#C89B4B', grip: '#5A3A22', tassel: '#B83644', glow: '#2F81F7' },
        epic: { blade: '#B6C4D6', iron: '#2C323C', brass: '#D4A24C', grip: '#3D2A24', tassel: '#4A3A7A', glow: '#FF6B00' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.245 * S,
        rGrip: 0.024 * S,
        guardW: guardWidth * S,
        guardH: 0.082 * S,
        guardThickX: 0.064 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.132 * S,
        bladeWShoulder: 0.156 * S,
        bladeThickX: 0.048 * S,
        hasSideRings,
        hasPommelTassel
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, weathering: 'subtle'
    });
    const matIron = makeMat('mat_wpn_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_wpn_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_iron) matByName.mat_wpn_iron.color.set(p.iron);
        if (matByName.mat_wpn_brass) matByName.mat_wpn_brass.color.set(p.brass);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.30);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matIron, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelMedallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.024 * S, 0.008 * S], [0.016 * S, 0.015 * S], [0, 0.017 * S]
    ], 10));
    for (const sx of [-1, 1]) {
        const med = makeMesh(`pommel_flank_${sx > 0 ? 'l' : 'r'}`, pommelMedallionGeo, matBrass);
        med.position.set(sx * 0.022 * S, gripRes.pommelBottomY + 0.032 * S, 0);
        med.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(med);
    }
    pommelMedallionGeo.dispose();

    const guardY = gripRes.topY + 0.024 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.016 * S], [-hw * 0.72, -0.024 * S], [-hw * 0.24, -0.034 * S], [0, -0.042 * S],
        [hw * 0.24, -0.034 * S], [hw * 0.72, -0.024 * S], [hw, 0.016 * S], [hw * 0.88, 0.046 * S],
        [hw * 0.36, 0.028 * S], [0, 0.048 * S], [-hw * 0.36, 0.028 * S], [-hw * 0.88, 0.046 * S]
    ], L.guardThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matIron));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const centerBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 1.14, 0.072 * S, 0.082 * S, 0.014 * S, 2, 2.5));
    const centerBlock = markNamedPart(makeMesh('guard_center_collar', centerBlockGeo, matIron));
    centerBlock.position.set(0, guardY + 0.004 * S, 0);
    animGroup.add(centerBlock);
    centerBlockGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [0.020 * S, -0.014 * S], [0.028 * S, 0.004 * S], [0.022 * S, 0.022 * S], [0, 0.028 * S]
    ], 8));
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.88, 0.046 * S, 0.020 * S, 0.006 * S, 2, 2.4));
    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const finial = makeMesh(`guard_tip_finial_${sz > 0 ? 'f' : 'b'}`, finialGeo, matBrass);
        finial.position.set(0, guardY + 0.026 * S, sz * (hw - 0.006 * S));
        finial.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        animGroup.add(finial);

        const band = makeMesh(`guard_band_${sz > 0 ? 'f' : 'b'}`, bandGeo, matBrass);
        band.position.set(0, guardY + 0.012 * S, sz * (hw * 0.72));
        animGroup.add(band);

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.guardThickX * 0.49), guardY + 0.004 * S, sz * (hw * 0.46));
            animGroup.add(riv);
        }
    }
    finialGeo.dispose();
    bandGeo.dispose();
    rivetGeo.dispose();

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.82, 0.105 * S, L.bladeWBase * 1.14, 0.013 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matIron));
    ricasso.position.set(0, guardY + 0.068 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const chapeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.042 * S, 0.024 * S], [0.042 * S, 0.024 * S], [0.028 * S, -0.024 * S], [0, -0.036 * S], [-0.028 * S, -0.024 * S]
    ], 0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    for (const sx of [-1, 1]) {
        const chape = makeMesh(`guard_rain_flap_${sx > 0 ? 'l' : 'r'}`, chapeGeo, matGrip);
        chape.position.set(sx * (L.guardThickX * 0.45), guardY + 0.046 * S, 0);
        animGroup.add(chape);
    }
    chapeGeo.dispose();

    const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.62, 0.026 * S, 0.024 * S, 0.006 * S, 2, 2.4));
    for (const sz of [-1, 1]) {
        const stud = makeMesh(`ricasso_stud_${sz > 0 ? 'f' : 'b'}`, studGeo, matBrass);
        stud.position.set(0, guardY + 0.088 * S, sz * (L.bladeWBase * 0.58));
        animGroup.add(stud);
    }
    studGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.16, 0.034 * S, L.bladeWBase * 1.06, 0.009 * S, 2, 2.5));
    const bolster = makeMesh('blade_spine_collar', bolsterGeo, matBrass);
    bolster.position.set(0, guardY + 0.118 * S, 0);
    animGroup.add(bolster);
    bolsterGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wpn_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.blade;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.78, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.22, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.12, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.32 });
    mountSurfaceDecal('weapon_ricasso_crest', ricasso, crestMat, [0.064 * S, 0.064 * S], {
        face: '+x', offsetUV: [0, 0.012 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('weapon_ricasso_crest_back', ricasso, crestMat, [0.064 * S, 0.064 * S], {
        face: '-x', offsetUV: [0, 0.012 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const bezelGeo = new THREE.TorusGeometry(0.036 * S, 0.008 * S, 8, 16);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`weapon_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matBrass);
        bezel.position.set(sx * (L.guardThickX * 0.55), guardY + 0.004 * S, 0);
        bezel.rotation.y = Math.PI * 0.5;
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    if (L.hasSideRings) {
        const ringGeo = new THREE.TorusGeometry(0.048 * S, 0.009 * S, 8, 18);
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.028 * S, 0.006 * S, 2, 2.4));
        for (const sx of [-1, 1]) {
            const pRing = markNamedPart(makeMesh(`parry_ring_${sx > 0 ? 'l' : 'r'}`, ringGeo, matIron));
            pRing.position.set(sx * (L.guardThickX * 0.56 + 0.026 * S), guardY + 0.006 * S, 0);
            pRing.rotation.x = Math.PI * 0.5;
            animGroup.add(pRing);

            const pBracket = makeMesh(`parry_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matBrass);
            pBracket.position.set(sx * (L.guardThickX * 0.50), guardY + 0.006 * S, 0);
            animGroup.add(pBracket);
        }
        ringGeo.dispose();
        bracketGeo.dispose();
    }

    const bladeRes = buildHeroBlade({ blade: matBlade, core: matIron, emissive: matGem }, {
        scale: S,
        length: L.bladeLen,
        widthBase: L.bladeWBase,
        widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX,
        hasFuller: true,
        hasRunes: roleProfile.enableEnergyCore || rarity === 'epic'
    });
    bladeRes.group.position.set(0, guardY + 0.095 * S, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    if (L.hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const knotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.012 * S], [0.014 * S, -0.008 * S], [0.016 * S, 0.004 * S], [0.010 * S, 0.012 * S], [0, 0.014 * S]
        ], 8));
        const knot = makeMesh('tassel_knot_bead', knotGeo, matBrass);
        knot.position.set(0, gripRes.pommelBottomY - 0.024 * S, 0);
        animGroup.add(knot);
        knotGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.022 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.006 * S, -0.062 * S, -0.008 * S], [0.012 * S, -0.132 * S, -0.014 * S]
        ], [0.014 * S, 0.022 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.088 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, guardY + 0.095 * S + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}