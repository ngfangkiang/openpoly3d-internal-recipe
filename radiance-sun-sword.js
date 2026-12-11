// Asset: radiance_sun_sword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: #4 handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
export const meta = {
    id: 'radiance_sun_sword',
    name: 'Radiance Sun Sword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'sun', 'solar', 'radiance', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.90, min: 0.70, max: 1.10, step: 0.08 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.38, min: 0.28, max: 0.48, step: 0.04 },
        hasSolarHalo: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Dawnbreaker Radiance', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.90, guardWidth: 0.38, hasSolarHalo: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sunblade Shortsword', values: { rarity: 'rare', accentColor: '', bladeLength: 0.70, guardWidth: 0.28, hasSolarHalo: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Solstice Greatsword', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.10, guardWidth: 0.48, hasSolarHalo: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Eclipse Flare', values: { rarity: 'epic', accentColor: '#FF5E1A', bladeLength: 0.94, guardWidth: 0.40, hasSolarHalo: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Templar Broadblade', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.82, guardWidth: 0.44, hasSolarHalo: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['solar_aegis_shield', 'dawnbreaker_paladin', 'radiant_sun_wings', 'golden_sun_reliquary'],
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

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.70, 1.10, 0.90);
    const guardWidth = clamp(options.guardWidth, 0.28, 0.48, 0.38);
    const hasSolarHalo = options.hasSolarHalo !== undefined ? Boolean(options.hasSolarHalo) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasSolarHalo, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#D4DCE6', gold: '#B89D68', core: '#323742', grip: '#4E3424', tassel: '#2F6FD6', glow: '#FFB84D' },
        epic: { blade: '#DCE2EC', gold: '#D88E3C', core: '#2A2636', grip: '#4A2B26', tassel: '#9E3B68', glow: '#FF7034' },
        legendary: { blade: '#EEF0E6', gold: '#E0A83E', core: '#2F2A33', grip: '#5E3820', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.26 * S,
        rGrip: 0.025 * S,
        guardW: guardWidth * S,
        guardH: 0.102 * S,
        guardThickX: 0.068 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.148 * S,
        bladeWShoulder: 0.176 * S,
        bladeThickX: 0.052 * S,
        rHalo: 0.064 * S,
        hasSolarHalo
    });

    const matBlade = makeMat('mat_sun_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matGold = makeMat('mat_sun_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_sun_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_sun_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_sun_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matSunGem = makeMat('mat_sun_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sun_blade) matByName.mat_sun_blade.color.set(p.blade);
        if (matByName.mat_sun_gold) matByName.mat_sun_gold.color.set(p.gold);
        if (matByName.mat_sun_core) matByName.mat_sun_core.color.set(p.core);
        if (matByName.mat_sun_tassel) matByName.mat_sun_tassel.color.set(p.tassel);
        if (matByName.mat_sun_gem) {
            matByName.mat_sun_gem.color.set(g);
            setDayEmissive(matByName.mat_sun_gem, g, 0.42);
            setNightEmissive(matByName.mat_sun_gem, g, 1.55);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGold, gem: matSunGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'sun_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.024 * S], [0.036 * S, -0.020 * S], [0.044 * S, -0.004 * S],
        [0.034 * S, 0.016 * S], [0.028 * S, 0.024 * S], [0, 0.024 * S]
    ], 16), 0.12);
    const pommelCollar = markNamedPart(makeMesh('sun_pommel_collar', pommelCollarGeo, matCore));
    pommelCollar.position.set(0, gripRes.pommelBottomY + 0.026 * S, 0);
    animGroup.add(pommelCollar);
    pommelCollarGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const stud = makeMesh(`pommel_stud_${sx > 0 ? 'l' : 'r'}`, studGeo, matGold);
        stud.position.set(sx * 0.040 * S, gripRes.pommelBottomY + 0.022 * S, 0);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const guardY = gripRes.topY + 0.028 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.044 * S], [-hw * 0.72, -0.020 * S], [-hw * 0.34, -0.036 * S], [0, -0.048 * S],
        [hw * 0.34, -0.036 * S], [hw * 0.72, -0.020 * S], [hw, 0.044 * S],
        [hw * 0.86, 0.070 * S], [hw * 0.44, 0.040 * S], [0, 0.062 * S],
        [-hw * 0.44, 0.040 * S], [-hw * 0.86, 0.070 * S]
    ], L.guardThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('sun_crossguard', guardGeo, matGold));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const lowerCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.84, 0.034 * S, 0.120 * S, 0.010 * S, 2, 2.4));
    const lowerCollar = makeMesh('guard_collar_lower', lowerCollarGeo, matCore);
    lowerCollar.position.set(0, guardY - 0.040 * S, 0);
    animGroup.add(lowerCollar);
    lowerCollarGeo.dispose();

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.82, 0.118 * S, L.bladeWBase * 1.14, 0.014 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('sun_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.074 * S, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const tipCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.024 * S, -0.018 * S], [0.028 * S, -0.010 * S], [0.036 * S, 0.028 * S], [-0.018 * S, 0.032 * S]
    ], L.guardThickX * 0.74, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.12);
    const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`guard_sun_tip_${sz > 0 ? 'f' : 'b'}`, tipCapGeo, matCore);
        cap.position.set(0, guardY + 0.044 * S, sz * (hw - 0.010 * S));
        if (sz < 0) cap.rotation.y = Math.PI;
        animGroup.add(cap);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.014 * S, sz * (hw * 0.58));
            animGroup.add(riv);
        }
    }
    tipCapGeo.dispose();
    rivetGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.90, 0.036 * S, 0.052 * S, 0.010 * S, 2, 2.4));
    const claspMesh = makeMesh('guard_asymmetric_clasp', claspGeo, matGold);
    claspMesh.position.set(0, guardY + 0.054 * S, hw * 0.34);
    claspMesh.rotation.x = 0.24;
    animGroup.add(claspMesh);
    claspGeo.dispose();

    const sunCrestMat = makeCanvasDecal('mat_sun_crest', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        const rays = 8;
        ctx2d.beginPath();
        for (let i = 0; i < rays * 2; i++) {
            const ang = (i * Math.PI) / rays - Math.PI * 0.5;
            const r = i % 2 === 0 ? w * 0.34 : w * 0.16;
            const px = cx + Math.cos(ang) * r;
            const py = cy + Math.sin(ang) * r;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.30, clipCircle: true });

    mountSurfaceDecal('sun_ricasso_crest_l', ricasso, sunCrestMat, [0.076 * S, 0.076 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('sun_ricasso_crest_r', ricasso, sunCrestMat, [0.076 * S, 0.076 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const bezelGeo = new THREE.TorusGeometry(0.036 * S, 0.008 * S, 8, 18);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matGold);
        bezel.rotation.y = Math.PI * 0.5;
        bezel.position.set(sx * (L.guardThickX * 0.48), guardY + 0.008 * S, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.008 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)), 0.16);
    corePivot.add(makeMesh('sun_core_gem', gemGeo, matSunGem, false));
    gemGeo.dispose();

    if (L.hasSolarHalo) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, guardY + 0.008 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
            idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));
        const haloRingGeo = new THREE.TorusGeometry(L.rHalo, 0.007 * S, 8, 24);
        const rayGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.011 * S, 0.026 * S, 4)), 0.14);
        const spokeGeo = makeRoundedBox(0.012 * S, 0.008 * S, L.rHalo * 1.92, 0.003 * S, 1, 2.2);
        for (const sx of [-1, 1]) {
            const xOff = sx * (L.guardThickX * 0.52 + 0.008 * S);
            const halo = makeMesh(`solar_halo_ring_${sx > 0 ? 'l' : 'r'}`, haloRingGeo, matGold);
            halo.rotation.y = Math.PI * 0.5;
            halo.position.set(xOff, 0, 0);
            ringPivot.add(halo);

            const spoke = makeMesh(`solar_halo_spoke_${sx > 0 ? 'l' : 'r'}`, spokeGeo, matCore);
            spoke.position.set(xOff - sx * 0.005 * S, 0, 0);
            ringPivot.add(spoke);

            for (let i = 0; i < 6; i++) {
                const ang = (i * Math.PI * 2) / 6;
                const rCenter = L.rHalo + 0.014 * S;
                const ray = makeMesh(`solar_ray_${sx > 0 ? 'l' : 'r'}_${i}`, rayGeo, matSunGem, false);
                ray.position.set(xOff, Math.cos(ang) * rCenter, Math.sin(ang) * rCenter);
                ray.rotation.x = ang;
                ringPivot.add(ray);
            }
        }
        haloRingGeo.dispose();
        rayGeo.dispose();
        spokeGeo.dispose();
    }

    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matSunGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore, name: 'sun_blade'
    });
    bladeRes.group.position.set(0, guardY + 0.084 * S, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const flareGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.056 * S, 0.026 * S], [0.044 * S, 0.145 * S], [0.012 * S, 0.210 * S], [0, 0.165 * S]
    ], L.bladeThickX * 0.72, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    for (const sz of [-1, 1]) {
        const flare = makeMesh(`blade_solar_flare_${sz > 0 ? 'f' : 'b'}`, flareGeo, matGold);
        flare.position.set(0, guardY + 0.112 * S, sz * (L.bladeWBase * 0.44));
        if (sz < 0) flare.rotation.y = Math.PI;
        animGroup.add(flare);
    }
    flareGeo.dispose();

    if (L.hasSolarHalo) {
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('sun_pommel_ring', ringGeo, matGold);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('sun_pommel_tassel', [
            [0, 0, 0], [0.008 * S, -0.070 * S, -0.010 * S], [0.014 * S, -0.145 * S, -0.016 * S]
        ], [0.016 * S, 0.024 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, guardY + 0.084 * S + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}