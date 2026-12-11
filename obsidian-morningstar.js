// Asset: obsidian_morningstar | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi volcanic obsidian morningstar with forged iron cage, spinning molten core_pivot, and tiered spike structure.
// Pivot: grip-center [0,0,0] (alignMode: locked) | Tip: +Y | Cutting/Flange axis: +/-Z | Rig: handheld_showcase

export const meta = {
    id: 'obsidian_morningstar',
    name: 'Obsidian Morningstar',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'morningstar', 'mace', 'obsidian', 'volcanic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.42, max: 0.74, step: 0.04 },
        headRadius: { type: 'number', group: 'proportion', default: 0.125, min: 0.095, max: 0.155, step: 0.015 },
        spikeTier: { type: 'select', group: 'structure', default: 'barbed', options: ['classic', 'barbed', 'cataclysm'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Volcanic War Mace',
            values: { rarity: 'legendary', accentColor: '', shaftLength: 0.56, headRadius: 0.125, spikeTier: 'barbed', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Obsidian Flanged Mace',
            values: { rarity: 'rare', accentColor: '', shaftLength: 0.42, headRadius: 0.095, spikeTier: 'classic', nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Cataclysm Greathammer',
            values: { rarity: 'legendary', accentColor: '', shaftLength: 0.74, headRadius: 0.155, spikeTier: 'cataclysm', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Magma Core Night',
            values: { rarity: 'epic', accentColor: '#FF5A1F', shaftLength: 0.60, headRadius: 0.130, spikeTier: 'barbed', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Void Crystal Crusher',
            values: { rarity: 'epic', accentColor: '#A371F7', shaftLength: 0.50, headRadius: 0.145, spikeTier: 'cataclysm', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['volcanic_obsidian_shield', 'forge_lord_warhammer', 'molten_knight_helmet', 'obsidian_rune_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeStrutBetween, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.42, 0.74, 0.56);
    const headRadius = clamp(options.headRadius, 0.095, 0.155, 0.125);
    const spikeTier = pick(options.spikeTier, ['classic', 'barbed', 'cataclysm'], 'barbed');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, headRadius, spikeTier, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { obsidian: '#242230', iron: '#434B56', trim: '#98A4B3', grip: '#4A3426', tassel: '#355E9C', glow: '#38BDF8' },
        epic: { obsidian: '#1D1829', iron: '#383447', trim: '#9D7BB8', grip: '#3A2636', tassel: '#7B3FA0', glow: '#A371F7' },
        legendary: { obsidian: '#1B1822', iron: '#3A3E48', trim: '#D4A24C', grip: '#543320', tassel: '#B8323F', glow: '#FF6B1A' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.28 * S,
        rGrip: 0.025 * S,
        shaftLen: shaftLength * S,
        rShaftBot: 0.023 * S,
        rShaftTop: 0.031 * S,
        guardW: 0.20 * S,
        guardThickX: 0.064 * S,
        collarW: 0.088 * S,
        collarH: 0.086 * S,
        collarD: 0.096 * S,
        rCore: 0.038 * S,
        rHead: headRadius * S,
        eqSpikeLen: headRadius * 0.88 * S,
        diagSpikeLen: headRadius * 0.68 * S,
        crownSpikeLen: headRadius * 1.48 * S,
        rSpikeBase: headRadius * 0.25 * S
    });

    const matObsidian = makeMat('mat_wpn_obsidian', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.14, metalness: 0.18,
        hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.12, weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_wpn_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_wpn_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_wpn_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_obsidian) matByName.mat_wpn_obsidian.color.set(p.obsidian);
        if (matByName.mat_wpn_iron) matByName.mat_wpn_iron.color.set(p.iron);
        if (matByName.mat_wpn_trim) matByName.mat_wpn_trim.color.set(p.trim);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_core) {
            matByName.mat_wpn_core.color.set(g);
            setDayEmissive(matByName.mat_wpn_core, g, 0.40);
            setNightEmissive(matByName.mat_wpn_core, g, 1.50);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const lowerGuardY = gripRes.topY + 0.020 * S;
    const gHalf = L.guardW * 0.5;
    const lowerGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-gHalf, 0.018 * S], [-gHalf * 0.65, -0.024 * S], [0, -0.032 * S],
        [gHalf * 0.65, -0.024 * S], [gHalf, 0.018 * S], [gHalf * 0.78, 0.042 * S],
        [0, 0.030 * S], [-gHalf * 0.78, 0.042 * S]
    ], L.guardThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const lowerGuard = markNamedPart(makeMesh('mace_lower_guard', lowerGuardGeo, matTrim));
    lowerGuard.position.set(0, lowerGuardY, 0);
    animGroup.add(lowerGuard);
    lowerGuardGeo.dispose();

    const shaftY0 = gripRes.topY - 0.012 * S;
    const shaftY1 = shaftY0 + L.shaftLen;
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaftBot * 1.18, 0],
        [L.rShaftBot, L.shaftLen * 0.08],
        [L.rShaftBot * 0.94, L.shaftLen * 0.35],
        [L.rShaftTop * 0.95, L.shaftLen * 0.72],
        [L.rShaftTop * 1.18, L.shaftLen * 0.94],
        [L.rShaftTop * 1.24, L.shaftLen],
        [0, L.shaftLen]
    ], lodSeg(10, 8)), 0.12);
    const shaftMesh = markNamedPart(makeMesh('mace_haft_shaft', shaftGeo, matIron));
    shaftMesh.position.set(0, shaftY0, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rShaftTop * 1.26, 0], [L.rShaftTop * 1.38, 0.014 * S],
        [L.rShaftTop * 1.38, 0.030 * S], [L.rShaftTop * 1.26, 0.044 * S], [0, 0.044 * S]
    ], lodSeg(12, 8)), 0.14);
    for (const [idx, frac] of [0.30, 0.66].entries()) {
        const band = makeMesh(`mace_shaft_band_${idx + 1}`, bandGeo, matTrim);
        band.position.set(0, shaftY0 + L.shaftLen * frac, 0);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const collarY = shaftY1 + L.collarH * 0.38;
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.013 * S, 2, 2.45));
    const collarMesh = markNamedPart(makeMesh('mace_neck_collar', collarGeo, matIron));
    collarMesh.position.set(0, collarY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const collarCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.collarW * 0.62, 0], [L.collarW * 0.68, 0.016 * S],
        [L.collarW * 0.56, 0.030 * S], [0, 0.030 * S]
    ], lodSeg(10, 8)), 0.14);
    const collarCap = makeMesh('mace_collar_trim_ring', collarCapGeo, matTrim);
    collarCap.position.set(0, collarY - L.collarH * 0.56, 0);
    animGroup.add(collarCap);
    collarCapGeo.dispose();

    const runeMat = makeCanvasDecal('mat_mace_rune_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.78, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.lineTo(w * 0.22, h * 0.50);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.10, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, roughness: 0.28, metalness: 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('mace_collar_rune_l', collarMesh, runeMat, [L.collarD * 0.64, L.collarH * 0.64], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('mace_collar_rune_r', collarMesh, runeMat, [L.collarD * 0.64, L.collarH * 0.64], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const coreY = collarY + L.collarH * 0.5 + L.rCore * 1.18;
    const headCenterY = coreY + L.rCore * 1.15 + L.rHead * 0.86;

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.18);
    corePivot.add(makeMesh('mace_molten_core', coreGeo, matCore, false));
    coreGeo.dispose();

    const cageDx = L.collarW * 0.34;
    const cageDz = L.collarD * 0.34;
    for (const [i, pair] of [[1, 1], [-1, 1], [-1, -1], [1, -1]].entries()) {
        const [sx, sz] = pair;
        const pBot = [sx * cageDx, collarY + L.collarH * 0.36, sz * cageDz];
        const pTop = [sx * L.rHead * 0.52, headCenterY - L.rHead * 0.56, sz * L.rHead * 0.52];
        makeStrutBetween(`mace_cage_strut_${i + 1}`, pBot, pTop, [0.013 * S, 0.015 * S], matIron, {
            embed: 0.018 * S, radialSeg: 6, parent: animGroup
        });
    }

    const orbRaw = new THREE.IcosahedronGeometry(L.rHead, 1);
    const orbGeo = bakeConvexEdgeHighlight(makeFaceted(orbRaw), 0.16);
    const orbMesh = markNamedPart(makeMesh('mace_obsidian_head', orbGeo, matObsidian));
    orbMesh.position.set(0, headCenterY, 0);
    animGroup.add(orbMesh);
    orbGeo.dispose();

    const eqBandH = 0.038 * S;
    const eqBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -eqBandH * 0.5],
        [L.rHead * 0.96, -eqBandH * 0.5],
        [L.rHead * 1.07, -eqBandH * 0.28],
        [L.rHead * 1.07, eqBandH * 0.28],
        [L.rHead * 0.96, eqBandH * 0.5],
        [0, eqBandH * 0.5]
    ], lodSeg(12, 8)), 0.14);
    const eqBand = markNamedPart(makeMesh('mace_equatorial_band', eqBandGeo, matIron));
    eqBand.position.set(0, headCenterY, 0);
    animGroup.add(eqBand);
    eqBandGeo.dispose();

    const makeSpikeGeo = (rBase, len) => {
        const raw = makeLatheProfile([
            [0, 0],
            [rBase * 1.14, 0],
            [rBase, len * 0.16],
            [rBase * 0.56, len * 0.58],
            [rBase * 0.14, len * 0.94],
            [0, len]
        ], 6);
        return bakeConvexEdgeHighlight(makeFaceted(raw), 0.16);
    };

    const upVec = new THREE.Vector3(0, 1, 0);
    const placeSpikeRing = (prefix, count, elevRad, azOffsetRad, rBase, len, mat) => {
        const geo = makeSpikeGeo(rBase, len);
        const dir = new THREE.Vector3();
        for (let i = 0; i < count; i++) {
            const az = azOffsetRad + (i / count) * Math.PI * 2;
            dir.set(Math.cos(elevRad) * Math.sin(az), Math.sin(elevRad), Math.cos(elevRad) * Math.cos(az)).normalize();
            const sp = makeMesh(`${prefix}_${i + 1}`, geo, mat);
            sp.position.set(
                dir.x * L.rHead * 0.72,
                headCenterY + dir.y * L.rHead * 0.72,
                dir.z * L.rHead * 0.72
            );
            sp.quaternion.setFromUnitVectors(upVec, dir);
            animGroup.add(sp);
        }
        geo.dispose();
    };

    placeSpikeRing('mace_spike_eq', 6, 0, 0, L.rSpikeBase, L.eqSpikeLen, matObsidian);

    const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const az = (i + 0.5) * (Math.PI / 3);
        const riv = makeMesh(`mace_band_rivet_${i + 1}`, rivetGeo, matTrim);
        riv.position.set(Math.sin(az) * L.rHead * 1.07, headCenterY, Math.cos(az) * L.rHead * 1.07);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const crownCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rHead * 0.56, 0], [L.rHead * 0.62, 0.018 * S],
        [L.rHead * 0.44, 0.038 * S], [0, 0.038 * S]
    ], lodSeg(10, 8)), 0.14);
    const crownCollar = makeMesh('mace_crown_collar', crownCollarGeo, matTrim);
    crownCollar.position.set(0, headCenterY + L.rHead * 0.80, 0);
    animGroup.add(crownCollar);
    crownCollarGeo.dispose();

    const crownSpikeGeo = makeSpikeGeo(L.rSpikeBase * 1.18, L.crownSpikeLen);
    const crownSpike = markNamedPart(makeMesh('mace_crown_apex_spike', crownSpikeGeo, matObsidian));
    crownSpike.position.set(0, headCenterY + L.rHead * 0.74, 0);
    animGroup.add(crownSpike);
    crownSpikeGeo.dispose();

    if (spikeTier === 'barbed' || spikeTier === 'cataclysm') {
        placeSpikeRing('mace_spike_upper', 6, 0.68, Math.PI / 6, L.rSpikeBase * 0.86, L.diagSpikeLen, matObsidian);
        placeSpikeRing('mace_spike_lower', 6, -0.68, Math.PI / 6, L.rSpikeBase * 0.84, L.diagSpikeLen * 0.92, matObsidian);

        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('mace_pommel_ring', ringGeo, matTrim);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('mace_pommel_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.014 * S, -0.142 * S, -0.016 * S]
        ], [0.016 * S, 0.024 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    if (spikeTier === 'cataclysm') {
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.036 * S], [0.072 * S, -0.012 * S], [0.095 * S, 0.048 * S],
            [0.038 * S, 0.068 * S], [0, 0.042 * S]
        ], 0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.15);
        for (let i = 0; i < 4; i++) {
            const az = i * (Math.PI * 0.5);
            const fin = makeMesh(`mace_collar_flange_${i + 1}`, finGeo, matObsidian);
            fin.position.set(Math.sin(az) * L.collarW * 0.36, collarY, Math.cos(az) * L.collarD * 0.36);
            fin.rotation.y = az;
            animGroup.add(fin);
        }
        finGeo.dispose();

        placeSpikeRing('mace_spike_halo', 4, 1.16, Math.PI * 0.25, L.rSpikeBase * 0.72, L.diagSpikeLen * 0.85, matTrim);
    }

    const tipY = headCenterY + L.rHead * 0.74 + L.crownSpikeLen;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, shaftY0 + L.shaftLen * 0.45, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}