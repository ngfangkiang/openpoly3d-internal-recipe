// Asset: obsidian_shortsword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Volcanic knapped-obsidian shortsword (5-layer hero anatomy, vinyl_chibi proportions, zeroed core_pivot & skinned tassel).

export const meta = {
    id: 'obsidian_shortsword',
    name: 'Obsidian Shortsword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'shortsword', 'obsidian', 'volcanic', 'assassin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.58, min: 0.46, max: 0.70, step: 0.04 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.25, min: 0.19, max: 0.33, step: 0.02 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'fangs_and_tassel', options: ['fangs_and_tassel', 'fangs_only', 'clean_stealth'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Volcanic Fang Shortsword', values: { rarity: 'epic', accentColor: '', bladeLength: 0.58, guardWidth: 0.25, attachmentStyle: 'fangs_and_tassel', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stealth Obsidian Dirk', values: { rarity: 'rare', accentColor: '', bladeLength: 0.46, guardWidth: 0.19, attachmentStyle: 'clean_stealth', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Caldera War Gladius', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.70, guardWidth: 0.33, attachmentStyle: 'fangs_and_tassel', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Magma Vein Nightblade', values: { rarity: 'epic', accentColor: '#FF5A1F', bladeLength: 0.62, guardWidth: 0.27, attachmentStyle: 'fangs_and_tassel', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ritual Fang Cleaver', values: { rarity: 'legendary', accentColor: '#A371F7', bladeLength: 0.54, guardWidth: 0.31, attachmentStyle: 'fangs_only', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['volcanic_obsidian_shield', 'magma_crystal_dagger', 'cinder_forge_anvil', 'obsidian_rune_pedestal'],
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

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.46, 0.70, 0.58);
    const guardWidth = clamp(options.guardWidth, 0.19, 0.33, 0.25);
    const attachmentStyle = pick(options.attachmentStyle, ['fangs_and_tassel', 'fangs_only', 'clean_stealth'], 'fangs_and_tassel');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });
    const hasBladeFangs = attachmentStyle === 'fangs_and_tassel' || attachmentStyle === 'fangs_only';
    const hasPommelTassel = attachmentStyle === 'fangs_and_tassel';

    const PALETTES = {
        rare: { obsidian: '#252936', guard: '#7E8796', basalt: '#3A3E48', grip: '#48382E', tassel: '#38465E', glow: '#38BDF8' },
        epic: { obsidian: '#1E1B2E', guard: '#B57B3E', basalt: '#322E3B', grip: '#4A2E26', tassel: '#8E283A', glow: '#FF6B1A' },
        legendary: { obsidian: '#191624', guard: '#D4A24C', basalt: '#2C2836', grip: '#543322', tassel: '#C93B4B', glow: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.20 * S,
        rGrip: 0.023 * S,
        guardW: guardWidth * S,
        guardH: 0.078 * S,
        guardThickX: 0.058 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.116 * S,
        bladeWShoulder: 0.142 * S,
        bladeThickX: 0.044 * S,
        rCore: 0.035 * S,
        rRivet: 0.010 * S
    });

    const matObsidian = makeMat('mat_wpn_obsidian', 'primary_surface', {
        color: pal.obsidian, roughness: 0.16, metalness: 0.34, hdrMetalness: 0.62, aoMode: 'cool'
    });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matBasalt = makeMat('mat_wpn_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.84, metalness: 0.06, microKind: 'stone'
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMagma = makeMat('mat_wpn_magma', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_obsidian) matByName.mat_wpn_obsidian.color.set(p.obsidian);
        if (matByName.mat_wpn_guard) matByName.mat_wpn_guard.color.set(p.guard);
        if (matByName.mat_wpn_basalt) matByName.mat_wpn_basalt.color.set(p.basalt);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_magma) {
            matByName.mat_wpn_magma.color.set(g);
            setDayEmissive(matByName.mat_wpn_magma, g, 0.38);
            setNightEmissive(matByName.mat_wpn_magma, g, 1.50);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matMagma }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const gripCollarGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.038 * S, 0.012 * S], [0.034 * S, 0.026 * S], [0, 0.026 * S]
    ], 14);
    const gripCollar = makeMesh('weapon_grip_collar', gripCollarGeo, matGuard);
    gripCollar.position.set(0, gripRes.topY - 0.012 * S, 0);
    animGroup.add(gripCollar);
    gripCollarGeo.dispose();

    const pommelCollarGeo = makeLatheProfile([
        [0, 0], [0.030 * S, 0], [0.036 * S, 0.014 * S], [0.028 * S, 0.024 * S], [0, 0.024 * S]
    ], 14);
    const pommelCollar = makeMesh('weapon_pommel_collar', pommelCollarGeo, matBasalt);
    pommelCollar.position.set(0, gripRes.pommelBottomY + 0.028 * S, 0);
    animGroup.add(pommelCollar);
    pommelCollarGeo.dispose();

    const pommelStudGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), 0.14);
    const pommelStud = makeMesh('weapon_pommel_stud', pommelStudGeo, matObsidian);
    pommelStud.position.set(0, gripRes.pommelBottomY - 0.002 * S, 0);
    animGroup.add(pommelStud);
    pommelStudGeo.dispose();

    const guardY = gripRes.topY + 0.024 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.024 * S], [-hw * 0.74, -0.024 * S], [-hw * 0.24, -0.036 * S], [0, -0.042 * S],
        [hw * 0.24, -0.036 * S], [hw * 0.74, -0.024 * S], [hw, 0.024 * S],
        [hw * 0.86, 0.052 * S], [hw * 0.36, 0.030 * S], [0, 0.048 * S],
        [-hw * 0.36, 0.030 * S], [-hw * 0.86, 0.052 * S]
    ], L.guardThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.16);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const guardCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX + 0.012 * S, 0.058 * S, L.bladeWBase * 0.86, 0.012 * S, 2, 2.4), 0.12);
    const guardCore = markNamedPart(makeMesh('weapon_guard_core', guardCoreGeo, matBasalt));
    guardCore.position.set(0, guardY + 0.004 * S, 0);
    animGroup.add(guardCore);
    guardCoreGeo.dispose();

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.84, 0.088 * S, L.bladeWBase * 1.06, 0.012 * S, 2, 2.5), 0.14);
    const ricasso = markNamedPart(makeMesh('weapon_tang_collar', ricassoGeo, matBasalt));
    ricasso.position.set(0, guardY + 0.054 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.74, 0.044 * S, 0.042 * S, 0.010 * S, 2, 2.4), 0.15);
        const tipCap = makeMesh(`guard_tip_cap_${sz > 0 ? 'f' : 'b'}`, tipCapGeo, matObsidian);
        tipCap.position.set(0, guardY + 0.028 * S, sz * (hw - 0.010 * S));
        animGroup.add(tipCap);
        tipCapGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matObsidian);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.006 * S, sz * (hw * 0.58));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const bezelGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.040 * S, 0.007 * S], [0.030 * S, 0.014 * S], [0, 0.014 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matGuard);
        bezel.position.set(sx * (L.guardThickX * 0.5 + 0.004 * S), guardY + 0.004 * S, 0);
        bezel.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wpn_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.basalt;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.78, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.22, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.obsidian;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.30);
        ctx2d.lineTo(w * 0.64, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.70);
        ctx2d.lineTo(w * 0.36, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.28 });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.056 * S, 0.056 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.056 * S, 0.056 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.18);
    gemGeo.scale(1.26, 1.02, 0.86);
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matMagma, false));
    gemGeo.dispose();

    const bladeBaseY = guardY + 0.064 * S;
    const bladeRes = buildHeroBlade({ blade: matObsidian, core: matBasalt, emissive: matMagma }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore || nightMode
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, 0], [0.022 * S, 0], [0.014 * S, 0.095 * S], [0, 0.125 * S], [-0.014 * S, 0.095 * S]
    ], 0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.15);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`weapon_spine_cap_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matGuard);
        cheek.position.set(sx * (L.bladeThickX * 0.48), bladeBaseY + 0.028 * S, 0);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    if (hasBladeFangs) {
        const fangGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.012 * S, 0], [0.036 * S, 0.024 * S], [0.024 * S, 0.054 * S], [-0.012 * S, 0.044 * S]
        ], L.bladeThickX * 0.64, 0.005 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.18);
        const fangPinGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
        for (const [idx, yFrac] of [0.14, 0.30].entries()) {
            const fy = bladeBaseY + L.bladeLen * yFrac;
            const zEdge = L.bladeWBase * 0.44 + (idx === 1 ? 0.008 * S : 0);
            for (const sz of [-1, 1]) {
                const fang = makeMesh(`blade_obsidian_fang_${idx + 1}_${sz > 0 ? 'f' : 'b'}`, fangGeo, matObsidian);
                fang.position.set(0, fy, sz * zEdge);
                if (sz < 0) fang.rotation.y = Math.PI;
                animGroup.add(fang);
            }
            const pin = makeMesh(`blade_fang_pin_${idx + 1}`, fangPinGeo, matGuard);
            pin.position.set(0, fy + 0.022 * S, 0);
            animGroup.add(pin);
        }
        fangGeo.dispose();
        fangPinGeo.dispose();
    }

    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.016 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const beadGeo = makeLatheProfile([
            [0, 0], [0.012 * S, 0], [0.017 * S, 0.010 * S], [0.012 * S, 0.020 * S], [0, 0.020 * S]
        ], 10);
        const tasselBead = makeMesh('weapon_tassel_bead', beadGeo, matGuard);
        tasselBead.position.set(0, gripRes.pommelBottomY - 0.036 * S, 0);
        animGroup.add(tasselBead);
        beadGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.024 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.006 * S, -0.058 * S, -0.008 * S], [0.012 * S, -0.125 * S, -0.014 * S]
        ], [0.014 * S, 0.020 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}