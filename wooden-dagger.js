// Asset: wooden_dagger | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi hand-carved wooden dagger with leather spiral grip, brass hardware & amber rune core.

export const meta = {
    id: 'wooden_dagger',
    name: 'Carved Wooden Dagger',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'training_weapon', 'energy_core'],
    sceneTags: ['weapon', 'dagger', 'wooden', 'training', 'ranger', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'common', options: ['common', 'uncommon', 'rare'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.30, min: 0.22, max: 0.38, step: 0.04 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.14, min: 0.10, max: 0.19, step: 0.03 },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oak Training Dagger', values: { rarity: 'common', accentColor: '', bladeLength: 0.30, guardWidth: 0.14, hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Carving Dirk', values: { rarity: 'common', accentColor: '', bladeLength: 0.22, guardWidth: 0.10, hasPommelTassel: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elderwood Long Dagger', values: { rarity: 'rare', accentColor: '', bladeLength: 0.38, guardWidth: 0.19, hasPommelTassel: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Runed Forest Dirk', values: { rarity: 'rare', accentColor: '#4ADE80', bladeLength: 0.32, guardWidth: 0.15, hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Walnut Broad Guard', values: { rarity: 'uncommon', accentColor: '#FF9E2C', bladeLength: 0.26, guardWidth: 0.18, hasPommelTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['wooden_practice_buckler', 'ranger_leather_quiver', 'oak_training_dummy', 'woodland_ranger_chibi'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeFaceted,
        makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'uncommon', 'rare'], 'common');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.22, 0.38, 0.30);
    const guardWidth = clamp(options.guardWidth, 0.10, 0.19, 0.14);
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { woodBlade: '#A87648', woodDark: '#6E4726', leather: '#5A3A22', brass: '#D4A24C', tassel: '#3B8C5A', glow: '#FF9E2C' },
        uncommon: { woodBlade: '#825636', woodDark: '#4D311C', leather: '#462C1B', brass: '#C89B54', tassel: '#C93B4B', glow: '#F2A93B' },
        rare: { woodBlade: '#6D7A5E', woodDark: '#3E4836', leather: '#4A3628', brass: '#DFB35C', tassel: '#2E6F40', glow: '#4ADE80' }
    };
    const pal = PALETTES[rarity] || PALETTES.common;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.145 * S,
        rGrip: 0.020 * S,
        guardW: guardWidth * S,
        guardH: 0.044 * S,
        guardThickX: 0.044 * S,
        collarThickX: 0.052 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.072 * S,
        bladeWShoulder: 0.086 * S,
        bladeThickX: 0.032 * S,
        rGem: 0.029 * S
    });

    const matWoodBlade = makeMat('mat_wood_blade', 'wood_natural', {
        color: pal.woodBlade, roughness: 0.68, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matLeather = makeMat('mat_leather_wrap', 'secondary_trim', {
        color: pal.leather, roughness: 0.82, metalness: 0.02, microKind: 'leather'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matTassel = makeMat('mat_cloth_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_amber_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.common;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wood_blade) matByName.mat_wood_blade.color.set(p.woodBlade);
        if (matByName.mat_wood_dark) matByName.mat_wood_dark.color.set(p.woodDark);
        if (matByName.mat_leather_wrap) matByName.mat_leather_wrap.color.set(p.leather);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_cloth_tassel) matByName.mat_cloth_tassel.color.set(p.tassel);
        if (matByName.mat_amber_gem) {
            matByName.mat_amber_gem.color.set(g);
            setDayEmissive(matByName.mat_amber_gem, g, 0.22);
            setNightEmissive(matByName.mat_amber_gem, g, 1.45);
        }
    });

    // Layer 4: Wrapped ergonomic wooden grip & chunky pommel (grip center strictly [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.026 * S, 0.032 * S, 0.005 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`pommel_cheek_${sx > 0 ? 'l' : 'r'}`, pommelCheekGeo, matWoodDark);
        cheek.position.set(sx * (L.rGrip * 1.15), gripRes.pommelBottomY + 0.022 * S, 0);
        animGroup.add(cheek);
    }
    pommelCheekGeo.dispose();

    // Layer 3: Sculpted wooden crossguard, dark-wood center bolster, brass tips & leather lashings
    const guardY = gripRes.topY + 0.016 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.014 * S], [-hw * 0.64, -0.016 * S], [0, -0.024 * S],
        [hw * 0.64, -0.016 * S], [hw, 0.014 * S], [hw * 0.86, 0.030 * S],
        [hw * 0.34, 0.018 * S], [0, 0.030 * S], [-hw * 0.34, 0.018 * S], [-hw * 0.86, 0.030 * S]
    ], L.guardThickX, 0.007 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matWoodBlade));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarThickX, 0.040 * S, 0.054 * S, 0.008 * S, 2, 2.4));
    const guardCollar = markNamedPart(makeMesh('weapon_guard_collar', collarGeo, matWoodDark));
    guardCollar.position.set(0, guardY + 0.004 * S, 0);
    animGroup.add(guardCollar);
    collarGeo.dispose();

    const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.80, 0.028 * S, 0.026 * S, 0.007 * S, 2, 2.4));
    const lashGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX + 0.007 * S, 0.032 * S, 0.015 * S, 0.004 * S, 2, 2.3));
    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const tagZ = sz > 0 ? 'f' : 'b';
        const cap = makeMesh(`guard_tip_cap_${tagZ}`, tipCapGeo, matBrass);
        cap.position.set(0, guardY + 0.015 * S, sz * (hw - 0.006 * S));
        animGroup.add(cap);

        const lash = makeMesh(`guard_lashing_${tagZ}`, lashGeo, matLeather);
        lash.position.set(0, guardY + 0.004 * S, sz * (hw * 0.48));
        animGroup.add(lash);

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${tagZ}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.006 * S, sz * (hw * 0.72));
            animGroup.add(riv);
        }
    }
    tipCapGeo.dispose();
    lashGeo.dispose();
    rivetGeo.dispose();

    // Layer 1 & 5: Dark-wood ricasso tang core, brass cheek clamps & carved guild crest decals
    const ricassoY = guardY + 0.042 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.84, 0.056 * S, L.bladeWBase * 1.14, 0.008 * S, 2, 2.4));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matWoodDark));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.64, 0.044 * S, 0.014 * S, 0.004 * S, 2, 2.3));
    for (const sz of [-1, 1]) {
        const band = makeMesh(`ricasso_clamp_${sz > 0 ? 'f' : 'b'}`, clampGeo, matBrass);
        band.position.set(0, ricassoY + 0.002 * S, sz * (L.bladeWBase * 0.56));
        animGroup.add(band);
    }
    clampGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wpn_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.woodDark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.woodBlade;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.quadraticCurveTo(w * 0.82, h * 0.48, w * 0.5, h * 0.86);
        ctx2d.quadraticCurveTo(w * 0.18, h * 0.48, w * 0.5, h * 0.14);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.22);
        ctx2d.lineTo(w * 0.5, h * 0.78);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.46, metalness: 0.18 });
    mountSurfaceDecal('weapon_ricasso_crest', ricasso, crestMat, [0.038 * S, 0.038 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_back', ricasso, crestMat, [0.038 * S, 0.038 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Energy Core Pivot (amber/forest-resin talisman cabochon + brass bezels)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(0.017 * S, 0.004 * S, 6, 14);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matBrass);
        bezel.position.set(sx * (L.collarThickX * 0.50), guardY + 0.004 * S, 0);
        bezel.rotation.y = Math.PI * 0.5;
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    // Layer 2: Faceted hand-carved wooden diamond blade with dark fuller & rune inlay
    const bladeBaseY = ricassoY + 0.020 * S;
    const bladeRes = buildHeroBlade({ blade: matWoodBlade, core: matWoodDark, emissive: matGem }, {
        scale: S,
        length: L.bladeLen,
        widthBase: L.bladeWBase,
        widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX,
        hasFuller: true,
        hasRunes: roleProfile.enableEnergyCore || nightMode
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const heelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.bladeWBase * 0.62, 0], [L.bladeWBase * 0.62, 0],
        [L.bladeWBase * 0.44, 0.026 * S], [-L.bladeWBase * 0.44, 0.026 * S]
    ], L.bladeThickX * 1.18, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
    const bladeHeel = makeMesh('blade_heel_collar', heelGeo, matBrass);
    bladeHeel.position.set(0, bladeBaseY - 0.004 * S, 0);
    animGroup.add(bladeHeel);
    heelGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const stud = makeMesh(`blade_heel_stud_${sx > 0 ? 'l' : 'r'}`, studGeo, matBrass);
        stud.position.set(sx * (L.bladeThickX * 0.60), bladeBaseY + 0.009 * S, 0);
        animGroup.add(stud);
    }
    studGeo.dispose();

    // Optional Skinned Pommel Tassel (structure knob)
    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.008 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const beadGeo = makeLatheProfile([
            [0, -0.010 * S], [0.008 * S, -0.008 * S], [0.011 * S, 0],
            [0.008 * S, 0.008 * S], [0, 0.010 * S]
        ], 10);
        const bead = makeMesh('tassel_wood_bead', beadGeo, matWoodDark);
        bead.position.set(0, gripRes.pommelBottomY - 0.022 * S, 0);
        animGroup.add(bead);
        beadGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.026 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.006 * S, -0.055 * S, -0.008 * S], [0.010 * S, -0.112 * S, -0.012 * S]
        ], [0.012 * S, 0.018 * S, 0.006 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}